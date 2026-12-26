(()=>{var Ud=0,Lu=1,Fd=2;var wr=1,Bd=2,Aa=3,Ks=0,Un=1,Nt=2,Ns=0,Ra=1,Sn=2,Du=3,Nu=4,Od=5;var Ar=100,Hd=101,zd=102,kd=103,Gd=104,Vd=200,Wd=201,Xd=202,qd=203,Uu=204,Fu=205,Yd=206,Zd=207,Jd=208,$d=209,Kd=210,Qd=211,jd=212,ep=213,tp=214,sc=0,rc=1,ac=2,ha=3,oc=4,lc=5,cc=6,hc=7,Bu=0,np=1,ip=2,os=0,Do=1,No=2,Uo=3,Fo=4,Bo=5,Oo=6,Rr=7;var Ou=300,Us=301,Qs=302,Ho=303,zo=304,ts=1e3,ji=1001,uc=1002,An=1003,Oc=1004;var Hu=1005;var qn=1006,sp=1007;var Cr=1008;var fi=1009,zu=1010,ku=1011,Ca=1012,Hc=1013,Wi=1014,li=1015,Pn=1016,zc=1017,kc=1018,Pr=1020,Gu=35902,Vu=35899,Wu=1021,Xu=1022,Xi=1023,ns=1026,ls=1027,Gc=1028,Vc=1029,js=1030,Wc=1031;var Xc=1033,ko=33776,Go=33777,Vo=33778,Wo=33779,qc=35840,Yc=35841,Zc=35842,Jc=35843,$c=36196,Kc=37492,Qc=37496,jc=37488,eh=37489,Xo=37490,th=37491,nh=37808,ih=37809,sh=37810,rh=37811,ah=37812,oh=37813,lh=37814,ch=37815,hh=37816,uh=37817,fh=37818,dh=37819,ph=37820,mh=37821,gh=36492,xh=36494,_h=36495,vh=36283,yh=36284,qo=36285,Mh=36286;var ao=2300,fc=2301,nc=2302,yu=2303,Mu=2400,bu=2401,Su=2402;var rp=3200;var bh=0,ap=1,Fs="",yn="srgb",oo="srgb-linear",lo="linear",en="srgb";var ic=7680;var op=519,lp=512,cp=513,hp=514,qu=515,up=516,fp=517,Yu=518,Zu=519,Ju=35044,Sh=35048;var $u="300 es",Ei=2e3,ua=2001;function H0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var z0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(z0.Float16Array=Float16Array);function k0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function co(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function dp(){let n=co("canvas");return n.style.display="block",n}var Xf={},fa=null;function ho(...n){let e="THREE."+n.shift();fa?fa("log",e,...n):console.log(e,...n)}function pp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Mt(...n){n=pp(n);let e="THREE."+n.shift();if(fa)fa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function St(...n){n=pp(n);let e="THREE."+n.shift();if(fa)fa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function es(...n){let e=n.join(" ");e in Xf||(Xf[e]=!0,Mt(...n))}function mp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var gp={[sc]:sc,[ac]:cc,[oc]:oc,[ha]:lc,[rc]:rc,[cc]:ac,[hc]:hc,[lc]:ha},is=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qf=1234567,no=Math.PI/180,da=180/Math.PI;function Bs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]+"-"+Kn[e&255]+Kn[e>>8&255]+"-"+Kn[e>>16&15|64]+Kn[e>>24&255]+"-"+Kn[t&63|128]+Kn[t>>8&255]+"-"+Kn[t>>16&255]+Kn[t>>24&255]+Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]).toLowerCase()}function Ot(n,e,t){return Math.max(e,Math.min(t,n))}function Ku(n,e){return(n%e+e)%e}function G0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function V0(n,e,t){return n!==e?(t-n)/(e-n):0}function io(n,e,t){return(1-t)*n+t*e}function W0(n,e,t,i){return io(n,e,1-Math.exp(-t*i))}function X0(n,e=1){return e-Math.abs(Ku(n,e*2)-e)}function q0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Y0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Z0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function J0(n,e){return n+Math.random()*(e-n)}function $0(n){return n*(.5-Math.random())}function K0(n){n!==void 0&&(qf=n);let e=qf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Q0(n){return n*no}function j0(n){return n*da}function em(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function tm(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Yo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function nm(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),d=a((e+i)/2),f=r((e-i)/2),u=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*d,l*f,l*u,o*c);break;case"YZY":n.set(l*u,o*d,l*f,o*c);break;case"ZXZ":n.set(l*f,l*u,o*d,o*c);break;case"XZX":n.set(o*d,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*d,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*d,o*c);break;default:Mt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Eh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Eh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function ju(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Eh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var qi={DEG2RAD:no,RAD2DEG:da,generateUUID:Bs,clamp:Ot,euclideanModulo:Ku,mapLinear:G0,inverseLerp:V0,lerp:io,damp:W0,pingpong:X0,smoothstep:q0,smootherstep:Y0,randInt:Z0,randFloat:J0,randFloatSpread:$0,seededRandom:K0,degToRad:Q0,radToDeg:j0,isPowerOfTwo:em,ceilPowerOfTwo:tm,floorPowerOfTwo:Yo,setQuaternionFromProperEuler:nm,normalize:ju,denormalize:Qu},we=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ot(this.x,e.x,t.x),this.y=Ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ot(this.x,e,t),this.y=Ot(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],d=i[s+2],f=i[s+3],u=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==p||d!==g){let x=l*u+c*p+d*g+f*_;x<0&&(u=-u,p=-p,g=-g,_=-_,x=-x);let h=1-o;if(x<.9995){let y=Math.acos(x),T=Math.sin(y);h=Math.sin(h*y)/T,o=Math.sin(o*y)/T,l=l*h+u*o,c=c*h+p*o,d=d*h+g*o,f=f*h+_*o}else{l=l*h+u*o,c=c*h+p*o,d=d*h+g*o,f=f*h+_*o;let y=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=y,c*=y,d*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],f=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+d*f+l*p-c*u,e[t+1]=l*g+d*u+c*f-o*p,e[t+2]=c*g+d*p+o*u-l*f,e[t+3]=d*g-o*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),f=o(r/2),u=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*d*f+c*p*g,this._y=c*p*f-u*d*g,this._z=c*d*g+u*p*f,this._w=c*d*f-u*p*g;break;case"YXZ":this._x=u*d*f+c*p*g,this._y=c*p*f-u*d*g,this._z=c*d*g-u*p*f,this._w=c*d*f+u*p*g;break;case"ZXY":this._x=u*d*f-c*p*g,this._y=c*p*f+u*d*g,this._z=c*d*g+u*p*f,this._w=c*d*f-u*p*g;break;case"ZYX":this._x=u*d*f-c*p*g,this._y=c*p*f+u*d*g,this._z=c*d*g-u*p*f,this._w=c*d*f+u*p*g;break;case"YZX":this._x=u*d*f+c*p*g,this._y=c*p*f+u*d*g,this._z=c*d*g-u*p*f,this._w=c*d*f-u*p*g;break;case"XZY":this._x=u*d*f-c*p*g,this._y=c*p*f-u*d*g,this._z=c*d*g+u*p*f,this._w=c*d*f+u*p*g;break;default:Mt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],f=t[10],u=i+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(d-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+d)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-s*o,this._w=a*d-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},te=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),d=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*d,this.y=i+l*d+o*c-r*f,this.z=s+l*f+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ot(this.x,e.x,t.x),this.y=Ot(this.y,e.y,t.y),this.z=Ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ot(this.x,e,t),this.y=Ot(this.y,e,t),this.z=Ot(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yh.copy(this).projectOnVector(e),this.sub(Yh)}reflect(e){return this.sub(Yh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yh=new te,Yf=new Nn,Rt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],f=i[7],u=i[2],p=i[5],g=i[8],_=s[0],x=s[3],h=s[6],y=s[1],T=s[4],v=s[7],b=s[2],E=s[5],m=s[8];return r[0]=a*_+o*y+l*b,r[3]=a*x+o*T+l*E,r[6]=a*h+o*v+l*m,r[1]=c*_+d*y+f*b,r[4]=c*x+d*T+f*E,r[7]=c*h+d*v+f*m,r[2]=u*_+p*y+g*b,r[5]=u*x+p*T+g*E,r[8]=u*h+p*v+g*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-i*r*d+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],f=d*a-o*c,u=o*l-d*r,p=c*r-a*l,g=t*f+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=f*_,e[1]=(s*c-d*i)*_,e[2]=(o*i-s*a)*_,e[3]=u*_,e[4]=(d*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zh.makeScale(e,t)),this}rotate(e){return es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zh.makeRotation(-e)),this}translate(e,t){return es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zh=new Rt,Zf=new Rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jf=new Rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function im(){let n={enabled:!0,workingColorSpace:oo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===en&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===en&&(s.r=ca(s.r),s.g=ca(s.g),s.b=ca(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fs?lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[oo]:{primaries:e,whitePoint:i,transfer:lo,toXYZ:Zf,fromXYZ:Jf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:e,whitePoint:i,transfer:en,toXYZ:Zf,fromXYZ:Jf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),n}var kt=im();function As(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ca(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Xr,dc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Xr===void 0&&(Xr=co("canvas")),Xr.width=e.width,Xr.height=e.height;let s=Xr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Xr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=co("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=As(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(As(t[i]/255)*255):t[i]=As(t[i]);return{data:t,width:e.width,height:e.height}}else return Mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sm=0,pa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jh(s[a].image)):r.push(Jh(s[a]))}else r=Jh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Jh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?dc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Mt("Texture: Unable to serialize Texture."),{})}var rm=0,$h=new te,In=class n extends is{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ji,s=ji,r=qn,a=Cr,o=Xi,l=fi,c=n.DEFAULT_ANISOTROPY,d=Fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Bs(),this.name="",this.source=new pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($h).x}get height(){return this.source.getSize($h).y}get depth(){return this.source.getSize($h).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Mt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Mt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ts:e.x=e.x-Math.floor(e.x);break;case ji:e.x=e.x<0?0:1;break;case uc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ts:e.y=e.y-Math.floor(e.y);break;case ji:e.y=e.y<0?0:1;break;case uc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Ou;In.DEFAULT_ANISOTROPY=1;var hn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ot(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],d=l[4],f=l[8],u=l[1],p=l[5],g=l[9],_=l[2],x=l[6],h=l[10];if(Math.abs(d-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-x)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+x)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,v=(p+1)/2,b=(h+1)/2,E=(d+u)/4,m=(f+_)/4,S=(g+x)/4;return T>v&&T>b?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=E/i,r=m/i):v>b?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=S/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=m/r,s=S/r),this.set(i,s,r,t),this}let y=Math.sqrt((x-g)*(x-g)+(f-_)*(f-_)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(x-g)/y,this.y=(f-_)/y,this.z=(u-d)/y,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ot(this.x,e.x,t.x),this.y=Ot(this.y,e.y,t.y),this.z=Ot(this.z,e.z,t.z),this.w=Ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ot(this.x,e,t),this.y=Ot(this.y,e,t),this.z=Ot(this.z,e,t),this.w=Ot(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pc=class extends is{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new hn(0,0,e,t),this.scissorTest=!1,this.viewport=new hn(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new In({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new pa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends pc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},uo=class extends In{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mc=class extends In{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ut=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,d,f,u,p,g,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,d,f,u,p,g,_,x)}set(e,t,i,s,r,a,o,l,c,d,f,u,p,g,_,x){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=d,h[10]=f,h[14]=u,h[3]=p,h[7]=g,h[11]=_,h[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/qr.setFromMatrixColumn(e,0).length(),r=1/qr.setFromMatrixColumn(e,1).length(),a=1/qr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*d,p=a*f,g=o*d,_=o*f;t[0]=l*d,t[4]=-l*f,t[8]=c,t[1]=p+g*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*d,p=l*f,g=c*d,_=c*f;t[0]=u+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*f,t[5]=a*d,t[9]=-o,t[2]=p*o-g,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*d,p=l*f,g=c*d,_=c*f;t[0]=u-_*o,t[4]=-a*f,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*d,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*d,p=a*f,g=o*d,_=o*f;t[0]=l*d,t[4]=g*c-p,t[8]=u*c+_,t[1]=l*f,t[5]=_*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*d,t[4]=_-u*f,t[8]=g*f+p,t[1]=f,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=p*f+g,t[10]=u-_*f}else if(e.order==="XZY"){let u=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*d,t[4]=-f,t[8]=c*d,t[1]=u*f+_,t[5]=a*d,t[9]=p*f-g,t[2]=g*f-p,t[6]=o*d,t[10]=_*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(am,e,om)}lookAt(e,t,i){let s=this.elements;return gi.subVectors(e,t),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),Vs.crossVectors(i,gi),Vs.lengthSq()===0&&(Math.abs(i.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),Vs.crossVectors(i,gi)),Vs.normalize(),Ml.crossVectors(gi,Vs),s[0]=Vs.x,s[4]=Ml.x,s[8]=gi.x,s[1]=Vs.y,s[5]=Ml.y,s[9]=gi.y,s[2]=Vs.z,s[6]=Ml.z,s[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],f=i[5],u=i[9],p=i[13],g=i[2],_=i[6],x=i[10],h=i[14],y=i[3],T=i[7],v=i[11],b=i[15],E=s[0],m=s[4],S=s[8],N=s[12],C=s[1],D=s[5],U=s[9],I=s[13],q=s[2],K=s[6],P=s[10],B=s[14],F=s[3],z=s[7],Z=s[11],ne=s[15];return r[0]=a*E+o*C+l*q+c*F,r[4]=a*m+o*D+l*K+c*z,r[8]=a*S+o*U+l*P+c*Z,r[12]=a*N+o*I+l*B+c*ne,r[1]=d*E+f*C+u*q+p*F,r[5]=d*m+f*D+u*K+p*z,r[9]=d*S+f*U+u*P+p*Z,r[13]=d*N+f*I+u*B+p*ne,r[2]=g*E+_*C+x*q+h*F,r[6]=g*m+_*D+x*K+h*z,r[10]=g*S+_*U+x*P+h*Z,r[14]=g*N+_*I+x*B+h*ne,r[3]=y*E+T*C+v*q+b*F,r[7]=y*m+T*D+v*K+b*z,r[11]=y*S+T*U+v*P+b*Z,r[15]=y*N+T*I+v*B+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],f=e[6],u=e[10],p=e[14],g=e[3],_=e[7],x=e[11],h=e[15],y=l*p-c*u,T=o*p-c*f,v=o*u-l*f,b=a*p-c*d,E=a*u-l*d,m=a*f-o*d;return t*(_*y-x*T+h*v)-i*(g*y-x*b+h*E)+s*(g*T-_*b+h*m)-r*(g*v-_*E+x*m)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-i*(r*d-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],f=e[9],u=e[10],p=e[11],g=e[12],_=e[13],x=e[14],h=e[15],y=t*o-i*a,T=t*l-s*a,v=t*c-r*a,b=i*l-s*o,E=i*c-r*o,m=s*c-r*l,S=d*_-f*g,N=d*x-u*g,C=d*h-p*g,D=f*x-u*_,U=f*h-p*_,I=u*h-p*x,q=y*I-T*U+v*D+b*C-E*N+m*S;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/q;return e[0]=(o*I-l*U+c*D)*K,e[1]=(s*U-i*I-r*D)*K,e[2]=(_*m-x*E+h*b)*K,e[3]=(u*E-f*m-p*b)*K,e[4]=(l*C-a*I-c*N)*K,e[5]=(t*I-s*C+r*N)*K,e[6]=(x*v-g*m-h*T)*K,e[7]=(d*m-u*v+p*T)*K,e[8]=(a*U-o*C+c*S)*K,e[9]=(i*C-t*U-r*S)*K,e[10]=(g*E-_*v+h*y)*K,e[11]=(f*v-d*E-p*y)*K,e[12]=(o*N-a*D-l*S)*K,e[13]=(t*D-i*N+s*S)*K,e[14]=(_*T-g*b-x*y)*K,e[15]=(d*b-f*T+u*y)*K,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,f=o+o,u=r*c,p=r*d,g=r*f,_=a*d,x=a*f,h=o*f,y=l*c,T=l*d,v=l*f,b=i.x,E=i.y,m=i.z;return s[0]=(1-(_+h))*b,s[1]=(p+v)*b,s[2]=(g-T)*b,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(u+h))*E,s[6]=(x+y)*E,s[7]=0,s[8]=(g+T)*m,s[9]=(x-y)*m,s[10]=(1-(u+_))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=qr.set(s[0],s[1],s[2]).length(),o=qr.set(s[4],s[5],s[6]).length(),l=qr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ui.copy(this);let c=1/a,d=1/o,f=1/l;return Ui.elements[0]*=c,Ui.elements[1]*=c,Ui.elements[2]*=c,Ui.elements[4]*=d,Ui.elements[5]*=d,Ui.elements[6]*=d,Ui.elements[8]*=f,Ui.elements[9]*=f,Ui.elements[10]*=f,t.setFromRotationMatrix(Ui),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Ei,l=!1){let c=this.elements,d=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Ei)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ua)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ei,l=!1){let c=this.elements,d=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),p=-(i+s)/(i-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Ei)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===ua)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},qr=new te,Ui=new Ut,am=new te(0,0,0),om=new te(1,1,1),Vs=new te,Ml=new te,gi=new te,$f=new Ut,Kf=new Nn,zi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],f=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ot(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return $f.makeRotationFromQuaternion(e),this.setFromRotationMatrix($f,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kf.setFromEuler(this),this.setFromQuaternion(Kf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zi.DEFAULT_ORDER="XYZ";var fo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lm=0,Qf=new te,Yr=new Nn,bs=new Ut,bl=new te,Xa=new te,cm=new te,hm=new Nn,jf=new te(1,0,0),ed=new te(0,1,0),td=new te(0,0,1),nd={type:"added"},um={type:"removed"},Zr={type:"childadded",child:null},Kh={type:"childremoved",child:null},Qh=!0,jh=!0,Yn=class n extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new te,t=new zi,i=new Nn,s=new te(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Rt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=Qh,this.matrixWorldAutoUpdate=jh,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.premultiply(Yr),this}rotateX(e){return this.rotateOnAxis(jf,e)}rotateY(e){return this.rotateOnAxis(ed,e)}rotateZ(e){return this.rotateOnAxis(td,e)}translateOnAxis(e,t){return Qf.copy(e).applyQuaternion(this.quaternion),this.position.add(Qf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jf,e)}translateY(e){return this.translateOnAxis(ed,e)}translateZ(e){return this.translateOnAxis(td,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?bl.copy(e):bl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bs.lookAt(Xa,bl,this.up):bs.lookAt(bl,Xa,this.up),this.quaternion.setFromRotationMatrix(bs),s&&(bs.extractRotation(s.matrixWorld),Yr.setFromRotationMatrix(bs),this.quaternion.premultiply(Yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(St("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nd),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null):St("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(um),Kh.child=e,this.dispatchEvent(Kh),Kh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bs.multiply(e.parent.matrixWorld)),e.applyMatrix4(bs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nd),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,e,cm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,hm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),f=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return es('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){es('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return es('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){es('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jh=e}};Yn.DEFAULT_UP=new te(0,1,0);var Xe=class extends Yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},fm={type:"move"},ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new te,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new te),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new te,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new te,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let x=t.getJointPose(_,i),h=this._getHandJoint(c,_);x!==null&&(h.matrix.fromArray(x.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=x.radius),h.visible=x!==null}let d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=d.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Xe;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},dr={h:0,s:0,l:0};function eu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Be=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,kt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=kt.workingColorSpace){return this.r=e,this.g=t,this.b=i,kt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=kt.workingColorSpace){if(e=Ku(e,1),t=Ot(t,0,1),i=Ot(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=eu(a,r,e+1/3),this.g=eu(a,r,e),this.b=eu(a,r,e-1/3)}return kt.colorSpaceToWorking(this,s),this}setStyle(e,t=yn){function i(r){r!==void 0&&parseFloat(r)<1&&Mt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Mt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yn){let i=xp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}copyLinearToSRGB(e){return this.r=ca(e.r),this.g=ca(e.g),this.b=ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yn){return kt.workingToColorSpace(Qn.copy(this),e),Math.round(Ot(Qn.r*255,0,255))*65536+Math.round(Ot(Qn.g*255,0,255))*256+Math.round(Ot(Qn.b*255,0,255))}getHexString(e=yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=kt.workingColorSpace){kt.workingToColorSpace(Qn.copy(this),t);let i=Qn.r,s=Qn.g,r=Qn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=d<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=kt.workingColorSpace){return kt.workingToColorSpace(Qn.copy(this),t),e.r=Qn.r,e.g=Qn.g,e.b=Qn.b,e}getStyle(e=yn){kt.workingToColorSpace(Qn.copy(this),e);let t=Qn.r,i=Qn.g,s=Qn.b;return e!==yn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(dr),Fi.s===0&&(Fi.h=dr.h),dr.s===0&&(dr.h=Fi.h);let i=io(Fi.h,dr.h,t),s=io(Fi.s,dr.s,t),r=io(Fi.l,dr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qn=new Be;Be.NAMES=xp;var po=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ai=class extends Yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bi=new te,Ss=new te,tu=new te,Es=new te,Jr=new te,$r=new te,id=new te,nu=new te,iu=new te,su=new te,ru=new hn,au=new hn,ou=new hn,ga=class n{constructor(e=new te,t=new te,i=new te){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Bi.subVectors(e,t),s.cross(Bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Bi.subVectors(s,t),Ss.subVectors(i,t),tu.subVectors(e,t);let a=Bi.dot(Bi),o=Bi.dot(Ss),l=Bi.dot(tu),c=Ss.dot(Ss),d=Ss.dot(tu),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*d)*u,g=(a*d-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Es)===null?!1:Es.x>=0&&Es.y>=0&&Es.x+Es.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Es.x),l.addScaledVector(a,Es.y),l.addScaledVector(o,Es.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return ru.setScalar(0),au.setScalar(0),ou.setScalar(0),ru.fromBufferAttribute(e,t),au.fromBufferAttribute(e,i),ou.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ru,r.x),a.addScaledVector(au,r.y),a.addScaledVector(ou,r.z),a}static isFrontFacing(e,t,i,s){return Bi.subVectors(i,t),Ss.subVectors(e,t),Bi.cross(Ss).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bi.subVectors(this.c,this.b),Ss.subVectors(this.a,this.b),Bi.cross(Ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Jr.subVectors(s,i),$r.subVectors(r,i),nu.subVectors(e,i);let l=Jr.dot(nu),c=$r.dot(nu);if(l<=0&&c<=0)return t.copy(i);iu.subVectors(e,s);let d=Jr.dot(iu),f=$r.dot(iu);if(d>=0&&f<=d)return t.copy(s);let u=l*f-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(i).addScaledVector(Jr,a);su.subVectors(e,r);let p=Jr.dot(su),g=$r.dot(su);if(g>=0&&p<=g)return t.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector($r,o);let x=d*g-p*f;if(x<=0&&f-d>=0&&p-g>=0)return id.subVectors(r,s),o=(f-d)/(f-d+(p-g)),t.copy(s).addScaledVector(id,o);let h=1/(x+_+u);return a=_*h,o=u*h,t.copy(i).addScaledVector(Jr,a).addScaledVector($r,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ss=class{constructor(e=new te(1/0,1/0,1/0),t=new te(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Oi):Oi.fromBufferAttribute(r,a),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sl.copy(i.boundingBox)),Sl.applyMatrix4(e.matrixWorld),this.union(Sl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(qa),El.subVectors(this.max,qa),Kr.subVectors(e.a,qa),Qr.subVectors(e.b,qa),jr.subVectors(e.c,qa),!lu(dm,Kr,Qr,jr,El)))return!1;Ws.subVectors(Qr,Kr),Xs.subVectors(jr,Qr),pr.subVectors(Kr,jr);let t=[0,-Ws.z,Ws.y,0,-Xs.z,Xs.y,0,-pr.z,pr.y,Ws.z,0,-Ws.x,Xs.z,0,-Xs.x,pr.z,0,-pr.x,-Ws.y,Ws.x,0,-Xs.y,Xs.x,0,-pr.y,pr.x,0];return lu(t,Kr,Qr,jr,El)?(Tl.crossVectors(Ws,Xs),t=[Tl.x,Tl.y,Tl.z],lu(t,Kr,Qr,jr,El)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ts),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ts=[new te,new te,new te,new te,new te,new te,new te,new te],Oi=new te,Sl=new ss,Kr=new te,Qr=new te,jr=new te,Ws=new te,Xs=new te,pr=new te,qa=new te,El=new te,Tl=new te,mr=new te,dm=[1,0,0,0,1,0,0,0,1];function lu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){mr.fromArray(n,r);let o=s.x*Math.abs(mr.x)+s.y*Math.abs(mr.y)+s.z*Math.abs(mr.z),l=e.dot(mr),c=t.dot(mr),d=i.dot(mr);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Dn=new te,wl=new we,pm=0,sn=class extends is{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ju,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=e!==void 0?Eh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wl.fromBufferAttribute(this,t),wl.applyMatrix3(e),this.setXY(t,wl.x,wl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix3(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ju(e,this.array)}};var vr=class extends sn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var yr=class extends sn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var je=class extends sn{constructor(e,t,i){super(new Float32Array(e),t,i)}},mm=new ss,Ya=new te,cu=new te,rs=class{constructor(e=new te,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):mm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ya.subVectors(e,this.center);let t=Ya.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ya,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ya.copy(e.center).add(cu)),this.expandByPoint(Ya.copy(e.center).sub(cu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gm=0,Si=new Ut,hu=new Yn,ea=new te,xi=new ss,Za=new ss,Ki=new te,Al=new te,Rl=new te,xt=class n extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(H0(e)?yr:vr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,t,i){return Si.makeTranslation(e,t,i),this.applyMatrix4(Si),this}scale(e,t,i){return Si.makeScale(e,t,i),this.applyMatrix4(Si),this}lookAt(e){return hu.lookAt(e),hu.updateMatrix(),this.applyMatrix4(hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ea).negate(),this.translate(ea.x,ea.y,ea.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new je(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){St("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new te(-1/0,-1/0,-1/0),new te(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];xi.setFromBufferAttribute(r),this.morphTargetsRelative?(Al.addVectors(this.boundingBox.min,xi.min),Rl.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(Al),this.boundingBox.expandByPoint(Rl)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&St('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){St("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new te,1/0);return}if(e){let i=this.boundingSphere.center;if(xi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Za.setFromBufferAttribute(o),this.morphTargetsRelative?(Al.addVectors(xi.min,Za.min),Rl.addVectors(xi.max,Za.max),xi.expandByPoint(Al),xi.expandByPoint(Rl)):(xi.expandByPoint(Za.min),xi.expandByPoint(Za.max))}xi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ki.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ki));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Ki.fromBufferAttribute(o,c),l&&(ea.fromBufferAttribute(e,c),Ki.add(ea)),s=Math.max(s,i.distanceToSquared(Ki))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&St('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){St("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new sn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new te,l[N]=new te;let d=new te,f=new te,u=new te,p=new we,g=new we,_=new we,x=new te,h=new te;function y(N,C,D){c[N]=c[C]=c[D]=1,d.fromBufferAttribute(i,N),f.fromBufferAttribute(i,C),u.fromBufferAttribute(i,D),p.fromBufferAttribute(r,N),g.fromBufferAttribute(r,C),_.fromBufferAttribute(r,D),f.sub(d),u.sub(d),g.sub(p),_.sub(p);let U=1/(g.x*_.y-_.x*g.y);isFinite(U)&&(x.copy(f).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(U),h.copy(u).multiplyScalar(g.x).addScaledVector(f,-_.x).multiplyScalar(U),o[N].add(x),o[C].add(x),o[D].add(x),l[N].add(h),l[C].add(h),l[D].add(h))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let N=0,C=T.length;N<C;++N){let D=T[N],U=D.start,I=D.count;for(let q=U,K=Math.min(e.count,U+I);q<K;q+=3)y(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let v=new te,b=new te,E=new te,m=new te;function S(N){E.fromBufferAttribute(s,N),m.copy(E);let C=o[N];v.copy(C),v.sub(E.multiplyScalar(E.dot(C))).normalize(),v.lengthSq()===0&&(Math.abs(m.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(m,v).normalize()),b.crossVectors(m,C);let U=b.dot(l[N])<0?-1:1;a.setXYZW(N,v.x,v.y,v.z,U)}for(let N=0,C=i.count;N<C;++N)c[N]&&S(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new te,r=new te,a=new te,o=new te,l=new te,c=new te,d=new te,f=new te;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),_=e.getX(u+1),x=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,x),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,x),o.add(d),l.add(d),c.add(d),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ki.fromBufferAttribute(e,t),Ki.normalize(),e.setXYZ(t,Ki.x,Ki.y,Ki.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,f=o.normalized,u=new c.constructor(l.length*d),p=0,g=0;for(let _=0,x=l.length;_<x;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*d;for(let h=0;h<d;h++)u[g++]=c[p++]}return new sn(u,d,f)}if(this.index===null)return Mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,f=c.length;d<f;d++){let u=c[d],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];d.push(p.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],f=r[c];for(let u=0,p=f.length;u<p;u++)d.push(f[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},mo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ju,this.updateRanges=[],this.version=0,this.uuid=Bs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function sd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Bs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var ri=new te,xa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Eh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix4(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.applyNormalMatrix(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.transformDirection(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ho("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new sn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ho("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ju(e,this.data.array)}},uu=new te,xm=new te,_m=new Rt,Hi=class{constructor(e=new te(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=uu.subVectors(i,t).cross(xm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(uu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||_m.getNormalMatrix(e),s=this.coplanarPoint(uu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vm=0,ki=class extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=Ra,this.side=Ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uu,this.blendDst=Fu,this.blendEquation=Ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=ha,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=op,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ic,this.stencilZFail=ic,this.stencilZPass=ic,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Mt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Hi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new we().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new we().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},as=class extends ki{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ta,Ja=new te,na=new te,ia=new te,sa=new we,$a=new we,_p=new Ut,Cl=new te,Ka=new te,Pl=new te,rd=new we,fu=new we,ad=new we,Rs=class extends Yn{constructor(e=new as){if(super(),this.isSprite=!0,this.type="Sprite",ta===void 0){ta=new xt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new mo(t,5);ta.setIndex([0,1,2,0,2,3]),ta.setAttribute("position",new xa(i,3,0,!1)),ta.setAttribute("uv",new xa(i,2,3,!1))}this.geometry=ta,this.material=e,this.center=new we(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&St('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),na.setFromMatrixScale(this.matrixWorld),_p.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ia.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&na.multiplyScalar(-ia.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Il(Cl.set(-.5,-.5,0),ia,a,na,s,r),Il(Ka.set(.5,-.5,0),ia,a,na,s,r),Il(Pl.set(.5,.5,0),ia,a,na,s,r),rd.set(0,0),fu.set(1,0),ad.set(1,1);let o=e.ray.intersectTriangle(Cl,Ka,Pl,!1,Ja);if(o===null&&(Il(Ka.set(-.5,.5,0),ia,a,na,s,r),fu.set(0,1),o=e.ray.intersectTriangle(Cl,Pl,Ka,!1,Ja),o===null))return;let l=e.ray.origin.distanceTo(Ja);l<e.near||l>e.far||t.push({distance:l,point:Ja.clone(),uv:ga.getInterpolation(Ja,Cl,Ka,Pl,rd,fu,ad,new we),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Il(n,e,t,i,s,r){sa.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?($a.x=r*sa.x-s*sa.y,$a.y=s*sa.x+r*sa.y):$a.copy(sa),n.copy(e),n.x+=$a.x,n.y+=$a.y,n.applyMatrix4(_p)}var ws=new te,du=new te,Ll=new te,Dl=new te,_a=class{constructor(e=new te,t=new te(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ws)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ws.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ws.copy(this.origin).addScaledVector(this.direction,t),ws.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){du.copy(e).add(t).multiplyScalar(.5),Ll.copy(t).sub(e).normalize(),Dl.copy(this.origin).sub(du);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ll),o=Dl.dot(this.direction),l=-Dl.dot(Ll),c=Dl.lengthSq(),d=Math.abs(1-a*a),f,u,p,g;if(d>0)if(f=a*l-o,u=a*o-l,g=r*d,f>=0)if(u>=-g)if(u<=g){let _=1/d;f*=_,u*=_,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(du).addScaledVector(Ll,u),p}intersectSphere(e,t){if(e.radius<0)return null;ws.subVectors(e.center,this.origin);let i=ws.dot(this.direction),s=ws.dot(ws)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),d>=0?(r=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ws)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,f=e.x-a.x,u=e.y-a.y,p=e.z-a.z,g=t.x-a.x,_=t.y-a.y,x=t.z-a.z,h=i.x-a.x,y=i.y-a.y,T=i.z-a.z,v=Math.abs(l),b=Math.abs(c),E=Math.abs(d),m,S,N,C,D,U,I,q,K,P,B,F;if(v>=b&&v>=E?(N=l,U=f,K=g,F=h,l>=0?(m=c,S=d,C=u,D=p,I=_,q=x,P=y,B=T):(m=d,S=c,C=p,D=u,I=x,q=_,P=T,B=y)):b>=E?(N=c,U=u,K=_,F=y,c>=0?(m=d,S=l,C=p,D=f,I=x,q=g,P=T,B=h):(m=l,S=d,C=f,D=p,I=g,q=x,P=h,B=T)):(N=d,U=p,K=x,F=T,d>=0?(m=l,S=c,C=f,D=u,I=g,q=_,P=h,B=y):(m=c,S=l,C=u,D=f,I=_,q=g,P=y,B=h)),N===0)return null;let z=m/N,Z=S/N,ne=1/N,oe=C-z*U,ve=D-Z*U,j=I-z*K,ue=q-Z*K,me=P-z*F,Me=B-Z*F,Y=me*ue-Me*j,ge=oe*Me-ve*me,Se=j*ve-ue*oe;if(s){if(Y<0||ge<0||Se<0)return null}else if((Y<0||ge<0||Se<0)&&(Y>0||ge>0||Se>0))return null;let O=Y+ge+Se;if(O===0)return null;let k=ne*(Y*U+ge*K+Se*F);return(O>0?k<0:k>0)?null:this.at(k/O,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class extends ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},od=new Ut,gr=new _a,Nl=new rs,ld=new te,Ul=new te,Fl=new te,Bl=new te,cd=new te,hd=new te,ud=new te,Ol=new we,Hl=new we,zl=new we,pu=new hn,kl=new hn,fd=new te,Gl=new te,ze=class extends Yn{constructor(e=new xt,t=new ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){kl.setScalar(0);for(let c=0,d=a.length;c<d;c++){let f=l[c];f!==0&&(pu.fromBufferAttribute(a[c],t),o?kl.addScaledVector(pu,f):kl.addScaledVector(pu.sub(i),f))}i.add(kl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Nl.copy(i.boundingSphere),Nl.applyMatrix4(r),gr.copy(e.ray).recast(e.near),!(Nl.containsPoint(gr.origin)===!1&&(gr.intersectSphere(Nl,ld)===null||gr.origin.distanceToSquared(ld)>(e.far-e.near)**2))&&(od.copy(r).invert(),gr.copy(e.ray).applyMatrix4(od),!(i.boundingBox!==null&&gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,gr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let x=u[g],h=a[x.materialIndex],y=Math.max(x.start,p.start),T=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let v=y,b=T;v<b;v+=3){let E=o.getX(v),m=o.getX(v+1),S=o.getX(v+2);s=Vl(this,h,e,i,c,d,f,E,m,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let x=g,h=_;x<h;x+=3){let y=o.getX(x),T=o.getX(x+1),v=o.getX(x+2);s=Vl(this,a,e,i,c,d,f,y,T,v),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let x=u[g],h=a[x.materialIndex],y=Math.max(x.start,p.start),T=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let v=y,b=T;v<b;v+=3){let E=v,m=v+1,S=v+2;s=Vl(this,h,e,i,c,d,f,E,m,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let x=g,h=_;x<h;x+=3){let y=x,T=x+1,v=x+2;s=Vl(this,a,e,i,c,d,f,y,T,v),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function ym(n,e,t,i,s,r,a,o){let l;if(e.side===Un?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ks,o),l===null)return null;Gl.copy(o),Gl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Gl);return c<t.near||c>t.far?null:{distance:c,point:Gl.clone(),object:n}}function Vl(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Ul),n.getVertexAttribute("position",l,Fl),n.getVertexAttribute("position",c,Bl);let d=ym(n,e,t,i,Ul,Fl,Bl,fd);if(d){let f=new te;ga.getBarycoord(fd,Ul,Fl,Bl,f),s&&(n.getVertexAttribute("uv",o,Ol),n.getVertexAttribute("uv",l,Hl),n.getVertexAttribute("uv",c,zl),d.uv=new we().addScaledVector(Ol,f.x).addScaledVector(Hl,f.y).addScaledVector(zl,f.z)),r&&(n.getVertexAttribute("uv1",o,Ol),n.getVertexAttribute("uv1",l,Hl),n.getVertexAttribute("uv1",c,zl),d.uv1=new we().addScaledVector(Ol,f.x).addScaledVector(Hl,f.y).addScaledVector(zl,f.z)),a&&(n.getVertexAttribute("normal",o,cd),n.getVertexAttribute("normal",l,hd),n.getVertexAttribute("normal",c,ud),d.normal=new te().addScaledVector(cd,f.x).addScaledVector(hd,f.y).addScaledVector(ud,f.z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new te,materialIndex:0};ga.getNormal(Ul,Fl,Bl,u.normal),d.face=u,d.barycoord=f}return d}var go=class extends In{constructor(e=null,t=1,i=1,s,r,a,o,l,c=An,d=An,f,u){super(null,a,o,l,c,d,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var va=class extends sn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ra=new Ut,dd=new Ut,Wl=[],pd=new ss,Mm=new Ut,Qa=new ze,ja=new rs,Cs=class extends ze{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new va(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Mm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ss),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ra),pd.copy(e.boundingBox).applyMatrix4(ra),this.boundingBox.union(pd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ra),ja.copy(e.boundingSphere).applyMatrix4(ra),this.boundingSphere.union(ja)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Qa.geometry=this.geometry,Qa.material=this.material,Qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ja.copy(this.boundingSphere),ja.applyMatrix4(i),e.ray.intersectsSphere(ja)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ra),dd.multiplyMatrices(i,ra),Qa.matrixWorld=dd,Qa.raycast(e,Wl);for(let a=0,o=Wl.length;a<o;a++){let l=Wl[a];l.instanceId=r,l.object=this,t.push(l)}Wl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new va(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new go(new Float32Array(s*this.count),s,this.count,Gc,li));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},xr=new rs,bm=new we(.5,.5),Xl=new te,Ys=class{constructor(e=new Hi,t=new Hi,i=new Hi,s=new Hi,r=new Hi,a=new Hi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ei,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],f=r[5],u=r[6],p=r[7],g=r[8],_=r[9],x=r[10],h=r[11],y=r[12],T=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-a,p-d,h-g,b-y).normalize(),s[1].setComponents(c+a,p+d,h+g,b+y).normalize(),s[2].setComponents(c+o,p+f,h+_,b+T).normalize(),s[3].setComponents(c-o,p-f,h-_,b-T).normalize(),i)s[4].setComponents(l,u,x,v).normalize(),s[5].setComponents(c-l,p-u,h-x,b-v).normalize();else if(s[4].setComponents(c-l,p-u,h-x,b-v).normalize(),t===Ei)s[5].setComponents(c+l,p+u,h+x,b+v).normalize();else if(t===ua)s[5].setComponents(l,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){xr.center.set(0,0,0);let t=bm.distanceTo(e.center);return xr.radius=.7071067811865476+t,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Xl.x=s.normal.x>0?e.max.x:e.min.x,Xl.y=s.normal.y>0?e.max.y:e.min.y,Xl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},md=new Ut,gc=class n{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];md.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ys),i[s].setFromProjectionMatrix(md,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ys),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ya=class extends ki{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xc=new te,_c=new te,gd=new Ut,eo=new _a,ql=new rs,mu=new te,xd=new te,vc=class extends Yn{constructor(e=new xt,t=new ya){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)xc.fromBufferAttribute(t,s-1),_c.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=xc.distanceTo(_c);e.setAttribute("lineDistance",new je(i,1))}else Mt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ql.copy(i.boundingSphere),ql.applyMatrix4(s),ql.radius+=r,e.ray.intersectsSphere(ql)===!1)return;gd.copy(s).invert(),eo.copy(e.ray).applyMatrix4(gd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=p,x=g-1;_<x;_+=c){let h=d.getX(_),y=d.getX(_+1),T=Yl(this,e,eo,l,h,y,_);T&&t.push(T)}if(this.isLineLoop){let _=d.getX(g-1),x=d.getX(p),h=Yl(this,e,eo,l,_,x,g-1);h&&t.push(h)}}else{let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=p,x=g-1;_<x;_+=c){let h=Yl(this,e,eo,l,_,_+1,_);h&&t.push(h)}if(this.isLineLoop){let _=Yl(this,e,eo,l,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yl(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(xc.fromBufferAttribute(o,s),_c.fromBufferAttribute(o,r),t.distanceSqToSegment(xc,_c,mu,xd)>i)return;mu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(mu);if(!(c<e.near||c>e.far))return{distance:c,point:xd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var _d=new te,vd=new te,xo=class extends vc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)_d.fromBufferAttribute(t,s),vd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+_d.distanceTo(vd);e.setAttribute("lineDistance",new je(i,1))}else Mt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var yc=class extends ki{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yd=new Ut,Eu=new _a,Zl=new rs,Jl=new te,Ma=class extends Yn{constructor(e=new xt,t=new yc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zl.copy(i.boundingSphere),Zl.applyMatrix4(s),Zl.radius+=r,e.ray.intersectsSphere(Zl)===!1)return;yd.copy(s).invert(),Eu.copy(e.ray).applyMatrix4(yd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,_=p;g<_;g++){let x=c.getX(g);Jl.fromBufferAttribute(f,x),Md(Jl,x,l,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=u,_=p;g<_;g++)Jl.fromBufferAttribute(f,g),Md(Jl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Md(n,e,t,i,s,r,a){let o=Eu.distanceSqToPoint(n);if(o<t){let l=new te;Eu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var _o=class extends In{constructor(e=[],t=Us,i,s,r,a,o,l,c,d){super(e,t,i,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ps=class extends In{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Is=class extends In{constructor(e,t,i=Wi,s,r,a,o=An,l=An,c,d=ns,f=1){if(d!==ns&&d!==ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vo=class extends Is{constructor(e,t=Wi,i=Us,s,r,a=An,o=An,l,c=ns){let d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yo=class extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bn=class n extends xt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],f=[],u=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(f,2));function g(_,x,h,y,T,v,b,E,m,S,N){let C=v/m,D=b/S,U=v/2,I=b/2,q=E/2,K=m+1,P=S+1,B=0,F=0,z=new te;for(let Z=0;Z<P;Z++){let ne=Z*D-I;for(let oe=0;oe<K;oe++){let ve=oe*C-U;z[_]=ve*y,z[x]=ne*T,z[h]=q,c.push(z.x,z.y,z.z),z[_]=0,z[x]=0,z[h]=E>0?1:-1,d.push(z.x,z.y,z.z),f.push(oe/m),f.push(1-Z/S),B+=1}}for(let Z=0;Z<S;Z++)for(let ne=0;ne<m;ne++){let oe=u+ne+K*Z,ve=u+ne+K*(Z+1),j=u+(ne+1)+K*(Z+1),ue=u+(ne+1)+K*Z;l.push(oe,ve,ue),l.push(ve,j,ue),F+=6}o.addGroup(p,F,N),p+=F,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ls=class n extends xt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new te,d=new we;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let p=i+f/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[u]/e+1)/2,d.y=(a[u+1]/e+1)/2,l.push(d.x,d.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(o,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},It=class n extends xt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],f=[],u=[],p=[],g=0,_=[],x=i/2,h=0;y(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(d),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(p,2));function y(){let v=new te,b=new te,E=0,m=(t-e)/i;for(let S=0;S<=r;S++){let N=[],C=S/r,D=C*(t-e)+e;for(let U=0;U<=s;U++){let I=U/s,q=I*l+o,K=Math.sin(q),P=Math.cos(q);b.x=D*K,b.y=-C*i+x,b.z=D*P,f.push(b.x,b.y,b.z),v.set(K,m,P).normalize(),u.push(v.x,v.y,v.z),p.push(I,1-C),N.push(g++)}_.push(N)}for(let S=0;S<s;S++)for(let N=0;N<r;N++){let C=_[N][S],D=_[N+1][S],U=_[N+1][S+1],I=_[N][S+1];(e>0||N!==0)&&(d.push(C,D,I),E+=3),(t>0||N!==r-1)&&(d.push(D,U,I),E+=3)}c.addGroup(h,E,0),h+=E}function T(v){let b=g,E=new we,m=new te,S=0,N=v===!0?e:t,C=v===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,x*C,0),u.push(0,C,0),p.push(.5,.5),g++;let D=g;for(let U=0;U<=s;U++){let q=U/s*l+o,K=Math.cos(q),P=Math.sin(q);m.x=N*P,m.y=x*C,m.z=N*K,f.push(m.x,m.y,m.z),u.push(0,C,0),E.x=K*.5+.5,E.y=P*.5*C+.5,p.push(E.x,E.y),g++}for(let U=0;U<s;U++){let I=b+U,q=D+U;v===!0?d.push(q,q+1,I):d.push(q+1,q,I),S+=3}c.addGroup(h,S,v===!0?1:2),h+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},oi=class n extends It{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mo=class n extends xt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),d(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let T=new te,v=new te,b=new te;for(let E=0;E<t.length;E+=3)p(t[E+0],T),p(t[E+1],v),p(t[E+2],b),l(T,v,b,y)}function l(y,T,v,b){let E=b+1,m=[];for(let S=0;S<=E;S++){m[S]=[];let N=y.clone().lerp(v,S/E),C=T.clone().lerp(v,S/E),D=E-S;for(let U=0;U<=D;U++)U===0&&S===E?m[S][U]=N:m[S][U]=N.clone().lerp(C,U/D)}for(let S=0;S<E;S++)for(let N=0;N<2*(E-S)-1;N++){let C=Math.floor(N/2);N%2===0?(u(m[S][C+1]),u(m[S+1][C]),u(m[S][C])):(u(m[S][C+1]),u(m[S+1][C+1]),u(m[S+1][C]))}}function c(y){let T=new te;for(let v=0;v<r.length;v+=3)T.x=r[v+0],T.y=r[v+1],T.z=r[v+2],T.normalize().multiplyScalar(y),r[v+0]=T.x,r[v+1]=T.y,r[v+2]=T.z}function d(){let y=new te;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];let v=x(y)/2/Math.PI+.5,b=h(y)/Math.PI+.5;a.push(v,1-b)}g(),f()}function f(){for(let y=0;y<a.length;y+=6){let T=a[y+0],v=a[y+2],b=a[y+4],E=Math.max(T,v,b),m=Math.min(T,v,b);E>.9&&m<.1&&(T<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),b<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function p(y,T){let v=y*3;T.x=e[v+0],T.y=e[v+1],T.z=e[v+2]}function g(){let y=new te,T=new te,v=new te,b=new te,E=new we,m=new we,S=new we;for(let N=0,C=0;N<r.length;N+=9,C+=6){y.set(r[N+0],r[N+1],r[N+2]),T.set(r[N+3],r[N+4],r[N+5]),v.set(r[N+6],r[N+7],r[N+8]),E.set(a[C+0],a[C+1]),m.set(a[C+2],a[C+3]),S.set(a[C+4],a[C+5]),b.copy(y).add(T).add(v).divideScalar(3);let D=x(b);_(E,C+0,y,D),_(m,C+2,T,D),_(S,C+4,v,D)}}function _(y,T,v,b){b<0&&y.x===1&&(a[T]=y.x-1),v.x===0&&v.z===0&&(a[T]=b/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function h(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var _i=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Mt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let d=i[s],u=i[s+1]-d,p=(a-d)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new we:new te);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new te,s=[],r=[],a=[],o=new te,l=new Ut;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new te)}r[0]=new te,a[0]=new te;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=c&&(c=d,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ot(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ot(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ba=class extends _i{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new we){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*d-p*f+this.aX,c=u*f+p*d+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Mc=class extends ba{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ef(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,f){let u=(a-r)/c-(o-r)/(c+d)+(o-a)/d,p=(o-a)/d-(l-a)/(d+f)+(l-o)/f;u*=d,p*=d,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var bd=new te,Sd=new te,gu=new ef,xu=new ef,_u=new ef,vi=class extends _i{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new te){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(Sd.subVectors(s[0],s[1]).add(s[0]),c=Sd);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(bd.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=bd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p);_<1e-4&&(_=1),g<1e-4&&(g=_),x<1e-4&&(x=_),gu.initNonuniformCatmullRom(c.x,f.x,u.x,d.x,g,_,x),xu.initNonuniformCatmullRom(c.y,f.y,u.y,d.y,g,_,x),_u.initNonuniformCatmullRom(c.z,f.z,u.z,d.z,g,_,x)}else this.curveType==="catmullrom"&&(gu.initCatmullRom(c.x,f.x,u.x,d.x,this.tension),xu.initCatmullRom(c.y,f.y,u.y,d.y,this.tension),_u.initCatmullRom(c.z,f.z,u.z,d.z,this.tension));return i.set(gu.calc(l),xu.calc(l),_u.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new te().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ed(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Sm(n,e){let t=1-n;return t*t*e}function Em(n,e){return 2*(1-n)*n*e}function Tm(n,e){return n*n*e}function so(n,e,t,i){return Sm(n,e)+Em(n,t)+Tm(n,i)}function wm(n,e){let t=1-n;return t*t*t*e}function Am(n,e){let t=1-n;return 3*t*t*n*e}function Rm(n,e){return 3*(1-n)*n*n*e}function Cm(n,e){return n*n*n*e}function ro(n,e,t,i,s){return wm(n,e)+Am(n,t)+Rm(n,i)+Cm(n,s)}var bo=class extends _i{constructor(e=new we,t=new we,i=new we,s=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new we){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ro(e,s.x,r.x,a.x,o.x),ro(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bc=class extends _i{constructor(e=new te,t=new te,i=new te,s=new te){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new te){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ro(e,s.x,r.x,a.x,o.x),ro(e,s.y,r.y,a.y,o.y),ro(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},So=class extends _i{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ti=class extends _i{constructor(e=new te,t=new te){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new te){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eo=class extends _i{constructor(e=new we,t=new we,i=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new we){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(so(e,s.x,r.x,a.x),so(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mr=class extends _i{constructor(e=new te,t=new te,i=new te){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new te){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(so(e,s.x,r.x,a.x),so(e,s.y,r.y,a.y),so(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},To=class extends _i{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Ed(o,l.x,c.x,d.x,f.x),Ed(o,l.y,c.y,d.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new we().fromArray(s))}return this}},Sc=Object.freeze({__proto__:null,ArcCurve:Mc,CatmullRomCurve3:vi,CubicBezierCurve:bo,CubicBezierCurve3:bc,EllipseCurve:ba,LineCurve:So,LineCurve3:Ti,QuadraticBezierCurve:Eo,QuadraticBezierCurve3:Mr,SplineCurve:To}),Ec=class extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Sc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},wi=class extends Ec{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new So(this.currentPoint.clone(),new we(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Eo(this.currentPoint.clone(),new we(e,t),new we(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new bo(this.currentPoint.clone(),new we(e,t),new we(i,s),new we(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new To(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new ba(e,t,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},fn=class extends wi{constructor(e){super(e),this.uuid=Bs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new wi().fromJSON(s))}return this}};function Pm(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=vp(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Um(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let d=o,f=l;for(let u=t;u<s;u+=t){let p=n[u],g=n[u+1];p<o&&(o=p),g<l&&(l=g),p>d&&(d=p),g>f&&(f=g)}c=Math.max(d-o,f-l),c=c!==0?32767/c:0}return wo(r,a,t,o,l,c,0),a}function vp(n,e,t,i,s){let r;if(s===qm(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Td(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Td(a/i|0,n[a],n[a+1],r);return r&&Sa(r,r.next)&&(Ro(r),r=r.next),r}function br(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Sa(t,t.next)||wn(t.prev,t,t.next)===0)){if(Ro(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function wo(n,e,t,i,s,r,a){if(!n)return;!a&&r&&zm(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Lm(n,i,s,r):Im(n)){e.push(l.i,n.i,c.i),Ro(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Dm(br(n),e),wo(n,e,t,i,s,r,2)):a===2&&Nm(n,e,t,i,s,r):wo(br(n),e,t,i,s,r,1);break}}}function Im(n){let e=n.prev,t=n,i=n.next;if(wn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,d=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=d&&g.x<=u&&g.y>=f&&g.y<=p&&to(s,o,r,l,a,c,g.x,g.y)&&wn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Lm(n,e,t,i){let s=n.prev,r=n,a=n.next;if(wn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,f=r.y,u=a.y,p=Math.min(o,l,c),g=Math.min(d,f,u),_=Math.max(o,l,c),x=Math.max(d,f,u),h=Tu(p,g,e,t,i),y=Tu(_,x,e,t,i),T=n.prevZ,v=n.nextZ;for(;T&&T.z>=h&&v&&v.z<=y;){if(T.x>=p&&T.x<=_&&T.y>=g&&T.y<=x&&T!==s&&T!==a&&to(o,d,l,f,c,u,T.x,T.y)&&wn(T.prev,T,T.next)>=0||(T=T.prevZ,v.x>=p&&v.x<=_&&v.y>=g&&v.y<=x&&v!==s&&v!==a&&to(o,d,l,f,c,u,v.x,v.y)&&wn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;T&&T.z>=h;){if(T.x>=p&&T.x<=_&&T.y>=g&&T.y<=x&&T!==s&&T!==a&&to(o,d,l,f,c,u,T.x,T.y)&&wn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;v&&v.z<=y;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=x&&v!==s&&v!==a&&to(o,d,l,f,c,u,v.x,v.y)&&wn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Dm(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Sa(i,s)&&Mp(i,t,t.next,s)&&Ao(i,s)&&Ao(s,i)&&(e.push(i.i,t.i,s.i),Ro(t),Ro(t.next),t=n=s),t=t.next}while(t!==n);return br(t)}function Nm(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Vm(a,o)){let l=bp(a,o);a=br(a,a.next),l=br(l,l.next),wo(a,e,t,i,s,r,0),wo(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Um(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=vp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Gm(c))}s.sort(Fm);for(let r=0;r<s.length;r++)t=Bm(s[r],t);return t}function Fm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Bm(n,e){let t=Om(n,e);if(!t)return e;let i=bp(t,n);return br(i,i.next),br(t,t.next)}function Om(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Sa(n,t))return t;do{if(Sa(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&yp(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let f=Math.abs(s-t.y)/(i-t.x);Ao(t,n)&&(f<d||f===d&&(t.x>a.x||t.x===a.x&&Hm(a,t)))&&(a=t,d=f)}t=t.next}while(t!==o);return a}function Hm(n,e){return wn(n.prev,n,e.prev)<0&&wn(e.next,n,n.next)<0}function zm(n,e,t,i){let s=n;do s.z===0&&(s.z=Tu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,km(s)}function km(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Tu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Gm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function yp(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function to(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&yp(n,e,t,i,s,r,a,o)}function Vm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Wm(n,e)&&(Ao(n,e)&&Ao(e,n)&&Xm(n,e)&&(wn(n.prev,n,e.prev)||wn(n,e.prev,e))||Sa(n,e)&&wn(n.prev,n,n.next)>0&&wn(e.prev,e,e.next)>0)}function wn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Sa(n,e){return n.x===e.x&&n.y===e.y}function Mp(n,e,t,i){let s=Kl(wn(n,e,t)),r=Kl(wn(n,e,i)),a=Kl(wn(t,i,n)),o=Kl(wn(t,i,e));return!!(s!==r&&a!==o||s===0&&$l(n,t,e)||r===0&&$l(n,i,e)||a===0&&$l(t,n,i)||o===0&&$l(t,e,i))}function $l(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Kl(n){return n>0?1:n<0?-1:0}function Wm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Mp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ao(n,e){return wn(n.prev,n,n.next)<0?wn(n,e,n.next)>=0&&wn(n,n.prev,e)>=0:wn(n,e,n.prev)<0||wn(n,n.next,e)<0}function Xm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function bp(n,e){let t=wu(n.i,n.x,n.y),i=wu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Td(n,e,t,i){let s=wu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ro(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function wu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qm(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Au=class{static triangulate(e,t,i=2){return Pm(e,t,i)}},_r=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];wd(e),Ad(i,e);let a=e.length;t.forEach(wd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Ad(i,t[l]);let o=Au.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function wd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ad(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var _n=class n extends xt{constructor(e=new fn([new we(.5,.5),new we(-.5,.5),new we(-.5,-.5),new we(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new je(s,3)),this.setAttribute("uv",new je(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,h=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Ym,T,v=!1,b,E,m,S;if(h){T=h.getSpacedPoints(d),v=!0,u=!1;let Q=h.isCatmullRomCurve3?h.closed:!1;b=h.computeFrenetFrames(d,Q),E=new te,m=new te,S=new te}u||(x=0,p=0,g=0,_=0);let N=o.extractPoints(c),C=N.shape,D=N.holes;!_r.isClockWise(C)&&(C=C.reverse());for(let Q=0,X=D.length;Q<X;Q++){let G=D[Q];_r.isClockWise(G)&&(D[Q]=G.reverse())}function I(Q){let G=10000000000000001e-36,se=Q[0];for(let ee=1;ee<=Q.length;ee++){let ae=ee%Q.length,re=Q[ae],pe=re.x-se.x,Pe=re.y-se.y,$e=pe*pe+Pe*Pe,le=Math.max(Math.abs(re.x),Math.abs(re.y),Math.abs(se.x),Math.abs(se.y)),jt=G*le*le;if($e<=jt){Q.splice(ae,1),ee--;continue}se=re}}I(C),D.forEach(I);let q=D.length,K=C;for(let Q=0;Q<q;Q++){let X=D[Q];C=C.concat(X)}function P(Q,X,G){return X||St("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(X,G)}let B=C.length;function F(Q,X,G){let se,ee,ae,re=Q.x-X.x,pe=Q.y-X.y,Pe=G.x-Q.x,$e=G.y-Q.y,le=re*re+pe*pe,jt=re*$e-pe*Pe;if(Math.abs(jt)>Number.EPSILON){let wt=Math.sqrt(le),zt=Math.sqrt(Pe*Pe+$e*$e),We=X.x-pe/wt,Gt=X.y+re/wt,dt=G.x-$e/zt,tt=G.y+Pe/zt,V=((dt-We)*$e-(tt-Gt)*Pe)/(re*$e-pe*Pe);se=We+re*V-Q.x,ee=Gt+pe*V-Q.y;let R=se*se+ee*ee;if(R<=2)return new we(se,ee);ae=Math.sqrt(R/2)}else{let wt=!1;re>Number.EPSILON?Pe>Number.EPSILON&&(wt=!0):re<-Number.EPSILON?Pe<-Number.EPSILON&&(wt=!0):Math.sign(pe)===Math.sign($e)&&(wt=!0),wt?(se=-pe,ee=re,ae=Math.sqrt(le)):(se=re,ee=pe,ae=Math.sqrt(le/2))}return new we(se/ae,ee/ae)}let z=[];for(let Q=0,X=K.length,G=X-1,se=Q+1;Q<X;Q++,G++,se++)G===X&&(G=0),se===X&&(se=0),z[Q]=F(K[Q],K[G],K[se]);let Z=[],ne,oe=z.concat();for(let Q=0,X=q;Q<X;Q++){let G=D[Q];ne=[];for(let se=0,ee=G.length,ae=ee-1,re=se+1;se<ee;se++,ae++,re++)ae===ee&&(ae=0),re===ee&&(re=0),ne[se]=F(G[se],G[ae],G[re]);Z.push(ne),oe=oe.concat(ne)}let ve;if(x===0)ve=_r.triangulateShape(K,D);else{let Q=[],X=[];for(let G=0;G<x;G++){let se=G/x,ee=p*Math.cos(se*Math.PI/2),ae=g*Math.sin(se*Math.PI/2)+_;for(let re=0,pe=K.length;re<pe;re++){let Pe=P(K[re],z[re],ae);ge(Pe.x,Pe.y,-ee),se===0&&Q.push(Pe)}for(let re=0,pe=q;re<pe;re++){let Pe=D[re];ne=Z[re];let $e=[];for(let le=0,jt=Pe.length;le<jt;le++){let wt=P(Pe[le],ne[le],ae);ge(wt.x,wt.y,-ee),se===0&&$e.push(wt)}se===0&&X.push($e)}}ve=_r.triangulateShape(Q,X)}let j=ve.length,ue=g+_;for(let Q=0;Q<B;Q++){let X=u?P(C[Q],oe[Q],ue):C[Q];v?(m.copy(b.normals[0]).multiplyScalar(X.x),E.copy(b.binormals[0]).multiplyScalar(X.y),S.copy(T[0]).add(m).add(E),ge(S.x,S.y,S.z)):ge(X.x,X.y,0)}for(let Q=1;Q<=d;Q++)for(let X=0;X<B;X++){let G=u?P(C[X],oe[X],ue):C[X];v?(m.copy(b.normals[Q]).multiplyScalar(G.x),E.copy(b.binormals[Q]).multiplyScalar(G.y),S.copy(T[Q]).add(m).add(E),ge(S.x,S.y,S.z)):ge(G.x,G.y,f/d*Q)}for(let Q=x-1;Q>=0;Q--){let X=Q/x,G=p*Math.cos(X*Math.PI/2),se=g*Math.sin(X*Math.PI/2)+_;for(let ee=0,ae=K.length;ee<ae;ee++){let re=P(K[ee],z[ee],se);ge(re.x,re.y,f+G)}for(let ee=0,ae=D.length;ee<ae;ee++){let re=D[ee];ne=Z[ee];for(let pe=0,Pe=re.length;pe<Pe;pe++){let $e=P(re[pe],ne[pe],se);v?ge($e.x,$e.y+T[d-1].y,T[d-1].x+G):ge($e.x,$e.y,f+G)}}}me(),Me();function me(){let Q=s.length/3;if(u){let X=0,G=B*X;for(let se=0;se<j;se++){let ee=ve[se];Se(ee[2]+G,ee[1]+G,ee[0]+G)}X=d+x*2,G=B*X;for(let se=0;se<j;se++){let ee=ve[se];Se(ee[0]+G,ee[1]+G,ee[2]+G)}}else{for(let X=0;X<j;X++){let G=ve[X];Se(G[2],G[1],G[0])}for(let X=0;X<j;X++){let G=ve[X];Se(G[0]+B*d,G[1]+B*d,G[2]+B*d)}}i.addGroup(Q,s.length/3-Q,0)}function Me(){let Q=s.length/3,X=0;Y(K,X),X+=K.length;for(let G=0,se=D.length;G<se;G++){let ee=D[G];Y(ee,X),X+=ee.length}i.addGroup(Q,s.length/3-Q,1)}function Y(Q,X){let G=Q.length;for(;--G>=0;){let se=G,ee=G-1;ee<0&&(ee=Q.length-1);for(let ae=0,re=d+x*2;ae<re;ae++){let pe=B*ae,Pe=B*(ae+1),$e=X+se+pe,le=X+ee+pe,jt=X+ee+Pe,wt=X+se+Pe;O($e,le,jt,wt)}}}function ge(Q,X,G){l.push(Q),l.push(X),l.push(G)}function Se(Q,X,G){k(Q),k(X),k(G);let se=s.length/3,ee=y.generateTopUV(i,s,se-3,se-2,se-1);$(ee[0]),$(ee[1]),$(ee[2])}function O(Q,X,G,se){k(Q),k(X),k(se),k(X),k(G),k(se);let ee=s.length/3,ae=y.generateSideWallUV(i,s,ee-6,ee-3,ee-2,ee-1);$(ae[0]),$(ae[1]),$(ae[3]),$(ae[1]),$(ae[2]),$(ae[3])}function k(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function $(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Zm(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Sc[s.type]().fromJSON(s)),new n(i,e.options)}},Ym={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],d=e[s*3+1];return[new we(r,a),new we(o,l),new we(c,d)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],d=e[i*3+1],f=e[i*3+2],u=e[s*3],p=e[s*3+1],g=e[s*3+2],_=e[r*3],x=e[r*3+1],h=e[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new we(a,1-l),new we(c,1-f),new we(u,1-g),new we(_,1-h)]:[new we(o,1-l),new we(d,1-f),new we(p,1-g),new we(x,1-h)]}};function Zm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Sr=class n extends Mo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ds=class n extends xt{constructor(e=[new we(0,-.5),new we(.5,0),new we(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Ot(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],d=1/t,f=new te,u=new we,p=new te,g=new te,_=new te,x=0,h=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:x=e[y+1].x-e[y].x,h=e[y+1].y-e[y].y,p.x=h*1,p.y=-x,p.z=h*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:x=e[y+1].x-e[y].x,h=e[y+1].y-e[y].y,p.x=h*1,p.y=-x,p.z=h*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let y=0;y<=t;y++){let T=i+y*d*s,v=Math.sin(T),b=Math.cos(T);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*v,f.y=e[E].y,f.z=e[E].x*b,a.push(f.x,f.y,f.z),u.x=y/t,u.y=E/(e.length-1),o.push(u.x,u.y);let m=l[3*E+0]*v,S=l[3*E+1],N=l[3*E+0]*b;c.push(m,S,N)}}for(let y=0;y<t;y++)for(let T=0;T<e.length-1;T++){let v=T+y*e.length,b=v,E=v+e.length,m=v+e.length+1,S=v+1;r.push(b,E,S),r.push(m,S,E)}this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("uv",new je(o,2)),this.setAttribute("normal",new je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Er=class n extends Mo{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Qt=class n extends xt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,f=e/o,u=t/l,p=[],g=[],_=[],x=[];for(let h=0;h<d;h++){let y=h*u-a;for(let T=0;T<c;T++){let v=T*f-r;g.push(v,-y,0),_.push(0,0,1),x.push(T/o),x.push(1-h/l)}}for(let h=0;h<l;h++)for(let y=0;y<o;y++){let T=y+c*h,v=y+c*(h+1),b=y+1+c*(h+1),E=y+1+c*h;p.push(T,v,E),p.push(v,b,E)}this.setIndex(p),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(_,3)),this.setAttribute("uv",new je(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Gi=class n extends xt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],d=[],f=e,u=(t-e)/s,p=new te,g=new we;for(let _=0;_<=s;_++){for(let x=0;x<=i;x++){let h=r+x/i*a;p.x=f*Math.cos(h),p.y=f*Math.sin(h),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,d.push(g.x,g.y)}f+=u}for(let _=0;_<s;_++){let x=_*(i+1);for(let h=0;h<i;h++){let y=h+x,T=y,v=y+i+1,b=y+i+2,E=y+1;o.push(T,v,E),o.push(v,b,E)}}this.setIndex(o),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Vt=class n extends xt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,d=[],f=new te,u=new te,p=[],g=[],_=[],x=[];for(let h=0;h<=i;h++){let y=[],T=h/i,v=a+T*o,b=e*Math.cos(v),E=Math.sqrt(e*e-b*b),m=0;h===0&&a===0?m=.5/t:h===i&&l===Math.PI&&(m=-.5/t);for(let S=0;S<=t;S++){let N=S/t,C=s+N*r;f.x=-E*Math.cos(C),f.y=b,f.z=E*Math.sin(C),g.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),x.push(N+m,1-T),y.push(c++)}d.push(y)}for(let h=0;h<i;h++)for(let y=0;y<t;y++){let T=d[h][y+1],v=d[h][y],b=d[h+1][y],E=d[h+1][y+1];(h!==0||a>0)&&p.push(T,v,E),(h!==i-1||l<Math.PI)&&p.push(v,b,E)}this.setIndex(p),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(_,3)),this.setAttribute("uv",new je(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wt=class n extends xt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],d=[],f=[],u=new te,p=new te,g=new te;for(let _=0;_<=i;_++){let x=a+_/i*o;for(let h=0;h<=s;h++){let y=h/s*r;p.x=(e+t*Math.cos(x))*Math.cos(y),p.y=(e+t*Math.cos(x))*Math.sin(y),p.z=t*Math.sin(x),c.push(p.x,p.y,p.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),g.subVectors(p,u).normalize(),d.push(g.x,g.y,g.z),f.push(h/s),f.push(_/i)}}for(let _=1;_<=i;_++)for(let x=1;x<=s;x++){let h=(s+1)*_+x-1,y=(s+1)*(_-1)+x-1,T=(s+1)*(_-1)+x,v=(s+1)*_+x;l.push(h,y,v),l.push(y,T,v)}this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ln=class n extends xt{constructor(e=new Mr(new te(-1,-1,0),new te(-1,1,0),new te(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new te,l=new te,c=new we,d=new te,f=[],u=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(p,2));function _(){for(let T=0;T<t;T++)x(T);x(r===!1?t:0),y(),h()}function x(T){d=e.getPointAt(T/t,d);let v=a.normals[T],b=a.binormals[T];for(let E=0;E<=s;E++){let m=E/s*Math.PI*2,S=Math.sin(m),N=-Math.cos(m);l.x=N*v.x+S*b.x,l.y=N*v.y+S*b.y,l.z=N*v.z+S*b.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=d.x+i*l.x,o.y=d.y+i*l.y,o.z=d.z+i*l.z,f.push(o.x,o.y,o.z)}}function h(){for(let T=1;T<=t;T++)for(let v=1;v<=s;v++){let b=(s+1)*(T-1)+(v-1),E=(s+1)*T+(v-1),m=(s+1)*T+v,S=(s+1)*(T-1)+v;g.push(b,E,S),g.push(E,m,S)}}function y(){for(let T=0;T<=t;T++)for(let v=0;v<=s;v++)c.x=T/t,c.y=v/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Sc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ir(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Rd(s))s.isRenderTargetTexture?(Mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Rd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function jn(n){let e={};for(let t=0;t<n.length;t++){let i=Ir(n[t]);for(let s in i)e[s]=i[s]}return e}function Rd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Jm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function tf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:kt.workingColorSpace}var Os={clone:Ir,merge:jn},$m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$m,this.fragmentShader=Km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ir(e.uniforms),this.uniformsGroups=Jm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Be().setHex(s.value);break;case"v2":this.uniforms[i].value=new we().fromArray(s.value);break;case"v3":this.uniforms[i].value=new te().fromArray(s.value);break;case"v4":this.uniforms[i].value=new hn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Rt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ut().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ea=class extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Kt=class extends ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bh,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Tc=class extends ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wc=class extends ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function aa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ql(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Zs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ac=class extends Zs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mu,endingEnd:Mu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bu:r=e,o=2*t-i;break;case Su:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case bu:a=e,l=2*i-t;break;case Su:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),_=g*g,x=_*g,h=-u*x+2*u*_-u*g,y=(1+u)*x+(-1.5-2*u)*_+(-.5+u)*g+1,T=(-1-p)*x+(1.5+p)*_+.5*g,v=p*x-p*_;for(let b=0;b!==o;++b)r[b]=h*a[d+b]+y*a[c+b]+T*a[l+b]+v*a[f+b];return r}},Rc=class extends Zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(i-t)/(s-t),f=1-d;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*d;return r}},Cc=class extends Zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pc=class extends Zs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this.inTangents,f=this.outTangents;if(!d||!f){let g=(i-t)/(s-t),_=1-g;for(let x=0;x!==o;++x)r[x]=a[c+x]*_+a[l+x]*g;return r}let u=o*2,p=e-1;for(let g=0;g!==o;++g){let _=a[c+g],x=a[l+g],h=p*u+g*2,y=f[h],T=f[h+1],v=e*u+g*2,b=d[v],E=d[v+1],m=jm(i,t,y,b,s);r[g]=Sp(m,_,T,E,x)}return r}};function Sp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Qm(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function jm(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Sp(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Qm(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var yi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=aa(t,this.TimeBufferType),this.values=aa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:aa(e.times,Array),values:aa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ql(e.settings)&&(i.settings={inTangents:aa(e.settings.inTangents,Array),outTangents:aa(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Pc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ao:t=this.InterpolantFactoryMethodDiscrete;break;case fc:t=this.InterpolantFactoryMethodLinear;break;case nc:t=this.InterpolantFactoryMethodSmooth;break;case yu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Mt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ao;case this.InterpolantFactoryMethodLinear:return fc;case this.InterpolantFactoryMethodSmooth:return nc;case this.InterpolantFactoryMethodBezier:return yu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ql(this.settings)&&(Cd(this.settings.inTangents,e),Cd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ql(this.settings)&&(Pd(this.settings.inTangents,e),Pd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(St("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(St("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){St("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){St("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&k0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){St("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===nc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*i,u=f-i,p=f+i;for(let g=0;g!==i;++g){let _=t[f+g];if(_!==t[u+g]||_!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ql(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Cd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Pd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=fc;var Js=class extends yi{constructor(e,t,i){super(e,t,i)}};Js.prototype.ValueTypeName="bool";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=ao;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}};Ic.prototype.ValueTypeName="color";var Lc=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}};Lc.prototype.ValueTypeName="number";var Dc=class extends Zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let d=c+o;c!==d;c+=4)Nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Co=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Dc(this.times,this.values,this.getValueSize(),e)}};Co.prototype.ValueTypeName="quaternion";Co.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends yi{constructor(e,t,i){super(e,t,i)}};$s.prototype.ValueTypeName="string";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=ao;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}};Nc.prototype.ValueTypeName="vector";var Uc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,f){return c.push(d,f),this},this.removeHandler=function(d){let f=c.indexOf(d);return f!==-1&&c.splice(f,2),this},this.getHandler=function(d){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ep=new Uc,Fc=class{constructor(e){this.manager=e!==void 0?e:Ep,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ta=class extends Yn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vi=class extends Ta{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},vu=new Ut,Id=new te,Ld=new te,Po=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new hn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Id.setFromMatrixPosition(e.matrixWorld),t.position.copy(Id),Ld.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ld),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){vu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(vu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ua||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(vu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},jl=new te,ec=new Nn,Qi=new te,Io=class extends Yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jl,ec,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jl,ec,Qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(jl,ec,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jl,ec,Qi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qs=new te,Dd=new we,Nd=new we,xn=class extends Io{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=da*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return da*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qs.x,qs.y).multiplyScalar(-e/qs.z),qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qs.x,qs.y).multiplyScalar(-e/qs.z)}getViewSize(e,t){return this.getViewBounds(e,Dd,Nd),t.subVectors(Nd,Dd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(no*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ru=class extends Po{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}},Hn=class extends Ta{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ru}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Tr=class extends Io{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cu=class extends Po{constructor(){super(new Tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ai=class extends Ta{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yn.DEFAULT_UP),this.updateMatrix(),this.target=new Yn,this.shadow=new Cu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var oa=-90,la=1,wa=class extends Yn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(oa,la,e,t);s.layers=this.layers,this.add(s);let r=new xn(oa,la,e,t);r.layers=this.layers,this.add(r);let a=new xn(oa,la,e,t);a.layers=this.layers,this.add(a);let o=new xn(oa,la,e,t);o.layers=this.layers,this.add(o);let l=new xn(oa,la,e,t);l.layers=this.layers,this.add(l);let c=new xn(oa,la,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(f,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Bc=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Lo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=e1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function e1(){this._document.hidden===!1&&this.reset()}var nf="\\[\\]\\.:\\/",t1=new RegExp("["+nf+"]","g"),sf="[^"+nf+"]",n1="[^"+nf.replace("\\.","")+"]",i1=/((?:WC+[\/:])*)/.source.replace("WC",sf),s1=/(WCOD+)?/.source.replace("WCOD",n1),r1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sf),a1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sf),o1=new RegExp("^"+i1+s1+r1+a1+"$"),l1=["material","materials","bones","map"],tc=["__proto__","constructor","prototype"],Pu=class{constructor(e,t,i){let s=i||gn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},gn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(t1,"")}static parseTrackName(e){let t=o1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);l1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Mt("PropertyBinding: No target node found for track: "+this.path+".");return}if(tc.includes(i)||tc.includes(t.objectIndex)||tc.includes(s)||tc.includes(r)){St("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){St("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){St("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){St("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){St("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){St("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){St("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){St("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;St("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){St("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){St("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){St("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gn.Composite=Pu;gn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gn.prototype.GetterByBindingType=[gn.prototype._getValue_direct,gn.prototype._getValue_array,gn.prototype._getValue_arrayElement,gn.prototype._getValue_toArray];gn.prototype.SetterByBindingTypeAndVersioning=[[gn.prototype._setValue_direct,gn.prototype._setValue_direct_setNeedsUpdate,gn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_array,gn.prototype._setValue_array_setNeedsUpdate,gn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_arrayElement,gn.prototype._setValue_arrayElement_setNeedsUpdate,gn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_fromArray,gn.prototype._setValue_fromArray_setNeedsUpdate,gn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ky=new Float32Array(1);var Iu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function rf(n,e,t,i){let s=c1(i);switch(t){case Wu:return n*e;case Gc:return n*e/s.components*s.byteLength;case Vc:return n*e/s.components*s.byteLength;case js:return n*e*2/s.components*s.byteLength;case Wc:return n*e*2/s.components*s.byteLength;case Xu:return n*e*3/s.components*s.byteLength;case Xi:return n*e*4/s.components*s.byteLength;case Xc:return n*e*4/s.components*s.byteLength;case ko:case Go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vo:case Wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yc:case Jc:return Math.max(n,16)*Math.max(e,8)/4;case qc:case Zc:return Math.max(n,8)*Math.max(e,8)/2;case $c:case Kc:case jc:case eh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qc:case Xo:case th:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ih:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case sh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case rh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ah:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case oh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case lh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ch:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case hh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case uh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case fh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case dh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ph:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case mh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case gh:case xh:case _h:return Math.ceil(n/4)*Math.ceil(e/4)*16;case vh:case yh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case qo:case Mh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function c1(n){switch(n){case fi:case zu:return{byteLength:1,components:1};case Ca:case ku:case Pn:return{byteLength:2,components:1};case zc:case kc:return{byteLength:2,components:4};case Wi:case Hc:case li:return{byteLength:4,components:1};case Gu:case Vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function qp(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function p1(n){let e=new WeakMap;function t(l,c){let d=l.array,f=l.usage,u=d.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,d,f),l.onUploadCallback();let g;if(d instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)g=n.HALF_FLOAT;else if(d instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=n.SHORT;else if(d instanceof Uint32Array)g=n.UNSIGNED_INT;else if(d instanceof Int32Array)g=n.INT;else if(d instanceof Int8Array)g=n.BYTE;else if(d instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,d){let f=c.array,u=c.updateRanges;if(n.bindBuffer(d,l),u.length===0)n.bufferSubData(d,0,f);else{u.sort(s);let p=0;for(let g=1;g<u.length;g++){let _=u[p],x=u[g];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++p,u[p]=x)}u.length=p+1;for(let g=0,_=u.length;g<_;g++){let x=u[g];n.bufferSubData(d,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var m1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g1=`#ifdef USE_ALPHAHASH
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
#endif`,x1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M1=`#ifdef USE_AOMAP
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
#endif`,b1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S1=`#ifdef USE_BATCHING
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
#endif`,E1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R1=`#ifdef USE_IRIDESCENCE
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
#endif`,C1=`#ifdef USE_BUMPMAP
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
#endif`,P1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,U1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,F1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,B1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,O1=`#define PI 3.141592653589793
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
} // validated`,z1=`vec3 transformedNormal = objectNormal;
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
#endif`,k1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,W1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X1="gl_FragColor = linearToOutputTexel( gl_FragColor );",q1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Y1=`#ifdef USE_ENVMAP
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
#endif`,Z1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,J1=`#ifdef USE_ENVMAP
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
#endif`,$1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K1=`#ifdef USE_ENVMAP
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
#endif`,Q1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ng=`#ifdef USE_GRADIENTMAP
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
}`,ig=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ag=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,og=`#ifdef USE_ANISOTROPY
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
#endif`,lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fg=`PhysicalMaterial material;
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
#endif`,dg=`uniform sampler2D dfgLUT;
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
}`,pg=`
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
#endif`,mg=`#if defined( RE_IndirectDiffuse )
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
#endif`,gg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tg=`#if defined( USE_POINTS_UV )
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
#endif`,wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ig=`#ifdef USE_MORPHTARGETS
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
#endif`,Lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Og=`#ifdef USE_NORMALMAP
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
#endif`,Hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ex=`float getShadowMask() {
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
}`,tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sx=`#ifdef USE_SKINNING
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
#endif`,rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ox=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cx=`#ifdef USE_TRANSMISSION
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
#endif`,hx=`#ifdef USE_TRANSMISSION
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gx=`uniform sampler2D t2D;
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`uniform float backgroundBlurriness;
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`#include <common>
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
}`,bx=`#if DEPTH_PACKING == 3200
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
}`,Sx=`#define DISTANCE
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
}`,Ex=`#define DISTANCE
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`uniform float scale;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Cx=`#include <common>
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
}`,Px=`uniform vec3 diffuse;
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
}`,Ix=`#define LAMBERT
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
}`,Lx=`#define LAMBERT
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
}`,Dx=`#define MATCAP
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
}`,Nx=`#define MATCAP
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
}`,Ux=`#define NORMAL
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
}`,Fx=`#define NORMAL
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
}`,Bx=`#define PHONG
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
}`,Ox=`#define PHONG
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
}`,Hx=`#define STANDARD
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
}`,zx=`#define STANDARD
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
}`,kx=`#define TOON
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
}`,Gx=`#define TOON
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
}`,Vx=`uniform float size;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,Xx=`#include <common>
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
}`,qx=`uniform vec3 color;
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
}`,Yx=`uniform float rotation;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:m1,alphahash_pars_fragment:g1,alphamap_fragment:x1,alphamap_pars_fragment:_1,alphatest_fragment:v1,alphatest_pars_fragment:y1,aomap_fragment:M1,aomap_pars_fragment:b1,batching_pars_vertex:S1,batching_vertex:E1,begin_vertex:T1,beginnormal_vertex:w1,bsdfs:A1,iridescence_fragment:R1,bumpmap_pars_fragment:C1,clipping_planes_fragment:P1,clipping_planes_pars_fragment:I1,clipping_planes_pars_vertex:L1,clipping_planes_vertex:D1,color_fragment:N1,color_pars_fragment:U1,color_pars_vertex:F1,color_vertex:B1,common:O1,defaultnormal_vertex:z1,displacementmap_pars_vertex:k1,displacementmap_vertex:G1,emissivemap_fragment:V1,emissivemap_pars_fragment:W1,colorspace_fragment:X1,colorspace_pars_fragment:q1,envmap_fragment:Y1,envmap_common_pars_fragment:Z1,envmap_pars_fragment:J1,envmap_pars_vertex:$1,envmap_physical_pars_fragment:og,envmap_vertex:K1,fog_vertex:Q1,fog_pars_vertex:j1,fog_fragment:eg,fog_pars_fragment:tg,gradientmap_pars_fragment:ng,lightmap_pars_fragment:ig,lights_lambert_fragment:sg,lights_lambert_pars_fragment:rg,lights_pars_begin:ag,lights_toon_fragment:lg,lights_toon_pars_fragment:cg,lights_phong_fragment:hg,lights_phong_pars_fragment:ug,lights_physical_fragment:fg,lights_physical_pars_fragment:dg,lights_fragment_begin:pg,lights_fragment_maps:mg,lights_fragment_end:gg,lightprobes_pars_fragment:xg,logdepthbuf_fragment:_g,logdepthbuf_pars_fragment:vg,logdepthbuf_pars_vertex:yg,logdepthbuf_vertex:Mg,map_fragment:bg,map_pars_fragment:Sg,map_particle_fragment:Eg,map_particle_pars_fragment:Tg,metalnessmap_fragment:wg,metalnessmap_pars_fragment:Ag,morphinstance_vertex:Rg,morphcolor_vertex:Cg,morphnormal_vertex:Pg,morphtarget_pars_vertex:Ig,morphtarget_vertex:Lg,normal_fragment_begin:Dg,normal_fragment_maps:Ng,normal_pars_fragment:Ug,normal_pars_vertex:Fg,normal_vertex:Bg,normalmap_pars_fragment:Og,clearcoat_normal_fragment_begin:Hg,clearcoat_normal_fragment_maps:zg,clearcoat_pars_fragment:kg,iridescence_pars_fragment:Gg,opaque_fragment:Vg,packing:Wg,premultiplied_alpha_fragment:Xg,project_vertex:qg,dithering_fragment:Yg,dithering_pars_fragment:Zg,roughnessmap_fragment:Jg,roughnessmap_pars_fragment:$g,shadowmap_pars_fragment:Kg,shadowmap_pars_vertex:Qg,shadowmap_vertex:jg,shadowmask_pars_fragment:ex,skinbase_vertex:tx,skinning_pars_vertex:nx,skinning_vertex:ix,skinnormal_vertex:sx,specularmap_fragment:rx,specularmap_pars_fragment:ax,tonemapping_fragment:ox,tonemapping_pars_fragment:lx,transmission_fragment:cx,transmission_pars_fragment:hx,uv_pars_fragment:ux,uv_pars_vertex:fx,uv_vertex:dx,worldpos_vertex:px,background_vert:mx,background_frag:gx,backgroundCube_vert:xx,backgroundCube_frag:_x,cube_vert:vx,cube_frag:yx,depth_vert:Mx,depth_frag:bx,distance_vert:Sx,distance_frag:Ex,equirect_vert:Tx,equirect_frag:wx,linedashed_vert:Ax,linedashed_frag:Rx,meshbasic_vert:Cx,meshbasic_frag:Px,meshlambert_vert:Ix,meshlambert_frag:Lx,meshmatcap_vert:Dx,meshmatcap_frag:Nx,meshnormal_vert:Ux,meshnormal_frag:Fx,meshphong_vert:Bx,meshphong_frag:Ox,meshphysical_vert:Hx,meshphysical_frag:zx,meshtoon_vert:kx,meshtoon_frag:Gx,points_vert:Vx,points_frag:Wx,shadow_vert:Xx,shadow_frag:qx,sprite_vert:Yx,sprite_frag:Zx},$o=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new _o(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bn(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Un,blending:Ns});r.uniforms.tEquirect.value=t;let a=new ze(s,r),o=t.minFilter;return t.minFilter===Cr&&(t.minFilter=qn),new wa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Ah=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new wa(1,10,null),this._boxMesh=new ze(new bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Us||e.mapping===Qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=wp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Rh(n,e,t){return new $o(n,{minFilter:Cr,generateMipmaps:e,type:Pn,colorSpace:oo,depthBuffer:t})}function La(n,e,t){return new rn({name:n,uniforms:e,vertexShader:Ht.cube_vert,fragmentShader:t,side:Un,blending:Ns,depthTest:!1,depthWrite:!1})}function Tp(n){return La(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wp(n){return La(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Jx=256,Ap=256,$x=512,lf=class{constructor(e){this._cubeMapGenerator=new Ah(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Yo(6/r),16),Jx),o=Math.min(2*a,Ap),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Rh(a,!1,!1),i.texture.minFilter=qn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Kx());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(d*d),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Us||e.mapping===Qs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Yo(s),Ap),$x);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Rh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Kx(){return La("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var it={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},envMapRotation:{value:new Rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},hs={basic:{uniforms:jn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:jn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:jn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:jn([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:jn([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new Be(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:jn([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:jn([it.points,it.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:jn([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:jn([it.common,it.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:jn([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:jn([it.sprite,it.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distance:{uniforms:jn([it.common,it.displacementmap,{referencePosition:{value:new te},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distance_vert,fragmentShader:Ht.distance_frag},shadow:{uniforms:jn([it.lights,it.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};hs.physical={uniforms:jn([hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var Th={r:0,b:0,g:0},Qx=new Ut,Yp=new Rt;Yp.set(-1,0,0,0,1,0,0,0,1);function jx(n,e,t,i,s,r){let a=new Be(0),o=s===!0?0:1,l,c,d=null,f=0,u=null,p=new WeakMap,g=null;function _(b){let E=b.isScene===!0?b.background:null;if(E&&E.isTexture){let m=E.mapping;(m===Us||m===Qs||m===Ho||m===zo)&&b.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=x(b):E=e.get(E)}return E}function x(b){let E=b.background,m=p.get(b);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(b,m));let S=b.backgroundBlurriness;if(m.texture!==E||m.version!==E.pmremVersion||m.blurriness!==S){let N=E.image;if(!(N&&(E.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;g===null&&(g=new lf(n)),m.renderTarget=g.fromTexture(E,S,m.renderTarget),m.texture!==E&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),E.addEventListener("dispose",m.onTextureDispose),m.texture=E),m.version=E.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function h(b){let E=!1,m=_(b);m===null?T(a,o):m&&m.isColor&&(T(m,1),E=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(b,E){let m=_(E);m&&m.isCubeTexture?(c===void 0&&(c=new ze(new bn(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Ir(hs.backgroundCube.uniforms),vertexShader:hs.backgroundCube.vertexShader,fragmentShader:hs.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,N,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(E.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yp),c.material.toneMapped=kt.getTransfer(m.colorSpace)!==en,(d!==m||f!==m.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=m,f=m.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new ze(new Qt(2,2),new rn({name:"BackgroundMaterial",uniforms:Ir(hs.background.uniforms),vertexShader:hs.background.vertexShader,fragmentShader:hs.background.fragmentShader,side:Ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=kt.getTransfer(m.colorSpace)!==en,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(d!==m||f!==m.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,d=m,f=m.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function T(b,E){b.getRGB(Th,tf(n)),t.buffers.color.setClear(Th.r,Th.g,Th.b,E,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(b,E=1){a.set(b),o=E,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,T(a,o)},render:h,addToRenderList:y,dispose:v}}function e_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(D,U,I,q,K){let P=!1,B=f(D,q,I,U);r!==B&&(r=B,c(r.object)),P=p(D,q,I,K),P&&g(D,q,I,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,v(D,U,I,q),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function d(D){return n.deleteVertexArray(D)}function f(D,U,I,q){let K=q.wireframe===!0,P=i[U.id];P===void 0&&(P={},i[U.id]=P);let B=D.isInstancedMesh===!0?D.id:0,F=P[B];F===void 0&&(F={},P[B]=F);let z=F[I.id];z===void 0&&(z={},F[I.id]=z);let Z=z[K];return Z===void 0&&(Z=u(l()),z[K]=Z),Z}function u(D){let U=[],I=[],q=[];for(let K=0;K<t;K++)U[K]=0,I[K]=0,q[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:q,object:D,attributes:{},index:null}}function p(D,U,I,q){let K=r.attributes,P=U.attributes,B=0,F=I.getAttributes();for(let z in F)if(F[z].location>=0){let ne=K[z],oe=P[z];if(oe===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(oe=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(oe=D.instanceColor)),ne===void 0||ne.attribute!==oe||oe&&ne.data!==oe.data)return!0;B++}return r.attributesNum!==B||r.index!==q}function g(D,U,I,q){let K={},P=U.attributes,B=0,F=I.getAttributes();for(let z in F)if(F[z].location>=0){let ne=P[z];ne===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(ne=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(ne=D.instanceColor));let oe={};oe.attribute=ne,ne&&ne.data&&(oe.data=ne.data),K[z]=oe,B++}r.attributes=K,r.attributesNum=B,r.index=q}function _(){let D=r.newAttributes;for(let U=0,I=D.length;U<I;U++)D[U]=0}function x(D){h(D,0)}function h(D,U){let I=r.newAttributes,q=r.enabledAttributes,K=r.attributeDivisors;I[D]=1,q[D]===0&&(n.enableVertexAttribArray(D),q[D]=1),K[D]!==U&&(n.vertexAttribDivisor(D,U),K[D]=U)}function y(){let D=r.newAttributes,U=r.enabledAttributes;for(let I=0,q=U.length;I<q;I++)U[I]!==D[I]&&(n.disableVertexAttribArray(I),U[I]=0)}function T(D,U,I,q,K,P,B){B===!0?n.vertexAttribIPointer(D,U,I,K,P):n.vertexAttribPointer(D,U,I,q,K,P)}function v(D,U,I,q){_();let K=q.attributes,P=I.getAttributes(),B=U.defaultAttributeValues;for(let F in P){let z=P[F];if(z.location>=0){let Z=K[F];if(Z===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor)),Z!==void 0){let ne=Z.normalized,oe=Z.itemSize,ve=e.get(Z);if(ve===void 0)continue;let j=ve.buffer,ue=ve.type,me=ve.bytesPerElement,Me=ue===n.INT||ue===n.UNSIGNED_INT||Z.gpuType===Hc;if(Z.isInterleavedBufferAttribute){let Y=Z.data,ge=Y.isInterleavedBuffer===!0?Y.stride:Y.itemSize,Se=Z.offset;if(Y.isInstancedInterleavedBuffer||Y.isInstancedBufferAttribute){for(let O=0;O<z.locationSize;O++)h(z.location+O,Y.meshPerAttribute);D.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let O=0;O<z.locationSize;O++)x(z.location+O);n.bindBuffer(n.ARRAY_BUFFER,j);for(let O=0;O<z.locationSize;O++)T(z.location+O,oe/z.locationSize,ue,ne,ge*me,(Se+oe/z.locationSize*O)*me,Me)}else{if(Z.isInstancedBufferAttribute){for(let Y=0;Y<z.locationSize;Y++)h(z.location+Y,Z.meshPerAttribute);D.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Y=0;Y<z.locationSize;Y++)x(z.location+Y);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Y=0;Y<z.locationSize;Y++)T(z.location+Y,oe/z.locationSize,ue,ne,oe*me,oe/z.locationSize*Y*me,Me)}}else if(B!==void 0){let ne=B[F];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(z.location,ne);break;case 3:n.vertexAttrib3fv(z.location,ne);break;case 4:n.vertexAttrib4fv(z.location,ne);break;default:n.vertexAttrib1fv(z.location,ne)}}}}y()}function b(){N();for(let D in i){let U=i[D];for(let I in U){let q=U[I];for(let K in q){let P=q[K];for(let B in P)d(P[B].object),delete P[B];delete q[K]}}delete i[D]}}function E(D){if(i[D.id]===void 0)return;let U=i[D.id];for(let I in U){let q=U[I];for(let K in q){let P=q[K];for(let B in P)d(P[B].object),delete P[B];delete q[K]}}delete i[D.id]}function m(D){for(let U in i){let I=i[U];for(let q in I){let K=I[q];if(K[D.id]===void 0)continue;let P=K[D.id];for(let B in P)d(P[B].object),delete P[B];delete K[D.id]}}}function S(D){for(let U in i){let I=i[U],q=D.isInstancedMesh===!0?D.id:0,K=I[q];if(K!==void 0){for(let P in K){let B=K[P];for(let F in B)d(B[F].object),delete B[F];delete K[P]}delete I[q],Object.keys(I).length===0&&delete i[U]}}}function N(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:x,disableUnusedAttributes:y}}function t_(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),t.update(c,i,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let u=0;for(let p=0;p<d;p++)u+=c[p];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function n_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Xi&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let S=m===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==fi&&m!==li&&!S&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(Mt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Mt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:x,maxAttributes:h,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:v,maxSamples:b,samples:E}}function i_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Hi,o=new Rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||s;return s=u,i=f.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=d(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,_=f.clipIntersection,x=f.clipShadows,h=n.get(f);if(!s||g===null||g.length===0||r&&!x)r?d(null):c();else{let y=r?0:i,T=y*4,v=h.clippingState||null;l.value=v,v=d(g,u,T,p);for(let b=0;b!==T;++b)v[b]=t[b];h.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,u,p,g){let _=f!==null?f.length:0,x=null;if(_!==0){if(x=l.value,g!==!0||x===null){let h=p+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(x===null||x.length<h)&&(x=new Float32Array(h));for(let T=0,v=p;T!==_;++T,v+=4)a.copy(f[T]).applyMatrix4(y,o),a.normal.toArray(x,v),x[v+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,x}}var Rp=256,s_=3,r_=20,Zp=256,Jp=16,a_=3,o_=new te,l_=new Be,Ia=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ah(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=o_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(l_));let x=new wa(i,s,d);return x.position.copy(o),x.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,e.background=_,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Rp,Yo(e))}_fromTexture(e,t){e.mapping===Us||e.mapping===Qs?this._setSize(e.image.length===0?Rp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Rh(e,!1,!1),i=Math.log2(e)-s_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Rh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=c_(),this._integrationMaterial=h_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Jp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-a_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Zp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=u_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function c_(){return La("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zp}u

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
	`)}function h_(){return La("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jp}},`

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
	`)}function u_(){return La("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${r_}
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
	`)}function f_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Ho||p===zo)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new $o(g.height);return _.fromEquirectangularTexture(n,u),e.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===Ho||p===zo,_=p===Us||p===Qs;if(g||_){let x=t.get(u),h=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return i===null&&(i=new Ia(n)),x=g?i.fromEquirectangular(u,x):i.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),x.texture;if(x!==void 0)return x.texture;{let y=u.image;return g&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new Ia(n)),x=g?i.fromEquirectangular(u):i.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),u.addEventListener("dispose",d),x.texture):null}}}return u}function o(u,p){return p===Ho?u.mapping=Us:p===zo&&(u.mapping=Qs),u}function l(u){let p=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(u){let p=u.target;p.removeEventListener("dispose",d);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function d_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&es("WebGLRenderer: "+i+" extension not supported."),s}}}function p_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let x in g.attributes)e.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function d(g){let _=g.attributes;for(let x in _)e.update(_[x],n.ARRAY_BUFFER)}function f(g){let _=g.index,x=g.attributes.position,h=0;if(x===void 0)return;let y=_!==null?_.count:x.count-1,T=x.count>=65535?yr:vr,v=new T(Math.ceil(y/3)*6,1),b=v.array;if(_!==null){let m=_.array;h=_.version;for(let S=0,N=0;S<y;S+=3){let C=m[S+0],D=m[S+1],U=m[S+2];b[N++]=C,b[N++]=D,b[N++]=D,b[N++]=U,b[N++]=U,b[N++]=C}}else{h=x.version;for(let m=0,S=0;m<y;m+=3){let N=m+0,C=m+1,D=m+2;b[S++]=N,b[S++]=C,b[S++]=C,b[S++]=D,b[S++]=D,b[S++]=N}}v.version=h;let E=r.get(g);E&&e.remove(E),r.set(g,v)}function u(g){let _=r.get(g);if(_){let x=g.index;x!==null&&_.version<x.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:d,getWireframeAttribute:u,dispose:p}}function m_(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*a),t.update(u,i,1)}function c(f,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,f*a,p),t.update(u,i,p))}function d(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,p);let _=0;for(let x=0;x<p;x++)_+=u[x];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function g_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:St("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function x_(n,e,t){let i=new WeakMap,s=new hn;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0,u=i.get(o);if(u===void 0||u.count!==f){let N=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let v=o.attributes.position.count*T,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*b*4*f),m=new uo(E,v,b,f);m.type=li,m.needsUpdate=!0;let S=T*4;for(let C=0;C<f;C++){let D=x[C],U=h[C],I=y[C],q=v*b*4*C;for(let K=0;K<D.count;K++){let P=K*S;p===!0&&(s.fromBufferAttribute(D,K),E[q+P+0]=s.x,E[q+P+1]=s.y,E[q+P+2]=s.z,E[q+P+3]=0),g===!0&&(s.fromBufferAttribute(U,K),E[q+P+4]=s.x,E[q+P+5]=s.y,E[q+P+6]=s.z,E[q+P+7]=0),_===!0&&(s.fromBufferAttribute(I,K),E[q+P+8]=s.x,E[q+P+9]=s.y,E[q+P+10]=s.z,E[q+P+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:m,size:new we(v,b)},i.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function __(n,e,t,i,s){let r=new WeakMap;function a(c){let d=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==d&&(e.update(u),r.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return u}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var v_={[Do]:"LINEAR_TONE_MAPPING",[No]:"REINHARD_TONE_MAPPING",[Uo]:"CINEON_TONE_MAPPING",[Fo]:"ACES_FILMIC_TONE_MAPPING",[Oo]:"AGX_TONE_MAPPING",[Rr]:"NEUTRAL_TONE_MAPPING",[Bo]:"CUSTOM_TONE_MAPPING"};function y_(n,e,t,i,s,r){let a=new Mn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new xt;d.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new je([0,2,0,0,2,0],2));let f=new Ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ze(d,f),p=new Tr(-1,1,1,-1,0,1),g=null,_=null,x=!1,h,y=null,T=[],v=!1,b=performance.now();this.setSize=function(E,m){a.setSize(E,m),o!==null&&o.setSize(E,m),l!==null&&l.setSize(E,m);for(let S=0;S<T.length;S++){let N=T[S];N.setSize&&N.setSize(E,m)}},this.setEffects=function(E){T=E,v=T.length>0&&T[0].isRenderPass===!0;let m=a.width,S=a.height;T.length>0&&o===null&&(o=new Mn(m,S,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new Mn(m,S,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&T.some(C=>C.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new Is(m,S),r===!0&&(c.format=ls,c.type=Pr)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let C=0;C<T.length;C++){let D=T[C];D.setSize&&D.setSize(m,S),N&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(E,m){if(x||E.toneMapping===os&&T.length===0)return!1;if(y=m,m!==null){let S=m.width,N=m.height;(a.width!==S||a.height!==N)&&this.setSize(S,N)}return v===!1&&E.setRenderTarget(a),h=E.toneMapping,E.toneMapping=os,!0},this.hasRenderPass=function(){return v},this.end=function(E){E.toneMapping=h,x=!0;let m=performance.now(),S=(m-b)/1e3;b=m;let N=a,C=o;for(let D=0;D<T.length;D++){let U=T[D];U.enabled!==!1&&(U.render(E,C,N,S),U.needsSwap!==!1&&(N=C,C=C===o?l:o))}if(g!==E.outputColorSpace||_!==E.toneMapping){g=E.outputColorSpace,_=E.toneMapping,f.defines={},kt.getTransfer(g)===en&&(f.defines.SRGB_TRANSFER="");let D=v_[_];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=N.texture,E.setRenderTarget(y),E.render(u,p),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),f.dispose()}}var $p=new In,Kp=new Is(1,1),Qp=new vo(1),jp=new uo,e0=new mc,t0=new _o,Cp=[],Pp=[],Ip=new Float32Array(16),Lp=new Float32Array(9),Dp=new Float32Array(4);function Da(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Cp[s];if(r===void 0&&(r=new Float32Array(s),Cp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function zn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ph(n,e){let t=Pp[e];t===void 0&&(t=new Int32Array(e),Pp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function M_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function b_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;n.uniform2fv(this.addr,e),kn(t,e)}}function S_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zn(t,e))return;n.uniform3fv(this.addr,e),kn(t,e)}}function E_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;n.uniform4fv(this.addr,e),kn(t,e)}}function T_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kn(t,e)}else{if(zn(t,i))return;Dp.set(i),n.uniformMatrix2fv(this.addr,!1,Dp),kn(t,i)}}function w_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kn(t,e)}else{if(zn(t,i))return;Lp.set(i),n.uniformMatrix3fv(this.addr,!1,Lp),kn(t,i)}}function A_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kn(t,e)}else{if(zn(t,i))return;Ip.set(i),n.uniformMatrix4fv(this.addr,!1,Ip),kn(t,i)}}function R_(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function C_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;n.uniform2iv(this.addr,e),kn(t,e)}}function P_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zn(t,e))return;n.uniform3iv(this.addr,e),kn(t,e)}}function I_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;n.uniform4iv(this.addr,e),kn(t,e)}}function L_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function D_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;n.uniform2uiv(this.addr,e),kn(t,e)}}function N_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zn(t,e))return;n.uniform3uiv(this.addr,e),kn(t,e)}}function U_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;n.uniform4uiv(this.addr,e),kn(t,e)}}function Ih(n){return n.version===0&&(n.compareFunction=Zu,n.needsUpdate=!0),n}function F_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ih(Kp):r=$p,t.setTexture2D(e||r,s)}function B_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||e0,s)}function O_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ih(Qp):r=t0,t.setTextureCube(e||r,s)}function H_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||jp,s)}function z_(n){switch(n){case 5126:return M_;case 35664:return b_;case 35665:return S_;case 35666:return E_;case 35674:return T_;case 35675:return w_;case 35676:return A_;case 5124:case 35670:return R_;case 35667:case 35671:return C_;case 35668:case 35672:return P_;case 35669:case 35673:return I_;case 5125:return L_;case 36294:return D_;case 36295:return N_;case 36296:return U_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return H_}}function k_(n,e){n.uniform1fv(this.addr,e)}function G_(n,e){let t=Da(e,this.size,2);n.uniform2fv(this.addr,t)}function V_(n,e){let t=Da(e,this.size,3);n.uniform3fv(this.addr,t)}function W_(n,e){let t=Da(e,this.size,4);n.uniform4fv(this.addr,t)}function X_(n,e){let t=Da(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function q_(n,e){let t=Da(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Y_(n,e){let t=Da(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Z_(n,e){n.uniform1iv(this.addr,e)}function J_(n,e){n.uniform2iv(this.addr,e)}function $_(n,e){n.uniform3iv(this.addr,e)}function K_(n,e){n.uniform4iv(this.addr,e)}function Q_(n,e){n.uniform1uiv(this.addr,e)}function j_(n,e){n.uniform2uiv(this.addr,e)}function ev(n,e){n.uniform3uiv(this.addr,e)}function tv(n,e){n.uniform4uiv(this.addr,e)}function nv(n,e,t){let i=this.cache,s=e.length,r=Ph(t,s);zn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ih(Kp):a=$p;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function iv(n,e,t){let i=this.cache,s=e.length,r=Ph(t,s);zn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||e0,r[a])}function sv(n,e,t){let i=this.cache,s=e.length,r=Ph(t,s);zn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ih(Qp):a=t0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function rv(n,e,t){let i=this.cache,s=e.length,r=Ph(t,s);zn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||jp,r[a])}function av(n){switch(n){case 5126:return k_;case 35664:return G_;case 35665:return V_;case 35666:return W_;case 35674:return X_;case 35675:return q_;case 35676:return Y_;case 5124:case 35670:return Z_;case 35667:case 35671:return J_;case 35668:case 35672:return $_;case 35669:case 35673:return K_;case 5125:return Q_;case 36294:return j_;case 36295:return ev;case 36296:return tv;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return rv}}var cf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=z_(t.type)}},hf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=av(t.type)}},uf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},af=/(\w+)(\])?(\[|\.)?/g;function Np(n,e){n.seq.push(e),n.map[e.id]=e}function ov(n,e,t){let i=n.name,s=i.length;for(af.lastIndex=0;;){let r=af.exec(i),a=af.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Np(t,c===void 0?new cf(o,n,e):new hf(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new uf(o),Np(t,f)),t=f}}}var Pa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ov(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Up(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var lv=37297,cv=0;function hv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Fp=new Rt;function uv(n){kt._getMatrix(Fp,kt.workingColorSpace,n);let e=`mat3( ${Fp.elements.map(t=>t.toFixed(4))} )`;switch(kt.getTransfer(n)){case lo:return[e,"LinearTransferOETF"];case en:return[e,"sRGBTransferOETF"];default:return Mt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Bp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+hv(n.getShaderSource(e),o)}else return r}function fv(n,e){let t=uv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dv={[Do]:"Linear",[No]:"Reinhard",[Uo]:"Cineon",[Fo]:"ACESFilmic",[Oo]:"AgX",[Rr]:"Neutral",[Bo]:"Custom"};function pv(n,e){let t=dv[e];return t===void 0?(Mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wh=new te;function mv(){kt.getLuminanceCoefficients(wh);let n=wh.x.toFixed(4),e=wh.y.toFixed(4),t=wh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jo).join(`
`)}function xv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function _v(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Jo(n){return n!==""}function Op(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Hp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ff(n){return n.replace(vv,yv)}function yv(n,e){let t=Ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ff(t)}var Mv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zp(n){return n.replace(Mv,bv)}function bv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Sv={[wr]:"SHADOWMAP_TYPE_PCF",[Aa]:"SHADOWMAP_TYPE_VSM"};function Ev(n){return Sv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tv={[Qs]:"ENVMAP_MODE_REFRACTION"};function wv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Tv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Av={[Bu]:"ENVMAP_BLENDING_MULTIPLY",[np]:"ENVMAP_BLENDING_MIX",[ip]:"ENVMAP_BLENDING_ADD"};function Rv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Av[n.combine]||"ENVMAP_BLENDING_NONE"}function Cv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ev(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=wv(t),f=Rv(t),u=gv(t),p=xv(r),g=s.createProgram(),_,x,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Jo).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Jo).join(`
`),x.length>0&&(x+=`
`)):(_=[kp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jo).join(`
`),x=[kp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==os?"#define TONE_MAPPING":"",t.toneMapping!==os?Ht.tonemapping_pars_fragment:"",t.toneMapping!==os?pv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,fv("linearToOutputTexel",t.outputColorSpace),mv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Jo).join(`
`)),a=ff(a),a=Op(a,t),a=Hp(a,t),o=ff(o),o=Op(o,t),o=Hp(o,t),a=zp(a),o=zp(o),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",t.glslVersion===$u?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=h+_+a,T=h+x+o,v=Up(s,s.VERTEX_SHADER,y),b=Up(s,s.FRAGMENT_SHADER,T);s.attachShader(g,v),s.attachShader(g,b),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(C){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(v)||"",I=s.getShaderInfoLog(b)||"",q=D.trim(),K=U.trim(),P=I.trim(),B=!0,F=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,v,b);else{let z=Bp(s,v,"vertex"),Z=Bp(s,b,"fragment");St("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+q+`
`+z+`
`+Z)}else q!==""?Mt("WebGLProgram: Program Info Log:",q):(K===""||P==="")&&(F=!1);F&&(C.diagnostics={runnable:B,programLog:q,vertexShader:{log:K,prefix:_},fragmentShader:{log:P,prefix:x}})}s.deleteShader(v),s.deleteShader(b),m=new Pa(s,g),S=_v(s,g)}let m;this.getUniforms=function(){return m===void 0&&E(this),m};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,lv)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=b,this}var Pv=0,df=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new pf(e),t.set(e,i)),i}},pf=class{constructor(e){this.id=Pv++,this.code=e,this.usedTimes=0}};function Iv(n){return n===js||n===Xo||n===qo}function Lv(n,e,t,i,s,r){let a=new fo,o=new df,l=new Set,c=[],d=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,S,N,C,D,U){let I=C.fog,q=D.geometry,K=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,P=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,B=e.get(m.envMap||K,P),F=u[m.type],z=i.precision;m.precision!==null&&(z=i.getMaxPrecision(m.precision),z!==m.precision&&Mt("WebGLProgram.getParameters:",m.precision,"not supported, using",z,"instead."));let Z=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ne=Z!==void 0?Z.length:0,oe=0;q.morphAttributes.position!==void 0&&(oe=1),q.morphAttributes.normal!==void 0&&(oe=2),q.morphAttributes.color!==void 0&&(oe=3);let ve,j,ue,me;if(F){let Qe=hs[F];ve=Qe.vertexShader,j=Qe.fragmentShader}else{ve=m.vertexShader,j=m.fragmentShader;let Qe=o.getVertexShaderStage(m),Pt=o.getFragmentShaderStage(m);o.update(m,Qe,Pt),ue=Qe.id,me=Pt.id}let Me=n.getRenderTarget(),Y=n.state.buffers.depth.getReversed(),ge=D.isInstancedMesh===!0,Se=D.isBatchedMesh===!0,O=!!m.map,k=!!m.matcap,$=!!B,Q=$&&B.isPMREMTexture===!0,X=!!m.aoMap,G=!!m.lightMap,se=!!m.bumpMap&&m.wireframe===!1,ee=!!m.normalMap,ae=!!m.displacementMap,re=!!m.emissiveMap,pe=!!m.metalnessMap,Pe=!!m.roughnessMap,$e=m.anisotropy>0,le=m.clearcoat>0,jt=m.diffuseRoughness>0,wt=m.dispersion>0,zt=m.retroreflectivity>0,We=m.iridescence>0,Gt=m.sheen>0,dt=m.transmission>0,tt=$e&&!!m.anisotropyMap,V=le&&!!m.clearcoatMap,R=le&&!!m.clearcoatNormalMap,xe=le&&!!m.clearcoatRoughnessMap,Ue=jt&&!!m.diffuseRoughnessMap,Ne=We&&!!m.iridescenceMap,De=We&&!!m.iridescenceThicknessMap,Ze=Gt&&!!m.sheenColorMap,Le=Gt&&!!m.sheenRoughnessMap,Ie=!!m.specularMap,Ye=!!m.specularColorMap,ot=!!m.specularIntensityMap,ce=dt&&!!m.transmissionMap,Re=dt&&!!m.thicknessMap,ke=!!m.gradientMap,Ve=!!m.alphaMap,Je=m.alphaTest>0,Ke=!!m.alphaHash,_t=!!m.extensions,Ge=os;m.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(Ge=n.toneMapping);let At=Q?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,ut={shaderID:F,shaderType:m.type,shaderName:m.name,vertexShader:ve,fragmentShader:j,defines:m.defines,customVertexShaderID:ue,customFragmentShaderID:me,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:z,batching:Se,batchingColor:Se&&D._colorsTexture!==null,instancing:ge,instancingColor:ge&&D.instanceColor!==null,instancingMorph:ge&&D.morphTexture!==null,outputColorSpace:Me===null?n.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:kt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:O,matcap:k,envMap:$,envMapMode:$&&B.mapping,envMapPMREM:Q,envMapMaxLod:Q?At.length-1:null,envMapSize:Q?At[0].width:null,aoMap:X,lightMap:G,bumpMap:se,normalMap:ee,displacementMap:ae,emissiveMap:re,normalMapObjectSpace:ee&&m.normalMapType===ap,normalMapTangentSpace:ee&&m.normalMapType===bh,packedNormalMap:ee&&m.normalMapType===bh&&Iv(m.normalMap.format),metalnessMap:pe,roughnessMap:Pe,anisotropy:$e,anisotropyMap:tt,clearcoat:le,clearcoatMap:V,clearcoatNormalMap:R,clearcoatRoughnessMap:xe,diffuseRoughness:jt,diffuseRoughnessMap:Ue,dispersion:wt,retroreflection:zt,iridescence:We,iridescenceMap:Ne,iridescenceThicknessMap:De,sheen:Gt,sheenColorMap:Ze,sheenRoughnessMap:Le,specularMap:Ie,specularColorMap:Ye,specularIntensityMap:ot,transmission:dt,transmissionMap:ce,thicknessMap:Re,gradientMap:ke,opaque:m.transparent===!1&&m.blending===Ra&&m.alphaToCoverage===!1,alphaMap:Ve,alphaTest:Je,alphaHash:Ke,combine:m.combine,mapUv:O&&p(m.map.channel),aoMapUv:X&&p(m.aoMap.channel),lightMapUv:G&&p(m.lightMap.channel),bumpMapUv:se&&p(m.bumpMap.channel),normalMapUv:ee&&p(m.normalMap.channel),displacementMapUv:ae&&p(m.displacementMap.channel),emissiveMapUv:re&&p(m.emissiveMap.channel),metalnessMapUv:pe&&p(m.metalnessMap.channel),roughnessMapUv:Pe&&p(m.roughnessMap.channel),anisotropyMapUv:tt&&p(m.anisotropyMap.channel),clearcoatMapUv:V&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:R&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ue&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:Ne&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:De&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:Le&&p(m.sheenRoughnessMap.channel),specularMapUv:Ie&&p(m.specularMap.channel),specularColorMapUv:Ye&&p(m.specularColorMap.channel),specularIntensityMapUv:ot&&p(m.specularIntensityMap.channel),transmissionMapUv:ce&&p(m.transmissionMap.channel),thicknessMapUv:Re&&p(m.thicknessMap.channel),alphaMapUv:Ve&&p(m.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ee||$e),vertexNormals:!!q.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!q.attributes.uv&&(O||Ve),fog:!!I,useFog:m.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||q.attributes.normal===void 0&&ee===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Y,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:oe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Qe=>Qe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:O&&m.map.isVideoTexture===!0&&kt.getTransfer(m.map.colorSpace)===en,decodeVideoTextureEmissive:re&&m.emissiveMap.isVideoTexture===!0&&kt.getTransfer(m.emissiveMap.colorSpace)===en,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Nt,flipSided:m.side===Un,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:_t&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&m.extensions.multiDraw===!0||Se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return ut.vertexUv1s=l.has(1),ut.vertexUv2s=l.has(2),ut.vertexUv3s=l.has(3),l.clear(),ut}function _(m){let S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(let N in m.defines)S.push(N),S.push(m.defines[N]);return m.isRawShaderMaterial===!1&&(x(S,m),h(S,m)),S.push(m.customProgramCacheKey),S.join()}function x(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function h(m,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function y(m){let S=u[m.type],N;if(S){let C=hs[S];N=Os.clone(C.uniforms)}else N=m.uniforms;return N}function T(m,S){let N=d.get(S);return N!==void 0?++N.usedTimes:(N=new Cv(n,S,m,s),c.push(N),d.set(S,N)),N}function v(m){if(--m.usedTimes===0){let S=c.indexOf(m);c[S]=c[c.length-1],c.pop(),d.delete(m.cacheKey),m.destroy()}}function b(m){o.remove(m)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:T,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:E}}function Dv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Nv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Gp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Vp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,_,x,h){let y=n[e];return y===void 0?(y={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:x,group:h},n[e]=y):(y.id=u.id,y.object=u,y.geometry=p,y.material=g,y.materialVariant=a(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=x,y.group=h),e++,y}function l(u,p,g,_,x,h,y){y.reversedDepth===!0&&(x=-x);let T=o(u,p,g,_,x,h);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(u,p,g,_,x,h){let y=o(u,p,g,_,x,h);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function d(u,p){t.length>1&&t.sort(u||Nv),i.length>1&&i.sort(p||Gp),s.length>1&&s.sort(p||Gp)}function f(){for(let u=e,p=n.length;u<p;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:d}}function Uv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Vp,n.set(i,[a])):s>=r.length?(a=new Vp,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Fv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new te,color:new Be};break;case"SpotLight":t={position:new te,direction:new te,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new te,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new te,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new te,halfWidth:new te,halfHeight:new te};break}return n[e.id]=t,t}}}function Bv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Ov=0;function Hv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function zv(n){let e=new Fv,t=Bv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new te,r=new Ut,a=new Ut;function o(c){let d=0,f=0,u=0,p=0,g=0,_=0,x=0,h=0,y=0,T=0,v=0,b=0,E=0,m=0,S=0,N=0;c.sort(Hv);for(let D=0,U=c.length;D<U;D++){let I=c[D],q=I.color,K=I.intensity,P=I.distance,B=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===js?B=I.shadow.map.texture:B=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=q.r*K,f+=q.g*K,u+=q.b*K;else if(I.isSunLight){let F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,Z=t.get(I);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[g]=Z,i.sunShadowMap[g]=B;let ne=z.getViewportCount();for(let oe=0;oe<ne;oe++)i.sunShadowMatrix[_+oe]=z.getMatrix(oe),i.sunShadowCascade[_+oe]=z._cascadeData[oe];_+=ne,g++}i.sun[p]=F,p++}else if(I.isDirectionalLight){let F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,Z=t.get(I);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,i.directionalShadow[x]=Z,i.directionalShadowMap[x]=B,i.directionalShadowMatrix[x]=I.shadow.matrix,b++}i.directional[x]=F,x++}else if(I.isSpotLight){let F=e.get(I);F.position.setFromMatrixPosition(I.matrixWorld),F.color.copy(q).multiplyScalar(K),F.distance=P,F.coneCos=Math.cos(I.angle),F.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),F.decay=I.decay,i.spot[y]=F;let z=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,z.updateMatrices(I),I.castShadow&&N++),i.spotLightMatrix[y]=z.matrix,I.castShadow){let Z=t.get(I);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,i.spotShadow[y]=Z,i.spotShadowMap[y]=B,m++}y++}else if(I.isRectAreaLight){let F=e.get(I);F.color.copy(q).multiplyScalar(K),F.halfWidth.set(I.width*.5,0,0),F.halfHeight.set(0,I.height*.5,0),i.rectArea[T]=F,T++}else if(I.isPointLight){let F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),F.distance=I.distance,F.decay=I.decay,I.castShadow){let z=I.shadow,Z=t.get(I);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,Z.shadowCameraNear=z.camera.near,Z.shadowCameraFar=z.camera.far,i.pointShadow[h]=Z,i.pointShadowMap[h]=B,i.pointShadowMatrix[h]=I.shadow.matrix,E++}i.point[h]=F,h++}else if(I.isHemisphereLight){let F=e.get(I);F.skyColor.copy(I.color).multiplyScalar(K),F.groundColor.copy(I.groundColor).multiplyScalar(K),i.hemi[v]=F,v++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=it.LTC_FLOAT_1,i.rectAreaLTC2=it.LTC_FLOAT_2):(i.rectAreaLTC1=it.LTC_HALF_1,i.rectAreaLTC2=it.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=u;let C=i.hash;(C.sunLength!==p||C.directionalLength!==x||C.pointLength!==h||C.spotLength!==y||C.rectAreaLength!==T||C.hemiLength!==v||C.numSunShadows!==g||C.numDirectionalShadows!==b||C.numPointShadows!==E||C.numSpotShadows!==m||C.numSpotMaps!==S)&&(i.sun.length=p,i.directional.length=x,i.spot.length=y,i.rectArea.length=T,i.point.length=h,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+S-N,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=N,C.sunLength=p,C.directionalLength=x,C.pointLength=h,C.spotLength=y,C.rectAreaLength=T,C.hemiLength=v,C.numSunShadows=g,C.numDirectionalShadows=b,C.numPointShadows=E,C.numSpotShadows=m,C.numSpotMaps=S,i.version=Ov++)}function l(c,d){let f=0,u=0,p=0,g=0,_=0,x=0,h=d.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let v=c[y];if(v.isSunLight){let b=i.sun[f];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(h),f++}else if(v.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(h),u++}else if(v.isSpotLight){let b=i.spot[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(h),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(h),g++}else if(v.isRectAreaLight){let b=i.rectArea[_];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(h),a.identity(),r.copy(v.matrixWorld),r.premultiply(h),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let b=i.point[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(h),p++}else if(v.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(h),x++}}}return{setup:o,setupView:l,state:i}}function Wp(n){let e=new zv(n),t=[],i=[],s=[];function r(f){d.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function kv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Wp(n),e.set(s,[o])):r>=a.length?(o=new Wp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vv=`uniform sampler2D shadow_pass;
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
}`,Wv=[new te(1,0,0),new te(-1,0,0),new te(0,1,0),new te(0,-1,0),new te(0,0,1),new te(0,0,-1)],Xv=[new te(0,-1,0),new te(0,-1,0),new te(0,0,1),new te(0,0,-1),new te(0,-1,0),new te(0,-1,0)],Xp=new Ut,Zo=new te,of=new te;function qv(n,e,t){let i=new Ys,s=new we,r=new we,a=new hn,o=new Tc,l=new wc,c={},d=t.maxTextureSize,f={[Ks]:Un,[Un]:Ks,[Nt]:Nt},u=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:Gv,fragmentShader:Vv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new xt;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ze(g,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wr;let h=this.type;this.render=function(E,m,S){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;this.type===Bd&&(Mt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wr);let N=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ns),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=h!==this.type;I&&m.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(K=>K.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,K=E.length;q<K;q++){let P=E[q],B=P.shadow;if(B===void 0){Mt("WebGLShadowMap:",P,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let F=B.getFrameExtents();s.multiply(F),r.copy(B.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/F.x),s.x=r.x*F.x,B.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/F.y),s.y=r.y*F.y,B.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=z,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Aa){if(P.isPointLight){Mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Mn(s.x,s.y,{format:js,type:Pn,minFilter:qn,magFilter:qn,generateMipmaps:!1}),B.map.texture.name=P.name+".shadowMap",B.map.depthTexture=new Is(s.x,s.y,li),B.map.depthTexture.name=P.name+".shadowMapDepth",B.map.depthTexture.format=ns,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=An,B.map.depthTexture.magFilter=An}else P.isPointLight?(B.map=new $o(s.x),B.map.depthTexture=new vo(s.x,Wi)):(B.map=new Mn(s.x,s.y),B.map.depthTexture=new Is(s.x,s.y,Wi)),B.map.depthTexture.name=P.name+".shadowMap",B.map.depthTexture.format=ns,this.type===wr?(B.map.depthTexture.compareFunction=z?Yu:qu,B.map.depthTexture.minFilter=qn,B.map.depthTexture.magFilter=qn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=An,B.map.depthTexture.magFilter=An);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Z=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();P.isPointLight!==!0&&B.updateMatrices(P,S);let ne=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let oe=0;oe<Z;oe++){let ve=B.getCamera(oe);if(P.isPointLight){let j=B.camera,ue=B.matrix,me=P.distance||j.far;me!==j.far&&(j.far=me,j.updateProjectionMatrix()),Zo.setFromMatrixPosition(P.matrixWorld),j.position.copy(Zo),of.copy(j.position),of.add(Wv[oe]),j.up.copy(Xv[oe]),j.lookAt(of),j.updateMatrixWorld(),ue.makeTranslation(-Zo.x,-Zo.y,-Zo.z),Xp.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Xp,j.coordinateSystem,j.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,oe),n.clear();else{oe===0&&(n.setRenderTarget(B.map),n.clear());let j=B.getViewport(oe);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),U.viewport(a)}i=B.getFrustum(oe),v(m,S,ve,P,ne,this.type)}B.isPointLightShadow!==!0&&this.type===Aa&&y(B,S),B.needsUpdate=!1}h=this.type,x.needsUpdate=!1,n.setRenderTarget(N,C,D)};function y(E,m){let S=e.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Mn(s.x,s.y,{format:js,type:Pn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(m,null,S,u,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(m,null,S,p,_,null)}function T(E,m,S,N){let C=null,D=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)C=D;else if(C=S.isPointLight===!0?l:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let U=C.uuid,I=m.uuid,q=c[U];q===void 0&&(q={},c[U]=q);let K=q[I];K===void 0&&(K=C.clone(),q[I]=K,m.addEventListener("dispose",b)),C=K}if(C.visible=m.visible,C.wireframe=m.wireframe,N===Aa?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:f[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=n.properties.get(C);U.light=S}return C}function v(E,m,S,N,C,D){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Aa)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let q=e.update(E),K=E.material;if(Array.isArray(K)){let P=q.groups;for(let B=0,F=P.length;B<F;B++){let z=P[B],Z=K[z.materialIndex];if(Z&&Z.visible){let ne=T(E,Z,N,D);E.onBeforeShadow(n,E,m,S,q,ne,z),n.renderBufferDirect(S,null,q,ne,E,z),E.onAfterShadow(n,E,m,S,q,ne,z)}}}else if(K.visible){let P=T(E,K,N,D);E.onBeforeShadow(n,E,m,S,q,P,null),n.renderBufferDirect(S,null,q,P,E,null),E.onAfterShadow(n,E,m,S,q,P,null)}}let I=E.children;for(let q=0,K=I.length;q<K;q++)v(I[q],m,S,N,C,D)}function b(E){E.target.removeEventListener("dispose",b);for(let S in c){let N=c[S],C=E.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}function Yv(n,e){function t(){let ce=!1,Re=new hn,ke=null,Ve=new hn(0,0,0,0);return{setMask:function(Je){ke!==Je&&!ce&&(n.colorMask(Je,Je,Je,Je),ke=Je)},setLocked:function(Je){ce=Je},setClear:function(Je,Ke,_t,Ge,At){At===!0&&(Je*=Ge,Ke*=Ge,_t*=Ge),Re.set(Je,Ke,_t,Ge),Ve.equals(Re)===!1&&(n.clearColor(Je,Ke,_t,Ge),Ve.copy(Re))},reset:function(){ce=!1,ke=null,Ve.set(-1,0,0,0)}}}function i(){let ce=!1,Re=!1,ke=null,Ve=null,Je=null;return{setReversed:function(Ke){if(Re!==Ke){let _t=e.get("EXT_clip_control");Ke?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),Re=Ke;let Ge=Je;Je=null,this.setClear(Ge)}},getReversed:function(){return Re},setTest:function(Ke){Ke?Y(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(Ke){ke!==Ke&&!ce&&(n.depthMask(Ke),ke=Ke)},setFunc:function(Ke){if(Re&&(Ke=gp[Ke]),Ve!==Ke){switch(Ke){case sc:n.depthFunc(n.NEVER);break;case rc:n.depthFunc(n.ALWAYS);break;case ac:n.depthFunc(n.LESS);break;case ha:n.depthFunc(n.LEQUAL);break;case oc:n.depthFunc(n.EQUAL);break;case lc:n.depthFunc(n.GEQUAL);break;case cc:n.depthFunc(n.GREATER);break;case hc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ve=Ke}},setLocked:function(Ke){ce=Ke},setClear:function(Ke){Je!==Ke&&(Je=Ke,Re&&(Ke=1-Ke),n.clearDepth(Ke))},reset:function(){ce=!1,ke=null,Ve=null,Je=null,Re=!1}}}function s(){let ce=!1,Re=null,ke=null,Ve=null,Je=null,Ke=null,_t=null,Ge=null,At=null;return{setTest:function(ut){ce||(ut?Y(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(ut){Re!==ut&&!ce&&(n.stencilMask(ut),Re=ut)},setFunc:function(ut,Qe,Pt){(ke!==ut||Ve!==Qe||Je!==Pt)&&(n.stencilFunc(ut,Qe,Pt),ke=ut,Ve=Qe,Je=Pt)},setOp:function(ut,Qe,Pt){(Ke!==ut||_t!==Qe||Ge!==Pt)&&(n.stencilOp(ut,Qe,Pt),Ke=ut,_t=Qe,Ge=Pt)},setLocked:function(ut){ce=ut},setClear:function(ut){At!==ut&&(n.clearStencil(ut),At=ut)},reset:function(){ce=!1,Re=null,ke=null,Ve=null,Je=null,Ke=null,_t=null,Ge=null,At=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,d={},f={},u={},p=new WeakMap,g=[],_=null,x=!1,h=null,y=null,T=null,v=null,b=null,E=null,m=null,S=new Be(0,0,0),N=0,C=!1,D=null,U=null,I=null,q=null,K=null,P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,F=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=F>=1):z.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=F>=2);let Z=null,ne={},oe=n.getParameter(n.SCISSOR_BOX),ve=n.getParameter(n.VIEWPORT),j=new hn().fromArray(oe),ue=new hn().fromArray(ve);function me(ce,Re,ke,Ve){let Je=new Uint8Array(4),Ke=n.createTexture();n.bindTexture(ce,Ke),n.texParameteri(ce,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(ce,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let _t=0;_t<ke;_t++)ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?n.texImage3D(Re,0,n.RGBA,1,1,Ve,0,n.RGBA,n.UNSIGNED_BYTE,Je):n.texImage2D(Re+_t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Je);return Ke}let Me={};Me[n.TEXTURE_2D]=me(n.TEXTURE_2D,n.TEXTURE_2D,1),Me[n.TEXTURE_CUBE_MAP]=me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[n.TEXTURE_2D_ARRAY]=me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Me[n.TEXTURE_3D]=me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Y(n.DEPTH_TEST),a.setFunc(ha),ee(!1),ae(Lu),Y(n.CULL_FACE),G(Ns);function Y(ce){d[ce]!==!0&&(n.enable(ce),d[ce]=!0)}function ge(ce){d[ce]!==!1&&(n.disable(ce),d[ce]=!1)}function Se(ce,Re){return ce===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===Re&&u[n.READ_FRAMEBUFFER]===Re?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Re),u[n.DRAW_FRAMEBUFFER]=Re,u[n.READ_FRAMEBUFFER]=Re,!0):u[ce]===Re?!1:(n.bindFramebuffer(ce,Re),u[ce]=Re,!0)}function O(ce){return ce===n.FRAMEBUFFER&&(ce=n.DRAW_FRAMEBUFFER),u[ce]||null}function k(ce,Re){let ke=g,Ve=!1;if(ce){ke=p.get(Re),ke===void 0&&(ke=[],p.set(Re,ke));let Je=ce.textures;if(ke.length!==Je.length||ke[0]!==n.COLOR_ATTACHMENT0){for(let Ke=0,_t=Je.length;Ke<_t;Ke++)ke[Ke]=n.COLOR_ATTACHMENT0+Ke;ke.length=Je.length,Ve=!0}}else ke[0]!==n.BACK&&(ke[0]=n.BACK,Ve=!0);Ve&&n.drawBuffers(ke)}function $(ce){return _!==ce?(n.useProgram(ce),_=ce,!0):!1}let Q={[Ar]:n.FUNC_ADD,[Hd]:n.FUNC_SUBTRACT,[zd]:n.FUNC_REVERSE_SUBTRACT};Q[kd]=n.MIN,Q[Gd]=n.MAX;let X={[Vd]:n.ZERO,[Wd]:n.ONE,[Xd]:n.SRC_COLOR,[Uu]:n.SRC_ALPHA,[Kd]:n.SRC_ALPHA_SATURATE,[Jd]:n.DST_COLOR,[Yd]:n.DST_ALPHA,[qd]:n.ONE_MINUS_SRC_COLOR,[Fu]:n.ONE_MINUS_SRC_ALPHA,[$d]:n.ONE_MINUS_DST_COLOR,[Zd]:n.ONE_MINUS_DST_ALPHA,[Qd]:n.CONSTANT_COLOR,[jd]:n.ONE_MINUS_CONSTANT_COLOR,[ep]:n.CONSTANT_ALPHA,[tp]:n.ONE_MINUS_CONSTANT_ALPHA};function G(ce,Re,ke,Ve,Je,Ke,_t,Ge,At,ut){if(ce===Ns){x===!0&&(ge(n.BLEND),x=!1);return}if(x===!1&&(Y(n.BLEND),x=!0),ce!==Od){if(ce!==h||ut!==C){if((y!==Ar||b!==Ar)&&(n.blendEquation(n.FUNC_ADD),y=Ar,b=Ar),ut)switch(ce){case Ra:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sn:n.blendFunc(n.ONE,n.ONE);break;case Du:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:St("WebGLState: Invalid blending: ",ce);break}else switch(ce){case Ra:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Du:St("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nu:St("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:St("WebGLState: Invalid blending: ",ce);break}T=null,v=null,E=null,m=null,S.set(0,0,0),N=0,h=ce,C=ut}return}Je=Je||Re,Ke=Ke||ke,_t=_t||Ve,(Re!==y||Je!==b)&&(n.blendEquationSeparate(Q[Re],Q[Je]),y=Re,b=Je),(ke!==T||Ve!==v||Ke!==E||_t!==m)&&(n.blendFuncSeparate(X[ke],X[Ve],X[Ke],X[_t]),T=ke,v=Ve,E=Ke,m=_t),(Ge.equals(S)===!1||At!==N)&&(n.blendColor(Ge.r,Ge.g,Ge.b,At),S.copy(Ge),N=At),h=ce,C=!1}function se(ce,Re){ce.side===Nt?ge(n.CULL_FACE):Y(n.CULL_FACE);let ke=ce.side===Un;Re&&(ke=!ke),ee(ke),ce.blending===Ra&&ce.transparent===!1?G(Ns):G(ce.blending,ce.blendEquation,ce.blendSrc,ce.blendDst,ce.blendEquationAlpha,ce.blendSrcAlpha,ce.blendDstAlpha,ce.blendColor,ce.blendAlpha,ce.premultipliedAlpha),a.setFunc(ce.depthFunc),a.setTest(ce.depthTest),a.setMask(ce.depthWrite),r.setMask(ce.colorWrite);let Ve=ce.stencilWrite;o.setTest(Ve),Ve&&(o.setMask(ce.stencilWriteMask),o.setFunc(ce.stencilFunc,ce.stencilRef,ce.stencilFuncMask),o.setOp(ce.stencilFail,ce.stencilZFail,ce.stencilZPass)),pe(ce.polygonOffset,ce.polygonOffsetFactor,ce.polygonOffsetUnits),ce.alphaToCoverage===!0?Y(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function ee(ce){D!==ce&&(ce?n.frontFace(n.CW):n.frontFace(n.CCW),D=ce)}function ae(ce){ce!==Ud?(Y(n.CULL_FACE),ce!==U&&(ce===Lu?n.cullFace(n.BACK):ce===Fd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),U=ce}function re(ce){ce!==I&&(B&&n.lineWidth(ce),I=ce)}function pe(ce,Re,ke){ce?(Y(n.POLYGON_OFFSET_FILL),(q!==Re||K!==ke)&&(q=Re,K=ke,a.getReversed()&&(Re=-Re,ke=-ke),n.polygonOffset(Re,ke))):ge(n.POLYGON_OFFSET_FILL)}function Pe(ce){ce?Y(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)}function $e(ce){ce===void 0&&(ce=n.TEXTURE0+P-1),Z!==ce&&(n.activeTexture(ce),Z=ce)}function le(ce,Re,ke){ke===void 0&&(Z===null?ke=n.TEXTURE0+P-1:ke=Z);let Ve=ne[ke];Ve===void 0&&(Ve={type:void 0,texture:void 0},ne[ke]=Ve),(Ve.type!==ce||Ve.texture!==Re)&&(Z!==ke&&(n.activeTexture(ke),Z=ke),n.bindTexture(ce,Re||Me[ce]),Ve.type=ce,Ve.texture=Re)}function jt(){let ce=ne[Z];ce!==void 0&&ce.type!==void 0&&(n.bindTexture(ce.type,null),ce.type=void 0,ce.texture=void 0)}function wt(){try{n.compressedTexImage2D(...arguments)}catch(ce){St("WebGLState:",ce)}}function zt(){try{n.compressedTexImage3D(...arguments)}catch(ce){St("WebGLState:",ce)}}function We(){try{n.texSubImage2D(...arguments)}catch(ce){St("WebGLState:",ce)}}function Gt(){try{n.texSubImage3D(...arguments)}catch(ce){St("WebGLState:",ce)}}function dt(){try{n.compressedTexSubImage2D(...arguments)}catch(ce){St("WebGLState:",ce)}}function tt(){try{n.compressedTexSubImage3D(...arguments)}catch(ce){St("WebGLState:",ce)}}function V(){try{n.texStorage2D(...arguments)}catch(ce){St("WebGLState:",ce)}}function R(){try{n.texStorage3D(...arguments)}catch(ce){St("WebGLState:",ce)}}function xe(){try{n.texImage2D(...arguments)}catch(ce){St("WebGLState:",ce)}}function Ue(){try{n.texImage3D(...arguments)}catch(ce){St("WebGLState:",ce)}}function Ne(ce){return f[ce]!==void 0?f[ce]:n.getParameter(ce)}function De(ce,Re){f[ce]!==Re&&(n.pixelStorei(ce,Re),f[ce]=Re)}function Ze(ce){j.equals(ce)===!1&&(n.scissor(ce.x,ce.y,ce.z,ce.w),j.copy(ce))}function Le(ce){ue.equals(ce)===!1&&(n.viewport(ce.x,ce.y,ce.z,ce.w),ue.copy(ce))}function Ie(ce,Re){let ke=c.get(Re);ke===void 0&&(ke=new WeakMap,c.set(Re,ke));let Ve=ke.get(ce);Ve===void 0&&(Ve=n.getUniformBlockIndex(Re,ce.name),n.uniformBlockBinding(Re,Ve,Ve),ke.set(ce,Ve))}function Ye(ce,Re,ke){let Je=c.get(Re).get(ce);l[Je]!==ke&&(n.bindBufferBase(n.UNIFORM_BUFFER,Je,ke),l[Je]=ke)}function ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},f={},Z=null,ne={},u={},l={},p=new WeakMap,g=[],_=null,x=!1,h=null,y=null,T=null,v=null,b=null,E=null,m=null,S=new Be(0,0,0),N=0,C=!1,D=null,U=null,I=null,q=null,K=null,j.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Y,disable:ge,bindFramebuffer:Se,getBoundFramebuffer:O,drawBuffers:k,useProgram:$,setBlending:G,setMaterial:se,setFlipSided:ee,setCullFace:ae,setLineWidth:re,setPolygonOffset:pe,setScissorTest:Pe,activeTexture:$e,bindTexture:le,unbindTexture:jt,compressedTexImage2D:wt,compressedTexImage3D:zt,texImage2D:xe,texImage3D:Ue,pixelStorei:De,getParameter:Ne,updateUBOMapping:Ie,uniformBlockBinding:Ye,texStorage2D:V,texStorage3D:R,texSubImage2D:We,texSubImage3D:Gt,compressedTexSubImage2D:dt,compressedTexSubImage3D:tt,scissor:Ze,viewport:Le,reset:ot}}function Zv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,d=new WeakMap,f=new Set,u,p=new WeakMap,g=new Set,_=new FinalizationRegistry(V=>g.delete(V)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(V,R){return x?new OffscreenCanvas(V,R):co("canvas")}function y(V,R,xe){let Ue=1,Ne=tt(V);if((Ne.width>xe||Ne.height>xe)&&(Ue=xe/Math.max(Ne.width,Ne.height)),Ue<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let De=Math.floor(Ue*Ne.width),Ze=Math.floor(Ue*Ne.height);u===void 0&&(u=h(De,Ze));let Le=R?h(De,Ze):u;return Le.width=De,Le.height=Ze,Le.getContext("2d").drawImage(V,0,0,De,Ze),Mt("WebGLRenderer: Texture has been resized from ("+Ne.width+"x"+Ne.height+") to ("+De+"x"+Ze+")."),Le}else return"data"in V&&Mt("WebGLRenderer: Image in DataTexture is too big ("+Ne.width+"x"+Ne.height+")."),V;return V}function T(V){return V.type===li&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:V.generateMipmaps}function v(V){n.generateMipmap(V)}function b(V){return V.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?n.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(V,R,xe,Ue,Ne,De=!1){if(V!==null){if(n[V]!==void 0)return n[V];Mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let Ze;Ue&&(Ze=e.get("EXT_texture_norm16"),Ze||Mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Le=R;if(R===n.RED&&(xe===n.FLOAT&&(Le=n.R32F),xe===n.HALF_FLOAT&&(Le=n.R16F),xe===n.UNSIGNED_BYTE&&(Le=n.R8),xe===n.UNSIGNED_SHORT&&Ze&&(Le=Ze.R16_EXT),xe===n.SHORT&&Ze&&(Le=Ze.R16_SNORM_EXT)),R===n.RED_INTEGER&&(xe===n.UNSIGNED_BYTE&&(Le=n.R8UI),xe===n.UNSIGNED_SHORT&&(Le=n.R16UI),xe===n.UNSIGNED_INT&&(Le=n.R32UI),xe===n.BYTE&&(Le=n.R8I),xe===n.SHORT&&(Le=n.R16I),xe===n.INT&&(Le=n.R32I)),R===n.RG&&(xe===n.FLOAT&&(Le=n.RG32F),xe===n.HALF_FLOAT&&(Le=n.RG16F),xe===n.UNSIGNED_BYTE&&(Le=n.RG8),xe===n.UNSIGNED_SHORT&&Ze&&(Le=Ze.RG16_EXT),xe===n.SHORT&&Ze&&(Le=Ze.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(xe===n.UNSIGNED_BYTE&&(Le=n.RG8UI),xe===n.UNSIGNED_SHORT&&(Le=n.RG16UI),xe===n.UNSIGNED_INT&&(Le=n.RG32UI),xe===n.BYTE&&(Le=n.RG8I),xe===n.SHORT&&(Le=n.RG16I),xe===n.INT&&(Le=n.RG32I)),R===n.RGB_INTEGER&&(xe===n.UNSIGNED_BYTE&&(Le=n.RGB8UI),xe===n.UNSIGNED_SHORT&&(Le=n.RGB16UI),xe===n.UNSIGNED_INT&&(Le=n.RGB32UI),xe===n.BYTE&&(Le=n.RGB8I),xe===n.SHORT&&(Le=n.RGB16I),xe===n.INT&&(Le=n.RGB32I)),R===n.RGBA_INTEGER&&(xe===n.UNSIGNED_BYTE&&(Le=n.RGBA8UI),xe===n.UNSIGNED_SHORT&&(Le=n.RGBA16UI),xe===n.UNSIGNED_INT&&(Le=n.RGBA32UI),xe===n.BYTE&&(Le=n.RGBA8I),xe===n.SHORT&&(Le=n.RGBA16I),xe===n.INT&&(Le=n.RGBA32I)),R===n.RGB&&(xe===n.UNSIGNED_SHORT&&Ze&&(Le=Ze.RGB16_EXT),xe===n.SHORT&&Ze&&(Le=Ze.RGB16_SNORM_EXT),xe===n.UNSIGNED_INT_5_9_9_9_REV&&(Le=n.RGB9_E5),xe===n.UNSIGNED_INT_10F_11F_11F_REV&&(Le=n.R11F_G11F_B10F)),R===n.RGBA){let Ie=De?lo:kt.getTransfer(Ne);xe===n.FLOAT&&(Le=n.RGBA32F),xe===n.HALF_FLOAT&&(Le=n.RGBA16F),xe===n.UNSIGNED_BYTE&&(Le=Ie===en?n.SRGB8_ALPHA8:n.RGBA8),xe===n.UNSIGNED_SHORT&&Ze&&(Le=Ze.RGBA16_EXT),xe===n.SHORT&&Ze&&(Le=Ze.RGBA16_SNORM_EXT),xe===n.UNSIGNED_SHORT_4_4_4_4&&(Le=n.RGBA4),xe===n.UNSIGNED_SHORT_5_5_5_1&&(Le=n.RGB5_A1)}return(Le===n.R16F||Le===n.R32F||Le===n.RG16F||Le===n.RG32F||Le===n.RGBA16F||Le===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Le}function m(V,R){let xe;return V?R===null||R===Wi||R===Pr?xe=n.DEPTH24_STENCIL8:R===li?xe=n.DEPTH32F_STENCIL8:R===Ca&&(xe=n.DEPTH24_STENCIL8,Mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Wi||R===Pr?xe=n.DEPTH_COMPONENT24:R===li?xe=n.DEPTH_COMPONENT32F:R===Ca&&(xe=n.DEPTH_COMPONENT16),xe}function S(V,R){return T(V)===!0||V.isFramebufferTexture&&V.minFilter!==An&&V.minFilter!==qn?Math.log2(Math.max(R.width,R.height))+1:V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?R.mipmaps.length:1}function N(V){let R=new WeakRef(V);i.get(V).__ref=R,g.add(R),_.register(V,R,R)}function C(V){let R=i.get(V).__ref;R!==void 0&&(g.delete(R),_.unregister(R))}function D(V){I(V.target)}function U(V){q(V.target)}function I(V){V.removeEventListener("dispose",D),C(V),P(V),V.isVideoTexture&&d.delete(V),V.isHTMLTexture&&f.delete(V)}function q(V){V.removeEventListener("dispose",U),C(V),F(V)}function K(){for(let V of g){let R=V.deref();R!==void 0&&(R.isRenderTarget===!0?q(R):I(R))}g.clear(),f.clear()}function P(V){let R=i.get(V);if(R.__webglInit===void 0)return;let xe=V.source,Ue=p.get(xe);if(Ue){let Ne=Ue[R.__cacheKey];Ne.usedTimes--,Ne.usedTimes===0&&B(V),Object.keys(Ue).length===0&&p.delete(xe)}i.remove(V)}function B(V){let R=i.get(V);n.deleteTexture(R.__webglTexture);let xe=V.source,Ue=p.get(xe);delete Ue[R.__cacheKey],a.memory.textures--}function F(V){let R=i.get(V);R.__depthDisposeCallback&&R.__depthDisposeCallback();let xe=V.depthTexture;if(xe&&xe.renderTarget===V&&I(xe),V.isWebGLCubeRenderTarget)for(let Ne=0;Ne<6;Ne++){if(Array.isArray(R.__webglFramebuffer[Ne]))for(let De=0;De<R.__webglFramebuffer[Ne].length;De++)n.deleteFramebuffer(R.__webglFramebuffer[Ne][De]);else n.deleteFramebuffer(R.__webglFramebuffer[Ne]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[Ne])}else{if(Array.isArray(R.__webglFramebuffer))for(let Ne=0;Ne<R.__webglFramebuffer.length;Ne++)n.deleteFramebuffer(R.__webglFramebuffer[Ne]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Ne=0;Ne<R.__webglColorRenderbuffer.length;Ne++)R.__webglColorRenderbuffer[Ne]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[Ne]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Ue=V.textures;for(let Ne=0,De=Ue.length;Ne<De;Ne++){let Ze=i.get(Ue[Ne]);Ze.__webglTexture&&(n.deleteTexture(Ze.__webglTexture),a.memory.textures--),i.remove(Ue[Ne])}i.remove(V)}let z=0;function Z(){z=0}function ne(){return z}function oe(V){z=V}function ve(){let V=z;return V>=s.maxTextures&&Mt("WebGLTextures: Trying to use "+(V+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,V}function j(V){let R=[];return R.push(V.wrapS),R.push(V.wrapT),R.push(V.wrapR||0),R.push(V.magFilter),R.push(V.minFilter),R.push(V.anisotropy),R.push(V.internalFormat),R.push(V.format),R.push(V.type),R.push(V.generateMipmaps),R.push(V.mipmapsAutoUpdate),R.push(V.premultiplyAlpha),R.push(V.flipY),R.push(V.unpackAlignment),R.push(V.colorSpace),R.join()}function ue(V,R){let xe=i.get(V);if(V.isVideoTexture&&Gt(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&xe.__version!==V.version){let Ue=V.image;if(Ue===null)Mt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ue.complete===!1)Mt("WebGLRenderer: Texture marked for update but image is incomplete");else{G(xe,V,R);return}}else V.isExternalTexture&&(xe.__webglTexture=V.sourceTexture?V.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,xe.__webglTexture,n.TEXTURE0+R)}function me(V,R){let xe=i.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&xe.__version!==V.version){G(xe,V,R);return}else V.isExternalTexture&&(xe.__webglTexture=V.sourceTexture?V.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,xe.__webglTexture,n.TEXTURE0+R)}function Me(V,R){let xe=i.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&xe.__version!==V.version){G(xe,V,R);return}t.bindTexture(n.TEXTURE_3D,xe.__webglTexture,n.TEXTURE0+R)}function Y(V,R){let xe=i.get(V);if(V.version>0&&xe.__version!==V.version){se(xe,V,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,xe.__webglTexture,n.TEXTURE0+R)}let ge={[ts]:n.REPEAT,[ji]:n.CLAMP_TO_EDGE,[uc]:n.MIRRORED_REPEAT},Se={[An]:n.NEAREST,[Oc]:n.NEAREST_MIPMAP_NEAREST,[Hu]:n.NEAREST_MIPMAP_LINEAR,[qn]:n.LINEAR,[sp]:n.LINEAR_MIPMAP_NEAREST,[Cr]:n.LINEAR_MIPMAP_LINEAR},O={[lp]:n.NEVER,[Zu]:n.ALWAYS,[cp]:n.LESS,[qu]:n.LEQUAL,[hp]:n.EQUAL,[Yu]:n.GEQUAL,[up]:n.GREATER,[fp]:n.NOTEQUAL};function k(V,R){let xe=R.magFilter,Ue=R.minFilter;if(R.type===li&&R.format!==ns&&R.format!==ls&&e.has("OES_texture_float_linear")===!1&&((xe!==An||Ue!==An&&Ue!==Oc)&&es("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),xe=An,Ue=Ue!==An&&Ue!==qn&&R.mipmaps.length>0?Oc:An),n.texParameteri(V,n.TEXTURE_WRAP_S,ge[R.wrapS]),n.texParameteri(V,n.TEXTURE_WRAP_T,ge[R.wrapT]),(V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY)&&n.texParameteri(V,n.TEXTURE_WRAP_R,ge[R.wrapR]),n.texParameteri(V,n.TEXTURE_MAG_FILTER,Se[xe]),n.texParameteri(V,n.TEXTURE_MIN_FILTER,Se[Ue]),R.compareFunction&&(n.texParameteri(V,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(V,n.TEXTURE_COMPARE_FUNC,O[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===An||R.minFilter!==Hu&&R.minFilter!==Cr||R.type===li&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let Ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(V,Ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function $(V,R){let xe=!1;V.__webglInit===void 0&&(V.__webglInit=!0,R.addEventListener("dispose",D),N(R));let Ue=R.source,Ne=p.get(Ue);Ne===void 0&&(Ne={},p.set(Ue,Ne));let De=j(R);if(De!==V.__cacheKey){Ne[De]===void 0&&(Ne[De]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,xe=!0),Ne[De].usedTimes++;let Ze=Ne[V.__cacheKey];Ze!==void 0&&(Ne[V.__cacheKey].usedTimes--,Ze.usedTimes===0&&B(R)),V.__cacheKey=De,V.__webglTexture=Ne[De].texture}return xe}function Q(V,R,xe){return Math.floor(Math.floor(V/xe)/R)}function X(V,R,xe,Ue){let De=V.updateRanges;if(De.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,xe,Ue,R.data);else{De.sort((ot,ce)=>ot.start-ce.start);let Ze=0;for(let ot=1;ot<De.length;ot++){let ce=De[Ze],Re=De[ot],ke=ce.start+ce.count,Ve=Q(Re.start,R.width,4),Je=Q(ce.start,R.width,4);Re.start<=ke+1&&Ve===Je&&Q(Re.start+Re.count-1,R.width,4)===Ve?ce.count=Math.max(ce.count,Re.start+Re.count-ce.start):(++Ze,De[Ze]=Re)}De.length=Ze+1;let Le=t.getParameter(n.UNPACK_ROW_LENGTH),Ie=t.getParameter(n.UNPACK_SKIP_PIXELS),Ye=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let ot=0,ce=De.length;ot<ce;ot++){let Re=De[ot],ke=Math.floor(Re.start/4),Ve=Math.ceil(Re.count/4),Je=ke%R.width,Ke=Math.floor(ke/R.width),_t=Ve,Ge=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Je),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ke),t.texSubImage2D(n.TEXTURE_2D,0,Je,Ke,_t,Ge,xe,Ue,R.data)}V.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Le),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ye)}}function G(V,R,xe){let Ue=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Ue=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Ue=n.TEXTURE_3D);let Ne=$(V,R),De=R.source;t.bindTexture(Ue,V.__webglTexture,n.TEXTURE0+xe);let Ze=i.get(De);if(De.version!==Ze.__version||Ne===!0){if(t.activeTexture(n.TEXTURE0+xe),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Ge=kt.getPrimaries(kt.workingColorSpace),At=R.colorSpace===Fs?null:kt.getPrimaries(R.colorSpace),ut=R.colorSpace===Fs||Ge===At?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let Ie=y(R.image,!1,s.maxTextureSize);Ie=dt(R,Ie);let Ye=r.convert(R.format,R.colorSpace),ot=r.convert(R.type),ce=E(R.internalFormat,Ye,ot,R.normalized,R.colorSpace,R.isVideoTexture);k(Ue,R);let Re,ke=R.mipmaps,Ve=R.isVideoTexture!==!0,Je=Ze.__version===void 0||Ne===!0,Ke=De.dataReady,_t=S(R,Ie);if(R.isDepthTexture)ce=m(R.format===ls,R.type),Je&&(Ve?t.texStorage2D(n.TEXTURE_2D,1,ce,Ie.width,Ie.height):t.texImage2D(n.TEXTURE_2D,0,ce,Ie.width,Ie.height,0,Ye,ot,null));else if(R.isDataTexture)if(ke.length>0){Ve&&Je&&t.texStorage2D(n.TEXTURE_2D,_t,ce,ke[0].width,ke[0].height);for(let Ge=0,At=ke.length;Ge<At;Ge++)Re=ke[Ge],Ve?Ke&&t.texSubImage2D(n.TEXTURE_2D,Ge,0,0,Re.width,Re.height,Ye,ot,Re.data):t.texImage2D(n.TEXTURE_2D,Ge,ce,Re.width,Re.height,0,Ye,ot,Re.data);R.generateMipmaps=!1}else Ve?(Je&&t.texStorage2D(n.TEXTURE_2D,_t,ce,Ie.width,Ie.height),Ke&&X(R,Ie,Ye,ot)):t.texImage2D(n.TEXTURE_2D,0,ce,Ie.width,Ie.height,0,Ye,ot,Ie.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ve&&Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_t,ce,ke[0].width,ke[0].height,Ie.depth);for(let Ge=0,At=ke.length;Ge<At;Ge++)if(Re=ke[Ge],R.format!==Xi)if(Ye!==null)if(Ve){if(Ke)if(R.layerUpdates.size>0){let ut=rf(Re.width,Re.height,R.format,R.type);for(let Qe of R.layerUpdates){let Pt=Re.data.subarray(Qe*ut/Re.data.BYTES_PER_ELEMENT,(Qe+1)*ut/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ge,0,0,Qe,Re.width,Re.height,1,Ye,Pt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ge,0,0,0,Re.width,Re.height,Ie.depth,Ye,Re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ge,ce,Re.width,Re.height,Ie.depth,0,Re.data,0,0);else Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?Ke&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ge,0,0,0,Re.width,Re.height,Ie.depth,Ye,ot,Re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ge,ce,Re.width,Re.height,Ie.depth,0,Ye,ot,Re.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Ve&&Je&&t.texStorage2D(n.TEXTURE_2D,_t,ce,ke[0].width,ke[0].height);for(let Ge=0,At=ke.length;Ge<At;Ge++)Re=ke[Ge],R.format!==Xi?Ye!==null?Ve?Ke&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ge,0,0,Re.width,Re.height,Ye,Re.data):t.compressedTexImage2D(n.TEXTURE_2D,Ge,ce,Re.width,Re.height,0,Re.data):Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?Ke&&t.texSubImage2D(n.TEXTURE_2D,Ge,0,0,Re.width,Re.height,Ye,ot,Re.data):t.texImage2D(n.TEXTURE_2D,Ge,ce,Re.width,Re.height,0,Ye,ot,Re.data)}else if(R.isDataArrayTexture)if(Ve){if(Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_t,ce,Ie.width,Ie.height,Ie.depth),Ke)if(R.layerUpdates.size>0){let Ge=rf(Ie.width,Ie.height,R.format,R.type);for(let At of R.layerUpdates){let ut=Ie.data.subarray(At*Ge/Ie.data.BYTES_PER_ELEMENT,(At+1)*Ge/Ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,At,Ie.width,Ie.height,1,Ye,ot,ut)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ie.width,Ie.height,Ie.depth,Ye,ot,Ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ce,Ie.width,Ie.height,Ie.depth,0,Ye,ot,Ie.data);else if(R.isData3DTexture)Ve?(Je&&t.texStorage3D(n.TEXTURE_3D,_t,ce,Ie.width,Ie.height,Ie.depth),Ke&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ie.width,Ie.height,Ie.depth,Ye,ot,Ie.data)):t.texImage3D(n.TEXTURE_3D,0,ce,Ie.width,Ie.height,Ie.depth,0,Ye,ot,Ie.data);else if(R.isFramebufferTexture){if(Je)if(Ve)t.texStorage2D(n.TEXTURE_2D,_t,ce,Ie.width,Ie.height);else{let Ge=Ie.width,At=Ie.height;for(let ut=0;ut<_t;ut++)t.texImage2D(n.TEXTURE_2D,ut,ce,Ge,At,0,Ye,ot,null),Ge>>=1,At>>=1}}else if(R.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Ge=n.canvas;if(Ge.getAttribute("content")!=="drawable"&&Ge.setAttribute("content","drawable"),Ie.hasAttribute("drawable")||Ie.setAttribute("drawable",""),Ie.parentNode!==Ge){Ge.appendChild(Ie),f.add(R),Ge.onpaint=Pt=>{let Cn=Pt.changedElements;for(let ii of f)Cn.includes(ii.image)&&(ii.needsUpdate=!0)},Ge.requestPaint();return}let At;try{At=Ge.getElementImageDefaultSize(Ie)}catch(Pt){if(Pt.name!=="InvalidStateError")throw Pt;Ge.requestPaint();return}let ut=Math.ceil(At.width),Qe=Math.ceil(At.height);if(ut===0||Qe===0)return;(Je||V.__width!==ut||V.__height!==Qe)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ut,Qe,0,n.RGBA,n.UNSIGNED_BYTE,null),V.__width=ut,V.__height=Qe),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Ie,{width:ut,height:Qe}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ke.length>0){if(Ve&&Je){let Ge=tt(ke[0]);t.texStorage2D(n.TEXTURE_2D,_t,ce,Ge.width,Ge.height)}for(let Ge=0,At=ke.length;Ge<At;Ge++)Re=ke[Ge],Ve?Ke&&t.texSubImage2D(n.TEXTURE_2D,Ge,0,0,Ye,ot,Re):t.texImage2D(n.TEXTURE_2D,Ge,ce,Ye,ot,Re);R.generateMipmaps=!1}else if(Ve){if(Je){let Ge=tt(Ie);t.texStorage2D(n.TEXTURE_2D,_t,ce,Ge.width,Ge.height)}Ke&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ye,ot,Ie)}else t.texImage2D(n.TEXTURE_2D,0,ce,Ye,ot,Ie);T(R)&&R.mipmapsAutoUpdate===!0&&v(Ue),Ze.__version=De.version,R.onUpdate&&R.onUpdate(R)}V.__version=R.version}function se(V,R,xe){if(R.image.length!==6)return;let Ue=$(V,R),Ne=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+xe);let De=i.get(Ne);if(Ne.version!==De.__version||Ue===!0){t.activeTexture(n.TEXTURE0+xe);let Ze=kt.getPrimaries(kt.workingColorSpace),Le=R.colorSpace===Fs?null:kt.getPrimaries(R.colorSpace),Ie=R.colorSpace===Fs||Ze===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Ye=R.isCompressedTexture||R.image[0].isCompressedTexture,ot=R.image[0]&&R.image[0].isDataTexture,ce=[];for(let Qe=0;Qe<6;Qe++)!Ye&&!ot?ce[Qe]=y(R.image[Qe],!0,s.maxCubemapSize):ce[Qe]=ot?R.image[Qe].image:R.image[Qe],ce[Qe]=dt(R,ce[Qe]);let Re=ce[0],ke=r.convert(R.format,R.colorSpace),Ve=r.convert(R.type),Je=E(R.internalFormat,ke,Ve,R.normalized,R.colorSpace),Ke=R.isVideoTexture!==!0,_t=De.__version===void 0||Ue===!0,Ge=Ne.dataReady,At=S(R,Re);k(n.TEXTURE_CUBE_MAP,R);let ut;if(R.isDepthTexture){if(Je=m(R.format===ls,R.type),_t)if(Ke)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Je,Re.width,Re.height);else for(let Qe=0;Qe<6;Qe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,0,Je,Re.width,Re.height,0,ke,Ve,null)}else if(Ye){Ke&&_t&&t.texStorage2D(n.TEXTURE_CUBE_MAP,At,Je,Re.width,Re.height);for(let Qe=0;Qe<6;Qe++){ut=ce[Qe].mipmaps;for(let Pt=0;Pt<ut.length;Pt++){let Cn=ut[Pt];R.format!==Xi?ke!==null?Ke?Ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,Pt,0,0,Cn.width,Cn.height,ke,Cn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,Pt,Je,Cn.width,Cn.height,0,Cn.data):Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?Ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,Pt,0,0,Cn.width,Cn.height,ke,Ve,Cn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,Pt,Je,Cn.width,Cn.height,0,ke,Ve,Cn.data)}}}else{if(ut=R.mipmaps,Ke&&_t){ut.length>0&&At++;let Qe=tt(ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,At,Je,Qe.width,Qe.height)}for(let Qe=0;Qe<6;Qe++)if(ot){Ke?Ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,0,0,0,ce[Qe].width,ce[Qe].height,ke,Ve,ce[Qe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,0,Je,ce[Qe].width,ce[Qe].height,0,ke,Ve,ce[Qe].data);for(let Pt=0;Pt<ut.length;Pt++){let ii=ut[Pt].image[Qe].image;Ke?Ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,Pt+1,0,0,ii.width,ii.height,ke,Ve,ii.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,Pt+1,Je,ii.width,ii.height,0,ke,Ve,ii.data)}}else{Ke?Ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,0,0,0,ke,Ve,ce[Qe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,0,Je,ke,Ve,ce[Qe]);for(let Pt=0;Pt<ut.length;Pt++){let Cn=ut[Pt];Ke?Ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,Pt+1,0,0,ke,Ve,Cn.image[Qe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,Pt+1,Je,ke,Ve,Cn.image[Qe])}}}T(R)&&R.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),De.__version=Ne.version,R.onUpdate&&R.onUpdate(R)}V.__version=R.version}function ee(V,R,xe,Ue,Ne,De){let Ze=r.convert(xe.format,xe.colorSpace),Le=r.convert(xe.type),Ie=E(xe.internalFormat,Ze,Le,xe.normalized,xe.colorSpace),Ye=i.get(R),ot=i.get(xe);if(ot.__renderTarget=R,!Ye.__hasExternalTextures){let ce=Math.max(1,R.width>>De),Re=Math.max(1,R.height>>De);Ne===n.TEXTURE_3D||Ne===n.TEXTURE_2D_ARRAY?t.texImage3D(Ne,De,Ie,ce,Re,R.depth,0,Ze,Le,null):t.texImage2D(Ne,De,Ie,ce,Re,0,Ze,Le,null)}t.bindFramebuffer(n.FRAMEBUFFER,V),We(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ue,Ne,ot.__webglTexture,0,zt(R)):(Ne===n.TEXTURE_2D||Ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Ue,Ne,ot.__webglTexture,De),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(V,R,xe){if(n.bindRenderbuffer(n.RENDERBUFFER,V),R.depthBuffer){let Ue=R.depthTexture,Ne=Ue&&Ue.isDepthTexture?Ue.type:null,De=m(R.stencilBuffer,Ne),Ze=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;We(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt(R),De,R.width,R.height):xe?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt(R),De,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,De,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ze,n.RENDERBUFFER,V)}else{let Ue=R.textures;for(let Ne=0;Ne<Ue.length;Ne++){let De=Ue[Ne],Ze=r.convert(De.format,De.colorSpace),Le=r.convert(De.type),Ie=E(De.internalFormat,Ze,Le,De.normalized,De.colorSpace);We(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt(R),Ie,R.width,R.height):xe?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt(R),Ie,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function re(V,R,xe){let Ue=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,V),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Ne=i.get(R.depthTexture);Ne.__renderTarget=R;let De=Ue?R.depthTexture.image[0]:R.depthTexture.image;(!Ne.__webglTexture||De.width!==R.width||De.height!==R.height)&&(De.width=R.width,De.height=R.height,R.depthTexture.needsUpdate=!0),Ue?Y(R.depthTexture,0):ue(R.depthTexture,0);let Ze=Ne.__webglTexture,Le=zt(R),Ie=Ue?n.TEXTURE_CUBE_MAP_POSITIVE_X+xe:n.TEXTURE_2D,Ye=R.depthTexture.format===ls?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===ns)We(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ye,Ie,Ze,0,Le):n.framebufferTexture2D(n.FRAMEBUFFER,Ye,Ie,Ze,0);else if(R.depthTexture.format===ls)We(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ye,Ie,Ze,0,Le):n.framebufferTexture2D(n.FRAMEBUFFER,Ye,Ie,Ze,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(V){let R=i.get(V),xe=V.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==V.depthTexture){let Ue=V.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Ue){let Ne=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Ue.removeEventListener("dispose",Ne)};Ue.addEventListener("dispose",Ne),R.__depthDisposeCallback=Ne}R.__boundDepthTexture=Ue}if(V.depthTexture&&!R.__autoAllocateDepthBuffer)if(xe)for(let Ue=0;Ue<6;Ue++)re(R.__webglFramebuffer[Ue],V,Ue);else V.texture.mipmaps.length>0?re(R.__webglFramebuffer[0],V,0):re(R.__webglFramebuffer,V,0);else if(xe){R.__webglDepthbuffer=[];for(let Ue=0;Ue<6;Ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[Ue]),R.__webglDepthbuffer[Ue]===void 0)R.__webglDepthbuffer[Ue]=n.createRenderbuffer(),ae(R.__webglDepthbuffer[Ue],V,!1);else{let Ne=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=R.__webglDepthbuffer[Ue];n.bindRenderbuffer(n.RENDERBUFFER,De),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ne,n.RENDERBUFFER,De)}}else if(V.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),ae(R.__webglDepthbuffer,V,!1);else{let Ne=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,De),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ne,n.RENDERBUFFER,De)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pe(V,R,xe){let Ue=i.get(V);R!==void 0&&ee(Ue.__webglFramebuffer,V,V.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),xe!==void 0&&pe(V)}function $e(V){let R=V.texture,xe=i.get(V),Ue=i.get(R);V.addEventListener("dispose",U),N(V);let Ne=V.textures,De=V.isWebGLCubeRenderTarget===!0,Ze=Ne.length>1;if(Ze||(Ue.__webglTexture===void 0&&(Ue.__webglTexture=n.createTexture()),Ue.__version=R.version,a.memory.textures++),De){xe.__webglFramebuffer=[];for(let Le=0;Le<6;Le++)if(R.mipmaps.length>0){xe.__webglFramebuffer[Le]=[];for(let Ie=0;Ie<R.mipmaps.length;Ie++)xe.__webglFramebuffer[Le][Ie]=n.createFramebuffer()}else xe.__webglFramebuffer[Le]=n.createFramebuffer()}else{if(R.mipmaps.length>0){xe.__webglFramebuffer=[];for(let Le=0;Le<R.mipmaps.length;Le++)xe.__webglFramebuffer[Le]=n.createFramebuffer()}else xe.__webglFramebuffer=n.createFramebuffer();if(Ze)for(let Le=0,Ie=Ne.length;Le<Ie;Le++){let Ye=i.get(Ne[Le]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=n.createTexture(),a.memory.textures++)}if(V.samples>0&&We(V)===!1){xe.__webglMultisampledFramebuffer=n.createFramebuffer(),xe.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer);for(let Le=0;Le<Ne.length;Le++){let Ie=Ne[Le];xe.__webglColorRenderbuffer[Le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,xe.__webglColorRenderbuffer[Le]);let Ye=r.convert(Ie.format,Ie.colorSpace),ot=r.convert(Ie.type),ce=E(Ie.internalFormat,Ye,ot,Ie.normalized,Ie.colorSpace,V.isXRRenderTarget===!0),Re=zt(V);n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,ce,V.width,V.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,xe.__webglColorRenderbuffer[Le])}n.bindRenderbuffer(n.RENDERBUFFER,null),V.depthBuffer&&(xe.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(xe.__webglDepthRenderbuffer,V,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(De){t.bindTexture(n.TEXTURE_CUBE_MAP,Ue.__webglTexture),k(n.TEXTURE_CUBE_MAP,R);for(let Le=0;Le<6;Le++)if(R.mipmaps.length>0)for(let Ie=0;Ie<R.mipmaps.length;Ie++)ee(xe.__webglFramebuffer[Le][Ie],V,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ie);else ee(xe.__webglFramebuffer[Le],V,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0);T(R)?v(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Ze){for(let Le=0,Ie=Ne.length;Le<Ie;Le++){let Ye=Ne[Le],ot=i.get(Ye),ce=n.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(ce=V.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,ot.__webglTexture),k(ce,Ye),ee(xe.__webglFramebuffer,V,Ye,n.COLOR_ATTACHMENT0+Le,ce,0),T(Ye)&&v(ce)}t.unbindTexture()}else{let Le=n.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(Le=V.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Le,Ue.__webglTexture),k(Le,R),R.mipmaps.length>0)for(let Ie=0;Ie<R.mipmaps.length;Ie++)ee(xe.__webglFramebuffer[Ie],V,R,n.COLOR_ATTACHMENT0,Le,Ie);else ee(xe.__webglFramebuffer,V,R,n.COLOR_ATTACHMENT0,Le,0);T(R)?v(Le):R.mipmaps.length>0&&n.texParameteri(Le,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}V.depthBuffer&&pe(V)}function le(V){let R=V.textures;for(let xe=0,Ue=R.length;xe<Ue;xe++){let Ne=R[xe];if(T(Ne)&&Ne.mipmapsAutoUpdate===!0){let De=b(V),Ze=i.get(Ne).__webglTexture;t.bindTexture(De,Ze),v(De),t.unbindTexture()}}}let jt=[];function wt(V){if(V.samples>0){if(We(V)===!1){let R=V.textures,xe=V.width,Ue=V.height,Ne=n.COLOR_BUFFER_BIT,De=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ze=i.get(V),Le=R.length>1;if(Le)for(let Ye=0;Ye<R.length;Ye++)t.bindFramebuffer(n.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),V.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let Ye=0;Ye<R.length;Ye++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(Ne|=n.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(Ne|=n.STENCIL_BUFFER_BIT)),Le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ze.__webglColorRenderbuffer[Ye]);let ot=i.get(R[Ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ot,0)}n.blitFramebuffer(0,0,xe,Ue,0,0,xe,Ue,Ne,n.NEAREST),l===!0&&(jt.length=0,jt.push(n.COLOR_ATTACHMENT0+Ye),V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&jt.push(De),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,jt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Le)for(let Ye=0;Ye<R.length;Ye++){t.bindFramebuffer(n.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ye,n.RENDERBUFFER,Ze.__webglColorRenderbuffer[Ye]);let ot=i.get(R[Ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ye,n.TEXTURE_2D,ot,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&l){let R=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function zt(V){return Math.min(s.maxSamples,V.samples)}function We(V){let R=i.get(V);return V.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Gt(V){let R=a.render.frame;d.get(V)!==R&&(d.set(V,R),V.update())}function dt(V,R){let xe=V.colorSpace,Ue=V.format,Ne=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||xe!==oo&&xe!==Fs&&(kt.getTransfer(xe)===en?(Ue!==Xi||Ne!==fi)&&Mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):St("WebGLTextures: Unsupported texture color space:",xe)),R}function tt(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(c.width=V.naturalWidth||V.width,c.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(c.width=V.displayWidth,c.height=V.displayHeight):(c.width=V.width,c.height=V.height),c}this.allocateTextureUnit=ve,this.resetTextureUnits=Z,this.getTextureUnits=ne,this.setTextureUnits=oe,this.setTexture2D=ue,this.setTexture2DArray=me,this.setTexture3D=Me,this.setTextureCube=Y,this.rebindTextures=Pe,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=We,this.dispose=K}function Jv(n,e){function t(i,s=Fs){let r,a=kt.getTransfer(s);if(i===fi)return n.UNSIGNED_BYTE;if(i===zc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===kc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zu)return n.BYTE;if(i===ku)return n.SHORT;if(i===Ca)return n.UNSIGNED_SHORT;if(i===Hc)return n.INT;if(i===Wi)return n.UNSIGNED_INT;if(i===li)return n.FLOAT;if(i===Pn)return n.HALF_FLOAT;if(i===Wu)return n.ALPHA;if(i===Xu)return n.RGB;if(i===Xi)return n.RGBA;if(i===ns)return n.DEPTH_COMPONENT;if(i===ls)return n.DEPTH_STENCIL;if(i===Gc)return n.RED;if(i===Vc)return n.RED_INTEGER;if(i===js)return n.RG;if(i===Wc)return n.RG_INTEGER;if(i===Xc)return n.RGBA_INTEGER;if(i===ko||i===Go||i===Vo||i===Wo)if(a===en)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qc||i===Yc||i===Zc||i===Jc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$c||i===Kc||i===Qc||i===jc||i===eh||i===Xo||i===th)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$c||i===Kc)return a===en?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Qc)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===jc)return r.COMPRESSED_R11_EAC;if(i===eh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Xo)return r.COMPRESSED_RG11_EAC;if(i===th)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===nh||i===ih||i===sh||i===rh||i===ah||i===oh||i===lh||i===ch||i===hh||i===uh||i===fh||i===dh||i===ph||i===mh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nh)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ih)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sh)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rh)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ah)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oh)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lh)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ch)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hh)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uh)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fh)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dh)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ph)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mh)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gh||i===xh||i===_h)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===gh)return a===en?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_h)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vh||i===yh||i===qo||i===Mh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===vh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===yh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Mh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var $v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kv=`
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

}`,mf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new yo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new rn({vertexShader:$v,fragmentShader:Kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new Qt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gf=class extends is{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,f=null,u=null,p=null,g=null,_=typeof XRWebGLBinding<"u",x=new mf,h={},y=t.getContextAttributes(),T=null,v=null,b=[],E=[],m=new we,S=null,N=null,C=new xn;C.viewport=new hn;let D=new xn;D.viewport=new hn;let U=[C,D],I=new Bc,q=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ue=b[j];return ue===void 0&&(ue=new ma,b[j]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(j){let ue=b[j];return ue===void 0&&(ue=new ma,b[j]=ue),ue.getGripSpace()},this.getHand=function(j){let ue=b[j];return ue===void 0&&(ue=new ma,b[j]=ue),ue.getHandSpace()};function P(j){let ue=E.indexOf(j.inputSource);if(ue===-1)return;let me=b[ue];me!==void 0&&(me.update(j.inputSource,j.frame,c||a),me.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",F);for(let j=0;j<b.length;j++){let ue=E[j];ue!==null&&(E[j]=null,b[j].disconnect(ue))}q=null,K=null,x.reset();for(let j in h)delete h[j];if(e.setRenderTarget(T),p=null,u=null,f=null,s=null,v=null,ve.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(m.width,m.height,!1),N!==null){let j=N.camera;j.fov=N.fov,j.zoom=N.zoom,j.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&Mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",B),s.addEventListener("inputsourceschange",F),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Me=null,Y=null;y.depth&&(Y=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=y.stencil?ls:ns,Me=y.stencil?Pr:Wi);let ge={colorFormat:t.RGBA8,depthFormat:Y,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ge),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Mn(u.textureWidth,u.textureHeight,{format:Xi,type:fi,depthTexture:new Is(u.textureWidth,u.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let me={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Mn(p.framebufferWidth,p.framebufferHeight,{format:Xi,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ve.setContext(s),ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function F(j){for(let ue=0;ue<j.removed.length;ue++){let me=j.removed[ue],Me=E.indexOf(me);Me>=0&&(E[Me]=null,b[Me].disconnect(me))}for(let ue=0;ue<j.added.length;ue++){let me=j.added[ue],Me=E.indexOf(me);if(Me===-1){for(let ge=0;ge<b.length;ge++)if(ge>=E.length){E.push(me),Me=ge;break}else if(E[ge]===null){E[ge]=me,Me=ge;break}if(Me===-1)break}let Y=b[Me];Y&&Y.connect(me)}}function z(j,ue){ue===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ue.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ue=j.near,me=j.far;x.texture!==null&&(x.depthNear>0&&(ue=x.depthNear),x.depthFar>0&&(me=x.depthFar)),I.near=D.near=C.near=ue,I.far=D.far=C.far=me,(q!==I.near||K!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),q=I.near,K=I.far),I.layers.mask=j.layers.mask|6,C.layers.mask=I.layers.mask&-5,D.layers.mask=I.layers.mask&-3;let Me=j.parent,Y=I.cameras;z(I,Me);for(let ge=0;ge<Y.length;ge++)z(Y[ge],Me);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),N===null&&j.isPerspectiveCamera&&(N={camera:j,fov:j.fov,zoom:j.zoom}),Z(j,I,Me)};function Z(j,ue,me){me===null?j.matrix.copy(ue.matrixWorld):(j.matrix.copy(me.matrixWorld),j.matrix.invert(),j.matrix.multiply(ue.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ue.projectionMatrix),j.projectionMatrixInverse.copy(ue.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=da*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(I)},this.getCameraTexture=function(j){return h[j]};let ne=null;function oe(j,ue){if(d=ue.getViewerPose(c||a),g=ue,d!==null){let me=d.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Me=!1;me.length!==I.cameras.length&&(I.cameras.length=0,Me=!0);for(let O=0;O<me.length;O++){let k=me[O],$=null;if(p!==null)$=p.getViewport(k);else{let X=f.getViewSubImage(u,k);$=X.viewport,O===0&&(e.setRenderTargetTextures(v,X.colorTexture,X.depthStencilTexture),e.setRenderTarget(v))}let Q=U[O];Q===void 0&&(Q=new xn,Q.layers.enable(O),Q.viewport=new hn,U[O]=Q),Q.matrix.fromArray(k.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(k.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set($.x,$.y,$.width,$.height),O===0&&(I.matrix.copy(Q.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Me===!0&&I.cameras.push(Q)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let O=f.getDepthInformation(me[0]);O&&O.isValid&&O.texture&&x.init(O,s.renderState)}if(Y&&Y.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let O=0;O<me.length;O++){let k=me[O].camera;if(k){let $=h[k];$||($=new yo,h[k]=$);let Q=f.getCameraImage(k);$.sourceTexture=Q}}}}for(let me=0;me<b.length;me++){let Me=E[me],Y=b[me];Me!==null&&Y!==void 0&&Y.update(Me,ue,c||a)}ne&&ne(j,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),g=null}let ve=new qp;ve.setAnimationLoop(oe),this.setAnimationLoop=function(j){ne=j},this.dispose=function(){}}},Qv=new Ut,n0=new Rt;n0.set(-1,0,0,0,1,0,0,0,1);function jv(n,e){function t(x,h){x.matrixAutoUpdate===!0&&x.updateMatrix(),h.value.copy(x.matrix)}function i(x,h){h.color.getRGB(x.fogColor.value,tf(n)),h.isFog?(x.fogNear.value=h.near,x.fogFar.value=h.far):h.isFogExp2&&(x.fogDensity.value=h.density)}function s(x,h,y,T,v){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(x,h):h.isMeshLambertMaterial?(r(x,h),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(x,h),f(x,h)):h.isMeshPhongMaterial?(r(x,h),d(x,h),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(x,h),u(x,h),h.isMeshPhysicalMaterial&&p(x,h,v)):h.isMeshMatcapMaterial?(r(x,h),g(x,h)):h.isMeshDepthMaterial?r(x,h):h.isMeshDistanceMaterial?(r(x,h),_(x,h)):h.isMeshNormalMaterial?r(x,h):h.isLineBasicMaterial?(a(x,h),h.isLineDashedMaterial&&o(x,h)):h.isPointsMaterial?l(x,h,y,T):h.isSpriteMaterial?c(x,h):h.isShadowMaterial?(x.color.value.copy(h.color),x.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(x,h){x.opacity.value=h.opacity,h.color&&x.diffuse.value.copy(h.color),h.emissive&&x.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(x.map.value=h.map,t(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.bumpMap&&(x.bumpMap.value=h.bumpMap,t(h.bumpMap,x.bumpMapTransform),x.bumpScale.value=h.bumpScale,h.side===Un&&(x.bumpScale.value*=-1)),h.normalMap&&(x.normalMap.value=h.normalMap,t(h.normalMap,x.normalMapTransform),x.normalScale.value.copy(h.normalScale),h.side===Un&&x.normalScale.value.negate()),h.displacementMap&&(x.displacementMap.value=h.displacementMap,t(h.displacementMap,x.displacementMapTransform),x.displacementScale.value=h.displacementScale,x.displacementBias.value=h.displacementBias),h.emissiveMap&&(x.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,x.emissiveMapTransform)),h.specularMap&&(x.specularMap.value=h.specularMap,t(h.specularMap,x.specularMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest);let y=e.get(h),T=y.envMap,v=y.envMapRotation;T&&(x.envMap.value=T,x.envMapRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(v)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(n0),x.reflectivity.value=h.reflectivity,x.ior.value=h.ior,x.refractionRatio.value=h.refractionRatio),h.lightMap&&(x.lightMap.value=h.lightMap,x.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,x.lightMapTransform)),h.aoMap&&(x.aoMap.value=h.aoMap,x.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,x.aoMapTransform))}function a(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,h.map&&(x.map.value=h.map,t(h.map,x.mapTransform))}function o(x,h){x.dashSize.value=h.dashSize,x.totalSize.value=h.dashSize+h.gapSize,x.scale.value=h.scale}function l(x,h,y,T){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.size.value=h.size*y,x.scale.value=T*.5,h.map&&(x.map.value=h.map,t(h.map,x.uvTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function c(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.rotation.value=h.rotation,h.map&&(x.map.value=h.map,t(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function d(x,h){x.specular.value.copy(h.specular),x.shininess.value=Math.max(h.shininess,1e-4)}function f(x,h){h.gradientMap&&(x.gradientMap.value=h.gradientMap)}function u(x,h){x.metalness.value=h.metalness,h.metalnessMap&&(x.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,x.metalnessMapTransform)),x.roughness.value=h.roughness,h.roughnessMap&&(x.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,x.roughnessMapTransform)),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)}function p(x,h,y){x.ior.value=h.ior,h.diffuseRoughness>0&&(x.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),h.sheen>0&&(x.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),x.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(x.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,x.sheenColorMapTransform)),h.sheenRoughnessMap&&(x.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,x.sheenRoughnessMapTransform))),h.clearcoat>0&&(x.clearcoat.value=h.clearcoat,x.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(x.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,x.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(x.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Un&&x.clearcoatNormalScale.value.negate())),h.dispersion>0&&(x.dispersion.value=h.dispersion),h.retroreflectivity>0&&(x.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(x.iridescence.value=h.iridescence,x.iridescenceIOR.value=h.iridescenceIOR,x.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(x.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,x.iridescenceMapTransform)),h.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),h.transmission>0&&(x.transmission.value=h.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(x.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,x.transmissionMapTransform)),x.thickness.value=h.thickness,h.thicknessMap&&(x.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=h.attenuationDistance,x.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(x.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(x.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=h.specularIntensity,x.specularColor.value.copy(h.specularColor),h.specularColorMap&&(x.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,x.specularColorMapTransform)),h.specularIntensityMap&&(x.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,h){h.matcap&&(x.matcap.value=h.matcap)}function _(x,h){let y=e.get(h).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ey(n,e,t,i){let s={},r={};function a(y,T){let v=T.program;i.uniformBlockBinding(y,v,s[y.id])}function o(y,T){let v=s[y.id];v===void 0&&(g(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",x));let b=T.program;i.updateUBOMapping(y,b);let E=e.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let T=n.createBuffer(),v=y.__size,b=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,v,b),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],v=y.uniforms,b=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let E=0,m=v.length;E<m;E++){let S=v[E];if(Array.isArray(S))for(let N=0,C=S.length;N<C;N++)d(S[N],E,N,b);else d(S,E,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,T,v,b){if(u(y,T,v,b)===!0){let E=y.__offset,m=y.value;if(Array.isArray(m)){let S=0;for(let N=0;N<m.length;N++){let C=m[N],D=_(C,!0);f(C,y.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,y.__data)}}function f(y,T,v){typeof y=="number"||typeof y=="boolean"?T[v]=y:y.isMatrix3?(T[v]=y.elements[0],T[v+1]=y.elements[1],T[v+2]=y.elements[2],T[v+3]=0,T[v+4]=y.elements[3],T[v+5]=y.elements[4],T[v+6]=y.elements[5],T[v+7]=0,T[v+8]=y.elements[6],T[v+9]=y.elements[7],T[v+10]=y.elements[8],T[v+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-v),v):y.toArray(T,v)}function u(y,T,v,b){let E=y.value,m=T+"_"+v;if(Array.isArray(E)){b[m]===void 0&&(b[m]=[]);let S=b[m],N=!1;for(let C=0;C<E.length;C++)p(E[C],S,C)===!0&&(N=!0);return N}return p(E,b,m)}function p(y,T,v){if(T[v]===void 0)return typeof y=="number"||typeof y=="boolean"?T[v]=y:ArrayBuffer.isView(y)?T[v]=y.slice():T[v]=y.clone(),!0;{let b=T[v];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return T[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function g(y){let T=y.uniforms,v=0,b=16;for(let m=0,S=T.length;m<S;m++){let N=Array.isArray(T[m])?T[m]:[T[m]];for(let C=0,D=N.length;C<D;C++){let U=N[C],I=Array.isArray(U.value)?U.value:[U.value],q=Array.isArray(T[m])||Array.isArray(U.value),K=v;for(let B=0,F=I.length;B<F;B++){let z=I[B],Z=_(z,q),ne=v%b,oe=ne%Z.boundary,ve=ne+oe;v+=oe,ve!==0&&b-ve<Z.storage&&(v+=b-ve),B===0&&(K=v),v+=Z.storage}let P=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new P((v-K)/Float32Array.BYTES_PER_ELEMENT),U.__offset=K}}let E=v%b;return E>0&&(v+=b-E),y.__size=v,y.__cache={},this}function _(y,T){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Mt("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function x(y){let T=y.target;T.removeEventListener("dispose",x),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function h(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:h}}var ty=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cs=null;function ny(){return cs===null&&(cs=new go(ty,16,16,js,Pn),cs.name="DFG_LUT",cs.minFilter=qn,cs.magFilter=qn,cs.wrapS=ji,cs.wrapT=ji,cs.generateMipmaps=!1,cs.needsUpdate=!0),cs}var Ch=class{constructor(e={}){let{canvas:t=dp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=fi}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=p,x=new Set([Xc,Wc,Vc]),h=new Set([fi,Wi,Ca,Pr,zc,kc]),y=new Uint32Array(4),T=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,E=null,m=[],S=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,U=null,I=null,q=null,K=null;this._outputColorSpace=yn;let P=0,B=0,F=null,z=-1,Z=null,ne=new hn,oe=new hn,ve=null,j=new Be(0),ue=0,me=t.width,Me=t.height,Y=1,ge=null,Se=null,O=new hn(0,0,me,Me),k=new hn(0,0,me,Me),$=!1,Q=new Ys,X=new gc,G=!1,se=!1,ee=new Ut,ae=new te,re=new hn,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function $e(){return F===null?Y:1}let le=i;function jt(M,A){return t.getContext(M,A)}let wt,zt,We,Gt,dt,tt,V,R,xe,Ue,Ne,De,Ze,Le,Ie,Ye,ot,ce,Re,ke,Ve,Je,Ke;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",At,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",Qe,!1),le===null){let A="webgl2";if(le=jt(A,M),le===null)throw jt(A)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_t()}catch(M){throw t.removeEventListener("webglcontextlost",At,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Qe,!1),St("WebGLRenderer: "+M.message),M}function _t(){wt=new d_(le),wt.init(),Ve=new Jv(le,wt),zt=new n_(le,wt,e,Ve),We=new Yv(le,wt),zt.reversedDepthBuffer&&u&&We.buffers.depth.setReversed(!0),I=le.createFramebuffer(),q=le.createFramebuffer(),K=le.createFramebuffer(),Gt=new g_(le),dt=new Dv,tt=new Zv(le,wt,We,dt,zt,Ve,Gt),V=new f_(C),R=new p1(le),Je=new e_(le,R),xe=new p_(le,R,Gt,Je),Ue=new __(le,xe,R,Je,Gt),ce=new x_(le,zt,tt),Ie=new i_(dt),Ne=new Lv(C,V,wt,zt,Je,Ie),De=new jv(C,dt),Ze=new Uv,Le=new kv(wt),ot=new jx(C,V,We,Ue,g,l),Ye=new qv(C,Ue,zt),Ke=new ey(le,Gt,zt,We),Re=new t_(le,wt,Gt),ke=new m_(le,wt,Gt),Gt.programs=Ne.programs,C.capabilities=zt,C.extensions=wt,C.properties=dt,C.renderLists=Ze,C.shadowMap=Ye,C.state=We,C.info=Gt}_!==fi&&(N=new y_(_,t.width,t.height,o,s,r));let Ge=new gf(C,le);this.xr=Ge,this.getContext=function(){return le},this.getContextAttributes=function(){return le.getContextAttributes()},this.forceContextLoss=function(){let M=wt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=wt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(M){M===void 0||M===Y||(Y=M,this.setSize(me,Me,!1))},this.getSize=function(M){return M.set(me,Me)},this.setSize=function(M,A,L=!0){if(Ge.isPresenting){Mt("WebGLRenderer: Can't change size while VR device is presenting.");return}me=M,Me=A,t.width=Math.floor(M*Y),t.height=Math.floor(A*Y),L===!0&&(t.style.width=M+"px",t.style.height=A+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,M,A)},this.getDrawingBufferSize=function(M){return M.set(me*Y,Me*Y).floor()},this.setDrawingBufferSize=function(M,A,L){me=M,Me=A,Y=L,t.width=Math.floor(M*L),t.height=Math.floor(A*L),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,M,A)},this.setEffects=function(M){if(_===fi){St("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let A=0;A<M.length;A++)if(M[A].isOutputPass===!0){Mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ne)},this.getViewport=function(M){return M.copy(O)},this.setViewport=function(M,A,L,W){M.isVector4?O.set(M.x,M.y,M.z,M.w):O.set(M,A,L,W),We.viewport(ne.copy(O).multiplyScalar($e()).round())},this.getScissor=function(M){return M.copy(k)},this.setScissor=function(M,A,L,W){M.isVector4?k.set(M.x,M.y,M.z,M.w):k.set(M,A,L,W),We.scissor(oe.copy(k).multiplyScalar($e()).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(M){We.setScissorTest($=M)},this.setOpaqueSort=function(M){ge=M},this.setTransparentSort=function(M){Se=M},this.getClearColor=function(M){return M.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(M=!0,A=!0,L=!0){let W=0;if(M){let H=!1;if(F!==null){let fe=F.texture.format;H=x.has(fe)}if(H){let fe=F.texture.type,Te=h.has(fe),Ee=ot.getClearColor(),be=ot.getClearAlpha(),Fe=Ee.r,Oe=Ee.g,pt=Ee.b;Te?(y[0]=Fe,y[1]=Oe,y[2]=pt,y[3]=be,le.clearBufferuiv(le.COLOR,0,y)):(T[0]=Fe,T[1]=Oe,T[2]=pt,T[3]=be,le.clearBufferiv(le.COLOR,0,T))}else W|=le.COLOR_BUFFER_BIT}A&&(W|=le.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),L&&(W|=le.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&le.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),U=M},this.dispose=function(){t.removeEventListener("webglcontextlost",At,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Qe,!1),N!==null&&N.dispose(),ot.dispose(),Ze.dispose(),Le.dispose(),tt.dispose(),dt.dispose(),V.dispose(),Ue.dispose(),xe.dispose(),Je.dispose(),Ke.dispose(),Ne.dispose(),Ge.dispose(),Ge.removeEventListener("sessionstart",ml),Ge.removeEventListener("sessionend",Ga),$i.stop()};function At(M){M.preventDefault(),ho("WebGLRenderer: Context Lost."),D=!0}function ut(){ho("WebGLRenderer: Context Restored."),D=!1;let M=Gt.autoReset,A=Ye.enabled,L=Ye.autoUpdate,W=Ye.needsUpdate,H=Ye.type;_t(),Gt.autoReset=M,Ye.enabled=A,Ye.autoUpdate=L,Ye.needsUpdate=W,Ye.type=H}function Qe(M){St("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Pt(M){let A=M.target;A.removeEventListener("dispose",Pt),Cn(A)}function Cn(M){ii(M),dt.remove(M)}function ii(M){let A=dt.get(M).programs;A!==void 0&&(A.forEach(function(L){Ne.releaseProgram(L)}),(M.isShaderMaterial||M.isNodeMaterial)&&Ne.releaseShaderCache(M))}this.renderBufferDirect=function(M,A,L,W,H,fe){A===null&&(A=pe);let Te=H.isMesh&&H.matrixWorld.determinantAffine()<0,Ee=w(M,A,L,W,H);We.setMaterial(W,Te);let be=L.index,Fe=1;if(W.wireframe===!0){if(be=xe.getWireframeAttribute(L),be===void 0)return;Fe=2}let Oe=L.drawRange,pt=L.attributes.position,st=Oe.start*Fe,mt=(Oe.start+Oe.count)*Fe;fe!==null&&(st=Math.max(st,fe.start*Fe),mt=Math.min(mt,(fe.start+fe.count)*Fe)),be!==null?(st=Math.max(st,0),mt=Math.min(mt,be.count)):pt!=null&&(st=Math.max(st,0),mt=Math.min(mt,pt.count));let tn=mt-st;if(tn<0||tn===1/0)return;Je.setup(H,W,Ee,L,be);let Dt,Jt=Re;if(be!==null&&(Dt=R.get(be),Jt=ke,Jt.setIndex(Dt)),H.isMesh)W.wireframe===!0?(We.setLineWidth(W.wireframeLinewidth*$e()),Jt.setMode(le.LINES)):Jt.setMode(le.TRIANGLES);else if(H.isLine){let on=W.linewidth;on===void 0&&(on=1),We.setLineWidth(on*$e()),H.isLineSegments?Jt.setMode(le.LINES):H.isLineLoop?Jt.setMode(le.LINE_LOOP):Jt.setMode(le.LINE_STRIP)}else H.isPoints?Jt.setMode(le.POINTS):H.isSprite&&Jt.setMode(le.TRIANGLES);if(H.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))Jt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let on=H._multiDrawStarts,rt=H._multiDrawCounts,de=H._multiDrawCount,_e=be?R.get(be).bytesPerElement:1,Ae=dt.get(W).currentProgram.getUniforms();for(let qe=0;qe<de;qe++)Ae.setValue(le,"_gl_DrawID",qe),Jt.render(on[qe]/_e,rt[qe])}else if(H.isInstancedMesh)Jt.renderInstances(st,tn,H.count);else if(L.isInstancedBufferGeometry){let on=L._maxInstanceCount!==void 0?L._maxInstanceCount:1/0,rt=Math.min(L.instanceCount,on);Jt.renderInstances(st,tn,rt)}else Jt.render(st,tn)};function Vr(M,A,L,W){U!==null&&M.isNodeMaterial&&U.setObject(W,M),G===!0&&Ie.setState(M,L,!1),M.transparent===!0&&M.side===Nt&&M.forceSinglePass===!1?(M.side=Un,M.needsUpdate=!0,ks(M,A,W),M.side=Ks,M.needsUpdate=!0,ks(M,A,W),M.side=Nt):ks(M,A,W)}this.compile=function(M,A,L=null){L===null&&(L=M),U!==null&&U.renderStart(M,A,L),E=Le.get(L),E.init(A),S.push(E),L.traverseVisible(function(H){H.isLight&&H.layers.test(A.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),M!==L&&M.traverseVisible(function(H){H.isLight&&H.layers.test(A.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),se=this.localClippingEnabled,G=Ie.init(this.clippingPlanes,se),G===!0&&Ie.setGlobalState(this.clippingPlanes,A),U!==null&&Ye.render(E.state.shadowsArray,L,A);let W=new Set;return M.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let fe=H.material;if(fe)if(Array.isArray(fe))for(let Te=0;Te<fe.length;Te++){let Ee=fe[Te];Vr(Ee,L,A,H),W.add(Ee)}else Vr(fe,L,A,H),W.add(fe)}),E=S.pop(),U!==null&&U.renderEnd(),W},this.compileAsync=function(M,A,L=null){let W=this.compile(M,A,L);return new Promise(H=>{function fe(){if(W.forEach(function(Te){let be=dt.get(Te).currentProgram;(be===void 0||be.isReady())&&W.delete(Te)}),W.size===0){H(M);return}setTimeout(fe,10)}wt.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let ui=null;function qh(M){ui&&ui(M)}function ml(){$i.stop()}function Ga(){$i.start()}let $i=new qp;$i.setAnimationLoop(qh),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(M){ui=M,Ge.setAnimationLoop(M),M===null?$i.stop():$i.start()},Ge.addEventListener("sessionstart",ml),Ge.addEventListener("sessionend",Ga),this.render=function(M,A){if(A!==void 0&&A.isCamera!==!0){St("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(M,A);let L=Ge.enabled===!0&&Ge.isPresenting===!0,W=N!==null&&(F===null||L)&&N.begin(C,F);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Ge.enabled===!0&&Ge.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Ge.cameraAutoUpdate===!0&&Ge.updateCamera(A),A=Ge.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,A,F),E=Le.get(M,S.length),E.init(A),E.state.textureUnits=tt.getTextureUnits(),S.push(E),ee.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),A.isArrayCamera?X.setFromArrayCamera(A):Q.setFromProjectionMatrix(ee,Ei,A.reversedDepth),se=this.localClippingEnabled,G=Ie.init(this.clippingPlanes,se),b=Ze.get(M,m.length),b.init(),m.push(b),this.info.render.frame++,Ge.enabled===!0&&Ge.isPresenting===!0){let Te=C.xr.getDepthSensingMesh();Te!==null&&Ni(Te,A,-1/0,C.sortObjects)}Ni(M,A,0,C.sortObjects),b.finish(),U!==null&&U.updateLights(E.state.lightsArray),C.sortObjects===!0&&b.sort(ge,Se),Pe=Ge.enabled===!1||Ge.isPresenting===!1||Ge.hasDepthSensing()===!1,Pe&&ot.addToRenderList(b,M),this.info.autoReset===!0&&this.info.reset(),G===!0&&Ie.beginShadows();let H=E.state.shadowsArray;if(Ye.render(H,M,A),G===!0&&Ie.endShadows(),(W&&N.hasRenderPass())===!1){let Te=b.opaque,Ee=b.transmissive;if(E.setupLights(),A.isArrayCamera){let be=A.cameras;if(Ee.length>0)for(let Fe=0,Oe=be.length;Fe<Oe;Fe++){let pt=be[Fe];Wa(Te,Ee,M,pt)}Pe&&ot.render(M);for(let Fe=0,Oe=be.length;Fe<Oe;Fe++){let pt=be[Fe];Va(b,M,pt,pt.viewport)}}else Ee.length>0&&Wa(Te,Ee,M,A),Pe&&ot.render(M),Va(b,M,A)}F!==null&&B===0&&(tt.updateMultisampleRenderTarget(F),tt.updateRenderTargetMipmap(F)),W&&N.end(C),M.isScene===!0&&M.onAfterRender(C,M,A),Je.resetDefaultState(),z=-1,Z=null,S.pop(),S.length>0?(E=S[S.length-1],tt.setTextureUnits(E.state.textureUnits),G===!0&&Ie.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,m.pop(),m.length>0?b=m[m.length-1]:b=null,U!==null&&U.renderEnd()};function Ni(M,A,L,W){if(M.visible===!1)return;if(M.layers.test(A.layers)){if(M.isGroup)L=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(A);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){let Te=A.isArrayCamera?X:Q;if(!M.frustumCulled||M.intersectsFrustum(Te)){W&&re.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ee);let Ee=Ue.update(M),be=M.material;be.visible&&b.push(M,Ee,be,L,re.z,null,A)}}else if(M.isMesh||M.isLine||M.isPoints){let Te=A.isArrayCamera?X:Q;if(!M.frustumCulled||M.intersectsFrustum(Te)){let Ee=Ue.update(M),be=M.material;if(W&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),re.copy(M.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),re.copy(Ee.boundingSphere.center)),re.applyMatrix4(M.matrixWorld).applyMatrix4(ee)),Array.isArray(be)){let Fe=Ee.groups;for(let Oe=0,pt=Fe.length;Oe<pt;Oe++){let st=Fe[Oe],mt=be[st.materialIndex];mt&&mt.visible&&b.push(M,Ee,mt,L,re.z,st,A)}}else be.visible&&b.push(M,Ee,be,L,re.z,null,A)}}}let fe=M.children;for(let Te=0,Ee=fe.length;Te<Ee;Te++)Ni(fe[Te],A,L,W)}function Va(M,A,L,W){let{opaque:H,transmissive:fe,transparent:Te}=M;E.setupLightsView(L),G===!0&&Ie.setGlobalState(C.clippingPlanes,L),W&&We.viewport(ne.copy(W)),H.length>0&&Wr(H,A,L),fe.length>0&&Wr(fe,A,L),Te.length>0&&Wr(Te,A,L),We.buffers.depth.setTest(!0),We.buffers.depth.setMask(!0),We.buffers.color.setMask(!0),We.setPolygonOffset(!1)}function Wa(M,A,L,W){if((L.isScene===!0?L.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let st=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new Mn(1,1,{generateMipmaps:!0,type:st?Pn:fi,minFilter:Cr,samples:Math.max(4,zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:kt.workingColorSpace})}let fe=E.state.transmissionRenderTarget[W.id],Te=W.viewport||ne;fe.setSize(Te.z*C.transmissionResolutionScale,Te.w*C.transmissionResolutionScale);let Ee=C.getRenderTarget(),be=C.getActiveCubeFace(),Fe=C.getActiveMipmapLevel();C.setRenderTarget(fe),C.getClearColor(j),ue=C.getClearAlpha(),ue<1&&C.setClearColor(16777215,.5),C.clear(),Pe&&ot.render(L);let Oe=C.toneMapping;C.toneMapping=os;let pt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),G===!0&&Ie.setGlobalState(C.clippingPlanes,W),Wr(M,L,W),tt.updateMultisampleRenderTarget(fe),tt.updateRenderTargetMipmap(fe),wt.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let mt=0,tn=A.length;mt<tn;mt++){let Dt=A[mt],{object:Jt,geometry:on,material:rt,group:de}=Dt;if(rt.side===Nt&&Jt.layers.test(W.layers)){let _e=rt.side;rt.side=Un,rt.needsUpdate=!0,gl(Jt,L,W,on,rt,de),rt.side=_e,rt.needsUpdate=!0,st=!0}}st===!0&&(tt.updateMultisampleRenderTarget(fe),tt.updateRenderTargetMipmap(fe))}C.setRenderTarget(Ee,be,Fe),C.setClearColor(j,ue),pt!==void 0&&(W.viewport=pt),C.toneMapping=Oe}function Wr(M,A,L){let W=A.isScene===!0?A.overrideMaterial:null;for(let H=0,fe=M.length;H<fe;H++){let Te=M[H],{object:Ee,geometry:be,group:Fe}=Te,Oe=Te.material;Oe.allowOverride===!0&&W!==null&&(Oe=W),Ee.layers.test(L.layers)&&gl(Ee,A,L,be,Oe,Fe)}}function gl(M,A,L,W,H,fe){U!==null&&H.isNodeMaterial&&U.setObject(M,H),M.onBeforeRender(C,A,L,W,H,fe),M.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),H.onBeforeRender(C,A,L,W,M,fe),H.transparent===!0&&H.side===Nt&&H.forceSinglePass===!1?(H.side=Un,H.needsUpdate=!0,C.renderBufferDirect(L,A,W,H,M,fe),H.side=Ks,H.needsUpdate=!0,C.renderBufferDirect(L,A,W,H,M,fe),H.side=Nt):C.renderBufferDirect(L,A,W,H,M,fe),M.onAfterRender(C,A,L,W,H,fe)}function xl(M){let A=0;for(let L of M)L.texture!==null&&A++;return A}function ks(M,A,L){A.isScene!==!0&&(A=pe);let W=dt.get(M),H=E.state.lights,fe=E.state.shadowsArray,Te=H.state.version,Ee=Ne.getParameters(M,H.state,fe,A,L,E.state.lightProbeGridArray),be=Ne.getProgramCacheKey(Ee),Fe=W.programs;W.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?A.environment:null,W.fog=A.fog;let Oe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;W.envMap=V.get(M.envMap||W.environment,Oe),W.envMapRotation=W.environment!==null&&M.envMap===null?A.environmentRotation:M.envMapRotation,Fe===void 0&&(M.addEventListener("dispose",Pt),Fe=new Map,W.programs=Fe,W.programVariants=new Map);let pt=Fe.get(be);if(pt!==void 0){if(W.currentProgram===pt&&W.lightsStateVersion===Te)return yl(M,Ee),pt}else Ee.uniforms=Ne.getUniforms(M),U!==null&&M.isNodeMaterial&&U.build(M,L,Ee),M.onBeforeCompile(Ee,C),pt=Ne.acquireProgram(Ee,be),Fe.set(be,pt),W.uniforms=Ee.uniforms;let st=W.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(st.clippingPlanes=Ie.uniform),yl(M,Ee),W.needsLights=ie(M),W.lightsStateVersion=Te,W.needsLights&&(st.ambientLightColor.value=H.state.ambient,st.sunLights.value=H.state.sun,st.sunLightShadows.value=H.state.sunShadow,st.directionalLights.value=H.state.directional,st.directionalLightShadows.value=H.state.directionalShadow,st.spotLights.value=H.state.spot,st.spotLightShadows.value=H.state.spotShadow,st.rectAreaLights.value=H.state.rectArea,st.ltc_1.value=H.state.rectAreaLTC1,st.ltc_2.value=H.state.rectAreaLTC2,st.pointLights.value=H.state.point,st.pointLightShadows.value=H.state.pointShadow,st.hemisphereLights.value=H.state.hemi,st.sunShadowMatrix.value=H.state.sunShadowMatrix,st.sunShadowCascade.value=H.state.sunShadowCascade,st.directionalShadowMatrix.value=H.state.directionalShadowMatrix,st.spotLightMatrix.value=H.state.spotLightMatrix,st.spotLightMap.value=H.state.spotLightMap,st.pointShadowMatrix.value=H.state.pointShadowMatrix),W.numLightProbeGrids=xl(E.state.lightProbeGridArray),W.currentProgram=pt,W.uniformsList=null,pt}function _l(M,A,L,W,H){let fe=dt.get(M),Te=fe.currentProgram.id+","+W+","+H,Ee=fe.programVariants.get(Te);return Ee===void 0?(Ee=ks(M,A,L),fe.programVariants.set(Te,Ee)):(fe.currentProgram=Ee,fe.uniformsList=null,fe.outputColorSpace=W,fe.toneMapping=H),Ee}function vl(M){if(M.uniformsList===null){let A=M.currentProgram.getUniforms();M.uniformsList=Pa.seqWithValue(A.seq,M.uniforms)}return M.uniformsList}function yl(M,A){let L=dt.get(M);L.outputColorSpace=A.outputColorSpace,L.batching=A.batching,L.batchingColor=A.batchingColor,L.instancing=A.instancing,L.instancingColor=A.instancingColor,L.instancingMorph=A.instancingMorph,L.skinning=A.skinning,L.morphTargets=A.morphTargets,L.morphNormals=A.morphNormals,L.morphColors=A.morphColors,L.morphTargetsCount=A.morphTargetsCount,L.numClippingPlanes=A.numClippingPlanes,L.numIntersection=A.numClipIntersection,L.vertexAlphas=A.vertexAlphas,L.vertexTangents=A.vertexTangents,L.toneMapping=A.toneMapping}function w(M,A,L,W,H){A.isScene!==!0&&(A=pe),tt.resetTextureUnits();let fe=A.fog,Te=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?A.environment:null,Ee=F===null?C.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:kt.workingColorSpace,be=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Fe=V.get(W.envMap||Te,be),Oe=W.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pt=!!L.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),st=!!L.morphAttributes.position,mt=!!L.morphAttributes.normal,tn=!!L.morphAttributes.color,Dt=os;W.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Dt=C.toneMapping);let Jt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,on=Jt!==void 0?Jt.length:0,rt=dt.get(W),de=E.state.lights;if(G===!0&&(se===!0||M!==Z)){let yt=M===Z&&W.id===z;Ie.setState(W,M,yt)}let _e=!1,Ae=!1;W.version===rt.__version?rt.needsLights&&rt.lightsStateVersion!==de.state.version||H.isBatchedMesh&&rt.batching===!1||!H.isBatchedMesh&&rt.batching===!0||H.isBatchedMesh&&rt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&rt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&rt.instancing===!1||!H.isInstancedMesh&&rt.instancing===!0||H.isSkinnedMesh&&rt.skinning===!1||!H.isSkinnedMesh&&rt.skinning===!0||H.isInstancedMesh&&rt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&rt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&rt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&rt.instancingMorph===!1&&H.morphTexture!==null||rt.envMap!==Fe||W.fog===!0&&rt.fog!==fe||rt.numClippingPlanes!==void 0&&(rt.numClippingPlanes!==Ie.numPlanes||rt.numIntersection!==Ie.numIntersection)||rt.vertexAlphas!==Oe||rt.vertexTangents!==pt||rt.morphTargets!==st||rt.morphNormals!==mt||rt.morphColors!==tn||rt.morphTargetsCount!==on||rt.numLightProbeGrids!==xl(E.state.lightProbeGridArray)?_e=!0:(rt.outputColorSpace!==Ee||rt.toneMapping!==Dt)&&(Ae=!0):(_e=!0,rt.__version=W.version);let qe=rt.currentProgram;(_e===!0||Ae===!0)&&(qe=Ae===!0?_l(W,A,H,Ee,Dt):ks(W,A,H),U&&W.isNodeMaterial&&U.onUpdateProgram(W,qe,rt));let ht=!1,lt=!1,bt=!1,nt=qe.getUniforms(),gt=rt.uniforms;if(We.useProgram(qe.program)&&(ht=!0,lt=!0,bt=!0),W.id!==z&&(z=W.id,lt=!0),ht||Z!==M){We.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),nt.setValue(le,"projectionMatrix",M.projectionMatrix),nt.setValue(le,"viewMatrix",M.matrixWorldInverse);let $t=nt.map.cameraPosition;$t!==void 0&&$t.setValue(le,ae.setFromMatrixPosition(M.matrixWorld)),zt.logarithmicDepthBuffer&&nt.setValue(le,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&nt.setValue(le,"isOrthographic",M.isOrthographicCamera===!0),Z!==M&&(Z=M,lt=!0,bt=!0)}if(rt.needsLights&&(de.state.sunShadowMap.length>0&&nt.setValue(le,"sunShadowMap",de.state.sunShadowMap,tt),de.state.directionalShadowMap.length>0&&nt.setValue(le,"directionalShadowMap",de.state.directionalShadowMap,tt),de.state.spotShadowMap.length>0&&nt.setValue(le,"spotShadowMap",de.state.spotShadowMap,tt),de.state.pointShadowMap.length>0&&nt.setValue(le,"pointShadowMap",de.state.pointShadowMap,tt)),H.isSkinnedMesh){nt.setOptional(le,H,"bindMatrix"),nt.setOptional(le,H,"bindMatrixInverse");let yt=H.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),nt.setValue(le,"boneTexture",yt.boneTexture,tt))}H.isBatchedMesh&&(nt.setOptional(le,H,"batchingTexture"),nt.setValue(le,"batchingTexture",H._matricesTexture,tt),nt.setOptional(le,H,"batchingIdTexture"),nt.setValue(le,"batchingIdTexture",H._indirectTexture,tt),nt.setOptional(le,H,"batchingColorTexture"),H._colorsTexture!==null&&nt.setValue(le,"batchingColorTexture",H._colorsTexture,tt));let nn=L.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&ce.update(H,L,qe),(lt||rt.receiveShadow!==H.receiveShadow)&&(rt.receiveShadow=H.receiveShadow,nt.setValue(le,"receiveShadow",H.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&A.environment!==null&&(gt.envMapIntensity.value=A.environmentIntensity),gt.dfgLUT!==void 0&&(gt.dfgLUT.value=ny()),lt){if(nt.setValue(le,"toneMappingExposure",C.toneMappingExposure),rt.needsLights&&J(gt,bt),fe&&W.fog===!0&&De.refreshFogUniforms(gt,fe),De.refreshMaterialUniforms(gt,W,Y,Me,E.state.transmissionRenderTarget[M.id]),rt.needsLights&&rt.numLightProbeGrids>0){let yt=v,$t=0;for(let Tn of E.state.lightProbeGridArray)Tn.texture!==null&&(yt.textures[$t]=Tn.texture,yt.min[$t]=Tn.boundingBox.min,yt.max[$t]=Tn.boundingBox.max,yt.resolution[$t]=Tn.resolution,yt.intensity[$t]=Tn.intensity,$t++);for(let Tn in yt)yt[Tn].length=$t;gt.probesSH.value=yt.textures,gt.probesMin.value=yt.min,gt.probesMax.value=yt.max,gt.probesResolution.value=yt.resolution,gt.probesIntensity.value=yt.intensity}Pa.upload(le,vl(rt),gt,tt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Pa.upload(le,vl(rt),gt,tt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&nt.setValue(le,"center",H.center),nt.setValue(le,"modelViewMatrix",H.modelViewMatrix),nt.setValue(le,"normalMatrix",H.normalMatrix),nt.setValue(le,"modelMatrix",H.matrixWorld),W.uniformsGroups!==void 0){let yt=W.uniformsGroups;for(let $t=0,Tn=yt.length;$t<Tn;$t++){let Bt=yt[$t];Ke.update(Bt,qe),Ke.bind(Bt,qe)}}return qe}function J(M,A){M.ambientLightColor.needsUpdate=A,M.sunLights.needsUpdate=A,M.sunLightShadows.needsUpdate=A,M.directionalLights.needsUpdate=A,M.directionalLightShadows.needsUpdate=A,M.pointLights.needsUpdate=A,M.pointLightShadows.needsUpdate=A,M.spotLights.needsUpdate=A,M.spotLightShadows.needsUpdate=A,M.rectAreaLights.needsUpdate=A,M.hemisphereLights.needsUpdate=A}function ie(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(M,A,L){let W=dt.get(M);W.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),dt.get(M.texture).__webglTexture=A,dt.get(M.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:L,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,A){let L=dt.get(M);L.__webglFramebuffer=A,L.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(M,A=0,L=0){F=M,P=A,B=L;let W=null,H=!1,fe=!1;if(M){let Ee=dt.get(M);if(Ee.__useDefaultFramebuffer!==void 0){We.bindFramebuffer(le.FRAMEBUFFER,Ee.__webglFramebuffer),ne.copy(M.viewport),oe.copy(M.scissor),ve=M.scissorTest,We.viewport(ne),We.scissor(oe),We.setScissorTest(ve),z=-1;return}else if(Ee.__webglFramebuffer===void 0)tt.setupRenderTarget(M);else if(Ee.__hasExternalTextures)tt.rebindTextures(M,dt.get(M.texture).__webglTexture,dt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Oe=M.depthTexture;if(Ee.__boundDepthTexture!==Oe){if(Oe!==null&&dt.has(Oe)&&(M.width!==Oe.image.width||M.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(M)}}let be=M.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(fe=!0);let Fe=dt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Fe[A])?W=Fe[A][L]:W=Fe[A],H=!0):M.samples>0&&tt.useMultisampledRTT(M)===!1?W=dt.get(M).__webglMultisampledFramebuffer:Array.isArray(Fe)?W=Fe[L]:W=Fe,ne.copy(M.viewport),oe.copy(M.scissor),ve=M.scissorTest}else ne.copy(O).multiplyScalar(Y).round(),oe.copy(k).multiplyScalar(Y).round(),ve=$;if(L!==0&&(W=I),We.bindFramebuffer(le.FRAMEBUFFER,W)&&We.drawBuffers(M,W),We.viewport(ne),We.scissor(oe),We.setScissorTest(ve),H){let Ee=dt.get(M.texture);le.framebufferTexture2D(le.FRAMEBUFFER,le.COLOR_ATTACHMENT0,le.TEXTURE_CUBE_MAP_POSITIVE_X+A,Ee.__webglTexture,L)}else if(fe){let Ee=A;for(let be=0;be<M.textures.length;be++){let Fe=dt.get(M.textures[be]);le.framebufferTextureLayer(le.FRAMEBUFFER,le.COLOR_ATTACHMENT0+be,Fe.__webglTexture,L,Ee)}}else if(M!==null&&L!==0){let Ee=dt.get(M.texture);le.framebufferTexture2D(le.FRAMEBUFFER,le.COLOR_ATTACHMENT0,le.TEXTURE_2D,Ee.__webglTexture,L)}z=-1};function he(M){let A=dt.get(M);return(A.__readFormat!==M.format||A.__readType!==M.type)&&(A.__readFormat=M.format,A.__readType=M.type,A.__formatReadable=zt.textureFormatReadable(M.format),A.__typeReadable=zt.textureTypeReadable(M.type)),A}this.readRenderTargetPixels=function(M,A,L,W,H,fe,Te,Ee=0){if(!(M&&M.isWebGLRenderTarget)){St("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=dt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Te!==void 0&&(be=be[Te]),Array.isArray(be)&&(be=be[0]),be){let Fe=We.getBoundFramebuffer(le.READ_FRAMEBUFFER);We.bindFramebuffer(le.READ_FRAMEBUFFER,be);try{let Oe=M.textures[Ee],pt=Oe.format,st=Oe.type;M.textures.length>1&&le.readBuffer(le.COLOR_ATTACHMENT0+Ee);let mt=he(Oe);if(mt.__formatReadable===!1){St("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){St("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=M.width-W&&L>=0&&L<=M.height-H&&le.readPixels(A,L,W,H,Ve.convert(pt),Ve.convert(st),fe)}finally{We.bindFramebuffer(le.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(M,A,L,W,H,fe,Te,Ee=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=dt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Te!==void 0&&(be=be[Te]),Array.isArray(be)&&(be=be[0]),be)if(A>=0&&A<=M.width-W&&L>=0&&L<=M.height-H){let Fe=We.getBoundFramebuffer(le.READ_FRAMEBUFFER);We.bindFramebuffer(le.READ_FRAMEBUFFER,be);let Oe=M.textures[Ee],pt=Oe.format,st=Oe.type;M.textures.length>1&&le.readBuffer(le.COLOR_ATTACHMENT0+Ee);let mt=he(Oe);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tn=le.createBuffer();le.bindBuffer(le.PIXEL_PACK_BUFFER,tn),le.bufferData(le.PIXEL_PACK_BUFFER,fe.byteLength,le.STREAM_READ),le.readPixels(A,L,W,H,Ve.convert(pt),Ve.convert(st),0),le.bindBuffer(le.PIXEL_PACK_BUFFER,null),We.bindFramebuffer(le.READ_FRAMEBUFFER,Fe);let Dt=le.fenceSync(le.SYNC_GPU_COMMANDS_COMPLETE,0);return le.flush(),await mp(le,Dt,4),le.bindBuffer(le.PIXEL_PACK_BUFFER,tn),le.getBufferSubData(le.PIXEL_PACK_BUFFER,0,fe),le.bindBuffer(le.PIXEL_PACK_BUFFER,null),le.deleteBuffer(tn),le.deleteSync(Dt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,A=null,L=0){let W=Math.pow(2,-L),H=Math.floor(M.image.width*W),fe=Math.floor(M.image.height*W),Te=A!==null?A.x:0,Ee=A!==null?A.y:0;tt.setTexture2D(M,0),We.activeTexture(le.TEXTURE0),le.copyTexSubImage2D(le.TEXTURE_2D,L,0,0,Te,Ee,H,fe),We.unbindTexture()},this.copyTextureToTexture=function(M,A,L=null,W=null,H=0,fe=0){let Te,Ee,be,Fe,Oe,pt,st,mt,tn,Dt=M.isCompressedTexture?M.mipmaps[fe]:M.image;if(L!==null)Te=L.max.x-L.min.x,Ee=L.max.y-L.min.y,be=L.isBox3?L.max.z-L.min.z:1,Fe=L.min.x,Oe=L.min.y,pt=L.isBox3?L.min.z:0;else{let nt=Math.pow(2,-H);Te=Math.floor(M.width*nt),Ee=Math.floor(M.height*nt),M.isDataArrayTexture?be=Dt.depth:M.isData3DTexture?be=Math.floor(Dt.depth*nt):be=1,Fe=0,Oe=0,pt=0}W!==null?(st=W.x,mt=W.y,tn=W.z):(st=0,mt=0,tn=0);let Jt=Ve.convert(A.format),on=Ve.convert(A.type),rt;A.isData3DTexture?(tt.setTexture3D(A,0),rt=le.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(tt.setTexture2DArray(A,0),rt=le.TEXTURE_2D_ARRAY):(tt.setTexture2D(A,0),rt=le.TEXTURE_2D),We.activeTexture(le.TEXTURE0),We.pixelStorei(le.UNPACK_FLIP_Y_WEBGL,A.flipY),We.pixelStorei(le.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),We.pixelStorei(le.UNPACK_ALIGNMENT,A.unpackAlignment);let de=We.getParameter(le.UNPACK_ROW_LENGTH),_e=We.getParameter(le.UNPACK_IMAGE_HEIGHT),Ae=We.getParameter(le.UNPACK_SKIP_PIXELS),qe=We.getParameter(le.UNPACK_SKIP_ROWS),ht=We.getParameter(le.UNPACK_SKIP_IMAGES);We.pixelStorei(le.UNPACK_ROW_LENGTH,Dt.width),We.pixelStorei(le.UNPACK_IMAGE_HEIGHT,Dt.height),We.pixelStorei(le.UNPACK_SKIP_PIXELS,Fe),We.pixelStorei(le.UNPACK_SKIP_ROWS,Oe),We.pixelStorei(le.UNPACK_SKIP_IMAGES,pt);let lt=M.isDataArrayTexture||M.isData3DTexture,bt=A.isDataArrayTexture||A.isData3DTexture;if(M.isDepthTexture){let nt=dt.get(M),gt=dt.get(A),nn=dt.get(nt.__renderTarget),yt=dt.get(gt.__renderTarget);We.bindFramebuffer(le.READ_FRAMEBUFFER,nn.__webglFramebuffer),We.bindFramebuffer(le.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let $t=0;$t<be;$t++)lt&&(le.framebufferTextureLayer(le.READ_FRAMEBUFFER,le.COLOR_ATTACHMENT0,dt.get(M).__webglTexture,H,pt+$t),le.framebufferTextureLayer(le.DRAW_FRAMEBUFFER,le.COLOR_ATTACHMENT0,dt.get(A).__webglTexture,fe,tn+$t)),le.blitFramebuffer(Fe,Oe,Fe+Te,Oe+Ee,st,mt,st+Te,mt+Ee,le.DEPTH_BUFFER_BIT,le.NEAREST);We.bindFramebuffer(le.READ_FRAMEBUFFER,null),We.bindFramebuffer(le.DRAW_FRAMEBUFFER,null)}else if(H!==0||M.isRenderTargetTexture||dt.has(M)){let nt=dt.get(M),gt=dt.get(A);We.bindFramebuffer(le.READ_FRAMEBUFFER,q),We.bindFramebuffer(le.DRAW_FRAMEBUFFER,K);for(let nn=0;nn<be;nn++)lt?le.framebufferTextureLayer(le.READ_FRAMEBUFFER,le.COLOR_ATTACHMENT0,nt.__webglTexture,H,pt+nn):le.framebufferTexture2D(le.READ_FRAMEBUFFER,le.COLOR_ATTACHMENT0,le.TEXTURE_2D,nt.__webglTexture,H),bt?le.framebufferTextureLayer(le.DRAW_FRAMEBUFFER,le.COLOR_ATTACHMENT0,gt.__webglTexture,fe,tn+nn):le.framebufferTexture2D(le.DRAW_FRAMEBUFFER,le.COLOR_ATTACHMENT0,le.TEXTURE_2D,gt.__webglTexture,fe),H!==0?le.blitFramebuffer(Fe,Oe,Fe+Te,Oe+Ee,st,mt,st+Te,mt+Ee,le.COLOR_BUFFER_BIT,le.NEAREST):bt?le.copyTexSubImage3D(rt,fe,st,mt,tn+nn,Fe,Oe,Te,Ee):le.copyTexSubImage2D(rt,fe,st,mt,Fe,Oe,Te,Ee);We.bindFramebuffer(le.READ_FRAMEBUFFER,null),We.bindFramebuffer(le.DRAW_FRAMEBUFFER,null)}else bt?M.isDataTexture||M.isData3DTexture?le.texSubImage3D(rt,fe,st,mt,tn,Te,Ee,be,Jt,on,Dt.data):A.isCompressedArrayTexture?le.compressedTexSubImage3D(rt,fe,st,mt,tn,Dt.width,Dt.height,be,Jt,Dt.data):le.texSubImage3D(rt,fe,st,mt,tn,Te,Ee,be,Jt,on,Dt):M.isDataTexture?le.texSubImage2D(le.TEXTURE_2D,fe,st,mt,Te,Ee,Jt,on,Dt.data):M.isCompressedTexture?le.compressedTexSubImage2D(le.TEXTURE_2D,fe,st,mt,Dt.width,Dt.height,Jt,Dt.data):le.texSubImage2D(le.TEXTURE_2D,fe,st,mt,Te,Ee,Jt,on,Dt);We.pixelStorei(le.UNPACK_ROW_LENGTH,de),We.pixelStorei(le.UNPACK_IMAGE_HEIGHT,_e),We.pixelStorei(le.UNPACK_SKIP_PIXELS,Ae),We.pixelStorei(le.UNPACK_SKIP_ROWS,qe),We.pixelStorei(le.UNPACK_SKIP_IMAGES,ht),fe===0&&A.generateMipmaps===!0&&A.mipmapsAutoUpdate===!0&&le.generateMipmap(rt),We.unbindTexture()},this.initRenderTarget=function(M){dt.get(M).__webglFramebuffer===void 0&&tt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?tt.setTextureCube(M,0):M.isData3DTexture?tt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?tt.setTexture2DArray(M,0):tt.setTexture2D(M,0),We.unbindTexture()},this.resetState=function(){P=0,B=0,F=null,We.reset(),Je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=kt._getUnpackColorSpace()}};var Na={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Mi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},iy=new Tr(-1,1,1,-1,0,1),xf=class extends xt{constructor(){super(),this.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new je([0,2,0,0,2,0],2))}},sy=new xf,er=class{constructor(e){this._mesh=new ze(sy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,iy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ua=class extends Mi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof rn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Os.clone(e.uniforms),this.material=new rn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new er(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ko=class extends Mi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Lh=class extends Mi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Lr=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new we);this._width=i.width,this._height=i.height,t=new Mn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ua(Na),this.copyPass.material.blending=Ns,this.timer=new Lo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ko!==void 0&&(a instanceof Ko?i=!0:a instanceof Lh&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new we);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var us=class extends Mi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Be}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var i0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Be(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Hs=class n extends Mi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new we(e.x,e.y):new we(256,256),this.clearColor=new Be(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Mn(r,a,{type:Pn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let f=new Mn(r,a,{type:Pn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new Mn(r,a,{type:Pn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=i0;this.highPassUniforms=Os.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new rn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new we(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new te(1,1,1),new te(1,1,1),new te(1,1,1),new te(1,1,1),new te(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Os.clone(Na.uniforms),this.blendMaterial=new rn({uniforms:this.copyUniforms,vertexShader:Na.vertexShader,fragmentShader:Na.fragmentShader,premultipliedAlpha:!0,blending:Sn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Be,this._oldClearAlpha=1,this._basic=new ft,this._fsQuad=new er(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new we(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new rn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new we(.5,.5)},direction:{value:new we(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new rn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Hs.BlurDirectionX=new we(1,0);Hs.BlurDirectionY=new we(0,1);var Qo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Dh=class extends Mi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Os.clone(Qo.uniforms),this.material=new Ea({name:Qo.name,uniforms:this.uniforms,vertexShader:Qo.vertexShader,fragmentShader:Qo.fragmentShader}),this._fsQuad=new er(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},kt.getTransfer(this._outputColorSpace)===en&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Do?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===No?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Uo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Fo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Oo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Rr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Bo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function Et(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new xt;l.morphTargetsRelative=o;let c=0;for(let d=0;d<n.length;++d){let f=n[d],u=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(f.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,d),c+=g}}if(t){let d=0,f=[];for(let u=0;u<n.length;++u){let p=n[u].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+d);d+=n[u].attributes.position.count}l.setIndex(f)}for(let d in r){let f=s0(r[d]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,f)}for(let d in a){let f=a[d][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let u=0;u<f;++u){let p=[];for(let _=0;_<a[d].length;++_)p.push(a[d][_][u]);let g=s0(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(g)}}}return l}function s0(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let d=n[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=d.isInterleavedBufferAttribute?li:d.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}let a=new e(r),o=new sn(a,t,i),l=0;for(let c=0;c<n.length;++c){let d=n[c];if(d.isInterleavedBufferAttribute){let f=l/t;for(let u=0,p=d.count;u<p;u++)for(let g=0;g<t;g++){let _=d.getComponent(u,g);o.setComponent(u+f,g,_)}}else a.set(d.array,l);l+=d.count*t}return s!==void 0&&(o.gpuType=s),o}var o0=new Float64Array(1),r0=new Int32Array(o0.buffer);function Nh(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t=n.getIndex(),i=Object.values(n.attributes),s=0;for(let E of i)s+=E.itemSize;let r=i.length>0?i[0].count:0,a=t?t.count:r,o=e*.5,l=Math.pow(10,Math.log10(1/e)),c=o*l,d=new Float64Array(r*s),f=0;for(let E of i){let m=E.itemSize;for(let S=0;S<r;S++)for(let N=0;N<m;N++){let C=Math.trunc(E.getComponent(S,N)*l+c)+0;d[S*s+f+N]=C===C?C:.5}f+=m}let u=1;for(;u<r*2;)u<<=1;let p=u-1,g=new Uint32Array(u).fill(4294967295),_=new Uint32Array(r).fill(4294967295),x=new Uint32Array(r),h=new Uint32Array(a),y=0;for(let E=0;E<a;E++){let m=t?t.getX(E):E,S=_[m];if(S===4294967295){let N=m*s,C=-2128831035;for(let U=0;U<s;U++)o0[0]=d[N+U],C^=r0[0]^r0[1],C=Math.imul(C,2654435761),C^=C>>>16;C=Math.imul(C,2246822507),C^=C>>>13,C=Math.imul(C,3266489909),C^=C>>>16;let D=C&p;for(;;){let U=g[D];if(U===4294967295){x[y]=m,S=y++,g[D]=m;break}let I=U*s,q=!0;for(let K=0;K<s;K++)if(d[I+K]!==d[N+K]){q=!1;break}if(q){S=_[U];break}D=D+1&p}_[m]=S}h[E]=S}let T=x.subarray(0,y),v=new Map,b=n.clone();for(let E in n.attributes)b.setAttribute(E,a0(n.attributes[E],T,v));for(let E in n.morphAttributes)b.morphAttributes[E]=n.morphAttributes[E].map(m=>a0(m,T,v));return b.setIndex(y>65535?new yr(h.buffer,1):new vr(h,1)),b}function a0(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,a=i?t.get(s):void 0;if(a===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let d=0;d<r;d++)l[c*r+d]=s.array[e[c]*r+d];a=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),a.setUsage(s.usage),i&&t.set(s,a)}let o=i?new n.constructor(a,n.itemSize,n.offset,n.normalized):a;return o.name=n.name,i||(o.gpuType=n.gpuType),o}var Uh=class{constructor(e=.1,t=6){this.maxEdgeLength=e,this.maxIterations=t}modify(e){e.index!==null&&(e=e.toNonIndexed());let t=this.maxIterations,i=this.maxEdgeLength*this.maxEdgeLength,s=new te,r=new te,a=new te,o=new te,l=[s,r,a,o],c=new te,d=new te,f=new te,u=new te,p=[c,d,f,u],g=new Be,_=new Be,x=new Be,h=new Be,y=[g,_,x,h],T=new we,v=new we,b=new we,E=new we,m=[T,v,b,E],S=new we,N=new we,C=new we,D=new we,U=[S,N,C,D],I=e.attributes,q=I.normal!==void 0,K=I.color!==void 0,P=I.uv!==void 0,B=I.uv1!==void 0,F=I.position.array,z=q?I.normal.array:null,Z=K?I.color.array:null,ne=P?I.uv.array:null,oe=B?I.uv1.array:null,ve=F,j=z,ue=Z,me=ne,Me=oe,Y=0,ge=!0;function Se(k,$,Q){let X=l[k],G=l[$],se=l[Q];if(ve.push(X.x,X.y,X.z),ve.push(G.x,G.y,G.z),ve.push(se.x,se.y,se.z),q){let ee=p[k],ae=p[$],re=p[Q];j.push(ee.x,ee.y,ee.z),j.push(ae.x,ae.y,ae.z),j.push(re.x,re.y,re.z)}if(K){let ee=y[k],ae=y[$],re=y[Q];ue.push(ee.r,ee.g,ee.b),ue.push(ae.r,ae.g,ae.b),ue.push(re.r,re.g,re.b)}if(P){let ee=m[k],ae=m[$],re=m[Q];me.push(ee.x,ee.y),me.push(ae.x,ae.y),me.push(re.x,re.y)}if(B){let ee=U[k],ae=U[$],re=U[Q];Me.push(ee.x,ee.y),Me.push(ae.x,ae.y),Me.push(re.x,re.y)}}for(;ge&&Y<t;){Y++,ge=!1,F=ve,ve=[],q&&(z=j,j=[]),K&&(Z=ue,ue=[]),P&&(ne=me,me=[]),B&&(oe=Me,Me=[]);for(let k=0,$=0,Q=F.length;k<Q;k+=9,$+=6){s.fromArray(F,k+0),r.fromArray(F,k+3),a.fromArray(F,k+6),q&&(c.fromArray(z,k+0),d.fromArray(z,k+3),f.fromArray(z,k+6)),K&&(g.fromArray(Z,k+0),_.fromArray(Z,k+3),x.fromArray(Z,k+6)),P&&(T.fromArray(ne,$+0),v.fromArray(ne,$+2),b.fromArray(ne,$+4)),B&&(S.fromArray(oe,$+0),N.fromArray(oe,$+2),C.fromArray(oe,$+4));let X=s.distanceToSquared(r),G=r.distanceToSquared(a),se=s.distanceToSquared(a);X>i||G>i||se>i?(ge=!0,X>=G&&X>=se?(o.lerpVectors(s,r,.5),q&&u.lerpVectors(c,d,.5),K&&h.lerpColors(g,_,.5),P&&E.lerpVectors(T,v,.5),B&&D.lerpVectors(S,N,.5),Se(0,3,2),Se(3,1,2)):G>=X&&G>=se?(o.lerpVectors(r,a,.5),q&&u.lerpVectors(d,f,.5),K&&h.lerpColors(_,x,.5),P&&E.lerpVectors(v,b,.5),B&&D.lerpVectors(N,C,.5),Se(0,1,3),Se(3,2,0)):(o.lerpVectors(s,a,.5),q&&u.lerpVectors(c,f,.5),K&&h.lerpColors(g,x,.5),P&&E.lerpVectors(T,b,.5),B&&D.lerpVectors(S,C,.5),Se(0,1,3),Se(3,1,2))):Se(0,1,2)}}let O=new xt;return O.setAttribute("position",new je(ve,3)),q&&O.setAttribute("normal",new je(j,3)),K&&O.setAttribute("color",new je(ue,3)),P&&O.setAttribute("uv",new je(me,2)),B&&O.setAttribute("uv1",new je(Me,2)),O}};var cn="#05060a",ct=Math.PI*2,Ri={melee:{c:"#ff2a55",d:"#8c1030",l:"#ff8fa6"},gun:{c:"#14c4f5",d:"#0a5b86",l:"#a6f1ff"},blast:{c:"#ffb400",d:"#a35400",l:"#ffe98a"}};function Ce(n,e,t,i=5,s=!0){n.beginPath(),e.forEach((r,a)=>r.length===2?n[a?"lineTo":"moveTo"](r[0],r[1]):n.quadraticCurveTo(...r)),s&&n.closePath(),t&&(n.fillStyle=t,n.fill()),i&&(n.lineWidth=i,n.strokeStyle=cn,n.lineJoin="round",n.stroke())}function pi(n,e,t,i,s,r,a,o,l=.38,c=.72){let d=n.createLinearGradient(e,t,i,s);return d.addColorStop(0,r),d.addColorStop(l,r),d.addColorStop(l+.01,a),d.addColorStop(c,a),d.addColorStop(c+.01,o),d.addColorStop(1,o),d}function di(n,e,t,i=0){for(let s=0;s<e;s++)n.save(),n.rotate(s/e*ct+i),(tr[0]||tr[1]!==1)&&(n.translate(tr[0],0),n.scale(1-tr[0]*.006,tr[1])),t(s),n.restore()}function jo(n,e,t,i,s,r,a=5){n.lineCap="butt",a&&(n.beginPath(),n.arc(0,0,e,t,i),n.lineWidth=s+a*2,n.strokeStyle=cn,n.stroke()),n.beginPath(),n.arc(0,0,e,t,i),n.lineWidth=s,n.strokeStyle=r,n.stroke()}function Xn(n,e,t,i){n.save(),n.shadowColor=e,n.shadowBlur=t,i(),n.restore()}function ry(n,e,t){jo(n,76,0,ct,25,"#2c3440",5.5),jo(n,85.5,0,ct,6,"#a9b7c6",0),jo(n,81.5,0,ct,2.5,"#5c697a",0),jo(n,66,0,ct,5,"#141922",0),di(n,t*6,()=>{n.beginPath(),n.moveTo(68,0),n.lineTo(80,0),n.lineWidth=2,n.strokeStyle="rgba(5,6,10,.7)",n.stroke()}),di(n,t,()=>{let i=ct/t*.33,s=65,r=88;n.beginPath(),n.arc(0,0,r,-i,i),n.lineTo(Math.cos(i*.8)*s,Math.sin(i*.8)*s),n.arc(0,0,s,i*.8,-i*.8,!0),n.closePath(),n.fillStyle=e.c,n.fill(),n.save(),n.clip(),n.beginPath(),n.arc(0,0,66,-i,i),n.lineWidth=11,n.strokeStyle=e.d,n.stroke(),n.fillStyle=e.d;for(let a=72;a<80;a+=3.6)for(let o=-i;o<i;o+=.052){let l=(80-a)/9*1.5;n.beginPath(),n.arc(Math.cos(o+a%2*.02)*a,Math.sin(o+a%2*.02)*a,l,0,ct),n.fill()}n.beginPath(),n.arc(0,0,87,-i,i),n.lineWidth=5,n.strokeStyle=e.l,n.stroke(),n.beginPath(),n.moveTo(64,-7),n.lineTo(76,-7),n.lineTo(80,0),n.lineTo(76,7),n.lineTo(64,7),n.lineWidth=2.6,n.strokeStyle=cn,n.stroke(),n.restore(),n.beginPath(),n.arc(0,0,r,-i,i),n.lineTo(Math.cos(i*.8)*s,Math.sin(i*.8)*s),n.arc(0,0,s,i*.8,-i*.8,!0),n.closePath(),n.lineWidth=4,n.strokeStyle=cn,n.stroke()}),di(n,t,()=>{n.beginPath(),n.arc(77,0,4.6,0,ct),n.fillStyle="#d5dfea",n.fill(),n.lineWidth=2.6,n.strokeStyle=cn,n.stroke()},ct/t/2)}var ay={vibrosword(n){let e=Ri.melee;di(n,2,()=>{let t=[[60,-62],[104,-70,118,-22],[127,12,104,58],[112,16,94,-14],[84,-34,60,-34]];Xn(n,e.c,14,()=>Ce(n,t,"#e9f2fb",6)),n.save(),Ce(n,t,null,0),n.clip(),Ce(n,[[60,-62],[100,-64,110,-20],[117,10,104,58],[104,14,92,-10],[82,-30,60,-34]],"#9fb0c4",0),n.restore(),Ce(n,t,null,6),n.beginPath(),n.moveTo(72,-58),n.quadraticCurveTo(108,-60,116,-20),n.quadraticCurveTo(122,8,108,44),n.lineWidth=4,n.strokeStyle=e.c,n.stroke()})},chainaxe(n){let e=Ri.melee;di(n,3,()=>{let t=[];for(let i=0;i<=9;i++){let s=-.46+.92*i/9;if(t.push([Math.cos(s)*118,Math.sin(s)*118]),i<9){let r=s+.055;t.push([Math.cos(r)*127,Math.sin(r)*127])}}Ce(n,[[72,-16],[92,-44],...t,[92,44],[72,16]],"#d5dee8",5.5),Ce(n,[[74,-12],[92,-34],[108,-36],[112,0],[108,36],[92,34],[74,12]],e.c,4.5),Ce(n,[[78,4],[110,6],[106,32],[93,30]],e.d,0),Ce(n,[[90,-28],[105,-30],[107,-22],[88,-20]],e.l,0)})},plasmascythe(n){let e={c:"#b44dff",d:"#5a1a99",l:"#e6c2ff"};di(n,2,()=>{let t=[[58,60],[122,40,118,-26],[112,-60,78,-92],[96,-50,92,-18],[88,22,58,38]];Xn(n,"#c86bff",24,()=>Ce(n,t,e.c,5.5)),n.save(),Ce(n,t,null,0),n.clip(),Ce(n,[[64,62],[132,40,126,-30],[118,-64,78,-92],[106,-52,104,-20],[100,26,60,50]],"#fbe9ff",0),n.restore(),Ce(n,t,null,5.5)})},hydrohammer(n){let e=Ri.melee;di(n,4,()=>{Ce(n,[[84,-11],[104,-11],[104,11],[84,11]],pi(n,0,-11,0,11,"#f3f8ff","#a9b7c6","#5f6c7c"),5),Ce(n,[[101,-29],[120,-29],[126,-22],[126,22],[120,29],[101,29]],pi(n,0,-29,0,29,e.l,e.c,e.d,.2,.68),5.5),Ce(n,[[107,-29],[112,-29],[112,29],[107,29]],"#fcee0a",3)})},gatling(n){let e=Ri.gun;di(n,6,()=>{for(let t of[-9,0,9])Ce(n,[[88,t-4.5],[122,t-4.5],[122,t+4.5],[88,t+4.5]],pi(n,0,t-4.5,0,t+4.5,"#eef5fb","#93a2b3","#525f6e"),3.5);Ce(n,[[108,-16],[114,-16],[114,16],[108,16]],e.c,4),n.fillStyle="#ffd23d";for(let t of[-9,0,9])n.beginPath(),n.arc(123,t,2.6,0,ct),n.fill()})},shotgun(n){let e={c:"#ff7a1a",d:"#9c3600",l:"#ffc78f"};di(n,6,()=>{Ce(n,[[88,-14],[112,-14],[112,14],[88,14]],pi(n,0,-14,0,14,e.l,e.c,e.d,.25,.7),5),Ce(n,[[110,-16],[123,-16],[123,16],[110,16]],pi(n,0,-16,0,16,"#fff3a8","#f0c02a","#9a6a08"),5)})},railgun(n){let e=Ri.gun;n.save(),Ce(n,[[-126,-20],[-104,-42],[-78,-36],[-78,36],[-104,42],[-126,20]],e.d,5.5),Ce(n,[[-118,-14],[-102,-30],[-92,-28],[-92,28],[-102,30],[-118,14]],e.c,4),Xn(n,"#6ff",22,()=>Ce(n,[[84,-7],[126,-7],[126,7],[84,7]],"#eaffff",0));for(let t of[-1,1]){n.save(),n.scale(1,t),Ce(n,[[76,8],[126,8],[126,20],[112,27],[76,34]],t<0?"#c4d0dd":"#7d8b9b",5.5);for(let i of[90,102,114])Ce(n,[[i,9],[i+5,9],[i+5,19],[i,19]],e.c,2.5);n.restore()}n.restore()},smartpistol(n){let e={c:"#2fe39a",d:"#0c7a55",l:"#b5ffdc"};di(n,2,()=>{Ce(n,[[84,30],[100,34],[110,16],[126,10],[124,-52],[104,-56],[98,-18],[84,-10]],pi(n,84,0,126,0,"#5d6b7b","#aebccb","#eef4fa",.35,.75),5.5),Ce(n,[[108,-52],[120,-50],[121,-4],[109,0]],e.c,4),Xn(n,e.c,14,()=>{n.fillStyle="#eafff6",n.beginPath(),n.arc(114,-58,5,0,ct),n.fill()})})},missilepod(n){let e=Ri.blast;di(n,4,()=>{for(let t of[-17,0,17])Ce(n,[[104,t-7],[114,t-7],[128,t-5,128,t],[128,t+5,114,t+7],[104,t+7]],"#ff2a55",4);Ce(n,[[84,-30],[110,-30],[110,30],[84,30]],pi(n,0,-30,0,30,e.l,e.c,e.d,.2,.7),5.5),n.fillStyle=cn;for(let t of[-20,0,20])Ce(n,[[90,t-5],[104,t-9],[104,t+1],[90,t+5]],cn,0)})},grenade(n){let e={c:"#8bd943",d:"#3e7413",l:"#dcff9f"};di(n,6,()=>{n.beginPath(),n.arc(106,0,20,0,ct),n.fillStyle=e.c,n.fill(),n.save(),n.clip(),n.beginPath(),n.arc(98,6,20,0,ct),n.fillStyle=e.d,n.globalAlpha=.55,n.fill(),n.globalAlpha=1,n.beginPath(),n.arc(112,-8,6,0,ct),n.fillStyle=e.l,n.fill(),n.restore(),n.lineWidth=5.5,n.strokeStyle=cn,n.beginPath(),n.arc(106,0,20,0,ct),n.stroke(),Ce(n,[[103,-20],[108,-20],[108,20],[103,20]],"#fcee0a",3)})},flamer(n){let e={c:"#ff5a1f",d:"#94220a",l:"#ffc06b"};di(n,3,()=>{let t=[[98,-18],[122,-10,126,26],[128,54,104,78],[112,44,96,30],[92,10,98,-18]];Xn(n,"#ff7a1a",20,()=>Ce(n,t,"#ff4a1a",5.5)),Ce(n,[[102,-8],[116,2,118,26],[118,42,108,58],[112,34,101,24],[99,10,102,-8]],"#ffd23d",0),Ce(n,[[80,-34],[104,-38],[116,-18],[110,2],[80,6]],pi(n,0,-38,0,6,"#dfe8f1","#8e9cad","#4d5967",.3,.7),5.5)})},emp(n){let e={c:"#3d7bff",d:"#152f93",l:"#b8d2ff"};jo(n,112,0,ct,9,"#1b2b66",5),Xn(n,"#6fb0ff",20,()=>{n.beginPath();for(let t=0;t<=48;t++){let i=t/48*ct,s=112+(t%2?7:-7);n.lineTo(Math.cos(i)*s,Math.sin(i)*s)}n.closePath(),n.lineWidth=4,n.strokeStyle="#dff0ff",n.lineJoin="miter",n.stroke()}),di(n,6,()=>{Ce(n,[[92,-13],[122,-15],[127,0],[122,15],[92,13]],pi(n,0,-15,0,15,e.l,e.c,e.d,.25,.7),5.5),Ce(n,[[104,-9],[115,-9],[115,9],[104,9]],"#eaf6ff",3)})}},oy={vibrosword:[Ri.melee,4],chainaxe:[Ri.melee,3],plasmascythe:[{c:"#b44dff",d:"#5a1a99",l:"#e6c2ff"},4],hydrohammer:[Ri.melee,4],gatling:[Ri.gun,6],shotgun:[{c:"#ff7a1a",d:"#9c3600",l:"#ffc78f"},6],railgun:[Ri.gun,5],smartpistol:[{c:"#2fe39a",d:"#0c7a55",l:"#b5ffdc"},4],missilepod:[Ri.blast,4],grenade:[{c:"#8bd943",d:"#3e7413",l:"#dcff9f"},6],flamer:[{c:"#ff5a1f",d:"#94220a",l:"#ffc06b"},3],emp:[{c:"#3d7bff",d:"#152f93",l:"#b8d2ff"},6]},ly={vibrosword:[-9,1.12],chainaxe:[-10,1.2],plasmascythe:[-6,1.1],hydrohammer:[-10,1.25],gatling:[-13,1.35],shotgun:[-12,1.15],railgun:[0,1.15],smartpistol:[-8,1.15],missilepod:[-10,1.25],grenade:[-7,1.25],flamer:[-6,1.12],emp:[-4,1.2]},tr=[0,1];function vf(n,e){tr=[0,1],ry(n,...oy[e]),tr=ly[e],ay[e](n),tr=[0,1]}var Ft=41,et=(n,e,t,i=0)=>{for(let s=0;s<e;s++)n.save(),n.rotate(s/e*ct+i),t(s),n.restore()};function Lt(n,e,t,i,s=5){n.beginPath(),n.arc(0,0,t,0,ct),n.arc(0,0,e,0,ct,!0),n.fillStyle=i,n.fill(),s&&(n.lineWidth=s,n.strokeStyle=cn,n.beginPath(),n.arc(0,0,t,0,ct),n.stroke(),n.beginPath(),n.arc(0,0,e,0,ct),n.stroke())}function Ct(n,e,t,i,s,r=4){n.beginPath(),n.arc(e,t,i,0,ct),s&&(n.fillStyle=s,n.fill()),r&&(n.lineWidth=r,n.strokeStyle=cn,n.stroke())}function at(n,e,t,i,s=0){n.lineJoin=n.lineCap="round";let r=()=>{n.beginPath(),e.forEach((a,o)=>a.length===2?n[o?"lineTo":"moveTo"](a[0],a[1]):a.length===4?n.quadraticCurveTo(...a):n.bezierCurveTo(...a))};s&&(r(),n.lineWidth=t+s*2,n.strokeStyle=cn,n.stroke()),r(),n.lineWidth=t,n.strokeStyle=i,n.stroke()}function Fa(n,e,t,i,s,r,a,o=5){let l=()=>{n.beginPath(),n.arc(0,0,t,-i,i),n.arc(0,0,e,i,-i,!0),n.closePath()};l(),n.fillStyle=s,n.fill(),n.save(),n.clip();let c=t-e;n.lineWidth=c*.5,n.strokeStyle=r,n.beginPath(),n.arc(0,0,e,-i,i),n.stroke(),n.fillStyle=r;for(let d=0;d<4;d++){let f=e+c*(.32+d*.1),u=.07*80/f;for(let p=-i-u;p<i+u;p+=u)n.beginPath(),n.arc(Math.cos(p+d%2*u/2)*f,Math.sin(p+d%2*u/2)*f,c*.055*(1-d*.2),0,ct),n.fill()}n.lineWidth=c*.2,n.strokeStyle=a,n.beginPath(),n.arc(0,0,t-1,-i,i),n.stroke(),n.restore(),o&&(l(),n.lineWidth=o,n.strokeStyle=cn,n.lineJoin="round",n.stroke())}function cy(n,e){e.forEach((t,i)=>t.length===2?n[i?"lineTo":"moveTo"](t[0],t[1]):n.quadraticCurveTo(...t)),n.closePath()}function Rn(n,e,t){n.save(),n.beginPath(),cy(n,e),n.clip(),t(),n.restore()}function Dr(n,e,t,i=5,s="#d5dfea"){Ct(n,e,t,i,s,3),at(n,[[e-i*.5,t],[e+i*.5,t]],1.8,cn)}function Yt(n,e,t,i=56){Lt(n,Ft,i,"#1b222d",5),n.beginPath(),n.arc(0,0,(Ft+i)/2+1,0,ct),n.lineWidth=5,n.strokeStyle=e,n.stroke(),n.beginPath(),n.arc(0,0,(Ft+i)/2+2,0,ct),n.lineWidth=1.6,n.strokeStyle=t,n.stroke()}var _f=(n,e,t,i,s,r,a=0,o='900 %px "Arial Black", Arial')=>{n.save(),n.translate(t,i),n.rotate(a),n.font=o.replace("%",s),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.lineWidth=s*.26,n.strokeStyle=cn,n.strokeText(e,0,0),n.fillStyle=r,n.fillText(e,0,0),n.restore()},hy={berserker(n){Lt(n,Ft,96,"#4a0d1a"),et(n,6,()=>{let e=[[52,-26],[84,-52],[96,-42],[124,-30],[112,-12],[124,8],[98,12],[88,30],[62,22]];Ce(n,e,"#ff3348",0),Rn(n,e,()=>{Ce(n,[[50,2],[92,-10],[130,0],[98,40],[50,34]],"#a30f2b",0),at(n,[[62,-28],[86,-46],[98,-38],[122,-29]],7,"#ff9aa6")}),Ce(n,e,null,5.5),at(n,[[70,-12],[84,-18],[92,-8],[106,-14]],3.5,cn)}),Yt(n,"#d5dee8","#fff"),et(n,6,()=>Ce(n,[[52,-7],[70,0],[52,7]],"#eef4fa",4),.52)},guardian(n){Lt(n,Ft,100,"#3c4756"),et(n,6,()=>{Fa(n,66,108,.24,"#fcee0a","#b28a00","#fffbb0")},ct/12),et(n,6,()=>{let e=[[58,-22],[92,-34],[118,-26],[126,0],[118,26],[92,34],[58,22]];Ce(n,e,"#8fa3b8",0),Rn(n,e,()=>{n.fillStyle="#56677b",n.fillRect(50,4,80,40),at(n,[[92,-31],[116,-23],[123,0]],7,"#e3edf6")}),Ce(n,e,null,5.5),Ce(n,[[80,-12],[104,-12],[110,0],[104,12],[80,12]],"#4da3ff",4)}),Yt(n,"#4da3ff","#dff0ff")},assassin(n){Lt(n,Ft,86,"#191327"),et(n,6,e=>{let t=[[46,10],[70,-44,126,-34],[104,-12,100,18],[92,46,58,42]];Ce(n,t,e%2?"#2b2440":"#b066ff",0),Rn(n,t,()=>{Ce(n,[[46,14],[78,-20,128,-34],[100,0,98,22],[90,50,50,46]],e%2?"#15101f":"#6a2bb8",0),at(n,[[56,-4],[76,-36,122,-35]],6,e%2?"#6b5a99":"#ead2ff")}),Ce(n,t,null,5.5)}),Yt(n,"#b066ff","#f1e2ff")},mage(n){Lt(n,Ft,104,"#0c3b46"),n.save(),n.globalAlpha=1;for(let e of[74,98]){let t=[0,1,2,3,4,5].map(i=>[Math.cos(i*ct/6)*e,Math.sin(i*ct/6)*e]);Xn(n,"#29e0d0",10,()=>at(n,[...t,t[0]],4,"#29e0d0"))}n.restore(),et(n,6,e=>{let t=[[84,-20],[114,-24],[124,-12],[124,12],[114,24],[84,20]];Ce(n,t,"#1fbcae",0),Rn(n,t,()=>{n.fillStyle="#0d7a75",n.fillRect(80,4,50,30),at(n,[[90,-20],[114,-21],[121,-12]],5,"#c4fff8")}),Ce(n,t,null,5.5);let i=[[[95,-9],[113,0],[95,9]],[[95,0],[113,0]],[[95,-9],[113,-9],[95,9],[113,9]],[[104,-10],[104,10]],[[95,-9],[113,9]],[[113,-9],[95,0],[113,9]]][e];at(n,i,4.5,"#eafffc",2.5)}),Yt(n,"#29e0d0","#eafffc",60)},hunter(n){Lt(n,Ft,88,"#16332c"),et(n,5,()=>{let e=[[48,26],[64,-30],[100,-50],[126,-14],[104,-18],[96,10],[112,22],[80,44]];Ce(n,e,"#2f7d5c",0),Rn(n,e,()=>{Ce(n,[[48,28],[70,-8],[98,-20],[96,12],[114,24],[80,46]],"#17483a",0),at(n,[[65,-29],[100,-47],[124,-15]],6,"#a4f5cf")}),Ce(n,e,null,5.5),Xn(n,"#00f0ff",10,()=>at(n,[[66,14],[76,-14],[98,-30]],5,"#7ff8ff"))}),Yt(n,"#ffa53d","#ffe2b8")},mechcat(n){for(let e of[-1,1])n.save(),n.scale(e,1),Ce(n,[[34,-84],[92,-126],[104,-46]],"#ff9f1a",6),Ce(n,[[60,-86],[85,-106],[90,-66]],"#ffd6ea",4),n.restore();Lt(n,Ft,106,"#ff9f1a",6),n.save(),n.beginPath(),n.arc(0,0,103,0,ct),n.arc(0,0,Ft,0,ct,!0),n.clip(),Ce(n,[[-130,10],[0,46],[130,10],[130,130],[-130,130]],"#fff6ea",5),n.fillStyle="rgba(190,90,0,.55)";for(let e=64;e<110;e+=9)for(let t=-110;t<110;t+=9)n.beginPath(),n.arc(t+e%2*4,e,(e-58)/16,0,ct),n.fill();for(let e of[-24,0,24])Ce(n,[[e-8,-112],[e+8,-112],[e,-66]],"#7a3d00",4);n.restore();for(let e of[-1,1])for(let t of[-6,12,30])at(n,[[e*62,8+t*.6],[e*98,t]],4.5,cn);for(let e of[-1,1]){Ct(n,e*74,78,27,"#ffb84d",5.5),Ct(n,e*74,85,10,"#ff6fae",3);for(let t of[-1,0,1])Ct(n,e*74+t*12,67+Math.abs(t)*4,5,"#ff6fae",2.5)}Yt(n,"#00f0ff","#dffcff",54)},rat(n){et(n,12,()=>Ce(n,[[92,-13],[120,-9],[120,9],[92,13]],"#b8492f",5)),Lt(n,Ft,104,"#d95a3a"),Lt(n,60,82,"#5a2417",4),et(n,6,()=>{let e=[];for(let t=0;t<6;t++)e.push([93+Math.cos(t*ct/6)*13,Math.sin(t*ct/6)*13]);Ce(n,e,"#d5dee8",4),Ct(n,93,0,5.5,"#5c697a",3)}),et(n,9,()=>Ce(n,[[58,-8],[78,4],[58,10]],"#ffb39c",3.5)),Yt(n,"#ff6b6b","#ffe0dc")},rex(n){Lt(n,Ft,92,"#3b1018"),et(n,4,()=>{let e=[[58,-34],[92,-40],[118,-34],[126,-14],[126,16],[116,34],[90,40],[58,34]];Ce(n,e,"#e8364a",0),Rn(n,e,()=>{n.fillStyle="#961529",n.fillRect(50,14,90,40),n.fillStyle="#ff93a0",n.fillRect(50,-44,90,10)}),Ce(n,e,null,6);for(let t of[-17,0,17])at(n,[[100,t],[125,t]],4.5,cn);for(let t of[-26,-9,8,25])Ct(n,109,t,5.5,"#e8f0f8",3);Ce(n,[[62,-20],[80,-24],[80,24],[62,20]],"#6d7c8d",4)}),et(n,4,()=>Dr(n,78,0,9),ct/8),Yt(n,"#ffd23d","#fff7c9")},octo(n){et(n,8,e=>{let t=e%2?"#8a5cff":"#29c4ff",i=e%2?"#4a27b0":"#0f6aa8";at(n,[[60,0],[88,-30,112,-18],[128,0,112,12],[98,20,97,4]],17,i,5),at(n,[[60,-3],[88,-33,111,-20],[124,-4,111,8]],9,t);for(let[r,a]of[[80,-14],[93,-19],[106,-14]])Ct(n,r,a+5,3.2,"#ffd0ee",0)}),Lt(n,Ft,78,"#6b46e0"),et(n,8,()=>Ct(n,66,0,6,"#29e0ff",3.5),ct/16),Yt(n,"#ff7ad9","#ffe3f7",54)},rider(n){et(n,2,()=>{for(let e of[-1,1]){let t=[[30,e*82],[66,e*92,92,e*64],[108,e*46,122,e*40]];at(n,t,14,"#93a2b3",5),at(n,t,5,"#f3f8ff"),Ct(n,121,e*40,8,"#ff7a1a",4.5)}}),et(n,2,()=>{n.save(),n.translate(0,-82),Lt(n,16,40,"#171b23",5),n.save(),et(n,14,()=>at(n,[[34,0],[40,0]],4,"#5c697a")),et(n,8,()=>at(n,[[8,0],[25,0]],3.5,"#d5dfea")),n.restore(),n.beginPath(),n.arc(0,0,25,0,ct),n.lineWidth=5,n.strokeStyle="#ffb000",n.stroke(),Ct(n,0,0,9,"#d5dfea",4),n.restore()});for(let e of[0,ct/2]){n.save(),n.rotate(e),Fa(n,60,92,.62,"#ff7a1a","#9c3600","#ffd9b5");for(let t of[-26,0,26])Ce(n,[[72,t-6],[98,t-6],[98,t+6],[72,t+6]],"#93a2b3",4);n.restore()}Lt(n,Ft,70,"#ffb000"),et(n,6,()=>Ce(n,[[58,-5],[70,-9],[70,9],[58,5]],cn,0)),Yt(n,"#d5dfea","#fff",57)},tesla(n){Lt(n,Ft,108,"#24324a"),Lt(n,90,108,"#5b7492",4),Xn(n,"#7fdfff",16,()=>et(n,9,()=>at(n,[[72,-14],[84,-4],[76,2],[88,14]],4.5,"#dff8ff"))),et(n,3,()=>{for(let[e,t]of[[64,20],[77,26],[90,30],[103,26]])Ce(n,[[e-5,-t],[e+6,-t],[e+6,t],[e-5,t]],pi(n,0,-t,0,t,"#ffe0b8","#e8893a","#8a4312",.28,.7),4.5);Xn(n,"#7fdfff",18,()=>Ct(n,118,0,9,"#eafaff",4))}),Yt(n,"#7fdfff","#fff",58)},cactus(n){et(n,6,()=>{let e=[[54,-20],[84,-42,112,-26],[130,0,112,26],[84,42,54,20]];Ce(n,e,"#3fd67f",0),Rn(n,e,()=>{n.fillStyle="#1c8a4d",n.fillRect(50,10,90,40);for(let t of[-14,0,14])at(n,[[56,t*.7],[86,t*1.6,120,t*.6]],3.5,"#0f5c33");at(n,[[62,-25],[86,-36,110,-24]],5,"#c8ffdf")}),Ce(n,e,null,5.5);for(let[t,i,s]of[[118,-18,-.7],[125,0,0],[118,18,.7],[92,-34,-1.3],[92,34,1.3]])at(n,[[t,i],[t+Math.cos(s)*9,i+Math.sin(s)*9]],3,"#fffbe0",2.2)}),et(n,6,e=>{if(e%2)return Ct(n,88,0,6,"#1c8a4d",4);for(let t=0;t<5;t++)Ct(n,88+Math.cos(t*ct/5)*9,Math.sin(t*ct/5)*9,7,"#ff6fae",3);Ct(n,88,0,5.5,"#fcee0a",3)},ct/12),Yt(n,"#59f2a1","#e4fff0",54)},erin(n){Lt(n,Ft,96,"#37424f"),et(n,3,()=>{let e=[[52,-42],[92,-58],[118,-42],[127,0],[118,42],[92,58],[52,42]];Ce(n,e,"#fcee0a",0),Rn(n,e,()=>{n.fillStyle="#c39a00",n.fillRect(40,18,100,50),Ce(n,[[86,-70],[104,-70],[104,70],[86,70]],"#3c4756",4),n.save(),n.translate(95,0),Ce(n,[[-9,-12],[9,-12],[9,12],[-9,12]],"#00f0ff",4),n.restore(),at(n,[[93,-55],[116,-40],[124,0]],6,"#fffcc4")}),Ce(n,e,null,6);for(let t of[-34,34])Dr(n,72,t,5.5);at(n,[[104,26],[112,34],[106,40],[114,48]],3.5,cn)}),Yt(n,"#8fa3b8","#f0f6fb")},jack(n){Lt(n,Ft,116,"#c96a14",6),et(n,6,()=>{Fa(n,60,114,.17,"#ffa53d","#a8520a","#ffe3bd",4.5),Ct(n,88,0,.1,null,0)},ct/12),et(n,6,()=>{Ct(n,88,0,21,"#2a1a10",5.5),Ct(n,88,0,14,pi(n,78,-12,98,12,"#fff2b0","#e8b52a","#8d620a"),4),Ct(n,88,0,5,"#b03018",3)});for(let e=0;e<4;e++)n.save(),n.rotate(e*ct/4+ct/24*2),Ce(n,[[108,-6],[127,0],[108,6]],"#ff2a55",4),n.restore();Yt(n,"#ff2a55","#ffd0da",57)},dj(n){Lt(n,Ft,120,"#15121c",6);for(let t=72;t<116;t+=6)n.beginPath(),n.arc(0,0,t,0,ct),n.lineWidth=1.4,n.strokeStyle="#3a3247",n.stroke();n.save(),n.globalAlpha=.28;for(let t of[.5,.5+ct/2])n.beginPath(),n.moveTo(0,0),n.arc(0,0,118,t,t+.5),n.closePath(),n.fillStyle="#fff",n.fill();n.restore();let e=[22,34,16,44,28,38,18,30,46,20,36,26];et(n,24,t=>{let i=e[t%12];Ce(n,[[66,-5],[66+i,-7],[66+i,7],[66,5]],t%2?"#ff7ad9":"#7fdfff",3.5)}),Lt(n,Ft,64,"#ff4fc4",5),n.beginPath(),n.arc(0,0,58,0,ct),n.lineWidth=4,n.strokeStyle="#ffd0f0",n.stroke(),et(n,4,()=>Ct(n,112,0,6.5,"#fcee0a",4))},spam(n){Lt(n,Ft,104,"#e8a800"),et(n,6,e=>{n.save(),n.translate(90,0),n.rotate(.35);let t=34,i=25;Ce(n,[[-i,-t],[i,-t],[i,t],[-i,t]],"#ffffff",5.5),Ce(n,[[i,-t],[i,t],[-4,0]],"#ffe24a",4.5),at(n,[[-i,-t],[-6,-5]],3.5,cn),at(n,[[-i,t],[-6,5]],3.5,cn),e%2?(Ct(n,2,0,11,"#ff2a55",4.5),_f(n,"!",2,0,15,"#fff",Math.PI/2)):Ct(n,2,0,8,"#00c8f0",4),n.restore()}),Yt(n,"#fcee0a","#fffce0")},nova(n){Lt(n,Ft,118,"#0b2a55",6),Lt(n,104,118,"#1586c4",4),et(n,8,e=>{Xn(n,"#00f0ff",6,()=>{at(n,[[58,0],[76,0],[84,e%2?9:-9],[100,e%2?9:-9]],4.5,"#4ff5ff"),at(n,[[62,14],[80,18]],3.5,"#1fb8dc")}),Ct(n,98,e%2?9:-9,6,"#eaffff",3.5),Ct(n,82,19,4.5,"#ff7ad9",3)}),et(n,4,()=>{Ce(n,[[80,-17],[104,-17],[104,17],[80,17]],"#123d78",5),at(n,[[86,-9],[98,9]],4.5,"#ff7ad9"),at(n,[[98,-9],[86,9]],4.5,"#ff7ad9");for(let e of[-10,0,10])at(n,[[106,e],[113,e]],4,"#d5dfea")},ct/16),Yt(n,"#00f0ff","#eaffff",57)},raven(n){for(let[e,t,i,s,r]of[[12,1,"#4b2a80","#22113f","#c48bff"],[12,.82,"#2a2338","#120e1b","#8d79b8"],[9,.62,"#7a3fd0","#3c1a75","#e2c6ff"]])et(n,e,()=>{n.scale(t,t);let a=[[50,14],[84,-30,128,-26],[116,-14,118,-4],[104,-4,104,8],[84,14,60,34]];Ce(n,a,i,0),Rn(n,a,()=>{Ce(n,[[50,18],[90,-8,130,-26],[120,0,104,12],[84,24,58,40]],s,0),at(n,[[58,0],[86,-24,124,-25]],4.5,r)}),Ce(n,a,null,5)},t*3);Yt(n,"#b066ff","#f1e2ff",54)},twins(n){for(let e of[0,1]){n.save(),n.beginPath(),n.rect(e?0:-140,-140,140,280),n.clip(),Lt(n,Ft,118,e?"#f2f7fb":"#1fb3aa",6),Lt(n,98,118,e?"#aebccb":"#0c6f70",4),n.fillStyle=e?"#a9b7c6":"#0c7c7a";for(let t=10;t<100;t+=9)for(let i=-96;i<96;i+=9)Math.hypot(i,t)<96&&(n.beginPath(),n.arc(i+t%2*4,t,t/28,0,ct),n.fill());n.restore()}for(let[e,t]of[[-1,"#eafffc"],[1,"#1fb3aa"]])for(let i of[-58,58])at(n,[[e*26,i],[e*52,i],[e*62,i*.75],[e*94,i*.75]],4.5,t,2);at(n,[[0,-118],[0,-Ft]],7,"#fcee0a",4),at(n,[[0,Ft],[0,118]],7,"#fcee0a",4),_f(n,"0",-77,0,46,"#eafffc"),_f(n,"1",77,0,46,"#29e0d0"),Yt(n,"#fcee0a","#fff",53)},chrono(n){et(n,16,()=>Ce(n,[[104,-9],[124,-7],[124,7],[104,9]],"#d99a2b",4.5)),Lt(n,Ft,112,"#f0b83c",5.5),Lt(n,56,98,"#dff6ff",5),et(n,12,e=>at(n,[[e%3?88:80,0],[95,0]],e%3?4:7,cn)),n.save(),n.rotate(-.95),Ce(n,[[50,-6],[84,-4],[92,0],[84,4],[50,6]],"#2d6fb8",3.5),n.restore(),n.save(),n.rotate(-2.45),Ce(n,[[50,-8],[72,-7],[80,0],[72,7],[50,8]],"#ff2a55",3.5),n.restore(),et(n,8,()=>Dr(n,105,0,4.5,"#fff3c4"),ct/16),Yt(n,"#f0b83c","#fff3c4",57)},david(n){Lt(n,Ft,116,"#e3e9ef",6),Lt(n,98,116,"#b7c3cf",4),et(n,8,()=>{Ce(n,[[62,-13],[96,-13],[96,13],[62,13]],pi(n,0,-13,0,13,"#ffffff","#d5dee6","#97a5b3",.3,.7),4.5);for(let e of[-5,4])at(n,[[68,e],[90,e]],2.4,"#7d8b99")}),et(n,16,e=>{n.save(),n.translate(108,0),n.rotate(e%2?1:.7),Ce(n,[[-12,0],[0,-9,13,0],[0,9,-12,0]],"#f6c343",3.5),n.restore()}),at(n,[[70,70],[60,54],[72,44],[64,30]],3.5,"#5c697a"),at(n,[[-88,-58],[-72,-52],[-70,-36]],3.5,"#5c697a"),Yt(n,"#f6c343","#fff6d6",57)},sheep(n){et(n,11,()=>Ct(n,100,0,27,"#c9a7ff",6)),Ct(n,0,0,104,"#c9a7ff",0),et(n,11,()=>{n.beginPath(),n.arc(98,0,19,-1.2,1.2),n.lineWidth=7,n.strokeStyle="#f3e9ff",n.stroke()}),et(n,9,()=>Ct(n,78,0,19,"#dcc6ff",4.5),.2),et(n,9,()=>{n.beginPath(),n.arc(77,2,10,.2,5),n.lineWidth=4,n.strokeStyle="#8a63d8",n.stroke()},.2),et(n,3,()=>Xn(n,"#fcee0a",8,()=>Ce(n,[[92,-4],[104,-20],[103,-7],[115,-8],[100,14],[102,1]],"#fcee0a",4))),Lt(n,Ft,64,"#e9dcff",5),Yt(n,"#7fdfff","#fff",54)},maiden(n){et(n,12,e=>Ce(n,[[92,-9],[e%2?114:127,0],[92,9]],e%2?"#d8b46a":"#c4d0dd",4.5)),Lt(n,Ft,100,"#2c2533",5.5),Lt(n,90,100,"#d8b46a",4),et(n,12,e=>{Ce(n,[[56,-7],[78,-13,88,0],[78,13,56,7]],e%2?"#c22b52":"#5a3fa8",4),at(n,[[62,-4],[76,-7]],3,e%2?"#ff9ab0":"#c0a8ff")}),et(n,12,()=>Ct(n,84,0,4.5,"#d8b46a",3),ct/24),Yt(n,"#d8b46a","#fff1cf",55)},theseus(n){let e=[["#ff9a4d","#a8501a","#ffd9b5"],["#a9b7c6","#5c697a","#f0f6fb"],["#4fb8ad","#1f6e68","#c4fff8"],["#d9c08a","#8a7038","#fff3cf"],["#c25b5b","#6e2424","#ffc4c4"],["#8fa3b8","#4a5a6c","#e3edf6"],["#ffb36b","#a8601a","#ffe6cc"]],t=[118,108,124,110,120,106,116];Lt(n,Ft,96,"#20262f"),et(n,7,i=>{Fa(n,55,t[i],.41,...e[i],5.5),Dr(n,t[i]-14,16,4.6),Dr(n,t[i]-14,-16,4.6)}),et(n,7,()=>{for(let i of[70,82,94])at(n,[[i,-8],[i,8]],4,"#f0f6fb",2.5)},ct/14),Yt(n,"#ffb36b","#fff",57)},proteus(n){let e=[[44,24],[58,-40,104,-44],[130,-40,124,-20],[118,-4,104,-14],[90,-20,88,4],[88,34,60,46]];et(n,7,()=>{Ce(n,e,"#ff7ad9",6),Rn(n,e,()=>{Ce(n,[[44,30],[70,-10,108,-20],[130,-10,100,10],[90,40,56,54]],"#c22f9b",0),at(n,[[62,-18],[78,-36,104,-37]],7,"#ffe3f7")})}),et(n,7,t=>Ct(n,114+t%3*3,20,5+t%2*3,t%2?"#7fdfff":"#ff7ad9",4)),Yt(n,"#7fdfff","#fff",56)},host(n){n.scale(.94,.94),Lt(n,Ft,88,"#2b1145"),et(n,8,e=>{let t=e%2?1:-1,i=[[52,10*t],[74,-34*t,98,-8*t],[112,10*t,124,-12*t]];at(n,i,15,"#6a2bb8",5),at(n,i.map(s=>s.map((r,a)=>a%2?r-3:r)),6,"#cf9bff")}),et(n,4,()=>{Ce(n,[[70,0],[90,-24,112,0],[90,24,70,0]],"#fdf2ff",5.5),Ct(n,91,0,10,"#ff2a8a",4),Ce(n,[[91,-8],[94,0],[91,8],[88,0]],cn,0),Ct(n,95,-4,2.4,"#fff",0)},ct/16),Yt(n,"#ff2a8a","#ffd0e6",56)},gomaru(n){n.scale(.96,.96),Lt(n,Ft,90,"#3a0a14"),et(n,5,()=>{let e=[[54,-36],[84,-46,108,-34],[116,0],[108,34],[84,46,54,36]];Ce(n,e,"#e8263f",0),Rn(n,e,()=>{Ce(n,[[50,4],[86,14,124,6],[124,60],[50,60]],"#8d1024",0);for(let t of[76,92])n.beginPath(),n.arc(0,0,t,-.5,.5),n.lineWidth=3,n.strokeStyle="#3a0a14",n.stroke();at(n,[[60,-32],[84,-40,104,-30]],5,"#ff97a6")}),Ce(n,e,null,5.5),Dr(n,66,0,5,"#ffd75a")}),et(n,5,()=>{let e=[[70,15],[98,20,108,-4],[112,-20,128,-32],[130,4,108,26],[92,40,72,32]];Ce(n,e,"#efe6d2",5.5),Rn(n,e,()=>{Ce(n,[[70,26],[100,28,116,0],[130,-10],[120,40],[80,50]],"#a79370",0)}),at(n,[[80,15],[79,32]],3.5,"#6b5636"),at(n,[[90,13],[92,30]],3,"#6b5636")},ct/10),Yt(n,"#ffd75a","#fff3b8")},tsubame(n){Lt(n,Ft,84,"#20242f"),et(n,8,e=>{n.save(),n.rotate(.12);let t=[[78,-13],[88,-17],[128,0],[88,17],[78,13]];e%2?(Xn(n,"#ff2a55",6,()=>Ce(n,t,"#ff3b5c",0)),Rn(n,t,()=>{n.fillStyle="#a80f2e",n.fillRect(70,0,70,30),at(n,[[84,-3],[122,-1]],4,"#ffc2cc")}),Ce(n,t,null,5)):(Ce(n,t,"#aab6c6",0),Rn(n,t,()=>{n.fillStyle="#5d697a",n.fillRect(70,0,70,30),at(n,[[84,-3],[122,-1]],4,"#f3f8ff")}),Ce(n,t,null,5)),at(n,[[62,0],[80,0]],8,e%2?"#2b303d":"#7a1528",4),n.restore()}),et(n,4,()=>{Fa(n,56,78,.3,"#8593a6","#47525f","#e4edf6",4.5),Dr(n,67,0,5.5,"#ff5c7e")},ct/16),Yt(n,"#ff2a55","#ffb3c4",57)},himaru(n){Lt(n,Ft,98,"#5a3417"),et(n,6,()=>{Ce(n,[[56,-15],[104,-15],[104,15],[56,15]],pi(n,0,-15,0,15,"#f0f5fa","#96a4b4","#4b5664",.3,.68),5),Ce(n,[[102,-20],[124,-20],[124,20],[102,20]],pi(n,0,-20,0,20,"#ffe59a","#dca032","#865a10",.3,.68),5),Ce(n,[[68,-18],[78,-18],[78,18],[68,18]],"#dca032",4),Xn(n,"#ff6a1f",8,()=>Ct(n,122,0,7,"#ffd45a",3))}),et(n,6,()=>{let e=[[60,-14],[86,-20,98,0],[86,20,60,14]];Ce(n,e,"#b5743a",0),Rn(n,e,()=>{n.fillStyle="#6e3f18",n.fillRect(50,4,60,30),at(n,[[64,-9],[84,-12]],4,"#f0c08a")}),Ce(n,e,null,5),Ct(n,80,0,5,"#ff3b4f",3)},ct/12),Yt(n,"#dca032","#fff0b8")},chihaya(n){et(n,8,()=>{at(n,[[62,0],[106,0]],6,"#d9b27a",4),Ce(n,[[102,-11],[128,0],[102,11],[108,0]],"#eef4fa",4.5),Ce(n,[[64,-4],[70,-15],[90,-15],[84,-4]],"#ff3b4f",4),Ce(n,[[64,4],[70,15],[90,15],[84,4]],"#ffffff",4)}),Lt(n,Ft,74,"#7a5b10"),et(n,18,e=>{let t=[[56,-11],[68,-16,80,-5],[84,7],[72,13,58,7]];Ce(n,t,e%2?"#fcee0a":"#f3cf3a",0),Rn(n,t,()=>Ce(n,[[54,4],[70,8,86,0],[86,22],[54,22]],"#b08a08",0)),Ce(n,t,null,3.6)}),et(n,4,()=>{Ce(n,[[78,-9],[95,-9],[91,0],[108,0],[102,12],[80,12],[85,3],[74,3]],"#ffffff",4)},ct/16),Yt(n,"#ff3b4f","#ffd0d6",55)},arashi(n){Lt(n,Ft,82,"#2a2118"),et(n,9,e=>{let t=[[56,16],[70,-22,108,-32],[126,-30,128,-18],[120,14,92,26],[72,32,56,16]],i=e%3===0;Ce(n,t,i?"#2e3850":"#f4efe0",0),Rn(n,t,()=>{Ce(n,[[54,22],[90,6,130,-20],[124,40],[60,44]],i?"#121828":"#b7aa8c",0),at(n,[[62,12],[92,-4,122,-23]],3.4,i?"#8aa0d0":"#6e6248"),at(n,[[84,0],[82,-16]],2.6,cn),at(n,[[100,-9],[99,-24]],2.6,cn)}),Ce(n,t,null,5)}),et(n,3,()=>{Fa(n,56,80,.36,"#e8263f","#8d1024","#ff97a6",5),Ce(n,[[76,-8],[101,-3],[102,4],[76,9]],"#ff4d5e",4.5)},.2),Yt(n,"#fcee0a","#fffbb0",57)},arin(n){n.scale(.94,.94),Lt(n,Ft,86,"#6b2a08"),et(n,9,e=>{let t=[[52,20],[60,-18,90,-22],[104,-26,128,-42],[122,-14,118,2],[110,28,80,34],[62,36,52,20]];Ce(n,t,e%2?"#ff7a1a":"#fff3e2",0),Rn(n,t,()=>{Ce(n,[[58,26],[70,0,98,-8],[112,-14,122,-24],[116,40],[70,44]],e%2?"#ffd23f":"#ffb27a",0),Ce(n,[[66,24],[82,8,102,0],[104,22,80,30]],e%2?"#fff7c8":"#ff8a3d",0)}),Ce(n,t,null,5)}),et(n,3,()=>{Ct(n,68,0,11,"#f0b83c",4.5),at(n,[[62,2],[75,2]],3,cn),Ct(n,66,-4,2.6,"#fff6cf",0)},.4),Yt(n,"#e8263f","#ff97a6")},bokusen(n){Lt(n,Ft,88,"#0a1d33"),et(n,3,()=>{for(let e=0;e<7;e++){n.save(),n.rotate((e-3)*.225);let t=[[60,-7],[e%2?118:126,-14],[e%2?122:126,13],[60,7]];Ce(n,t,e%2?"#0fb4d6":"#7ff3ff",0),Rn(n,t,()=>{n.fillStyle=e%2?"#0a6d92":"#23c4e6",n.fillRect(50,2,90,20)}),Ce(n,t,null,4.5),at(n,[[60,0],[116,0]],2.6,"#06263d"),n.restore()}n.beginPath(),n.arc(0,0,104,-.76,.76),n.lineWidth=6,n.strokeStyle="#eaffff",n.stroke()}),et(n,3,()=>{Ce(n,[[72,-20],[96,-20],[96,-9],[106,-9],[106,9],[96,9],[96,20],[72,20]],"#16324f",5),Xn(n,"#00f0ff",6,()=>{at(n,[[80,-11],[80,11]],3.6,"#4ff5ff"),at(n,[[90,-11],[90,11]],3.6,"#4ff5ff")})},ct/6),Yt(n,"#00f0ff","#d8ffff",60)},miyabi(n){let e=(t,i,s,r)=>{n.save(),n.scale(t,t);let a=[[46,0],[58,-44,98,-42],[122,-36,126,-14],[112,0],[126,14],[122,36,98,42],[58,44,46,0]];Ce(n,a,i,0),Rn(n,a,()=>{Ce(n,[[44,6],[84,22,130,8],[130,60],[50,60]],s,0),at(n,[[64,-22],[78,-34,100,-33]],6,r),at(n,[[62,0],[104,0]],3.4,s)}),Ce(n,a,null,5.5/t),n.restore()};et(n,5,()=>e(1,"#ff7ad9","#c22f9b","#ffe3f7")),et(n,5,()=>e(.78,"#29e0ff","#0f7fb0","#dcfbff"),ct/10),et(n,10,t=>{at(n,[[58,0],[76,0]],3,"#fff3b8",2),Ct(n,78,0,5,t%2?"#fcee0a":"#ffffff",3)}),Yt(n,"#ff7ad9","#ffe3f7",57)},teitei(n){et(n,12,e=>{let t=[[70,-26],[100,-30,122,-16],[128,0,122,16],[100,30,70,26]];Ce(n,t,e%2?"#8ff6ff":"#35d3ee",0),Rn(n,t,()=>{n.fillStyle=e%2?"#2fb6d4":"#0e86a8",n.fillRect(60,6,80,40)}),Ce(n,t,null,4.6)}),Lt(n,Ft,100,"#1a2a3c",5);for(let e of[68,82,94])Xn(n,"#00f0ff",5,()=>{n.beginPath(),n.arc(0,0,e,0,ct),n.lineWidth=6,n.strokeStyle=e===82?"#eaffff":"#4ff5ff",n.stroke()});et(n,4,e=>{Ce(n,[[60,-10],[104,-10],[104,10],[60,10]],"#2a3546",5),Ct(n,90,0,6,"#ff7ad9",3)}),et(n,2,()=>{Ce(n,[[96,-9],[116,-14,126,2],[130,20,114,24],[104,22,106,14],[116,10,110,4],[104,4,96,9]],"#ff7a9c",5),at(n,[[102,-3],[114,-4,119,6]],3,"#ffd0dc")},ct/8),Yt(n,"#4ff5ff","#ffffff",57)},muga(n){Lt(n,Ft,92,"#140a26"),et(n,9,e=>Ct(n,72+e*7%16,0,2.6,e%2?"#ffffff":"#c9a7ff",0)),et(n,4,()=>{let e=[[56,-30],[86,-38],[108,-22],[112,0],[108,22],[86,38],[56,30]];Ce(n,e,"#2c2640",0),Rn(n,e,()=>{n.fillStyle="#15101f",n.fillRect(50,6,80,40);for(let t of[72,86,100])n.beginPath(),n.arc(0,0,t,-.6,.6),n.lineWidth=3.4,n.strokeStyle=t===86?"#b066ff":"#d8a83c",n.stroke()}),Ce(n,e,null,5.5),Ct(n,79,0,6.5,"#ffd75a",3.5)}),et(n,4,()=>{for(let e of[-1,1]){n.save(),n.scale(1,e);let t=[[62,0],[74,14,96,14],[116,14,128,34],[104,36,88,30],[66,26,58,6]];Ce(n,t,"#f0b83c",5.5),Rn(n,t,()=>{Ce(n,[[60,10],[84,28,128,30],[120,50],[60,40]],"#9a6a10",0),at(n,[[70,8],[84,17,104,17]],3.6,"#fff0b0")}),n.restore()}Xn(n,"#b066ff",8,()=>Ct(n,70,0,9,"#d9b3ff",4.5))},ct/8),Yt(n,"#b066ff","#ead6ff")},undead(n){Lt(n,Ft,92,"#16382c"),Xn(n,"#59f2a1",12,()=>et(n,5,()=>Ct(n,76,0,6,"#8dffc4",0),ct/10)),et(n,10,()=>{at(n,[[54,-8],[84,-22,98,4]],9,"#8d9688",4.5),at(n,[[56,-10],[84,-24,97,0]],4,"#f4f3df")}),et(n,5,()=>{let e=[[94,-20],[116,-24,124,-4],[126,16,110,20],[104,20,104,13],[92,13],[84,0,94,-20]];n.save(),n.translate(105,0),n.rotate(Math.PI/2),Ct(n,0,-5,20,"#ecebd6",5.5),Ce(n,[[-11,8],[11,8],[9,22],[-9,22]],"#ecebd6",5),n.fillStyle="#ecebd6",n.fillRect(-9,4,18,8),Ct(n,-8,-4,5.6,"#0f2a20",0),Ct(n,8,-4,5.6,"#0f2a20",0),Ct(n,-8,-4,2.4,"#8dffc4",0),Ct(n,8,-4,2.4,"#8dffc4",0),at(n,[[-3,14],[-3,21]],2.6,cn),at(n,[[4,14],[4,21]],2.6,cn),n.restore()}),Yt(n,"#59f2a1","#e4fff0",55)}};function yf(n,e){hy[e](n),n.save(),n.globalCompositeOperation="destination-out",n.beginPath(),n.arc(0,0,Ft-2.5,0,ct),n.fill(),n.restore()}var nr=Math.PI*2,Ci=272,fs=80,Sf=n=>n&&n.stops?Sf(n.stops[n.stops.length>>1]):typeof n=="string"&&n[0]==="#"?n:null;function uy(){let n=[],e=[],t={M:[1,0,0,1,0,0],fillStyle:"#000",strokeStyle:"#000",lineWidth:1,shadowBlur:0,globalAlpha:1,clip:!1,erase:!1},i=[],s=(f,u)=>{let p=t.M;return[p[0]*f+p[2]*u+p[4],p[1]*f+p[3]*u+p[5]]},r=()=>Math.sqrt(Math.abs(t.M[0]*t.M[3]-t.M[1]*t.M[2])),a=()=>i[i.length-1],o=(f,u,p,g,_,x)=>{let[h,y,T,v,b,E]=t.M;t.M=[h*f+T*u,y*f+v*u,h*p+T*g,y*p+v*g,h*_+T*x+b,y*_+v*x+E]},l=(f,u)=>{for(let p=1;p<=f;p++)a().p.push(s(...u(p/f)))},c=()=>{let f={stops:[],addColorStop(u,p){f.stops.push(p)}};return f},d={save(){e.push({...t})},restore(){t=e.pop()||t},translate(f,u){o(1,0,0,1,f,u)},scale(f,u){o(f,0,0,u,0,0)},rotate(f){o(Math.cos(f),Math.sin(f),-Math.sin(f),Math.cos(f),0,0)},beginPath(){i=[]},closePath(){a()&&(a().closed=!0)},moveTo(f,u){i.push({p:[s(f,u)],l:[f,u]})},lineTo(f,u){if(!a())return d.moveTo(f,u);a().p.push(s(f,u)),a().l=[f,u]},quadraticCurveTo(f,u,p,g){let[_,x]=a().l;l(6,h=>{let y=1-h;return[y*y*_+2*y*h*f+h*h*p,y*y*x+2*y*h*u+h*h*g]}),a().l=[p,g]},bezierCurveTo(f,u,p,g,_,x){let[h,y]=a().l;l(8,T=>{let v=1-T;return[v*v*v*h+3*v*v*T*f+3*v*T*T*p+T*T*T*_,v*v*v*y+3*v*v*T*u+3*v*T*T*g+T*T*T*x]}),a().l=[_,x]},arc(f,u,p,g,_,x){let h=_-g;x&&h>0&&(h-=nr),!x&&h<0&&(h+=nr);let y=Math.abs(h)>nr-.01,T=Math.max(4,Math.min(64,Math.ceil(Math.abs(h)*Math.sqrt(p*r())*1.15)));if(y){i.push({p:Array.from({length:T},(v,b)=>s(f+Math.cos(b/T*nr)*p,u+Math.sin(b/T*nr)*p)),closed:!0,r:p*r(),c:s(f,u),l:[f+p,u]});return}(!a()||a().r)&&i.push({p:[]});for(let v=0;v<=T;v++){let b=g+h*v/T;a().p.push(s(f+Math.cos(b)*p,u+Math.sin(b)*p))}a().l=[f+Math.cos(_)*p,u+Math.sin(_)*p]},rect(f,u,p,g){d.moveTo(f,u),d.lineTo(f+p,u),d.lineTo(f+p,u+g),d.lineTo(f,u+g),d.closePath()},clip(){t.clip=!0},createLinearGradient:c,createRadialGradient:c,fillRect(){},strokeRect(){},fillText(){},strokeText(){},setLineDash(){},drawImage(){},measureText:()=>({width:10}),fill(){let f=Sf(t.fillStyle),u=i.length&&i[0].r>78;if(!f||t.erase||t.globalAlpha<.6||t.clip&&!u||f==="#05060a"||!i.length||i[0].p.length<3)return;let p=i[0],g=i.slice(1).filter(_=>_.r&&p.r&&_.r<p.r);p.r&&p.r<66&&Math.hypot(...p.c)<2||n.push({p:p.p,holes:g.map(_=>_.p),c:f,neon:t.shadowBlur>0})},stroke(){let f=Sf(t.strokeStyle),u=t.lineWidth*r();if(!(!f||t.erase||t.globalAlpha<.6||t.clip||f==="#05060a"||u<(t.shadowBlur>0?2.5:4))){for(let p of i)if(p.r){if(p.r<62)continue;let g=p.p.length,_=x=>Array.from({length:g},(h,y)=>[p.c[0]+Math.cos(y/g*nr)*x,p.c[1]+Math.sin(y/g*nr)*x]);n.push({p:_(p.r+u/2),holes:[_(p.r-u/2)],c:f,neon:t.shadowBlur>0})}else if(p.p.length>1){let g=p.closed?[...p.p,p.p[0]]:p.p,_=[],x=[];g.forEach((h,y)=>{let T=g[Math.max(0,y-1)],v=g[Math.min(g.length-1,y+1)],b=Math.hypot(v[0]-T[0],v[1]-T[1])||1,E=-(v[1]-T[1])/b*u/2,m=(v[0]-T[0])/b*u/2;_.push([h[0]+E,h[1]+m]),x.unshift([h[0]-E,h[1]-m])}),n.push({p:[..._,...x],holes:[],c:f,neon:t.shadowBlur>0})}}}};for(let f of["fillStyle","strokeStyle","lineWidth","shadowBlur","globalAlpha"])Object.defineProperty(d,f,{get:()=>t[f],set:u=>{t[f]=u}});return Object.defineProperty(d,"globalCompositeOperation",{set:f=>{t.erase=f==="destination-out"},get:()=>"source-over"}),{g:d,out:n}}function Mf(n,e,t,i){if(!e)return;let s=n.attributes.position,r=n.attributes.normal,a=(o,l)=>py(e,o,l);for(let o=0;o<s.count;o++){let l=s.getX(o)/t,c=s.getZ(o)/t;if(s.setY(o,s.getY(o)+a(l,c)),i){let f=(a(l+1.2,c)-a(l-1.2,c))/(2.4*t),u=(a(l,c+1.2)-a(l,c-1.2))/(2*1.2*t),p=Math.hypot(f,1,u);r.setXYZ(o,-f/p,1/p,-u/p)}}}var fy=n=>{let e=0;for(let t=0,i=n.length-1;t<n.length;i=t++)e+=n[i][0]*n[t][1]-n[t][0]*n[i][1];return Math.abs(e/2)},Ef=(n,e,t)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++)n[s][1]>t!=n[r][1]>t&&e<(n[r][0]-n[s][0])*(t-n[s][1])/(n[r][1]-n[s][1])+n[s][0]&&(i=!i);return i};function bf(n,e){let t=n.attributes.position,i=[];for(let r=0;r<t.count;r+=3)(t.getY(r)>e||t.getY(r+1)>e||t.getY(r+2)>e)&&i.push(r,r+1,r+2);let s=new xt;for(let r of["position","normal","uv","color"]){let a=n.attributes[r];if(!a)continue;let o=new Float32Array(i.length*a.itemSize);i.forEach((l,c)=>{for(let d=0;d<a.itemSize;d++)o[c*a.itemSize+d]=a.array[l*a.itemSize+d]}),s.setAttribute(r,new sn(o,a.itemSize))}return s}var l0=(n,e,t)=>{let i=1e9;for(let s of[n.p,...n.holes])for(let r=0,a=s.length-1;r<s.length;a=r++){let[o,l]=s[a],c=s[r][0]-o,d=s[r][1]-l,f=Math.max(0,Math.min(1,((e-o)*c+(t-l)*d)/(c*c+d*d||1))),u=e-o-c*f,p=t-l-d*f;i=Math.min(i,u*u+p*p)}return Math.sqrt(i)},dy=(n,e,t)=>{if(!n.amp||!Ef(n.p,e,t))return 0;let i=Math.min(1,l0(n,e,t)/n.deep),s=Math.max(0,Math.min(1,(Math.hypot(e,t)-60)/22));return n.amp*Math.sqrt(1-(1-i)**2)*(n.free?1:s)},py=(n,e,t)=>{let i=0;for(;n;n=n.on)i+=dy(n,e,t);return Math.min(.2,i)};function Tf(n,e,t,i,s,r){let a=new Array(fs*fs).fill(null),o=new Uh(.13,5),{g:l,out:c}=uy();(n==="crown"?yf:vf)(l,e);let d=t/128,f=new Float32Array(fs*fs),u=Ci/fs,p=[],g=[],_=[],x=0,h=0;if(n==="crown"){let N=7;for(let D of e)N=(N*31+D.charCodeAt(0))%9973;let C=5+N%3;for(let D of c){let U=Math.max(...D.p.map(([q,K])=>Math.hypot(q,K))),I=Math.min(...D.p.map(([q,K])=>Math.hypot(q,K)));U>78&&I>U*.97&&(D.p=D.p.map(([q,K])=>{let P=(Math.atan2(K,q)/nr+1)%1*C,B=Math.floor(P),F=P-B,z=1-(.1+.14*(N*(B+3)*7%10)/10)*(F<.82?1-F/.82:(F-.82)/.18);return[q*z,K*z]}))}}for(let N of c){let C=fy(N.p);if(C<55)continue;let D=1e9,U=-1e9,I=1e9,q=-1e9;for(let[$,Q]of N.p)D=Math.min(D,$),U=Math.max(U,$),I=Math.min(I,Q),q=Math.max(q,Q);let K=[],P=$=>Math.max(0,Math.min(fs-1,Math.floor(($+Ci/2)/u)));for(let $=P(I);$<=P(q);$++)for(let Q=P(D);Q<=P(U);Q++){let X=(Q+.5)*u-Ci/2,G=($+.5)*u-Ci/2;Ef(N.p,X,G)&&!N.holes.some(se=>Ef(se,X,G))&&K.push($*fs+Q)}let B=K.length?K.map($=>f[$]).sort(($,Q)=>$-Q):[f[P((I+q)/2)*fs+P((D+U)/2)]],F=n==="crown"&&N.holes.length&&C>9e3,z=F?.03*h++:Math.min(s*1.7,B[Math.floor(B.length*.62)]),Z=s*(C>9e3?.8:C>1300?1:C>350?.62:.4),ne=Math.min(z+Z,n==="crown"?s*2.1:9);{let $=new Map;for(let X of K)a[X]&&$.set(a[X],($.get(a[X])||0)+1);{let X=[...$].sort((G,se)=>se[1]-G[1])[0];N.on=!F&&X&&X[1]>K.length*.97?X[0]:null}let Q=0;for(let X of K)Q=Math.max(Q,l0(N,(X%fs+.5)*u-Ci/2,(Math.floor(X/fs)+.5)*u-Ci/2));N.deep=Math.max(3,Q),N.amp=N.neon||C<120?0:Math.min(n==="crown"?.12:.1,N.deep*d*(F?.3:.6))}for(let $ of K)ne>=f[$]&&(a[$]=N),f[$]=Math.max(f[$],ne);let oe=$=>$.map(Q=>new we(Q[0]*d,Q[1]*d)),ve=new fn(oe(N.p));for(let $ of N.holes)ve.holes.push(new wi(oe($)));let j=Math.min(.045,Math.sqrt(C)*d*.09),ue=8e-4*(x++%40),me;try{me=new _n(ve,{depth:Math.max(.02,ne-j),bevelEnabled:!0,bevelThickness:j,bevelSize:j,bevelOffset:-j*.5,bevelSegments:2,curveSegments:1})}catch{continue}me=me.index?me.toNonIndexed():me,me.rotateX(Math.PI/2).translate(0,i+ne-j*1+ue,0);let Me=new Be(N.c),Y=me.attributes.position,ge=me.attributes.uv,Se=new Float32Array(Y.count*3);for(let $=0;$<Y.count;$++){let Q=Y.getX($),X=Y.getZ($);ge.setXY($,.5+Q/d/Ci,.5-X/d/Ci),r&&Y.setY($,Y.getY($)+r*Math.max(0,1-Math.hypot(Q,X)/t)),Se.set([Me.r,Me.g,Me.b],$*3)}me.setAttribute("color",new sn(Se,3));let O=me.groups[0].count,k=($,Q)=>{let X=new xt;for(let G of["position","normal","uv","color"]){let se=me.attributes[G];X.setAttribute(G,new sn(se.array.slice($*se.itemSize,Q*se.itemSize),se.itemSize))}return X};if(N.neon){let $=bf(k(0,Y.count),i+.03);Mf($,N.on,d,!1),_.push($)}else{let $=bf(k(0,O),i+.03);N.amp&&$.attributes.position.count&&($=o.modify($),$=$.index?$.toNonIndexed():$),Mf($,N,d,!0),p.push($),$=bf(k(O,Y.count),i+.03),Mf($,N.on,d,!1),g.push($)}}let y=N=>(N=N.filter(C=>C.attributes.position.count)).length?Et(N):null,T={cap:y(p),side:y(g),neon:y(_)},v=y([...p,...g,..._]);for(let N of["normal","uv","color"])v.deleteAttribute(N);let b=Nh(v,.002);b.computeVertexNormals(),T.ink=b;let E=document.createElement("canvas");E.width=E.height=512;let m=E.getContext("2d");m.scale(512/Ci,512/Ci),m.translate(Ci/2,Ci/2),(n==="crown"?yf:vf)(m,e);let S=new Ps(E);return S.colorSpace=yn,S.anisotropy=4,T.map=S,T}var c0=Math.PI*2,Fh=.22,el={S:[6.4,[[1.1,10],[5.4,10],[6.4,9],[6.4,6.7],[4.1,6.7],[4.1,7.9],[2.4,7.9],[2.4,7.1],[6.4,4],[6.4,1.1],[5.3,0],[1,0],[0,1],[0,3.3],[2.3,3.3],[2.3,2.1],[4.1,2.1],[4.1,2.95],[0,6.1],[0,8.9]]],V:[7,[[0,10],[2.5,10],[3.5,3.6],[4.5,10],[7,10],[4.9,0],[2.1,0]]],I:[2.4,[[0,0],[0,10],[2.4,10],[2.4,0]]],C:[6.2,[[1.1,10],[5.2,10],[6.2,9],[6.2,6.4],[3.9,6.4],[3.9,7.8],[2.4,7.8],[2.4,2.2],[3.9,2.2],[3.9,3.6],[6.2,3.6],[6.2,1],[5.2,0],[1.1,0],[0,1.1],[0,8.9]]],T:[6.2,[[0,10],[6.2,10],[6.2,7.8],[4.3,7.8],[4.3,0],[1.9,0],[1.9,7.8],[0,7.8]]],O:[6.6,[[1.1,10],[5.5,10],[6.6,8.9],[6.6,1.1],[5.5,0],[1.1,0],[0,1.1],[0,8.9]],[[2.4,2.2],[4.2,2.2],[4.2,7.8],[2.4,7.8]]],R:[6.6,[[0,0],[0,10],[5.4,10],[6.4,9],[6.4,5.2],[5.5,4.3],[6.6,0],[4.2,0],[3.3,3.7],[2.3,3.7],[2.3,0]],[[2.3,5.7],[4.1,5.7],[4.1,7.9],[2.3,7.9]]],Y:[6.8,[[0,10],[2.5,10],[3.4,6.6],[4.3,10],[6.8,10],[4.6,4],[4.6,0],[2.2,0],[2.2,4]]],D:[6.5,[[0,0],[0,10],[5,10],[6.5,8.5],[6.5,1.5],[5,0]],[[2.4,2.2],[3.7,2.2],[4.1,2.6],[4.1,7.4],[3.7,7.8],[2.4,7.8]]],E:[5.8,[[0,0],[0,10],[5.8,10],[5.8,7.8],[2.4,7.8],[2.4,6.1],[5.1,6.1],[5.1,4],[2.4,4],[2.4,2.2],[5.8,2.2],[5.8,0]]],F:[5.7,[[0,0],[0,10],[5.7,10],[5.7,7.8],[2.4,7.8],[2.4,5.9],[5,5.9],[5,3.8],[2.4,3.8],[2.4,0]]],A:[7,[[0,0],[2,10],[5,10],[7,0],[4.6,0],[4.25,2],[2.75,2],[2.4,0]],[[3.05,4],[3.95,4],[3.5,7.2]]],L:[5.5,[[0,0],[0,10],[2.4,10],[2.4,2.2],[5.5,2.2],[5.5,0]]],G:[6.5,[[1.1,10],[5.4,10],[6.5,9],[6.5,7],[4.1,7],[4.1,7.8],[2.4,7.8],[2.4,2.2],[4.1,2.2],[4.1,3.6],[3.2,3.6],[3.2,5.5],[6.5,5.5],[6.5,1.1],[5.4,0],[1.1,0],[0,1.1],[0,8.9]]],M:[8,[[0,0],[0,10],[2.6,10],[4,5.6],[5.4,10],[8,10],[8,0],[5.7,0],[5.7,5],[4.6,1.8],[3.4,1.8],[2.3,5],[2.3,0]]],B:[6.5,[[0,0],[0,10],[5.2,10],[6.2,9],[6.2,6.1],[5.4,5.2],[6.5,4.2],[6.5,1.1],[5.4,0]],[[2.3,2.1],[4.2,2.1],[4.2,4.2],[2.3,4.2]],[[2.3,6.1],[3.9,6.1],[3.9,7.9],[2.3,7.9]]],H:[6.7,[[0,0],[0,10],[2.4,10],[2.4,6.2],[4.3,6.2],[4.3,10],[6.7,10],[6.7,0],[4.3,0],[4.3,4],[2.4,4],[2.4,0]]],J:[5.8,[[3.4,10],[5.8,10],[5.8,1.1],[4.7,0],[1.1,0],[0,1.1],[0,3.6],[2.3,3.6],[2.3,2.2],[3.4,2.2]]],K:[6.9,[[0,0],[0,10],[2.4,10],[2.4,6.4],[4.1,10],[6.8,10],[4.4,5.3],[6.9,0],[4.2,0],[2.4,3.9],[2.4,0]]],N:[6.8,[[0,0],[0,10],[2.5,10],[4.5,4.8],[4.5,10],[6.8,10],[6.8,0],[4.3,0],[2.3,5.2],[2.3,0]]],P:[6.4,[[0,0],[0,10],[5.4,10],[6.4,9],[6.4,4.4],[5.4,3.3],[2.3,3.3],[2.3,0]],[[2.3,5.4],[4.1,5.4],[4.1,7.9],[2.3,7.9]]],Q:[6.9,[[1.1,10],[5.5,10],[6.6,8.9],[6.6,1.9],[7.2,.4],[5.6,-.9],[4.7,0],[1.1,0],[0,1.1],[0,8.9]],[[2.4,2.2],[4.2,2.2],[4.2,7.8],[2.4,7.8]]],U:[6.6,[[0,10],[2.4,10],[2.4,2.2],[4.2,2.2],[4.2,10],[6.6,10],[6.6,1.1],[5.5,0],[1.1,0],[0,1.1]]],W:[9,[[0,10],[2.3,10],[3,4.2],[3.9,8.6],[5.1,8.6],[6,4.2],[6.7,10],[9,10],[7.2,0],[5.3,0],[4.5,4],[3.7,0],[1.8,0]]],X:[7,[[0,10],[2.6,10],[3.5,7.3],[4.4,10],[7,10],[4.9,5],[7,0],[4.4,0],[3.5,2.7],[2.6,0],[0,0],[2.1,5]]],Z:[6.2,[[0,10],[6.2,10],[6.2,7.9],[2.9,2.2],[6.2,2.2],[6.2,0],[0,0],[0,2.1],[3.3,7.8],[0,7.8]]],1:[4,[[0,8.2],[2,10],[4,10],[4,0],[1.6,0],[1.6,6.9],[0,6]]],2:[6.4,[[1,10],[5.4,10],[6.4,9],[6.4,5.8],[2.6,2.2],[6.4,2.2],[6.4,0],[0,0],[0,2.7],[4,6.6],[4,7.8],[2.3,7.8],[2.3,6.7],[0,6.7],[0,9]]],3:[6.4,[[1,10],[5.4,10],[6.4,9],[6.4,6.1],[5.5,5],[6.4,3.9],[6.4,1],[5.4,0],[1,0],[0,1],[0,3.2],[2.3,3.2],[2.3,2.2],[4,2.2],[4,4],[2.2,4],[2.2,6],[4,6],[4,7.8],[2.3,7.8],[2.3,6.8],[0,6.8],[0,9]]],"-":[3.6,[[0,4],[0,6.2],[3.6,6.2],[3.6,4]]],"~":[5,[[0,4.2],[0,6],[1.4,6.8],[3.6,5.6],[5,6.3],[5,4.5],[3.6,3.8],[1.4,5]]]," ":[2.6,null],"!":[2.8,[[.45,3.4],[.1,10],[2.8,10],[2.35,3.4]]],".":[2.4,[[0,0],[0,2.3],[2.4,2.3],[2.4,0]]]},ir=(n,e,t,i,s,r)=>{let a=new fn(n.map(c=>new we(...c)));e&&a.holes.push(new wi(e.map(c=>new we(...c)))),r&&a.holes.push(new wi(r.map(c=>new we(...c))));let o=new _n(a,{depth:t,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelOffset:s??-i,bevelSegments:1}).translate(0,0,-t/2);return o.index?o.toNonIndexed():o},my={win:{a:"#38c4ff",b:"#ff5cc4",hi:"#ffffff",lo:"#3a6fc0",s0:"#6a2cc0",s1:"#1a0a4a",burst:["#ffc400","#ff4d00"]},lose:{a:"#5a6684",b:"#ff1f40",hi:"#8f9ab4",lo:"#5a0a1e",s0:"#4a0a1c",s1:"#0c0610"},vs:{a:"#38c4ff",b:"#ff5cc4",hi:"#ffffff",lo:"#3a6fc0",s0:"#6a2cc0",s1:"#1a0a4a",burst:["#ffc400","#ff4d00"]}};function h0({cel:n,inkOf:e,inkMat:t}){let i={},s=new ft({color:329226}),r=()=>new ft({vertexColors:!0}),a=r(),o=(d,f)=>{let u=d.attributes.position,p=d.attributes.normal,g=[],_=new Be;for(let x=0;x<u.count;x++)f(_,u.getX(x),u.getY(x),u.getZ(x),p.getX(x),p.getY(x),p.getZ(x)),g.push(_.r,_.g,_.b);return d.setAttribute("color",new je(g,3)),d},l=(d,f)=>{f.add(new ze(d,a),new ze(e(d),t))};function c(d){let[f,u]=d.split("|"),p=my[u],g=new Xe,_=[],x=new Be(p.a),h=new Be(p.b),y=new Be(p.s0),T=new Be(p.s1),v=0,b=f.split("/");b.forEach((S,N)=>{let C=[...S].reduce((U,I)=>U+el[I][0]+.8,-.8);v=Math.max(v,C);let D=-C/2;for(let U of S){let[I,q,K]=el[U],P=new Xe,B=z=>z.map(([Z,ne])=>[Z-I/2,ne-5]),F=z=>{o(z,(ne,oe,ve,j,ue,me,Me)=>{let Y=ve/10+.5;Me>.95?ne.lerpColors(h,x,qi.smoothstep(Y,.38,.62)):Me>.3?ne.set(me-ue*.5>0?p.hi:p.lo):ne.lerpColors(T,y,qi.clamp(j/2.8+.5,0,1))});let Z=z.attributes.position;for(let ne=0;ne<Z.count;ne++)Z.setX(ne,Z.getX(ne)+Z.getY(ne)*Fh);return z.computeVertexNormals(),z};l(F(ir(B(q),K&&B(K),2.6,.3)),P),U==="!"&&l(F(ir(B([[.15,0],[.15,2.4],[2.6,2.4],[2.6,0]]),null,2.6,.3)),P),P.userData={x:D+I/2+(b.length>1?(.5-N)*2.6:0),y:(b.length-1)*5.8-N*11.6,i:_.length},D+=I+.8;{let z=ir(B(q),null,1.6,.1,.75),Z=z.attributes.position;for(let ne=0;ne<Z.count;ne++)Z.setXYZ(ne,Z.getX(ne)+Z.getY(ne)*Fh+.25,Z.getY(ne)-.35,Z.getZ(ne)-1.7);if(P.add(new ze(z,s)),U==="!"){let ne=ir(B([[.15,0],[.15,2.4],[2.6,2.4],[2.6,0]]),null,1.6,.1,.75),oe=ne.attributes.position;for(let ve=0;ve<oe.count;ve++)oe.setXYZ(ve,oe.getX(ve)+oe.getY(ve)*Fh+.25,oe.getY(ve)-.35,oe.getZ(ve)-1.7);P.add(new ze(ne,s))}}_.push(P),g.add(P)}});let E=b.length*11.6,m=null;if(p.burst){m=new Xe;for(let[S,N,C]of[[1,p.burst[1],-4.2],[.84,p.burst[0],-3]]){let D=[];for(let K=0;K<28;K++){let P=K/28*c0+.11,B=(K%2?.7:1+.16*Math.sin(K*2.7))*S;D.push([Math.cos(P)*(v*.62+5)*B,Math.sin(P)*(E*.72+5)*B])}let I=new Be(N),q=I.clone().multiplyScalar(.45);l(o(ir(D,null,1.1,.3).translate(0,0,C),(K,P,B,F,z,Z,ne)=>K.copy(ne>.9?I:ne>.3?I.clone().lerp(new Be("#ffffff"),.5):q)),m)}g.add(m)}return{root:g,L:_,star:m,w:v*(p.burst?1.24:1.08)+6,h:E*(p.burst?1.44:1.1)+7,look:u}}return{get(d){return i[d]||(i[d]=c(d))},step(d,f,u){let p=d.look==="lose",g=u?1:0;if(d.root.rotation.set(g?0:.05*Math.sin(f*.9),g?-.14:-.05+.24*Math.sin(f*.8),.06),d.star){let _=g?1:qi.clamp(f/.3,.01,1);d.star.scale.setScalar(_*(1+(g?0:.025*Math.sin(f*5)))),d.star.rotation.z=g?0:.04*Math.sin(f*1.3)}for(let _ of d.L){let x=_.userData,h=g?1:qi.clamp((f-.1-x.i*.055)/.32,0,1),y=1-(1-h)**3,T=g?0:Math.max(0,Math.sin(f*2.4-x.i*.5)),v=h>=1?0:Math.sin(h*Math.PI);_.visible=h>0,p?(_.position.set(x.x,x.y+(1-y)*26-(x.i%3===1?.7:0),x.i%2?.5:-.3),_.rotation.set(0,0,Math.sin(x.i*5.1)*.07*y+(g?0:.012*Math.sin(f*2+x.i)))):(_.position.set(x.x,x.y+.45*T,(1-y)*40+.7*T),_.rotation.set(0,(1-y)*1.6,0),_.scale.setScalar(1+.2*v))}}}}function wf(){let n=new ai,e=new xn(30,1,100,9e3),t={},i={},s=[],r=()=>new rn({uniforms:{a:{value:new Be},d:{value:0}},vertexShader:"attribute float k; varying float v; varying float y; void main(){ v = k; y = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform vec3 a; uniform float d; varying float v, y; void main(){ vec3 c = v > 2.5 ? mix(a, vec3(1.), .72) : v > 1.5 ? a * .5 : v > .5 ? mix(a * vec3(.82,.74,.86), a, smoothstep(-3., 1.5, y)) : a * vec3(.24,.13,.30); gl_FragColor = vec4(c * (1. + d), 1.); }"}),a=(f,u)=>{let p=f.attributes.normal,g=new Float32Array(p.count);for(let _=0;_<p.count;_++){let x=p.getZ(_),h=p.getY(_)-p.getX(_)*.5;g[_]=x>.9?1:x>.3?h>0?3:2:0}return f.setAttribute("k",new sn(g,1)),f.deleteAttribute("uv"),f},o=(f,u,p,g)=>{let _=f.attributes.position;for(let x=0;x<_.count;x++)_.setXYZ(x,_.getX(x)+_.getY(x)*Fh+u,_.getY(x)+p,_.getZ(x)+g);return f};function l(f){if(t[f])return t[f];let u=[],p=[],g=[...f].reduce((h,y)=>h+el[y][0]+.9,-.9),_=-g/2;for(let h of f){let[y,T,v,b]=el[h];if(T){let E=S=>S&&S.map(([N,C])=>[N,C-5]),m=[[E(T),E(v),E(b)]];h==="!"&&m.push([E([[.15,0],[.15,2.4],[2.6,2.4],[2.6,0]])]);for(let[S,N,C]of m)u.push(o(a(ir(S,N,3,.32,null,C)),_,0,0)),p.push(o(a(ir(S,null,2.4,.1,.95)),_+.35,-.5,-1.6))}_+=y+.9}let x=h=>{let y=new xt;for(let[T,v]of[["position",3],["k",1]]){let b=h.reduce((S,N)=>S+N.attributes[T].count,0),E=new Float32Array(b*v),m=0;for(let S of h)E.set(S.attributes[T].array,m),m+=S.attributes[T].array.length;y.setAttribute(T,new sn(E,v))}return y};return t[f]={f:x(u),b:x(p),w:g}}function c(f){return i[f]||(i[f]=[1,.86].map((u,p)=>{let g=[],_=13+f;for(let x=0;x<_*2;x++){let h=x/(_*2)*c0,y=(x%2?.62:1+.17*Math.sin(x*(2.3+f)))*u;g.push([Math.cos(h)*y*10,Math.sin(h)*y*10])}return a(ir(g,null,1.6,.25).translate(0,0,p?-3.4:-5))}))}let d=f=>s[f]||(s[f]=(()=>{let u=new Xe,p=[0,1,2,3].map(()=>new ze(void 0,r()));return u.add(...p),n.add(u),{G:u,m:p}})());return{sc:n,cam:e,ok:f=>[...f].every(u=>el[u]),draw(f,u,p){e.aspect=u/p;let g=p/2/Math.tan(15*Math.PI/180);e.position.set(0,0,g),e.updateProjectionMatrix(),f.forEach((_,x)=>{let{G:h,m:y}=d(x),T=l(_.word),v=c(_.seed%4),b=_.size/10.5,E=Math.min(1,_.age/.22),m=1-(1-E)**3;h.visible=!0,y[0].geometry=T.f,y[1].geometry=T.b,y[2].geometry=v[1],y[3].geometry=v[0],y[0].material.uniforms.a.value.set(_.fill),y[1].material.uniforms.a.value.set(329226),y[2].material.uniforms.a.value.set(_.back),y[3].material.uniforms.a.value.set(789012);let S=Math.max(T.w*.078,1.15),N=1.02;y[2].scale.set(S,N,1),y[3].scale.set(S*1.14,N*1.2,1),h.position.set(_.x-u/2,p/2-_.y,60+x*4),h.scale.setScalar(b*_.pop),h.rotation.set(.1*Math.sin(_.age*5+_.seed),(1-m)*(_.seed%2?1.5:-1.5)+.32*Math.sin(_.age*4.2+_.seed),-_.rot,"ZYX"),y[0].position.z=(1-m)*14+1.2*Math.sin(_.age*9)});for(let _=f.length;_<s.length;_++)s[_].G.visible=!1}}}var Rf=Math.PI*2,u0=5.05,Cf=.25,gy=(n,e,t)=>Array.from({length:8},(i,s)=>[n+Math.cos((s+.5)/8*Rf)*t,e+Math.sin((s+.5)/8*Rf)*t]),xy={S:[6.4,[[1.1,10],[5.4,10],[6.4,9],[6.4,6.7],[4.1,6.7],[4.1,7.9],[2.4,7.9],[2.4,7.1],[6.4,4],[6.4,1.1],[5.3,0],[1,0],[0,1],[0,3.3],[2.3,3.3],[2.3,2.1],[4.1,2.1],[4.1,2.95],[0,6.1],[0,8.9]]],P:[6.4,[[0,0],[0,10],[5.4,10],[6.4,9],[6.4,4.4],[5.4,3.3],[2.3,3.3],[2.3,0]],[[2.3,5.4],[4.1,5.4],[4.1,7.9],[2.3,7.9]]],I:[2.4,[[0,0],[0,10],[2.4,10],[2.4,0]]],N:[6.8,[[0,0],[0,10],[2.5,10],[4.5,4.8],[4.5,10],[6.8,10],[6.8,0],[4.3,0],[2.3,5.2],[2.3,0]]],"!":[2.8,[[.45,3.4],[.1,10],[2.8,10],[2.35,3.4]]]},Af=(n,e,t,i)=>{let s=new fn(n.map(r=>new we(...r)));return e&&s.holes.push(new wi(e.map(r=>new we(...r)))),new _n(s,{depth:t,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelOffset:-i,bevelSegments:1}).translate(0,0,-t/2)};function _y(n,e){let t=n.attributes.position,i=[],s=.07,r=e?u0+s:u0-s,a=l=>e?l[1]-r:r-l[1];for(let l=0;l<t.count;l+=3){let c=[0,1,2].map(f=>[t.getX(l+f),t.getY(l+f),t.getZ(l+f)]),d=[];for(let f=0;f<3;f++){let u=c[f],p=c[(f+1)%3],g=a(u),_=a(p);if(g>=0&&d.push(u),g*_<0){let x=g/(g-_);d.push(u.map((h,y)=>h+(p[y]-h)*x))}}for(let f=1;f+1<d.length;f++)i.push(...d[0],...d[f],...d[f+1])}let o=new xt;return o.setAttribute("position",new je(i,3)),o.computeVertexNormals(),o}function f0(n,e){let t=n.attributes.position,i=n.attributes.normal,s=[],r=new Be,a=new Be("#fff52a"),o=new Be("#ffe600"),l=new Be("#ff3d78"),c=new Be("#5a0a4a");for(let d=0;d<t.count;d++){let f=t.getY(d)/10,u=i.getZ(d);u>.95?r.lerpColors(o,a,f):u>.3?r.set(i.getY(d)+i.getX(d)*-.5>0?"#fffbd0":"#d98a00"):r.lerpColors(c,l,qi.clamp(t.getZ(d)/2.6+.5,0,1)),s.push(r.r,r.g,r.b)}n.setAttribute("color",new je(s,3));for(let d=0;d<t.count;d++)t.setX(d,t.getX(d)+e+(t.getY(d)-5)*Cf);return n.computeVertexNormals(),n}function d0({cel:n,inkOf:e,inkMat:t,neon:i,glowTex:s,add:r}){let a=new Xe,o=n(new Kt({vertexColors:!0,flatShading:!0,metalness:0,roughness:.4,envMapIntensity:.7,emissive:5917184,emissiveIntensity:1})),l=n(new Kt({color:723478,metalness:.6,roughness:.35,flatShading:!0})),c=[],d=i(3528959,1.5),f=i(16735432,1.5),u=_=>{let x=new ze(e(_),t);return x.scale.setScalar(1),x};for(let _ of[0,1]){let x=new Xe,h=[];a.add(x);let y=0,T=6.4+6.4+2.4+6.8+2.8+4*.95;for(let U of"SPIN!"){let[I,q,K]=xy[U],P=new Xe,B=Af(q.map(([Z,ne])=>[Z-I/2,ne]),K&&K.map(([Z,ne])=>[Z-I/2,ne]),2.2,.26),F=[!0,!1].map(Z=>{let ne=f0(_y(B,Z),0),oe=new Xe;return oe.add(new ze(ne,o),u(ne)),P.add(oe),oe}),z=null;if(U==="!"){let Z=f0(Af(gy(0,0,1.4),null,2.2,.26),0);z=new Xe;let ne=new Xe;Z.translate(1.25,0,0),ne.add(new ze(Z,o),u(Z)),ne.position.x=0,z.add(ne),z.position.set(-.2-5*Cf+.35,1.3,0),P.add(z)}P.position.set(y+I/2-T/2,-5,0),P.userData={hs:F,dot:z,x:P.position.x},y+=I+.95,x.add(P),h.push(P)}let v=T/2+2,b=U=>U*Cf,E=(U,I,q,K)=>{let P=K?[[-v+b(U),U],[v-2+b(U),U],[v+b(U+2),U+2],[v+b(I),I],[-v+b(I),I]]:[[-v+b(U),U],[v+b(U),U],[v+b(I),I],[-v+2+b(I),I],[-v+b(I-2),I-2]],B=Af(P.map(([z,Z])=>[z+q,Z]),null,.9,.2).translate(0,0,-2.2),F=new Xe;return F.add(new ze(B,l),u(B)),[F,P.map(([z,Z])=>new te(z+q,Z,-1.68))]},[m,S]=E(.12,6.7,.5,!1),[N,C]=E(-6.7,-.12,-.5,!0),D=(U,I)=>new ze(Et(U.slice(1).map((q,K)=>new Ln(new Ti(U[K],q),1,.17,6))),I);m.add(D(S.slice(1),d)),N.add(D([C[4],C[0],C[1],C[2]],f)),x.add(m,N),x.position.set(_?3.9:-3.9,_?-7.1:7.1,_?1.2:-.6),c.push({L:x,letters:h,u:m,d:N})}let p=new ze(new Qt(78,56),r(s(),6962431,.5));p.position.z=-7,a.add(p);let g=_=>_*_*(3-2*_);return{root:a,step(_,x,h,y){x&&(_=.01);let T=Math.pow(Math.max(0,Math.sin(_*Math.PI*2.2)),3);a.rotation.set(.04+.05*Math.sin(_*.83)+y*.12,-.05+.2*Math.sin(_*.62)+h*.28,.012*Math.sin(_*.9)),a.scale.setScalar(1+.014*T);let v=_%5.3,b=v<.32?(Math.floor(v*25)%2?1:-.6)*(1-v/.32):0;c.forEach((E,m)=>{E.L.rotation.y=.05*Math.sin(_*.8+m*1.7),E.L.position.z=(m?1.2:-.6)+.5*Math.sin(_*1.05+m*2.2),E.u.position.x=b*.8,E.d.position.x=-b*.8,E.letters.forEach((S,N)=>{let C=(_+1.2)%7.5-(m*5+N)*.16,D=C>0&&C<.95?C/.95:0,U=Math.max(0,Math.sin(_*2.6-N*.55-m*.9));S.rotation.y=g(D)*Rf,S.position.z=Math.sin(D*Math.PI)*4.2+.35*U,S.position.y=-5+.22*U;let[I,q]=S.userData.hs;I.position.x=.22+b,q.position.x=-.22-b,S.userData.dot&&(S.userData.dot.rotation.y=x?0:_*4.5)})})}}}var vy=Math.PI*2,yy={sweep:[[0,0],[.25,.3],[.55,.62],[.86,1],[.9,.62],[1,0]],axe:[[0,.05],[.12,.78],[.24,.66],[.36,.96],[.48,.82],[.62,1],[.74,.8],[.88,.86],[1,.02]],moon:[[0,0],[.18,.55],[.4,.82],[.66,.8],[.94,1],[1,.3]],ram:[[0,.1],[.1,.84],[.45,1],[.7,.88],[.8,.45],[1,.12]],claw:[[0,0],[.4,.34],[.8,1],[1,.05]],step:[[0,.08],[.2,.46],[.34,.4],[.52,.76],[.64,.66],[.84,1],[1,.08]],flame:[[0,0],[.16,.5],[.26,.26],[.48,.8],[.58,.5],[.84,1],[1,0]],bolt:[[0,0],[.3,.8],[.44,.42],[.72,1],[1,0]]},Pf={vibrosword:["#ff2a55",[["sweep",0,.43,1],["sweep",.47,.34,.8],["claw",.85,.12,.5]]],chainaxe:["#ff2a55",[["axe",0,.27,1],["axe",.34,.22,.82],["axe",.64,.25,.93],["claw",.91,.08,.45]]],plasmascythe:["#b44dff",[["moon",0,.4,1],["moon",.46,.3,.86],["claw",.8,.16,.7]]],hydrohammer:["#ff2a55",[["ram",0,.26,1],["ram",.3,.16,.72],["ram",.5,.24,.94],["ram",.79,.16,.66]]],gatling:["#14c4f5",[["step",0,.27,1],["claw",.3,.12,.7],["step",.45,.22,.86],["claw",.7,.1,.62],["claw",.83,.13,.8]]],shotgun:["#ff7a1a",[["ram",0,.2,1],["claw",.22,.1,.6],["ram",.35,.18,.84],["claw",.56,.1,.7],["ram",.69,.19,.93],["claw",.9,.08,.5]]],railgun:["#14c4f5",[["sweep",.02,.5,1],["step",.56,.24,.78],["claw",.84,.13,.6]]],smartpistol:["#2fe39a",[["step",0,.3,1],["claw",.34,.12,.62],["step",.5,.27,.88],["claw",.82,.14,.7]]],missilepod:["#ffb400",[["step",0,.2,.92],["sweep",.24,.24,1],["step",.52,.18,.76],["sweep",.73,.23,.9]]],grenade:["#8bd943",[["claw",0,.18,1],["claw",.2,.13,.72],["claw",.36,.17,.92],["claw",.55,.12,.66],["claw",.69,.16,.97],["claw",.87,.11,.6]]],flamer:["#ff5a1f",[["flame",0,.36,1],["flame",.39,.26,.8],["flame",.68,.29,.92]]],emp:["#3d7bff",[["bolt",0,.21,1],["bolt",.23,.14,.7],["bolt",.39,.19,.9],["bolt",.6,.13,.64],["bolt",.75,.2,.96]]]};Object.assign(Pf,{_iron:["#ff2a55",[["ram",0,.22,.9],["ram",.26,.15,.7],["ram",.45,.22,.84],["ram",.72,.2,.76]]],_wild:["#59f2a1",[["claw",0,.24,.95],["claw",.27,.18,.74],["claw",.48,.23,.9],["claw",.75,.2,.8]]],_hack:["#00f0ff",[["step",0,.3,.92],["bolt",.34,.14,.7],["step",.51,.28,.84],["bolt",.83,.13,.66]]],_philo:["#b066ff",[["moon",0,.42,.95],["moon",.5,.42,.82]]]});var My=n=>{let t=[],i=(s,r)=>n[Math.max(0,Math.min(n.length-1,s))][r];for(let s=0;s+1<n.length;s++)for(let r=0;r<5;r++){let a=r/5,o=s===n.length-2||s===0,l=c=>{let d=i(s-1,c),f=i(s,c),u=i(s+1,c),p=i(s+2,c),g=(u-d)*.42,_=(p-f)*.42,x=a*a,h=x*a;return o?f+(u-f)*a:(2*h-3*x+1)*f+(h-2*x+a)*g+(3*x-2*h)*u+(h-x)*_};t.push([l(0),Math.max(0,l(1))])}return t.push(n[n.length-1]),t},by=[[0,.13],[.1,.2],[.22,.27],[.34,.3],[.45,.28],[.5,.235],[.57,.225],[.62,.25],[.7,.215],[.8,.135],[.9,.05],[1,-.03]];function If(n,e=1.2,t=1.42,i=2.62,s){let[r,a]=Pf[n]||Pf.vibrosword,o=s||r,l=E=>new Be(E),c=l(o),d=l(o).multiplyScalar(.62),f=l("#1f2940"),u=l("#c9d6e6"),p=l("#ffffff"),g=l("#141a26"),_=[],x=[],h=[],y=[],T=[],v=(E,m)=>{let S=_.length/3,N=E[0].length;E.forEach(C=>C.forEach((D,U)=>{_.push(...D);let I=m(U/(N-1),U);x.push(I.r,I.g,I.b)}));for(let C=0;C+1<E.length;C++)for(let D=0;D+1<N;D++){let U=S+C*N+D;h.push(U,U+1,U+N+1,U,U+N+1,U+N)}};a.forEach(([E,m,S,N])=>{let C=My(yy[E]),D=[],U=[],I=[];for(let[P,B]of C){let F=t+(i-t)*B*N,z=ue=>-(m+P*S)*vy-.42*Math.max(0,ue-t)/(i-t),Z=1+.1*B*N,ne=.35+.65*Math.min(1,B*1.6),oe=Math.min(1,P*7,(1-P)*9),ve=(ue,me)=>{let Me=e+(F-e)*ue,Y=z(Me);return[Math.cos(Y)*Me,Z+me,Math.sin(Y)*Me]},j=ue=>-.06+(ue+.06)*(.35+.65*oe)*(.6+.5*ne);D.push(by.map(([ue,me])=>ve(ue,me<=-.03?me:j(me)))),U.push([1,.8,.45,0].map((ue,me)=>ve(ue,[-.03,-.12,-.19,-.2][me]))),I.push([ve(.515,j(.232)+.012),ve(.555,j(.226)+.012)])}let q=(P,B,F)=>v(D.map(z=>z.slice(P,B+1)),F);q(0,5,P=>P<.5?d.clone().lerp(c,P*2):c),q(5,7,()=>f),q(7,11,P=>u.clone().lerp(p,P)),v(U,()=>g);let K=y.length/3;I.forEach(([P,B])=>y.push(...P,...B));for(let P=1;P+2<I.length;P++){let B=K+P*2;T.push(B,B+1,B+3,B,B+3,B+2)}for(let P of[0,C.length-1]){let B=D[P],F=U[P],z=_.length/3;B.forEach(oe=>{_.push(...oe),x.push(f.r,f.g,f.b)}),F.forEach(oe=>{_.push(...oe),x.push(f.r,f.g,f.b)});let Z=B.length+F.length,ne=[0,1,2].map(oe=>[...B,...F].reduce((ve,j)=>ve+j[oe],0)/Z);_.push(...ne),x.push(f.r,f.g,f.b);for(let oe=0;oe<Z;oe++){let ve=z+oe,j=z+(oe+1)%Z;P?h.push(z+Z,ve,j):h.push(z+Z,j,ve)}}});let b=(E,m,S)=>{let N=new xt;N.setAttribute("position",new je(E,3)),S&&N.setAttribute("color",new je(S,3));let C=0;for(let D=0;D<m.length;D+=3){let[U,I,q]=[m[D]*3,m[D+1]*3,m[D+2]*3];C+=E[U]*(E[I+1]*E[q+2]-E[I+2]*E[q+1])-E[U+1]*(E[I]*E[q+2]-E[I+2]*E[q])+E[U+2]*(E[I]*E[q+1]-E[I+1]*E[q])}return N.setIndex(S&&C<0?m.map((D,U)=>m[U%3===1?U+1:U%3===2?U-1:U]):m),N.computeVertexNormals(),N};return{body:b(_,h,x),edge:b(y,T),col:o}}var tl=new te;function Pi(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;tl.copy(e),tl[i]=0,tl.normalize();let c=.5*a/(a+o),d=1-tl.angleTo(n)/l;return Math.sign(tl[t])===1?d*c:o/(a+o)+c+c*(1-d)}var ds=class n extends bn{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new te,c=new te,d=new te(e,t,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,g=f.length/6,_=new te,x=.5/a;for(let h=0,y=0;h<f.length;h+=3,y+=2)switch(l.fromArray(f,h),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),f[h+0]=d.x*Math.sign(l.x)+c.x*r,f[h+1]=d.y*Math.sign(l.y)+c.y*r,f[h+2]=d.z*Math.sign(l.z)+c.z*r,u[h+0]=c.x,u[h+1]=c.y,u[h+2]=c.z,Math.floor(h/g)){case 0:_.set(1,0,0),p[y+0]=Pi(_,c,"z","y",r,i),p[y+1]=1-Pi(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),p[y+0]=1-Pi(_,c,"z","y",r,i),p[y+1]=1-Pi(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),p[y+0]=1-Pi(_,c,"x","z",r,e),p[y+1]=Pi(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),p[y+0]=1-Pi(_,c,"x","z",r,e),p[y+1]=1-Pi(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),p[y+0]=1-Pi(_,c,"x","y",r,e),p[y+1]=1-Pi(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),p[y+0]=Pi(_,c,"x","y",r,e),p[y+1]=1-Pi(_,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var p0=Math.PI*2,Lf=240;function m0({scene:n,u:e,X:t,Z:i,dipAt:s,cel:r,inkOf:a,inkMat:o,once:l}){let c=P=>{P=P.index?P.toNonIndexed():P;for(let B of Object.keys(P.attributes))["position","normal"].includes(B)||P.deleteAttribute(B);return P.computeVertexNormals(),P},d=(P,B,F=.08)=>{let z=new fn(P.map(Z=>new we(...Z)));return c(new _n(z,{depth:B,bevelEnabled:!0,bevelSize:F,bevelThickness:F,bevelOffset:-F,bevelSegments:1}).translate(0,0,-B/2))},f=P=>{P.computeVertexNormals(),P=P.index?P.toNonIndexed():P;for(let B of Object.keys(P.attributes))["position","normal"].includes(B)||P.deleteAttribute(B);return P},u=(P,B)=>{let F=P.attributes.position;for(let z=0;z<F.count;z++)F.setXYZ(z,...B(F.getX(z),F.getY(z),F.getZ(z)));return f(P)},p=(P,B,F,z=22,Z=14)=>{let ne=[],oe=[],ve=me=>P(me);for(let me=0;me<=z;me++){let Me=me/z,[Y,ge]=ve(Me),[Se,O]=ve(Math.min(1,Me+.01)),[k,$]=ve(Math.max(0,Me-.01)),Q=Math.hypot(Se-k,O-$)||1,X=-(O-$)/Q,G=(Se-k)/Q,se=B(Me),ee=F(Me);for(let ae=0;ae<Z;ae++){let re=ae/Z*p0,pe=Math.cos(re),Pe=Math.sin(re),$e=Math.sign(pe)*Math.pow(Math.abs(pe),.9);ne.push(Y+X*$e*se,ge+G*$e*se,Pe*Math.abs(Pe)**.35*ee)}}for(let me=0;me<z;me++)for(let Me=0;Me<Z;Me++){let Y=me*Z+Me,ge=me*Z+(Me+1)%Z;oe.push(Y,ge,ge+Z,Y,ge+Z,Y+Z)}let j=new xt;j.setAttribute("position",new je(ne,3)),j.setIndex(oe);let ue=0;for(let me=0;me<oe.length;me+=3){let[Me,Y,ge]=[oe[me]*3,oe[me+1]*3,oe[me+2]*3];ue+=ne[Me]*(ne[Y+1]*ne[ge+2]-ne[Y+2]*ne[ge+1])-ne[Me+1]*(ne[Y]*ne[ge+2]-ne[Y+2]*ne[ge])+ne[Me+2]*(ne[Y]*ne[ge+1]-ne[Y+1]*ne[ge])}return ue<0&&j.setIndex(oe.map((me,Me)=>oe[Me%3===1?Me+1:Me%3===2?Me-1:Me])),f(j)},_={box:()=>f(new ds(2,2,2,4,.42)),hex:()=>{let B=[],F=[],z=j=>j>.55?.9-(j-.55)*.35:.9*Math.pow(Math.max(0,(j+1.15)/1.7),.62),Z=(j,ue,me)=>{let Me=1-2.15*j/20,Y=2*ue/20-1,ge=z(Me),Se=.1*(1-Math.abs(Y)**1.5)*Math.max(0,1-j/3),O=Y*ge,k=Me+Se,$=Math.min(1-Math.abs(Y),j/20,1-j/20)*20,Q=$<1.2?.07:$<2.4?0:.05*Math.min(1,($-2.4)/2.5),X=.12*Math.max(0,1-Math.abs(Y)*5)*Math.min(1,j/4)*Math.min(1,(20-j)/4),G=.38*(1-O*O)+.1*(1-k*k);return[O,k,me?G-.3:G+Q+X-.12]};for(let j of[0,1])for(let ue=0;ue<=20;ue++)for(let me=0;me<=20;me++)B.push(...Z(ue,me,j));let ne=21**2,oe=(j,ue,me)=>me*ne+j*21+ue;for(let j=0;j<20;j++)for(let ue=0;ue<20;ue++)F.push(oe(j,ue,0),oe(j+1,ue,0),oe(j+1,ue+1,0),oe(j,ue,0),oe(j+1,ue+1,0),oe(j,ue+1,0),oe(j,ue,1),oe(j+1,ue+1,1),oe(j+1,ue,1),oe(j,ue,1),oe(j,ue+1,1),oe(j+1,ue+1,1));for(let j=0;j<20;j++){let ue=(me,Me,Y,ge)=>F.push(me,Me,Y,me,Y,ge);ue(oe(0,j,1),oe(0,j,0),oe(0,j+1,0),oe(0,j+1,1)),ue(oe(20,j,0),oe(20,j,1),oe(20,j+1,1),oe(20,j+1,0)),ue(oe(j,0,0),oe(j,0,1),oe(j+1,0,1),oe(j+1,0,0)),ue(oe(j,20,1),oe(j,20,0),oe(j+1,20,0),oe(j+1,20,1))}let ve=new xt;return ve.setAttribute("position",new je(B,3)),ve.setIndex(F),f(ve)},slab:()=>f(new ds(2,2,2,3,.2)),ball:()=>new Vt(1,20,14).toNonIndexed(),rock:()=>u(new Vt(1,16,12),(P,B,F)=>{let z=1+.16*Math.sin(P*4.1+B*2.3)+.13*Math.sin(B*5.2-F*3.1)+.1*Math.sin(F*6.3+P*2);return[P*z,B*z*.92,F*z]}),spike:()=>u(new It(.015,.62,2,16,14,!1).translate(0,1,0),(P,B,F)=>{let z=B/2,Z=Math.pow(1-z,.72)/Math.max(.03,1-z*.976),ne=Math.hypot(P,F),oe=Math.atan2(F,P),ve=1+.1*Math.cos(oe*5)*(1-z);return[Math.cos(oe)*ne*Z*ve+.34*z*z,B,Math.sin(oe)*ne*Z*ve]}),ring:()=>f(new Wt(1,.055,8,56).rotateX(Math.PI/2)),fat:()=>f(new Wt(1,.2,12,36).rotateX(Math.PI/2)),disc:()=>c(new It(1,1,.06,40)),tube:()=>f(new It(1,1,1,48,1,!0).translate(0,.5,0)),claw:()=>p(P=>[-1.1+2.1*Math.sin(P*1.5)+.1*P,.75+.35*Math.sin(P*2.2)-2*P*P*P],P=>.34*Math.pow(Math.max(0,1-P),.75)+.01,P=>.22*Math.pow(Math.max(0,1-P),.6)+.01),crescent:()=>p(P=>{let B=-1.3+2.6*P;return[Math.cos(B)*.88,Math.sin(B)]},P=>.2*Math.pow(Math.sin(Math.PI*Math.min(.999,Math.max(.001,P))),.8)+.006,P=>.07*Math.sin(Math.PI*P)+.006,34),shell:()=>u(new Vt(1,36,24),(P,B,F)=>{let z=.05*Math.cos(F*9)*Math.max(0,B),Z=.26*Math.exp(-(P*5.5)*(P*5.5))*Math.max(0,B),ne=F>0?1+.16*F*F:1-.1*F*F;return[P*ne,(B>0?B*.78:B*.3)+z+Z-.18*P*P,F*(1-.12*Math.abs(P))+(P*P>.4?.16*(P*P-.4):0)]}),skull:()=>u(new Vt(1,36,26),(P,B,F)=>{let z=(1-F)/2,Z=.62+.42*Math.sin(z*2.6),ne=.24*Math.exp(-(((F+.25)*5)**2))*Math.max(0,B)*(.6+Math.abs(P)),oe=-.03*Math.exp(-(P*4)*(P*4))*Math.max(0,B)*(F<0?1:.2);return[P*Z*1.12,(B>0?B*(.62+.3*(F+1)/2):B*.42)+ne+oe,F]}),gear:()=>{let B=[[.36,-.12],[.36,.12],[.5,.2],[.68,.14],[.82,.16],[.97,.1],[1,0],[.97,-.1],[.82,-.16],[.68,-.14],[.5,-.2],[.36,-.12]],F=[],z=[],Z=B.length;for(let oe=0;oe<=96;oe++){let ve=oe/96*p0,j=.5+.5*Math.tanh(4*Math.cos(ve*8));for(let[ue,me]of B){let Me=ue>.7?.7+(ue-.7)*(.2+.95*j):ue;F.push(Math.cos(ve)*Me,Math.sin(ve)*Me,me)}}for(let oe=0;oe<96;oe++)for(let ve=0;ve+1<Z;ve++){let j=oe*Z+ve;z.push(j,j+Z+1,j+Z,j,j+1,j+Z+1)}let ne=new xt;return ne.setAttribute("position",new je(F,3)),ne.setIndex(z),f(ne)},egg:()=>{let P=new Vt(1,28,20),B=P.attributes.position;for(let F=0;F<B.count;F++){let z=B.getY(F),Z=1-.16*z;B.setXYZ(F,B.getX(F)*Z,z*1.24,B.getZ(F)*Z)}return P.computeVertexNormals(),P.toNonIndexed()},drop:()=>f(new Vt(1,10,8)),feather:()=>p(P=>[.28*Math.sin(P*2.4),-1.05+2.2*P],P=>.3*Math.pow(Math.sin(Math.PI*Math.min(.999,.06+P*.94)),.7)+.01,P=>.07*(1-P)+.012,18,10),petal:()=>u(new Vt(1,12,8),(P,B,F)=>[P*.6*(.8+.3*B),B,F*.08+.3*P*P+.18*B*B])},x=[()=>r(new Kt({color:16777215,metalness:.25,roughness:.36,emissive:16777215,emissiveIntensity:0})),()=>new ft({color:16777215}),()=>new ft({color:16777215,transparent:!0,depthWrite:!1,side:Nt,blending:Sn}),()=>r(new Kt({color:16777215,metalness:0,roughness:.95}))],h={},y=new Ut,T=new Nn,v=new zi(0,0,0,"YXZ"),b=new te,E=new te,m=new Be,S={},N=(P,B)=>h[P+B]||(h[P+B]=(()=>{let F=l("fxg"+P,_[P]),z=(oe,ve,j)=>{let ue=new Cs(oe,ve,Lf);return ue.instanceMatrix.setUsage(Sh),ue.frustumCulled=!1,ue.count=0,ue.castShadow=j,n.add(ue),ue},Z=z(F,l("fxm"+B,x[B]),B%3===0);Z.setColorAt(0,m.set(16777215)),Z.instanceColor.setUsage(Sh);let ne=B%3===0?z(l("fxi"+P,()=>a(F)),l("fxInk",()=>{let oe=new ft({color:329226,side:Un});return oe.onBeforeCompile=ve=>{ve.vertexShader=ve.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position;").replace("#include <project_vertex>","vec4 mvPosition = vec4(transformed, 1.); mat4 im = instanceMatrix; vec3 nn = normalize(mat3(modelViewMatrix) * (mat3(im) * normal)); mvPosition = modelViewMatrix * (im * mvPosition); mvPosition.xyz += nn * .05; gl_Position = projectionMatrix * mvPosition;")},oe}),!1):null;return{I:Z,K:ne,n:0}})()),C=90,D=Array.from({length:C},()=>[Math.random(),Math.random(),Math.random(),Math.random()]),U=0,I={rain:["drop",2,10476799,.016,.5,.016,-30,3],data:["drop",1,3528959,.05,.1,.02,-6,0],sand:["drop",2,14070904,.24,.02,.02,-1.2,13],ember:["rock",1,16742954,.055,.055,.055,3.4,.8],ash:["rock",1,16722517,.055,.055,.055,2.6,.8],gold:["drop",1,16576010,.06,.06,.012,1.5,.5],petal:["petal",0,16751334,.15,.17,.15,-1.7,1.4],spore:["ball",1,11560703,.06,.06,.06,1.2,.6]};function q(P,B,F,z){let Z=I[P]||I.spore;U+=z;let ne=N(Z[0],Z[1]),oe=24,ve=13,j=30;for(let ue=0;ue<C&&ne.n<Lf;ue++){let me=D[ue],Me=.6+.8*me[3],Y=(X,G)=>(X%G+G)%G,ge=B-oe/2+Y(me[0]*oe+U*Z[7]*Me-B,oe),Se=Y(me[1]*ve+U*Z[6]*Me,ve)-.4,O=F-j/2+Y(me[2]*j-F,j),k=Z[1]===2?0:U*(1+3*me[3])+ue,$=.7+.6*me[3],Q=Math.min(1,Math.min(Se+.4,ve-.4-Se)*1.2);b.set(ge+(Z[1]===2?0:Math.sin(U*1.3+ue)*.4),Se,O),v.set(k*.7,k,P==="rain"?.1:k*.5),Z[1]===2&&P!=="rain"&&v.set(0,0,0),T.setFromEuler(v),E.set(Z[3]*$,Z[4]*$,Z[5]*$).multiplyScalar(Math.max(.01,Q)),y.compose(b,T,E),K(ne,y,m.set(Z[2]).multiplyScalar(Z[1]===1?1.7:Z[1]===2?.55:1))}}function K(P,B,F){P.I.setMatrixAt(P.n,B),P.I.setColorAt(P.n,F),P.K&&P.K.setMatrixAt(P.n,B),P.n++}return{draw(P,B,F,z,Z){for(let ne in h)h[ne].n=0;for(let ne of P){let oe=N(ne[0],ne[1]);if(oe.n>=Lf)continue;b.set(t(ne[3]),e(ne[5])+s(ne[3],ne[4]),i(ne[4])),v.set(ne[10]||0,ne[9]||0,ne[11]||0),T.setFromEuler(v),E.set(Math.max(.001,e(ne[6])),Math.max(.001,e(ne[7])),Math.max(.001,e(ne[8]))),y.compose(b,T,E),m.copy(S[ne[2]]||(S[ne[2]]=new Be(ne[2])));let ve=ne[12]==null?1:ne[12];m.multiplyScalar(ne[1]===1?1.45:ne[1]===2?.8*ve:1),K(oe,y,m)}B&&q(B,F,z,Z);for(let ne in h){let{I:oe,K:ve,n:j}=h[ne];for(let ue of ve?[oe,ve]:[oe])ue.count=j,ue.visible=j>0,j&&(ue.instanceMatrix.needsUpdate=!0,ue.instanceColor&&(ue.instanceColor.needsUpdate=!0))}}}}var Fn=Math.PI*2,He=(n,e,t)=>new te(n,e,t);function g0({paint:n,neon:e,inkMat:t,inkOf:i,cvTex:s,once:r,cel:a}){let o=O=>{O=O.index?O.toNonIndexed():O;for(let k of Object.keys(O.attributes))["position","normal","uv"].includes(k)||O.deleteAttribute(k);return O.computeVertexNormals(),O},l=O=>(O=O.index?O.toNonIndexed():O,O),c=(O,k,$,Q=0,X=0,G=0,se=.07)=>{let ee=new fn,ae=O/2-se,re=k/2-se,pe=Math.min(ae,re)*.35;return[[-ae+pe,-re],[ae-pe,-re],[ae,-re+pe],[ae,re-pe],[ae-pe,re],[-ae+pe,re],[-ae,re-pe],[-ae,-re+pe]].forEach((Pe,$e)=>ee[$e?"lineTo":"moveTo"](...Pe)),ee.closePath(),o(new _n(ee,{depth:$-2*se,bevelEnabled:!0,bevelSize:se,bevelThickness:se,bevelSegments:1}).translate(Q,X,G-$/2+se))},d=(O,k,$,Q,X=18)=>l(new Vt(O,X,X>>1).translate(k,$,Q)),f=(O,k)=>new Ds(O.map($=>new we(...$)),k),u=(O,k,$)=>O.applyQuaternion(new Nn().setFromUnitVectors(He(0,1,0),k.clone().normalize())).translate($.x,$.y,$.z),p=(O,k,$,Q=$,X=8)=>{let G=k.clone().sub(O);return o(u(new It(Q,$,G.length(),X),G,O.clone().add(k).multiplyScalar(.5)))},g=(O,k,$,Q,X=14)=>o(u(new It(O*.86,O,k,X),$,Q));function _(O,k,$,Q=10,X=7,G=1){let se=new vi(O),ee=new Ln(se,Q,1,Math.max(X,10)),ae=ee.attributes.position,re=ee.attributes.uv,pe=He(0,0,0);for(let Pe=0;Pe<ae.count;Pe++){let $e=re.getX(Pe),le=k+($-k)*Math.pow($e,.9);se.getPointAt(Math.min(1,$e),pe),ae.setXYZ(Pe,pe.x+(ae.getX(Pe)-pe.x)*le*G,pe.y+(ae.getY(Pe)-pe.y)*le,pe.z+(ae.getZ(Pe)-pe.z)*le)}return ee.computeVertexNormals(),l(ee)}let x=()=>n(8558260,{metalness:.32,roughness:.34}),h=()=>n(12899044,{metalness:.5,roughness:.26}),y=()=>n(2898e3,{metalness:.5,roughness:.4}),T=()=>n(16569866,{metalness:.2,roughness:.4}),v=()=>r("mR",()=>e(16719685,1.35)),b=()=>r("mC",()=>e(3528959,1.7)),E=()=>r("mH",()=>new ft({color:new Be(3,3,3)})),m=(O,k)=>r("mb"+O,()=>{let $=new Map,Q=[];for(let[G,se,ee]of k())$.has(se)||$.set(se,[]),$.get(se).push(G),ee||Q.push(G);let X=[...$].map(([G,se])=>({g:Et(se),m:G}));return X.ink=Q.length?i(Et(Q)):null,X});function S(O,k,$=0,Q=0,X=0){let G=new Xe;G.position.set($,Q,X);for(let se of O){let ee=new ze(se.g,se.m);ee.castShadow=!se.m.isMeshBasicMaterial,ee.receiveShadow=ee.castShadow,ee.userData.m=se.m,G.add(ee)}return O.ink&&G.add(new ze(O.ink,t)),k.add(G),G}let N={};N[0]=()=>{let O=new Xe,k=new Xe;O.add(k);let $=(G,se,ee,ae)=>{let re=new Vt(1,9,7,0,Fn,0,Math.PI*.5);return re.scale(1.5*ee,.98*ee,1.3*ee).translate(0,ae,0),re};S(m("crab",()=>{let G=[],se=(ee,ae,re,pe)=>{let Pe=o($(0,0,ee,ae)),$e=Pe.attributes.position;for(let le=0;le<$e.count;le++)$e.setX(le,Math.max(re,Math.min(pe,$e.getX(le))));return o(Pe)};G.push([se(.95,1.32,-9,9),y()],[se(1.03,1.32,-.36,.36),x()],[se(1,1.32,.46,9),x()],[se(1,1.32,-9,-.46),x()]),G.push([o(f([[0,.78],[.75,.8],[1.26,1.08],[1.32,1.3],[0,1.34]],12).scale(1.12,1,1)),y()]),G.push([c(.62,.16,.5,0,2.3,.1),h()],[c(.4,.06,.12,0,2.4,.2,.02),b(),1],[c(.4,.06,.12,0,2.4,-.02,.02),b(),1]);for(let ee of[-1,1])G.push([c(.66,.78,1.1,ee*1.5,1.62,.1,.12),x()],[c(.2,.5,.72,ee*1.86,1.62,.12,.06),h()],[d(.17,ee*1.5,1.66,.68),v(),1],[g(.25,.1,He(0,0,1),He(ee*1.5,1.66,.65)),y()],[c(.34,.07,.5,ee*.92,2.13,.05,.02).rotateZ(0),T()]);for(let[ee,ae,re]of[[0,1.66,.19],[-.4,1.4,.23],[.4,1.4,.23]])G.push([g(re+.09,.2,He(ee*.35,.25,1),He(ee,ae,1.18-(ae-1.4)*.5)),y()],[d(re,ee*1.03,ae+.02,1.25-(ae-1.4)*.5),v(),1]);for(let ee of[-1,1])G.push([_([He(ee*.26,1.06,1.12),He(ee*.36,.84,1.42),He(ee*.1,.6,1.5)],.13,.03,6,6),h()]);return G}),k);let Q=[];for(let G of[-1,1])for(let se of[0,1,2]){let ee=[.55,-.15,-.8][se],ae=S(m("leg"+G+se,()=>{let re=He(0,0,0),pe=He(G*.82,.42,[.32,0,-.35][se]),Pe=He(G*1.24,-1.12,[.55,0,-.6][se]),$e=[[p(re,pe,.2,.17),y()],[d(.25,pe.x,pe.y,pe.z,10),h()]];return $e.push([_([pe,pe.clone().lerp(Pe,.42).add(He(G*.26,.1,0)),Pe],.3,.03,8,6,.8),x()],[c(.1,.42,.14,pe.x+G*.32,pe.y-.42,pe.z,.03),T()]),$e}),O,G*1.18,1.14,ee);ae.userData.s=G,ae.userData.p=(se+(G>0?1:0))%2,Q.push(ae)}let X=[-1,1].map(G=>{let se=S(m("arm"+G,()=>[[p(He(0,0,0),He(G*.34,.05,.62),.19,.17),y()],[d(.24,G*.34,.05,.62,10),h()],[_([He(G*.34,.05,.6),He(G*.42,.02,1),He(G*.16,0,1.3)],.34,.24,6,7),x()],[_([He(G*.3,0,1.2),He(G*.38,0,1.62),He(G*-.1,0,2.02)],.26,.03,8,6),h()]]),O,G*.86,.98,.75),ee=S(m("jaw"+G,()=>[[_([He(0,0,0),He(G*-.34,0,.34),He(G*-.22,0,.82)],.2,.03,8,6),h()]]),se,G*.12,0,1.18);return{A:se,J:ee,s:G}});return{root:O,step(G,se){let ee=Math.min(1,se.v/60),ae=G*(6+ee*9);k.position.y=.05*Math.sin(ae*2)*(.4+ee),k.rotation.z=.05*Math.sin(ae)*ee,Q.forEach(re=>{let pe=Math.sin(ae+re.userData.p*Math.PI);re.rotation.z=re.userData.s*Math.max(0,pe)*.3*(.18+ee),re.rotation.y=Math.cos(ae+re.userData.p*Math.PI)*.26*ee});for(let re of X){let pe=Math.pow(Math.max(0,Math.sin(G*3.2+re.s)),6);re.J.rotation.y=re.s*(-.34+.42*pe),re.A.rotation.y=re.s*.12*Math.sin(G*1.6),re.A.rotation.x=-.12-.1*Math.sin(G*2.1+re.s)}}}},N[2]=()=>{let O=new Xe,k=new Xe;O.add(k);let $=1.62,Q=$+.34,X=ee=>ee.rotateZ(-Math.PI/2),G=S(m("wheel",()=>{let ee=[];ee.push([o(X(f([[1.1,-.62],[1.42,-.62],[$,-.42],[$,.42],[1.42,.62],[1.1,.62],[1.1,-.62]].reverse(),22))),y()]);for(let ae=0;ae<22;ae++)ee.push([c(1.02,.12,.26,0,$+.02,0,.03).rotateX(ae/22*Fn),x()]);for(let ae of[-1,1]){let re=[[0,ae*.5],[.55,ae*.62],[.98,ae*.5],[1.14,ae*.46],[1.14,ae*.3],[0,ae*.3]];ee.push([o(X(f(ae>0?re.reverse():re,18))),x()]),ee.push([X(new Wt(1.2,.085,6,30).rotateX(Math.PI/2).translate(0,ae*.58,0)).toNonIndexed(),h()]);for(let pe=0;pe<6;pe++)ee.push([c(.08,.34,.2,ae*.6,.8,0,.02).rotateX(pe/6*Fn),pe%2?v():T(),pe%2]),ee.push([g(.07,.1,He(ae,0,0),He(ae*.6,.86,0),6).rotateX((pe+.5)/6*Fn),h()])}for(let[ae,re,pe]of[[-.36,0,11],[0,.5,11],[.36,0,11]])for(let Pe=0;Pe<pe;Pe++)ee.push([o(new oi(.17,.46,7).translate(ae,$+.26,0).rotateX((Pe+re)/pe*Fn)),h()]);return ee}),k,0,Q,0);S(m("pods",()=>{let ee=[[p(He(-1.05,0,0),He(1.05,0,0),.2,.2,10),y()]];for(let ae of[-1,1])ee.push([c(.5,.56,1.1,ae*1.18,0,.1,.1),x()],[c(.08,.26,.5,ae*1.45,.04,0,.02),v(),1],[c(.3,.08,.6,ae*1.18,.3,.1,.03),T()]),ee.push([p(He(ae*1.18,0,.6),He(ae*1.18,0,1.16),.2,.2,8),h()],[g(.13,.03,He(0,0,1),He(ae*1.18,0,1.18),8),v(),1]);return ee}),k,0,Q,0);let se=0;return{root:O,step(ee,ae,re){se+=re*(ae.v>25?ae.v/22.8/$:2.2),G.rotation.x=se;let pe=ae.v>60?0:1;k.rotation.z=.07*Math.sin(ee*2.3)*pe,k.position.y=Math.abs(Math.sin(ee*17))*.05}}};let C=()=>r("veins",()=>s(512,256,O=>{let k=O.createLinearGradient(0,0,0,256);k.addColorStop(0,"#2a6fd0"),k.addColorStop(.3,"#2b2f8c"),k.addColorStop(1,"#3a1f78"),O.fillStyle=k,O.fillRect(0,0,512,256),O.lineCap=O.lineJoin="round";for(let[$,Q]of[[24,"rgba(53,216,255,.28)"],[12,"#35d8ff"],[4,"#eaffff"]]){O.lineWidth=$,O.strokeStyle=Q;for(let X=0;X<8;X++){let G=X*64+32;O.beginPath(),O.moveTo(G,70),O.bezierCurveTo(G+26,96,G-24,118,G+6,150),O.stroke(),O.beginPath(),O.moveTo(G+32,118),O.lineTo(G+32+(X%2?9:-9),146),O.stroke()}O.beginPath();for(let X=0;X<=32;X++)O[X?"lineTo":"moveTo"](X*16,200+(X%2?10:-10));O.stroke()}})),D={value:0},U=O=>{let k=O.clone(),$=O.onBeforeCompile;return k.onBeforeCompile=Q=>{$&&$(Q),Q.uniforms.sw=D,Q.vertexShader=`uniform float sw;
`+Q.vertexShader.replace(/#include <begin_vertex>|vec3 transformed = position \+ normal \* iw;/,X=>X+`
{ float k = max(0., -position.y), a = atan(position.z, position.x); transformed.x += sin(sw * 3.2 + position.y * 2.1 + a * 2.) * k * .16; transformed.z += cos(sw * 2.7 + position.y * 2.4 + a * 3.) * k * .16; }`)},k.customProgramCacheKey=()=>"sway"+(O===t),k};N[5]=()=>{let O=new Xe,k=new Xe;O.add(k);let $=S(r("mbbell",()=>{let G=f([[1.42,-.06],[1.62,.02],[1.66,.2],[1.55,.62],[1.24,1.06],[.78,1.36],[.36,1.48],[0,1.5]],32),se=r("bellM",()=>a(new Kt({map:C(),emissive:16777215,emissiveMap:C(),emissiveIntensity:.55,metalness:.25,roughness:.16,envMapIntensity:1.5}))),ee=[{g:G,m:se}];return ee.ink=i(G),ee}),k);S(m("jelly",()=>{let G=[[o(f([[0,-.34],[.8,-.34],[1.3,-.2],[1.5,.02],[0,.04]],18)),y()],[d(.42,0,1.44,0).scale(1,1,1),b(),1],[new Wt(.48,.09,8,24).rotateX(Math.PI/2).translate(0,1.47,0).toNonIndexed(),h()]];for(let se=0;se<6;se++){let ee=se/6*Fn+Math.PI/2,ae=He(Math.cos(ee),-.12,Math.sin(ee));G.push([g(.33,.36,ae,ae.clone().multiplyScalar(1.56),12),x()],[d(.22,ae.x*1.72,ae.y*1.7,ae.z*1.72),v(),1])}return G}),k);let Q=r("mbcables",()=>{let G=[[],[],[]],se=[];for(let ae=0;ae<9;ae++){let re=ae/9*Fn+.2,pe=ae%3?.95:.5,Pe=1.5+ae*7%4*.22,$e=Math.cos(re),le=Math.sin(re),jt=He($e*pe*1.55,-Pe,le*pe*1.55);G[ae%3].push(_([He($e*pe,-.25,le*pe),He($e*pe*1.05,-Pe*.5,le*pe*1.05),jt],.12,.06,9,6)),se.push(_([jt,jt.clone().add(He($e*.05,-.36,le*.05))],.15,.02,3,6))}let ee=[[G[0],U(h())],[G[1],U(T())],[G[2],U(x())],[se,U(v())]].map(([ae,re])=>({g:Et(ae),m:re}));return ee.ink=i(Et([...G.flat(),...se])),ee.inkM=U(t),ee}),X=S(Q,k);return X.children[X.children.length-1].material=Q.inkM,{root:O,step(G,se){D.value=G;let ee=Math.sin(G*3.4);k.position.y=2.45+.16*Math.sin(G*1.9),$.scale.set(1-.05*ee,1+.07*ee,1-.05*ee),k.rotation.x=Math.min(.35,se.v/900),k.rotation.z=.06*Math.sin(G*1.3)}}};let I=()=>n(8677082,{metalness:.45,roughness:.22}),q=()=>n(4404606,{metalness:.4,roughness:.3}),K=()=>n(15655622,{metalness:.05,roughness:.5}),P=()=>n(3124882,{metalness:.15,roughness:.32}),B=()=>n(1333327,{metalness:.2,roughness:.4}),F=()=>n(5857418,{metalness:.1,roughness:.7}),z=()=>n(2961748,{metalness:.1,roughness:.75}),Z=()=>r("mV",()=>e(12078591,1.7)),ne=()=>r("mT",()=>e(3014600,1.35)),oe=()=>r("mP",()=>e(16734400,1.6)),ve=(O,k,$,Q,X,G,se,ee=14)=>l(new Vt(O,ee,ee>>1).scale(k,$,Q).translate(X,G,se)),j=(O,k,$,Q,X,G,se)=>Et([o(new It(0,O,k*.35,6).translate(0,k*.82,0)),o(new It(O,O*.7,k*.65,6).translate(0,k*.325,0))]).rotateX($).rotateZ(Q).translate(X,G,se),ue=(O,k,$,Q,X,G)=>()=>m(O,()=>[[_(k.slice(0,2).concat([k[1].clone().lerp(k[2],.1)]),$,$*.8,6,6),G()],[d($*1.15,k[1].x,k[1].y,k[1].z,8),X()],[_([k[1],k[1].clone().lerp(k[2],.5).add(He(Math.sign(k[1].x)*.12,.05,0)),k[2]],$*.95,Q,7,6),X()]]),me=(O,k,$,Q)=>O.forEach(X=>{let G=Math.sin(k+X.userData.p*Math.PI);X.rotation.z=X.userData.s*Math.max(0,G)*.34*$,X.rotation.y=X.userData.s*Math.cos(k+X.userData.p*Math.PI)*.36*Q}),Me=(O,k,$,Q,X,G,se,ee)=>{let ae=new Sr(O,1),re=ae.attributes.position;for(let pe=0;pe<re.count;pe++){let Pe=re.getX(pe),$e=re.getY(pe),le=re.getZ(pe),jt=1+.13*Math.sin(Pe*5.1+ee)*Math.cos($e*4.3+le*3.7+ee);re.setXYZ(pe,Pe*jt,$e*jt,le*jt)}return o(ae.scale(X,G,se).translate(k,$,Q))},Y=()=>r("iris",()=>s(512,256,O=>{O.fillStyle="#efe6ff",O.fillRect(0,0,512,256);let k=128,$=128;O.strokeStyle="rgba(190,80,255,.55)",O.lineWidth=3;for(let X=0;X<26;X++){let G=X/26*Fn;O.beginPath(),O.moveTo(k+Math.cos(G)*62,$+Math.sin(G)*62),O.quadraticCurveTo(k+Math.cos(G+.2)*90,$+Math.sin(G+.2)*90,k+Math.cos(G-.1)*(105+X%3*14),$+Math.sin(G-.1)*(105+X%3*14)),O.stroke()}let Q=O.createRadialGradient(k,$,8,k,$,64);Q.addColorStop(0,"#ffffff"),Q.addColorStop(.3,"#ff8be0"),Q.addColorStop(.62,"#a63dff"),Q.addColorStop(1,"#2a1260"),O.fillStyle=Q,O.beginPath(),O.arc(k,$,64,0,Fn),O.fill(),O.strokeStyle="#160a34",O.lineWidth=7,O.stroke(),O.lineWidth=2,O.strokeStyle="rgba(255,255,255,.5)";for(let X=0;X<30;X++){let G=X/30*Fn;O.beginPath(),O.moveTo(k+Math.cos(G)*26,$+Math.sin(G)*26),O.lineTo(k+Math.cos(G)*56,$+Math.sin(G)*56),O.stroke()}O.fillStyle="#0a0416",O.beginPath(),O.ellipse(k,$,11,38,0,0,Fn),O.fill(),O.fillStyle="#fff",O.beginPath(),O.arc(k-20,$-24,9,0,Fn),O.fill()})),ge=()=>r("mbeye",()=>{let O=new Vt(1.16,28,18),k=r("eyeM",()=>a(new Kt({map:Y(),emissive:16777215,emissiveMap:Y(),emissiveIntensity:.38,roughness:.08,metalness:0,envMapIntensity:1.4}))),$=[{g:O,m:k}];return $.ink=i(O),$});N[1]=()=>{let O=new Xe,k=new Xe;O.add(k);let $=S(ge(),k),Q=ae=>S(m("lid"+ae,()=>{let re=new Vt(1.27,20,6,0,Fn,0,Math.PI*.42);ae<0&&re.rotateX(Math.PI);let pe=[[o(re),I()]];for(let Pe=0;Pe<5;Pe++){let $e=(Pe-2)*.5,le=1.16;pe.push([_([He(Math.sin($e)*le*.7,ae*.86,Math.cos($e)*le*.55-.25),He(Math.sin($e)*le*1,ae*1.3,-.35),He(Math.sin($e)*le*1.25,ae*(1.7-Math.abs($e)*.35),-.95)],.17,.02,6,6),Pe%2?K():q()])}return pe}),k),X=Q(1),G=Q(-1);S(m("eyeback",()=>{let ae=[[ve(1.22,1,1,.8,0,0,-.36),q()]];for(let re of[-1,1])ae.push([_([He(re*1,0,-.3),He(re*1.6,.25,-.5),He(re*2.05,.05,.1)],.24,.03,8,6),I()],[d(.13,re*1.24,.1,.02,8),Z(),1]);return ae}),k);let se=r("mbeyet",()=>{let ae=[[],[]];for(let pe=0;pe<6;pe++){let Pe=pe/6*Fn,$e=Math.cos(Pe)*.5,le=Math.sin(Pe)*.4-.4;ae[pe%2].push(_([He($e,-.9,le),He($e*1.3,-1.5,le*1.2),He($e*1.6,-2.1-pe%3*.16,le*1.5)],.13,.02,8,6))}let re=[[ae[0],U(I())],[ae[1],U(Z())]].map(([pe,Pe])=>({g:Et(pe),m:Pe}));return re.ink=i(Et(ae.flat())),re.inkM=U(t),re}),ee=S(se,k);return ee.children[ee.children.length-1].material=se.inkM,{root:O,step(ae,re){D.value=ae,k.position.y=2.5+.18*Math.sin(ae*2);let pe=Math.pow(Math.max(0,Math.sin(ae*1.35)),40),Pe=Math.min(1,re.v/260);X.rotation.x=-.5+pe*.75+Pe*.3,G.rotation.x=.5-pe*.75-Pe*.3;let $e=Math.floor(ae*.8);$.rotation.y=.28*Math.sin($e*12.9)*(1-Pe),$.rotation.x=-.24+.14*Math.sin($e*7.7),k.rotation.z=.08*Math.sin(ae*1.4)}}},N[3]=()=>{let O=new Xe,k=[],$=X=>m("lar"+X,()=>{let G=[.98,1.08,1,.84,.62][X],se=[[ve(G,1.08,.86,.74,0,0,0,18),X%2?P():B()]];for(let ee of[-1,1])se.push([d(.15*G+.04,ee*G*.98,.12,.12,8),ne(),1],[_([He(ee*G*.8,-.35,0),He(ee*G*1.2,-.5,.05),He(ee*G*1.3,-.82*G,.1)],.15,.04,5,5),B()]);return se.push([_([He(0,G*.7,.1),He(0,G*1.15,-.12),He(0,G*1.42,-.5)],.24,.02,6,6),oe(),0]),se}),Q=m("larf",()=>{let X=[];for(let[G,se]of[[-.62,.95],[-.22,1.25],[.22,1.25],[.62,.95]])X.push([_([He(G*.7,.4,.5),He(G,se*.8,.75),He(G*1.25,se,1)],.1,.07,6,6),P()],[d(.21,G*1.28,se+.08,1.05,10),ne(),1]);return X.push([ve(.34,1.5,.6,.6,0,-.1,.72),B()],[c(.5,.09,.1,0,-.1,.93,.03),oe(),1]),X});for(let X=0;X<5;X++){let G=S($(X),O,0,.95,1.1-X*.78);X||S(Q,G),k.push(G)}return{root:O,step(X,G){let se=.5+Math.min(1,G.v/80)*.9;k.forEach((ee,ae)=>{let re=Math.sin(X*5.5+ae*1.15);ee.position.y=.9-ae*.05+.13*se*re,ee.position.x=.12*se*Math.sin(X*2.6+ae*.9),ee.scale.set(1-.05*re*se,1+.09*re*se,1+.12*se*Math.cos(X*5.5+ae*1.15))})}}},N[4]=()=>{let O=new Xe,k=new Xe;O.add(k),S(m("btl",()=>{let se=[[ve(1,1.18,.62,1.35,0,1,-.35,18),q()],[ve(.82,1.15,.72,.7,0,1.12,.92,16),I()],[g(.5,.34,He(0,.12,1),He(0,1.18,1.46),9),K()]];for(let ee of[-1,1])se.push([d(.2,ee*.66,1.32,1.3,10),oe(),1],[_([He(ee*.5,.95,1.35),He(ee*1,.8,1.8),He(ee*.62,.72,2.3)],.2,.03,8,6),K()],[ve(.5,1.2,.06,2,ee*.55,1.5,-.5,10),Z(),1]);return se}),k);let $=S(m("drl",()=>{let se=[[o(new oi(.42,1.7,9).rotateX(Math.PI/2).translate(0,0,.85)),K()]],ee=[];for(let ae=0;ae<=26;ae++){let re=ae/26,pe=re*Fn*2.6,Pe=.46*(1-re)+.02;ee.push(He(Math.cos(pe)*Pe,Math.sin(pe)*Pe,.05+re*1.6))}return se.push([_(ee,.1,.03,48,5),oe()]),se}),k,0,1.2,1.55);$.rotation.order="YXZ",$.rotation.x=-.12;let Q=[-1,1].map(se=>{let ee=S(m("ely"+se,()=>{let ae=new Vt(1,14,8,se>0?Math.PI*.5:-Math.PI*.5,Math.PI,0,Math.PI*.55).scale(1.3,.86,1.55).translate(0,0,-.95),re=[[o(ae),I()]];for(let pe of[-.25,-.95,-1.6])re.push([ve(.17,1,.45,1,se*.66,.68-Math.abs(pe+.9)*.16,pe,8),ne(),1]);return re}),k,se*.05,.98,.55);return ee.userData.x=se,ee}),X=[];for(let se of[-1,1])for(let ee of[0,1,2]){let ae=S(ue("btleg"+se+ee,[He(0,0,0),He(se*.75,.32,[.4,0,-.4][ee]),He(se*1.2,-.92,[.7,.05,-.75][ee])],.17,.03,I,q)(),O,se*.95,.92,[.75,-.1,-.9][ee]);ae.userData.s=se,ae.userData.p=(ee+(se>0?1:0))%2,X.push(ae)}let G=0;return{root:O,step(se,ee,ae){let re=Math.min(1,ee.v/160);G+=ae*(4+re*26),$.rotation.z=G;let pe=se*(7+re*12);me(X,pe,.25+re,re),k.position.y=.05*Math.sin(pe*2)+re*.12;for(let Pe of Q)Pe.rotation.z=-Pe.userData.x*(.03+re*.42+re*.1*Math.sin(se*46)),Pe.rotation.y=Pe.userData.x*re*-.3}}},N[6]=()=>{let O=new Xe;S(m("podroot",()=>{let X=[[o(f([[0,.98],[.62,.95],[.92,.62],[.72,.2],[0,.12]].reverse(),9)),B()]];for(let G=0;G<7;G++){let se=G/7*Fn+.2,ee=1.75+G*5%3*.24,ae=Math.cos(se),re=Math.sin(se);X.push([_([He(ae*.5,.62,re*.5),He(ae*1.15,.6,re*1.15),He(Math.cos(se+.24)*ee,.08,Math.sin(se+.24)*ee)],.3,.04,8,6),G%2?P():B()]),G%2&&X.push([d(.13,ae*1.12,.8,re*1.12,8),oe(),1])}return X}),O);let k=new Xe;k.position.y=1.15,O.add(k),S(m("podneck",()=>[[_([He(0,-.35,0),He(0,.2,-.12),He(0,.6,.1)],.55,.46,6,9),P()],[ve(.78,1,.86,1,0,.82,.12,14),B()]]),k);let $=S(m("podseed",()=>[[ve(.52,1,1,1,0,0,0,14),oe(),1]]),k,0,1.2,.5),Q=[];for(let X=0;X<6;X++){let G=new Xe;G.position.set(0,1,.32),G.rotation.set(.72,0,0),k.add(G);let se=new Xe;se.rotation.y=X/6*Fn,G.add(se);let ee=S(m("petal"+X%2,()=>{let ae=new fn;ae.moveTo(-.3,0),ae.quadraticCurveTo(-.62,.75,0,1.62),ae.quadraticCurveTo(.62,.75,.3,0);let re=new _n(ae,{depth:.1,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1,curveSegments:6}),pe=re.attributes.position;for(let Pe=0;Pe<pe.count;Pe++)pe.setZ(Pe,pe.getZ(Pe)+.42*Math.sin(Math.min(1,pe.getY(Pe)/1.62)*Math.PI)-Math.abs(pe.getX(Pe))*.4);return[[o(re),X%2?I():P()],[_([He(0,.15,-.04),He(0,.8,.36),He(0,1.4,.06)],.06,.03,6,5),ne(),1]]}),se,0,0,.5);Q.push(ee)}return{root:O,step(X){let G=.5+.5*Math.sin(X*2.2),se=.12+.62*G*G;Q.forEach((ae,re)=>{ae.rotation.x=se+.05*Math.sin(X*5+re)});let ee=.75+.35*G;$.scale.setScalar(ee),k.rotation.x=.1+.08*Math.sin(X*2.2+1),k.rotation.z=.1*Math.sin(X*1.2)}}},N[7]=()=>{let O=new Xe,k=new Xe;O.add(k),S(m("hnd",()=>{let se=[[_([He(0,1.35,1),He(0,1.62,.2),He(0,1.42,-.7),He(0,1.3,-1.45)],.74,.34,12,9,.9),q()],[ve(.8,1.02,.9,.85,0,1.45,.62,14),I()]];for(let ee=0;ee<6;ee++){let ae=.95-ee*.45,re=[.62,.95,1.05,.85,.62,.42][ee],pe=1.95-Math.abs(ee-1.5)*.09;se.push([_([He(0,pe-.2,ae),He(0,pe+re*.55,ae-.22),He(0,pe+re,ae-.72)],.2,.02,6,5),ee%2?K():Z(),ee%2?0:1])}for(let ee of[-1,1])for(let ae of[.55,.1,-.35])se.push([c(.06,.34,.12,ee*.78-ee*Math.abs(ae-.4)*.16,1.5,ae,.02),ne(),1]);return se}),k);let $=S(m("hhd",()=>{let se=[[_([He(0,0,-.1),He(0,.16,.5),He(0,-.06,1.35)],.5,.2,9,8,1.1),I()],[_([He(0,.32,.05),He(0,.42,.55),He(0,.16,1.36)],.26,.1,8,6,1.5),K()]];for(let ee of[-1,1])se.push([_([He(ee*.36,.3,.1),He(ee*.7,.62,-.3),He(ee*.62,.95,-.95)],.17,.02,8,6),K()],[ve(.13,.7,.8,1.7,ee*.4,.2,.55,8),oe(),1],[ve(.09,.7,.8,1.6,ee*.34,.14,.95,8),oe(),1]);return se}),k,0,1.5,1.05),Q=S(m("hjw",()=>[[_([He(0,0,0),He(0,-.08,.5),He(0,.02,1.1)],.28,.08,7,6,1.3),q()]]),$,0,-.26,.15),X=S(m("htl",()=>[[_([He(0,0,0),He(0,.4,-.7),He(0,1,-1.1),He(0,1.5,-.95)],.24,.05,12,6),I()],[_([He(0,1.4,-1),He(0,1.8,-.75),He(0,1.86,-.3)],.2,.02,6,5),oe(),1]]),k,0,1.32,-1.4),G=[];for(let se of[-1,1])for(let ee of[0,1,2]){let ae=S(ue("hleg"+se+ee,[He(0,0,0),He(se*.62,.25,[.5,-.1,-.5][ee]),He(se*.95,-1.38,[.55,.05,-.35][ee])],.22,.05,I,q)(),O,se*.52,1.38,[.8,-.1,-1.05][ee]);ae.userData.s=se,ae.userData.p=(ee+(se>0?1:0))%2,G.push(ae)}return{root:O,step(se,ee){let ae=Math.min(1,ee.v/150),re=se*(5+ae*13);me(G,re,.2+ae,.15+ae*1.2),k.position.y=.07*Math.sin(re*2)*(.4+ae),k.rotation.x=.05*Math.sin(re)*ae,$.rotation.x=.08*Math.sin(se*2.3)+ae*.16,Q.rotation.x=.1+.2*Math.max(0,Math.sin(se*2.8))+ae*.18,X.rotation.y=.45*Math.sin(se*3.1)}}},N[8]=()=>{let O=new Xe,k=new Xe;O.add(k),S(m("rck",()=>{let X=[[Me(1.25,0,1.28,-.15,1.28,.78,1.16,1),F()],[Me(.9,0,.92,-.1,1.5,.66,1.4,4),z()]];for(let G of[-1,1])X.push([Me(.62,G*1.38,1.42,.35,1,.9,1.1,G+3),F()],[_([He(G*1,.98,1.1),He(G*1.2,.9,1.6),He(G*.8,.7,2)],.27,.04,7,5),K()]);return[[0,1.5,0,-.12,0,-.1,.36],[.55,1.15,.45,.02,.5,.1,.27],[-.55,1.25,-.45,.02,-.5,.12,.29],[.3,.95,.2,-.65,.3,-.7,.24],[-.32,1,-.25,-.7,-.3,-.72,.25],[.05,.75,0,.6,0,.6,.2],[.98,.7,.85,.1,.95,-.2,.18],[-.98,.75,-.85,.1,-.95,-.2,.18]].forEach(([G,se,ee,ae,,re,pe],Pe)=>X.push([j(pe,se,ae*.9,-ee*.75,G,1.85-Math.abs(G)*.18,re),Pe%3===1?ne():Pe%3?Z():oe()])),X}),k);let $=S(m("rckh",()=>[[Me(.62,0,0,.1,1.15,.82,1,7),F()],[c(.86,.13,.14,0,.08,.7,.04),oe(),1],[c(1.02,.3,.3,0,.3,.5,.08),z()]]),k,0,1,1.25),Q=[];for(let X of[-1,1])for(let G of[0,1]){let se=S(m("rckl"+X+G,()=>[[Me(.44,X*.2,-.3,0,1,1.25,1,X+G),z()],[Me(.42,X*.28,-.74,.08,1.2,.62,1.3,X+G+2),F()]]),O,X*1.05,1,G?-.95:.8);se.userData.s=X,se.userData.p=(G+(X>0?1:0))%2,Q.push(se)}return{root:O,step(X,G){let se=Math.min(1,G.v/60),ee=X*(3+se*5);Q.forEach(ae=>{let re=Math.sin(ee+ae.userData.p*Math.PI);ae.position.y=1+Math.max(0,re)*.3*(.12+se),ae.rotation.x=-.3*Math.cos(ee+ae.userData.p*Math.PI)*se}),k.position.y=.05*Math.sin(ee*2)*(.5+se)+.02*Math.sin(X*2),k.rotation.z=.06*Math.sin(ee)*se,$.rotation.y=.25*Math.sin(X*1.1)}}};let Se={};return{kit:{horn:_,gem:j,rough:Me,ball:d,bake:m,put:S,eyeB:ge},has:O=>!!N[O],take(O){let k=(Se[O]||(Se[O]=[])).pop()||N[O]();return k.all||(k.all=[],k.root.traverse($=>{$.isMesh&&$.userData.m&&($.userData.m=$.material,k.all.push($))})),k.yaw=null,k},give(O,k){Se[O].push(k)},step(O,k,$,Q){O.yaw==null&&(O.yaw=Q.dir||0);let X=(Q.dir==null?0:Q.dir-O.yaw)%Fn;if(X>Math.PI&&(X-=Fn),X<-Math.PI&&(X+=Fn),O.yaw+=X*(1-Math.exp(-$*9)),O.root.rotation.y=O.yaw,O.step(k+(O.ph||(O.ph=Math.random()*9)),Q,$),O.hot!==Q.flash){O.hot=Q.flash;for(let G of O.all)G.material=Q.flash?E():G.userData.m}}}}var sr=Math.PI*2,ei=(n,e,t)=>new te(n,e,t),Zi=(n,e,t)=>ei(Math.cos(e)*n,t,Math.sin(e)*n),Bh=n=>()=>(n=(n*16807+11)%2147483647)/2147483647,Oh=n=>{let e=7;for(let t of n)e=(e*31+t.charCodeAt(0))%999983;return e+1};function x0({paint:n,neon:e,once:t,kit:i}){let{horn:s,gem:r,rough:a,ball:o,bake:l,put:c,eyeB:d}=i,f=()=>n(15655622,{metalness:.05,roughness:.5}),u=()=>n(4864658,{metalness:.75,roughness:.16}),p=()=>n(4143724,{metalness:.15,roughness:.7}),g=()=>n(3877490,{metalness:.3,roughness:.3}),_=()=>n(2064240,{metalness:.2,roughness:.35}),x=(D,U=1.6)=>t("bg"+D+U,()=>e(D,U)),h={hunter:[6,.72,.42,.13,.55,0],guardian:[5,.5,.2,.3,.3,1],mechcat:[5,.7,.3,.17,.75,0],cactus:[12,.62,.5,.1,.05,0],erin:[4,.55,.22,.34,.25,1],jack:[7,.62,.3,.14,.7,0],chihaya:[6,.6,.36,.12,.2,0],arashi:[6,.74,.46,.14,.8,0],arin:[5,.6,.55,.15,.65,0]};function y(D,U,I){return l("wild"+D+(I?"B":""),()=>{let[q,K,P,B,F,z]=h[D]||[7,.6,.34,.15,.5,0],Z=Bh(Oh(D)),ne=[],oe=n(new Be(I?9049136:U).lerp(new Be(I?2752528:1862226),.45).getHex(),{metalness:.25,roughness:.28}),ve=x(I?16719685:6160296,1.35);for(let ue=0;ue<q;ue++){let me=(ue+Z()*.35)/q*sr,Me=.78+Z()*.4,Y=K*Me,ge=F*Me;ne.push([s([Zi(.86,me,1.52),Zi(1.12+Y*.35,me-ge*.28,1.6+P*Me),Zi(1.12+Y,me-ge,1.62+P*Me*.55)],B*(.85+Z()*.3),.02,9,z?5:7,1),ue%3===1?f():oe]);let Se=me+Math.PI/q,O=.98+Z()*.12;ne.push([o(.07+Z()*.045,Math.cos(Se)*O,1.66,Math.sin(Se)*O,8),ve,1])}let j=[];for(let ue=0;ue<=40;ue++){let me=ue/40*sr;j.push(Zi(.8+.07*Math.sin(me*q),me,1.64+.05*Math.cos(me*q*1.5)))}return ne.push([s(j,.06,.06,60,5),n(3121012,{metalness:.1,roughness:.4})]),ne})}function T(D,U){return l("void"+D+(U?"B":""),()=>{let I=Bh(Oh(D)+77),q=4+Math.floor(I()*3),K=[],P=x(U?16719685:[12999935,16734400,7321343][Oh(D)%3],1.7);for(let B=0;B<q;B++){let F=(B+I()*.4)/q*sr,z=1.36+I()*.22,Z=.62+I()*.5,ne=1.78+I()*.25,oe=.15+I()*.08,ve=1.15+I()*.3,j=new Ut().makeRotationY(-F).multiply(new Ut().makeTranslation(z,ne,0)).multiply(new Ut().makeRotationX(ve)),ue=(me,Me)=>K.push([me.applyMatrix4(j),Me,Me===P?1:0]);ue(s([ei(0,Z*.42,0),ei(oe*.55,Z*.02,oe*.3),ei(oe*.3,-Z*.5,oe*.2),ei(-oe*.5,-Z*.95,0)],oe*1.05,.012,14,12),u()),ue(o(oe*1.03,0,Z*.42,0),u()),ue(s([ei(oe*.5,Z*.36,oe*.5),ei(oe*1.1,-Z*.05,oe*.5),ei(oe*.6,-Z*.5,oe*.3)],oe*.5,.01,10,10),n(9268202,{metalness:.5,roughness:.15})),ue(new It(.02,.035,Z*.5,8).toNonIndexed().translate(oe*.9,0,0),P),ue(o(.05,0,-Z*.62,0,6),P)}return K})}function v(D,U){if(D.fac==="wild"){let I=c(y(D.c,D.color,D.boss),U.cg);I.children[0].onBeforeRender=()=>{let q=Math.sin(performance.now()/420),K=1+.035*q;I.scale.set(K,1,K),I.position.y=.02*q}}if(D.fac==="void"){let I=c(T(D.c,D.boss),U.pg),q=c(d(),U.pic,0,.02,.92),K=Oh(D.c),P=()=>{let F=performance.now()/1e3+K%9;I.rotation.y=-F*.8,I.position.y=.05*Math.sin(F*2.1);let z=Math.floor(F*.9),Z=Math.pow(Math.max(0,Math.sin(F*1.7)),60);q.rotation.set(-.8+.16*Math.sin(z*7.3),.5*Math.sin(z*12.9),0),q.scale.set(.3,.3*(1-.85*Z),.3)};P(),I.children[0].onBeforeRender=P;let B=new ze(t("eyerim",()=>new Wt(.345,.06,7,20).rotateX(-.8)),n(D.boss?5900834:3877490,{metalness:.6,roughness:.2}));B.position.copy(q.position),U.pic.add(B)}}let b=(D,U,I,q,K)=>{let P=c(d(),D,U,I,q);P.scale.setScalar(K);let B=ei(),F=Math.abs(U*7+q);return P.children.forEach(z=>{z.castShadow=z.receiveShadow=!1}),P.children[0].onBeforeRender=(z,Z,ne)=>{let oe=performance.now()/1e3+F,ve=Math.floor(oe*.5);B.copy(ne.position),B.x+=6*Math.sin(ve*5.1),B.y-=9,P.lookAt(B),P.scale.y=K*(1-.92*Math.pow(Math.max(0,Math.sin(oe*.8)),90))},P},E=(D,U,I,q,K,P)=>{D.push([s([U,I,q],K,.03,10,6),P%3===2?_():g()]);let B=.13*K/.3+.06,F=U.clone().multiplyScalar(.25).add(I.clone().multiplyScalar(.5)).add(q.clone().multiplyScalar(.25));D.push([o(B+.07,F.x,F.y+K*.85,F.z,8),x(P%2?3014600:16734400,1.4),1])},m=(D,U)=>{let I=new Map;for(let[K,P,B]of D){let F=P.uuid+(B?1:0);I.has(F)||I.set(F,[P,[]]),I.get(F)[1].push(K)}let q=new Xe;for(let[K,P]of I.values()){let B=new ze(Et(P),K);B.receiveShadow=!K.isMeshBasicMaterial,q.add(B)}return U.add(q),q},S=(D,U,I,q,K,P)=>{if(D.push([a(P,I,q,K,1.2,.8,1,U()*9),p()]),U()<.55)for(let B=0;B<2;B++)D.push([r(P*.22,P*(.9+U()*.6),(U()-.5)*.8,(U()-.5)*.9,I+(B-.5)*P*.6,q+P*.5,K),x([12999935,16734400,7321343][Math.floor(U()*3)],1.3),1])};function N(D,U,I){let q=I.R,K=Bh(I.seed||5),P=[],B=F=>I.gates.some(z=>Math.abs(((F-z.a)%sr+sr*1.5)%sr-Math.PI)<z.half+.14);if(U.k===1){let F=Math.round(9+U.n*13);for(let z=0;z<F;z++){let Z=(z+K()*.6)/F*sr,ne=Math.sin(Z)>.35;if(B(Z)||I.road&&ne)continue;let oe=ne?I.WH+.25:I.WH*1.5+.3+K()*.7;E(P,Zi(q+2.9,Z+.1,-1.9),Zi(q+1.75,Z,oe),Zi(q+.3,Z-.12-K()*.12,oe*.5),.2+.16*U.n,z)}m(P,D)}if(U.k===2){for(let F=0;F<10;F++){let z=.3-F*.415,Z=Math.sin(z);Z<-.72||B(z)||I.road&&Z>.35||P.push([s([Zi(q+1.7,z,-.8),Zi(q+3.5,z,2),Zi(q+2.9,z,4.4),Zi(q+1.2,z,5.8)],.42,.04,14,7),f()])}for(let F=0;F<26;F++){let z=K()*sr,Z=Math.sin(z)>.2,ne=15.5+K()*13;I.road&&Z||S(P,K,Math.cos(z)*ne,Z?-5-K()*3:-5+K()*11,Math.sin(z)*ne,.5+K()*1.5)}m(P,D),I.gates.some(F=>F.goal)?(b(D,-9.5,1.6,-19,2.7),b(D,9.5,.4,-18,1.8)):(b(D,-17,.5,-14,2.4),b(D,17.5,-.5,-13,2)),I.road||b(D,-7.5,-4.6,13,1.5)}}function C(D,U,I){let q=Bh(I.seed||9),K=I.w+.5,P=I.z0-I.z1,B=U.k===2?5.5:11-5*U.n,F=[],z=0,Z=()=>{F.length&&m(F,D),F=[]};for(let ne=5,oe=0;ne<P-4;ne+=B,oe++){let ve=I.z0-ne,j=oe%2?1:-1;if(Math.floor(ne/90)!==z&&(z=Math.floor(ne/90),Z()),U.k===1)for(let ue of q()<U.n?[-1,1]:[j]){let me=ve+(q()-.5)*3;E(F,ei(ue*(K+1.9),-2.6,me+.8),ei(ue*(K+.7),3+q()*.9,me),ei(ue*(K-1.5),1.5,me-1.6),.26+.16*U.n,oe)}else{if(S(F,q,j*(K+1.9+q()*3.4),-2+q()*5,ve,.6+q()*1.4),oe%3===0)for(let ue of[-1,1])F.push([s([ei(ue*(K+.5),-1.4,ve),ei(ue*(K+1.5),1.6,ve),ei(ue*(K+1),3.7,ve-.3),ei(ue*(K-.9),5,ve-.7)],.36,.04,12,6),f()]);oe%9===5&&b(D,j*(K+1.9),2.6,ve-2.7,1.5)}}Z()}return{dressTop:v,arena:N,road:C}}var nl=Math.PI*2,Df=Math.PI/2,_0=n=>{let e=Math.sin(n*127.1+11.7)*43758.5453;return e-Math.floor(e)};function v0({u:n,paint:e,neon:t,inkMat:i,inkOf:s,once:r,clean:a}){let o=(F,z=0,Z=0,ne=0)=>F.translate(n(z),n(Z),n(ne)),l=(F,z=14)=>new Ds(F.map(([Z,ne])=>new we(n(Z),n(ne))),z),c=(F,z,Z,ne,oe=1,ve=12)=>o(new Vt(n(F),ve,Math.max(6,ve-4)).scale(1,oe,1),z,Z,ne),d=(F,z,Z,ne,oe=0,ve=0,j=12)=>o(new It(n(F),n(z),n(ne-Z),j),oe,(Z+ne)/2,ve),f=(F,z,Z,ne,oe,ve=Df,j=24)=>o(new Wt(n(F),n(z),6,j).rotateX(ve),Z,ne,oe),u=(F,z,Z,ne,oe,ve=12)=>o(new oi(n(F),n(z),ve),Z,ne+z/2,oe),p=(F,z,Z,ne,oe,ve,j=6)=>{let ue=new fn,me=F/2,Me=z/2;return j=Math.min(j,me,Me),ue.moveTo(n(-me+j),n(-Me)),ue.lineTo(n(me-j),n(-Me)),ue.quadraticCurveTo(n(me),n(-Me),n(me),n(-Me+j)),ue.lineTo(n(me),n(Me-j)),ue.quadraticCurveTo(n(me),n(Me),n(me-j),n(Me)),ue.lineTo(n(-me+j),n(Me)),ue.quadraticCurveTo(n(-me),n(Me),n(-me),n(Me-j)),ue.lineTo(n(-me),n(-Me+j)),ue.quadraticCurveTo(n(-me),n(-Me),n(-me+j),n(-Me)),o(new _n(ue,{depth:n(Z),bevelEnabled:!0,bevelSize:n(2),bevelThickness:n(2),bevelSegments:1,curveSegments:3}).translate(0,0,n(-Z/2)),ne,oe,ve)},g=(F,z,Z=z,ne=14,oe=7)=>{let ve=new vi(F.map(Y=>new te(n(Y[0]),n(Y[1]),n(Y[2])))),j=new Ln(ve,ne,1,oe),ue=j.attributes.position,me=new te,Me=new te;for(let Y=0;Y<=ne;Y++){ve.getPointAt(Y/ne,Me);let ge=n(z+(Z-z)*Y/ne);for(let Se=0;Se<=oe;Se++){let O=Y*(oe+1)+Se;me.fromBufferAttribute(ue,O).sub(Me).multiplyScalar(ge).add(Me),ue.setXYZ(O,me.x,me.y,me.z)}}return j},y=(F,z,Z,ne,oe,ve=0)=>{let j=[new Wt(n(F*.72),n(F*.2),8,28)];for(let ue=0;ue<10;ue++)j.push(new bn(n(F*.26),n(F*.26),n(z)).translate(n(F),0,0).rotateZ(ue*nl/10));j.push(new It(n(F*.16),n(F*.16),n(z),10).rotateX(Df));for(let ue=0;ue<3;ue++)j.push(new bn(n(F*1.4),n(F*.13),n(z*.7)).rotateZ(ue*nl/6));return o(Et(j.map(a)).rotateX(ve),Z,ne,oe)},T=(F,z,Z)=>{let ne=[],oe=[];for(let Me=0;Me<=4;Me++)for(let Y=0;Y<4;Y++)for(let ge=0;ge<10;ge++){let Se=ge/10*2-1,O=1-Me/4,k=F*(.42+.58*O),$=z*(1-O)**.62+.5*z*O*O*Math.abs(Se)**5,Q=Y*Df;ne.push(n(Se*k*Math.cos(Q)+k*Math.sin(Q)),n(Z+$),n(-Se*k*Math.sin(Q)+k*Math.cos(Q)))}for(let Me=0;Me<4;Me++)for(let Y=0;Y<40;Y++){let ge=Me*40+Y,Se=Me*40+(Y+1)%40;oe.push(ge,Se,ge+40,Se,Se+40,ge+40)}let ue=new xt;ue.setAttribute("position",new je(ne,3)),ue.setAttribute("uv",new je(new Float32Array(ne.length/3*2),2)),ue.setIndex(oe);let me=ue.toNonIndexed();return me.computeVertexNormals(),me},v=(F,z,Z,ne=1)=>[[c(11*ne,F,z,Z,1.25),"g"],[d(6*ne,6*ne,z+12*ne,z+16*ne,F,Z),"d"],[d(6*ne,6*ne,z-16*ne,z-12*ne,F,Z),"d"]],b={1:{a:4608142,b:16734878,g:3528959,h:16743120,tall:()=>[[p(44,190,40,0,65,0,10),"a"],...[0,1,2,3].map(F=>[p(47,7,43,0,20+F*38,0,3),F%2?"g":"h"]),[p(12,74,26,-30,110,0,5),"b"],[f(12,3.4,-30,128,15,0),"g"],[u(5,40,0,162,0),"d"]],small:()=>[[d(5,7,-20,58),"d"],[p(58,30,9,0,72,0,9),"b"],[f(8,2.6,-13,72,8,0),"g"],[p(20,5,12,12,72,1,2),"g"]]},2:{a:3099270,b:4156112,g:5240319,h:8388510,tall:()=>[[p(52,170,44,0,55,0,6),"a"],...[0,1,2,3,4,5,6].map(F=>[p(36,4,47,0,-10+F*22,0,2),F%3?"g":"h"]),[g([[20,138,0],[40,160,0],[58,120,0],[54,20,0]],5),"d"]],small:()=>[[p(44,62,34,0,14,0,8),"b"],[c(6,-10,34,19),"h"],[c(6,8,34,19),"g"],[p(28,4,37,0,8,0,2),"g"]]},3:{a:13082730,b:10115642,g:16757575,h:6160328,tall:()=>[[d(5,10,-30,140),"a"],[c(10,0,144,0),"b"],...[0,1,2].map(F=>[new Vt(n(34),10,8).scale(1,.2,.1).translate(n(38),0,0).rotateZ(F*nl/3+.4).translate(0,n(144),n(9)),"a"]),[c(4,0,144,12),"g"]],small:()=>[[l([[0,-20],[15,-18],[17,20],[14,44],[0,52]]),"h2"],[g([[12,12,0],[32,12,0],[34,36,0]],8,6),"h2"],[g([[-12,22,0],[-28,24,0],[-29,44,0]],7,5),"h2"],[c(5,0,55,0),"g"]]},4:{a:8018530,b:13070394,g:16742954,h:16576010,tall:()=>[[l([[24,-30],[17,40],[14,130],[19,140],[19,150],[11,150]]),"a"],[f(17,3,0,96,0),"g"],[f(19,3,0,60,0),"g"],[c(10,0,152,0,.5),"g"],[g([[18,20,0],[44,24,0],[48,-30,0]],7),"b"]],small:()=>[[y(34,13,0,32,0),"b"],[c(7,0,32,5),"g"],[d(9,13,-20,20),"d"]]},5:{a:9076936,b:5916308,g:14262527,h:16762938,tall:()=>[[l([[24,-20],[24,-8],[15,0],[12,60],[14,118],[24,126],[24,136],[0,136]],16),"a"],[f(15,2.6,0,26,0),"h"],[f(15,2.6,0,100,0),"h"],[f(26,3.4,0,164,0,.4),"g"],[c(9,0,164,0),"h"]],small:()=>[[l([[18,-14],[16,0],[6,8],[6,34],[18,44],[18,50],[0,50]]),"b"],...[-10,0,10].flatMap((F,z)=>[[d(3.5,3.5,50,62+z%2*10,F),"a"],[u(4,14,F,63+z%2*10,0,8),"g"]])]},6:{a:2767482,b:3811962,g:5929727,h:12999935,tall:()=>[[g([[0,-30,0],[14,40,0],[-10,90,0],[4,150,0]],11,6),"a"],...[0,1,2,3].map(F=>[f(20-F*2,2.6,[8,8,-6,-2][F],10+F*36,0),F%2?"h":"g"]),[c(13,4,160,0),"h"],[f(24,2,4,160,0,.5),"g"]],small:()=>[[p(26,26,26,0,40,0,6),"b"],[p(30,5,30,0,40,0,2),"g"],[p(15,15,15,24,68,6,4),"b"],[p(12,12,12,-20,12,4,3),"a"],[c(4,24,68,16),"h"]]},7:{a:12163839,b:16751320,g:16773808,h:16751334,tall:()=>[[new Wt(n(30),n(9),8,22,4.1).rotateZ(1.4).translate(0,n(122),0),"g"],[c(26,-8,40,0,.7),"a"],[c(20,18,34,0,.7),"a"],[c(18,-30,32,0,.7),"b"],[g([[0,48,0],[6,72,0],[-2,92,0]],2.4),"h"]],small:()=>[[c(18,0,20,0,.72),"b"],[c(13,17,16,2,.72),"a"],[c(12,-15,15,3,.72),"a"],[c(5,4,48,0),"g"],[c(3.4,-12,60,0),"h"]]},8:{a:11573894,b:12076335,g:16765562,h:16743002,tall:()=>[[l([[22,-20],[22,-8],[15,0],[13,92],[17,100],[10,108],[0,96]],12),"a"],[new Vt(n(20),10,8).scale(.9,1.7,.16).translate(n(-2),n(56),n(17)),"b"],[f(8,2.6,-2,60,22,0),"g"],[d(2.6,2.6,88,91,-2,15),"d"]],small:()=>[[l([[14,-14],[8,0],[7,40],[20,52],[18,58],[0,54]]),"a"],[u(11,32,0,54,0),"h"],[u(6,20,0,56,6),"g"]]},9:{a:14198842,b:4867718,g:16576010,h:16757575,tall:()=>[[l([[25,-20],[25,0],[17,10],[15,24],[0,24]]),"b"],[l([[13,24],[8,44],[22,74],[26,98],[24,106],[0,100]],18),"a"],[new Wt(n(14),n(3.6),7,18,3.6).rotateZ(-1.8).translate(n(26),n(84),0),"a"],[new Wt(n(14),n(3.6),7,18,3.6).rotateZ(1.35).translate(n(-26),n(84),0),"a"],[u(9,34,0,104,0),"g"]],small:()=>[[l([[15,-14],[12,0],[6,10],[6,44],[13,50],[0,50]]),"b"],[f(13,4,0,52,0),"a"],...[0,1,2,3,4].map(F=>[u(4.4,17,13*Math.cos(F*nl/5),53,13*Math.sin(F*nl/5),8),"a"]),[c(7,0,56,0),"g"]]},10:{a:6956104,b:3807804,g:16722517,h:16747098,tall:()=>[[l([[20,-30],[26,10],[12,60],[22,104],[7,160],[0,172]],6),"a"],[f(20,3,0,60,0),"g"],[f(26,2.4,0,104,0,1.3),"g"],[c(8,0,178,0),"h"]],small:()=>[[l([[20,-14],[22,6],[10,20],[0,22]],8),"b"],[c(14,0,40,0),"g"],[f(20,2.6,0,40,0,.6),"h"],[f(20,2.6,0,40,0,2.2),"h"]]},11:{a:3430030,b:8015792,g:3986175,h:16740050,tall:()=>[[d(4,9,-30,120),"a"],[l([[0,0],[16,4],[30,14],[36,26],[33,26],[15,9],[0,6]],18).rotateX(.95).translate(0,n(118),n(4)),"b"],[g([[0,124,10],[0,136,30]],2),"d"],[c(5,0,137,32),"h"],[f(16,2,0,146,44,.65),"g"],[f(24,2,0,154,58,.65),"g"]],small:()=>[[p(38,50,30,0,10,0,8),"a"],[f(11,3,0,14,17,0),"g"],[c(5,0,14,17),"h"],[d(1.6,1.6,34,66,10),"d"],[c(3.6,10,68,0),"h"]]},12:{a:10119754,b:5924480,g:16751184,h:8380415,tall:()=>[[g([[0,-30,0],[0,90,0],[10,140,0],[44,150,0],[62,132,0]],8,6,18),"a"],[d(1.6,1.6,74,130,62),"d"],[new Wt(n(12),n(4),7,16,4.3).rotateZ(2.5).translate(n(62),n(62),0),"b"],[c(5,0,96,9),"g"]],small:()=>[[y(25,11,-8,20,0,.3),"a"],[y(17,10,18,40,8,-.4),"b"],[c(13,16,2,-6,.7),"b"],[g([[-26,-8,8],[-6,6,14],[22,-4,16]],4),"d"],[c(4,-8,20,8),"g"]]},13:{a:8016440,b:3122530,g:9891960,h:16751334,tall:()=>[[g([[0,-30,0],[6,30,0],[-4,74,0],[2,104,0]],11,6),"a"],[c(38,0,126,0,.72),"b"],[c(26,26,112,6,.72),"b"],[c(24,-26,108,4,.72),"b"],[c(4,20,98,22),"g"],[c(4,-16,94,22),"g"],[c(4,2,146,22),"g"]],small:()=>[[g([[0,-16,0],[3,10,0],[0,34,0]],6,5),"c"],[l([[0,60],[16,55],[24,42],[22,36],[0,38]],16),"h2"],[c(3.6,10,50,15),"g"],[c(3,-9,53,13),"g"],[g([[14,-16,6],[16,0,6],[15,12,6]],4,3),"c"],[l([[0,26],[8,23],[12,16],[0,16]],12).translate(n(15),0,n(6)),"h2"]]},14:{a:7168686,b:3813990,g:8035071,h:16171843,tall:()=>[[l([[0,20],[14,32],[17,70],[13,128],[0,160]],6),"a"],[f(20,2.8,0,74,0),"h"],[f(26,2,0,74,0,1.2),"g"],[c(20,0,2,0,.5,9),"b"],[c(11,26,26,6,.7,8),"b"]],small:()=>[[c(19,0,14,0,.55,9),"b"],[new Wt(n(15),n(5),7,18,4.2).rotateZ(1.3).translate(0,n(46),0),"h"],[c(4,0,46,0),"g"]]},15:{a:9054842,b:4860508,g:16740304,h:10513151,tall:()=>[[g([[0,-30,0],[-22,40,0],[16,90,8],[-6,136,4],[16,158,0]],15,3,22,8),"a"],...[[-15,30,13],[4,74,14],[8,104,12]].map(([F,z,Z])=>[c(6,F,z,Z),"g"]),[g([[20,-30,6],[30,10,6],[14,44,10]],9,2),"b"]],small:()=>[[l([[20,-14],[20,6],[14,20],[0,26]]),"b"],[c(16,0,34,0),"a"],[c(9,0,36,10),"g"],[c(3.4,0,36,19),"d"],...[0,1,2].map(F=>[g([[0,4,0],[Math.cos(F*2.1)*22,10,Math.sin(F*2.1)*22],[Math.cos(F*2.1)*34,-12,Math.sin(F*2.1)*34]],6,2,8,6),"a"])]},16:{a:5919382,b:11547226,g:16765562,h:16743120,tall:()=>[[p(44,60,44,0,0,0,5),"a"],[T(40,22,30),"b2"],[p(47,4,47,0,12,0,2),"h"],[p(32,34,32,0,66,0,4),"a"],[T(31,20,82),"b2"],[p(35,4,35,0,66,0,2),"h"],[d(2,4,100,126),"d"],[c(5,0,128,0),"g"]],small:()=>[[d(3.4,5,-20,74),"d"],[g([[0,72,0],[10,78,0],[22,74,0]],3),"d"],...v(22,54,0,1.15)]}},E={1:16771520,2:10483967,3:16761466,4:16751194,5:15122687,6:10137855,7:16763120,8:16767392,9:16773280,10:16747162,11:10544383,12:16760458,13:13172656,14:12635391,15:16754916,16:16767392},m=(F,z)=>{let Z=b[F],ne=(oe,ve,j)=>r("sc"+oe,()=>e(ve,{metalness:.25,roughness:.5,...j}));return z==="g"?r("scg"+Z.g,()=>t(Z.g,1.7)):z==="h"?r("scg"+Z.h,()=>t(Z.h,1.7)):z==="d"?ne("d",2764880):z==="h2"?ne("h"+F,F===3?4169850:13654696):z==="c"?ne("c",14209e3):z==="b2"?ne("r"+F,3814520,{side:Nt,roughness:.95,metalness:0}):ne(z+Z[z],Z[z])},S={},N=14,C=(F,z)=>S[F+z]||(S[F+z]=(()=>{let Z=new Map,ne=[];for(let[ve,j]of b[F][z]()){let ue=a(ve);Z.has(j)||Z.set(j,[]),Z.get(j).push(ue),j!=="g"&&j!=="h"&&ne.push(ue)}let oe=[...Z].map(([ve,j])=>[Et(j),m(F,ve)]);return oe.push([s(Et(ne)),i]),oe})()),D=new Ut,U=new te,I=new te,q=new Nn,K=new te(0,1,0),P=170;function B(F,z,Z){let ne=b[z]?z:1,oe={};for(let j of["tall","small","far"])oe[j]=C(ne,j==="far"?"tall":j).map(([ue,me])=>{let Me=new Cs(ue,me,N);if(Me.frustumCulled=!1,Me.count=0,Me.userData.keep=1,F.add(Me),j==="far")for(let Y=0;Y<N;Y++)Me.setColorAt(Y,new Be(.34,.32,.46));return Me});let ve=null;return j=>{let ue=Math.floor((j-420)/P);if(ue===ve)return;ve=ue;let me={tall:0,small:0,far:0},Me=(Y,ge,Se,O,k,$)=>{let Q=me[Y];if(!(Q>=N)){D.compose(U.set(Z.X(ge),n(Se),Z.Z(O)),q.setFromAxisAngle(K,$),I.setScalar(k));for(let X of oe[Y])X.setMatrixAt(Q,D);me[Y]++}};for(let Y=ue;Y<ue+14;Y++){let ge=120+Y*P;if(ge<-200||ge>Z.len-40)continue;let Se=_0(Y),O=_0(Y+500),k=Y%2?1:-1,$=Y%4<2;Me($?"tall":"small",k*(Z.HW+($?74:58)+16*Se),$?-14:4,ge,($?1:1.15)*(.9+.25*O),k*(.25+.3*Se)),Y%2===0&&Me("far",(Y%4?1:-1)*(Z.HW+330+260*O),-300,ge+60,1.7+.6*Se,Se*.8-.4)}for(let Y in oe)for(let ge of oe[Y])ge.count=me[Y],ge.instanceMatrix.needsUpdate=!0}}return{road:B,lamp:F=>E[F]||16771520}}var ci=Math.PI*2,Nf=(n,e,t)=>Math.max(e,Math.min(t,n)),il=40,un=26;function y0({bowl:n,gridFloor:e,scene:t,U:i,paint:s,steel:r,neon:a,inkMat:o,inkOf:l,cvTex:c,add:d,glowTex:f,colOf:u,once:p,cel:g,CYAN:_,PINK:x}){let h=w=>w/i,y=270,T=470,v=w=>(w-y)/i,b=w=>(w-T)/i,E=w=>{w=w.index?w.toNonIndexed():w;for(let J of Object.keys(w.attributes))["position","normal","uv"].includes(J)||w.deleteAttribute(J);return w.morphAttributes={},w},m=(w,J,ie,he=0,M=0,A=0)=>new bn(h(w),h(J),h(ie)).translate(h(he),h(M),h(A)),S=(w,J,ie,he=20,M=0)=>new It(h(w),h(J),h(ie),he).translate(0,h(M+ie/2),0),N=(w,J,ie=0,he=36)=>new Wt(h(w),h(J),8,he).rotateX(Math.PI/2).translate(0,h(ie),0),C=(w,J,ie=.5)=>new Qt(h(w),h(J)).rotateX(-Math.PI/2).translate(0,h(ie),0),D=(w,J=.5,ie=40)=>new Ls(h(w),ie).rotateX(-Math.PI/2).translate(0,h(J),0);function U(w,J,ie,he,M=[0,0,1,0,1,1,0,1]){let A=new xt,L=[w,J,ie,w,ie,he],W=[0,1,2,0,2,3];return A.setAttribute("position",new je(L.flat(),3)),A.setAttribute("uv",new je(W.flatMap(H=>[M[H*2],M[H*2+1]]),2)),A.computeVertexNormals(),A}function I(w,J,ie){let he=new te(...w),M=new te(...J),A=he.distanceTo(M),L=new It(ie,ie,A,6);return L.applyQuaternion(new Nn().setFromUnitVectors(new te(0,1,0),M.clone().sub(he).normalize())),L.translate((he.x+M.x)/2,(he.y+M.y)/2,(he.z+M.z)/2)}let q=w=>(w.wrapS=w.wrapT=ts,w.anisotropy=8,w),K=w=>q(Object.assign(new In(w),{colorSpace:yn,needsUpdate:!0})),P=(w,J)=>n(Math.hypot(v(w),b(J))),B=(w,J,ie=24)=>Math.max(P(w,J),P(w-ie,J),P(w+ie,J),P(w,J-ie),P(w,J+ie)),F=()=>p("hazT",()=>q(c(64,64,w=>{w.fillStyle="#fcee0a",w.fillRect(0,0,64,64),w.fillStyle="#0b0b0f";for(let J of[-64,0,64])w.beginPath(),w.moveTo(J,64),w.lineTo(J+32,64),w.lineTo(J+96,0),w.lineTo(J+64,0),w.fill()}))),z=(w=16777215)=>p("hazM"+w,()=>g(new Kt({map:F(),color:w,metalness:.35,roughness:.42}))),Z=p("ledT",()=>q(c(128,8,w=>{w.fillStyle="#000",w.fillRect(0,0,128,8),w.fillStyle="#fff",w.fillRect(0,0,26,8)}))),ne=p("chevT2",()=>q(c(64,64,w=>{let J=w.createLinearGradient(0,64,0,0);J.addColorStop(0,"#123a6a"),J.addColorStop(1,"#5a1f6e"),w.fillStyle=J,w.fillRect(0,0,64,64),w.lineWidth=11,w.lineJoin="round",w.strokeStyle="#dff8ff",w.beginPath(),w.moveTo(8,48),w.lineTo(32,20),w.lineTo(56,48),w.stroke()}))),oe=p("windT",()=>q(c(128,256,w=>{w.lineCap="round";for(let J=0;J<9;J++){let ie=8+J*14,he=J*97%256,M=50+J*31%60;for(let A of[0,256,-256]){let L=w.createLinearGradient(0,he+A+M,0,he+A);L.addColorStop(0,"rgba(210,255,246,0)"),L.addColorStop(1,"rgba(230,255,250,.95)"),w.strokeStyle=L,w.lineWidth=4,w.beginPath(),w.moveTo(ie,he+A+M),w.lineTo(ie,he+A),w.moveTo(ie-6,he+A+9),w.lineTo(ie,he+A),w.lineTo(ie+6,he+A+9),w.stroke()}}}))),ve=p("swirlT",()=>c(256,256,w=>{w.translate(128,128);let J=w.createRadialGradient(0,0,8,0,0,126);J.addColorStop(0,"#fff"),J.addColorStop(.25,"rgba(255,255,255,.55)"),J.addColorStop(1,"rgba(255,255,255,.12)"),w.fillStyle=J,w.beginPath(),w.arc(0,0,126,0,ci),w.fill(),w.strokeStyle="#fff",w.lineCap="round";for(let ie=0;ie<5;ie++){w.beginPath();for(let he=0;he<=30;he++){let M=ie*ci/5+he*.12,A=14+he*3.6;w[he?"lineTo":"moveTo"](Math.cos(M)*A,Math.sin(M)*A)}w.lineWidth=9,w.stroke()}})),j=p("hexT",()=>q(c(128,111,w=>{w.fillStyle="rgba(255,255,255,.22)",w.fillRect(0,0,128,111),w.strokeStyle="#fff",w.lineWidth=5;let J=(ie,he)=>{w.beginPath();for(let M=0;M<6;M++)w[M?"lineTo":"moveTo"](ie+Math.cos(M*ci/6)*37,he+Math.sin(M*ci/6)*37);w.closePath(),w.stroke()};for(let[ie,he]of[[0,0],[128,0],[0,111],[128,111],[64,55]])J(ie,he)}))),ue=()=>p("flameT",()=>c(96,160,w=>{for(let[J,ie,he]of[[44,156,"255,70,10"],[32,122,"255,140,20"],[20,84,"255,225,110"],[10,46,"255,255,240"]]){let M=w.createLinearGradient(0,160,0,160-ie);M.addColorStop(0,`rgba(${he},.95)`),M.addColorStop(.6,`rgba(${he},.8)`),M.addColorStop(1,`rgba(${he},0)`),w.fillStyle=M,w.beginPath(),w.moveTo(48-J*.6,160),w.bezierCurveTo(48-J*1.3,160-ie*.35,48-J*.2,160-ie*.55,50,160-ie),w.bezierCurveTo(48+J*.5,160-ie*.6,48+J*1.25,160-ie*.4,48+J*.6,160),w.fill()}})),me=()=>p("iceT",()=>c(512,384,w=>{let J=w.createLinearGradient(0,0,512,384);J.addColorStop(0,"#2f6f9c"),J.addColorStop(.5,"#4d9cc4"),J.addColorStop(1,"#2a5f8e"),w.fillStyle=J,w.fillRect(0,0,512,384);let ie=5,he=()=>(ie=ie*16807%2147483647)/2147483647;for(let M=0;M<26;M++){let A=he()*512,L=he()*384,W=he()*6.3;w.fillStyle=`rgba(${M%2?"200,240,255":"20,60,110"},${.08+he()*.12})`,w.beginPath();for(let H=0;H<4;H++){let fe=W+H*1.5+he()*.6,Te=30+he()*80;w.lineTo(A+Math.cos(fe)*Te,L+Math.sin(fe)*Te)}w.fill()}w.lineCap="round";for(let M=0;M<9;M++){let A=he()*512,L=he()*384,W=he()*6.3;w.beginPath(),w.moveTo(A,L);for(let H=0;H<7;H++)W+=(he()-.5)*1.1,A+=Math.cos(W)*38,L+=Math.sin(W)*38,w.lineTo(A,L);w.strokeStyle="rgba(255,255,255,.75)",w.lineWidth=2.5,w.stroke(),w.strokeStyle="rgba(190,240,255,.25)",w.lineWidth=8,w.stroke()}w.strokeStyle="rgba(235,250,255,.5)",w.lineWidth=26,w.strokeRect(0,0,512,384)})),Me={},Y=(w,J,ie=256,he=64,M="#0a0d18")=>Me[w+J+ie]||(Me[w+J+ie]=c(ie,he,A=>{A.fillStyle=M,A.beginPath(),A.moveTo(14,2),A.lineTo(ie-2,2),A.lineTo(ie-14,he-2),A.lineTo(2,he-2),A.closePath(),A.fill(),A.lineWidth=5,A.strokeStyle=J,A.stroke();let L=he*.72;do A.font=`italic 900 ${L}px Rajdhani, "Noto Sans TC", "Microsoft JhengHei", sans-serif`,L-=2;while(A.measureText(w).width>ie-44&&L>10);A.textAlign="center",A.textBaseline="middle",A.fillStyle=J,A.fillText(w,ie/2,he/2+3)})),ge=(w,J,ie,he)=>new ft({map:Y(w,J,ie,he),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-3,color:new Be(1.15,1.15,1.15)}),Se=(w,J=.5)=>d(null,w,J),O=s,k=(w,J,ie,he=0)=>{let M=new ze(w,J);return M.castShadow=!!(he&1),M.receiveShadow=!!(he&2),ie.add(M),M},$=v0({u:h,paint:s,neon:a,inkMat:o,inkOf:l,once:p,clean:E}),Q=[],X=null,G={},se=new Map,ee=0,ae=[],re=null,pe=null,Pe=null,$e=null,le=null,jt=null,wt=[];function zt(){X&&(t.remove(X),X.traverse(w=>{w.geometry&&!w.userData.keep&&w.geometry.dispose()}),Q.forEach(w=>w.dispose()),Q=[],X=null,ae=[],re=null,pe=null)}function We(w){zt(),Pe=w,y=w.CX,T=w.CY,G=w.img,X=new Xe,t.add(X);let J=w.HW,ie=y-J,he=y+J,M=w.y0,A=w.len-w.fun,L=w.top,W=M-A,H=de=>M-de,fe=new Be(w.floorCol).lerp(new Be(16777215),.62).multiplyScalar(1.25),Te=(de,_e,Ae=.5)=>{let qe=K(de);return Q.push(qe),g(new Kt({map:qe,color:_e,roughness:.42,metalness:.25,envMapIntensity:.7,emissive:_e,emissiveMap:qe,emissiveIntensity:Ae,side:Nt}))},Ee={road:e(Te(G.floor,fe),h(J*2)/8,h(J),.6,1),deck:e(Te(G.floor,fe.clone().lerp(new Be(9425151),.6).multiplyScalar(1.45),.8),h(J*2)/8,h(J),.6,1.5),side:Te(G.side,new Be(11187408),.12),ramp:Te(G.top,new Be(14212848),.12),wall:O(4148592,{metalness:.6,roughness:.36}),dark:O(1514540,{metalness:.7,roughness:.5}),steel:O(6977164,{metalness:.8,roughness:.3}),yel:O(16576010,{roughness:.4}),haz:z(),nc:a(_,2.2),np:a(x,2),nr:a(16722517,2.4),ny:a(16576010,1.5),white:new ft({color:11450584,transparent:!0,opacity:.34,depthWrite:!1}),seam:new ft({color:329226,transparent:!0,opacity:.35,depthWrite:!1}),black:new ft({color:197642})},be={},Fe=900,Oe=(de,_e,Ae,qe=!1)=>{let ht=Math.floor(Ae/Fe),lt=be[ht]||(be[ht]={m:{},ink:[]});_e=E(_e),(lt.m[de]||(lt.m[de]=[])).push(_e),qe&&lt.ink.push(_e)},pt=(de,_e,Ae,qe)=>{let ht=J*2;return[(de-ie)/ht,-qe/ht,(_e-ie)/ht,-qe/ht,(_e-ie)/ht,-Ae/ht,(de-ie)/ht,-Ae/ht]},st=(de,_e,Ae,qe,ht,lt=0)=>{for(let bt=qe;bt<ht-.01;){let nt=Math.min(ht,(Math.floor(bt/Fe)+1)*Fe);Oe(de,U([v(_e),h(lt),b(nt)],[v(Ae),h(lt),b(nt)],[v(Ae),h(lt),b(bt)],[v(_e),h(lt),b(bt)],pt(_e,Ae,bt,nt)),(bt+nt)/2),bt=nt+1e-6}},mt=[[W,M]],tn=(de,_e)=>{mt=mt.flatMap(([Ae,qe])=>_e<=Ae||de>=qe?[[Ae,qe]]:[[Ae,de],[_e,qe]].filter(ht=>ht[1]-ht[0]>.5))};for(let de of w.chasms)tn(H(de.y+de.l),H(de.y));let Dt={};for(let de of w.cells){let _e=de.grp,Ae=Dt[_e]||(Dt[_e]=[1e9,-1e9,1e9,-1e9]);Ae[0]=Math.min(Ae[0],de.x-de.sw/2),Ae[1]=Math.max(Ae[1],de.x+de.sw/2),Ae[2]=Math.min(Ae[2],de.y-de.sl/2),Ae[3]=Math.max(Ae[3],de.y+de.sl/2)}for(let de in Dt)tn(Dt[de][2],Dt[de][3]);for(let[de,_e]of mt){st("road",ie,he,de,_e);for(let[Ae,qe]of[[_e,1],[de,-1]])Ae>W+1&&Ae<M-1&&(Oe("side",U([v(ie),h(-34),b(Ae)],[v(he),h(-34),b(Ae)],[v(he),0,b(Ae)],[v(ie),0,b(Ae)],[0,0,5,0,5,1,0,1]),Ae),Oe("haz",m(J*2,5,9,0,1,0).translate(0,0,b(Ae-qe*5)),Ae,!1),Oe("nr",m(J*2,3,3,0,-5,0).translate(0,0,b(Ae+qe*2)),Ae))}for(let de in Dt){let _e=Dt[de];st("road",ie,_e[0],_e[2],_e[3]),st("road",_e[1],he,_e[2],_e[3])}{let de=U([v(ie),0,b(W)],[v(he),0,b(W)],[v(y+w.gw),0,b(L)],[v(y-w.gw),0,b(L)],[0,0,1,0,.66,.7,.34,.7]);Oe("road",de,W)}for(let[de,_e]of mt){for(let Ae of[-1,1])for(let qe=de;qe<_e;qe+=Fe){let ht=Math.min(_e,qe+Fe);for(let lt=qe+30;lt<ht;lt+=60)Oe(Ae<0?"nc":"np",new It(h(2.5),h(6),h(4),4).rotateY(Math.PI/4).scale(1,1,2.1).translate(v(y+Ae*(J-20)),h(2),b(lt)),lt);Oe("white",C(4,ht-qe,.9).translate(v(y+Ae*(J-56)),0,b((qe+ht)/2)),(qe+ht)/2)}for(let Ae=Math.ceil(de/60)*60;Ae+28<_e;Ae+=60)Oe("ny",C(5,26,.9).translate(0,0,b(Ae+14)),Ae);for(let Ae=Math.ceil(de/240)*240;Ae<_e;Ae+=240)Oe("seam",C(J*2,3,.7).translate(0,0,b(Ae)),Ae)}for(let de=0;de<10;de++)for(let _e=0;_e<2;_e++)Oe((de+_e)%2?"black":"white",C(J/5,11,1.1).translate(v(ie+(de+.5)*J/5),0,b(H(150)+5+_e*11)),H(150));if(w.noBoss)for(let de=-4;de<4;de++)for(let _e=0;_e<2;_e++)Oe(de+_e&1?"black":"yel",C(w.gw/4,10,1.2).translate(v(y+(de+.5)*w.gw/4),0,b(L+14+_e*10)),L);for(let de=W;de<M+24;de+=Fe){let _e=Math.min(M+24,de+Fe),Ae=(de+_e)/2;for(let qe of[-1,1])Oe("dark",m(26,42,_e-de,0,-22,0).translate(v(y+qe*(J+12)),0,b(Ae)),Ae)}for(let de=60;de<A;de+=320)for(let _e of[-1,1])Oe("dark",m(30,340,30,0,-190,0).translate(v(y+_e*(J+4)),0,b(H(de))),H(de)),Oe(_e<0?"nc":"np",m(3,300,3,_e*17,-190,14).translate(v(y+_e*(J+4)),0,b(H(de))),H(de));let Jt=de=>{let _e=new fn;return[[0,0],[0,un-6],[5,un],[21,un],[25,un-5],[25,-12],[0,-12]].forEach(([Ae,qe],ht)=>_e[ht?"lineTo":"moveTo"](h(Ae)*de,h(qe))),_e},on=[];for(let de of[-1,1]){let _e=[[0,A]];for(let lt of w.gaps)lt.side===de&&(_e=_e.flatMap(([bt,nt])=>lt.to<=bt||lt.from>=nt?[[bt,nt]]:[[bt,lt.from],[lt.to,nt]].filter(gt=>gt[1]-gt[0]>1)));let Ae=Jt(de),qe=de<0?"nc":"np",ht=v(y+de*J);for(let[lt,bt]of _e){let nt=Math.max(1,Math.round((bt-lt)/118)),gt=(bt-lt)/nt;for(let nn=0;nn<nt;nn++){let yt=H(lt+(nn+.5)*gt);Oe(nn%6===3?"yel":"wall",new _n(Ae,{depth:h(gt-3),bevelEnabled:!1}).translate(ht,0,b(yt)-h(gt-3)/2),yt,!0),Oe(qe,m(2.5,2.5,gt).translate(ht-de*h(1),h(16),b(yt)),yt);{let $t=(Bt,Xt,Bn)=>{let ln=new fn;return Bt.forEach(([qt,si],On)=>ln[On?"lineTo":"moveTo"](h(qt)*de,h(si))),new _n(ln,{depth:h(Xt),bevelEnabled:!1}).translate(ht,0,b(Bn)-h(Xt)/2)},Tn=nn%3===1;Oe("steel",$t([[-7,0],[0,8],[0,0]],gt*.8,yt),yt),nn%2?Oe(Tn?"yel":"wall",$t(Tn?[[18,-12],[18,un+9],[27,un+16],[35,un+2],[44,-12]]:[[20,-12],[20,un-4],[33,un-12],[38,-12]],13,yt),yt,!0):Oe("dark",$t([[4,un-1],[7,un+5],[19,un+5],[23,un-2]],gt*.42,yt),yt,!0)}Oe(qe,m(2,2,gt).translate(ht+de*h(24),h(un-2),b(yt)),yt),on.push(E(U([ht-de*h(1.5),h(6),b(yt+gt/2)],[ht-de*h(1.5),h(6),b(yt-gt/2)],[ht-de*h(1.5),h(9),b(yt-gt/2)],[ht-de*h(1.5),h(9),b(yt+gt/2)],[0,0,gt/90,0,gt/90,1,0,1])))}}{let lt=[ht,b(W)],bt=[v(y+de*w.gw),b(L)],nt=h(un),gt=.8;for(let nn=0;nn<3;nn++){let yt=On=>[lt[0]+(bt[0]-lt[0])*On,lt[1]+(bt[1]-lt[1])*On],$t=yt(nn/3+.01),Tn=yt((nn+1)/3-.01),Bt=nt+(gt-nt)*nn/3,Xt=nt+(gt-nt)*(nn+1)/3,Bn=de*h(25),ln=[[$t[0],0,$t[1]],[Tn[0],0,Tn[1]],[Tn[0],Xt,Tn[1]],[$t[0],Bt,$t[1]]],qt=ln.map(On=>[On[0]+Bn,On[1],On[2]]),si=(On,fr,Ms,Gs)=>de<0?U(On,fr,Ms,Gs):U(fr,On,Gs,Ms);Oe("wall",Et([si(ln[0],ln[1],ln[2],ln[3]),si(qt[1],qt[0],qt[3],qt[2]),si(ln[3],ln[2],qt[2],qt[3]),si(qt[0],ln[0],ln[3],qt[3]),si(ln[1],qt[1],qt[2],ln[2])]),W-1,!0),Oe(qe,I([$t[0],Bt,$t[1]],[Tn[0],Xt,Tn[1]],.05),W-1)}}}Oe("dark",m(J*2+50,un+14,24,0,(un-14)/2,0).translate(0,0,b(M+12)),M,!0),Oe("haz",U([v(ie),h(4),b(M)],[v(he),h(4),b(M)],[v(he),h(20),b(M)],[v(ie),h(20),b(M)],[0,0,14,0,14,1,0,1]),M);for(let de of w.gaps){let _e=y+de.side*J,Ae=H((de.from+de.to)/2),qe=de.to-de.from;Oe("nr",m(5,4,qe,0,1,0).translate(v(_e),0,b(Ae)),Ae),Oe("haz",m(12,3,qe,0,.6,0).translate(v(_e-de.side*8),0,b(Ae)),Ae);let ht=k(new Qt(h(qe),h(46)).rotateY(Math.PI/2).translate(v(_e),h(20),b(Ae)),new ft({map:Gt(),color:16722517,transparent:!0,opacity:.4,depthWrite:!1,side:Nt,blending:Sn}),X);ae.push(bt=>{ht.material.opacity=.3+.2*Math.sin(bt*5)});let lt=k(C(64,20,1.6).translate(v(_e-de.side*50),0,b(H(de.to)-14)),ge("OUT","#ff2a55",192,60),X)}for(let de of w.signs)k(C(170,40,1.4).translate(0,0,b(H(de.y))),ge(de.txt,de.col||"#fcee0a",256,60),X);for(let de=500;de<A;de+=500)if(!w.chasms.some(_e=>de>_e.y-60&&de<_e.y+_e.l+60)){let _e=k(C(150,56,1).translate(0,0,b(H(de)-60)),new ft({map:Me["n"+de]||(Me["n"+de]=c(192,72,Ae=>{Ae.font="italic 900 70px Rajdhani, sans-serif",Ae.textAlign="center",Ae.textBaseline="middle",Ae.fillStyle="#fcee0a",Ae.fillText(de,96,38)})),transparent:!0,opacity:.22,depthWrite:!1}),X)}for(let de of w.chasms)for(let _e of de.planks){if(_e.tower)continue;let Ae=de.l+14,qe=(nt,gt)=>{let nn=[],yt=Math.round(Ae/27);for(let $t=0;$t<yt;$t++)nn.push(m(_e.w-8,7,23,0,-4,-Ae/2+($t+.5)*Ae/yt));return nn},ht=H(de.y+de.l/2),lt=new Xe;lt.position.set(v(_e.x),0,b(ht)),X.add(lt);let bt=Et(qe().map(E));k(bt,_e.sway?O(11041605,{metalness:.1,roughness:.7}):Ee.steel,lt,3),k(l(bt),o,lt);for(let nt of[-1,1])k(m(5,9,Ae,nt*(_e.w/2-2),-1,0),Ee.yel,lt,1);_e.sway&&ae.push(nt=>{lt.position.x=v(_e.x+Math.sin((nt+_e.ph)*1.6)*_e.sway),lt.rotation.z=Math.cos((nt+_e.ph)*1.6)*.06})}let rt=(de,_e,Ae,qe,ht)=>{let lt=de.cx-de.w/2,bt=de.cx+de.w/2,nt=H(de.y),gt=H(de.y+de.l),nn=(Bt,Xt,Bn,ln)=>{let qt=de.w;return[0,-ln/qt,1,-ln/qt,1,-Bn/qt,0,-Bn/qt]},yt=qe-Ae,$t=de.l;for(let Bt=gt;Bt<nt-.01;){let Xt=Math.min(nt,(Math.floor(Bt/Fe)+1)*Fe),Bn=(Bt+Xt)/2;_e("deck",U([v(lt),h(qe),b(Xt)],[v(bt),h(qe),b(Xt)],[v(bt),h(qe),b(Bt)],[v(lt),h(qe),b(Bt)],nn(lt,bt,Bt,Xt)),Bn);for(let ln of[-1,1]){let qt=v(ln<0?lt:bt),si=[qt,h(Ae),b(Bt)],On=[qt,h(Ae),b(Xt)],fr=[qt,h(qe),b(Xt)],Ms=[qt,h(qe),b(Bt)],Gs=[0,0,(Xt-Bt)/80,0,(Xt-Bt)/80,1,0,1];_e("side",ln<0?U(si,On,fr,Ms,Gs):U(On,si,Ms,fr,Gs),Bn),_e("haz",m(6,5,Xt-Bt,0,0,0).translate(qt-ln*h(3),h(qe-1),b(Bn)),Bn,!0),_e(ln<0?"nc":"np",m(2.5,2.5,Xt-Bt).translate(qt+ln*h(1),h(qe-9),b(Bn)),Bn)}Bt=Xt+1e-6}for(let[Bt,Xt]of[[nt,1],[gt,-1]]){let Bn=[v(lt),h(Ae),b(Bt)],ln=[v(bt),h(Ae),b(Bt)],qt=[v(bt),h(qe),b(Bt)],si=[v(lt),h(qe),b(Bt)],On=[0,0,de.w/80,0,de.w/80,1,0,1];_e("side",Xt>0?U(Bn,ln,qt,si,On):U(ln,Bn,si,qt,On),Bt),(Xt>0?!de.up:!de.down)&&_e("haz",m(de.w,5,6).translate(v(de.cx),h(qe-1),b(Bt-Xt*3)),Bt,!0)}let Tn=(Bt,Xt,Bn)=>{_e(Bn,Bn==="ramp"?U([v(lt),h(Ae),b(Bt)],[v(bt),h(Ae),b(Bt)],[v(bt),h(qe),b(Xt)],[v(lt),h(qe),b(Xt)],[0,0,1,0,1,1,0,1]):U([v(bt),h(Ae),b(Bt)],[v(lt),h(Ae),b(Bt)],[v(lt),h(qe),b(Xt)],[v(bt),h(qe),b(Xt)],[0,0,1,0,1,1.3,0,1.3]),(Bt+Xt)/2);for(let ln of[-1,1]){let qt=v(ln<0?lt:bt),si=U([qt,h(Ae),b(Bt)],[qt,h(Ae),b(Xt)],[qt,h(qe),b(Xt)],[qt,h(qe),b(Xt)],[0,0,1.6,0,1.6,1,1.6,1]);_e("side",si,Xt);let On=[qt,h(Ae+6),b(Bt)],fr=[qt,h(qe+12),b(Xt)];_e("yel",I(On,fr,h(2.6)),Xt,!0);for(let Ms of[0,.5,1]){let Gs=Bt+(Xt-Bt)*Ms,Wf=Ae+yt*Ms;_e("steel",I([qt,h(Wf),b(Gs)],[qt,h(Wf+6+6*Ms),b(Gs)],h(2)),Xt)}}};de.up&&Tn(nt+de.up,nt,"ramp"),de.down&&Tn(gt-de.down,gt,"deck")};for(let de of w.decks)if(de.lift){let _e=new Xe,Ae={};X.add(_e),rt(de,(ht,lt,bt,nt)=>(Ae[ht]||(Ae[ht]=[])).push(E(lt)),-14,0);for(let ht in Ae)k(Et(Ae[ht]),Ee[ht],_e,3);let qe=[-1,1].flatMap(ht=>[-1,1].map(lt=>k(S(7,7,100,10,-100),Ee.steel,_e,1).position.set(v(de.cx+ht*de.w*.36),0,b(H(de.y+de.l/2)+lt*de.l*.38))));k(C(80,26,1).translate(v(de.cx),0,b(H(de.y)-24)),ge("LIFT","#fcee0a",192,60),_e),ae.push((ht,lt)=>{_e.position.y=h(lt.lv(de.i)*il)})}else rt(de,Oe,de.b*il,de.h*il),k(C(56,22,1).translate(v(de.cx),h(de.h*il),b(H(de.y)-20)),ge(`${de.h+1}F`,"#fcee0a",160,60),X);for(let de=700;de<A-250;de+=900){let _e=H(de),Ae=134,qe=new Xe,ht={},lt=[],bt=(nt,gt,nn,yt)=>{gt=E(gt),(ht[nt]||(ht[nt]=[])).push(gt),yt&&lt.push(gt)};X.add(qe);for(let nt of[-1,1]){let gt=v(y+nt*(J+12));bt("dark",m(18,Ae-un,18,0,(Ae+un)/2,0).translate(gt,0,b(_e)),_e,!0),bt("steel",m(28,7,26,0,un+3,0).translate(gt,0,b(_e)),_e,!0),bt(nt<0?"nc":"np",m(3,Ae-un-14,3,-nt*10,(Ae+un)/2,0).translate(gt,0,b(_e)),_e)}bt("dark",m(J*2+60,18,20,0,Ae+8,0).translate(0,0,b(_e)),_e,!0),bt("haz",U([v(ie-24),h(Ae+2),b(_e+11)],[v(he+24),h(Ae+2),b(_e+11)],[v(he+24),h(Ae+9),b(_e+11)],[v(ie-24),h(Ae+9),b(_e+11)],[0,0,20,0,20,.6,0,.6]),_e),bt("nc",m(J*2,2.5,2.5,0,Ae+14,0).translate(0,0,b(_e+11)),_e),bt("dark",m(164,38,6,0,Ae-25,0).translate(0,0,b(_e)),_e,!0),k(new Qt(h(154),h(32)).translate(0,h(Ae-25),b(_e+4)),new ft({map:Y(`GOAL ${Math.max(0,Math.round((A-de)/10))}M`,"#fcee0a",256,54),color:new Be(1.3,1.3,1.3)}),qe);for(let nt in ht)k(Et(ht[nt]),Ee[nt],qe,1);k(l(Et(lt)),o,qe),ae.push((nt,gt)=>{qe.visible=gt.py>_e+30})}for(let de of[-1,1])for(let _e=200+(de>0?225:0);_e<A-60;_e+=450){let Ae=H(_e);if(w.gaps.some(ht=>ht.side===de&&_e>ht.from-20&&_e<ht.to+20))continue;let qe=v(y+de*(J+13));Oe("steel",S(2.6,4,84,8,un).translate(qe,0,b(Ae)),Ae,!0),Oe("steel",I([qe,h(un+82),b(Ae)],[qe-de*h(40),h(un+92),b(Ae)],h(2.4)),Ae),Oe("dark",m(26,6,12,0,un+92,0).translate(qe-de*h(44),0,b(Ae)),Ae,!0),Oe("lamp",m(20,3,9,0,un+88,0).translate(qe-de*h(44),0,b(Ae)),Ae),Oe("poolL",C(120,120,1.2).translate(v(y+de*(J-40)),0,b(Ae)),Ae)}{let de=$.lamp(w.no);Ee.lamp=a(de,2.2),Ee.poolL=d(f(),de,.17)}for(let de in be){let _e=be[de];for(let Ae in _e.m)k(Et(_e.m[Ae]),Ee[Ae],X,["road","deck","ramp","side","wall","yel","haz","steel","dark"].includes(Ae)?Ae==="road"?2:3:0);_e.ink.length&&k(l(Et(_e.ink)),o,X)}if(on.length){let de=k(Et(on),new ft({map:Z,blending:Sn,transparent:!0,depthWrite:!1,side:Nt,color:new Be(1.6,1.6,1.6)}),X)}for(let de of w.lowg)k(new bn(h(J*2),h(120),h(de.to-de.from)).translate(0,h(60),b(H((de.from+de.to)/2))),Se(8015871,.07),X);if(w.cells.length){let de=w.cells.length,_e=new bn(1,1,1);re=new Cs(_e,g(new Kt({color:16777215,metalness:.4,roughness:.5})),de),re.receiveShadow=!0,re.frustumCulled=!1,re.userData.y=new Float32Array(de),X.add(re)}if(w.chase&&w.chase.beast)pe=new Xe,X.add(pe),k(C(1400,2600,4).translate(0,0,h(1330)),p("eaten",()=>new ft({color:459791})),pe);else if(w.chase){pe=new Xe,X.add(pe);let de=h(1400),_e=h(170);k(new Qt(de,_e,60,1).translate(0,_e/2,0),p("virus",()=>new rn({transparent:!0,side:Nt,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:"varying vec2 v; uniform float t; void main(){ v = uv; vec3 p = position; p.y += step(.5,uv.y)*(sin(p.x*7.+t*20.)*.35+sin(p.x*2.3-t*9.)*.4); gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"varying vec2 v; uniform float t; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); } void main(){ vec2 g = floor(vec2(v.x*150., v.y*18.-t*8.)); float n = h(g+floor(t*12.)); float s = step(.5, fract(v.y*9.-t*2.)); vec3 c = mix(vec3(.55,0.,.1), vec3(1.6,.16,.35), n*.7+s*.3); c += step(.955,n)*1.4 + smoothstep(.9,1.,v.y)*vec3(2.,1.4,1.6); gl_FragColor = vec4(c, .86); }"})),pe),k(C(1400,2600,3).translate(0,0,h(1300)),Se(16715840,.5),pe);for(let Ae=-1;Ae<2;Ae+=2)k(new Qt(h(150),h(44)).translate(h(Ae*100),h(92),.1),ge("VIRUS","#ffffff",256,64),pe)}if(w.no){let de=$.road(X,w.no,{HW:J,len:A,X:_e=>v(y+_e),Z:_e=>b(H(_e))});ae.push((_e,Ae)=>de(M-Ae.py))}w.theme&&Ke.road(X,w.theme,{w:h(J),z0:b(M),z1:b(W),seed:Math.round(w.len)})}let Gt=()=>p("beam2",()=>c(8,64,w=>{let J=w.createLinearGradient(0,64,0,0);J.addColorStop(0,"rgba(255,255,255,.95)"),J.addColorStop(1,"rgba(255,255,255,0)"),w.fillStyle=J,w.fillRect(0,0,8,64)})),dt={},tt=(w,J)=>dt[w]||(dt[w]=(()=>{let ie=J().map(([A,L,W=1])=>({g:E(A),m:L,ink:W})),he=new Map;ie.forEach(A=>he.set(A.m,(he.get(A.m)||[]).concat(A.g)));let M=ie.filter(A=>A.ink).map(A=>A.g);return{parts:[...he].map(([A,L])=>[Et(L),A]),ink:M.length?l(Et(M)):null}})()),V=(w,J)=>{let ie=new Xe;for(let[he,M]of w.parts)k(he,M,ie,3);return w.ink&&k(w.ink,o,ie),J.add(ie),ie},R=()=>O(2304828,{metalness:.75,roughness:.35}),xe=()=>r(11451596,.24),Ue=()=>O(16576010,{roughness:.36}),Ne=()=>O(14688572,{roughness:.34}),De=(w,J,ie)=>{let he=k(w,J,ie);return he.userData.own=1,he},Ze=(w,J=.8)=>w.r?D(w.r,J):C(w.w,w.l,J),Le=(w,J,ie,he=2)=>De(w.r?N(w.r,he,1.5):Et([[w.w,he*2,0,w.l/2],[w.w,he*2,0,-w.l/2],[he*2,w.l,w.w/2,0],[he*2,w.l,-w.w/2,0]].map(([M,A,L,W])=>E(m(M,he*2,A,L,1,W)))),J,ie),Ie=w=>(w=w.clone(),w.userData={cp:1},w),Ye=w=>(w-3)/12*ci,ot={boost(w,J){V(tt(`boost${w.w}${w.l}`,()=>[[m(w.w+10,5,w.l+10,0,1.5,0),R()],[m(5,7,w.l+6,-w.w/2-3,3,0),Ue()],[m(5,7,w.l+6,w.w/2+3,3,0),Ue()]]),J);let ie=Ie(ne);return ie.repeat.set(1,w.l/w.w*.9),ie.needsUpdate=!0,De(C(w.w,w.l,4.6),new ft({map:ie,color:new Be(1.7,1.7,1.7)}),J),J.rotation.y=-Math.atan2(w.dy,w.dx)-Math.PI/2,(he,M)=>{ie.offset.y=-M.time*1.8}},bumper(w,J){let ie=w.r,he=V(tt("bump"+ie,()=>[[S(ie+3,ie+6,6,24),R()],[S(ie*.78,ie*.86,24,24,5),xe()],[S(ie,ie,9,28,27),O(16732120,{roughness:.3})],[S(ie*.55,ie*.95,7,24,36),R()],[new Vt(h(ie*.4),16,10).translate(0,h(43),0),Ue()]]),J),M=De(N(ie*.86,2.6,16),a(x,2.4),J);return(A,L)=>{let W=Nf(1-(L.time-A.hitAt)/.22,0,1);J.scale.set(1+W*.28,1-W*.2,1+W*.28),M.material.color.set(W?16777215:x).multiplyScalar(2+W*3)}},barrel(w,J){let ie=w.r;V(tt("barrel"+ie,()=>[[S(ie,ie,38,22),Ne()],[S(ie+1.8,ie+1.8,4,22,1),R()],[S(ie+1.8,ie+1.8,4,22,33),R()],[S(ie+.8,ie+.8,10,22,14),z()],[S(ie*.3,ie*.3,4,12,38),xe()]]),J);let he=De(new Vt(h(4),10,8).translate(0,h(44),0),a(16752688,2),J);return(M,A)=>{he.material.color.set(16752688).multiplyScalar(1+2*(Math.sin(A.time*7+M.x)>0))}},spikes(w,J){let ie=w.r,he=w.skin==="fire",M=De(D(ie,1.2),d(f(),he?12601864:16722517,.7),J);if(he){De(N(ie,2,1.5),a(16742938,1.6),J);let fe=Array.from({length:5},(Te,Ee)=>{let be=Ee*ci/4,Fe=Ee?ie*.5:0,Oe=new ze(p("flG",()=>Et([0,1,2].map(pt=>E(new Qt(h(46),h(74)).translate(0,h(37),0).rotateY(pt*Math.PI/3))))),p("flM",()=>new ft({map:ue(),transparent:!0,depthWrite:!1,side:Nt,blending:Sn,color:new Be(.42,.42,.42)})));return J.add(Oe),Oe.position.set(h(Math.cos(be)*Fe),0,h(Math.sin(be)*Fe)),Oe});return(Te,Ee)=>{let be=Ee.spikesOn(Te);M.material.opacity=be?.95:.3,fe.forEach((Fe,Oe)=>{Fe.visible=be,Fe.scale.set(.85+.2*Math.sin(Ee.time*17+Oe),.75+.4*Math.abs(Math.sin(Ee.time*11+Oe*2)),.85+.2*Math.sin(Ee.time*17+Oe)),Fe.rotation.y=Math.sin(Ee.time*5+Oe)*.5})}}let A=tt("spkb"+ie,()=>[[S(ie,ie+4,4,32,-1),R()],[N(ie-2,3,3),Ue()]]);V(A,J);let L=V(tt("spk"+ie,()=>{let fe=[];for(let Te=-ie;Te<=ie;Te+=19)for(let Ee=-ie+(Math.round(Te/19)&1?9:0);Ee<=ie;Ee+=19)Math.hypot(Ee,Te)<ie-9&&fe.push([new oi(h(6.4),h(30),6).translate(h(Ee),h(15),h(Te)),r(14673904,.18)]);return fe}),J),W=De(N(ie+1,2,4),a(16722517,2),J),H=0;return(fe,Te)=>{let Ee=Te.spikesOn(fe),be=fe.on+fe.off,Fe=!Ee&&fe.on&&((Te.time-(fe.t0||0))%be+be)%be>be-.7;H+=((Ee?1:.06)-H)*.35,L.scale.y=Math.max(.03,H),W.material.color.set(Fe&&Math.sin(Te.time*30)>0?16576010:16722517).multiplyScalar(Ee?2.6:1.3),M.material.opacity=Ee?.9:.25}},laser(w,J){let ie=tt("lpost",()=>[[S(9,12,6,8),R()],[S(6.5,6.5,30,8,5),xe()],[S(9,7,8,8,33),R()],[S(3,3,5,8,41),Ne()]]),he=V(ie,J),M=V(ie,J),A=De(new It(h(2.6),h(2.6),1,8).rotateZ(Math.PI/2),a(16722517,3.6),J),L=De(new It(h(9),h(9),1,10).rotateZ(Math.PI/2),d(null,16722517,.3),J);return A.position.y=L.position.y=h(24),(W,H)=>{let fe=H.seg(W,0),Te=h(Math.hypot(fe.x2-fe.x1,fe.y2-fe.y1)),Ee=H.laserOn(W,H.time),be=!Ee&&H.laserOn(W,H.time+.5);J.rotation.y=-Math.atan2(fe.y2-fe.y1,fe.x2-fe.x1),J.position.x=v((fe.x1+fe.x2)/2),J.position.z=b((fe.y1+fe.y2)/2),he.position.x=-Te/2,M.position.x=Te/2,A.scale.x=L.scale.x=Te;let Fe=Ee?1:.16;A.scale.y=A.scale.z=Fe,L.visible=Ee,L.scale.y=L.scale.z=1+.15*Math.sin(H.time*40),A.material.color.set(be&&Math.sin(H.time*40)>0?16576010:16722517).multiplyScalar(Ee?4:1.6)}},magnet(w,J){let ie=w.power>0,he=ie?16732120:61695,M=()=>new Wt(h(17),h(7),10,20,Math.PI),A=tt("mag"+ie,()=>[[S(28,32,6,24),R()],[M().translate(0,h(26),0),O(ie?14688572:2064352,{roughness:.3})],[S(7,7,14,12,12).translate(h(17),0,0),O(ie?14688572:2064352,{roughness:.3})],[S(7,7,14,12,12).translate(h(-17),0,0),O(ie?14688572:2064352,{roughness:.3})],[S(7.6,7.6,7,12,6).translate(h(17),0,0),xe()],[S(7.6,7.6,7,12,6).translate(h(-17),0,0),xe()]]),L=V(A,J);De(D(w.r,1),d(f(),he,.35),J),De(N(w.r,1.4,1.5,64),a(he,1.2),J);let W=[0,1,2].map(()=>De(new Gi(.93,1,56).rotateX(-Math.PI/2).translate(0,h(2),0),d(null,he,.6),J));return(H,fe)=>{L.rotation.y=fe.time*.9,W.forEach((Te,Ee)=>{let be=(((ie?-fe.time:fe.time)*.7+Ee/3)%1+1)%1,Fe=Math.max(.02,h(H.r)*be);Te.scale.set(Fe,1,Fe),Te.material.opacity=.8*Math.sin(be*Math.PI)})}},mover(w,J){let ie=w.len,he=w.skin==="door"||w.lock;if(w.skin==="popup"){let A=p("ad",()=>c(256,160,L=>{L.fillStyle="#f2f6fb",L.fillRect(0,0,256,160),L.fillStyle="#2b6cff",L.fillRect(0,0,256,40),L.fillStyle="#ff2a55",L.fillRect(214,5,34,30),L.fillStyle="#fff",L.font="900 30px sans-serif",L.textAlign="center",L.fillText("\xD7",231,31),L.fillStyle="#05060a",L.font="900 60px sans-serif",L.fillText("\u5EE3\u544A\uFF01",128,122)}));V(tt("pop"+ie,()=>[[m(ie,44,8,0,24,0),O(9413563)]]),J);for(let L of[1,-1]){let W=De(new Qt(h(ie-4),h(40)).translate(0,h(24),h(4.6)),new ft({map:A}),J);W.rotation.y=L>0?0:Math.PI}}else if(w.hp!=null){V(tt("fwf"+ie,()=>{let H=Math.max(1,Math.round(ie/95)),fe=[[m(ie+8,8,16,0,3,0),R()],[m(ie+4,5,10,0,55,0),R()]];for(let Te=0;Te<=H;Te++)fe.push([m(9,58,14,-ie/2+ie*Te/H,52/2+3,0),xe()]);return fe}),J);let L=Ie(j);L.repeat.set(ie/46,1.3),L.needsUpdate=!0;let W=De(new Qt(h(ie),h(52)).translate(0,h(52/2+4),0),new ft({map:L,transparent:!0,opacity:.85,side:Nt,depthWrite:!1}),J);J.userData.fw=W}else if(he)V(tt("door"+ie,()=>{let A=Math.max(1,Math.round(ie/110)),L=[[m(ie+14,9,20,0,58,0),R()],[m(ie,8,22,0,2,0),R()]];for(let W=0;W<A;W++){let H=ie/A,fe=-ie/2+H*(W+.5),Te=new bn(h(H-5),h(50),h(12)).translate(h(fe),h(30),0),Ee=Te.attributes.uv;for(let be=0;be<Ee.count;be++)Ee.setXY(be,Ee.getX(be)*H/44,Ee.getY(be));L.push([Te,z()],[m(H*.5,13,15,fe,30,0),R()])}for(let W of[-1,1])L.push([m(13,66,22,W*(ie/2+3),33,0),xe()]);return L}),J);else{let A=w.skin==="sweep",L=A?34:18,W=A?30:17,H=!w.speed&&w.move==="spin";if(V(tt("mv"+ie+A+H,()=>{let fe=new bn(h(ie),h(W),h(L)).translate(0,h(W/2+(H?3:8)),0),Te=fe.attributes.uv;for(let be=0;be<Te.count;be++)Te.setXY(be,Te.getX(be)*ie/40,Te.getY(be));let Ee=[[fe,A?z(16728160):z()]];for(let be of[-1,1])Ee.push([m(13,W+5,L+5,be*(ie/2-5),W/2+(H?3:8),0),xe()]);return H?Ee.push([m(ie+6,7,L+10,0,2,0),R()]):w.move==="spin"&&Ee.push([S(A?24:17,A?30:21,W+13,20),R()],[S(A?13:9,A?17:12,7,16,W+13),Ue()]),Ee}),J),!H){let fe=[-1,1].map(Te=>De(new Vt(h(4.5),10,8).translate(h(Te*(ie/2-5)),h(W+13),0),a(16722517,2),J));J.userData.l=fe}}let M=new Be;return(A,L)=>{let W=L.seg(A,L.time),H=Nf(1-(L.time-A.hitAt)/.2,0,1);J.position.x=v((W.x1+W.x2)/2),J.position.z=b((W.y1+W.y2)/2),J.rotation.y=-Math.atan2(W.y2-W.y1,W.x2-W.x1),J.position.y+=H*.12,J.userData.l&&J.userData.l.forEach(Te=>Te.material.color.set(16722517).multiplyScalar(1+2.2*(.5+.5*Math.sin(L.time*9))));let fe=J.userData.fw;if(fe){let Te=Nf(A.hp/A.hp0,0,1),Ee=A.flash>0;Ee&&(A.flash-=1/60),M.set(Ee?16777215:Te>.5?4182271:16726634),fe.material.color.copy(M).multiplyScalar(Ee?3:1.5+.25*Math.sin(L.time*5)),fe.material.opacity=Te<.5&&Math.sin(L.time*31)>.6?.3:.85,fe.material.map.offset.y=L.time*.12}}},ice(w,J){De(Ze(w,1.4),p("iceM"+!!w.r,()=>{let M=me();return new Kt({map:M,color:10476799,emissive:7325951,emissiveMap:M,emissiveIntensity:.3,metalness:.2,roughness:.06,envMapIntensity:1.6,transparent:!0,opacity:.8})}),J).receiveShadow=!0,Le(w,a(11074559,1.3),J,1.6);let ie=w.r?w.r*1.5:w.w,he=w.r?w.r*1.5:w.l;return V(tt(`icec${ie}${he}`,()=>{let M=[],A=Math.round(ie*he/9e3)+3;for(let L=0;L<A;L++){let W=5+L*7%8,H=(L*.618%1-.5)*ie*.96,fe=((L*.377+.2)%1-.5)*he*.96;Math.abs(H)<ie*.42&&Math.abs(fe)<he*.42||M.push([new Er(h(W)).scale(.7,1.3,.7).translate(h(H),h(W*.4),h(fe)),O(13169407,{metalness:.1,roughness:.08})])}return M.push([new Er(h(6)).translate(h(-ie*.48),h(3),h(-he*.48)),O(13169407,{metalness:.1,roughness:.08})]),M}),J),()=>{}},wind(w,J){let ie=Ye(w.dir),he=Ie(oe),M=w.r?w.r*2:w.w,A=w.r?w.r*2:w.l,L=De(Ze(w,6),new ft({map:he,transparent:!0,depthWrite:!1,opacity:.9}),J);he.center.set(.5,.5);let W=Math.abs(Math.cos(ie))>.7;he.repeat.set(W?A/150:M/150,W?M/260:A/260),w.r&&he.repeat.set(1.4,1.1);let H=L.geometry.attributes.uv;for(let be=0;be<H.count;be++){let Fe=H.getX(be)-.5,Oe=H.getY(be)-.5,pt=-ie-Math.PI/2;H.setXY(be,.5+Fe*Math.cos(pt)-Oe*Math.sin(pt),.5+Fe*Math.sin(pt)+Oe*Math.cos(pt))}he.needsUpdate=!0,De(Ze(w,1),Se(8388576,.08),J),Le(w,a(14221302,.8),J,1);let fe=tt("fan",()=>[[S(22,26,9,20),R()],[N(20,3,10),xe()]]),Te=tt("fanb",()=>[0,1,2,3].map(be=>[m(30,3,9).rotateX(.5).translate(h(0),h(11),0).rotateY(be*Math.PI/4),Ue()])),Ee=[-1,1].map(be=>{let Fe=new Xe;return J.add(Fe),Fe.position.set(-Math.cos(ie)*h(W?M/2-26:0)+(W?0:be*h(M/2-34)),0,-Math.sin(ie)*h(W?0:A/2-26)+(W?be*h(A/2-34):0)),V(fe,Fe),V(Te,Fe)});return(be,Fe)=>{he.offset.y=-Fe.time*1.3*be.power,Ee.forEach(Oe=>{Oe.rotation.y=Fe.time*14})}},portal(w,J){let ie=!!w.dst,he=ie?3520767:16735432,M=w.r;V(tt("port"+M+ie,()=>[[N(M+5,6,4),R()],...[0,1,2,3].map(H=>[m(15,14,11,M+6,7,0).rotateY(H*ci/4+.4),O(ie?2064352:13645978)])]),J);let A=De(new Qt(h(M*2),h(M*2)).rotateX(-Math.PI/2).translate(0,h(5),0),new ft({map:ve,color:he,transparent:!0,depthWrite:!1}),J),L=De(new It(h(M*1.05),h(M*.9),h(70),28,1,!0).translate(0,h(38),0),d(Gt(),he,.5),J),W=De(N(M,2.4,9),a(he,2.4),J);return(H,fe)=>{let Te=fe.time-H.hitAt<.3;A.rotation.y=fe.time*(ie?4:-4),A.material.color.set(he).multiplyScalar(Te?4:1.5),L.material.opacity=.4+.2*Math.sin(fe.time*5)+(Te?.5:0),W.position.y=h(4+4*Math.sin(fe.time*3))}},rail(w,J){let ie=w.x2-w.x,he=w.y2-w.y,M=Math.hypot(ie,he);V(tt("rail"+Math.round(M),()=>{let L=[],W=Math.max(2,Math.round(M/40));for(let H of[-10,10])L.push([I([0,h(16),h(H)],[h(M),h(16),h(H)],h(3.8)),Ue()]);for(let H=0;H<=W;H++){L.push([m(7,5,34,M*H/W,10,0),R()]);for(let fe of[-13,13])L.push([m(5,10,5,M*H/W,5,fe),xe()])}for(let H of[0,M])L.push([S(18,21,15,20).translate(h(H),0,0),R()]);return L}),J);for(let L of[0,M])De(N(11,2.6,16).translate(h(L),0,0),a(_,2.4),J);let A=[0,1,2,3].map(()=>De(new Vt(h(5),8,6).scale(2.6,.8,.8),a(15400959,2.4),J));return J.rotation.y=-Math.atan2(he,ie),(L,W)=>A.forEach((H,fe)=>H.position.set(h(M)*((W.time*.55+fe/4)%1),h(20),h(fe%2?10:-10)))},ramp(w,J){let ie=w.w,he=w.l,M=34,A=h(ie/2),L=h(he/2),W=h(M);V(tt(`ramp${ie}${he}`,()=>[[Et([U([A,0,L],[A,0,-L],[A,W,-L],[A,W,-L]),U([-A,0,-L],[-A,0,L],[-A,W,-L],[-A,W,-L]),U([A,0,-L],[-A,0,-L],[-A,W,-L],[A,W,-L])]),R()],[I([-A-.1,h(7),L],[-A-.1,W+h(12),-L],h(3)),Ue()],[I([A+.1,h(7),L],[A+.1,W+h(12),-L],h(3)),Ue()],...[-1,1].flatMap(fe=>[0,.5,1].map(Te=>[I([fe*(A+.1),W*Te,L-2*L*Te],[fe*(A+.1),W*Te+h(7+5*Te),L-2*L*Te],h(2.2)),xe()]))]),J),De(U([-A,.03,L],[A,.03,L],[A,W+.03,-L],[-A,W+.03,-L]),Pe&&Pe.rampM||ce(),J);let H=De(I([-A,W,-L],[A,W,-L],h(2.6)),a(x,2.6),J);return(fe,Te)=>H.material.color.set(x).multiplyScalar(1.8+Math.sin(Te.time*6))},belt(w,J){let ie=Ye(w.dir),he=Math.abs(Math.cos(ie))>.7,M=he?w.l:w.w,A=he?w.w:w.l,L=K(G.belt);L.userData.cp=1,L.repeat.set(1,A/(M*G.belt.height/G.belt.width)),De(C(M-10,A,5),g(new Kt({map:L,metalness:.3,roughness:.5,emissive:16777215,emissiveMap:L,emissiveIntensity:.25})),J).receiveShadow=!0,V(tt(`belt${M}|${A}`,()=>[[m(9,11,A+6,-M/2,4,0),R()],[m(9,11,A+6,M/2,4,0),R()],[new It(h(7),h(7),h(M),12).rotateZ(Math.PI/2).translate(0,h(1),h(A/2)),xe()],[new It(h(7),h(7),h(M),12).rotateZ(Math.PI/2).translate(0,h(1),h(-A/2)),xe()]]),J);for(let W of[-1,1])De(m(2.5,2.5,A,W*M/2,10.5,0),a(16576010,1.5),J);return J.rotation.y=-ie-Math.PI/2,(W,H)=>{L.offset.y=-H.time*120*(W.power||1)/(M*G.belt.height/G.belt.width)}},turn(w,J){let ie=w.r;V(tt("turnb"+ie,()=>[[S(ie+7,ie+10,5,48),R()],[N(ie+5,3,5,56),Ue()]]),J);let he=new Xe;return J.add(he),V(tt("turn"+ie,()=>[[S(ie,ie,8,48,1),O(3819112)],[S(15,19,9,16,8),xe()],...[0,1,2,3,4,5].map(M=>[m(ie*.62,4,13,ie*.6,10,0).rotateY(M*ci/6),M%2?O(3520767,{roughness:.3}):O(16735432,{roughness:.3})])]),he),De(N(ie-3,2,9.5,56),a(_,1.8),he),(M,A)=>{he.rotation.y=-A.time*(M.speed||.5)*ci}},switch(w,J){let ie=w.r;V(tt("swb"+ie,()=>[[S(ie+7,ie+11,6,28),R()],[N(ie+4,3,6),xe()]]),J);let he=V(tt("swc"+ie,()=>[[S(ie-2,ie,12,28),Ue()],[S(ie*.5,ie*.62,3,20,12),R()]]),J),M=De(N(ie+13,2,2,48),a(16576010,2),J);return(A,L)=>{he.position.y=h(A.on?-4:5),M.visible=!A.on;let W=1+.14*Math.sin(L.time*6);M.scale.set(W,1,W)}},oneway(w,J){let ie=w.w||380,he=Ie(ne);he.repeat.set(Math.round(ie/40),1),he.needsUpdate=!0,De(C(ie,40,1.6),new ft({map:he,blending:Sn,transparent:!0,depthWrite:!1}),J);let M=De(new Qt(h(ie),h(30)).translate(0,h(15),0),new ft({map:Gt(),color:_,transparent:!0,opacity:.4,side:Nt,depthWrite:!1,blending:Sn}),J);return De(m(ie,4,5,0,2,0),a(_,2.2),J),V(tt("ow"+ie,()=>[-1,1].map(A=>[m(12,34,14,A*(ie/2-6),17,0),R()])),J),(A,L)=>{he.offset.y=-L.time*1.2}},chip(w,J){let ie=new Xe;J.add(ie);let he=De(new Er(h(17)).scale(1,1.25,.6),w.had?O(4879492,{transparent:!0,opacity:.5}):g(new Kt({color:55551,emissive:51455,emissiveIntensity:.7,metalness:.4,roughness:.12})),ie);k(l(he.geometry),o,ie).userData.own=1;let M=De(N(24,1.8,0),a(w.had?3828346:_,w.had?.8:2.2),ie);return De(D(30,1),d(f(),_,w.had?.15:.6),J),w.had||De(new It(h(9),h(14),h(110),16,1,!0).translate(0,h(56),0),d(Gt(),_,.35),J),(A,L)=>{ie.position.y=h(30+Math.sin(L.time*4+(A.idx||0))*5),ie.rotation.y=L.time*2,M.rotation.x=Math.sin(L.time*2)*.5}},pit(w,J){return De(D(w.r,1.2),new ft({color:131848}),J),De(N(w.r,4,1.5),a(16722517,1.8),J),V(tt("pit"+w.r,()=>[[N(w.r+8,5,2),z()]]),J),()=>{}},tube(w,J){let he=Array.from({length:41},(Dt,Jt)=>{let on=Pe.tubePt(w,Jt/40);return new te(h(on.x-w.x),h(on.z),h(on.y-w.y))}),M=new te(0,h(4),0),A=new te(h(w.ex-w.x),h(4),h(w.ey-w.y)),L=new vi([M,...he,A]),W=h(26);De(new Ln(L,90,W,16),p("tubeGl",()=>new Kt({color:10476799,transparent:!0,opacity:.2,roughness:.04,metalness:.2,envMapIntensity:2.6,depthWrite:!1,side:Nt})),J);let H=[],fe=new te,Te=new te,Ee=new te(0,0,1),be=Math.max(6,Math.round(L.getLength()/2.6));for(let Dt=0;Dt<=be;Dt++)L.getPointAt(Dt/be,fe),L.getTangentAt(Dt/be,Te),H.push(E(new Wt(W*1.05,h(3.4),6,24).applyQuaternion(new Nn().setFromUnitVectors(Ee,Te)).translate(fe.x,fe.y,fe.z)));let Fe=Et(H),Oe=De(Fe,xe(),J);Oe.castShadow=!0,De(l(Fe),o,J);let pt=[0,1,2,3].map(()=>De(new Wt(W*.8,h(3),6,24),a(x,2.6),J)),st=tt("tbm"+w.r,()=>[[S(w.r+10,w.r+15,7,32),R()],[N(w.r+6,5,8),O(16732120,{roughness:.3})]]);V(st,J);let mt=new Xe;mt.position.set(A.x,0,A.z),J.add(mt),V(st,mt);let tn=De(new Qt(h(w.r*2),h(w.r*2)).rotateX(-Math.PI/2).translate(0,h(9),0),new ft({map:ve,color:x,transparent:!0,depthWrite:!1}),J);return(Dt,Jt)=>{let on=Jt.tubeOpen(Dt);tn.rotation.y=Jt.time*4,tn.material.color.set(on?x:3752014).multiplyScalar(on?1.6:1),pt.forEach((rt,de)=>{let _e=(Jt.time*.5+de/4)%1;L.getPointAt(_e,rt.position),L.getTangentAt(_e,Te),rt.quaternion.setFromUnitVectors(Ee,Te),rt.visible=on})}}},ce=()=>p("rampM",()=>{let w=K(G.top);return g(new Kt({map:w,emissive:16777215,emissiveMap:w,emissiveIntensity:.12,metalness:.3,roughness:.4,side:Nt}))});function Re(w,J){t.remove(J.G),J.G.traverse(ie=>{if(ie.userData.own){ie.geometry.dispose();let he=ie.material.map;he&&he.userData.cp&&he.dispose()}}),se.delete(w)}function ke(w){ee++;let J=b(w.camy),ie=w.tr;ie.time=w.time;for(let he of ie.props){if(he.dead||!ot[he.type]||he.type==="tube"&&!Pe)continue;let M=he.type==="rail"?Math.max(he.y,he.y2):he.type==="tube"?Math.max(he.y,he.ey):he.y,A=he.type==="rail"?Math.min(he.y,he.y2):he.type==="tube"?Math.min(he.y,he.ey):he.y,L=se.get(he);if(!(b(M)>J-78&&b(A)<J+26)){L&&(L.G.visible=!1,L.s=ee);continue}if(!L){if(he.type==="belt"&&!G.belt||he.type==="ramp"&&!G.top)continue;let H=new Xe;t.add(H),L={G:H,up:ot[he.type](he,H)},se.set(he,L)}L.s=ee,L.G.visible=!0,L.G.position.set(v(he.x),he.deck?h(ie.lv(he.deck.i)*il):B(he.x,he.y),b(he.y)),L.up(he,ie)}for(let[he,M]of se)M.s!==ee&&Re(he,M)}let Ve=g0({paint:s,neon:a,inkMat:o,inkOf:l,cvTex:c,once:p,cel:g}),Je=new Map,Ke=x0({paint:s,neon:a,once:p,kit:Ve.kit}),_t=0;function Ge(w,J,ie,he,M){_t++;for(let A of w){let L=Je.get(A.id);if(!L){let fe=new Xe;L={G:fe,sk:A.sk,M:Ve.take(A.sk)},fe.add(L.M.root),k(D(34,1.5),p("mobSh",()=>new ft({map:f(),color:0,transparent:!0,opacity:.6,depthWrite:!1})),fe),k(N(40,2,2,40),p("mobRg",()=>a(16722517,1.6)),fe),t.add(fe),Je.set(A.id,L)}L.n=_t,L.G.position.set(v(A.x),h(A.z)+P(A.x,A.y),b(A.y)),L.G.scale.setScalar((A.k||1)*.76);let W=Math.hypot(A.vx,A.vy),H=A.sk===2;Ve.step(L.M,J,ie,{v:W,flash:A.flash,dir:H&&W>40?Math.atan2(A.vx,A.vy):Math.atan2(M-A.x,he-A.y)})}for(let[A,L]of Je)L.n!==_t&&(t.remove(L.G),L.G.remove(L.M.root),L.G.traverse(W=>{W.geometry&&W.geometry.dispose()}),Ve.give(L.sk,L.M),Je.delete(A))}let At=[];function ut(w,J,ie){w.forEach((he,M)=>{let A=At[M];if(!A){let H=new Xe;A=At[M]={G:H,c:k(new Qt(1,1).translate(0,.5,0),new ft({transparent:!0,alphaTest:.35,side:Nt}),H),b:Array.from({length:6},(fe,Te)=>k(new Qt(1,1).translate(0,.5,0),new ft({transparent:!1,alphaTest:.35,side:Nt,color:Te>4?329226:4016760}),H)),s:k(D(34,1.5),new ft({map:f(),color:0,transparent:!0,opacity:.6,depthWrite:!1}),H),r:k(N(31,2,2,40),a(16722517,1.6),H)},t.add(H)}A.G.visible=!0;let L=p("mobT"+he.img.src,()=>{let H=new In(he.img);return H.colorSpace=yn,H.needsUpdate=!0,H});A.c.material.map!==L&&(A.c.material.map=L,A.c.material.needsUpdate=!0);let W=h(80)*(he.k||1);A.c.scale.set(W*he.face,W*he.img.height/he.img.width,1),A.c.position.y=h(4+Math.sin(ie*7+he.x*.05)*3),A.G.position.set(v(he.x),h(he.z)+P(he.x,he.y),b(he.y)),A.G.rotation.y=J,A.c.rotation.x=-.5,A.c.material.color.setScalar(he.flash?2.6:1.35),A.c.rotation.y=Math.sin(ie*1.7+M*2)*.32,A.b.forEach((H,fe)=>{H.material.map!==L&&(H.material.map=L,H.material.onBeforeCompile=Ee=>{Ee.fragmentShader=Ee.fragmentShader.replace("#include <map_fragment>","diffuseColor.a = texture2D(map, vMapUv).a;")},H.material.needsUpdate=!0),H.scale.copy(A.c.scale),H.rotation.copy(A.c.rotation),H.position.copy(A.c.position);let Te=-(fe+1)*h(2.1);H.translateZ(Te)})});for(let he=w.length;he<At.length;he++)At[he].G.visible=!1}let Qe=()=>p("rock",()=>new Sr(h(16),0)),Pt=[],Cn=(w,J)=>Pt[w]||(Pt[w]=J()),ii=[],Vr=[],ui=null;function qh(w,J){let ie=w?w.shots:[];for(let L=0;L<Math.max(ie.length,Pt.length);L++){let W=Cn(L,()=>{let H=new Xe;return k(Qe(),O(9081244,{metalness:.1,roughness:.8}),H,1),k(p("rockI",()=>l(Qe())),o,H),t.add(H),H});W.visible=L<ie.length,W.visible&&(W.position.set(v(ie[L].x),h(22),b(ie[L].y)),W.rotation.set(J*9,J*7,0))}let he=w?w.rings:[];for(let L=0;L<Math.max(he.length,ii.length);L++){let W=ii[L]||(ii[L]=k(new It(1,1,h(26),64,1,!0).translate(0,h(13),0),d(Gt(),x,.95),t));if(W.visible=L<he.length,W.visible){W.position.set(v(he[L].x),0,b(he[L].y));let H=Math.max(.01,h(he[L].r));W.scale.set(H,1,H),W.material.color.copy(u(he[L].col||"#ff4fd8")).multiplyScalar(2)}}let M=w?w.bolts.filter(L=>L.t<=0):[];for(let L=0;L<Math.max(M.length,Vr.length);L++){let W=Vr[L]||(Vr[L]=(()=>{let H=new Xe;for(let fe=0;fe<3;fe++){let Te=[0,0,0],Ee=[];for(let be=1;be<10;be++){let Fe=[(Math.random()-.5)*1.5,be*2,(Math.random()-.5)*1.5];Ee.push(E(I(Te,Fe,.13-fe*.03))),Te=Fe}k(Et(Ee),a(fe?8380415:16777215,4),H)}return t.add(H),H})());W.visible=L<M.length&&M[L].fx>0,W.visible&&(W.position.set(v(M[L].x),0,b(M[L].y)),W.rotation.y=Math.floor(J*30)*1.7,W.children.forEach((H,fe)=>{H.visible=(Math.floor(J*30)+fe)%2===0}))}let A=w&&w.shield;if(A&&!ui){ui=new Xe;let L=new It(1,1,h(46),28,1,!0,Math.PI/2-1.13,2.26).translate(0,h(27),0);k(L,new ft({map:j,color:16576010,transparent:!0,opacity:.85,side:Nt,depthWrite:!1}),ui),t.add(ui)}if(ui&&(ui.visible=!!A,A)){let L=h(A.r);ui.position.set(v(A.x),0,b(A.y)),ui.scale.set(L,1,L),ui.rotation.y=-A.a;let W=ui.children[0].material;W.opacity=A.off?.2:.85,W.color.set(A.hit?16777215:16576010).multiplyScalar(A.hit?3:1.5)}}let ml=()=>p("zoneT",()=>c(256,256,w=>{let J=w.createRadialGradient(128,128,20,128,128,127);J.addColorStop(0,"rgba(255,255,255,.10)"),J.addColorStop(.7,"rgba(255,255,255,.22)"),J.addColorStop(1,"rgba(255,255,255,.6)"),w.fillStyle=J,w.beginPath(),w.arc(128,128,127,0,ci),w.fill(),w.globalCompositeOperation="destination-out";for(let ie=0;ie<256;ie+=14)for(let he=(ie/14&1)*7;he<256;he+=14)w.beginPath(),w.arc(he,ie,2.6,0,ci),w.fill()})),Ga=()=>p("ringG",()=>new Gi(.962,1,72).rotateX(-Math.PI/2)),$i=()=>p("dashG",()=>Et(Array.from({length:16},(w,J)=>new Gi(.95,1,4,1,J*ci/16,ci/16*.62).rotateX(-Math.PI/2)))),Ni=w=>new ft({transparent:!0,depthWrite:!1,side:Nt,...w}),Va={zone(){let w=new Xe,J=new It(1,1,1,64,1,!0).translate(0,.5,0);return w.userData={f:k(new Ls(1,56).rotateX(-Math.PI/2).translate(0,.07,0),Ni({map:ml()}),w),d:k($i(),Ni({}),w),p:k(Ga(),Ni({}),w),c:k(J,d(Gt(),16777215,.5),w)},w.userData.d.position.y=.12,w.userData.p.position.y=.14,w},box(){let w=new Xe;return w.userData={f:k(new Qt(2,2).rotateX(-Math.PI/2).translate(0,.08,0),Ni({map:j}),w),c:k(new It(Math.SQRT2,Math.SQRT2,1,4,1,!0).rotateY(Math.PI/4).translate(0,.5,0),d(Gt(),16777215,.8),w),n:k(Et([[2,0,1],[2,0,-1]].flatMap(([J,,ie])=>[new bn(J,.06,.05).translate(0,.09,ie),new bn(.05,.06,J).translate(ie,.09,0)])),a(16777215,2),w)},w},dome(){let w=new Xe,J=Ie(j);return J.repeat.set(9,4),J.needsUpdate=!0,w.userData={s:k(new Vt(1,36,14,0,ci,0,Math.PI/2),Ni({map:J,blending:Sn}),w),r:k(Ga(),Ni({}),w),t:J},w.userData.r.position.y=.14,w},beam(){let w=new Xe,J=new It(1,1,1,8).rotateZ(Math.PI/2).translate(.5,0,0);return w.userData={a:k(J,a(16777215,3),w),b:k(J,d(null,16777215,.28),w)},w},cloud(){let w=new Xe;for(let J=0;J<12;J++){let ie=new Rs(new as({map:f(),transparent:!0,depthWrite:!1}));w.add(ie)}return w.userData={},w},arm(){let w=new Xe,J=p("armG",()=>new Vt(1,12,9)),ie=p("armI",()=>l(J));for(let he=0;he<16;he++){let M=new Xe;k(J,O(12079103,{roughness:.25}),M,1),k(ie,o,M),w.add(M)}return w},cross(){let w=new Xe;return w.userData={m:k(Et([$i().clone(),...[0,1,2,3].map(J=>new Qt(.44,.07).rotateX(-Math.PI/2).translate(1,0,0).rotateY(J*ci/4))]),Ni({color:16722517}),w)},w}},Wa={};function Wr(w,J,ie){for(let he in Va){let M=Wa[he]||(Wa[he]=[]),A=w.filter(L=>L.k===he);for(let L=0;L<Math.max(A.length,M.length);L++){let W=M[L],H=A[L];if(!H){W.visible=!1;continue}W||(W=M[L]=Va[he](),t.add(W)),W.visible=!0;let fe=W.userData,Te=u(H.col||"#fff"),Ee=H.a==null?1:H.a;if(W.position.set(v(H.x),h(H.z||0)+P(H.x,H.y),b(H.y)),he==="zone"){let be=Math.max(.01,h(H.r));for(let Fe of[fe.f,fe.d,fe.p,fe.c])Fe.material.color.copy(Te);if(fe.f.scale.set(be,1,be),fe.d.scale.set(be,1,be),fe.d.rotation.y=-J*.7,fe.c.scale.set(be,h(H.h||40),be),fe.f.material.opacity=(H.fill==null?.5:H.fill)*Ee*.55,fe.f.visible=H.fill!==0,fe.c.material.opacity=(H.r<14?.5:.14+.2*(H.pr||0))*Ee,fe.d.material.color.multiplyScalar(1.7),fe.p.visible=H.pr!=null,fe.p.visible){let Fe=Math.max(.01,be*(H.inn?1-H.pr:H.pr));fe.p.scale.set(Fe,1,Fe),fe.p.material.color.multiplyScalar(2.2)}}else if(he==="box"){let be=h(H.r);W.scale.set(be,1,be),fe.c.scale.y=h(H.on?60:16),fe.f.material.color.copy(Te),fe.c.material.color.copy(Te),fe.n.material.color.copy(Te).multiplyScalar(H.on?2.4:1),fe.f.material.opacity=H.on?.5:.18,fe.c.material.opacity=H.on?.6+.3*Math.sin(J*18):.3}else if(he==="dome"){let be=h(H.r);fe.s.scale.set(be,be*.92,be),fe.r.scale.set(be,1,be),fe.s.material.color.copy(Te),fe.s.material.opacity=Ee*(.32+.12*Math.sin(J*10)),fe.r.material.color.copy(Te).multiplyScalar(2),fe.t.offset.x=J*.06}else if(he==="beam"){let be=h(H.x2-H.x),Fe=h(H.y2-H.y),Oe=Math.max(.01,Math.hypot(be,Fe)),pt=h(H.w||3);W.position.y=h((H.z||0)+(H.h||24)),W.rotation.y=-Math.atan2(Fe,be),fe.a.scale.set(Oe,pt,pt),fe.b.scale.set(Oe,pt*3.2,pt*3.2),fe.a.material.color.copy(Te).multiplyScalar(2.6),fe.b.material.color.copy(Te),fe.a.visible=!H.dash||Math.sin(J*30)>-.3}else if(he==="cloud"){let be=h(H.r);W.children.forEach((Fe,Oe)=>{let pt=Oe*2.4+J*(.25+Oe%3*.1),st=be*(Oe%4?.72:.3),mt=.5+Oe%3*.5+.2*Math.sin(J*2+Oe);Fe.position.set(Math.cos(pt)*st,mt,Math.sin(pt)*st),Fe.scale.setScalar(be*1.15),Fe.material.color.set(Oe%2?16751334:13127640),Fe.material.opacity=.42*Ee})}else if(he==="arm"){let be=h(H.x2-H.x),Fe=h(H.y2-H.y),Oe=Math.hypot(be,Fe)||1;W.children.forEach((pt,st)=>{let mt=st/15,tn=Math.sin(J*12-mt*7)*.5*Math.sin(mt*Math.PI);pt.position.set(be*mt-Fe/Oe*tn,.8+Math.sin(mt*Math.PI)*1.7,Fe*mt+be/Oe*tn),pt.scale.setScalar(.42-mt*.17)})}else{let be=h(H.r);W.position.y+=.35,W.rotation.y=-J,W.scale.set(be,1,be),fe.m.material.color.copy(Te).multiplyScalar(2)}}}}let gl=m0({scene:t,u:h,X:v,Z:b,dipAt:P,cel:g,inkOf:l,inkMat:o,once:p}),xl=new Ut,ks=new te,_l=new te,vl=new Nn,yl=new Be;return{mobs:Ve,dress:Ke,set(w){w?We(w):zt();for(let[J,ie]of se)Re(J,ie)},frame(w){let J=w.tr,ie=!!(X&&J&&J.road);X&&(X.visible=ie),ke({...w,tr:J||{props:[]}});{let he=J?J.mobs:[];Ge(he.filter(M=>Ve.has(M.sk)),w.time,w.dt||.016,J?J.py:0,J?J.px:0),ut(he.filter(M=>!Ve.has(M.sk)),w.yaw||0,w.time)}if(qh(J&&J.boss,w.time),Wr(J&&J.fx||[],w.time),gl.draw(J&&J.show||[],J&&J.wx,v(w.camx),b(w.camy)-3,w.dt||.016),!!ie){Z.offset.x=-w.time*3.4;for(let he of ae)he(w.time,J);if(re){let he=re.userData.y;Pe.cells.forEach((M,A)=>{he[A]=M.st===2?he[A]-.5*Math.min(1,w.dt*60):0;let L=M.st===1?Math.sin(w.time*70+A)*.05:0;ks.set(v(M.x)+L,h(-7)+Math.max(-26,he[A]),b(M.y)),_l.set(h(M.sw-4),h(14),h(M.sl-4)),re.setMatrixAt(A,xl.compose(ks,vl,_l)),re.setColorAt(A,yl.set(M.st===1?14696540:5924756))}),re.instanceMatrix.needsUpdate=!0,re.instanceColor&&(re.instanceColor.needsUpdate=!0)}pe&&(pe.visible=!!J.chase,J.chase&&(pe.position.z=b(J.chase.y),J.chase.beast||(p("virus").uniforms.t.value=w.time)))}}}}var Ba=Math.PI*2,sl={bay:[0,0,6.6],rust:[-3.9,.6,2],spire:[-4,1.7,-3.2],crown:[0,3,-7.4],well:[4,1.2,-3],grid:[3.9,.5,2.1],keep:[0,1.5,-.5]},Sy=[["bay","rust"],["rust","spire"],["spire","crown"],["crown","well"],["well","grid"],["grid","keep"]];function M0({cel:n,neon:e,inkOf:t,inkMat:i,glowTex:s,add:r,cvTex:a}){let o=new ai,l=new xn(30,1,1,400),c={sc:o,cam:l,w:0,h:0},d=7,f=(Y=0,ge=1)=>Y+(ge-Y)*((d=d*16807%2147483647)/2147483647);o.background=a(16,512,Y=>{let ge=Y.createLinearGradient(0,0,0,512);ge.addColorStop(0,"#070322"),ge.addColorStop(.35,"#1a0c52"),ge.addColorStop(.7,"#3a1674"),ge.addColorStop(1,"#0e0636"),Y.fillStyle=ge,Y.fillRect(0,0,16,512)});let u=new Ai(16771574,3.4);u.position.set(-6,14,9),o.add(u,new Vi(11839743,5913242,2.1));let p=new Hn(3528959,220,26),g=new Hn(16735432,220,26);p.position.set(-7,6,5),g.position.set(7,6,-3),o.add(p,g);let _=a(128,256,Y=>{Y.fillStyle="#000",Y.fillRect(0,0,128,256);for(let ge=6;ge<250;ge+=12)for(let Se=8;Se<120;Se+=14){let O=f();O<.5||(Y.fillStyle=O>.93?"#ff7ad0":O>.84?"#fcee0a":O>.66?"#7fdfff":"#ffe2b0",Y.globalAlpha=.45+.55*f(),Y.fillRect(Se,ge,O>.8?10:7,6))}Y.globalAlpha=1}),x=(Y,ge=1.1)=>n(new Kt({color:Y,metalness:.3,roughness:.5,emissive:16777215,emissiveMap:_,emissiveIntensity:ge})),h=(Y,ge)=>n(new Kt({color:Y,metalness:.3,roughness:.5,...ge})),y=Y=>{Y=Y.index?Y.toNonIndexed():Y;for(let ge of Object.keys(Y.attributes))["position","normal","uv"].includes(ge)||Y.deleteAttribute(ge);return Y},T=(Y,ge,Se,O,k,$,Q=0)=>y(new ds(Y,ge,Se,2,Math.min(Y,ge,Se)*.12)).rotateY(Q).translate(O,k+ge/2,$),v=(Y,ge,Se,O,k,$,Q=20)=>y(new It(Y,ge,Se,Q)).translate(O,k+Se/2,$),b=(Y,ge,Se,O,k,$=Ba)=>y(new Wt(Y,ge,8,48,$)).rotateX(Math.PI/2).translate(Se,O,k),E=(Y,ge,Se,O,k=1)=>y(new Vt(Y,18,12)).scale(1,k,1).translate(ge,Se,O),m={},S=[],N=[],C=[],D=(Y,ge,Se,O=1)=>{if(!ge.length)return null;let k=Et(ge),$=new ze(k,Se);return Y.add($),O&&Y.add(new ze(t(k),i)),$};function U(Y,ge,Se){let O=new Xe,k=sl[Y];O.position.set(...k),o.add(O),m[Y]={G:O,col:ge,R:Se},D(O,[v(Se,Se*.93,.34,0,-.34,0,48),v(Se*.82,Se*.5,.7,0,-1,0,32),v(Se*.42,.04,1.5,0,-2.45,0,20)],h(2962790)),D(O,[v(Se*.93,Se*.93,.05,0,0,0,48)],h(1712200),0),D(O,[b(Se*1,.045,0,-.08,0),b(Se*.8,.03,0,-.72,0)],e(ge,2.4),0);let $=new Rs(new as({map:s(),color:ge,transparent:!0,opacity:.42,depthWrite:!1,blending:Sn}));return $.scale.set(Se*4.6,Se*2.6,1),$.position.y=-1.2,O.add($),O}function I(Y,ge,Se,O,k){let $=[],Q=[];for(let X=0;X<Se;X++){let G=X*2.4+f(-.2,.2),se=ge+(Y*.86-ge)*Math.sqrt((X+.5)/Se),ee=f(.2,.36),ae=f(O,k)*(1.15-.4*se/Y),re=Math.cos(G)*se,pe=Math.sin(G)*se,Pe=Math.floor(f(0,3))*.35;$.push(T(ee,ae,ee*f(.8,1.2),re,0,pe,Pe)),ae>k*.55&&($.push(T(ee*.62,ae*.28,ee*.62,re,ae,pe,Pe)),Q.push(v(.012,.02,ae*.3,re,ae*1.27,pe,6))),X%3===0&&Q.push(T(ee*1.06,.035,ee*1.06,re,ae*.7,pe,Pe))}return[$,Q]}{let Y=U("bay",3528959,1.95),[ge,Se]=I(1.95,1,24,.5,1.7);D(Y,ge,x(5927120,1.5)),D(Y,Se,e(5230847,2.6),0),D(Y,[v(.72,.8,.22,0,0,0,40)],h(4872860)),D(Y,[v(.6,.6,.04,0,.2,0,40)],e(1869512,.9),0),D(Y,[b(.66,.04,0,.25,0)],e(16743120,2.6),0);let O=D(Y,[v(.05,.05,.3,0,.35,0,10),y(new oi(.3,.26,24)).rotateX(Math.PI).translate(0,.42,0),v(.33,.33,.09,0,.54,0,8),E(.13,0,.66,0)],h(16576010));S.push([Y.children[Y.children.length-2],7],[Y.children[Y.children.length-1],7])}{let Y=U("rust",16747066,1.85),[ge]=I(1.85,1.05,13,.3,.8);D(Y,ge,x(11036234,1.1));let Se=[],O=[];for(let[X,G,se]of[[-.9,-.6,1.9],[-.55,-.95,2.2],[.95,-.7,1.7]])Se.push(v(.11,.17,se,X,0,G,16)),O.push(b(.125,.025,X,se,G),b(.15,.02,X,se*.6,G)),N.push([X,se,G,Y]);D(Y,Se,h(10115642)),D(Y,O,e(16738858,2.8),0);let k=[];for(let X=0;X<14;X++){let G=X*Ba/14;k.push(y(new ds(.24,.2,.22,2,.04)).translate(.86,0,0).rotateZ(G))}k.push(y(new Wt(.72,.13,10,48)));let $=D(Y,k,h(13138490,{metalness:.6})),Q=Y.children.length-2;for(let X of[Y.children[Q],Y.children[Q+1]])X.position.set(.12,1,.1),X.rotation.x=-.25,S.push([X,.5,"z"]);D(Y,[T(.3,.9,.3,.12,0,.1)],h(9069136))}{let Y=U("grid",6287498,1.85),[ge,Se]=I(1.85,1.1,9,.25,.75);D(Y,ge,x(4155992,.8)),D(Y,Se,e(6287498,2.2),0);let O=[],k=[];for(let Q=0;Q<17;Q++){let X=Q*2.4+1,G=Q<2?.25*Q:.45+1.15*Math.sqrt(Q/17),se=Q<2?1.5-Q*.4:f(.3,.75),ee=Math.cos(X)*G,ae=Math.sin(X)*G,re=Q<2?.62:f(.22,.34);O.push(v(.04+re*.08,.07+re*.12,se,ee,0,ae,8)),k.push(E(re,ee,se+re*.3,ae,.8),E(re*.7,ee+re*.6,se,ae+re*.3,.8),E(re*.65,ee-re*.5,se+re*.1,ae-re*.4,.8))}D(Y,O,h(6965812)),D(Y,k,h(3585130));let $=[];for(let Q=0;Q<16;Q++)$.push(E(.05,f(-1.4,1.4),f(.5,1.7),f(-1.2,1.2)));D(Y,$,e(13238138,2.4),0)}{let Y=U("well",9075711,1.85);D(Y,[v(.86,.86,.06,0,0,0,40)],new ft({color:328463}),0),D(Y,[y(new Wt(.95,.12,10,48)).rotateX(Math.PI/2).translate(0,.06,0)],h(4868742));let ge=[],Se=[];for(let k=0;k<16;k++){let $=k*Ba/16,Q=.6+.75*Math.abs(Math.sin(k*2.1)),X=1.4+.12*(k%2);ge.push(T(.3,Q,.24,0,0,0).rotateY(-$+Math.PI/2).translate(Math.cos($)*X,0,Math.sin($)*X)),Se.push(T(.05,Q*.9,.26,0,.03,0).rotateY(-$+Math.PI/2).translate(Math.cos($)*X,0,Math.sin($)*X))}D(Y,ge,h(4868256,{metalness:.5})),D(Y,Se,e(9075711,2.4),0);let O=new ze(new It(.5,.8,4.4,32,1,!0).translate(0,2.2,0),r(null,6970623,.26));Y.add(O),C.push(O);for(let k=0;k<3;k++){let $=new ze(b(.72-k*.1,.03,0,0,0),e(12101887,2.4));Y.add($),N.push([$,k])}}{let Y=U("spire",16743120,1.85),[ge,Se]=I(1.85,1.15,11,.3,.9);D(Y,ge,x(10115784,1.4)),D(Y,Se,e(16743120,2.4),0);let O=[],k=[];for(let $=0;$<17;$++){let Q=.72*(1-$/19);O.push(y(new ds(Q,.15,Q,2,.03)).rotateY($*.24).translate(0,.1+$*.165,0)),$%2&&k.push(y(new ds(Q*1.06,.03,Q*1.06,1,.01)).rotateY($*.24).translate(0,.18+$*.165,0))}O.push(y(new oi(.07,.6,12)).translate(0,3.15,0)),D(Y,O,h(10513112)),D(Y,k,e(16751334,2.6),0);for(let $=0;$<2;$++){let Q=new ze(y(new Wt(.8-$*.22,.03,8,48)),e($?8380415:16751334,2.6));Q.position.y=1.5+$*.75,Y.add(Q),S.push([Q,$?-.9:.7,"tilt"])}}{let Y=U("crown",16576010,2.2),[ge,Se]=I(2.2,1.45,16,.5,1.2);D(Y,ge,x(8024256,1.4)),D(Y,Se,e(16576010,2.2),0);let O=[],k=[];for(let $=0;$<3;$++)O.push(v(1.2-$*.24,1.3-$*.24,.3,0,$*.3,0,40));for(let $=0;$<14;$++){let Q=$*Ba/14;O.push(v(.05,.06,.45,Math.cos(Q)*1.08,.3,Math.sin(Q)*1.08,10))}O.push(v(.3,.46,2,0,.9,0,12),v(.44,.3,.22,0,2.9,0,12)),D(Y,O,h(9076936));for(let $=0;$<8;$++){let Q=$*Ba/8;k.push(y(new oi(.1,.62,8)).translate(0,.31,0).rotateZ(-.22).translate(.42,3.1,0).rotateY(Q))}k.push(b(.46,.07,0,3.12,0)),D(Y,k,h(16762938,{emissive:13142528,emissiveIntensity:.5,metalness:.7})),D(Y,[E(.2,0,3.45,0)],e(16734912,2.8),0),D(Y,[b(1.24,.03,0,.32,0),b(1,.03,0,.62,0)],e(16576010,2.4),0)}{let Y=U("keep",16730734,1.75),[ge,Se]=I(1.75,1.2,10,.25,.6);D(Y,ge,x(6965904,1.2)),D(Y,Se,e(16743120,2.2),0);let O=(se,ee,ae)=>{let pe=[],Pe=[];for(let wt=0;wt<=4;wt++)for(let zt=0;zt<4;zt++)for(let We=0;We<12;We++){let Gt=We/12*2-1,dt=1-wt/4,tt=se*(.42+.58*dt**1),V=ee*(1-dt)**.62+.5*ee*dt*dt*Math.abs(Gt)**5,R=zt*Math.PI/2,xe=Gt*tt,Ue=tt;pe.push(xe*Math.cos(R)+Ue*Math.sin(R),ae+V,-xe*Math.sin(R)+Ue*Math.cos(R))}let $e=48;for(let wt=0;wt<4;wt++)for(let zt=0;zt<$e;zt++){let We=wt*$e+zt,Gt=wt*$e+(zt+1)%$e;Pe.push(We,Gt,We+$e,Gt,Gt+$e,We+$e)}let le=new xt;le.setAttribute("position",new je(pe,3)),le.setAttribute("uv",new je(new Float32Array(pe.length/3*2),2)),le.setIndex(Pe);let jt=le.toNonIndexed();return jt.computeVertexNormals(),jt},k=[],$=[],Q=[];$.push(y(new It(.86,1.12,.5,4,1)).rotateY(Math.PI/4).translate(0,.25,0));let X=.5;for(let se=0;se<5;se++){let ee=.56-se*.085,ae=.34-se*.02;k.push(T(ee*2,ae,ee*2,0,X,0)),Q.push(T(ee*2.04,.045,ee*2.04,0,X+ae*.45,0)),X+=ae,$.push(O(ee*1.52,.24,X-.03)),X+=.17}D(Y,k,h(15260916));let G=D(Y,$,h(4864652,{side:Nt}));D(Y,Q,e(16765562,2.4),0),D(Y,[v(.03,.05,.4,0,X+.02,0,10)],h(16762938)),D(Y,[E(.09,0,X+.46,0)],e(16730734,3),0)}let q=[];for(let[Y,ge]of Sy){let Se=new te(...sl[Y]),O=new te(...sl[ge]),k=O.clone().sub(Se),$=new te(k.x,0,k.z).normalize();Se.addScaledVector($,m[Y].R),O.addScaledVector($,-m[ge].R);let Q=Se.clone().lerp(O,.5);Q.y+=.35;let X=new Mr(Se,Q,O),G=y(new Ln(X,20,.075,8));G.scale(1,1,1),o.add(new ze(G,h(3819142)),new ze(t(G),i));for(let se=0;se<4;se++){let ee=new ze(new Vt(.06,8,6),e(se%2?16743120:5230847,3));o.add(ee),q.push([ee,X,se/4])}}let K=Array.from({length:14},(Y,ge)=>{let Se=new ze(new Vt(.05,6,5).scale(2.4,.7,.8),e(ge%3?16771488:16734842,2.6));o.add(Se);let O=Object.values(m)[ge%7];return{m:Se,z:O,r:O.R*f(.75,1.25),y:f(.9,2.2),v:f(.25,.6)*(ge%2?1:-1),p:f(0,Ba)}}),P=a(256,160,Y=>{for(let ge=0;ge<26;ge++){let Se=128+Math.cos(ge*2.4)*84*Math.sqrt(ge/26),O=92+Math.sin(ge*2.4)*32*Math.sqrt(ge/26)-12*Math.cos((Se-128)/60),k=34-ge*.5,$=Y.createRadialGradient(Se,O-5,2,Se,O,k);$.addColorStop(0,"rgba(255,255,255,.55)"),$.addColorStop(.55,"rgba(255,255,255,.22)"),$.addColorStop(1,"rgba(255,255,255,0)"),Y.fillStyle=$,Y.fillRect(0,0,256,160)}}),B=Array.from({length:46},(Y,ge)=>{let Se=new Rs(new as({map:P,color:new Be(["#6a4fd0","#9a5ad8","#e07ac8","#5a6ae0"][ge%4]),transparent:!0,opacity:.62,depthWrite:!1})),O=-26+40*(ge/46),k=f(7,12);return Se.scale.set(k,k*.55,1),Se.position.set(f(-13,13),-3.9+f(-.6,.5),O),Se.renderOrder=-1,o.add(Se),{q:Se,v:f(.12,.35),x:Se.position.x}}),F=Array.from({length:9},()=>{let Y=new Rs(new as({map:P,color:16756864,transparent:!0,depthWrite:!1}));return o.add(Y),Y}),z=new te,Z=new te,ne=new te,oe=Object.keys(sl),ve=new ze(new It(1,1.25,3.4,32,1,!0).translate(0,1.7,0),r(null,16576010,.3)),j=new Xe,ue=y(new oi(.42,.75,4)).rotateX(Math.PI);j.add(new ze(ue,e(16576010,1.5)),new ze(t(ue),i));let me=new ze(b(1,.05,0,0,0),e(16576010,2.6));o.add(ve,j,me);let Me={bay:2.3,rust:2.9,spire:4.1,crown:4.5,well:2.3,grid:2.8,keep:4.2};return c.step=(Y,ge)=>{let Se=Y.time;{let re=Y.here>=0?Y.zones[Y.here]:null;if(ve.visible=j.visible=me.visible=!!re,re){let pe=m[re.id].G.position,Pe=Se*.7%1;ve.position.set(pe.x,pe.y,pe.z),ve.material.opacity=.2+.1*Math.sin(Se*4),j.position.set(pe.x,pe.y+Me[re.id]+.45+.22*Math.abs(Math.sin(Se*3.2)),pe.z),j.rotation.y=Se*1.6,me.position.set(pe.x,pe.y+.12,pe.z),me.scale.setScalar(m[re.id].R*(.6+.6*Pe))}q.forEach(([pe],Pe)=>{pe.visible=Y.zones[Math.floor(Pe/4)+1].open})}for(let[re,pe,Pe]of S)Pe==="z"?re.rotation.z=Se*pe:Pe==="tilt"?re.rotation.set(Math.PI/2+.35*Math.sin(Se*pe),.35*Math.cos(Se*pe),0):re.rotation.y=Se*pe;let O=0;for(let re of N)if(re.length===2){let pe=(Se*.22+re[1]/3)%1;re[0].position.y=.2+pe*3.4,re[0].scale.setScalar(1-.35*pe),re[0].visible=pe<.96}else for(let pe=0;pe<3;pe++){let Pe=(Se*.3+pe/3+O*.13)%1,$e=F[O++];re[3].localToWorld(Z.set(re[0]+Pe*.4,re[1]+Pe*1,re[2])),$e.position.copy(Z),$e.scale.set(.5+Pe*1.1,.35+Pe*.7,1),$e.material.opacity=.6*(1-Pe)}for(let re of C)re.material.opacity=.22+.07*Math.sin(Se*2.2);for(let[re,pe,Pe]of q)pe.getPoint((Se*.16+Pe)%1,re.position);for(let re of K){let pe=re.p+Se*re.v,Pe=re.z.G.position;re.m.position.set(Pe.x+Math.cos(pe)*re.r,Pe.y+re.y,Pe.z+Math.sin(pe)*re.r),re.m.rotation.y=-pe+Math.PI/2}for(let re of B)re.q.position.x=((re.x+Se*re.v+14)%28+28)%28-14;oe.forEach((re,pe)=>{let Pe=m[re].G;Pe.position.y=sl[re][1]+.09*Math.sin(Se*.9+pe*1.3)});let k=Y.zoom*Y.zoom*(3-2*Y.zoom),$=.86,Q=Y.box,X=Q.w/Q.h>1.15,G=13.2,se=14.6,ee=46,ae=Math.min(Q.w/G,Q.h/se)*(.88+.12*Y.in)*(1+1.5*k);ne.set(0,.6,-.5),Y.sel!=null&&ne.lerp(Z.copy(m[Y.zones[Y.sel].id].G.position).add({x:0,y:.8,z:0}),k),l.position.set(ne.x+Y.px*2.2+ge[0]*.5,ne.y+Math.sin($)*ee+Y.py*1.6+ge[1]*.4,ne.z+Math.cos($)*ee),l.up.set(0,1,0),l.lookAt(ne),l.fov=2*Math.atan(Y.h/2/(ae*ee))*180/Math.PI,l.aspect=Y.w/Y.h,l.updateProjectionMatrix();{let re=l.projectionMatrix.elements;re[8]=-(Q.x+Q.w/2-Y.w/2)/(Y.w/2),re[9]=(Q.y+Q.h/2-Y.h/2)/(Y.h/2),l.projectionMatrixInverse.copy(l.projectionMatrix).invert()}return l.updateMatrixWorld(),Y.zones.map(re=>(z.copy(m[re.id].G.position),z.z+=m[re.id].R*1.12,z.y-=.7,z.project(l),[(z.x+1)/2*Y.w,(1-z.y)/2*Y.h]))},c}var zs=Math.PI*2,cr=(n,e,t)=>Math.max(e,Math.min(t,n)),P0=(n,e)=>n+Math.random()*(e-n),hl=(n,e,t)=>n+(e-n)*t,an=22.8,vt=10,Ur=6.2,Vh=.82,Ey=329226,Wn=3520767,ni=16735432,Ty=.68,Fr=-8,gs=Ur-1.25,xs=n=>n<gs?-Vh+.1*(n/gs)**2:n<Ur?hl(-Vh+.1,0,qi.smoothstep(n,gs,Ur)*.55+(n-gs)/(Ur-gs)*.45):0,Tt,pn,Zn,mi,Uf,or,$n=0,Oa=0,_s=270,vs=470,hi=1,Or=!1,lr,ti,al,hr,Jn,ol,ll,Ha,b0;var Of,Hf,Br,ul,vn,Gh,Ii,Hr,wy,ms,I0=[],rr=[Wn,ni],Wh=[],L0={value:2},Ay={value:.054};function ys(n){return n.onBeforeCompile=e=>{e.uniforms.toon=L0,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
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
  #include <opaque_fragment>`)},n}function S0(n,e,t,i,s,r=0){let a=n.onBeforeCompile,o=Object.prototype.hasOwnProperty.call(n,"onBeforeCompile"),l=c=>c.toFixed(4);return n.customProgramCacheKey=()=>["gf",e,t,i,s,o,r].join(),n.onBeforeCompile=c=>{o&&a(c),c.uniforms.gT=vn.t,c.uniforms.gK=vn.k,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 gW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
gW = (modelMatrix * vec4(transformed, 1.)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 gW; uniform float gT, gK;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  { float mx = max(max(diffuseColor.r, diffuseColor.g), diffuseColor.b), mn = min(min(diffuseColor.r, diffuseColor.g), diffuseColor.b), sat = smoothstep(.12, .4, mx - mn) * ${l(i)}; vec3 dk = mix(vec3(.34,.27,.80), vec3(1.), sat); diffuseColor.rgb *= dk; totalEmissiveRadiance *= dk;
    vec2 p = gW.xz / ${l(e)}, f = fwidth(p) * 1.1, d = abs(fract(p - .5) - .5), w = vec2(.016), l = smoothstep(w + f, w, d) * min(vec2(1.), (w * 2. + f) / max(f * 2., vec2(1e-4))); float run = pow(1. - fract(gW.z / 26. + gT * .5), 10.), g = max(l.x, l.y);
    vec3 c = mix(vec3(.16,.62,1.), vec3(1.,.27,.74), smoothstep(-${l(t)}, ${l(t)}, gW.x)); totalEmissiveRadiance += c * (g * (.36 + .9 * run) + (exp(-d.x * 11.) + exp(-d.y * 11.)) * .055) * ${l(s)} * gK * (1. - sat * .8); ${r?`{ float q = length(gW.xz), sl = smoothstep(${l(gs-.15)}, ${l(gs+.1)}, q) * (1. - smoothstep(${l(Ur-.12)}, ${l(Ur)}, q)), fr = .5 - .5 * gW.z / max(q, .01), sh = mix(1., mix(.30, .62, fr), sl) * mix(.80, 1., smoothstep(${l(gs-2.2)}, ${l(gs+.4)}, q)); diffuseColor.rgb *= sh; totalEmissiveRadiance *= sh; // the slope falls into shade, darkest on the near side; ribs of light run down it
    float an = atan(gW.z, gW.x) * 5.7296, rb = abs(fract(an) - .5), rw = fwidth(an) * .9; if (rw < .4) totalEmissiveRadiance += c * sl * smoothstep(.045 + rw, .045, rb) * .55; }`:""} }`)},n}var E0={},Gn=(n,e)=>E0[n]||(E0[n]=e()),Vn=(n,e={})=>Gn("p"+n+JSON.stringify(e),()=>ys(new Kt(Object.assign({color:n,metalness:.45,roughness:.34},e)))),zf=(n=12175060,e=.2)=>Vn(n,{metalness:.95,roughness:e}),bi=(n,e=2.4)=>new ft({color:new Be(n).multiplyScalar(e)}),ur=Gn("ink",()=>{let n=new ft({color:Ey,side:Un});return n.onBeforeCompile=e=>{e.uniforms.iw=Ay,e.vertexShader=`uniform float iw;
`+e.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normal * iw;")},n}),zr=n=>{let e=n.clone();for(let t of Object.keys(e.attributes))t!=="position"&&e.deleteAttribute(t);return e=Nh(e,.001),e.computeVertexNormals(),e};function mn(n,e,t,i=!0){let s=new ze(n,e);return s.castShadow=i,s.receiveShadow=!0,t.add(s),s.add(new ze(zr(n),ur)),s}var Nr=(n,e=48)=>new Ds(n.map(t=>new we(t[0],t[1])),e);function Ji(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new Ps(i);return s.colorSpace=yn,s}var kr=()=>Gn("gt",()=>Ji(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)})),Ry=()=>Gn("bt",()=>Ji(256,256,n=>{n.translate(128,128);for(let e=0;e<26;e++){n.strokeStyle=`rgba(255,255,255,${.15+Math.random()*.6})`,n.lineWidth=1+Math.random()*3;let t=74+Math.random()*52,i=Math.random()*zs;n.beginPath(),n.arc(0,0,t,i,i+.5+Math.random()*1.5),n.stroke()}})),Di=(n,e,t=1)=>new ft({map:n,color:e,transparent:!0,opacity:t,depthWrite:!1,side:Nt,blending:Sn}),Ff={},Gr=n=>{if(Ff[n])return Ff[n];let e=new Be(16777215);try{let t=/(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(n);t?e.setRGB(t[1]/255,t[2]/255,t[3]/255,yn):e.set(n)}catch{}return Ff[n]=e},T0={};function cl(n,e){return T0[n+e]||(T0[n+e]=(()=>{let t=n==="crown"?Tf("crown",e,1.24,1.36,.2,.2):Tf("ring",e,1.66,1.12,.2,0);return t.capM=ys(new Kt({map:t.map,metalness:.3,roughness:.36,envMapIntensity:.9,emissive:16777215,emissiveMap:t.map,emissiveIntensity:.1})),t.sideM=ys(new Kt({vertexColors:!0,metalness:.55,roughness:.3})),t.neonM=new ft({vertexColors:!0,color:new Be(1.2,1.2,1.2)}),t})())}var w0=(n,e,t)=>Gn("boss"+n+t,()=>{let i=e.clone();return i.onBeforeCompile=e.onBeforeCompile,i.color=new Be(1,.36,.4),i.emissive=new Be(9043992),i.emissiveMap=null,i.emissiveIntensity=.55,i});function A0(n,e,t){for(let[i,s,r]of[[n.cap,t?w0(t,n.capM,0):n.capM,!0],[n.side,t?w0(t,n.sideM,1):n.sideM,!0],[n.neon,n.neonM,!1]])if(i){let a=new ze(i,s);a.castShadow=r,a.receiveShadow=r,e.add(a)}e.add(new ze(n.ink,ur))}var kf=(n,e,t,i)=>{let s=n.attributes.position;for(let r=0;r<s.count;r++){let a=s.getX(r),o=s.getY(r),l=s.getZ(r),c=Math.hypot(a,l),d=Math.atan2(l,a),f=Math.cos(d*e+i*(o-.5)),u=1+t*(f>0?f:f*.55)*Math.min(1,Math.max(0,(c-.44)*3));s.setX(r,a*u),s.setZ(r,l*u)}return n.computeVertexNormals(),n},Cy=()=>Gn("base",()=>({tip:Nr([[0,0],[.09,.03],[.16,.16],[.2,.42],[.42,.5],[.42,.6],[0,.6]],20),hull:kf(Nr([[.42,.5],[.56,.51],[.74,.56],[.92,.64],[1.06,.74],[1.13,.84],[1.1,.92],[.98,.97],[.4,.98]],84),7,.13,5),core:new Wt(1.1,.07,8,28).rotateX(Math.PI/2).translate(0,.93,0),neck:kf(Nr([[.3,.96],[1.04,.96],[1.07,1.04],[1.02,1.16],[.96,1.26],[.94,1.34],[.86,1.38],[.3,1.39]],84),9,.07,4),collar:Nr([[.43,1.5],[.61,1.5],[.61,1.88],[.55,1.96],[.45,1.94],[.43,1.84]],40),pic:new Ls(.44,40).rotateX(-Math.PI/2),glass:new Vt(.47,28,10,0,zs,0,Math.PI/2).scale(1,.42,1),pool:new Qt(6.8,6.8).rotateX(-Math.PI/2),blur:new Gi(1.4,2.3,64,1).rotateX(-Math.PI/2),shield:new Vt(2.55,32,20)})),ps={},Hh=0;function fl(n,e=pn){let t=Cy(),i=new Xe,s=new Xe,r=new Xe,a=new Xe,o=new Xe,l=new Xe,c=new Xe;i.add(s),s.add(r,c),r.add(l,o,a);let d=n.side?16722517:61695;mn(t.tip,zf(14674160,.14),l),mn(t.hull,Vn(2304568,{metalness:.8,roughness:.3}),l),l.add(new ze(t.core,bi(n.glow,2.4))),mn(t.neck,zf(5858679,.28),l),mn(t.collar,Vn(new Be(n.color).getHex(),{metalness:.75,roughness:.2}),a),A0(cl("ring",n.w),o);{let C=Gn("bl"+n.w,()=>{let U=If(n.w);return U.ink=zr(U.body),U.edgeM=new ft({color:new Be(U.col).multiplyScalar(1.5),side:Nt}),U}),D=new ze(C.body,Gn("bladeM",()=>ys(new Kt({vertexColors:!0,metalness:.45,roughness:.28}))));D.castShadow=D.receiveShadow=!0,o.add(D,new ze(C.ink,ur),new ze(C.edge,C.edgeM))}A0(cl("crown",n.c),a,n.boss&&n.c);let f=new In(n.img);f.colorSpace=yn,f.needsUpdate=!0,f.anisotropy=4;let[u,p,g]=n.face;f.repeat.set(2*g/256,2*g/256),f.offset.set((u-g)/256,1-(p+g)/256);let _=new ze(t.pic,new ft({map:f,toneMapped:!1}));_.position.y=1.9,c.add(_);let x=new ze(t.glass,Gn("glass",()=>new Kt({color:16777215,transparent:!0,opacity:.16,roughness:.02,metalness:.2,envMapIntensity:2.4,depthWrite:!1})));x.position.y=1.92,c.add(x);let h=Gn("plainb"+n.kin+n.color+!!n.boss,()=>{let C=If("_"+(n.kin||"iron"),1.2,1.42,2.62,n.boss?"#8a1430":n.color);return C.ink=zr(C.body),C.edgeM=new ft({color:new Be(C.col).multiplyScalar(1.5),side:Nt}),C}),y=new Xe;y.visible=!1,y.add(new ze(h.body,Gn("bladeM")),new ze(h.ink,ur),new ze(h.edge,h.edgeM)),mn(Gn("plainh",()=>kf(Nr([[.3,1.08],[1.26,1.08],[1.38,1.13],[1.42,1.2],[1.36,1.29],[1.2,1.36],[.3,1.38]],96),8,.05,6)),Vn(3819112,{metalness:.6,roughness:.3}),y),r.add(y),Hr&&n.fac&&Hr.dress.dressTop(n,{cg:a,pg:c,pic:_});let T=new ze(t.pool,Di(kr(),d,.42)),v=new ze(t.blur,Di(Ry(),d,.3));i.add(T),v.position.y=1.32,s.add(v);let b=new ze(t.shield,new rn({transparent:!0,depthWrite:!1,side:Nt,blending:Sn,uniforms:{t:{value:0}},vertexShader:"varying vec3 n, v, p; void main(){ vec4 q = modelViewMatrix * vec4(position,1.); n = normalMatrix * normal; v = -q.xyz; p = position; gl_Position = projectionMatrix * q; }",fragmentShader:"uniform float t; varying vec3 n, v, p; void main(){ float f = pow(1. - abs(dot(normalize(n), normalize(v))), 2.); float h = step(.92, fract(p.y * 2.2 - t * 1.4)); gl_FragColor = vec4(vec3(.35,.72,1.) * (f * 1.1 + h * .18 + .03), 1.); }"}));b.position.y=1,b.visible=!1,i.add(b);let E=16,m=new xt;m.setAttribute("position",new sn(new Float32Array(E*6),3)),m.setAttribute("color",new sn(new Float32Array(E*6),3));let S=[];for(let C=0;C<E-1;C++)S.push(C*2,C*2+1,C*2+2,C*2+1,C*2+3,C*2+2);m.setIndex(S);let N=new ze(m,Gn("tr",()=>new ft({vertexColors:!0,transparent:!0,depthWrite:!1,side:Nt,blending:Sn})));return N.frustumCulled=!1,e.add(N),e.add(i),{root:i,tilt:s,spin:r,cg:a,rg:o,bg:l,pg:c,plain:y,pic:_,pool:T,blur:v,shield:b,trail:N,lx:0,lz:0,img:n.img,f}}function Py(n){let e=ps[n];pn.remove(e.root,e.trail),e.f.dispose(),e.trail.geometry.dispose(),delete ps[n]}function Iy(n){Hh++;let e=n.time;for(let t of n.tops){let i=ps[t.key];if(i||(i=ps[t.key]=fl(t)),i.stamp=Hh,i.img!==t.img&&t.img.complete&&(i.img=i.f.image=t.img,i.f.needsUpdate=!0),i.root.visible=!t.hide,i.trail.visible=!t.hide,t.hide)continue;let s=(t.x-_s)/an,r=(t.y-vs)/an,a=Math.hypot(s,r),o=a>vt?0:xs(a),l=o+t.h,c=t.vx/an,d=t.vy/an;i.root.position.set(s,l,r);let f=cr(t.spin,0,1),u=t.stop?0:.02+(1-f)*.2+t.wob,p=e*(9-4*f)+t.side*2,g=1-Math.exp(-9*n.dt);i.lx=hl(i.lx,cr(d*.018,-.3,.3)+Math.sin(p)*u,g),i.lz=hl(i.lz,cr(-c*.018,-.3,.3)+Math.cos(p)*u,g),i.pic.rotation.y=n.yaw||0,i.tilt.rotation.set(i.lx+(t.pitch||0)+t.tumble*.8,0,i.lz+t.tumble),i.spin.rotation.y=-t.ang,i.blur.rotation.y=t.ang*.31,i.blur.material.opacity=.42*f;let _=t.h-(t.fz||0);i.pool.position.y=.06-_,i.pool.material.opacity=.42*cr(1-_/5,0,1),i.pool.visible=a<vt+1||!!t.road,i.root.scale.setScalar((t.s||1)*Ty);{let b=t.burst||0,E=(m,S,N,C,D,U)=>{if(!b){m.userData.b&&(m.position.set(0,0,0),m.rotation.set(0,0,0),m.userData.b=0);return}m.userData.b=1,m.position.set(S*b,Math.max(-1.1,N*b-7*b*b),C*b),m.rotation.set(D*b,0,U*b)};E(i.cg,2.6,8.5,.8,5,7),E(i.pg,.4,9.5,-.6,.6,.4),E(i.rg,-3.2,5.5,1.6,4,-6),E(i.bg,.8,3,-2.4,-7,3),b?(i.blur.visible=i.pool.visible=!1,i.trail.visible=!1):i.blur.visible=!0}i.shield.visible=!!t.shield&&!t.burst,i.shield.material.uniforms.t.value=e;let x=i.trail.geometry.attributes.position,h=i.trail.geometry.attributes.color,y=t.trail,T=y.length,v=Gr(t.trailCol);if(i.trail.visible=T>2,t.burst&&(i.trail.visible=!1),T>2){for(let b=0;b<16;b++){let E=Math.min(b,T-1),m=y[Math.max(0,E-1)],S=y[Math.min(T-1,E+1)],N=Math.hypot(S.x-m.x,S.y-m.y)||1,C=E/T,D=(3+17*C*C)/an,U=-(S.y-m.y)/N*D,I=(S.x-m.x)/N*D,q=(y[E].x-_s)/an,K=(y[E].y-vs)/an,P=xs(Math.min(vt,Math.hypot(q,K)))+.12+(t.fz||0);x.setXYZ(b*2,q+U,P,K+I),x.setXYZ(b*2+1,q-U,P,K-I);let B=.75*C;h.setXYZ(b*2,v.r*B,v.g*B,v.b*B),h.setXYZ(b*2+1,v.r*B,v.g*B,v.b*B)}x.needsUpdate=h.needsUpdate=!0}}for(let t in ps)ps[t].stamp!==Hh&&(ps[t].root.visible=ps[t].trail.visible=!1,Hh-ps[t].stamp>1200&&Py(t))}var R0=n=>{for(;n.children.length;)n.children.pop().traverse(t=>{t.geometry&&t.geometry.dispose()})},zh=(n,e,t,i,s,r,a=.05)=>{let o=new fn,l=Math.max(2,Math.ceil((i-t)/.09));for(let c=0;c<=l;c++){let d=t+(i-t)*c/l;o[c?"lineTo":"moveTo"](Math.cos(d)*e,Math.sin(d)*e)}for(let c=l;c>=0;c--){let d=t+(i-t)*c/l;o.lineTo(Math.cos(d)*n,Math.sin(d)*n)}return new _n(o,{depth:s,bevelEnabled:a>0,bevelSize:a,bevelThickness:a,bevelSegments:1}).rotateX(Math.PI/2).translate(0,r+s,0)};function Ly(n,e,t,i,s){let r=[],a=Math.max(4,Math.ceil((i-t)/.06));for(let o=0;o<=a;o++){let l=t+(i-t)*o/a;r.push(new te(Math.cos(l)*n,e,Math.sin(l)*n))}return new Ln(new vi(r),a,s,6)}function Dy(n,e,t){let i=[],s=[],r=[],a=0;n.forEach((l,c)=>{let d=n[Math.max(0,c-1)],f=n[Math.min(n.length-1,c+1)],u=Math.hypot(f.x-d.x,f.z-d.z)||1,p=-(f.z-d.z)/u*e,g=(f.x-d.x)/u*e;c&&(a+=Math.hypot(l.x-n[c-1].x,l.z-n[c-1].z));let _=xs(Math.hypot(l.x,l.z))+t;i.push(l.x+p,_,l.z+g,l.x-p,_,l.z-g),s.push(a,0,a,1),c&&r.push(c*2-2,c*2,c*2-1,c*2-1,c*2,c*2+1)});let o=new xt;return o.setAttribute("position",new je(i,3)),o.setAttribute("uv",new je(s,2)),o.setIndex(r),o.computeVertexNormals(),o}var dl=(n,e,t,i)=>new _n(n.reduce((s,[r,a],o)=>(s[o?"lineTo":"moveTo"](Math.cos(a)*r,Math.sin(a)*r),s),new fn),{depth:e,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:1}).rotateX(Math.PI/2).translate(0,t+e,0),pl=(n,e)=>{let t=n.attributes.position;for(let i=0;i<t.count;i++){let s=e(t.getX(i),t.getY(i),t.getZ(i));t.setXYZ(i,s[0],s[1],s[2])}return n.computeVertexNormals(),n};function Ny(n,e,t,i){let s=(e-n)/2,r=vt/Math.cos(s)+.05,a=(e-n)*.2;return pl(dl([[r,n],[r,e],[vt+.85,e],[vt+1.3,e-a],[vt+1.3,n+a],[vt+.85,n]],t,i,.05),(o,l,c)=>{let d=Math.hypot(o,c),f=Math.max(0,l-i)*.2+d,u=f/d;return[o*u,l-Math.max(0,d-vt-.45)*.42*(l>i+t*.5?1:0),c*u]})}function C0(n,e,t,i,s,r){let a=n+(i-.12)*.2,o=1/Math.cos((t-e)/2),l=c=>new te(Math.cos(c)*a*o,i,Math.sin(c)*a*o);return new Ln(new Ti(l(e),l(t)),1,r,5)}function Uy(n,e,t){let i=e-n,s=vt+1.32,r=[[s,n],[s,e],[s+t*.34,e],[s+t*.5,n+i*.8],[s+t,n+i*.2],[s+t*.62,n-.01]],a=(u,p)=>p-Math.max(0,u-s)*.3-(p<-.1?-.25*Math.max(0,u-s)/t:0),o=pl(dl(r,.42,-.36,.05),(u,p,g)=>[u,a(Math.hypot(u,g),p),g]),l=r.slice(2).map(([u,p])=>new te(Math.cos(p)*(u+.03),a(u,.06)+.03,Math.sin(p)*(u+.03))),c=[],d=[[s+.14,n+i*.14],[s+.14,e-i*.14],[s+t*.28,e-i*.14],[s+t*.4,n+i*.68],[s+t*.72,n+i*.24],[s+t*.5,n+i*.12]],f=pl(dl(d,.1,.06,.03),(u,p,g)=>[u,a(Math.hypot(u,g),p),g]);for(let u=0;u+1<l.length;u++)c.push(new Ln(new Ti(l[u],l[u+1]),1,.06,5));return{body:o,inlay:f,edge:Et(c)}}function Fy(n,e,t){let i=(e-n)*.22;return pl(dl([[vt+.22,n],[vt+.22,e],[vt+.62,e],[vt+.9,e-i],[vt+.9,n+i],[vt+.62,n]],.07,.12+t+.03,.03),(s,r,a)=>{let o=Math.hypot(s,a),l=(o+t*.2)/o;return[s*l,r-Math.max(0,o-vt-.45+0)*.42,a*l]})}function By(n,e,t){return pl(dl([[vt+1.24,n],[vt+1.24,e],[vt+1.42,e-.02],[vt+1.42,n+.02]],t*.3,.12+t*.08,.03),(i,s,r)=>[i,s,r])}function Oy(n,e){let t=new fn;return[[0,0],[1.1,0],[1.75,e],[.75,e*.62],[.62,e*.34]].forEach(([i,s],r)=>t[r?"lineTo":"moveTo"](i,s)),new _n(t,{depth:.16,bevelEnabled:!0,bevelSize:.06,bevelThickness:.1,bevelSegments:1}).translate(0,0,-.08).rotateY(-n).translate(Math.cos(n)*(vt+1.35),-.1,Math.sin(n)*(vt+1.35))}function Hy(n){let e=new fn;return[[-.42,0],[.5,0],[.62,n*.55],[.34,n*1.12],[-.2,n*.92]].forEach(([t,i],s)=>e[s?"lineTo":"moveTo"](t,i)),new _n(e,{depth:.34,bevelEnabled:!0,bevelSize:.08,bevelThickness:.1,bevelSegments:1}).translate(0,0,-.17)}var ar;function zy(n){let e=cr((n.wallH||24)/24,.45,2.2)*.8;ms=null,rr=n.lit||[Wn,ni],I0.forEach(m=>{m.visible=!n.road}),ol.color.set(rr[0]),ll.color.set(rr[1]),R0(ti),R0(al),lr.map&&lr.map.dispose();let t=new Ps(n.floor);t.colorSpace=yn,t.anisotropy=8,lr.map=lr.emissiveMap=t,lr.needsUpdate=!0;let i=n.gates.slice().sort((m,S)=>m.a-S.a),s=[],r=[],a=i.length?i.map((m,S)=>[m.a+m.half,S+1<i.length?i[S+1].a-i[S+1].half:i[0].a-i[0].half+zs]):[[0,zs]],o=[],l=[],c=[],d=[],f=[],u=[],p=[],g=[],_=[],x=[],h=[1,1.28,.92,1.12,1.42,.98,1.2],y=m=>Math.sin(m)>.35,T=m=>Math.sin(m)<-.72,v=0;for(let[m,S]of a){let N=Math.max(1,Math.round((S-m)/.3)),C=(S-m)/N,D=.012;for(let U=0;U<N;U++,v++){let I=m+C*U,q=I+C,K=I+C/2,P=e*(y(K)?.86+.14*(v%2):h[v%7]);(v%5===2?r:s).push(Ny(I+D,q-D,P,.12)),(Math.cos(K)<0?o:l).push(C0(vt-.07,I+.04,q-.04,.12+P*.86,P,.05),C0(vt+1.4,I+.09,q-.09,.12+P*.36,P,.05)),g.push(Fy(I+.045,q-.045,P)),v%2&&_.push(By(I+.1,q-.1,P))}ti.add(new ze(zh(vt+.06,vt+1.1,m,S,.4,-.2,0),Vn(1053727,{})));for(let U=m+.02,I=v;U<S-.1;I++){let q=Math.min([.42,.26,.52,.32,.38][I%5],S-.02-U),K=U+q/2;if(!(n.road&&y(K))&&q>.12){let P=T(K)?1.1:[2.9,1.5,3.6,1.9,2.4][I%5]*Math.min(1,q/.3),B=Uy(U,U+q-.03,P);(I%2?c:d).push(B.body),(Math.cos(K)<0?f:u).push(B.edge),x.push(B.inlay),!y(K)&&!T(K)&&I%2&&p.push(Oy(K,1.5+e*.7))}U+=q}}let b=n.theme,E=b&&b.k===2?[3418206,13220072,2366536,4010098,9271496,5916569,1183016,6968752]:[4872830,16576010,3819112,5662092,10466002,8886717,2305095,8228790];b&&Hr.dress.arena(ti,b,{R:vt,WH:e,road:!!n.road,gates:i,seed:b.s}),mn(Et(s),Vn(E[0],{metalness:.6,roughness:.36}),ti),r.length&&mn(Et(r),Vn(E[1],{roughness:.4}),ti);for(let[m,S,N]of[[o,rr[0],2.4],[l,rr[1],2.4],[f,rr[0],1.7],[u,rr[1],1.7]])m.length&&ti.add(new ze(Et(m),bi(S,N)));for(let[m,S]of[[c,E[2]],[d,E[3]],[p,E[4]],[g,E[5]],[_,E[6]],[x,E[7]]])m.length&&mn(Et(m),Vn(S,{metalness:.55,roughness:.34,flatShading:!0}),ti);for(let m of i){let S=Gr(m.col);for(let U of[-1,1]){let I=m.a+U*(m.half+.035),q=m.goal?2.6:1.9,K=Hy(q),P=new Xe;P.position.set(Math.cos(I)*(vt+.62),0,Math.sin(I)*(vt+.62)),P.rotation.y=-I,mn(K,Vn(2831698,{metalness:.6,flatShading:!0}),P);let B=new ze(new bn(.1,q*.62,.16).rotateZ(-.16).translate(-.36+q*.03,q*.5,0),new ft({color:S.clone().multiplyScalar(2.6)}));P.add(B);let F=B.clone();F.position.set(.98+q*.06,0,0),P.add(F),ti.add(P)}if(m.goal){ms=new Xe;let U=3;for(let I=0;I<U;I++){let q=2*m.half/U,K=zh(vt+.15,vt+.75,m.a-m.half+q*I+.004,m.a-m.half+q*(I+1)-.004,2,0,.05),P=K.attributes.uv,B=K.attributes.position;for(let F=0;F<B.count;F++)P.setXY(F,(B.getX(F)+B.getY(F))*.8,0);mn(K,ys(new Kt({map:Gn("hzG",()=>{let F=Ji(64,4,z=>{z.fillStyle="#fcee0a",z.fillRect(0,0,64,4),z.fillStyle="#0b0b0f",z.fillRect(0,0,30,4)});return F.wrapS=ts,F}),metalness:.35,roughness:.4,emissive:16719936,emissiveIntensity:0})),ms)}ti.add(ms)}if((m.door||m.goal)&&(ti.add(new ze(zh(vt-.1,vt+1.3,m.a-m.half,m.a+m.half,.04,-.02,0),Vn(2765648))),m.door))continue;let N=new ze(zh(vt,vt+1.5,m.a-m.half,m.a+m.half,.05,-.7,0),new ft({color:S.clone().multiplyScalar(.9)}));ti.add(N);let C=new ze(Ly(vt-.02,.05,m.a-m.half,m.a+m.half,.08),new ft({color:S.clone().multiplyScalar(2.6)}));ti.add(C);let D=new ze(new Qt(m.half*vt*2.6,3.2).translate(0,1.2,0),Di(Gn("beam",()=>Ji(8,64,U=>{let I=U.createLinearGradient(0,64,0,0);I.addColorStop(0,"rgba(255,255,255,.9)"),I.addColorStop(1,"rgba(255,255,255,0)"),U.fillStyle=I,U.fillRect(0,0,8,64)})),S.clone(),.4));D.position.set(Math.cos(m.a)*(vt+.9),-.5,Math.sin(m.a)*(vt+.9)),D.rotation.y=Math.PI/2-m.a,D.userData.beam=1,ti.add(D)}n.rails.length&&!ar&&(ar=Ji(64,64,m=>{m.fillStyle="#0f3d47",m.fillRect(0,0,64,64),m.strokeStyle="#00f0ff",m.lineWidth=9,m.beginPath(),m.moveTo(16,8),m.lineTo(44,32),m.lineTo(16,56),m.stroke()}),ar.wrapS=ts,ar.repeat.x=1);for(let m of n.rails){let S=m.filter((C,D)=>D%4===0||D===m.length-1).map(C=>({x:(C.x-_s)/an,z:(C.y-vs)/an})),N=Dy(S,.5,.1);al.add(new ze(N,Gn("chev",()=>new Kt({map:ar,emissive:16777215,emissiveMap:ar,emissiveIntensity:.85,roughness:.4,side:Nt}))));for(let C of[-1,1]){let D=S.map((U,I)=>{let q=S[Math.max(0,I-1)],K=S[Math.min(S.length-1,I+1)],P=Math.hypot(K.x-q.x,K.z-q.z)||1,B=U.x-(K.z-q.z)/P*.5*C,F=U.z+(K.x-q.x)/P*.5*C;return new te(B,xs(Math.hypot(B,F))+.17,F)});mn(new Ln(new vi(D),D.length*2,.085,6),Vn(16576010,{roughness:.3}),al)}}n.goalOnly&&(hr.visible=!1),hr.visible=n.core>0,hr.scale.set((n.core||.3)*vt,1,(n.core||.3)*vt)}var Gf=420,za,D0=[],N0=[],oE=new te;function ky(n){let e=0,t=za.geometry.attributes.position,i=za.geometry.attributes.color;for(let s of n.particles){if(e>=Gf)break;s.z3==null&&(s.f3=n.zAt?n.zAt(s.x,s.y)/an:0,s.z3=.9,s.vz3=P0(1,7.5),s.at3=n.time);let r=Math.min(.05,Math.max(0,n.time-s.at3));s.at3=n.time,s.vz3-=16*r,s.z3+=s.vz3*r,s.z3<.06&&(s.z3=.06,s.vz3=Math.abs(s.vz3)*.4);let a=(s.x-_s)/an,o=(s.y-vs)/an,l=xs(Math.min(vt,Math.hypot(a,o)))+s.f3,c=Math.min(1,s.t*2.5)*1.9,d=Gr(s.color),f=s.streak?.055:.03,u=(s.vx||0)/an,p=(s.vy||0)/an,g=s.streak?0:.08;t.setXYZ(e*2,a,l+s.z3,o),t.setXYZ(e*2+1,a-u*f-g,l+s.z3-s.vz3*f*.6-g,o-p*f),i.setXYZ(e*2,d.r*c,d.g*c,d.b*c),i.setXYZ(e*2+1,d.r*c*.2,d.g*c*.2,d.b*c*.2),e++}za.geometry.setDrawRange(0,e*2),t.needsUpdate=i.needsUpdate=!0,D0.forEach((s,r)=>{let a=n.waves[r];if(s.visible=!!a,!a)return;let o=a.t/a.max,l=(8+(1-o)*a.R1)/an,c=(a.x-_s)/an,d=(a.y-vs)/an;s.position.set(c,xs(Math.min(vt,Math.hypot(c,d)))+.3+(n.zAt?n.zAt(a.x,a.y)/an:0),d),s.scale.set(l,1,l),s.material.color.copy(Gr(a.col)),s.material.opacity=o*.9}),N0.forEach((s,r)=>{let a=n.decals[r];if(s.visible=!!a,!a)return;let o=(a.x-_s)/an,l=(a.y-vs)/an;s.position.set(o,xs(Math.min(vt,Math.hypot(o,l)))+.03+r*.001,l),s.rotation.y=-a.a,s.scale.setScalar(a.r/an*1.1),s.material.opacity=Math.min(1,a.life/2)*.8})}function Gy(n){Tt=new Ch({canvas:n,alpha:!0,antialias:!1,powerPreference:"high-performance"}),Tt.debug.checkShaderErrors=/^(localhost|127)/.test(location.hostname),Tt.toneMapping=Rr,Tt.toneMappingExposure=.98,Tt.shadowMap.enabled=!0,Tt.shadowMap.type=wr,pn=new ai,Zn=new xn(46,1,1,400),Zn.matrixAutoUpdate=!0,Ii=new Xe,pn.add(Ii),pn.fog=new po(2888816,60,170);{let s=new ai,r=(o,l,c,d,f,u,p,g)=>{let _=new ze(new bn(o,l,c),new ft({color:new Be(p).multiplyScalar(g)}));_.position.set(d,f,u),s.add(_)};s.background=new Be(789024),r(16,.5,5,0,12,0,16777215,7),r(1,10,14,-14,5,0,Wn,5),r(1,10,14,14,5,0,ni,5),r(12,2,1,0,3,14,10479871,4),r(12,2,1,0,3,-14,16748508,4),r(30,1,30,0,-8,0,1709632,1);let a=new Ia(Tt);pn.environment=a.fromScene(s,.03).texture,pn.environmentIntensity=.55,a.dispose()}{let s=[];for(let c=0;c<=60;c++){let d=c/60*vt;s.push([Math.max(d,1e-4),xs(d)])}let r=Nr(s,96),a=r.attributes.position,o=r.attributes.uv;for(let c=0;c<a.count;c++)o.setXY(c,.5+a.getX(c)/vt*.5,.5-a.getZ(c)/vt*.5);r.computeVertexNormals(),lr=new Kt({color:16777215,roughness:.4,metalness:.2,envMapIntensity:.8,side:Nt,emissive:16777215,emissiveIntensity:.42}),S0(lr,vt/6,vt,1,.8,1);let l=new ze(r,lr);l.receiveShadow=!0,Ii.add(l),Ii.add(wy=new ze(new Wt(Ur+.02,.05,6,96).rotateX(Math.PI/2).translate(0,.03,0),bi(ni,2.2))),Ii.add(new ze(new Wt(gs,.026,6,96).rotateX(Math.PI/2).translate(0,-Vh+.13,0),bi(Wn,1.5)))}ti=new Xe,al=new Xe,Ii.add(ti,al);{let r=[0,.7,-.4,.5,-.7,.3,.9,-.2,.6,-.5,.2,.8,-.6,.4],a=[[vt+.35,-.12,0],[vt+1.2,-.62,.35],[vt-1.6,-1.9,1],[4.6,-3.6,1],[.01,-6.4,0]],o=[],l=(u,p)=>{let[g,_,x]=a[u],h=(p%14+u%2*.5)*zs/14,y=g+x*r[(p+u*5)%14];return[Math.cos(h)*y,_-x*.25*r[(p*3+u)%14],Math.sin(h)*y]};for(let u=0;u<4;u++)for(let p=0;p<14;p++){let g=l(u,p),_=l(u,p+1),x=l(u+1,p),h=l(u+1,p+1);u%2?o.push(...g,...h,...x,...g,..._,...h):o.push(...g,..._,...x,..._,...h,...x)}let c=new xt;c.setAttribute("position",new je(o,3)),c.computeVertexNormals(),Ii.add(new ze(c,Vn(2765398,{side:Nt,metalness:.5,roughness:.4,flatShading:!0})));let d=[],f=(u,p)=>new te(...l(u,p));for(let u=0;u<14;u+=2)d.push(new Ln(new Ti(f(1,u),f(2,u+1)),1,.04,5));Ii.add(new ze(Et(d),bi(ni,1.5)))}hr=new ze(new Gi(.955,1,72).rotateX(-Math.PI/2),bi(16576010,1.6)),hr.material.transparent=!0,hr.position.y=-Vh+.06,Ii.add(hr);{Of=bi(Wn,1.2),Hf=bi(ni,1.2);let s=[[14.4,-1.4,.07],[18.4,-3.4,.09],[23.4,-5.6,.11]];for(let r of[0,1])for(let a of[0,1]){let o=[];for(let[c,d,f]of s)for(let u=0;u<8;u++){let p=(u+.5)*zs/8,g=Math.abs(p-Math.PI/2)<.8?1:0,_=Math.cos(p)<0?1:0;if(!(g!==r||_!==a)){let x=.1+.05*((u*3+(c|0))%3),h=d+.5*((u*5+(c|0))%3-1),y=(T,v)=>new te(Math.cos(T)*(c+v),h,Math.sin(T)*(c+v));o.push(new Ln(new Ti(y(p-x,.9),y(p+x*.6,0)),1,f,5),new Ln(new Ti(y(p+x*.6,0),y(p+x,1.1)),1,f,5))}}let l=new ze(Et(o),a?Of:Hf);Ii.add(l),r&&I0.push(l)}}vn={t:{value:0},k:{value:1},c:{value:new we},tint:{value:new Be(ni)},far:{value:72},hz:{value:0},off:{value:new we}},Br=new ze(new Vt(190,32,20),new rn({side:Un,fog:!1,depthWrite:!1,uniforms:vn,vertexShader:"varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying vec3 v; uniform float t, k, hz;
    float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
    float stars(vec2 q, float n, float cut){ q *= n; vec2 i = floor(q), f = fract(q) - .5; float a = h1(i); vec2 o = vec2(h1(i + 7.3), h1(i + 3.1)) * .7 - .35; float w = max(fwidth(q.y), .04), d = length(f - o); return step(cut, a) * smoothstep(w * (1. + 1.6 * h1(i + 1.7)), 0., d) * (.6 + .4 * sin(t * (1. + 3. * a) + a * 90.)); }
    float soft(vec2 q, float n){ q *= n; vec2 i = floor(q), f = fract(q) - .5; float a = h1(i + 9.); vec2 o = vec2(h1(i + 1.3), h1(i + 5.1)) * .4 - .2; float d = length(f - o); return step(.8, a) * smoothstep(.15, .02, d) * .055; } // far lights out of focus
    void main(){ vec3 d = normalize(v); float h = d.y - hz; vec3 c = mix(vec3(.10,.035,.46), vec3(.004,.003,.022), smoothstep(0., .20, h)); c += vec3(.40,.10,.56) * exp(-abs(h) * 34.) * k + vec3(.9,.5,.9) * exp(-abs(h) * 260.); vec2 q = vec2(atan(d.x, -d.z) * 1.6, h * 2.); c += vec3(1.,.9,.95) * (stars(q, 16., .72) + .65 * stars(q + 4.7, 34., .7) + soft(q + 2.1, 7.)) * smoothstep(.0, .06, h) * 1.4; gl_FragColor = vec4(c, 1.); }`})),Br.renderOrder=-2,pn.add(Br),ul=new ze(new Ls(72,64).rotateX(-Math.PI/2).translate(0,Fr,0),new rn({fog:!1,uniforms:vn,vertexShader:"varying vec3 w; void main(){ vec4 q = modelMatrix * vec4(position,1.); w = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }",fragmentShader:`varying vec3 w; uniform float t, k, far; uniform vec2 c, off; uniform vec3 tint;
    float ln(float x, float wd, float f){ float d = abs(fract(x - .5) - .5); return smoothstep(wd + f, wd, d) * min(1., .5 * (wd * 2. + f) / max(f, 1e-4)); }
    void main(){ vec2 p = (w.xz + off) / vec2(6., 6.); float r = length(w.xz - c); vec2 f = fwidth(p) * (1.2 + 2.6 * smoothstep(18., 60., r)); float fade = 1. - pow(clamp((r - 24.) / (far - 24.), 0., 1.), 1.8);
      vec2 d = abs(fract(p - .5) - .5); float a = ln(p.x, .012, f.x), b = ln(p.y, .007, f.y), ha = exp(-d.x * 13.), hb = exp(-d.y * 17.);
      float run = pow(max(0., 1. - fract(w.z / 90. + t * .16) * 1.0), 14.); // a pulse of light runs toward the horizon
      vec3 base = mix(vec3(.006,.004,.040), vec3(.030,.020,.26), .6 * (1. - d.x * 2.) * (1. - d.y)), pk = mix(vec3(1.,.30,.78), tint, .3);
      vec3 col = base + pk * (ha * .13 + hb * .05) * (.8 + 1.1 * run) + (mix(pk, vec3(1.), .3) * a * .85 + pk * b * .5) * (.75 + 1.1 * run) * k;
      col = mix(vec3(.40,.10,.56) * k + vec3(.10,.035,.46), col, clamp(fade, 0., 1.)); gl_FragColor = vec4(col, 1.); }`})),pn.add(ul);{let r=new xt,a=new Float32Array(420*3),o=new Float32Array(420);for(let l=0;l<420;l++)a[l*3]=Math.random(),a[l*3+1]=Math.random(),a[l*3+2]=Math.random(),o[l]=Math.random();r.setAttribute("position",new sn(a,3)),r.setAttribute("s",new sn(o,1)),Gh=new Ma(r,new rn({transparent:!0,depthWrite:!1,blending:Sn,uniforms:{...vn,px:{value:900}},vertexShader:`attribute float s; uniform float t, px; uniform vec2 c; varying float o; void main(){ vec3 b = vec3(80., 6.5, 80.), q = position * b; q.y = mod(q.y + t * (.15 + .35 * s), b.y); q.xz = mod(q.xz - c, b.xz) - b.xz * .5 + c; vec4 e = viewMatrix * vec4(q.x, ${Fr.toFixed(1)} + q.y, q.z, 1.); o = (.35 + .65 * s) * sin(3.14159 * q.y / b.y) * (.65 + .35 * sin(t * (1. + 2. * s) + s * 50.)); gl_PointSize = clamp((.08 + .22 * s * s * s) * px / -e.z, 1.8, 11.); gl_Position = projectionMatrix * e; }`,fragmentShader:"varying float o; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1.,.82,.95) * o * (smoothstep(1., 0., d) + smoothstep(.45, .1, d)), 1.); }"})),Gh.frustumCulled=!1,pn.add(Gh)}Wh=[0,1].map(s=>{let r=new Xe,a=Ji(512,288,()=>{}),o=new ze(new Qt(7.6,4.28),new ft({map:a}));return mn(new bn(8.2,4.9,.5).translate(0,0,-.32),Vn(2765640,{metalness:.8}),r,!1),r.add(o),r.position.set(s?5.2:-5.2,1.5,-13.4),r.lookAt(s?1:-1,24,14),Ii.add(r),a.userData={G0:r},a}),Jn=new Ai(16773856,2.5),Jn.position.set(-7,17,7),Jn.castShadow=!0,Object.assign(Jn.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:4,far:40}),Jn.shadow.bias=-6e-4,Jn.shadow.normalBias=.03,pn.add(Jn,Jn.target),ol=new Hn(Wn,95,30),ll=new Hn(ni,95,30),ol.position.set(-11,6,-3),ll.position.set(11,6,-3),b0=new Vi(11122431,3810656,.9),Ha=new Hn(16769162,0,16),pn.add(ol,ll,b0,Ha);{let s=new xt;s.setAttribute("position",new sn(new Float32Array(Gf*6),3)),s.setAttribute("color",new sn(new Float32Array(Gf*6),3)),za=new xo(s,new ya({vertexColors:!0,transparent:!0,blending:Sn,depthWrite:!1})),za.frustumCulled=!1,pn.add(za)}let e=new Gi(.88,1,56).rotateX(-Math.PI/2);D0=Array.from({length:8},()=>{let s=new ze(e,Di(null,16777215));return s.visible=!1,pn.add(s),s});let t=Ji(128,128,s=>{let r=s.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,"rgba(6,5,10,.95)"),r.addColorStop(1,"rgba(6,5,10,0)"),s.fillStyle=r,s.fillRect(0,0,128,128),s.strokeStyle="#05060a",s.lineWidth=3;for(let a=0;a<9;a++){let o=a/9*zs,l=6;for(s.beginPath(),s.moveTo(64,64);l<56;)l+=14,o+=P0(-.25,.25),s.lineTo(64+Math.cos(o)*l,64+Math.sin(o)*l);s.stroke()}s.strokeStyle="rgba(255,160,60,.8)",s.lineWidth=3;for(let a of[54,66,76])s.beginPath(),s.moveTo(20,a),s.lineTo(108,a+4),s.stroke()}),i=new Qt(2,2).rotateX(-Math.PI/2);N0=Array.from({length:24},()=>{let s=new ze(i,new ft({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return s.visible=!1,pn.add(s),s}),Hr=y0({bowl:xs,gridFloor:S0,scene:pn,U:an,paint:Vn,steel:zf,neon:bi,inkMat:ur,inkOf:zr,cvTex:Ji,add:Di,glowTex:kr,colOf:Gr,once:Gn,cel:ys,CYAN:Wn,PINK:ni}),mi=null}function Vy(n,e,t){$n=n,Oa=e;let i=Math.min(t,[1,1.5,2][hi]);Tt.setPixelRatio(i),Tt.setSize(n,e,!1),Zn.aspect=n/e,mi&&(mi.renderTarget1.dispose(),mi.renderTarget2.dispose(),mi.passes.forEach(r=>r.dispose&&r.dispose()));let s=[512,1024,1536][hi];Jn.shadow.mapSize.x!==s&&(Jn.shadow.mapSize.set(s,s),Jn.shadow.map&&(Jn.shadow.map.dispose(),Jn.shadow.map=null)),mi=new Lr(Tt,new Mn(4,4,{type:Pn,samples:[0,2,4][hi]})),mi.addPass(new us(pn,Zn)),Uf=new Hs(new we(n,e),.3,.35,1.05),mi.addPass(Uf),Li=Li||wf(),rl=new us(Li.sc,Li.cam),rl.clear=!1,rl.clearDepth=!0,mi.addPass(rl),mi.addPass(Xh()),or=new Ua({uniforms:{tDiffuse:{value:null},inv:{value:0},sh:{value:0},dim:{value:0},foc:{value:new we(.5,.5)},asp:{value:1}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float inv, sh, dim, asp; uniform vec2 foc; varying vec2 u; void main(){ vec3 c = vec3(texture2D(tDiffuse, u + vec2(sh,0.)).r, texture2D(tDiffuse, u).g, texture2D(tDiffuse, u - vec2(sh,0.)).b); c = mix(c, 1. - c, inv); float d = length((u - foc) * vec2(1., asp)); c *= 1. - dim * smoothstep(.16, .42, d); gl_FragColor = vec4(c, 1.); }"}),mi.addPass(or),mi.setPixelRatio(i),mi.setSize(n,e),Uf.setSize(n*i/2,e*i/2),or.uniforms.asp.value=e/n}var Vf=n=>[Math.sin(n*.71)*.5+Math.sin(n*1.37+1.3)*.3+Math.sin(n*2.9+.4)*.09,Math.sin(n*.83+2.1)*.5+Math.sin(n*1.61+.2)*.28+Math.sin(n*3.3)*.08,Math.sin(n*.47+.7)*.6+Math.sin(n*1.1)*.25],ka=typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function U0(){let n=new Xe,e=[[66,5.5,0,2823284],[58,3.4,1.9,1575500]],t=5,i=()=>(t=t*16807%2147483647)/2147483647;n.userData.rid=e.map(([f,u,p,g],_)=>{let h=[],y=[],T=[];for(let E=0;E<=180;E++){let m=E/180*zs,S=u*(.35+.65*Math.abs(Math.sin(m*9+p)*.55+Math.sin(m*23+p*3)*.3+Math.sin(m*47+p)*.15));h.push(Math.cos(m)*f,0,Math.sin(m)*f,Math.cos(m)*f,S,Math.sin(m)*f),y.push(0,1),E<180&&T.push(E*2,E*2+1,E*2+2,E*2+1,E*2+3,E*2+2)}let v=new xt;v.setAttribute("position",new je(h,3)),v.setAttribute("e",new je(y,1)),v.setIndex(T);let b=new ze(v,new rn({transparent:!0,depthWrite:!1,side:Nt,uniforms:{c:{value:new Be(g)}},vertexShader:"attribute float e; varying float v; void main(){ v = e; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform vec3 c; varying float v; void main(){ gl_FragColor = vec4(mix(vec3(.62,.2,.72), c, smoothstep(0., .5, v)) + vec3(.55,.2,.6) * smoothstep(.7, 1., v) * .35, smoothstep(1., ${_?".86":".7"}, v) * ${_?".95":".8"}); }`}));return b.position.y=Fr,b.renderOrder=-1,n.add(b),b});let s=[],r=[];for(let f=0;f<26;f++){let u=f/26*zs+i()*.2,p=27+i()*25,g=1.4+i()*4.2,_=.6+i()*.9,x=Math.round(Math.cos(u)*p/6)*6+3,h=Math.round(Math.sin(u)*p/6)*6+3;if(Math.hypot(x,h)<24)continue;let y=new It(_*.55,_,g,6).translate(x,Fr+g/2,h),T=new Wt(_*.62,.05+p*.0012,4,6).rotateX(Math.PI/2).translate(x,Fr+g,h);s.push(y),r.push(T)}n.add(new ze(Et(s.map(f=>f.toNonIndexed())),new ft({color:1707090})),new ze(Et(r),bi(16743128,.95)));let a=16,o=new xt,l=new Float32Array(a*3),c=new Float32Array(a);for(let f=0;f<a;f++)l[f*3]=i(),l[f*3+1]=i(),l[f*3+2]=i(),c[f]=i();o.setAttribute("position",new sn(l,3)),o.setAttribute("s",new sn(c,1));let d=n.userData.bk=new Ma(o,new rn({transparent:!0,depthWrite:!1,depthTest:!1,blending:Sn,uniforms:{t:vn.t,sh:{value:new we},px:{value:60}},vertexShader:"attribute float s; uniform float t, px; uniform vec2 sh; varying float o; varying vec3 c; void main(){ vec2 q = fract(position.xy + vec2(.004, .011) * t * (.5 + s) + sh * (.4 + s)) * 2.4 - 1.2; gl_Position = vec4(q, 0., 1.); gl_PointSize = px * (.45 + .9 * s); float e = max(abs(q.x), abs(q.y)); o = (.028 + .04 * position.z) * smoothstep(.15, .8, e) * (.7 + .3 * sin(t * .7 + s * 40.)); c = mix(vec3(.35,.7,1.), vec3(1.,.4,.8), step(.5, position.z)); }",fragmentShader:"varying float o; varying vec3 c; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(c * o * (smoothstep(1., .82, d) + .6 * smoothstep(1., .9, d) * smoothstep(.74, .9, d)), 1.); }"}));return d.frustumCulled=!1,d.renderOrder=9,n.add(d),n}function F0(n,e,t,i,s,r){n.position.set(e+i[0]*s*.5,i[1]*s*.16,t),n.userData.rid.forEach((a,o)=>{a.position.x=-i[0]*s*(.5+.5*o)}),n.userData.bk.material.uniforms.sh.value.set(i[0]*.02*s,i[1]*.02*s),n.userData.bk.material.uniforms.px.value=r}var kh=null,Bf=["",""],Li=null,rl=null;function Wy(n){n.forEach((e,t)=>{let i=e.name+e.score+(e.tag||"")+e.img.src.length+"|"+(e.live?e.ln:"");if(i===Bf[t])return;if(Bf[t]=i,!e.img.complete||!e.img.naturalWidth){Bf[t]="";return}let s=Wh[t].image.getContext("2d"),r=t?"#ff5c9a":"#35d6ff";s.setTransform(1,0,0,1,0,0),s.fillStyle="#0a0d1c",s.fillRect(0,0,512,288),s.fillStyle=r,s.globalAlpha=.3;for(let o=-200;o<512;o+=60)s.beginPath(),s.moveTo(o,288),s.lineTo(o+160,0),s.lineTo(o+190,0),s.lineTo(o+30,288),s.fill();s.globalAlpha=1,s.drawImage(e.live||e.img,t?226:10,6,276,276);let a=t?16:496;s.textAlign=t?"left":"right",s.lineJoin="round",s.strokeStyle="#05060a",s.lineWidth=12,s.font='italic 900 46px Rajdhani, "Arial Black", sans-serif',s.strokeText(e.tag||(t?"RIVAL":"YOU"),a,76),s.fillStyle=r,s.fillText(e.tag||(t?"RIVAL":"YOU"),a,76),s.lineWidth=20,s.font='italic 900 150px Rajdhani, "Arial Black", sans-serif',e.score!==""&&(s.strokeText(e.score,a,220),s.fillStyle="#fcee0a",s.fillText(e.score,a,220)),Wh[t].needsUpdate=!0})}function Xy(n){if(Or)return;_s=n.CX,vs=n.CY,(n.vw!==$n||n.vh!==Oa)&&Vy(n.vw,n.vh,n.dpr);let e=Math.min(.97,n.K),t=Math.sqrt(1-e*e),i=t/n.P/an,s=n.zs*an*i,r=(n.camx-_s)/an,a=(n.camy-vs)/an,o=n.yaw||0;Zn.position.set(r+Math.sin(o)*t*i,e*i,a+Math.cos(o)*t*i),Zn.up.set(0,1,0),Zn.lookAt(r,0,a),Zn.fov=2*Math.atan(Oa/2/s)*180/Math.PI,Zn.near=Math.max(i*.25,i-33),Zn.far=i+260,Zn.updateProjectionMatrix();{let u=Zn.projectionMatrix.elements;u[8]=-(n.cx-$n/2)/($n/2),u[9]=(n.cy-Oa/2)/(Oa/2),Zn.projectionMatrixInverse.copy(Zn.projectionMatrix).invert()}Iy(n),ky(n);{let u=.9+n.cheer*1.6*(.6+.4*Math.sin(n.time*18));Of.color.set(Wn).multiplyScalar(u),Hf.color.set(ni).multiplyScalar(u)}let l=n.tr&&n.tr.road,c=l&&a>62;Ii.visible=!c,!c&&!n.noScreens&&Wy(n.board),Wh.forEach(u=>{u.userData.G0.visible=!n.noScreens});{let u=l?r:0,p=l?Math.round((a-4)*4)/4:0,g=l?17:12;Br.position.copy(Zn.position),vn.hz.value=-Math.sin(Math.atan2(Zn.position.y-Fr,72+t*i)),ul.position.set(r,0,a);{kh||(kh=U0(),pn.add(kh));let x=ka?[0,0,0]:Vf(n.time),h=l?.6:1;F0(kh,r,a,x,h,$n*.17*Math.min(n.dpr,[1,1.5,2][hi])),vn.off.value.set(x[0]*.55*h,x[1]*.45*h),Br.rotation.set(x[1]*.004,x[0]*.007,0)}Jn.position.set(u-7,17,p+7),Jn.target.position.set(u,0,p),Jn.target.updateMatrixWorld();let _=Jn.shadow.camera;_.right!==g&&(_.left=_.bottom=-g,_.right=_.top=g,_.updateProjectionMatrix()),vn.c.value.set(r,a),vn.t.value=n.time%1e3,vn.k.value=1+n.cheer*.9*(.6+.4*Math.sin(n.time*18)),vn.tint.value.set(rr[1]),Gh.material.uniforms.px.value=s*Math.min(n.dpr,[1,1.5,2][hi]),ol.position.set(-11,6,p-3),ll.position.set(11,6,p-3)}if(Hr.frame(n),ms&&n.gate){let u=n.gate;ms.userData.y=hl(ms.userData.y||0,u.open?-2.3:0,.18),ms.position.y=ms.userData.y,ms.children.forEach((p,g)=>{p.material.emissive&&(p.material.emissiveIntensity=u.flash>0?2.2:(1-u.f)*.55*(.7+.3*Math.sin(n.time*8)),p.position.y=Math.sin(g*7+1)*(1-u.f)*.18,p.rotation.x=Math.sin(g*5)*(1-u.f)*.1)})}pn.fog.near=i+8,pn.fog.far=i+120,ar&&(ar.offset.x=-n.time*1.4);let d=.5+.5*Math.sin(n.time*4);for(let u of ti.children)u.userData.beam&&(u.material.opacity=.28+.25*d);hr.material.color.copy(Gr(n.coreCol)).multiplyScalar(n.coreOn?2.6+d:1.1),n.hit?(Ha.position.set((n.hit.x-_s)/an,2.6,(n.hit.y-vs)/an),Ha.intensity=Math.max(Ha.intensity,75*n.hit.k)):Ha.intensity*=Math.exp(-14*n.dt);let f=or.uniforms.dim;f.value=hl(f.value,n.focus?.72:0,1-Math.exp(-14*n.dt)),n.focus&&or.uniforms.foc.value.set(n.focus.x,1-n.focus.y),or.uniforms.inv.value=n.inv?1:0,or.uniforms.sh.value=n.rgb*.012,or.enabled=n.inv||n.rgb>0||f.value>.01;{let u=(n.shout||[]).slice(0,6);rl.enabled=u.length>0,u.length&&Li.draw(u,$n,Oa)}mi.render(n.dt)}function Xh(){let n=new Dh;return n.material.fragmentShader=n.material.fragmentShader.replace(/\}\s*$/,"gl_FragColor.a = 1.; }"),n}function B0(n,e){n.cg.visible=n.pg.visible=!e||e==="c",n.rg.visible=!e||e==="w",n.bg.visible=e!=="w",n.plain.visible=e==="c";let t=e==="a"?1.7:1.08;n.root.scale.setScalar(t)}var En=null;function qy(n,e){if(Or||!n.length)return!1;let t=n.length;if(!En){let s=new ai;s.environment=pn.environment,s.environmentIntensity=.7;let r=new Ai(16773856,2.4),a=new Hn(Wn,30,20),o=new Hn(ni,30,20);r.position.set(-4,8,6),a.position.set(-5,2,1),o.position.set(5,2,1),s.add(r,a,o,new Vi(12635391,4862064,1));let l=new xn(24,1,1,60);En={sc:s,cam:l,m:new Map,w:0,h:0}}($n!==-3||En.w!==t*e||En.h!==e)&&($n=-3,En.w=t*e,En.h=e,Tt.setPixelRatio(1),Tt.setSize(En.w,En.h,!1));for(let s of En.m.values())s.root.visible=!1;Tt.setRenderTarget(null),Tt.setClearColor(0,0),Tt.setScissorTest(!1),Tt.setViewport(0,0,En.w,En.h),Tt.clear(),Tt.setScissorTest(!0);let i=Tt.autoClear;return Tt.autoClear=!1,n.forEach((s,r)=>{let a=s.top.key+(s.mode||""),o=En.m.get(a);if(!o){if(En.m.size>9){let[l,c]=En.m.entries().next().value;En.sc.remove(c.root,c.trail),c.f.dispose(),c.trail.geometry.dispose(),En.m.delete(l)}o=fl(s.top,En.sc),En.m.set(a,o),o.pool.visible=o.blur.visible=o.trail.visible=o.shield.visible=!1,B0(o,s.mode)}o.img!==s.top.img&&s.top.img.complete&&(o.img=o.f.image=s.top.img,o.f.needsUpdate=!0),o.root.visible=!0,o.root.rotation.y=-s.ang,En.cam.position.set(0,10.6,9.4),En.cam.lookAt(0,.85,0),Tt.setViewport(r*e,0,e,e),Tt.setScissor(r*e,0,e,e),Tt.clearDepth(),Tt.render(En.sc,En.cam),o.root.visible=!1}),Tt.autoClear=i,Tt.setScissorTest(!1),Tt.setClearColor(0,1),Tt.setViewport(0,0,En.w,En.h),!0}function O0(n){let e=Nr([[0,-.8],[3.15,-.8],[3.15,-.5],[2.85,-.42],[2.85,-.12],[2.75,-.02],[0,-.02]],72);mn(e,Vn(3424362,{metalness:.35,roughness:.5}),n);for(let[t,i,s]of[[2.6,0,Wn],[2.9,-.27,ni],[3.18,-.66,Wn]])n.add(new ze(new Wt(t,.022,6,96).rotateX(Math.PI/2).translate(0,i,0),bi(s,2.2)))}var Zt=null;function Yy(n){if(Or)return!1;let e=Math.min(n.dpr,2),t=Math.max(2,Math.round(n.w)),i=Math.max(2,Math.round(n.h));if(!Zt){let f=new ai;f.environment=pn.environment,f.environmentIntensity=.6,f.background=new Be(263694),Zt={sc:f,cam:new xn(30,1,.5,60),key:"",w:0,h:0};let u=new Ai(16773856,2.1),p=new Hn(Wn,38,20),g=new Hn(ni,38,20);u.position.set(-4,8,5),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),Object.assign(u.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20}),u.shadow.bias=-6e-4,u.shadow.normalBias=.02,p.position.set(-5,2.4,-2),g.position.set(5,2.4,-2),f.add(u,p,g,new Vi(11122431,3810656,.8)),O0(f);let _=new ze(new Qt(13,13).rotateX(-Math.PI/2).translate(0,-.82,0),Di(kr(),4865279,.5));f.add(_)}let s=n.top,r=s.key+(n.mode||"");if(Zt.key!==r){Zt.t&&(Zt.sc.remove(Zt.t.root,Zt.t.trail),Zt.t.f.dispose(),Zt.t.trail.geometry.dispose());let f=Zt.t=fl(s,Zt.sc);Zt.key=r,f.pool.visible=f.blur.visible=f.trail.visible=f.shield.visible=!1,B0(f,n.mode)}let a=Zt.t;if(a.img!==s.img&&s.img.complete&&(a.img=a.f.image=s.img,a.f.needsUpdate=!0),$n!==-1&&($n=-1,Tt.setPixelRatio(e),Tt.setSize(t,i,!1)),Zt.w!==t||Zt.h!==i||Zt.pr!==e){Zt.w=t,Zt.h=i,Zt.pr=e,$n=-1,Tt.setPixelRatio(e),Tt.setSize(t,i,!1),Zt.comp&&(Zt.comp.renderTarget1.dispose(),Zt.comp.renderTarget2.dispose(),Zt.comp.passes.forEach(u=>u.dispose&&u.dispose())),Zt.comp=new Lr(Tt,new Mn(4,4,{type:Pn,samples:4})),Zt.comp.addPass(new us(Zt.sc,Zt.cam));let f=new Hs(new we(t,i),.3,.35,1.05);Zt.comp.addPass(f),Zt.comp.addPass(Xh()),Zt.comp.setPixelRatio(e),Zt.comp.setSize(t,i),f.setSize(t*e/2,i*e/2),Zt.cam.aspect=t/i}a.root.rotation.y=-n.ang,a.root.position.y=n.mode==="w"?.1+.08*Math.sin(n.time*2):0;let o=cr(n.tilt,.12,.985),l=12.8*Math.max(1,i/t>1.25?1.12:.8*i/t+.12)/n.zoom,c=l*(t<i?Math.max(1,i/t*.82):1),d=.55;return Zt.cam.position.set(0,d+o*c,Math.sqrt(1-o*o)*c),Zt.cam.lookAt(0,d,0),Zt.cam.updateProjectionMatrix(),Zt.comp.render(.016),!0}function Zy(){let n=new Xe,e=4.5,t=3.1,i=(y,T,v)=>{let b=new fn;return[[-y+v,-T],[y-v,-T],[y,-T+v],[y,T-v],[y-v,T],[-y+v,T],[-y,T-v],[-y,-T+v]].forEach(([E,m],S)=>b[S?"lineTo":"moveTo"](E,m)),b.closePath(),b},s=(y,T,v,b,E,m)=>new _n(i(y/2-m,T/2-m,v),{depth:b-2*m,bevelEnabled:!0,bevelSize:m,bevelThickness:m,bevelSegments:1}).rotateX(-Math.PI/2).translate(0,E+m,0),r=(y,T,v,b,E,m)=>new bn(y,T,v).translate(b,E,m),a=Vn(8884902,{metalness:.35,roughness:.5}),o=Vn(2304828,{metalness:.7,roughness:.4}),l=Vn(9675965,{metalness:.75,roughness:.3}),c=Gn("hzC",()=>{let y=Ji(64,64,T=>{T.fillStyle="#fcee0a",T.fillRect(0,0,64,64),T.fillStyle="#0b0b0f";for(let v=-1;v<3;v++)T.beginPath(),T.moveTo(v*32,64),T.lineTo(v*32+16,64),T.lineTo(v*32+80,0),T.lineTo(v*32+64,0),T.fill()});return y.wrapS=y.wrapT=ts,ys(new Kt({map:y,metalness:.2,roughness:.45,emissive:16777215,emissiveMap:y,emissiveIntensity:.12}))}),d=new ft({color:Wn}),f=1.95;mn(s(e,t,.42,f,0,.09),a,n),n.add(new ze(s(e+.02,t+.02,.42,.13,f-.03,.02),d));for(let y of[-1,1])mn(r(.62,1.35,.1,y*1.62,.95,t/2),c,n),mn(r(.1,1.3,1.5,y*e/2,.95,0),o,n),mn(new Wt(.34,.07,8,16,Math.PI).rotateZ(Math.PI).rotateY(Math.PI/2).translate(y*(e/2+.1),1.15,0),l,n);mn(r(2.2,.5,.1,0,.42,t/2),o,n),mn(new It(.36,.36,.1,6).rotateX(Math.PI/2).translate(0,1.02,t/2+.03),l,n);let u=new ze(new Qt(e-.5,t-.5).rotateX(-Math.PI/2).translate(0,f+.11,0),d);n.add(u);let p=new Xe;p.position.set(0,f+.1,-t/2+.1),n.add(p);let g=new Xe;g.position.z=t/2-.1,p.add(g),mn(s(e,t,.42,.86,0,.2),a,g),mn(r(e-.9,.1,t-1,0,.87,0),o,g);for(let y of[-1,1])mn(r(.5,.1,t-1.1,y*1.72,.94,0),c,g);g.add(new ze(Et([r(2.5,.05,.07,0,.94,.8),r(2.5,.05,.07,0,.94,-.8),r(.07,.05,1.6,-1.25,.94,0),r(.07,.05,1.6,1.25,.94,0)]),d));let _=[-.95,0,.95].map(y=>{mn(r(.4,.42,.2,y,f-.35,t/2+.05),l,n);let T=new Xe;T.position.set(y,f-.25,t/2+.2),mn(r(.32,.92,.14,0,.4,0),l,T),mn(new It(.11,.11,.46,10).rotateZ(Math.PI/2),o,T),mn(r(.44,.16,.22,0,.84,0),o,T),n.add(T);let v=new ze(new Qt(1.7,1.7),Di(kr(),Wn,0));return v.position.set(y,f+.05,t/2+.36),n.add(v),{g:T,f:v,k:0}}),x=new ze(new It(4.6,1.5,9,24,1,!0).translate(0,f+4.5,0),Di(Gn("beam",()=>Ji(8,64,y=>{let T=y.createLinearGradient(0,64,0,0);T.addColorStop(0,"rgba(255,255,255,.9)"),T.addColorStop(1,"rgba(255,255,255,0)"),y.fillStyle=T,y.fillRect(0,0,8,64)})),Wn,0));n.add(x);let h=new Hn(Wn,0,14);return h.position.set(0,f+1.2,.3),n.add(h),{C:n,lid:p,cl:_,seam:d,beam:x,lp:h,col:new Be(Wn),a:0}}var ye=null;function Jy(n){if(Or)return!1;let e=Math.round(n.w),t=Math.round(n.h),i=Math.min(n.dpr,[1,1.5,2][hi]);if(!ye){let u=new ai;u.environment=pn.environment,u.environmentIntensity=.6,ye={sc:u,cam:new xn(30,1,1,400),key:"",w:0,h:0},ye.sky=new ze(Br.geometry,Br.material),ye.sky.renderOrder=-2,ye.gr=new ze(ul.geometry,ul.material),u.add(ye.sky,ye.gr);let p=new Ai(16773856,2.2),g=new Hn(Wn,45,22),_=new Hn(ni,45,22);p.position.set(-4,8,7),p.castShadow=!0,p.shadow.mapSize.set(1024,1024),Object.assign(p.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:22}),p.shadow.bias=-6e-4,p.shadow.normalBias=.02,g.position.set(-5,2.6,1),_.position.set(5,2.6,1),ye.la=g,ye.lb=_,u.add(p,g,_,new Vi(11122431,3810656,.8)),ye.pod=new Xe,u.add(ye.pod),O0(ye.pod),ye.cr=Zy(),ye.pod.add(ye.cr.C),ye.ring=new ze(new Wt(1,.03,6,72).rotateX(Math.PI/2),Di(null,16777215,0)),ye.ring.position.y=.06,u.add(ye.ring);let x=new Qt(5.7,5.7,24,1),h=x.attributes.position;for(let v=0;v<h.count;v++)h.setZ(v,h.getX(v)**2*.075);ye.hm=new rn({transparent:!0,depthWrite:!1,side:Nt,uniforms:{map:{value:null},t:vn.t,red:{value:0},card:{value:0}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform sampler2D map; uniform float t, red, card; varying vec2 u;
      void main(){ if (card > .5) { vec4 k = texture2D(map, u); if (k.a < .01) discard; vec3 c = pow(k.rgb, vec3(2.2)); gl_FragColor = vec4(c * (1. + .5 * smoothstep(.55, 1., max(c.r, max(c.g, c.b)))), k.a); return; } vec2 q = abs(u - .5); float cut = max(max(q.x, q.y) - .5, (q.x + q.y - .93) * .7071), e = -cut; if (e < 0.) discard; vec3 c = texture2D(map, clamp((u - .5) * .97 + .5, 0., 1.)).rgb; float lum = dot(c, vec3(.3,.6,.1)); vec3 n = mix(vec3(.16,.62,1.), vec3(1.,.27,.74), u.x); n = mix(n, vec3(1.,.05,.12), red); c = mix(c, vec3(lum * 1.1, lum * .28, lum * .34), red * .6);
        float sw = fract(u.y * .8 - t * .12), scan = .93 + .07 * sin(u.y * 620.); c = c * scan + n * (smoothstep(.97, 1., sw) * .35 + smoothstep(.10, 0., e) * .22); float ln = smoothstep(.013, .007, e); c = mix(c, n * 2.2, ln); float a = mix(.95, 1., lum) * smoothstep(-.02, .20, u.y); gl_FragColor = vec4(c, max(a, ln * smoothstep(0., .1, u.y))); }`}),ye.holo=new ze(x,ye.hm),ye.holo.position.set(0,3.95,-1.9),u.add(ye.holo);let y=ye.gw=new ze(new Qt(11,11),Di(kr(),8011007,.5));y.position.set(0,3.9,-2.6),y.renderOrder=-1,u.add(y);let T=new xt;T.setAttribute("position",new je([-.9,0,-1.3,.9,0,-1.3,-2.8,2.4,-1.75,2.8,2.4,-1.75],3)),T.setAttribute("color",new je([.25,.55,1,1,.35,.8,0,0,0,0,0,0],3)),T.setIndex([0,1,2,1,3,2]),ye.beam=new ze(T,new ft({vertexColors:!0,transparent:!0,opacity:.6,depthWrite:!1,side:Nt,blending:Sn})),u.add(ye.beam)}{let u=n.duel,p=u?u.a.key+"|"+u.b.key:"";if(ye.pod.scale.set(u?1.62:1,1,u?1.25:1),u&&ye.dk!==p){for(let g of ye.d||[])ye.sc.remove(g.root,g.trail),g.f.dispose(),g.trail.geometry.dispose();ye.d=[u.a,u.b].map(g=>{let _=fl(g,ye.sc);return _.trail.visible=_.shield.visible=!1,_}),ye.dk=p}ye.d&&ye.d.forEach((g,_)=>{if(g.root.visible=!!u,!u)return;let x=_?u.b:u.a;g.img!==x.img&&x.img.complete&&(g.img=g.f.image=x.img,g.f.needsUpdate=!0);let h=u.t%1.6/1.6,y=E=>1-(1-E)**3,T=h<.55?(1-y(h/.55))*3.1:h<.7?0:y((h-.7)/.3)*1.5,v=_?1:-1,b=h>.53&&h<.8?1-(h-.53)/.27:0;g.root.position.set(v*(2.05+T),.12+(b?Math.sin((1-b)*Math.PI)*.35:0),_?-.25:.25),g.root.rotation.y=-v*u.t*14,g.tilt.rotation.z=-v*.1-v*b*.28,g.pool.position.y=.02-g.root.position.y,g.blur.material.opacity=.2,_&&(ye.hitK=b)})}let s=n.top,r=n.crate,a=n.fit||{w:6.9,h:8.3,ty:2.85};if(ye.cr.C.visible=!!r,s&&ye.key!==s.key){ye.t&&(ye.sc.remove(ye.t.root,ye.t.trail),ye.t.f.dispose(),ye.t.trail.geometry.dispose());let u=ye.t=fl(s,ye.sc);ye.key=s.key,u.trail.visible=u.shield.visible=!1,u.root.scale.setScalar(.86),u.root.position.z=.75}let o=ye.t;if(o&&(o.root.visible=!!s),s&&o.img!==s.img&&s.img.complete&&(o.img=o.f.image=s.img,o.f.needsUpdate=!0),ye.hm.uniforms.card.value=n.card?1:0,ye.holo.scale.setScalar(n.card?1.16:1),n.card)ye.ct||(ye.ct=new Ps(n.card),ye.ct.generateMipmaps=!1,ye.ct.minFilter=qn),ye.ct.needsUpdate=!0,ye.hm.uniforms.map.value!==ye.ct&&(ye.hm.uniforms.map.value&&ye.hm.uniforms.map.value.dispose(),ye.hm.uniforms.map.value=ye.ct),ye.src=n.card;else if(n.face&&ye.src!==n.face&&n.face.complete&&n.face.naturalWidth){ye.src=n.face,ye.hm.uniforms.map.value&&ye.hm.uniforms.map.value!==ye.ct&&ye.hm.uniforms.map.value.dispose();let u=new In(n.face);u.colorSpace=yn,u.anisotropy=4,u.needsUpdate=!0,ye.hm.uniforms.map.value=u}ye.holo.visible=ye.gw.visible=ye.beam.visible=!!n.face&&!!ye.src;{let u=n.red?1:0;ye.hm.uniforms.red.value=u,ye.la.color.set(u?16722517:Wn),ye.lb.color.set(u?16722517:ni),ye.la.intensity=ye.lb.intensity=r?16:45}if($n!==-2&&($n=-2,Tt.setPixelRatio(i),Tt.setSize(e,t,!1)),ye.w!==e||ye.h!==t||ye.pr!==i||ye.q!==hi){if(ye.q=hi,ye.w=e,ye.h=t,ye.pr=i,$n=-2,Tt.setPixelRatio(i),Tt.setSize(e,t,!1),ye.comp&&(ye.comp.renderTarget1.dispose(),ye.comp.renderTarget2.dispose(),ye.comp.passes.forEach(p=>p.dispose&&p.dispose())),ye.comp=new Lr(Tt,new Mn(4,4,{type:Pn,samples:[0,2,4][hi]})),ye.comp.addPass(new us(ye.sc,ye.cam)),!ye.lg){let p=new ai,g=d0({cel:ys,inkOf:zr,inkMat:ur,neon:bi,glowTex:kr,add:Di}),_=new Ai(16774884,2.3),x=new Hn(10479871,900,90),h=new Hn(16735432,500,90);p.environment=pn.environment,p.environmentIntensity=.55,_.position.set(-14,26,40),x.position.set(-30,8,16),h.position.set(30,-12,14),p.add(g.root,_,x,h,new Vi(16777215,6961792,.9)),ye.lg={sc:p,L:g,a:x,W:h0({cel:ys,inkOf:zr,inkMat:ur}),cam:new xn(26,1,1,400)}}ye.lp=new us(ye.lg.sc,ye.lg.cam),ye.lp.clear=!1,ye.lp.clearDepth=!0,ye.comp.addPass(ye.lp);let u=new Hs(new we(e,t),.3,.35,1.05);ye.comp.addPass(u),Li=Li||wf(),ye.sp=new us(Li.sc,Li.cam),ye.sp.clear=!1,ye.sp.clearDepth=!0,ye.comp.addPass(ye.sp),ye.comp.addPass(Xh()),ye.comp.setPixelRatio(i),ye.comp.setSize(e,t),u.setSize(e*i/2,t*i/2),ye.cam.aspect=e/t}let l=17,c=a.ty,d=Math.min(n.box.w/a.w,n.box.h/a.h)*(.82+.18*n.in),f=ye.cam;H1=ka?[0,0,0]:Vf(n.time),f.position.set(n.px*2.6+H1[0]*.55,c+l*.22+n.py*1.4+H1[1]*.34,l*.975+H1[2]*.25),f.up.set(H1[2]*.006,1,0),f.lookAt(H1[1]*.03,c+H1[0]*.03,0),f.fov=2*Math.atan(t/2/(d*l))*180/Math.PI,f.updateProjectionMatrix();{let u=f.projectionMatrix.elements;u[8]=-(n.box.x+n.box.w*(a.cx||.5)-e/2)/(e/2),u[9]=(n.box.y+n.box.h/2-t/2)/(t/2),f.projectionMatrixInverse.copy(f.projectionMatrix).invert()}if(ye.sky.position.copy(f.position),ye.gr.position.set(0,0,0),ye.sky.rotation.set(0,0,0),vn.off.value.set(0,0),ye.deep||(ye.deep=U0(),ye.sc.add(ye.deep)),F0(ye.deep,0,0,H1,.7,e*.17*i),vn.c.value.set(0,0),vn.t.value=n.time%1e3,vn.k.value=1+.8*(1-n.in),vn.tint.value.set(n.red?16722517:ni),vn.hz.value=-Math.sin(Math.atan2(f.position.y-Fr,72+l)),ye.pod.position.y=0,ye.ring.material.opacity=0,ye.ring.position.y=.06,n.duel&&ye.hitK>0&&(ye.ring.position.y=1.2,ye.ring.scale.setScalar(.4+(1-ye.hitK)*6),ye.ring.material.color.set(16774048),ye.ring.material.opacity=ye.hitK,vn.k.value+=ye.hitK*.9),s){let u=n.fall?1:0,p=n.drop==null?1:cr(n.drop/.42,0,1),g=(1-p*p)*9,_=n.drop==null?1:cr((n.drop-.42)/.7,0,1);o.root.rotation.y=u?.5:-n.ang,o.tilt.rotation.z=u*.95,o.root.position.set(u*-.3,u?.9+g:.12+.09*Math.sin(n.time*1.8)+g,.75-.75*(n.face?0:1)),o.pool.position.y=.02-o.root.position.y,o.pool.visible=!u,o.blur.visible=!u,o.blur.material.opacity=.12,_>0&&_<1&&(ye.ring.scale.setScalar(1.5+_*5),ye.ring.material.color.set(n.red?16722517:16761072),ye.ring.material.opacity=(1-_)*.9)}if(r){let u=ye.cr,p=1-Math.exp(-14*n.dt),g=Gr("rgb("+r.glow+")");u.col.lerp(g,1-Math.exp(-9*n.dt)),u.a+=(r.lid-u.a)*(r.lid<u.a?1:1-Math.exp(-11*n.dt)),u.lid.rotation.x=-u.a*1.95-(r.rattle?Math.random()*.06*r.rattle:0),u.cl.forEach((x,h)=>{let y=h<r.open?1:0;x.k=y?x.k+(y-x.k)*p:0,x.g.rotation.x=x.k*2.3,x.f.material.color.copy(u.col),x.f.material.opacity=x.k*(.65+.2*Math.sin(n.time*9+h))*(1-u.a)});let _=.5+.16*Math.sin(n.time*3)+r.open*.5+u.a*1.6;u.seam.color.copy(u.col).multiplyScalar(1+_),u.beam.material.color.copy(u.col),u.beam.material.opacity=Math.min(1,u.a*1.2)*.85,u.beam.visible=u.a>.02,u.lp.color.copy(u.col),u.lp.intensity=u.a*260+r.open*3,u.C.position.set(r.shake*(Math.random()-.5)*.5,r.y+(r.y>.01?0:.04+.04*Math.sin(n.time*2)),r.shake*(Math.random()-.5)*.3),u.C.rotation.set(r.shake*(Math.random()-.5)*.08,-.52+.1*Math.sin(n.time*.7)+r.y*.12,r.shake*(Math.random()-.5)*.08),ye.pod.position.y=-r.sink,ye.pod.visible=r.sink<13,vn.tint.value.copy(u.col),vn.k.value=1+u.a*.7+r.open*.08}else ye.pod.visible=!0;ye.holo.position.y=3.95+.06*Math.sin(n.time*1.1+1),ye.beam.material.opacity=.5+.1*Math.sin(n.time*7);{let u=n.logo||n.word;if(ye.lp.enabled=!!u,u){let{L:p,W:g,cam:_,a:x}=ye.lg,h=96,y=n.word?g.get(n.word.key):null;p.root.visible=!y,ye.wd!==y&&(ye.wd&&ye.lg.sc.remove(ye.wd.root),y&&ye.lg.sc.add(y.root),ye.wd=y);let T=y?Math.min(u.w/y.w,u.h/y.h):Math.min(u.w/46,u.h/31);y?g.step(y,u.t,ka):p.step(u.t,ka,n.px,n.py),x.position.x=Math.sin(n.time*.9)*34,_.position.set(0,y?3:5,h),_.lookAt(0,0,0),_.aspect=e/t,_.fov=2*Math.atan(t/2/(T*h))*180/Math.PI,_.updateProjectionMatrix();let v=_.projectionMatrix.elements;v[8]=-(u.x+u.w/2-e/2)/(e/2),v[9]=(u.y+u.h/2-t/2)/(t/2),_.projectionMatrixInverse.copy(_.projectionMatrix).invert()}}{let u=n.shout||[];ye.sp.enabled=u.length>0,u.length&&Li.draw(u,e,t)}if(!ye.hot){let u=performance.now();if(!ye.at){ye.at=u;let p=Tt.getRenderTarget();Tt.setRenderTarget(ye.comp.renderTarget1),Tt.compile(ye.sc,ye.cam),Tt.compile(ye.lg.sc,ye.lg.cam),Tt.setRenderTarget(p)}if(u-ye.at<2e4&&Tt.info.programs.some(p=>!p.isReady()))return!0;ye.hot=Math.round(performance.now()-ye.at)+1}return ye.comp.render(.016),!0}var dn=null;function $y(n){if(Or)return null;let e=Math.round(n.w),t=Math.round(n.h),i=Math.min(n.dpr,[1,1.5,2][hi]);if(dn||(dn=M0({cel:ys,paint:Vn,neon:bi,inkOf:zr,inkMat:ur,glowTex:kr,add:Di,cvTex:Ji}),dn.sc.environment=pn.environment,dn.sc.environmentIntensity=.5),$n!==-4&&($n=-4,Tt.setPixelRatio(i),Tt.setSize(e,t,!1)),dn.w!==e||dn.h!==t||dn.pr!==i||dn.q!==hi){dn.w=e,dn.h=t,dn.pr=i,dn.q=hi,Tt.setPixelRatio(i),Tt.setSize(e,t,!1),dn.comp&&(dn.comp.renderTarget1.dispose(),dn.comp.renderTarget2.dispose(),dn.comp.passes.forEach(a=>a.dispose&&a.dispose())),dn.comp=new Lr(Tt,new Mn(4,4,{type:Pn,samples:[0,2,4][hi]})),dn.comp.addPass(new us(dn.sc,dn.cam));let r=new Hs(new we(e,t),.42,.4,.95);dn.comp.addPass(r),dn.comp.addPass(Xh()),dn.comp.setPixelRatio(i),dn.comp.setSize(e,t),r.setSize(e*i/2,t*i/2)}vn.t.value=n.time%1e3;let s=dn.step(n,ka?[0,0,0]:Vf(n.time));return vn.hz.value=-.35,dn.comp.render(.016),s}window.SPIN3D={init(n,e){try{Gy(n)}catch(t){return console.warn("3D off:",t.message),Or=!0,!1}return n.addEventListener("webglcontextlost",t=>{t.preventDefault(),Or=!0,e()}),!0},arena(n){_s=n.CX,vs=n.CY,zy(n)},view:Yy,stage:Jy,city:$y,minis:qy,hot:()=>ye?ye.hot|0:0,canShout:n=>!!Li&&Li.ok(n),toon(n){L0.value=n},calm(n){ka=n},track(n){Hr.set(n)},frame:Xy,quality(n){n!==hi&&(hi=n,$n=0)},warm(n){for(let e of n)cl("ring",e.w),cl("crown",e.c)},part:cl,dbg:()=>({trk:Hr,THREE:{Scene:ai,PerspectiveCamera:xn,DirectionalLight:Ai},scene:pn,cam:Zn,renderer:Tt,tops:ps,bowl:xs,U:an})};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
