(()=>{var Yf=0,eu=1,Zf=2;var tr=1,Jf=2,Zr=3,As=0,Pn=1,qt=2,cs=0,Jr=1,wn=2,tu=3,nu=4,$f=5;var nr=100,Kf=101,Qf=102,jf=103,ed=104,td=200,nd=201,id=202,sd=203,iu=204,su=205,rd=206,ad=207,od=208,ld=209,cd=210,hd=211,ud=212,fd=213,dd=214,Rl=0,Cl=1,Il=2,Pr=3,Pl=4,Ll=5,Dl=6,Nl=7,ru=0,pd=1,md=2,Oi=0,lo=1,co=2,ho=3,uo=4,fo=5,po=6,ir=7;var au=300,hs=301,Rs=302,mo=303,go=304,Ii=1e3,Ri=1001,Ul=1002,pn=1003,cc=1004;var ou=1005;var Xn=1006,gd=1007;var sr=1008;var Kn=1009,lu=1010,cu=1011,$r=1012,hc=1013,bi=1014,qn=1015,yn=1016,uc=1017,fc=1018,rr=1020,hu=35902,uu=35899,fu=1021,du=1022,Ei=1023,Pi=1026,Bi=1027,dc=1028,pc=1029,Cs=1030,mc=1031;var gc=1033,xo=33776,_o=33777,vo=33778,yo=33779,xc=35840,_c=35841,vc=35842,yc=35843,Mc=36196,Sc=37492,bc=37496,Ec=37488,Tc=37489,Mo=37490,wc=37491,Ac=37808,Rc=37809,Cc=37810,Ic=37811,Pc=37812,Lc=37813,Dc=37814,Nc=37815,Uc=37816,Fc=37817,Oc=37818,Bc=37819,zc=37820,Hc=37821,kc=36492,Gc=36494,Vc=36495,Wc=36283,Xc=36284,So=36285,qc=36286;var Pa=2300,Fl=2301,wl=2302,Gh=2303,Vh=2400,Wh=2401,Xh=2402;var xd=3200;var Yc=0,_d=1,us="",un="srgb",La="srgb-linear",Da="linear",Yt="srgb";var Al=7680;var vd=519,yd=512,Md=513,Sd=514,pu=515,bd=516,Ed=517,mu=518,gu=519,xu=35044;var _u="300 es",hi=2e3,Lr=2001;function Op(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Bp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bp.Float16Array=Float16Array);function zp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Na(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Td(){let n=Na("canvas");return n.style.display="block",n}var nf={},Dr=null;function Ua(...n){let e="THREE."+n.shift();Dr?Dr("log",e,...n):console.log(e,...n)}function wd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function mt(...n){n=wd(n);let e="THREE."+n.shift();if(Dr)Dr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function vt(...n){n=wd(n);let e="THREE."+n.shift();if(Dr)Dr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ci(...n){let e=n.join(" ");e in nf||(nf[e]=!0,mt(...n))}function Ad(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Rd={[Rl]:Rl,[Il]:Dl,[Pl]:Pl,[Pr]:Ll,[Cl]:Cl,[Dl]:Il,[Nl]:Nl,[Ll]:Pr},Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sf=1234567,Aa=Math.PI/180,Nr=180/Math.PI;function fs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]).toLowerCase()}function It(n,e,t){return Math.max(e,Math.min(t,n))}function vu(n,e){return(n%e+e)%e}function Hp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function kp(n,e,t){return n!==e?(t-n)/(e-n):0}function Ra(n,e,t){return(1-t)*n+t*e}function Gp(n,e,t,i){return Ra(n,e,1-Math.exp(-t*i))}function Vp(n,e=1){return e-Math.abs(vu(n,e*2)-e)}function Wp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Xp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function qp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Yp(n,e){return n+Math.random()*(e-n)}function Zp(n){return n*(.5-Math.random())}function Jp(n){n!==void 0&&(sf=n);let e=sf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $p(n){return n*Aa}function Kp(n){return n*Nr}function Qp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function jp(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function bo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function em(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),f=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),p=r((i-e)/2),m=a((i-e)/2);switch(s){case"XYX":n.set(o*f,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*f,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*f,o*c);break;case"XZX":n.set(o*f,l*m,l*p,o*c);break;case"YXY":n.set(l*p,o*f,l*m,o*c);break;case"ZYZ":n.set(l*m,l*p,o*f,o*c);break;default:mt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Zc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Mu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Zc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Jc={DEG2RAD:Aa,RAD2DEG:Nr,generateUUID:fs,clamp:It,euclideanModulo:vu,mapLinear:Hp,inverseLerp:kp,lerp:Ra,damp:Gp,pingpong:Vp,smoothstep:Wp,smootherstep:Xp,randInt:qp,randFloat:Yp,randFloatSpread:Zp,seededRandom:Jp,degToRad:$p,radToDeg:Kp,isPowerOfTwo:Qp,ceilPowerOfTwo:jp,floorPowerOfTwo:bo,setQuaternionFromProperEuler:em,normalize:Mu,denormalize:yu},me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(It(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],m=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==p||f!==m){let h=l*u+c*p+f*m+d*y;h<0&&(u=-u,p=-p,m=-m,y=-y,h=-h);let x=1-o;if(h<.9995){let M=Math.acos(h),v=Math.sin(M);x=Math.sin(x*M)/v,o=Math.sin(o*M)/v,l=l*x+u*o,c=c*x+p*o,f=f*x+m*o,d=d*x+y*o}else{l=l*x+u*o,c=c*x+p*o,f=f*x+m*o,d=d*x+y*o;let M=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=M,c*=M,f*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],d=r[a],u=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+f*d+l*p-c*u,e[t+1]=l*m+f*u+c*d-o*p,e[t+2]=c*m+f*p+o*u-l*d,e[t+3]=f*m-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),d=o(r/2),u=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*f*d+c*p*m,this._y=c*p*d-u*f*m,this._z=c*f*m+u*p*d,this._w=c*f*d-u*p*m;break;case"YXZ":this._x=u*f*d+c*p*m,this._y=c*p*d-u*f*m,this._z=c*f*m-u*p*d,this._w=c*f*d+u*p*m;break;case"ZXY":this._x=u*f*d-c*p*m,this._y=c*p*d+u*f*m,this._z=c*f*m+u*p*d,this._w=c*f*d-u*p*m;break;case"ZYX":this._x=u*f*d-c*p*m,this._y=c*p*d+u*f*m,this._z=c*f*m-u*p*d,this._w=c*f*d+u*p*m;break;case"YZX":this._x=u*f*d+c*p*m,this._y=c*p*d+u*f*m,this._z=c*f*m-u*p*d,this._w=c*f*d-u*p*m;break;case"XZY":this._x=u*f*d-c*p*m,this._y=c*p*d-u*f*m,this._z=c*f*m+u*p*d,this._w=c*f*d+u*p*m;break;default:mt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(f-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),f=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*f,this.y=i+l*f+o*c-r*d,this.z=s+l*d+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return mh.copy(this).projectOnVector(e),this.sub(mh)}reflect(e){return this.sub(mh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(It(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mh=new U,rf=new kn,Et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],d=i[7],u=i[2],p=i[5],m=i[8],y=s[0],h=s[3],x=s[6],M=s[1],v=s[4],_=s[7],A=s[2],b=s[5],g=s[8];return r[0]=a*y+o*M+l*A,r[3]=a*h+o*v+l*b,r[6]=a*x+o*_+l*g,r[1]=c*y+f*M+d*A,r[4]=c*h+f*v+d*b,r[7]=c*x+f*_+d*g,r[2]=u*y+p*M+m*A,r[5]=u*h+p*v+m*b,r[8]=u*x+p*_+m*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=f*a-o*c,u=o*l-f*r,p=c*r-a*l,m=t*d+i*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=d*y,e[1]=(s*c-f*i)*y,e[2]=(o*i-s*a)*y,e[3]=u*y,e[4]=(f*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=p*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gh.makeScale(e,t)),this}rotate(e){return Ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gh.makeRotation(-e)),this}translate(e,t){return Ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gh=new Et,af=new Et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),of=new Et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tm(){let n={enabled:!0,workingColorSpace:La,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Yt&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Yt&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===us?Da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[La]:{primaries:e,whitePoint:i,transfer:Da,toXYZ:af,fromXYZ:of,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:i,transfer:Yt,toXYZ:af,fromXYZ:of,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),n}var Dt=tm();function ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fr,Ol=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{fr===void 0&&(fr=Na("canvas")),fr.width=e.width,fr.height=e.height;let s=fr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=fr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Na("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ss(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ss(t[i]/255)*255):t[i]=ss(t[i]);return{data:t,width:e.width,height:e.height}}else return mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},nm=0,Ur=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=fs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xh(s[a].image)):r.push(xh(s[a]))}else r=xh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function xh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ol.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(mt("Texture: Unable to serialize Texture."),{})}var im=0,_h=new U,vn=class n extends Li{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ri,s=Ri,r=Xn,a=sr,o=Ei,l=Kn,c=n.DEFAULT_ANISOTROPY,f=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=fs(),this.name="",this.source=new Ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_h).x}get height(){return this.source.getSize(_h).y}get depth(){return this.source.getSize(_h).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){mt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){mt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==au)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ii:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case Ul:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ii:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case Ul:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=au;vn.DEFAULT_ANISOTROPY=1;var en=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=It(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],f=l[4],d=l[8],u=l[1],p=l[5],m=l[9],y=l[2],h=l[6],x=l[10];if(Math.abs(f-u)<.01&&Math.abs(d-y)<.01&&Math.abs(m-h)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+y)<.1&&Math.abs(m+h)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(p+1)/2,A=(x+1)/2,b=(f+u)/4,g=(d+y)/4,w=(m+h)/4;return v>_&&v>A?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=b/i,r=g/i):_>A?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=b/s,r=w/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=g/r,s=w/r),this.set(i,s,r,t),this}let M=Math.sqrt((h-m)*(h-m)+(d-y)*(d-y)+(u-f)*(u-f));return Math.abs(M)<.001&&(M=1),this.x=(h-m)/M,this.y=(d-y)/M,this.z=(u-f)/M,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this.w=It(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this.w=It(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bl=class extends Li{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ur(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends Bl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Fa=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zl=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,f,d,u,p,m,y,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,f,d,u,p,m,y,h)}set(e,t,i,s,r,a,o,l,c,f,d,u,p,m,y,h){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=f,x[10]=d,x[14]=u,x[3]=p,x[7]=m,x[11]=y,x[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/dr.setFromMatrixColumn(e,0).length(),r=1/dr.setFromMatrixColumn(e,1).length(),a=1/dr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*f,p=a*d,m=o*f,y=o*d;t[0]=l*f,t[4]=-l*d,t[8]=c,t[1]=p+m*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*f,p=l*d,m=c*f,y=c*d;t[0]=u+y*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=p*o-m,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*f,p=l*d,m=c*f,y=c*d;t[0]=u-y*o,t[4]=-a*d,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*f,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*f,p=a*d,m=o*f,y=o*d;t[0]=l*f,t[4]=m*c-p,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,m=o*l,y=o*c;t[0]=l*f,t[4]=y-u*d,t[8]=m*d+p,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=p*d+m,t[10]=u-y*d}else if(e.order==="XZY"){let u=a*l,p=a*c,m=o*l,y=o*c;t[0]=l*f,t[4]=-d,t[8]=c*f,t[1]=u*d+y,t[5]=a*f,t[9]=p*d-m,t[2]=m*d-p,t[6]=o*f,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sm,e,rm)}lookAt(e,t,i){let s=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),xs.crossVectors(i,ti),xs.lengthSq()===0&&(Math.abs(i.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),xs.crossVectors(i,ti)),xs.normalize(),Xo.crossVectors(ti,xs),s[0]=xs.x,s[4]=Xo.x,s[8]=ti.x,s[1]=xs.y,s[5]=Xo.y,s[9]=ti.y,s[2]=xs.z,s[6]=Xo.z,s[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],d=i[5],u=i[9],p=i[13],m=i[2],y=i[6],h=i[10],x=i[14],M=i[3],v=i[7],_=i[11],A=i[15],b=s[0],g=s[4],w=s[8],N=s[12],R=s[1],B=s[5],$=s[9],q=s[13],P=s[2],k=s[6],Q=s[10],Z=s[14],se=s[3],H=s[7],te=s[11],ne=s[15];return r[0]=a*b+o*R+l*P+c*se,r[4]=a*g+o*B+l*k+c*H,r[8]=a*w+o*$+l*Q+c*te,r[12]=a*N+o*q+l*Z+c*ne,r[1]=f*b+d*R+u*P+p*se,r[5]=f*g+d*B+u*k+p*H,r[9]=f*w+d*$+u*Q+p*te,r[13]=f*N+d*q+u*Z+p*ne,r[2]=m*b+y*R+h*P+x*se,r[6]=m*g+y*B+h*k+x*H,r[10]=m*w+y*$+h*Q+x*te,r[14]=m*N+y*q+h*Z+x*ne,r[3]=M*b+v*R+_*P+A*se,r[7]=M*g+v*B+_*k+A*H,r[11]=M*w+v*$+_*Q+A*te,r[15]=M*N+v*q+_*Z+A*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],d=e[6],u=e[10],p=e[14],m=e[3],y=e[7],h=e[11],x=e[15],M=l*p-c*u,v=o*p-c*d,_=o*u-l*d,A=a*p-c*f,b=a*u-l*f,g=a*d-o*f;return t*(y*M-h*v+x*_)-i*(m*M-h*A+x*b)+s*(m*v-y*A+x*g)-r*(m*_-y*b+h*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(a*f-o*c)-i*(r*f-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=e[9],u=e[10],p=e[11],m=e[12],y=e[13],h=e[14],x=e[15],M=t*o-i*a,v=t*l-s*a,_=t*c-r*a,A=i*l-s*o,b=i*c-r*o,g=s*c-r*l,w=f*y-d*m,N=f*h-u*m,R=f*x-p*m,B=d*h-u*y,$=d*x-p*y,q=u*x-p*h,P=M*q-v*$+_*B+A*R-b*N+g*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/P;return e[0]=(o*q-l*$+c*B)*k,e[1]=(s*$-i*q-r*B)*k,e[2]=(y*g-h*b+x*A)*k,e[3]=(u*b-d*g-p*A)*k,e[4]=(l*R-a*q-c*N)*k,e[5]=(t*q-s*R+r*N)*k,e[6]=(h*_-m*g-x*v)*k,e[7]=(f*g-u*_+p*v)*k,e[8]=(a*$-o*R+c*w)*k,e[9]=(i*R-t*$-r*w)*k,e[10]=(m*b-y*_+x*M)*k,e[11]=(d*_-f*b-p*M)*k,e[12]=(o*N-a*B-l*w)*k,e[13]=(t*B-i*N+s*w)*k,e[14]=(y*v-m*A-h*M)*k,e[15]=(f*A-d*v+u*M)*k,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,f=a+a,d=o+o,u=r*c,p=r*f,m=r*d,y=a*f,h=a*d,x=o*d,M=l*c,v=l*f,_=l*d,A=i.x,b=i.y,g=i.z;return s[0]=(1-(y+x))*A,s[1]=(p+_)*A,s[2]=(m-v)*A,s[3]=0,s[4]=(p-_)*b,s[5]=(1-(u+x))*b,s[6]=(h+M)*b,s[7]=0,s[8]=(m+v)*g,s[9]=(h-M)*g,s[10]=(1-(u+y))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=dr.set(s[0],s[1],s[2]).length(),o=dr.set(s[4],s[5],s[6]).length(),l=dr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),mi.copy(this);let c=1/a,f=1/o,d=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=f,mi.elements[5]*=f,mi.elements[6]*=f,mi.elements[8]*=d,mi.elements[9]*=d,mi.elements[10]*=d,t.setFromRotationMatrix(mi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=hi,l=!1){let c=this.elements,f=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===hi)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Lr)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=hi,l=!1){let c=this.elements,f=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),p=-(i+s)/(i-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===hi)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===Lr)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},dr=new U,mi=new Xt,sm=new U(0,0,0),rm=new U(1,1,1),xs=new U,Xo=new U,ti=new U,lf=new Xt,cf=new kn,rs=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-It(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-It(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return lf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cf.setFromEuler(this),this.setFromQuaternion(cf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rs.DEFAULT_ORDER="XYZ";var Oa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},am=0,hf=new U,pr=new kn,ji=new Xt,qo=new U,ga=new U,om=new U,lm=new kn,uf=new U(1,0,0),ff=new U(0,1,0),df=new U(0,0,1),pf={type:"added"},cm={type:"removed"},mr={type:"childadded",child:null},vh={type:"childremoved",child:null},yh=!0,Mh=!0,Un=class n extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new rs,i=new kn,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new Et}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=yh,this.matrixWorldAutoUpdate=Mh,this.matrixWorldNeedsUpdate=!1,this.layers=new Oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(uf,e)}rotateY(e){return this.rotateOnAxis(ff,e)}rotateZ(e){return this.rotateOnAxis(df,e)}translateOnAxis(e,t){return hf.copy(e).applyQuaternion(this.quaternion),this.position.add(hf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(uf,e)}translateY(e){return this.translateOnAxis(ff,e)}translateZ(e){return this.translateOnAxis(df,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?qo.copy(e):qo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(ga,qo,this.up):ji.lookAt(qo,ga,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(ji),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(vt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pf),mr.child=e,this.dispatchEvent(mr),mr.child=null):vt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cm),vh.child=e,this.dispatchEvent(vh),vh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pf),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,e,om),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mh=e}};Un.DEFAULT_UP=new U(0,1,0);var at=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},hm={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let h=t.getJointPose(y,i),x=this._getHandJoint(c,y);h!==null&&(x.matrix.fromArray(h.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=h.radius),x.visible=h!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=f.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new at;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},ks={h:0,s:0,l:0};function Sh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Dt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Dt.workingColorSpace){if(e=vu(e,1),t=It(t,0,1),i=It(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Sh(a,r,e+1/3),this.g=Sh(a,r,e),this.b=Sh(a,r,e-1/3)}return Dt.colorSpaceToWorking(this,s),this}setStyle(e,t=un){function i(r){r!==void 0&&parseFloat(r)<1&&mt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:mt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let i=Cd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return Dt.workingToColorSpace(Hn.copy(this),e),Math.round(It(Hn.r*255,0,255))*65536+Math.round(It(Hn.g*255,0,255))*256+Math.round(It(Hn.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(Hn.copy(this),t);let i=Hn.r,s=Hn.g,r=Hn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=f<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=un){Dt.workingToColorSpace(Hn.copy(this),e);let t=Hn.r,i=Hn.g,s=Hn.b;return e!==un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(ks),gi.s===0&&(gi.h=ks.h),ks.s===0&&(ks.h=gi.h);let i=Ra(gi.h,ks.h,t),s=Ra(gi.s,ks.s,t),r=Ra(gi.l,ks.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new Ve;Ve.NAMES=Cd;var Ba=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Di=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new U,es=new U,bh=new U,ts=new U,gr=new U,xr=new U,mf=new U,Eh=new U,Th=new U,wh=new U,Ah=new en,Rh=new en,Ch=new en,Or=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),xi.subVectors(e,t),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){xi.subVectors(s,t),es.subVectors(i,t),bh.subVectors(e,t);let a=xi.dot(xi),o=xi.dot(es),l=xi.dot(bh),c=es.dot(es),f=es.dot(bh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*f)*u,m=(a*f-o*l)*u;return r.set(1-p-m,m,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(a,ts.y),l.addScaledVector(o,ts.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ah.setScalar(0),Rh.setScalar(0),Ch.setScalar(0),Ah.fromBufferAttribute(e,t),Rh.fromBufferAttribute(e,i),Ch.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ah,r.x),a.addScaledVector(Rh,r.y),a.addScaledVector(Ch,r.z),a}static isFrontFacing(e,t,i,s){return xi.subVectors(i,t),es.subVectors(e,t),xi.cross(es).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),es.subVectors(this.a,this.b),xi.cross(es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;gr.subVectors(s,i),xr.subVectors(r,i),Eh.subVectors(e,i);let l=gr.dot(Eh),c=xr.dot(Eh);if(l<=0&&c<=0)return t.copy(i);Th.subVectors(e,s);let f=gr.dot(Th),d=xr.dot(Th);if(f>=0&&d<=f)return t.copy(s);let u=l*d-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),t.copy(i).addScaledVector(gr,a);wh.subVectors(e,r);let p=gr.dot(wh),m=xr.dot(wh);if(m>=0&&p<=m)return t.copy(r);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(xr,o);let h=f*m-p*d;if(h<=0&&d-f>=0&&p-m>=0)return mf.subVectors(r,s),o=(d-f)/(d-f+(p-m)),t.copy(s).addScaledVector(mf,o);let x=1/(h+y+u);return a=y*x,o=u*x,t.copy(i).addScaledVector(gr,a).addScaledVector(xr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ni=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_i):_i.fromBufferAttribute(r,a),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yo.copy(i.boundingBox)),Yo.applyMatrix4(e.matrixWorld),this.union(Yo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xa),Zo.subVectors(this.max,xa),_r.subVectors(e.a,xa),vr.subVectors(e.b,xa),yr.subVectors(e.c,xa),!Ih(um,_r,vr,yr,Zo)))return!1;_s.subVectors(vr,_r),vs.subVectors(yr,vr),Gs.subVectors(_r,yr);let t=[0,-_s.z,_s.y,0,-vs.z,vs.y,0,-Gs.z,Gs.y,_s.z,0,-_s.x,vs.z,0,-vs.x,Gs.z,0,-Gs.x,-_s.y,_s.x,0,-vs.y,vs.x,0,-Gs.y,Gs.x,0];return Ih(t,_r,vr,yr,Zo)?(Jo.crossVectors(_s,vs),t=[Jo.x,Jo.y,Jo.z],Ih(t,_r,vr,yr,Zo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ns=[new U,new U,new U,new U,new U,new U,new U,new U],_i=new U,Yo=new Ni,_r=new U,vr=new U,yr=new U,_s=new U,vs=new U,Gs=new U,xa=new U,Zo=new U,Jo=new U,Vs=new U,um=[1,0,0,0,1,0,0,0,1];function Ih(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Vs.fromArray(n,r);let o=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),l=e.dot(Vs),c=t.dot(Vs),f=i.dot(Vs);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var bn=new U,$o=new me,fm=0,on=class extends Li{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=xu,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=e!==void 0?Zc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$o.fromBufferAttribute(this,t),$o.applyMatrix3(e),this.setXY(t,$o.x,$o.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix3(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mu(e,this.array)}};var Ys=class extends on{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Zs=class extends on{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var gt=class extends on{constructor(e,t,i){super(new Float32Array(e),t,i)}},dm=new Ni,_a=new U,Ph=new U,Ui=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):dm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_a.subVectors(e,this.center);let t=_a.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(_a,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ph.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_a.copy(e.center).add(Ph)),this.expandByPoint(_a.copy(e.center).sub(Ph))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pm=0,ci=new Xt,Lh=new Un,Mr=new U,ni=new Ni,va=new Ni,wi=new U,Ko=new U,Qo=new U,zt=class n extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Op(e)?Zs:Ys)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,i){return ci.makeTranslation(e,t,i),this.applyMatrix4(ci),this}scale(e,t,i){return ci.makeScale(e,t,i),this.applyMatrix4(ci),this}lookAt(e){return Lh.lookAt(e),Lh.updateMatrix(),this.applyMatrix4(Lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(Ko.addVectors(this.boundingBox.min,ni.min),Qo.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Ko),this.boundingBox.expandByPoint(Qo)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];va.setFromBufferAttribute(o),this.morphTargetsRelative?(Ko.addVectors(ni.min,va.min),Qo.addVectors(ni.max,va.max),ni.expandByPoint(Ko),ni.expandByPoint(Qo)):(ni.expandByPoint(va.min),ni.expandByPoint(va.max))}ni.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)wi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(wi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)wi.fromBufferAttribute(o,c),l&&(Mr.fromBufferAttribute(e,c),wi.add(Mr)),s=Math.max(s,i.distanceToSquared(wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new on(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new U,l[N]=new U;let f=new U,d=new U,u=new U,p=new me,m=new me,y=new me,h=new U,x=new U;function M(N,R,B){c[N]=c[R]=c[B]=1,f.fromBufferAttribute(i,N),d.fromBufferAttribute(i,R),u.fromBufferAttribute(i,B),p.fromBufferAttribute(r,N),m.fromBufferAttribute(r,R),y.fromBufferAttribute(r,B),d.sub(f),u.sub(f),m.sub(p),y.sub(p);let $=1/(m.x*y.y-y.x*m.y);isFinite($)&&(h.copy(d).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar($),x.copy(u).multiplyScalar(m.x).addScaledVector(d,-y.x).multiplyScalar($),o[N].add(h),o[R].add(h),o[B].add(h),l[N].add(x),l[R].add(x),l[B].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let N=0,R=v.length;N<R;++N){let B=v[N],$=B.start,q=B.count;for(let P=$,k=Math.min(e.count,$+q);P<k;P+=3)M(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let _=new U,A=new U,b=new U,g=new U;function w(N){b.fromBufferAttribute(s,N),g.copy(b);let R=o[N];_.copy(R),_.sub(b.multiplyScalar(b.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(g.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(g,_).normalize()),A.crossVectors(g,R);let $=A.dot(l[N])<0?-1:1;a.setXYZW(N,_.x,_.y,_.z,$)}for(let N=0,R=i.count;N<R;++N)c[N]&&w(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,f=new U,d=new U;if(e)for(let u=0,p=e.count;u<p;u+=3){let m=e.getX(u+0),y=e.getX(u+1),h=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,h),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,h),o.add(f),l.add(f),c.add(f),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(h,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wi.fromBufferAttribute(e,t),wi.normalize(),e.setXYZ(t,wi.x,wi.y,wi.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,d=o.normalized,u=new c.constructor(l.length*f),p=0,m=0;for(let y=0,h=l.length;y<h;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*f;for(let x=0;x<f;x++)u[m++]=c[p++]}return new on(u,f,d)}if(this.index===null)return mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,d=c.length;f<d;f++){let u=c[f],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];f.push(p.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],d=r[c];for(let u=0,p=d.length;u<p;u++)f.push(d[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},za=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xu,this.updateRanges=[],this.version=0,this.uuid=fs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function gf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=fs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Wn=new U,Br=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Zc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ua("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new on(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ua("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mu(e,this.data.array)}},Dh=new U,mm=new U,gm=new Et,vi=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Dh.subVectors(i,t).cross(mm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Dh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||gm.getNormalMatrix(e),s=this.coplanarPoint(Dh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xm=0,yi=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=Jr,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=iu,this.blendDst=su,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Al,this.stencilZFail=Al,this.stencilZPass=Al,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){mt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new vi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},zr=class extends yi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sr,ya=new U,br=new U,Er=new U,Tr=new me,Ma=new me,Id=new Xt,jo=new U,Sa=new U,el=new U,xf=new me,Nh=new me,_f=new me,Ha=class extends Un{constructor(e=new zr){if(super(),this.isSprite=!0,this.type="Sprite",Sr===void 0){Sr=new zt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new za(t,5);Sr.setIndex([0,1,2,0,2,3]),Sr.setAttribute("position",new Br(i,3,0,!1)),Sr.setAttribute("uv",new Br(i,2,3,!1))}this.geometry=Sr,this.material=e,this.center=new me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&vt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),br.setFromMatrixScale(this.matrixWorld),Id.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Er.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&br.multiplyScalar(-Er.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;tl(jo.set(-.5,-.5,0),Er,a,br,s,r),tl(Sa.set(.5,-.5,0),Er,a,br,s,r),tl(el.set(.5,.5,0),Er,a,br,s,r),xf.set(0,0),Nh.set(1,0),_f.set(1,1);let o=e.ray.intersectTriangle(jo,Sa,el,!1,ya);if(o===null&&(tl(Sa.set(-.5,.5,0),Er,a,br,s,r),Nh.set(0,1),o=e.ray.intersectTriangle(jo,el,Sa,!1,ya),o===null))return;let l=e.ray.origin.distanceTo(ya);l<e.near||l>e.far||t.push({distance:l,point:ya.clone(),uv:Or.getInterpolation(ya,jo,Sa,el,xf,Nh,_f,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function tl(n,e,t,i,s,r){Tr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ma.x=r*Tr.x-s*Tr.y,Ma.y=s*Tr.x+r*Tr.y):Ma.copy(Tr),n.copy(e),n.x+=Ma.x,n.y+=Ma.y,n.applyMatrix4(Id)}var is=new U,Uh=new U,nl=new U,il=new U,Hr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Uh.copy(e).add(t).multiplyScalar(.5),nl.copy(t).sub(e).normalize(),il.copy(this.origin).sub(Uh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(nl),o=il.dot(this.direction),l=-il.dot(nl),c=il.lengthSq(),f=Math.abs(1-a*a),d,u,p,m;if(f>0)if(d=a*l-o,u=a*o-l,m=r*f,d>=0)if(u>=-m)if(u<=m){let y=1/f;d*=y,u*=y,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Uh).addScaledVector(nl,u),p}intersectSphere(e,t){if(e.radius<0)return null;is.subVectors(e.center,this.origin);let i=is.dot(this.direction),s=is.dot(is)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,m=t.x-a.x,y=t.y-a.y,h=t.z-a.z,x=i.x-a.x,M=i.y-a.y,v=i.z-a.z,_=Math.abs(l),A=Math.abs(c),b=Math.abs(f),g,w,N,R,B,$,q,P,k,Q,Z,se;if(_>=A&&_>=b?(N=l,$=d,k=m,se=x,l>=0?(g=c,w=f,R=u,B=p,q=y,P=h,Q=M,Z=v):(g=f,w=c,R=p,B=u,q=h,P=y,Q=v,Z=M)):A>=b?(N=c,$=u,k=y,se=M,c>=0?(g=f,w=l,R=p,B=d,q=h,P=m,Q=v,Z=x):(g=l,w=f,R=d,B=p,q=m,P=h,Q=x,Z=v)):(N=f,$=p,k=h,se=v,f>=0?(g=l,w=c,R=d,B=u,q=m,P=y,Q=x,Z=M):(g=c,w=l,R=u,B=d,q=y,P=m,Q=M,Z=x)),N===0)return null;let H=g/N,te=w/N,ne=1/N,ae=R-H*$,Ie=B-te*$,K=q-H*k,ye=P-te*k,Pe=Q-H*se,Ye=Z-te*se,_e=Pe*ye-Ye*K,Me=ae*Ye-Ie*Pe,Wt=K*Ie-ye*ae;if(s){if(_e<0||Me<0||Wt<0)return null}else if((_e<0||Me<0||Wt<0)&&(_e>0||Me>0||Wt>0))return null;let ve=_e+Me+Wt;if(ve===0)return null;let $e=ne*(_e*$+Me*k+Wt*se);return(ve>0?$e<0:$e>0)?null:this.at($e/ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vf=new Xt,Ws=new Hr,sl=new Ui,yf=new U,rl=new U,al=new U,ol=new U,Mf=new U,Sf=new U,bf=new U,ll=new me,cl=new me,hl=new me,Fh=new en,ul=new en,Ef=new U,fl=new U,nt=class extends Un{constructor(e=new zt,t=new St){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){ul.setScalar(0);for(let c=0,f=a.length;c<f;c++){let d=l[c];d!==0&&(Fh.fromBufferAttribute(a[c],t),o?ul.addScaledVector(Fh,d):ul.addScaledVector(Fh.sub(i),d))}i.add(ul)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sl.copy(i.boundingSphere),sl.applyMatrix4(r),Ws.copy(e.ray).recast(e.near),!(sl.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(sl,yf)===null||Ws.origin.distanceToSquared(yf)>(e.far-e.near)**2))&&(vf.copy(r).invert(),Ws.copy(e.ray).applyMatrix4(vf),!(i.boundingBox!==null&&Ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ws)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let h=u[m],x=a[h.materialIndex],M=Math.max(h.start,p.start),v=Math.min(o.count,Math.min(h.start+h.count,p.start+p.count));for(let _=M,A=v;_<A;_+=3){let b=o.getX(_),g=o.getX(_+1),w=o.getX(_+2);s=dl(this,x,e,i,c,f,d,b,g,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let h=m,x=y;h<x;h+=3){let M=o.getX(h),v=o.getX(h+1),_=o.getX(h+2);s=dl(this,a,e,i,c,f,d,M,v,_),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let h=u[m],x=a[h.materialIndex],M=Math.max(h.start,p.start),v=Math.min(l.count,Math.min(h.start+h.count,p.start+p.count));for(let _=M,A=v;_<A;_+=3){let b=_,g=_+1,w=_+2;s=dl(this,x,e,i,c,f,d,b,g,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let h=m,x=y;h<x;h+=3){let M=h,v=h+1,_=h+2;s=dl(this,a,e,i,c,f,d,M,v,_),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}}};function _m(n,e,t,i,s,r,a,o){let l;if(e.side===Pn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===As,o),l===null)return null;fl.copy(o),fl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(fl);return c<t.near||c>t.far?null:{distance:c,point:fl.clone(),object:n}}function dl(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,rl),n.getVertexAttribute("position",l,al),n.getVertexAttribute("position",c,ol);let f=_m(n,e,t,i,rl,al,ol,Ef);if(f){let d=new U;Or.getBarycoord(Ef,rl,al,ol,d),s&&(n.getVertexAttribute("uv",o,ll),n.getVertexAttribute("uv",l,cl),n.getVertexAttribute("uv",c,hl),f.uv=new me().addScaledVector(ll,d.x).addScaledVector(cl,d.y).addScaledVector(hl,d.z)),r&&(n.getVertexAttribute("uv1",o,ll),n.getVertexAttribute("uv1",l,cl),n.getVertexAttribute("uv1",c,hl),f.uv1=new me().addScaledVector(ll,d.x).addScaledVector(cl,d.y).addScaledVector(hl,d.z)),a&&(n.getVertexAttribute("normal",o,Mf),n.getVertexAttribute("normal",l,Sf),n.getVertexAttribute("normal",c,bf),f.normal=new U().addScaledVector(Mf,d.x).addScaledVector(Sf,d.y).addScaledVector(bf,d.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};Or.getNormal(rl,al,ol,u.normal),f.face=u,f.barycoord=d}return f}var ka=class extends vn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=pn,f=pn,d,u){super(null,a,o,l,c,f,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kr=class extends on{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wr=new Xt,Tf=new Xt,pl=[],wf=new Ni,vm=new Xt,ba=new nt,Ea=new Ui,Ga=class extends nt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new kr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,vm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,wr),wf.copy(e.boundingBox).applyMatrix4(wr),this.boundingBox.union(wf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,wr),Ea.copy(e.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(Ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ea.copy(this.boundingSphere),Ea.applyMatrix4(i),e.ray.intersectsSphere(Ea)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,wr),Tf.multiplyMatrices(i,wr),ba.matrixWorld=Tf,ba.raycast(e,pl);for(let a=0,o=pl.length;a<o;a++){let l=pl[a];l.instanceId=r,l.object=this,t.push(l)}pl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ka(new Float32Array(s*this.count),s,this.count,dc,qn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Xs=new Ui,ym=new me(.5,.5),ml=new U,Ms=class{constructor(e=new vi,t=new vi,i=new vi,s=new vi,r=new vi,a=new vi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=hi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],d=r[5],u=r[6],p=r[7],m=r[8],y=r[9],h=r[10],x=r[11],M=r[12],v=r[13],_=r[14],A=r[15];if(s[0].setComponents(c-a,p-f,x-m,A-M).normalize(),s[1].setComponents(c+a,p+f,x+m,A+M).normalize(),s[2].setComponents(c+o,p+d,x+y,A+v).normalize(),s[3].setComponents(c-o,p-d,x-y,A-v).normalize(),i)s[4].setComponents(l,u,h,_).normalize(),s[5].setComponents(c-l,p-u,x-h,A-_).normalize();else if(s[4].setComponents(c-l,p-u,x-h,A-_).normalize(),t===hi)s[5].setComponents(c+l,p+u,x+h,A+_).normalize();else if(t===Lr)s[5].setComponents(l,u,h,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(e){Xs.center.set(0,0,0);let t=ym.distanceTo(e.center);return Xs.radius=.7071067811865476+t,Xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ml.x=s.normal.x>0?e.max.x:e.min.x,ml.y=s.normal.y>0?e.max.y:e.min.y,ml.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ml)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Af=new Xt,Hl=class n{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Af.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ms),i[s].setFromProjectionMatrix(Af,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ms),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Gr=class extends yi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},kl=new U,Gl=new U,Rf=new Xt,Ta=new Hr,gl=new Ui,Oh=new U,Cf=new U,Vl=class extends Un{constructor(e=new zt,t=new Gr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)kl.fromBufferAttribute(t,s-1),Gl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=kl.distanceTo(Gl);e.setAttribute("lineDistance",new gt(i,1))}else mt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gl.copy(i.boundingSphere),gl.applyMatrix4(s),gl.radius+=r,e.ray.intersectsSphere(gl)===!1)return;Rf.copy(s).invert(),Ta.copy(e.ray).applyMatrix4(Rf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){let p=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let y=p,h=m-1;y<h;y+=c){let x=f.getX(y),M=f.getX(y+1),v=xl(this,e,Ta,l,x,M,y);v&&t.push(v)}if(this.isLineLoop){let y=f.getX(m-1),h=f.getX(p),x=xl(this,e,Ta,l,y,h,m-1);x&&t.push(x)}}else{let p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let y=p,h=m-1;y<h;y+=c){let x=xl(this,e,Ta,l,y,y+1,y);x&&t.push(x)}if(this.isLineLoop){let y=xl(this,e,Ta,l,m-1,p,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xl(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(kl.fromBufferAttribute(o,s),Gl.fromBufferAttribute(o,r),t.distanceSqToSegment(kl,Gl,Oh,Cf)>i)return;Oh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Oh);if(!(c<e.near||c>e.far))return{distance:c,point:Cf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var If=new U,Pf=new U,Va=class extends Vl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)If.fromBufferAttribute(t,s),Pf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+If.distanceTo(Pf);e.setAttribute("lineDistance",new gt(i,1))}else mt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Wl=class extends yi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lf=new Xt,qh=new Hr,_l=new Ui,vl=new U,Wa=class extends Un{constructor(e=new zt,t=new Wl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_l.copy(i.boundingSphere),_l.applyMatrix4(s),_l.radius+=r,e.ray.intersectsSphere(_l)===!1)return;Lf.copy(s).invert(),qh.copy(e.ray).applyMatrix4(Lf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=u,y=p;m<y;m++){let h=c.getX(m);vl.fromBufferAttribute(d,h),Df(vl,h,l,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let m=u,y=p;m<y;m++)vl.fromBufferAttribute(d,m),Df(vl,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Df(n,e,t,i,s,r,a){let o=qh.distanceSqToPoint(n);if(o<t){let l=new U;qh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Xa=class extends vn{constructor(e=[],t=hs,i,s,r,a,o,l,c,f){super(e,t,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ss=class extends vn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var as=class extends vn{constructor(e,t,i=bi,s,r,a,o=pn,l=pn,c,f=Pi,d=1){if(f!==Pi&&f!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},qa=class extends as{constructor(e,t=bi,i=hs,s,r,a=pn,o=pn,l,c=Pi){let f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ya=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Cn=class n extends zt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],d=[],u=0,p=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(d,2));function m(y,h,x,M,v,_,A,b,g,w,N){let R=_/g,B=A/w,$=_/2,q=A/2,P=b/2,k=g+1,Q=w+1,Z=0,se=0,H=new U;for(let te=0;te<Q;te++){let ne=te*B-q;for(let ae=0;ae<k;ae++){let Ie=ae*R-$;H[y]=Ie*M,H[h]=ne*v,H[x]=P,c.push(H.x,H.y,H.z),H[y]=0,H[h]=0,H[x]=b>0?1:-1,f.push(H.x,H.y,H.z),d.push(ae/g),d.push(1-te/w),Z+=1}}for(let te=0;te<w;te++)for(let ne=0;ne<g;ne++){let ae=u+ne+k*te,Ie=u+ne+k*(te+1),K=u+(ne+1)+k*(te+1),ye=u+(ne+1)+k*te;l.push(ae,Ie,ye),l.push(Ie,K,ye),se+=6}o.addGroup(p,se,N),p+=se,u+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var os=class n extends zt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,f=new me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[u]/e+1)/2,f.y=(a[u+1]/e+1)/2,l.push(f.x,f.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(o,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},tn=class n extends zt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],u=[],p=[],m=0,y=[],h=i/2,x=0;M(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(f),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(p,2));function M(){let _=new U,A=new U,b=0,g=(t-e)/i;for(let w=0;w<=r;w++){let N=[],R=w/r,B=R*(t-e)+e;for(let $=0;$<=s;$++){let q=$/s,P=q*l+o,k=Math.sin(P),Q=Math.cos(P);A.x=B*k,A.y=-R*i+h,A.z=B*Q,d.push(A.x,A.y,A.z),_.set(k,g,Q).normalize(),u.push(_.x,_.y,_.z),p.push(q,1-R),N.push(m++)}y.push(N)}for(let w=0;w<s;w++)for(let N=0;N<r;N++){let R=y[N][w],B=y[N+1][w],$=y[N+1][w+1],q=y[N][w+1];(e>0||N!==0)&&(f.push(R,B,q),b+=3),(t>0||N!==r-1)&&(f.push(B,$,q),b+=3)}c.addGroup(x,b,0),x+=b}function v(_){let A=m,b=new me,g=new U,w=0,N=_===!0?e:t,R=_===!0?1:-1;for(let $=1;$<=s;$++)d.push(0,h*R,0),u.push(0,R,0),p.push(.5,.5),m++;let B=m;for(let $=0;$<=s;$++){let P=$/s*l+o,k=Math.cos(P),Q=Math.sin(P);g.x=N*Q,g.y=h*R,g.z=N*k,d.push(g.x,g.y,g.z),u.push(0,R,0),b.x=k*.5+.5,b.y=Q*.5*R+.5,p.push(b.x,b.y),m++}for(let $=0;$<s;$++){let q=A+$,P=B+$;_===!0?f.push(P,P+1,q):f.push(P+1,P,q),w+=3}c.addGroup(x,w,_===!0?1:2),x+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Js=class n extends tn{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Za=class n extends zt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),f(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let v=new U,_=new U,A=new U;for(let b=0;b<t.length;b+=3)p(t[b+0],v),p(t[b+1],_),p(t[b+2],A),l(v,_,A,M)}function l(M,v,_,A){let b=A+1,g=[];for(let w=0;w<=b;w++){g[w]=[];let N=M.clone().lerp(_,w/b),R=v.clone().lerp(_,w/b),B=b-w;for(let $=0;$<=B;$++)$===0&&w===b?g[w][$]=N:g[w][$]=N.clone().lerp(R,$/B)}for(let w=0;w<b;w++)for(let N=0;N<2*(b-w)-1;N++){let R=Math.floor(N/2);N%2===0?(u(g[w][R+1]),u(g[w+1][R]),u(g[w][R])):(u(g[w][R+1]),u(g[w+1][R+1]),u(g[w+1][R]))}}function c(M){let v=new U;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(M),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function f(){let M=new U;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let _=h(M)/2/Math.PI+.5,A=x(M)/Math.PI+.5;a.push(_,1-A)}m(),d()}function d(){for(let M=0;M<a.length;M+=6){let v=a[M+0],_=a[M+2],A=a[M+4],b=Math.max(v,_,A),g=Math.min(v,_,A);b>.9&&g<.1&&(v<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),A<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function p(M,v){let _=M*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function m(){let M=new U,v=new U,_=new U,A=new U,b=new me,g=new me,w=new me;for(let N=0,R=0;N<r.length;N+=9,R+=6){M.set(r[N+0],r[N+1],r[N+2]),v.set(r[N+3],r[N+4],r[N+5]),_.set(r[N+6],r[N+7],r[N+8]),b.set(a[R+0],a[R+1]),g.set(a[R+2],a[R+3]),w.set(a[R+4],a[R+5]),A.copy(M).add(v).add(_).divideScalar(3);let B=h(A);y(b,R+0,M,B),y(g,R+2,v,B),y(w,R+4,_,B)}}function y(M,v,_,A){A<0&&M.x===1&&(a[v]=M.x-1),_.x===0&&_.z===0&&(a[v]=A/2/Math.PI+.5)}function h(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){mt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let f=i[s],u=i[s+1]-f,p=(a-f)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new me:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new U,s=[],r=[],a=[],o=new U,l=new Xt;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(It(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(It(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Vr=class extends ii{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*f-p*d+this.aX,c=u*d+p*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xl=class extends Vr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Su(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,d){let u=(a-r)/c-(o-r)/(c+f)+(o-a)/f,p=(o-a)/f-(l-a)/(f+d)+(l-o)/d;u*=f,p*=f,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Nf=new U,Uf=new U,Bh=new Su,zh=new Su,Hh=new Su,Mi=class extends ii{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new U){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(Uf.subVectors(s[0],s[1]).add(s[0]),c=Uf);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Nf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Nf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(u),p),h=Math.pow(u.distanceToSquared(f),p);y<1e-4&&(y=1),m<1e-4&&(m=y),h<1e-4&&(h=y),Bh.initNonuniformCatmullRom(c.x,d.x,u.x,f.x,m,y,h),zh.initNonuniformCatmullRom(c.y,d.y,u.y,f.y,m,y,h),Hh.initNonuniformCatmullRom(c.z,d.z,u.z,f.z,m,y,h)}else this.curveType==="catmullrom"&&(Bh.initCatmullRom(c.x,d.x,u.x,f.x,this.tension),zh.initCatmullRom(c.y,d.y,u.y,f.y,this.tension),Hh.initCatmullRom(c.z,d.z,u.z,f.z,this.tension));return i.set(Bh.calc(l),zh.calc(l),Hh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ff(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Mm(n,e){let t=1-n;return t*t*e}function Sm(n,e){return 2*(1-n)*n*e}function bm(n,e){return n*n*e}function Ca(n,e,t,i){return Mm(n,e)+Sm(n,t)+bm(n,i)}function Em(n,e){let t=1-n;return t*t*t*e}function Tm(n,e){let t=1-n;return 3*t*t*n*e}function wm(n,e){return 3*(1-n)*n*n*e}function Am(n,e){return n*n*n*e}function Ia(n,e,t,i,s){return Em(n,e)+Tm(n,t)+wm(n,i)+Am(n,s)}var Ja=class extends ii{constructor(e=new me,t=new me,i=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new me){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ia(e,s.x,r.x,a.x,o.x),Ia(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ql=class extends ii{constructor(e=new U,t=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ia(e,s.x,r.x,a.x,o.x),Ia(e,s.y,r.y,a.y,o.y),Ia(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$a=class extends ii{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yl=class extends ii{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends ii{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ca(e,s.x,r.x,a.x),Ca(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qa=class extends ii{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ca(e,s.x,r.x,a.x),Ca(e,s.y,r.y,a.y),Ca(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Ff(o,l.x,c.x,f.x,d.x),Ff(o,l.y,c.y,f.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},Zl=Object.freeze({__proto__:null,ArcCurve:Xl,CatmullRomCurve3:Mi,CubicBezierCurve:Ja,CubicBezierCurve3:ql,EllipseCurve:Vr,LineCurve:$a,LineCurve3:Yl,QuadraticBezierCurve:Ka,QuadraticBezierCurve3:Qa,SplineCurve:ja}),Jl=class extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Zl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},$s=class extends Jl{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new $a(this.currentPoint.clone(),new me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Ka(this.currentPoint.clone(),new me(e,t),new me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Ja(this.currentPoint.clone(),new me(e,t),new me(i,s),new me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ja(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Vr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},si=class extends $s{constructor(e){super(e),this.uuid=fs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new $s().fromJSON(s))}return this}};function Rm(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Pd(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Dm(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let f=o,d=l;for(let u=t;u<s;u+=t){let p=n[u],m=n[u+1];p<o&&(o=p),m<l&&(l=m),p>f&&(f=p),m>d&&(d=m)}c=Math.max(f-o,d-l),c=c!==0?32767/c:0}return eo(r,a,t,o,l,c,0),a}function Pd(n,e,t,i,s){let r;if(s===Wm(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Of(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Of(a/i|0,n[a],n[a+1],r);return r&&Wr(r,r.next)&&(no(r),r=r.next),r}function Ks(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Wr(t,t.next)||dn(t.prev,t,t.next)===0)){if(no(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function eo(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Bm(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Im(n,i,s,r):Cm(n)){e.push(l.i,n.i,c.i),no(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Pm(Ks(n),e),eo(n,e,t,i,s,r,2)):a===2&&Lm(n,e,t,i,s,r):eo(Ks(n),e,t,i,s,r,1);break}}}function Cm(n){let e=n.prev,t=n,i=n.next;if(dn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,f=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),m=i.next;for(;m!==e;){if(m.x>=f&&m.x<=u&&m.y>=d&&m.y<=p&&wa(s,o,r,l,a,c,m.x,m.y)&&dn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Im(n,e,t,i){let s=n.prev,r=n,a=n.next;if(dn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,d=r.y,u=a.y,p=Math.min(o,l,c),m=Math.min(f,d,u),y=Math.max(o,l,c),h=Math.max(f,d,u),x=Yh(p,m,e,t,i),M=Yh(y,h,e,t,i),v=n.prevZ,_=n.nextZ;for(;v&&v.z>=x&&_&&_.z<=M;){if(v.x>=p&&v.x<=y&&v.y>=m&&v.y<=h&&v!==s&&v!==a&&wa(o,f,l,d,c,u,v.x,v.y)&&dn(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=p&&_.x<=y&&_.y>=m&&_.y<=h&&_!==s&&_!==a&&wa(o,f,l,d,c,u,_.x,_.y)&&dn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=x;){if(v.x>=p&&v.x<=y&&v.y>=m&&v.y<=h&&v!==s&&v!==a&&wa(o,f,l,d,c,u,v.x,v.y)&&dn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=p&&_.x<=y&&_.y>=m&&_.y<=h&&_!==s&&_!==a&&wa(o,f,l,d,c,u,_.x,_.y)&&dn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Pm(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Wr(i,s)&&Dd(i,t,t.next,s)&&to(i,s)&&to(s,i)&&(e.push(i.i,t.i,s.i),no(t),no(t.next),t=n=s),t=t.next}while(t!==n);return Ks(t)}function Lm(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&km(a,o)){let l=Nd(a,o);a=Ks(a,a.next),l=Ks(l,l.next),eo(a,e,t,i,s,r,0),eo(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Dm(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Pd(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Hm(c))}s.sort(Nm);for(let r=0;r<s.length;r++)t=Um(s[r],t);return t}function Nm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Um(n,e){let t=Fm(n,e);if(!t)return e;let i=Nd(t,n);return Ks(i,i.next),Ks(t,t.next)}function Fm(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Wr(n,t))return t;do{if(Wr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Ld(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);to(t,n)&&(d<f||d===f&&(t.x>a.x||t.x===a.x&&Om(a,t)))&&(a=t,f=d)}t=t.next}while(t!==o);return a}function Om(n,e){return dn(n.prev,n,e.prev)<0&&dn(e.next,n,n.next)<0}function Bm(n,e,t,i){let s=n;do s.z===0&&(s.z=Yh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,zm(s)}function zm(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Yh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Hm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ld(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function wa(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Ld(n,e,t,i,s,r,a,o)}function km(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Gm(n,e)&&(to(n,e)&&to(e,n)&&Vm(n,e)&&(dn(n.prev,n,e.prev)||dn(n,e.prev,e))||Wr(n,e)&&dn(n.prev,n,n.next)>0&&dn(e.prev,e,e.next)>0)}function dn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Wr(n,e){return n.x===e.x&&n.y===e.y}function Dd(n,e,t,i){let s=Ml(dn(n,e,t)),r=Ml(dn(n,e,i)),a=Ml(dn(t,i,n)),o=Ml(dn(t,i,e));return!!(s!==r&&a!==o||s===0&&yl(n,t,e)||r===0&&yl(n,i,e)||a===0&&yl(t,n,i)||o===0&&yl(t,e,i))}function yl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ml(n){return n>0?1:n<0?-1:0}function Gm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Dd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function to(n,e){return dn(n.prev,n,n.next)<0?dn(n,e,n.next)>=0&&dn(n,n.prev,e)>=0:dn(n,e,n.prev)<0||dn(n,n.next,e)<0}function Vm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Nd(n,e){let t=Zh(n.i,n.x,n.y),i=Zh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Of(n,e,t,i){let s=Zh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function no(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Zh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wm(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Jh=class{static triangulate(e,t,i=2){return Rm(e,t,i)}},qs=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Bf(e),zf(i,e);let a=e.length;t.forEach(Bf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,zf(i,t[l]);let o=Jh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Bf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function zf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ui=class n extends zt{constructor(e=new si([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,h=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Xm,v,_=!1,A,b,g,w;if(x){v=x.getSpacedPoints(f),_=!0,u=!1;let de=x.isCatmullRomCurve3?x.closed:!1;A=x.computeFrenetFrames(f,de),b=new U,g=new U,w=new U}u||(h=0,p=0,m=0,y=0);let N=o.extractPoints(c),R=N.shape,B=N.holes;!qs.isClockWise(R)&&(R=R.reverse());for(let de=0,Le=B.length;de<Le;de++){let Ae=B[de];qs.isClockWise(Ae)&&(B[de]=Ae.reverse())}function q(de){let Ae=10000000000000001e-36,We=de[0];for(let Oe=1;Oe<=de.length;Oe++){let Tt=Oe%de.length,ot=de[Tt],Lt=ot.x-We.x,Nt=ot.y-We.y,Bt=Lt*Lt+Nt*Nt,J=Math.max(Math.abs(ot.x),Math.abs(ot.y),Math.abs(We.x),Math.abs(We.y)),jt=Ae*J*J;if(Bt<=jt){de.splice(Tt,1),Oe--;continue}We=ot}}q(R),B.forEach(q);let P=B.length,k=R;for(let de=0;de<P;de++){let Le=B[de];R=R.concat(Le)}function Q(de,Le,Ae){return Le||vt("ExtrudeGeometry: vec does not exist"),de.clone().addScaledVector(Le,Ae)}let Z=R.length;function se(de,Le,Ae){let We,Oe,Tt,ot=de.x-Le.x,Lt=de.y-Le.y,Nt=Ae.x-de.x,Bt=Ae.y-de.y,J=ot*ot+Lt*Lt,jt=ot*Bt-Lt*Nt;if(Math.abs(jt)>Number.EPSILON){let Ct=Math.sqrt(J),ft=Math.sqrt(Nt*Nt+Bt*Bt),xe=Le.x-Lt/Ct,xt=Le.y+ot/Ct,et=Ae.x-Bt/ft,st=Ae.y+Nt/ft,C=((et-xe)*Bt-(st-xt)*Nt)/(ot*Bt-Lt*Nt);We=xe+ot*C-de.x,Oe=xt+Lt*C-de.y;let E=We*We+Oe*Oe;if(E<=2)return new me(We,Oe);Tt=Math.sqrt(E/2)}else{let Ct=!1;ot>Number.EPSILON?Nt>Number.EPSILON&&(Ct=!0):ot<-Number.EPSILON?Nt<-Number.EPSILON&&(Ct=!0):Math.sign(Lt)===Math.sign(Bt)&&(Ct=!0),Ct?(We=-Lt,Oe=ot,Tt=Math.sqrt(J)):(We=ot,Oe=Lt,Tt=Math.sqrt(J/2))}return new me(We/Tt,Oe/Tt)}let H=[];for(let de=0,Le=k.length,Ae=Le-1,We=de+1;de<Le;de++,Ae++,We++)Ae===Le&&(Ae=0),We===Le&&(We=0),H[de]=se(k[de],k[Ae],k[We]);let te=[],ne,ae=H.concat();for(let de=0,Le=P;de<Le;de++){let Ae=B[de];ne=[];for(let We=0,Oe=Ae.length,Tt=Oe-1,ot=We+1;We<Oe;We++,Tt++,ot++)Tt===Oe&&(Tt=0),ot===Oe&&(ot=0),ne[We]=se(Ae[We],Ae[Tt],Ae[ot]);te.push(ne),ae=ae.concat(ne)}let Ie;if(h===0)Ie=qs.triangulateShape(k,B);else{let de=[],Le=[];for(let Ae=0;Ae<h;Ae++){let We=Ae/h,Oe=p*Math.cos(We*Math.PI/2),Tt=m*Math.sin(We*Math.PI/2)+y;for(let ot=0,Lt=k.length;ot<Lt;ot++){let Nt=Q(k[ot],H[ot],Tt);Me(Nt.x,Nt.y,-Oe),We===0&&de.push(Nt)}for(let ot=0,Lt=P;ot<Lt;ot++){let Nt=B[ot];ne=te[ot];let Bt=[];for(let J=0,jt=Nt.length;J<jt;J++){let Ct=Q(Nt[J],ne[J],Tt);Me(Ct.x,Ct.y,-Oe),We===0&&Bt.push(Ct)}We===0&&Le.push(Bt)}}Ie=qs.triangulateShape(de,Le)}let K=Ie.length,ye=m+y;for(let de=0;de<Z;de++){let Le=u?Q(R[de],ae[de],ye):R[de];_?(g.copy(A.normals[0]).multiplyScalar(Le.x),b.copy(A.binormals[0]).multiplyScalar(Le.y),w.copy(v[0]).add(g).add(b),Me(w.x,w.y,w.z)):Me(Le.x,Le.y,0)}for(let de=1;de<=f;de++)for(let Le=0;Le<Z;Le++){let Ae=u?Q(R[Le],ae[Le],ye):R[Le];_?(g.copy(A.normals[de]).multiplyScalar(Ae.x),b.copy(A.binormals[de]).multiplyScalar(Ae.y),w.copy(v[de]).add(g).add(b),Me(w.x,w.y,w.z)):Me(Ae.x,Ae.y,d/f*de)}for(let de=h-1;de>=0;de--){let Le=de/h,Ae=p*Math.cos(Le*Math.PI/2),We=m*Math.sin(Le*Math.PI/2)+y;for(let Oe=0,Tt=k.length;Oe<Tt;Oe++){let ot=Q(k[Oe],H[Oe],We);Me(ot.x,ot.y,d+Ae)}for(let Oe=0,Tt=B.length;Oe<Tt;Oe++){let ot=B[Oe];ne=te[Oe];for(let Lt=0,Nt=ot.length;Lt<Nt;Lt++){let Bt=Q(ot[Lt],ne[Lt],We);_?Me(Bt.x,Bt.y+v[f-1].y,v[f-1].x+Ae):Me(Bt.x,Bt.y,d+Ae)}}}Pe(),Ye();function Pe(){let de=s.length/3;if(u){let Le=0,Ae=Z*Le;for(let We=0;We<K;We++){let Oe=Ie[We];Wt(Oe[2]+Ae,Oe[1]+Ae,Oe[0]+Ae)}Le=f+h*2,Ae=Z*Le;for(let We=0;We<K;We++){let Oe=Ie[We];Wt(Oe[0]+Ae,Oe[1]+Ae,Oe[2]+Ae)}}else{for(let Le=0;Le<K;Le++){let Ae=Ie[Le];Wt(Ae[2],Ae[1],Ae[0])}for(let Le=0;Le<K;Le++){let Ae=Ie[Le];Wt(Ae[0]+Z*f,Ae[1]+Z*f,Ae[2]+Z*f)}}i.addGroup(de,s.length/3-de,0)}function Ye(){let de=s.length/3,Le=0;_e(k,Le),Le+=k.length;for(let Ae=0,We=B.length;Ae<We;Ae++){let Oe=B[Ae];_e(Oe,Le),Le+=Oe.length}i.addGroup(de,s.length/3-de,1)}function _e(de,Le){let Ae=de.length;for(;--Ae>=0;){let We=Ae,Oe=Ae-1;Oe<0&&(Oe=de.length-1);for(let Tt=0,ot=f+h*2;Tt<ot;Tt++){let Lt=Z*Tt,Nt=Z*(Tt+1),Bt=Le+We+Lt,J=Le+Oe+Lt,jt=Le+Oe+Nt,Ct=Le+We+Nt;ve(Bt,J,jt,Ct)}}}function Me(de,Le,Ae){l.push(de),l.push(Le),l.push(Ae)}function Wt(de,Le,Ae){$e(de),$e(Le),$e(Ae);let We=s.length/3,Oe=M.generateTopUV(i,s,We-3,We-2,We-1);yt(Oe[0]),yt(Oe[1]),yt(Oe[2])}function ve(de,Le,Ae,We){$e(de),$e(Le),$e(We),$e(Le),$e(Ae),$e(We);let Oe=s.length/3,Tt=M.generateSideWallUV(i,s,Oe-6,Oe-3,Oe-2,Oe-1);yt(Tt[0]),yt(Tt[1]),yt(Tt[3]),yt(Tt[1]),yt(Tt[2]),yt(Tt[3])}function $e(de){s.push(l[de*3+0]),s.push(l[de*3+1]),s.push(l[de*3+2])}function yt(de){r.push(de.x),r.push(de.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return qm(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Zl[s.type]().fromJSON(s)),new n(i,e.options)}},Xm={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],f=e[s*3+1];return[new me(r,a),new me(o,l),new me(c,f)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],f=e[i*3+1],d=e[i*3+2],u=e[s*3],p=e[s*3+1],m=e[s*3+2],y=e[r*3],h=e[r*3+1],x=e[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-d),new me(u,1-m),new me(y,1-x)]:[new me(o,1-l),new me(f,1-d),new me(p,1-m),new me(h,1-x)]}};function qm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var io=class n extends Za{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Qs=class n extends zt{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=It(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],f=1/t,d=new U,u=new me,p=new U,m=new U,y=new U,h=0,x=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:h=e[M+1].x-e[M].x,x=e[M+1].y-e[M].y,p.x=x*1,p.y=-h,p.z=x*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:h=e[M+1].x-e[M].x,x=e[M+1].y-e[M].y,p.x=x*1,p.y=-h,p.z=x*0,m.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(m)}for(let M=0;M<=t;M++){let v=i+M*f*s,_=Math.sin(v),A=Math.cos(v);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*_,d.y=e[b].y,d.z=e[b].x*A,a.push(d.x,d.y,d.z),u.x=M/t,u.y=b/(e.length-1),o.push(u.x,u.y);let g=l[3*b+0]*_,w=l[3*b+1],N=l[3*b+0]*A;c.push(g,w,N)}}for(let M=0;M<t;M++)for(let v=0;v<e.length-1;v++){let _=v+M*e.length,A=_,b=_+e.length,g=_+e.length+1,w=_+1;r.push(A,b,w),r.push(g,w,b)}this.setIndex(r),this.setAttribute("position",new gt(a,3)),this.setAttribute("uv",new gt(o,2)),this.setAttribute("normal",new gt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},js=class n extends Za{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Jt=class n extends zt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,d=e/o,u=t/l,p=[],m=[],y=[],h=[];for(let x=0;x<f;x++){let M=x*u-a;for(let v=0;v<c;v++){let _=v*d-r;m.push(_,-M,0),y.push(0,0,1),h.push(v/o),h.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<o;M++){let v=M+c*x,_=M+c*(x+1),A=M+1+c*(x+1),b=M+1+c*x;p.push(v,_,b),p.push(_,A,b)}this.setIndex(p),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(y,3)),this.setAttribute("uv",new gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Si=class n extends zt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],f=[],d=e,u=(t-e)/s,p=new U,m=new me;for(let y=0;y<=s;y++){for(let h=0;h<=i;h++){let x=r+h/i*a;p.x=d*Math.cos(x),p.y=d*Math.sin(x),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,f.push(m.x,m.y)}d+=u}for(let y=0;y<s;y++){let h=y*(i+1);for(let x=0;x<i;x++){let M=x+h,v=M,_=M+i+1,A=M+i+2,b=M+1;o.push(v,_,b),o.push(_,A,b)}}this.setIndex(o),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var In=class n extends zt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,f=[],d=new U,u=new U,p=[],m=[],y=[],h=[];for(let x=0;x<=i;x++){let M=[],v=x/i,_=a+v*o,A=e*Math.cos(_),b=Math.sqrt(e*e-A*A),g=0;x===0&&a===0?g=.5/t:x===i&&l===Math.PI&&(g=-.5/t);for(let w=0;w<=t;w++){let N=w/t,R=s+N*r;d.x=-b*Math.cos(R),d.y=A,d.z=b*Math.sin(R),m.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),h.push(N+g,1-v),M.push(c++)}f.push(M)}for(let x=0;x<i;x++)for(let M=0;M<t;M++){let v=f[x][M+1],_=f[x][M],A=f[x+1][M],b=f[x+1][M+1];(x!==0||a>0)&&p.push(v,_,b),(x!==i-1||l<Math.PI)&&p.push(_,A,b)}this.setIndex(p),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(y,3)),this.setAttribute("uv",new gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Fn=class n extends zt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],d=[],u=new U,p=new U,m=new U;for(let y=0;y<=i;y++){let h=a+y/i*o;for(let x=0;x<=s;x++){let M=x/s*r;p.x=(e+t*Math.cos(h))*Math.cos(M),p.y=(e+t*Math.cos(h))*Math.sin(M),p.z=t*Math.sin(h),c.push(p.x,p.y,p.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),m.subVectors(p,u).normalize(),f.push(m.x,m.y,m.z),d.push(x/s),d.push(y/i)}}for(let y=1;y<=i;y++)for(let h=1;h<=s;h++){let x=(s+1)*y+h-1,M=(s+1)*(y-1)+h-1,v=(s+1)*(y-1)+h,_=(s+1)*y+h;l.push(x,M,_),l.push(M,v,_)}this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Fi=class n extends zt{constructor(e=new Qa(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new me,f=new U,d=[],u=[],p=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(p,2));function y(){for(let v=0;v<t;v++)h(v);h(r===!1?t:0),M(),x()}function h(v){f=e.getPointAt(v/t,f);let _=a.normals[v],A=a.binormals[v];for(let b=0;b<=s;b++){let g=b/s*Math.PI*2,w=Math.sin(g),N=-Math.cos(g);l.x=N*_.x+w*A.x,l.y=N*_.y+w*A.y,l.z=N*_.z+w*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=f.x+i*l.x,o.y=f.y+i*l.y,o.z=f.z+i*l.z,d.push(o.x,o.y,o.z)}}function x(){for(let v=1;v<=t;v++)for(let _=1;_<=s;_++){let A=(s+1)*(v-1)+(_-1),b=(s+1)*v+(_-1),g=(s+1)*v+_,w=(s+1)*(v-1)+_;m.push(A,b,w),m.push(b,g,w)}}function M(){for(let v=0;v<=t;v++)for(let _=0;_<=s;_++)c.x=v/t,c.y=_/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Zl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ar(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Hf(s))s.isRenderTargetTexture?(mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Hf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Gn(n){let e={};for(let t=0;t<n.length;t++){let i=ar(n[t]);for(let s in i)e[s]=i[s]}return e}function Hf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ym(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function bu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}var ds={clone:ar,merge:Gn},Zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zm,this.fragmentShader=Jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=Ym(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[i].value=new me().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new en().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Et().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Xt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Xr=class extends nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gn=class extends yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var $l=class extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kl=class extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ar(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Sl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var bs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ql=class extends bs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vh,endingEnd:Vh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wh:r=e,o=2*t-i;break;case Xh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Wh:a=e,l=2*i-t;break;case Xh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(i-t)/(s-t),y=m*m,h=y*m,x=-u*h+2*u*y-u*m,M=(1+u)*h+(-1.5-2*u)*y+(-.5+u)*m+1,v=(-1-p)*h+(1.5+p)*y+.5*m,_=p*h-p*y;for(let A=0;A!==o;++A)r[A]=x*a[f+A]+M*a[c+A]+v*a[l+A]+_*a[d+A];return r}},jl=class extends bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-t)/(s-t),d=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*f;return r}},ec=class extends bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},tc=class extends bs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let m=(i-t)/(s-t),y=1-m;for(let h=0;h!==o;++h)r[h]=a[c+h]*y+a[l+h]*m;return r}let u=o*2,p=e-1;for(let m=0;m!==o;++m){let y=a[c+m],h=a[l+m],x=p*u+m*2,M=d[x],v=d[x+1],_=e*u+m*2,A=f[_],b=f[_+1],g=Km(i,t,M,A,s);r[m]=Ud(g,y,v,b,h)}return r}};function Ud(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function $m(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Km(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Ud(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=$m(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ri=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ar(t,this.TimeBufferType),this.values=Ar(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ar(e.times,Array),values:Ar(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Sl(e.settings)&&(i.settings={inTangents:Ar(e.settings.inTangents,Array),outTangents:Ar(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pa:t=this.InterpolantFactoryMethodDiscrete;break;case Fl:t=this.InterpolantFactoryMethodLinear;break;case wl:t=this.InterpolantFactoryMethodSmooth;break;case Gh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return mt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return Fl;case this.InterpolantFactoryMethodSmooth:return wl;case this.InterpolantFactoryMethodBezier:return Gh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Sl(this.settings)&&(kf(this.settings.inTangents,e),kf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Sl(this.settings)&&(Gf(this.settings.inTangents,e),Gf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(vt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(vt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){vt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){vt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&zp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){vt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===wl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,p=d+i;for(let m=0;m!==i;++m){let y=t[d+m];if(y!==t[u+m]||y!==t[p+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Sl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Gf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=Fl;var Es=class extends ri{constructor(e,t,i){super(e,t,i)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Pa;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends ri{constructor(e,t,i,s){super(e,t,i,s)}};nc.prototype.ValueTypeName="color";var ic=class extends ri{constructor(e,t,i,s){super(e,t,i,s)}};ic.prototype.ValueTypeName="number";var sc=class extends bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let f=c+o;c!==f;c+=4)kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},so=class extends ri{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends ri{constructor(e,t,i){super(e,t,i)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Pa;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends ri{constructor(e,t,i,s){super(e,t,i,s)}};rc.prototype.ValueTypeName="vector";var ac=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],m=c[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fd=new ac,oc=class{constructor(e){this.manager=e!==void 0?e:Fd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};oc.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=class extends Un{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ws=class extends qr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},kh=new Xt,Vf=new U,Wf=new U,ro=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Vf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vf),Wf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){kh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(kh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Lr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(kh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bl=new U,El=new kn,Ai=new U,ao=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bl,El,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bl,El,Ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(bl,El,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bl,El,Ai.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ys=new U,Xf=new me,qf=new me,En=class extends ao{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(Aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ys.x,ys.y).multiplyScalar(-e/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ys.x,ys.y).multiplyScalar(-e/ys.z)}getViewSize(e,t){return this.getViewBounds(e,Xf,qf),t.subVectors(qf,Xf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Aa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var $h=class extends ro{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0}},$n=class extends qr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new $h}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},er=class extends ao{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kh=class extends ro{constructor(){super(new er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ls=class extends qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new Kh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Rr=-90,Cr=1,Yr=class extends Un{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(Rr,Cr,e,t);s.layers=this.layers,this.add(s);let r=new En(Rr,Cr,e,t);r.layers=this.layers,this.add(r);let a=new En(Rr,Cr,e,t);a.layers=this.layers,this.add(a);let o=new En(Rr,Cr,e,t);o.layers=this.layers,this.add(o);let l=new En(Rr,Cr,e,t);l.layers=this.layers,this.add(l);let c=new En(Rr,Cr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Lr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let h=!1;e.isWebGLRenderer===!0?h=e.state.buffers.depth.getReversed():h=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,u,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},lc=class extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},oo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Qm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Qm(){this._document.hidden===!1&&this.reset()}var Eu="\\[\\]\\.:\\/",jm=new RegExp("["+Eu+"]","g"),Tu="[^"+Eu+"]",e0="[^"+Eu.replace("\\.","")+"]",t0=/((?:WC+[\/:])*)/.source.replace("WC",Tu),n0=/(WCOD+)?/.source.replace("WCOD",e0),i0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tu),s0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tu),r0=new RegExp("^"+t0+n0+i0+s0+"$"),a0=["material","materials","bones","map"],Tl=["__proto__","constructor","prototype"],Qh=class{constructor(e,t,i){let s=i||an.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},an=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jm,"")}static parseTrackName(e){let t=r0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);a0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){mt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Tl.includes(i)||Tl.includes(t.objectIndex)||Tl.includes(s)||Tl.includes(r)){vt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;vt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){vt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};an.Composite=Qh;an.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};an.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};an.prototype.GetterByBindingType=[an.prototype._getValue_direct,an.prototype._getValue_array,an.prototype._getValue_arrayElement,an.prototype._getValue_toArray];an.prototype.SetterByBindingTypeAndVersioning=[[an.prototype._setValue_direct,an.prototype._setValue_direct_setNeedsUpdate,an.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[an.prototype._setValue_array,an.prototype._setValue_array_setNeedsUpdate,an.prototype._setValue_array_setMatrixWorldNeedsUpdate],[an.prototype._setValue_arrayElement,an.prototype._setValue_arrayElement_setNeedsUpdate,an.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[an.prototype._setValue_fromArray,an.prototype._setValue_fromArray_setNeedsUpdate,an.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ay=new Float32Array(1);var jh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function wu(n,e,t,i){let s=o0(i);switch(t){case fu:return n*e;case dc:return n*e/s.components*s.byteLength;case pc:return n*e/s.components*s.byteLength;case Cs:return n*e*2/s.components*s.byteLength;case mc:return n*e*2/s.components*s.byteLength;case du:return n*e*3/s.components*s.byteLength;case Ei:return n*e*4/s.components*s.byteLength;case gc:return n*e*4/s.components*s.byteLength;case xo:case _o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vo:case yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _c:case yc:return Math.max(n,16)*Math.max(e,8)/4;case xc:case vc:return Math.max(n,8)*Math.max(e,8)/2;case Mc:case Sc:case Ec:case Tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case bc:case Mo:case wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Hc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case kc:case Gc:case Vc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Wc:case Xc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case So:case qc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function o0(n){switch(n){case Kn:case lu:return{byteLength:1,components:1};case $r:case cu:case yn:return{byteLength:2,components:1};case uc:case fc:return{byteLength:2,components:4};case bi:case hc:case qn:return{byteLength:4,components:1};case hu:case uu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function sp(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function f0(n){let e=new WeakMap;function t(l,c){let f=l.array,d=l.usage,u=f.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,f,d),l.onUploadCallback();let m;if(f instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)m=n.HALF_FLOAT;else if(f instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=n.SHORT;else if(f instanceof Uint32Array)m=n.UNSIGNED_INT;else if(f instanceof Int32Array)m=n.INT;else if(f instanceof Int8Array)m=n.BYTE;else if(f instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,f){let d=c.array,u=c.updateRanges;if(n.bindBuffer(f,l),u.length===0)n.bufferSubData(f,0,d);else{u.sort(s);let p=0;for(let m=1;m<u.length;m++){let y=u[p],h=u[m];h.start<=y.start+y.count+1?y.count=Math.max(y.count,h.start+h.count-y.start):(++p,u[p]=h)}u.length=p+1;for(let m=0,y=u.length;m<y;m++){let h=u[m];n.bufferSubData(f,h.start*d.BYTES_PER_ELEMENT,d,h.start,h.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var d0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p0=`#ifdef USE_ALPHAHASH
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
#endif`,m0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v0=`#ifdef USE_AOMAP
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
#endif`,y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M0=`#ifdef USE_BATCHING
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
#endif`,S0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,w0=`#ifdef USE_IRIDESCENCE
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
#endif`,A0=`#ifdef USE_BUMPMAP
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,F0=`#define PI 3.141592653589793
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
} // validated`,O0=`vec3 transformedNormal = objectNormal;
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
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G0="gl_FragColor = linearToOutputTexel( gl_FragColor );",V0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j0=`#ifdef USE_GRADIENTMAP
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
}`,eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ig=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sg=`#ifdef USE_ANISOTROPY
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
#endif`,rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,og=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cg=`PhysicalMaterial material;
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
#endif`,hg=`uniform sampler2D dfgLUT;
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
}`,ug=`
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sg=`#if defined( USE_POINTS_UV )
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
#endif`,bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`#ifdef USE_MORPHTARGETS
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
#endif`,Cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ug=`#ifdef USE_NORMALMAP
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
#endif`,Fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$g=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kg=`float getShadowMask() {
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
}`,Qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jg=`#ifdef USE_SKINNING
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
#endif`,ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,nx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ix=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ax=`#ifdef USE_TRANSMISSION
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
#endif`,ox=`#ifdef USE_TRANSMISSION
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dx=`uniform sampler2D t2D;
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
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mx=`uniform float backgroundBlurriness;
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_x=`#include <common>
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
}`,vx=`#if DEPTH_PACKING == 3200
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
}`,yx=`#define DISTANCE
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
}`,Mx=`#define DISTANCE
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`uniform float scale;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,wx=`#include <common>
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Rx=`#define LAMBERT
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
}`,Cx=`#define LAMBERT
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
}`,Ix=`#define MATCAP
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
}`,Px=`#define MATCAP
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
}`,Lx=`#define NORMAL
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
}`,Dx=`#define NORMAL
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
}`,Nx=`#define PHONG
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
}`,Ux=`#define PHONG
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
}`,Fx=`#define STANDARD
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
}`,Ox=`#define STANDARD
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
}`,Bx=`#define TOON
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
}`,zx=`#define TOON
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
}`,Hx=`uniform float size;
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
}`,kx=`uniform vec3 diffuse;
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
}`,Gx=`#include <common>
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
}`,Vx=`uniform vec3 color;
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
}`,Wx=`uniform float rotation;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,Pt={alphahash_fragment:d0,alphahash_pars_fragment:p0,alphamap_fragment:m0,alphamap_pars_fragment:g0,alphatest_fragment:x0,alphatest_pars_fragment:_0,aomap_fragment:v0,aomap_pars_fragment:y0,batching_pars_vertex:M0,batching_vertex:S0,begin_vertex:b0,beginnormal_vertex:E0,bsdfs:T0,iridescence_fragment:w0,bumpmap_pars_fragment:A0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:C0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:P0,color_fragment:L0,color_pars_fragment:D0,color_pars_vertex:N0,color_vertex:U0,common:F0,defaultnormal_vertex:O0,displacementmap_pars_vertex:B0,displacementmap_vertex:z0,emissivemap_fragment:H0,emissivemap_pars_fragment:k0,colorspace_fragment:G0,colorspace_pars_fragment:V0,envmap_fragment:W0,envmap_common_pars_fragment:X0,envmap_pars_fragment:q0,envmap_pars_vertex:Y0,envmap_physical_pars_fragment:sg,envmap_vertex:Z0,fog_vertex:J0,fog_pars_vertex:$0,fog_fragment:K0,fog_pars_fragment:Q0,gradientmap_pars_fragment:j0,lightmap_pars_fragment:eg,lights_lambert_fragment:tg,lights_lambert_pars_fragment:ng,lights_pars_begin:ig,lights_toon_fragment:rg,lights_toon_pars_fragment:ag,lights_phong_fragment:og,lights_phong_pars_fragment:lg,lights_physical_fragment:cg,lights_physical_pars_fragment:hg,lights_fragment_begin:ug,lights_fragment_maps:fg,lights_fragment_end:dg,lightprobes_pars_fragment:pg,logdepthbuf_fragment:mg,logdepthbuf_pars_fragment:gg,logdepthbuf_pars_vertex:xg,logdepthbuf_vertex:_g,map_fragment:vg,map_pars_fragment:yg,map_particle_fragment:Mg,map_particle_pars_fragment:Sg,metalnessmap_fragment:bg,metalnessmap_pars_fragment:Eg,morphinstance_vertex:Tg,morphcolor_vertex:wg,morphnormal_vertex:Ag,morphtarget_pars_vertex:Rg,morphtarget_vertex:Cg,normal_fragment_begin:Ig,normal_fragment_maps:Pg,normal_pars_fragment:Lg,normal_pars_vertex:Dg,normal_vertex:Ng,normalmap_pars_fragment:Ug,clearcoat_normal_fragment_begin:Fg,clearcoat_normal_fragment_maps:Og,clearcoat_pars_fragment:Bg,iridescence_pars_fragment:zg,opaque_fragment:Hg,packing:kg,premultiplied_alpha_fragment:Gg,project_vertex:Vg,dithering_fragment:Wg,dithering_pars_fragment:Xg,roughnessmap_fragment:qg,roughnessmap_pars_fragment:Yg,shadowmap_pars_fragment:Zg,shadowmap_pars_vertex:Jg,shadowmap_vertex:$g,shadowmask_pars_fragment:Kg,skinbase_vertex:Qg,skinning_pars_vertex:jg,skinning_vertex:ex,skinnormal_vertex:tx,specularmap_fragment:nx,specularmap_pars_fragment:ix,tonemapping_fragment:sx,tonemapping_pars_fragment:rx,transmission_fragment:ax,transmission_pars_fragment:ox,uv_pars_fragment:lx,uv_pars_vertex:cx,uv_vertex:hx,worldpos_vertex:ux,background_vert:fx,background_frag:dx,backgroundCube_vert:px,backgroundCube_frag:mx,cube_vert:gx,cube_frag:xx,depth_vert:_x,depth_frag:vx,distance_vert:yx,distance_frag:Mx,equirect_vert:Sx,equirect_frag:bx,linedashed_vert:Ex,linedashed_frag:Tx,meshbasic_vert:wx,meshbasic_frag:Ax,meshlambert_vert:Rx,meshlambert_frag:Cx,meshmatcap_vert:Ix,meshmatcap_frag:Px,meshnormal_vert:Lx,meshnormal_frag:Dx,meshphong_vert:Nx,meshphong_frag:Ux,meshphysical_vert:Fx,meshphysical_frag:Ox,meshtoon_vert:Bx,meshtoon_frag:zx,points_vert:Hx,points_frag:kx,shadow_vert:Gx,shadow_frag:Vx,sprite_vert:Wx,sprite_frag:Xx},wo=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Xa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:cs});r.uniforms.tEquirect.value=t;let a=new nt(s,r),o=t.minFilter;return t.minFilter===sr&&(t.minFilter=Xn),new Yr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Qc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Yr(1,10,null),this._boxMesh=new nt(new Cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===hs||e.mapping===Rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Od(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Od(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jc(n,e,t){return new wo(n,{minFilter:sr,generateMipmaps:e,type:yn,colorSpace:La,depthBuffer:t})}function jr(n,e,t){return new nn({name:n,uniforms:e,vertexShader:Pt.cube_vert,fragmentShader:t,side:Pn,blending:cs,depthTest:!1,depthWrite:!1})}function Od(n){return jr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bd(n){return jr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var qx=256,zd=256,Yx=512,Cu=class{constructor(e){this._cubeMapGenerator=new Qc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(bo(6/r),16),qx),o=Math.min(2*a,zd),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=jc(a,!1,!1),i.texture.minFilter=Xn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Zx());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===hs||e.mapping===Rs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(bo(s),zd),Yx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Zx(){return jr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var qe={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},envMapRotation:{value:new Et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},Hi={basic:{uniforms:Gn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:Gn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:Gn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:Gn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:Gn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:Gn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:Gn([qe.points,qe.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:Gn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:Gn([qe.common,qe.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:Gn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:Gn([qe.sprite,qe.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Et}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distance:{uniforms:Gn([qe.common,qe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distance_vert,fragmentShader:Pt.distance_frag},shadow:{uniforms:Gn([qe.lights,qe.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};Hi.physical={uniforms:Gn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};var $c={r:0,b:0,g:0},Jx=new Xt,rp=new Et;rp.set(-1,0,0,0,1,0,0,0,1);function $x(n,e,t,i,s,r){let a=new Ve(0),o=s===!0?0:1,l,c,f=null,d=0,u=null,p=new WeakMap,m=null;function y(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let g=b.mapping;(g===hs||g===Rs||g===mo||g===go)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=h(A):b=e.get(b)}return b}function h(A){let b=A.background,g=p.get(A);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(A,g));let w=A.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==w){let N=b.image;if(!(N&&(b.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;m===null&&(m=new Cu(n)),g.renderTarget=m.fromTexture(b,w,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=w}return g.renderTarget.texture}function x(A){let b=!1,g=y(A);g===null?v(a,o):g&&g.isColor&&(v(g,1),b=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(A,b){let g=y(b);g&&g.isCubeTexture?(c===void 0&&(c=new nt(new Cn(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:ar(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,N,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rp),c.material.toneMapped=Dt.getTransfer(g.colorSpace)!==Yt,(f!==g||d!==g.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=g,d=g.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new nt(new Jt(2,2),new nn({name:"BackgroundMaterial",uniforms:ar(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Dt.getTransfer(g.colorSpace)!==Yt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||d!==g.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=g,d=g.version,u=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function v(A,b){A.getRGB($c,bu(n)),t.buffers.color.setClear($c.r,$c.g,$c.b,b,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,v(a,o)},render:x,addToRenderList:M,dispose:_}}function Kx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(B,$,q,P,k){let Q=!1,Z=d(B,P,q,$);r!==Z&&(r=Z,c(r.object)),Q=p(B,P,q,k),Q&&m(B,P,q,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,_(B,$,q,P),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function f(B){return n.deleteVertexArray(B)}function d(B,$,q,P){let k=P.wireframe===!0,Q=i[$.id];Q===void 0&&(Q={},i[$.id]=Q);let Z=B.isInstancedMesh===!0?B.id:0,se=Q[Z];se===void 0&&(se={},Q[Z]=se);let H=se[q.id];H===void 0&&(H={},se[q.id]=H);let te=H[k];return te===void 0&&(te=u(l()),H[k]=te),te}function u(B){let $=[],q=[],P=[];for(let k=0;k<t;k++)$[k]=0,q[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:q,attributeDivisors:P,object:B,attributes:{},index:null}}function p(B,$,q,P){let k=r.attributes,Q=$.attributes,Z=0,se=q.getAttributes();for(let H in se)if(se[H].location>=0){let ne=k[H],ae=Q[H];if(ae===void 0&&(H==="instanceMatrix"&&B.instanceMatrix&&(ae=B.instanceMatrix),H==="instanceColor"&&B.instanceColor&&(ae=B.instanceColor)),ne===void 0||ne.attribute!==ae||ae&&ne.data!==ae.data)return!0;Z++}return r.attributesNum!==Z||r.index!==P}function m(B,$,q,P){let k={},Q=$.attributes,Z=0,se=q.getAttributes();for(let H in se)if(se[H].location>=0){let ne=Q[H];ne===void 0&&(H==="instanceMatrix"&&B.instanceMatrix&&(ne=B.instanceMatrix),H==="instanceColor"&&B.instanceColor&&(ne=B.instanceColor));let ae={};ae.attribute=ne,ne&&ne.data&&(ae.data=ne.data),k[H]=ae,Z++}r.attributes=k,r.attributesNum=Z,r.index=P}function y(){let B=r.newAttributes;for(let $=0,q=B.length;$<q;$++)B[$]=0}function h(B){x(B,0)}function x(B,$){let q=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;q[B]=1,P[B]===0&&(n.enableVertexAttribArray(B),P[B]=1),k[B]!==$&&(n.vertexAttribDivisor(B,$),k[B]=$)}function M(){let B=r.newAttributes,$=r.enabledAttributes;for(let q=0,P=$.length;q<P;q++)$[q]!==B[q]&&(n.disableVertexAttribArray(q),$[q]=0)}function v(B,$,q,P,k,Q,Z){Z===!0?n.vertexAttribIPointer(B,$,q,k,Q):n.vertexAttribPointer(B,$,q,P,k,Q)}function _(B,$,q,P){y();let k=P.attributes,Q=q.getAttributes(),Z=$.defaultAttributeValues;for(let se in Q){let H=Q[se];if(H.location>=0){let te=k[se];if(te===void 0&&(se==="instanceMatrix"&&B.instanceMatrix&&(te=B.instanceMatrix),se==="instanceColor"&&B.instanceColor&&(te=B.instanceColor)),te!==void 0){let ne=te.normalized,ae=te.itemSize,Ie=e.get(te);if(Ie===void 0)continue;let K=Ie.buffer,ye=Ie.type,Pe=Ie.bytesPerElement,Ye=ye===n.INT||ye===n.UNSIGNED_INT||te.gpuType===hc;if(te.isInterleavedBufferAttribute){let _e=te.data,Me=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Wt=te.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let ve=0;ve<H.locationSize;ve++)x(H.location+ve,_e.meshPerAttribute);B.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let ve=0;ve<H.locationSize;ve++)h(H.location+ve);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ve=0;ve<H.locationSize;ve++)v(H.location+ve,ae/H.locationSize,ye,ne,Me*Pe,(Wt+ae/H.locationSize*ve)*Pe,Ye)}else{if(te.isInstancedBufferAttribute){for(let _e=0;_e<H.locationSize;_e++)x(H.location+_e,te.meshPerAttribute);B.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let _e=0;_e<H.locationSize;_e++)h(H.location+_e);n.bindBuffer(n.ARRAY_BUFFER,K);for(let _e=0;_e<H.locationSize;_e++)v(H.location+_e,ae/H.locationSize,ye,ne,ae*Pe,ae/H.locationSize*_e*Pe,Ye)}}else if(Z!==void 0){let ne=Z[se];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(H.location,ne);break;case 3:n.vertexAttrib3fv(H.location,ne);break;case 4:n.vertexAttrib4fv(H.location,ne);break;default:n.vertexAttrib1fv(H.location,ne)}}}}M()}function A(){N();for(let B in i){let $=i[B];for(let q in $){let P=$[q];for(let k in P){let Q=P[k];for(let Z in Q)f(Q[Z].object),delete Q[Z];delete P[k]}}delete i[B]}}function b(B){if(i[B.id]===void 0)return;let $=i[B.id];for(let q in $){let P=$[q];for(let k in P){let Q=P[k];for(let Z in Q)f(Q[Z].object),delete Q[Z];delete P[k]}}delete i[B.id]}function g(B){for(let $ in i){let q=i[$];for(let P in q){let k=q[P];if(k[B.id]===void 0)continue;let Q=k[B.id];for(let Z in Q)f(Q[Z].object),delete Q[Z];delete k[B.id]}}}function w(B){for(let $ in i){let q=i[$],P=B.isInstancedMesh===!0?B.id:0,k=q[P];if(k!==void 0){for(let Q in k){let Z=k[Q];for(let se in Z)f(Z[se].object),delete Z[se];delete k[Q]}delete q[P],Object.keys(q).length===0&&delete i[$]}}}function N(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:h,disableUnusedAttributes:M}}function Qx(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),t.update(c,i,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let p=0;p<f;p++)u+=c[p];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function jx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Ei&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let w=g===yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Kn&&g!==qn&&!w&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(mt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&mt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),h=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:h,maxAttributes:x,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,maxSamples:A,samples:b}}function e_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new vi,o=new Et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,p){let m=d.clippingPlanes,y=d.clipIntersection,h=d.clipShadows,x=n.get(d);if(!s||m===null||m.length===0||r&&!h)r?f(null):c();else{let M=r?0:i,v=M*4,_=x.clippingState||null;l.value=_,_=f(m,u,v,p);for(let A=0;A!==v;++A)_[A]=t[A];x.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,u,p,m){let y=d!==null?d.length:0,h=null;if(y!==0){if(h=l.value,m!==!0||h===null){let x=p+y*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(h===null||h.length<x)&&(h=new Float32Array(x));for(let v=0,_=p;v!==y;++v,_+=4)a.copy(d[v]).applyMatrix4(M,o),a.normal.toArray(h,_),h[_+3]=a.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,h}}var Hd=256,t_=3,n_=20,ap=256,op=16,i_=3,s_=new U,r_=new Ve,Qr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=s_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(r_));let h=new Yr(i,s,f);return h.position.copy(o),h.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=m,e.background=y,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hd,bo(e))}_fromTexture(e,t){e.mapping===hs||e.mapping===Rs?this._setSize(e.image.length===0?Hd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=jc(e,!1,!1),i=Math.log2(e)-t_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=jc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=a_(),this._integrationMaterial=o_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/op);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-i_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ap*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=l_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function a_(){return jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ap}u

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
	`)}function o_(){return jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:op}},`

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
	`)}function l_(){return jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${n_}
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
	`)}function c_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===mo||p===go)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let y=new wo(m.height);return y.fromEquirectangularTexture(n,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===mo||p===go,y=p===hs||p===Rs;if(m||y){let h=t.get(u),x=h!==void 0?h.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return i===null&&(i=new Qr(n)),h=m?i.fromEquirectangular(u,h):i.fromCubemap(u,h),h.texture.pmremVersion=u.pmremVersion,t.set(u,h),h.texture;if(h!==void 0)return h.texture;{let M=u.image;return m&&M&&M.height>0||y&&M&&l(M)?(i===null&&(i=new Qr(n)),h=m?i.fromEquirectangular(u):i.fromCubemap(u),h.texture.pmremVersion=u.pmremVersion,t.set(u,h),u.addEventListener("dispose",f),h.texture):null}}}return u}function o(u,p){return p===mo?u.mapping=hs:p===go&&(u.mapping=Rs),u}function l(u){let p=0,m=6;for(let y=0;y<m;y++)u[y]!==void 0&&p++;return p===m}function c(u){let p=u.target;p.removeEventListener("dispose",c);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function h_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ci("WebGLRenderer: "+i+" extension not supported."),s}}}function u_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let h in m.attributes)e.remove(m.attributes[h]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function f(m){let y=m.attributes;for(let h in y)e.update(y[h],n.ARRAY_BUFFER)}function d(m){let y=m.index,h=m.attributes.position,x=0;if(h===void 0)return;let M=y!==null?y.count:h.count-1,v=h.count>=65535?Zs:Ys,_=new v(Math.ceil(M/3)*6,1),A=_.array;if(y!==null){let g=y.array;x=y.version;for(let w=0,N=0;w<M;w+=3){let R=g[w+0],B=g[w+1],$=g[w+2];A[N++]=R,A[N++]=B,A[N++]=B,A[N++]=$,A[N++]=$,A[N++]=R}}else{x=h.version;for(let g=0,w=0;g<M;g+=3){let N=g+0,R=g+1,B=g+2;A[w++]=N,A[w++]=R,A[w++]=R,A[w++]=B,A[w++]=B,A[w++]=N}}_.version=x;let b=r.get(m);b&&e.remove(b),r.set(m,_)}function u(m){let y=r.get(m);if(y){let h=m.index;h!==null&&y.version<h.version&&d(m)}else d(m);return r.get(m)}function p(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:f,getWireframeAttribute:u,dispose:p}}function f_(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function c(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*a,p),t.update(u,i,p))}function f(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let y=0;for(let h=0;h<p;h++)y+=u[h];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function d_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:vt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function p_(n,e,t){let i=new WeakMap,s=new en;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==d){let N=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],v=0;p===!0&&(v=1),m===!0&&(v=2),y===!0&&(v=3);let _=o.attributes.position.count*v,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let b=new Float32Array(_*A*4*d),g=new Fa(b,_,A,d);g.type=qn,g.needsUpdate=!0;let w=v*4;for(let R=0;R<d;R++){let B=h[R],$=x[R],q=M[R],P=_*A*4*R;for(let k=0;k<B.count;k++){let Q=k*w;p===!0&&(s.fromBufferAttribute(B,k),b[P+Q+0]=s.x,b[P+Q+1]=s.y,b[P+Q+2]=s.z,b[P+Q+3]=0),m===!0&&(s.fromBufferAttribute($,k),b[P+Q+4]=s.x,b[P+Q+5]=s.y,b[P+Q+6]=s.z,b[P+Q+7]=0),y===!0&&(s.fromBufferAttribute(q,k),b[P+Q+8]=s.x,b[P+Q+9]=s.y,b[P+Q+10]=s.z,b[P+Q+11]=q.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new me(_,A)},i.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function m_(n,e,t,i,s){let r=new WeakMap;function a(c){let f=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==f&&(e.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return u}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var g_={[lo]:"LINEAR_TONE_MAPPING",[co]:"REINHARD_TONE_MAPPING",[ho]:"CINEON_TONE_MAPPING",[uo]:"ACES_FILMIC_TONE_MAPPING",[po]:"AGX_TONE_MAPPING",[ir]:"NEUTRAL_TONE_MAPPING",[fo]:"CUSTOM_TONE_MAPPING"};function x_(n,e,t,i,s,r){let a=new mn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new zt;f.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new gt([0,2,0,0,2,0],2));let d=new Xr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new nt(f,d),p=new er(-1,1,1,-1,0,1),m=null,y=null,h=!1,x,M=null,v=[],_=!1,A=performance.now();this.setSize=function(b,g){a.setSize(b,g),o!==null&&o.setSize(b,g),l!==null&&l.setSize(b,g);for(let w=0;w<v.length;w++){let N=v[w];N.setSize&&N.setSize(b,g)}},this.setEffects=function(b){v=b,_=v.length>0&&v[0].isRenderPass===!0;let g=a.width,w=a.height;v.length>0&&o===null&&(o=new mn(g,w,{type:yn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(g,w,{type:yn,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&v.some(R=>R.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new as(g,w),r===!0&&(c.format=Bi,c.type=rr)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let R=0;R<v.length;R++){let B=v[R];B.setSize&&B.setSize(g,w),N&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(b,g){if(h||b.toneMapping===Oi&&v.length===0)return!1;if(M=g,g!==null){let w=g.width,N=g.height;(a.width!==w||a.height!==N)&&this.setSize(w,N)}return _===!1&&b.setRenderTarget(a),x=b.toneMapping,b.toneMapping=Oi,!0},this.hasRenderPass=function(){return _},this.end=function(b){b.toneMapping=x,h=!0;let g=performance.now(),w=(g-A)/1e3;A=g;let N=a,R=o;for(let B=0;B<v.length;B++){let $=v[B];$.enabled!==!1&&($.render(b,R,N,w),$.needsSwap!==!1&&(N=R,R=R===o?l:o))}if(m!==b.outputColorSpace||y!==b.toneMapping){m=b.outputColorSpace,y=b.toneMapping,d.defines={},Dt.getTransfer(m)===Yt&&(d.defines.SRGB_TRANSFER="");let B=g_[y];B&&(d.defines[B]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=N.texture,b.setRenderTarget(M),b.render(u,p),M=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),d.dispose()}}var lp=new vn,cp=new as(1,1),hp=new qa(1),up=new Fa,fp=new zl,dp=new Xa,kd=[],Gd=[],Vd=new Float32Array(16),Wd=new Float32Array(9),Xd=new Float32Array(4);function ea(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=kd[s];if(r===void 0&&(r=new Float32Array(s),kd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function An(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Rn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function th(n,e){let t=Gd[e];t===void 0&&(t=new Int32Array(e),Gd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function __(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function v_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2fv(this.addr,e),Rn(t,e)}}function y_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(An(t,e))return;n.uniform3fv(this.addr,e),Rn(t,e)}}function M_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4fv(this.addr,e),Rn(t,e)}}function S_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Rn(t,e)}else{if(An(t,i))return;Xd.set(i),n.uniformMatrix2fv(this.addr,!1,Xd),Rn(t,i)}}function b_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Rn(t,e)}else{if(An(t,i))return;Wd.set(i),n.uniformMatrix3fv(this.addr,!1,Wd),Rn(t,i)}}function E_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Rn(t,e)}else{if(An(t,i))return;Vd.set(i),n.uniformMatrix4fv(this.addr,!1,Vd),Rn(t,i)}}function T_(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2iv(this.addr,e),Rn(t,e)}}function A_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;n.uniform3iv(this.addr,e),Rn(t,e)}}function R_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4iv(this.addr,e),Rn(t,e)}}function C_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function I_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2uiv(this.addr,e),Rn(t,e)}}function P_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;n.uniform3uiv(this.addr,e),Rn(t,e)}}function L_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4uiv(this.addr,e),Rn(t,e)}}function nh(n){return n.version===0&&(n.compareFunction=gu,n.needsUpdate=!0),n}function D_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=nh(cp):r=lp,t.setTexture2D(e||r,s)}function N_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||fp,s)}function U_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=nh(hp):r=dp,t.setTextureCube(e||r,s)}function F_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||up,s)}function O_(n){switch(n){case 5126:return __;case 35664:return v_;case 35665:return y_;case 35666:return M_;case 35674:return S_;case 35675:return b_;case 35676:return E_;case 5124:case 35670:return T_;case 35667:case 35671:return w_;case 35668:case 35672:return A_;case 35669:case 35673:return R_;case 5125:return C_;case 36294:return I_;case 36295:return P_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return F_}}function B_(n,e){n.uniform1fv(this.addr,e)}function z_(n,e){let t=ea(e,this.size,2);n.uniform2fv(this.addr,t)}function H_(n,e){let t=ea(e,this.size,3);n.uniform3fv(this.addr,t)}function k_(n,e){let t=ea(e,this.size,4);n.uniform4fv(this.addr,t)}function G_(n,e){let t=ea(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function V_(n,e){let t=ea(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function W_(n,e){let t=ea(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function X_(n,e){n.uniform1iv(this.addr,e)}function q_(n,e){n.uniform2iv(this.addr,e)}function Y_(n,e){n.uniform3iv(this.addr,e)}function Z_(n,e){n.uniform4iv(this.addr,e)}function J_(n,e){n.uniform1uiv(this.addr,e)}function $_(n,e){n.uniform2uiv(this.addr,e)}function K_(n,e){n.uniform3uiv(this.addr,e)}function Q_(n,e){n.uniform4uiv(this.addr,e)}function j_(n,e,t){let i=this.cache,s=e.length,r=th(t,s);An(i,r)||(n.uniform1iv(this.addr,r),Rn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=nh(cp):a=lp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ev(n,e,t){let i=this.cache,s=e.length,r=th(t,s);An(i,r)||(n.uniform1iv(this.addr,r),Rn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||fp,r[a])}function tv(n,e,t){let i=this.cache,s=e.length,r=th(t,s);An(i,r)||(n.uniform1iv(this.addr,r),Rn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=nh(hp):a=dp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function nv(n,e,t){let i=this.cache,s=e.length,r=th(t,s);An(i,r)||(n.uniform1iv(this.addr,r),Rn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||up,r[a])}function iv(n){switch(n){case 5126:return B_;case 35664:return z_;case 35665:return H_;case 35666:return k_;case 35674:return G_;case 35675:return V_;case 35676:return W_;case 5124:case 35670:return X_;case 35667:case 35671:return q_;case 35668:case 35672:return Y_;case 35669:case 35673:return Z_;case 5125:return J_;case 36294:return $_;case 36295:return K_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return j_;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return nv}}var Iu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=O_(t.type)}},Pu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iv(t.type)}},Lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Au=/(\w+)(\])?(\[|\.)?/g;function qd(n,e){n.seq.push(e),n.map[e.id]=e}function sv(n,e,t){let i=n.name,s=i.length;for(Au.lastIndex=0;;){let r=Au.exec(i),a=Au.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qd(t,c===void 0?new Iu(o,n,e):new Pu(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Lu(o),qd(t,d)),t=d}}}var Kr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);sv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Yd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var rv=37297,av=0;function ov(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Zd=new Et;function lv(n){Dt._getMatrix(Zd,Dt.workingColorSpace,n);let e=`mat3( ${Zd.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(n)){case Da:return[e,"LinearTransferOETF"];case Yt:return[e,"sRGBTransferOETF"];default:return mt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Jd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ov(n.getShaderSource(e),o)}else return r}function cv(n,e){let t=lv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hv={[lo]:"Linear",[co]:"Reinhard",[ho]:"Cineon",[uo]:"ACESFilmic",[po]:"AgX",[ir]:"Neutral",[fo]:"Custom"};function uv(n,e){let t=hv[e];return t===void 0?(mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Kc=new U;function fv(){Dt.getLuminanceCoefficients(Kc);let n=Kc.x.toFixed(4),e=Kc.y.toFixed(4),t=Kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function pv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function mv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function To(n){return n!==""}function $d(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Kd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Du(n){return n.replace(gv,xv)}function xv(n,e){let t=Pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Du(t)}var _v=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qd(n){return n.replace(_v,vv)}function vv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var yv={[tr]:"SHADOWMAP_TYPE_PCF",[Zr]:"SHADOWMAP_TYPE_VSM"};function Mv(n){return yv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sv={[Rs]:"ENVMAP_MODE_REFRACTION"};function bv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Sv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ev={[ru]:"ENVMAP_BLENDING_MULTIPLY",[pd]:"ENVMAP_BLENDING_MIX",[md]:"ENVMAP_BLENDING_ADD"};function Tv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ev[n.combine]||"ENVMAP_BLENDING_NONE"}function wv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Mv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=bv(t),d=Tv(t),u=dv(t),p=pv(r),m=s.createProgram(),y,h,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(To).join(`
`),y.length>0&&(y+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(To).join(`
`),h.length>0&&(h+=`
`)):(y=[jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),h=[jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?Pt.tonemapping_pars_fragment:"",t.toneMapping!==Oi?uv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,cv("linearToOutputTexel",t.outputColorSpace),fv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(To).join(`
`)),a=Du(a),a=$d(a,t),a=Kd(a,t),o=Du(o),o=$d(o,t),o=Kd(o,t),a=Qd(a),o=Qd(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,h=["#define varying in",t.glslVersion===_u?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let M=x+y+a,v=x+h+o,_=Yd(s,s.VERTEX_SHADER,M),A=Yd(s,s.FRAGMENT_SHADER,v);s.attachShader(m,_),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(R){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(m)||"",$=s.getShaderInfoLog(_)||"",q=s.getShaderInfoLog(A)||"",P=B.trim(),k=$.trim(),Q=q.trim(),Z=!0,se=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,_,A);else{let H=Jd(s,_,"vertex"),te=Jd(s,A,"fragment");vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+H+`
`+te)}else P!==""?mt("WebGLProgram: Program Info Log:",P):(k===""||Q==="")&&(se=!1);se&&(R.diagnostics={runnable:Z,programLog:P,vertexShader:{log:k,prefix:y},fragmentShader:{log:Q,prefix:h}})}s.deleteShader(_),s.deleteShader(A),g=new Kr(s,m),w=mv(s,m)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(m,rv)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=av++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=A,this}var Av=0,Nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Uu(e),t.set(e,i)),i}},Uu=class{constructor(e){this.id=Av++,this.code=e,this.usedTimes=0}};function Rv(n){return n===Cs||n===Mo||n===So}function Cv(n,e,t,i,s,r){let a=new Oa,o=new Nu,l=new Set,c=[],f=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,w,N,R,B,$){let q=R.fog,P=B.geometry,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,Q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,Z=e.get(g.envMap||k,Q),se=u[g.type],H=i.precision;g.precision!==null&&(H=i.getMaxPrecision(g.precision),H!==g.precision&&mt("WebGLProgram.getParameters:",g.precision,"not supported, using",H,"instead."));let te=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ne=te!==void 0?te.length:0,ae=0;P.morphAttributes.position!==void 0&&(ae=1),P.morphAttributes.normal!==void 0&&(ae=2),P.morphAttributes.color!==void 0&&(ae=3);let Ie,K,ye,Pe;if(se){let Fe=Hi[se];Ie=Fe.vertexShader,K=Fe.fragmentShader}else{Ie=g.vertexShader,K=g.fragmentShader;let Fe=o.getVertexShaderStage(g),At=o.getFragmentShaderStage(g);o.update(g,Fe,At),ye=Fe.id,Pe=At.id}let Ye=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),Me=B.isInstancedMesh===!0,Wt=B.isBatchedMesh===!0,ve=!!g.map,$e=!!g.matcap,yt=!!Z,de=yt&&Z.isPMREMTexture===!0,Le=!!g.aoMap,Ae=!!g.lightMap,We=!!g.bumpMap&&g.wireframe===!1,Oe=!!g.normalMap,Tt=!!g.displacementMap,ot=!!g.emissiveMap,Lt=!!g.metalnessMap,Nt=!!g.roughnessMap,Bt=g.anisotropy>0,J=g.clearcoat>0,jt=g.diffuseRoughness>0,Ct=g.dispersion>0,ft=g.retroreflectivity>0,xe=g.iridescence>0,xt=g.sheen>0,et=g.transmission>0,st=Bt&&!!g.anisotropyMap,C=J&&!!g.clearcoatMap,E=J&&!!g.clearcoatNormalMap,ie=J&&!!g.clearcoatRoughnessMap,Se=jt&&!!g.diffuseRoughnessMap,pe=xe&&!!g.iridescenceMap,Ue=xe&&!!g.iridescenceThicknessMap,ze=xt&&!!g.sheenColorMap,he=xt&&!!g.sheenRoughnessMap,ue=!!g.specularMap,Be=!!g.specularColorMap,Ke=!!g.specularIntensityMap,F=et&&!!g.transmissionMap,ce=et&&!!g.thicknessMap,Ee=!!g.gradientMap,De=!!g.alphaMap,ke=g.alphaTest>0,Ge=!!g.alphaHash,dt=!!g.extensions,Te=Oi;g.toneMapped&&(Ye===null||Ye.isXRRenderTarget===!0)&&(Te=n.toneMapping);let wt=de?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,it={shaderID:se,shaderType:g.type,shaderName:g.name,vertexShader:Ie,fragmentShader:K,defines:g.defines,customVertexShaderID:ye,customFragmentShaderID:Pe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:H,batching:Wt,batchingColor:Wt&&B._colorsTexture!==null,instancing:Me,instancingColor:Me&&B.instanceColor!==null,instancingMorph:Me&&B.morphTexture!==null,outputColorSpace:Ye===null?n.outputColorSpace:Ye.isXRRenderTarget===!0?Ye.texture.colorSpace:Dt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ve,matcap:$e,envMap:yt,envMapMode:yt&&Z.mapping,envMapPMREM:de,envMapMaxLod:de?wt.length-1:null,envMapSize:de?wt[0].width:null,aoMap:Le,lightMap:Ae,bumpMap:We,normalMap:Oe,displacementMap:Tt,emissiveMap:ot,normalMapObjectSpace:Oe&&g.normalMapType===_d,normalMapTangentSpace:Oe&&g.normalMapType===Yc,packedNormalMap:Oe&&g.normalMapType===Yc&&Rv(g.normalMap.format),metalnessMap:Lt,roughnessMap:Nt,anisotropy:Bt,anisotropyMap:st,clearcoat:J,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:ie,diffuseRoughness:jt,diffuseRoughnessMap:Se,dispersion:Ct,retroreflection:ft,iridescence:xe,iridescenceMap:pe,iridescenceThicknessMap:Ue,sheen:xt,sheenColorMap:ze,sheenRoughnessMap:he,specularMap:ue,specularColorMap:Be,specularIntensityMap:Ke,transmission:et,transmissionMap:F,thicknessMap:ce,gradientMap:Ee,opaque:g.transparent===!1&&g.blending===Jr&&g.alphaToCoverage===!1,alphaMap:De,alphaTest:ke,alphaHash:Ge,combine:g.combine,mapUv:ve&&p(g.map.channel),aoMapUv:Le&&p(g.aoMap.channel),lightMapUv:Ae&&p(g.lightMap.channel),bumpMapUv:We&&p(g.bumpMap.channel),normalMapUv:Oe&&p(g.normalMap.channel),displacementMapUv:Tt&&p(g.displacementMap.channel),emissiveMapUv:ot&&p(g.emissiveMap.channel),metalnessMapUv:Lt&&p(g.metalnessMap.channel),roughnessMapUv:Nt&&p(g.roughnessMap.channel),anisotropyMapUv:st&&p(g.anisotropyMap.channel),clearcoatMapUv:C&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:he&&p(g.sheenRoughnessMap.channel),specularMapUv:ue&&p(g.specularMap.channel),specularColorMapUv:Be&&p(g.specularColorMap.channel),specularIntensityMapUv:Ke&&p(g.specularIntensityMap.channel),transmissionMapUv:F&&p(g.transmissionMap.channel),thicknessMapUv:ce&&p(g.thicknessMap.channel),alphaMapUv:De&&p(g.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Oe||Bt),vertexNormals:!!P.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!P.attributes.uv&&(ve||De),fog:!!q,useFog:g.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||P.attributes.normal===void 0&&Oe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_e,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ae,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:$.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:Te,decodeVideoTexture:ve&&g.map.isVideoTexture===!0&&Dt.getTransfer(g.map.colorSpace)===Yt,decodeVideoTextureEmissive:ot&&g.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(g.emissiveMap.colorSpace)===Yt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===qt,flipSided:g.side===Pn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:dt&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&g.extensions.multiDraw===!0||Wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function y(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let N in g.defines)w.push(N),w.push(g.defines[N]);return g.isRawShaderMaterial===!1&&(h(w,g),x(w,g)),w.push(g.customProgramCacheKey),w.join()}function h(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function x(g,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let w=u[g.type],N;if(w){let R=Hi[w];N=ds.clone(R.uniforms)}else N=g.uniforms;return N}function v(g,w){let N=f.get(w);return N!==void 0?++N.usedTimes:(N=new wv(n,w,g,s),c.push(N),f.set(w,N)),N}function _(g){if(--g.usedTimes===0){let w=c.indexOf(g);c[w]=c[c.length-1],c.pop(),f.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:M,acquireProgram:v,releaseProgram:_,releaseShaderCache:A,programs:c,dispose:b}}function Iv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Pv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ep(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function tp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,m,y,h,x){let M=n[e];return M===void 0?(M={id:u.id,object:u,geometry:p,material:m,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:h,group:x},n[e]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=m,M.materialVariant=a(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=h,M.group=x),e++,M}function l(u,p,m,y,h,x,M){M.reversedDepth===!0&&(h=-h);let v=o(u,p,m,y,h,x);m.transmission>0?i.push(v):m.transparent===!0?s.push(v):t.push(v)}function c(u,p,m,y,h,x){let M=o(u,p,m,y,h,x);m.transmission>0?i.unshift(M):m.transparent===!0?s.unshift(M):t.unshift(M)}function f(u,p){t.length>1&&t.sort(u||Pv),i.length>1&&i.sort(p||ep),s.length>1&&s.sort(p||ep)}function d(){for(let u=e,p=n.length;u<p;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:f}}function Lv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new tp,n.set(i,[a])):s>=r.length?(a=new tp,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Dv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Ve};break;case"SpotLight":t={position:new U,direction:new U,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function Nv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Uv=0;function Fv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ov(n){let e=new Dv,t=Nv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Xt,a=new Xt;function o(c){let f=0,d=0,u=0,p=0,m=0,y=0,h=0,x=0,M=0,v=0,_=0,A=0,b=0,g=0,w=0,N=0;c.sort(Fv);for(let B=0,$=c.length;B<$;B++){let q=c[B],P=q.color,k=q.intensity,Q=q.distance,Z=null;if(q.shadow&&q.shadow.map&&(q.shadow.map.texture.format===Cs?Z=q.shadow.map.texture:Z=q.shadow.map.depthTexture||q.shadow.map.texture),q.isAmbientLight)f+=P.r*k,d+=P.g*k,u+=P.b*k;else if(q.isSunLight){let se=e.get(q);if(se.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let H=q.shadow,te=t.get(q);te.shadowIntensity=H.intensity,te.shadowBias=H.bias,te.shadowNormalBias=H.normalBias,te.shadowRadius=H.radius,te.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[m]=te,i.sunShadowMap[m]=Z;let ne=H.getViewportCount();for(let ae=0;ae<ne;ae++)i.sunShadowMatrix[y+ae]=H.getMatrix(ae),i.sunShadowCascade[y+ae]=H._cascadeData[ae];y+=ne,m++}i.sun[p]=se,p++}else if(q.isDirectionalLight){let se=e.get(q);if(se.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let H=q.shadow,te=t.get(q);te.shadowIntensity=H.intensity,te.shadowBias=H.bias,te.shadowNormalBias=H.normalBias,te.shadowRadius=H.radius,te.shadowMapSize=H.mapSize,i.directionalShadow[h]=te,i.directionalShadowMap[h]=Z,i.directionalShadowMatrix[h]=q.shadow.matrix,A++}i.directional[h]=se,h++}else if(q.isSpotLight){let se=e.get(q);se.position.setFromMatrixPosition(q.matrixWorld),se.color.copy(P).multiplyScalar(k),se.distance=Q,se.coneCos=Math.cos(q.angle),se.penumbraCos=Math.cos(q.angle*(1-q.penumbra)),se.decay=q.decay,i.spot[M]=se;let H=q.shadow;if(q.map&&(i.spotLightMap[w]=q.map,w++,H.updateMatrices(q),q.castShadow&&N++),i.spotLightMatrix[M]=H.matrix,q.castShadow){let te=t.get(q);te.shadowIntensity=H.intensity,te.shadowBias=H.bias,te.shadowNormalBias=H.normalBias,te.shadowRadius=H.radius,te.shadowMapSize=H.mapSize,i.spotShadow[M]=te,i.spotShadowMap[M]=Z,g++}M++}else if(q.isRectAreaLight){let se=e.get(q);se.color.copy(P).multiplyScalar(k),se.halfWidth.set(q.width*.5,0,0),se.halfHeight.set(0,q.height*.5,0),i.rectArea[v]=se,v++}else if(q.isPointLight){let se=e.get(q);if(se.color.copy(q.color).multiplyScalar(q.intensity),se.distance=q.distance,se.decay=q.decay,q.castShadow){let H=q.shadow,te=t.get(q);te.shadowIntensity=H.intensity,te.shadowBias=H.bias,te.shadowNormalBias=H.normalBias,te.shadowRadius=H.radius,te.shadowMapSize=H.mapSize,te.shadowCameraNear=H.camera.near,te.shadowCameraFar=H.camera.far,i.pointShadow[x]=te,i.pointShadowMap[x]=Z,i.pointShadowMatrix[x]=q.shadow.matrix,b++}i.point[x]=se,x++}else if(q.isHemisphereLight){let se=e.get(q);se.skyColor.copy(q.color).multiplyScalar(k),se.groundColor.copy(q.groundColor).multiplyScalar(k),i.hemi[_]=se,_++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=qe.LTC_FLOAT_1,i.rectAreaLTC2=qe.LTC_FLOAT_2):(i.rectAreaLTC1=qe.LTC_HALF_1,i.rectAreaLTC2=qe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;let R=i.hash;(R.sunLength!==p||R.directionalLength!==h||R.pointLength!==x||R.spotLength!==M||R.rectAreaLength!==v||R.hemiLength!==_||R.numSunShadows!==m||R.numDirectionalShadows!==A||R.numPointShadows!==b||R.numSpotShadows!==g||R.numSpotMaps!==w)&&(i.sun.length=p,i.directional.length=h,i.spot.length=M,i.rectArea.length=v,i.point.length=x,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+w-N,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=N,R.sunLength=p,R.directionalLength=h,R.pointLength=x,R.spotLength=M,R.rectAreaLength=v,R.hemiLength=_,R.numSunShadows=m,R.numDirectionalShadows=A,R.numPointShadows=b,R.numSpotShadows=g,R.numSpotMaps=w,i.version=Uv++)}function l(c,f){let d=0,u=0,p=0,m=0,y=0,h=0,x=f.matrixWorldInverse;for(let M=0,v=c.length;M<v;M++){let _=c[M];if(_.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(x),d++}else if(_.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),u++}else if(_.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),m++}else if(_.isRectAreaLight){let A=i.rectArea[y];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(x),a.identity(),r.copy(_.matrixWorld),r.premultiply(x),a.extractRotation(r),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(x),p++}else if(_.isHemisphereLight){let A=i.hemi[h];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(x),h++}}}return{setup:o,setupView:l,state:i}}function np(n){let e=new Ov(n),t=[],i=[],s=[];function r(d){f.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Bv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new np(n),e.set(s,[o])):r>=a.length?(o=new np(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hv=`uniform sampler2D shadow_pass;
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
}`,kv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Gv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],ip=new Xt,Eo=new U,Ru=new U;function Vv(n,e,t){let i=new Ms,s=new me,r=new me,a=new en,o=new $l,l=new Kl,c={},f=t.maxTextureSize,d={[As]:Pn,[Pn]:As,[qt]:qt},u=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:zv,fragmentShader:Hv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new zt;m.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new nt(m,u),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tr;let x=this.type;this.render=function(b,g,w){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||b.length===0)return;this.type===Jf&&(mt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tr);let N=n.getRenderTarget(),R=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),$=n.state;$.setBlending(cs),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let q=x!==this.type;q&&g.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(k=>k.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,k=b.length;P<k;P++){let Q=b[P],Z=Q.shadow;if(Z===void 0){mt("WebGLShadowMap:",Q,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let se=Z.getFrameExtents();s.multiply(se),r.copy(Z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/se.x),s.x=r.x*se.x,Z.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/se.y),s.y=r.y*se.y,Z.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=H,Z.map===null||q===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Zr){if(Q.isPointLight){mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new mn(s.x,s.y,{format:Cs,type:yn,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),Z.map.texture.name=Q.name+".shadowMap",Z.map.depthTexture=new as(s.x,s.y,qn),Z.map.depthTexture.name=Q.name+".shadowMapDepth",Z.map.depthTexture.format=Pi,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=pn,Z.map.depthTexture.magFilter=pn}else Q.isPointLight?(Z.map=new wo(s.x),Z.map.depthTexture=new qa(s.x,bi)):(Z.map=new mn(s.x,s.y),Z.map.depthTexture=new as(s.x,s.y,bi)),Z.map.depthTexture.name=Q.name+".shadowMap",Z.map.depthTexture.format=Pi,this.type===tr?(Z.map.depthTexture.compareFunction=H?mu:pu,Z.map.depthTexture.minFilter=Xn,Z.map.depthTexture.magFilter=Xn):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=pn,Z.map.depthTexture.magFilter=pn);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let te=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();Q.isPointLight!==!0&&Z.updateMatrices(Q,w);let ne=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:w.layers;for(let ae=0;ae<te;ae++){let Ie=Z.getCamera(ae);if(Q.isPointLight){let K=Z.camera,ye=Z.matrix,Pe=Q.distance||K.far;Pe!==K.far&&(K.far=Pe,K.updateProjectionMatrix()),Eo.setFromMatrixPosition(Q.matrixWorld),K.position.copy(Eo),Ru.copy(K.position),Ru.add(kv[ae]),K.up.copy(Gv[ae]),K.lookAt(Ru),K.updateMatrixWorld(),ye.makeTranslation(-Eo.x,-Eo.y,-Eo.z),ip.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(ip,K.coordinateSystem,K.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)n.setRenderTarget(Z.map,ae),n.clear();else{ae===0&&(n.setRenderTarget(Z.map),n.clear());let K=Z.getViewport(ae);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),$.viewport(a)}i=Z.getFrustum(ae),_(g,w,Ie,Q,ne,this.type)}Z.isPointLightShadow!==!0&&this.type===Zr&&M(Z,w),Z.needsUpdate=!1}x=this.type,h.needsUpdate=!1,n.setRenderTarget(N,R,B)};function M(b,g){let w=e.update(y);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new mn(s.x,s.y,{format:Cs,type:yn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(g,null,w,u,y,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(g,null,w,p,y,null)}function v(b,g,w,N){let R=null,B=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(B!==void 0)R=B;else if(R=w.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let $=R.uuid,q=g.uuid,P=c[$];P===void 0&&(P={},c[$]=P);let k=P[q];k===void 0&&(k=R.clone(),P[q]=k,g.addEventListener("dispose",A)),R=k}if(R.visible=g.visible,R.wireframe=g.wireframe,N===Zr?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:d[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let $=n.properties.get(R);$.light=w}return R}function _(b,g,w,N,R,B){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&B===Zr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let P=e.update(b),k=b.material;if(Array.isArray(k)){let Q=P.groups;for(let Z=0,se=Q.length;Z<se;Z++){let H=Q[Z],te=k[H.materialIndex];if(te&&te.visible){let ne=v(b,te,N,B);b.onBeforeShadow(n,b,g,w,P,ne,H),n.renderBufferDirect(w,null,P,ne,b,H),b.onAfterShadow(n,b,g,w,P,ne,H)}}}else if(k.visible){let Q=v(b,k,N,B);b.onBeforeShadow(n,b,g,w,P,Q,null),n.renderBufferDirect(w,null,P,Q,b,null),b.onAfterShadow(n,b,g,w,P,Q,null)}}let q=b.children;for(let P=0,k=q.length;P<k;P++)_(q[P],g,w,N,R,B)}function A(b){b.target.removeEventListener("dispose",A);for(let w in c){let N=c[w],R=b.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function Wv(n,e){function t(){let F=!1,ce=new en,Ee=null,De=new en(0,0,0,0);return{setMask:function(ke){Ee!==ke&&!F&&(n.colorMask(ke,ke,ke,ke),Ee=ke)},setLocked:function(ke){F=ke},setClear:function(ke,Ge,dt,Te,wt){wt===!0&&(ke*=Te,Ge*=Te,dt*=Te),ce.set(ke,Ge,dt,Te),De.equals(ce)===!1&&(n.clearColor(ke,Ge,dt,Te),De.copy(ce))},reset:function(){F=!1,Ee=null,De.set(-1,0,0,0)}}}function i(){let F=!1,ce=!1,Ee=null,De=null,ke=null;return{setReversed:function(Ge){if(ce!==Ge){let dt=e.get("EXT_clip_control");Ge?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT),ce=Ge;let Te=ke;ke=null,this.setClear(Te)}},getReversed:function(){return ce},setTest:function(Ge){Ge?_e(n.DEPTH_TEST):Me(n.DEPTH_TEST)},setMask:function(Ge){Ee!==Ge&&!F&&(n.depthMask(Ge),Ee=Ge)},setFunc:function(Ge){if(ce&&(Ge=Rd[Ge]),De!==Ge){switch(Ge){case Rl:n.depthFunc(n.NEVER);break;case Cl:n.depthFunc(n.ALWAYS);break;case Il:n.depthFunc(n.LESS);break;case Pr:n.depthFunc(n.LEQUAL);break;case Pl:n.depthFunc(n.EQUAL);break;case Ll:n.depthFunc(n.GEQUAL);break;case Dl:n.depthFunc(n.GREATER);break;case Nl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}De=Ge}},setLocked:function(Ge){F=Ge},setClear:function(Ge){ke!==Ge&&(ke=Ge,ce&&(Ge=1-Ge),n.clearDepth(Ge))},reset:function(){F=!1,Ee=null,De=null,ke=null,ce=!1}}}function s(){let F=!1,ce=null,Ee=null,De=null,ke=null,Ge=null,dt=null,Te=null,wt=null;return{setTest:function(it){F||(it?_e(n.STENCIL_TEST):Me(n.STENCIL_TEST))},setMask:function(it){ce!==it&&!F&&(n.stencilMask(it),ce=it)},setFunc:function(it,Fe,At){(Ee!==it||De!==Fe||ke!==At)&&(n.stencilFunc(it,Fe,At),Ee=it,De=Fe,ke=At)},setOp:function(it,Fe,At){(Ge!==it||dt!==Fe||Te!==At)&&(n.stencilOp(it,Fe,At),Ge=it,dt=Fe,Te=At)},setLocked:function(it){F=it},setClear:function(it){wt!==it&&(n.clearStencil(it),wt=it)},reset:function(){F=!1,ce=null,Ee=null,De=null,ke=null,Ge=null,dt=null,Te=null,wt=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,f={},d={},u={},p=new WeakMap,m=[],y=null,h=!1,x=null,M=null,v=null,_=null,A=null,b=null,g=null,w=new Ve(0,0,0),N=0,R=!1,B=null,$=null,q=null,P=null,k=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,se=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(H)[1]),Z=se>=1):H.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),Z=se>=2);let te=null,ne={},ae=n.getParameter(n.SCISSOR_BOX),Ie=n.getParameter(n.VIEWPORT),K=new en().fromArray(ae),ye=new en().fromArray(Ie);function Pe(F,ce,Ee,De){let ke=new Uint8Array(4),Ge=n.createTexture();n.bindTexture(F,Ge),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let dt=0;dt<Ee;dt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,De,0,n.RGBA,n.UNSIGNED_BYTE,ke):n.texImage2D(ce+dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ke);return Ge}let Ye={};Ye[n.TEXTURE_2D]=Pe(n.TEXTURE_2D,n.TEXTURE_2D,1),Ye[n.TEXTURE_CUBE_MAP]=Pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ye[n.TEXTURE_2D_ARRAY]=Pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ye[n.TEXTURE_3D]=Pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(n.DEPTH_TEST),a.setFunc(Pr),Oe(!1),Tt(eu),_e(n.CULL_FACE),Ae(cs);function _e(F){f[F]!==!0&&(n.enable(F),f[F]=!0)}function Me(F){f[F]!==!1&&(n.disable(F),f[F]=!1)}function Wt(F,ce){return F===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===ce&&u[n.READ_FRAMEBUFFER]===ce?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ce),u[n.DRAW_FRAMEBUFFER]=ce,u[n.READ_FRAMEBUFFER]=ce,!0):u[F]===ce?!1:(n.bindFramebuffer(F,ce),u[F]=ce,!0)}function ve(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),u[F]||null}function $e(F,ce){let Ee=m,De=!1;if(F){Ee=p.get(ce),Ee===void 0&&(Ee=[],p.set(ce,Ee));let ke=F.textures;if(Ee.length!==ke.length||Ee[0]!==n.COLOR_ATTACHMENT0){for(let Ge=0,dt=ke.length;Ge<dt;Ge++)Ee[Ge]=n.COLOR_ATTACHMENT0+Ge;Ee.length=ke.length,De=!0}}else Ee[0]!==n.BACK&&(Ee[0]=n.BACK,De=!0);De&&n.drawBuffers(Ee)}function yt(F){return y!==F?(n.useProgram(F),y=F,!0):!1}let de={[nr]:n.FUNC_ADD,[Kf]:n.FUNC_SUBTRACT,[Qf]:n.FUNC_REVERSE_SUBTRACT};de[jf]=n.MIN,de[ed]=n.MAX;let Le={[td]:n.ZERO,[nd]:n.ONE,[id]:n.SRC_COLOR,[iu]:n.SRC_ALPHA,[cd]:n.SRC_ALPHA_SATURATE,[od]:n.DST_COLOR,[rd]:n.DST_ALPHA,[sd]:n.ONE_MINUS_SRC_COLOR,[su]:n.ONE_MINUS_SRC_ALPHA,[ld]:n.ONE_MINUS_DST_COLOR,[ad]:n.ONE_MINUS_DST_ALPHA,[hd]:n.CONSTANT_COLOR,[ud]:n.ONE_MINUS_CONSTANT_COLOR,[fd]:n.CONSTANT_ALPHA,[dd]:n.ONE_MINUS_CONSTANT_ALPHA};function Ae(F,ce,Ee,De,ke,Ge,dt,Te,wt,it){if(F===cs){h===!0&&(Me(n.BLEND),h=!1);return}if(h===!1&&(_e(n.BLEND),h=!0),F!==$f){if(F!==x||it!==R){if((M!==nr||A!==nr)&&(n.blendEquation(n.FUNC_ADD),M=nr,A=nr),it)switch(F){case Jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wn:n.blendFunc(n.ONE,n.ONE);break;case tu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:vt("WebGLState: Invalid blending: ",F);break}else switch(F){case Jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case tu:vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nu:vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:vt("WebGLState: Invalid blending: ",F);break}v=null,_=null,b=null,g=null,w.set(0,0,0),N=0,x=F,R=it}return}ke=ke||ce,Ge=Ge||Ee,dt=dt||De,(ce!==M||ke!==A)&&(n.blendEquationSeparate(de[ce],de[ke]),M=ce,A=ke),(Ee!==v||De!==_||Ge!==b||dt!==g)&&(n.blendFuncSeparate(Le[Ee],Le[De],Le[Ge],Le[dt]),v=Ee,_=De,b=Ge,g=dt),(Te.equals(w)===!1||wt!==N)&&(n.blendColor(Te.r,Te.g,Te.b,wt),w.copy(Te),N=wt),x=F,R=!1}function We(F,ce){F.side===qt?Me(n.CULL_FACE):_e(n.CULL_FACE);let Ee=F.side===Pn;ce&&(Ee=!Ee),Oe(Ee),F.blending===Jr&&F.transparent===!1?Ae(cs):Ae(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let De=F.stencilWrite;o.setTest(De),De&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Lt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):Me(n.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(F){B!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),B=F)}function Tt(F){F!==Yf?(_e(n.CULL_FACE),F!==$&&(F===eu?n.cullFace(n.BACK):F===Zf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Me(n.CULL_FACE),$=F}function ot(F){F!==q&&(Z&&n.lineWidth(F),q=F)}function Lt(F,ce,Ee){F?(_e(n.POLYGON_OFFSET_FILL),(P!==ce||k!==Ee)&&(P=ce,k=Ee,a.getReversed()&&(ce=-ce,Ee=-Ee),n.polygonOffset(ce,Ee))):Me(n.POLYGON_OFFSET_FILL)}function Nt(F){F?_e(n.SCISSOR_TEST):Me(n.SCISSOR_TEST)}function Bt(F){F===void 0&&(F=n.TEXTURE0+Q-1),te!==F&&(n.activeTexture(F),te=F)}function J(F,ce,Ee){Ee===void 0&&(te===null?Ee=n.TEXTURE0+Q-1:Ee=te);let De=ne[Ee];De===void 0&&(De={type:void 0,texture:void 0},ne[Ee]=De),(De.type!==F||De.texture!==ce)&&(te!==Ee&&(n.activeTexture(Ee),te=Ee),n.bindTexture(F,ce||Ye[F]),De.type=F,De.texture=ce)}function jt(){let F=ne[te];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Ct(){try{n.compressedTexImage2D(...arguments)}catch(F){vt("WebGLState:",F)}}function ft(){try{n.compressedTexImage3D(...arguments)}catch(F){vt("WebGLState:",F)}}function xe(){try{n.texSubImage2D(...arguments)}catch(F){vt("WebGLState:",F)}}function xt(){try{n.texSubImage3D(...arguments)}catch(F){vt("WebGLState:",F)}}function et(){try{n.compressedTexSubImage2D(...arguments)}catch(F){vt("WebGLState:",F)}}function st(){try{n.compressedTexSubImage3D(...arguments)}catch(F){vt("WebGLState:",F)}}function C(){try{n.texStorage2D(...arguments)}catch(F){vt("WebGLState:",F)}}function E(){try{n.texStorage3D(...arguments)}catch(F){vt("WebGLState:",F)}}function ie(){try{n.texImage2D(...arguments)}catch(F){vt("WebGLState:",F)}}function Se(){try{n.texImage3D(...arguments)}catch(F){vt("WebGLState:",F)}}function pe(F){return d[F]!==void 0?d[F]:n.getParameter(F)}function Ue(F,ce){d[F]!==ce&&(n.pixelStorei(F,ce),d[F]=ce)}function ze(F){K.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),K.copy(F))}function he(F){ye.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),ye.copy(F))}function ue(F,ce){let Ee=c.get(ce);Ee===void 0&&(Ee=new WeakMap,c.set(ce,Ee));let De=Ee.get(F);De===void 0&&(De=n.getUniformBlockIndex(ce,F.name),n.uniformBlockBinding(ce,De,De),Ee.set(F,De))}function Be(F,ce,Ee){let ke=c.get(ce).get(F);l[ke]!==Ee&&(n.bindBufferBase(n.UNIFORM_BUFFER,ke,Ee),l[ke]=Ee)}function Ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},d={},te=null,ne={},u={},l={},p=new WeakMap,m=[],y=null,h=!1,x=null,M=null,v=null,_=null,A=null,b=null,g=null,w=new Ve(0,0,0),N=0,R=!1,B=null,$=null,q=null,P=null,k=null,K.set(0,0,n.canvas.width,n.canvas.height),ye.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:Me,bindFramebuffer:Wt,getBoundFramebuffer:ve,drawBuffers:$e,useProgram:yt,setBlending:Ae,setMaterial:We,setFlipSided:Oe,setCullFace:Tt,setLineWidth:ot,setPolygonOffset:Lt,setScissorTest:Nt,activeTexture:Bt,bindTexture:J,unbindTexture:jt,compressedTexImage2D:Ct,compressedTexImage3D:ft,texImage2D:ie,texImage3D:Se,pixelStorei:Ue,getParameter:pe,updateUBOMapping:ue,uniformBlockBinding:Be,texStorage2D:C,texStorage3D:E,texSubImage2D:xe,texSubImage3D:xt,compressedTexSubImage2D:et,compressedTexSubImage3D:st,scissor:ze,viewport:he,reset:Ke}}function Xv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,f=new WeakMap,d=new Set,u,p=new WeakMap,m=new Set,y=new FinalizationRegistry(C=>m.delete(C)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,E){return h?new OffscreenCanvas(C,E):Na("canvas")}function M(C,E,ie){let Se=1,pe=st(C);if((pe.width>ie||pe.height>ie)&&(Se=ie/Math.max(pe.width,pe.height)),Se<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Ue=Math.floor(Se*pe.width),ze=Math.floor(Se*pe.height);u===void 0&&(u=x(Ue,ze));let he=E?x(Ue,ze):u;return he.width=Ue,he.height=ze,he.getContext("2d").drawImage(C,0,0,Ue,ze),mt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Ue+"x"+ze+")."),he}else return"data"in C&&mt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),C;return C}function v(C){return C.type===qn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function _(C){n.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(C,E,ie,Se,pe,Ue=!1){if(C!==null){if(n[C]!==void 0)return n[C];mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ze;Se&&(ze=e.get("EXT_texture_norm16"),ze||mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=E;if(E===n.RED&&(ie===n.FLOAT&&(he=n.R32F),ie===n.HALF_FLOAT&&(he=n.R16F),ie===n.UNSIGNED_BYTE&&(he=n.R8),ie===n.UNSIGNED_SHORT&&ze&&(he=ze.R16_EXT),ie===n.SHORT&&ze&&(he=ze.R16_SNORM_EXT)),E===n.RED_INTEGER&&(ie===n.UNSIGNED_BYTE&&(he=n.R8UI),ie===n.UNSIGNED_SHORT&&(he=n.R16UI),ie===n.UNSIGNED_INT&&(he=n.R32UI),ie===n.BYTE&&(he=n.R8I),ie===n.SHORT&&(he=n.R16I),ie===n.INT&&(he=n.R32I)),E===n.RG&&(ie===n.FLOAT&&(he=n.RG32F),ie===n.HALF_FLOAT&&(he=n.RG16F),ie===n.UNSIGNED_BYTE&&(he=n.RG8),ie===n.UNSIGNED_SHORT&&ze&&(he=ze.RG16_EXT),ie===n.SHORT&&ze&&(he=ze.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(ie===n.UNSIGNED_BYTE&&(he=n.RG8UI),ie===n.UNSIGNED_SHORT&&(he=n.RG16UI),ie===n.UNSIGNED_INT&&(he=n.RG32UI),ie===n.BYTE&&(he=n.RG8I),ie===n.SHORT&&(he=n.RG16I),ie===n.INT&&(he=n.RG32I)),E===n.RGB_INTEGER&&(ie===n.UNSIGNED_BYTE&&(he=n.RGB8UI),ie===n.UNSIGNED_SHORT&&(he=n.RGB16UI),ie===n.UNSIGNED_INT&&(he=n.RGB32UI),ie===n.BYTE&&(he=n.RGB8I),ie===n.SHORT&&(he=n.RGB16I),ie===n.INT&&(he=n.RGB32I)),E===n.RGBA_INTEGER&&(ie===n.UNSIGNED_BYTE&&(he=n.RGBA8UI),ie===n.UNSIGNED_SHORT&&(he=n.RGBA16UI),ie===n.UNSIGNED_INT&&(he=n.RGBA32UI),ie===n.BYTE&&(he=n.RGBA8I),ie===n.SHORT&&(he=n.RGBA16I),ie===n.INT&&(he=n.RGBA32I)),E===n.RGB&&(ie===n.UNSIGNED_SHORT&&ze&&(he=ze.RGB16_EXT),ie===n.SHORT&&ze&&(he=ze.RGB16_SNORM_EXT),ie===n.UNSIGNED_INT_5_9_9_9_REV&&(he=n.RGB9_E5),ie===n.UNSIGNED_INT_10F_11F_11F_REV&&(he=n.R11F_G11F_B10F)),E===n.RGBA){let ue=Ue?Da:Dt.getTransfer(pe);ie===n.FLOAT&&(he=n.RGBA32F),ie===n.HALF_FLOAT&&(he=n.RGBA16F),ie===n.UNSIGNED_BYTE&&(he=ue===Yt?n.SRGB8_ALPHA8:n.RGBA8),ie===n.UNSIGNED_SHORT&&ze&&(he=ze.RGBA16_EXT),ie===n.SHORT&&ze&&(he=ze.RGBA16_SNORM_EXT),ie===n.UNSIGNED_SHORT_4_4_4_4&&(he=n.RGBA4),ie===n.UNSIGNED_SHORT_5_5_5_1&&(he=n.RGB5_A1)}return(he===n.R16F||he===n.R32F||he===n.RG16F||he===n.RG32F||he===n.RGBA16F||he===n.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function g(C,E){let ie;return C?E===null||E===bi||E===rr?ie=n.DEPTH24_STENCIL8:E===qn?ie=n.DEPTH32F_STENCIL8:E===$r&&(ie=n.DEPTH24_STENCIL8,mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===bi||E===rr?ie=n.DEPTH_COMPONENT24:E===qn?ie=n.DEPTH_COMPONENT32F:E===$r&&(ie=n.DEPTH_COMPONENT16),ie}function w(C,E){return v(C)===!0||C.isFramebufferTexture&&C.minFilter!==pn&&C.minFilter!==Xn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function N(C){let E=new WeakRef(C);i.get(C).__ref=E,m.add(E),y.register(C,E,E)}function R(C){let E=i.get(C).__ref;E!==void 0&&(m.delete(E),y.unregister(E))}function B(C){q(C.target)}function $(C){P(C.target)}function q(C){C.removeEventListener("dispose",B),R(C),Q(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&d.delete(C)}function P(C){C.removeEventListener("dispose",$),R(C),se(C)}function k(){for(let C of m){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?P(E):q(E))}m.clear(),d.clear()}function Q(C){let E=i.get(C);if(E.__webglInit===void 0)return;let ie=C.source,Se=p.get(ie);if(Se){let pe=Se[E.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&Z(C),Object.keys(Se).length===0&&p.delete(ie)}i.remove(C)}function Z(C){let E=i.get(C);n.deleteTexture(E.__webglTexture);let ie=C.source,Se=p.get(ie);delete Se[E.__cacheKey],a.memory.textures--}function se(C){let E=i.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let ie=C.depthTexture;if(ie&&ie.renderTarget===C&&q(ie),C.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(E.__webglFramebuffer[pe]))for(let Ue=0;Ue<E.__webglFramebuffer[pe].length;Ue++)n.deleteFramebuffer(E.__webglFramebuffer[pe][Ue]);else n.deleteFramebuffer(E.__webglFramebuffer[pe]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[pe])}else{if(Array.isArray(E.__webglFramebuffer))for(let pe=0;pe<E.__webglFramebuffer.length;pe++)n.deleteFramebuffer(E.__webglFramebuffer[pe]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let pe=0;pe<E.__webglColorRenderbuffer.length;pe++)E.__webglColorRenderbuffer[pe]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[pe]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Se=C.textures;for(let pe=0,Ue=Se.length;pe<Ue;pe++){let ze=i.get(Se[pe]);ze.__webglTexture&&(n.deleteTexture(ze.__webglTexture),a.memory.textures--),i.remove(Se[pe])}i.remove(C)}let H=0;function te(){H=0}function ne(){return H}function ae(C){H=C}function Ie(){let C=H;return C>=s.maxTextures&&mt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,C}function K(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function ye(C,E){let ie=i.get(C);if(C.isVideoTexture&&xt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&ie.__version!==C.version){let Se=C.image;if(Se===null)mt("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)mt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(ie,C,E);return}}else C.isExternalTexture&&(ie.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ie.__webglTexture,n.TEXTURE0+E)}function Pe(C,E){let ie=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&ie.__version!==C.version){Ae(ie,C,E);return}else C.isExternalTexture&&(ie.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ie.__webglTexture,n.TEXTURE0+E)}function Ye(C,E){let ie=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&ie.__version!==C.version){Ae(ie,C,E);return}t.bindTexture(n.TEXTURE_3D,ie.__webglTexture,n.TEXTURE0+E)}function _e(C,E){let ie=i.get(C);if(C.version>0&&ie.__version!==C.version){We(ie,C,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture,n.TEXTURE0+E)}let Me={[Ii]:n.REPEAT,[Ri]:n.CLAMP_TO_EDGE,[Ul]:n.MIRRORED_REPEAT},Wt={[pn]:n.NEAREST,[cc]:n.NEAREST_MIPMAP_NEAREST,[ou]:n.NEAREST_MIPMAP_LINEAR,[Xn]:n.LINEAR,[gd]:n.LINEAR_MIPMAP_NEAREST,[sr]:n.LINEAR_MIPMAP_LINEAR},ve={[yd]:n.NEVER,[gu]:n.ALWAYS,[Md]:n.LESS,[pu]:n.LEQUAL,[Sd]:n.EQUAL,[mu]:n.GEQUAL,[bd]:n.GREATER,[Ed]:n.NOTEQUAL};function $e(C,E){let ie=E.magFilter,Se=E.minFilter;if(E.type===qn&&E.format!==Pi&&E.format!==Bi&&e.has("OES_texture_float_linear")===!1&&((ie!==pn||Se!==pn&&Se!==cc)&&Ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ie=pn,Se=Se!==pn&&Se!==Xn&&E.mipmaps.length>0?cc:pn),n.texParameteri(C,n.TEXTURE_WRAP_S,Me[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Me[E.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Me[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Wt[ie]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Wt[Se]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ve[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===pn||E.minFilter!==ou&&E.minFilter!==sr||E.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let pe=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function yt(C,E){let ie=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",B),N(E));let Se=E.source,pe=p.get(Se);pe===void 0&&(pe={},p.set(Se,pe));let Ue=K(E);if(Ue!==C.__cacheKey){pe[Ue]===void 0&&(pe[Ue]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,ie=!0),pe[Ue].usedTimes++;let ze=pe[C.__cacheKey];ze!==void 0&&(pe[C.__cacheKey].usedTimes--,ze.usedTimes===0&&Z(E)),C.__cacheKey=Ue,C.__webglTexture=pe[Ue].texture}return ie}function de(C,E,ie){return Math.floor(Math.floor(C/ie)/E)}function Le(C,E,ie,Se){let Ue=C.updateRanges;if(Ue.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,ie,Se,E.data);else{Ue.sort((Ke,F)=>Ke.start-F.start);let ze=0;for(let Ke=1;Ke<Ue.length;Ke++){let F=Ue[ze],ce=Ue[Ke],Ee=F.start+F.count,De=de(ce.start,E.width,4),ke=de(F.start,E.width,4);ce.start<=Ee+1&&De===ke&&de(ce.start+ce.count-1,E.width,4)===De?F.count=Math.max(F.count,ce.start+ce.count-F.start):(++ze,Ue[ze]=ce)}Ue.length=ze+1;let he=t.getParameter(n.UNPACK_ROW_LENGTH),ue=t.getParameter(n.UNPACK_SKIP_PIXELS),Be=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let Ke=0,F=Ue.length;Ke<F;Ke++){let ce=Ue[Ke],Ee=Math.floor(ce.start/4),De=Math.ceil(ce.count/4),ke=Ee%E.width,Ge=Math.floor(Ee/E.width),dt=De,Te=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ke),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ge),t.texSubImage2D(n.TEXTURE_2D,0,ke,Ge,dt,Te,ie,Se,E.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,he),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,Be)}}function Ae(C,E,ie){let Se=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Se=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Se=n.TEXTURE_3D);let pe=yt(C,E),Ue=E.source;t.bindTexture(Se,C.__webglTexture,n.TEXTURE0+ie);let ze=i.get(Ue);if(Ue.version!==ze.__version||pe===!0){if(t.activeTexture(n.TEXTURE0+ie),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let Te=Dt.getPrimaries(Dt.workingColorSpace),wt=E.colorSpace===us?null:Dt.getPrimaries(E.colorSpace),it=E.colorSpace===us||Te===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let ue=M(E.image,!1,s.maxTextureSize);ue=et(E,ue);let Be=r.convert(E.format,E.colorSpace),Ke=r.convert(E.type),F=b(E.internalFormat,Be,Ke,E.normalized,E.colorSpace,E.isVideoTexture);$e(Se,E);let ce,Ee=E.mipmaps,De=E.isVideoTexture!==!0,ke=ze.__version===void 0||pe===!0,Ge=Ue.dataReady,dt=w(E,ue);if(E.isDepthTexture)F=g(E.format===Bi,E.type),ke&&(De?t.texStorage2D(n.TEXTURE_2D,1,F,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,F,ue.width,ue.height,0,Be,Ke,null));else if(E.isDataTexture)if(Ee.length>0){De&&ke&&t.texStorage2D(n.TEXTURE_2D,dt,F,Ee[0].width,Ee[0].height);for(let Te=0,wt=Ee.length;Te<wt;Te++)ce=Ee[Te],De?Ge&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,ce.width,ce.height,Be,Ke,ce.data):t.texImage2D(n.TEXTURE_2D,Te,F,ce.width,ce.height,0,Be,Ke,ce.data);E.generateMipmaps=!1}else De?(ke&&t.texStorage2D(n.TEXTURE_2D,dt,F,ue.width,ue.height),Ge&&Le(E,ue,Be,Ke)):t.texImage2D(n.TEXTURE_2D,0,F,ue.width,ue.height,0,Be,Ke,ue.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){De&&ke&&t.texStorage3D(n.TEXTURE_2D_ARRAY,dt,F,Ee[0].width,Ee[0].height,ue.depth);for(let Te=0,wt=Ee.length;Te<wt;Te++)if(ce=Ee[Te],E.format!==Ei)if(Be!==null)if(De){if(Ge)if(E.layerUpdates.size>0){let it=wu(ce.width,ce.height,E.format,E.type);for(let Fe of E.layerUpdates){let At=ce.data.subarray(Fe*it/ce.data.BYTES_PER_ELEMENT,(Fe+1)*it/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,Fe,ce.width,ce.height,1,Be,At)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,ce.width,ce.height,ue.depth,Be,ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Te,F,ce.width,ce.height,ue.depth,0,ce.data,0,0);else mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?Ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,ce.width,ce.height,ue.depth,Be,Ke,ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Te,F,ce.width,ce.height,ue.depth,0,Be,Ke,ce.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{De&&ke&&t.texStorage2D(n.TEXTURE_2D,dt,F,Ee[0].width,Ee[0].height);for(let Te=0,wt=Ee.length;Te<wt;Te++)ce=Ee[Te],E.format!==Ei?Be!==null?De?Ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,Te,0,0,ce.width,ce.height,Be,ce.data):t.compressedTexImage2D(n.TEXTURE_2D,Te,F,ce.width,ce.height,0,ce.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?Ge&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,ce.width,ce.height,Be,Ke,ce.data):t.texImage2D(n.TEXTURE_2D,Te,F,ce.width,ce.height,0,Be,Ke,ce.data)}else if(E.isDataArrayTexture)if(De){if(ke&&t.texStorage3D(n.TEXTURE_2D_ARRAY,dt,F,ue.width,ue.height,ue.depth),Ge)if(E.layerUpdates.size>0){let Te=wu(ue.width,ue.height,E.format,E.type);for(let wt of E.layerUpdates){let it=ue.data.subarray(wt*Te/ue.data.BYTES_PER_ELEMENT,(wt+1)*Te/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,wt,ue.width,ue.height,1,Be,Ke,it)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Be,Ke,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,F,ue.width,ue.height,ue.depth,0,Be,Ke,ue.data);else if(E.isData3DTexture)De?(ke&&t.texStorage3D(n.TEXTURE_3D,dt,F,ue.width,ue.height,ue.depth),Ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Be,Ke,ue.data)):t.texImage3D(n.TEXTURE_3D,0,F,ue.width,ue.height,ue.depth,0,Be,Ke,ue.data);else if(E.isFramebufferTexture){if(ke)if(De)t.texStorage2D(n.TEXTURE_2D,dt,F,ue.width,ue.height);else{let Te=ue.width,wt=ue.height;for(let it=0;it<dt;it++)t.texImage2D(n.TEXTURE_2D,it,F,Te,wt,0,Be,Ke,null),Te>>=1,wt>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Te=n.canvas;if(Te.getAttribute("content")!=="drawable"&&Te.setAttribute("content","drawable"),ue.hasAttribute("drawable")||ue.setAttribute("drawable",""),ue.parentNode!==Te){Te.appendChild(ue),d.add(E),Te.onpaint=At=>{let _n=At.changedElements;for(let Jn of d)_n.includes(Jn.image)&&(Jn.needsUpdate=!0)},Te.requestPaint();return}let wt;try{wt=Te.getElementImageDefaultSize(ue)}catch(At){if(At.name!=="InvalidStateError")throw At;Te.requestPaint();return}let it=Math.ceil(wt.width),Fe=Math.ceil(wt.height);if(it===0||Fe===0)return;(ke||C.__width!==it||C.__height!==Fe)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,it,Fe,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=it,C.__height=Fe),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ue,{width:it,height:Fe}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(De&&ke){let Te=st(Ee[0]);t.texStorage2D(n.TEXTURE_2D,dt,F,Te.width,Te.height)}for(let Te=0,wt=Ee.length;Te<wt;Te++)ce=Ee[Te],De?Ge&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,Be,Ke,ce):t.texImage2D(n.TEXTURE_2D,Te,F,Be,Ke,ce);E.generateMipmaps=!1}else if(De){if(ke){let Te=st(ue);t.texStorage2D(n.TEXTURE_2D,dt,F,Te.width,Te.height)}Ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Be,Ke,ue)}else t.texImage2D(n.TEXTURE_2D,0,F,Be,Ke,ue);v(E)&&E.mipmapsAutoUpdate===!0&&_(Se),ze.__version=Ue.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function We(C,E,ie){if(E.image.length!==6)return;let Se=yt(C,E),pe=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+ie);let Ue=i.get(pe);if(pe.version!==Ue.__version||Se===!0){t.activeTexture(n.TEXTURE0+ie);let ze=Dt.getPrimaries(Dt.workingColorSpace),he=E.colorSpace===us?null:Dt.getPrimaries(E.colorSpace),ue=E.colorSpace===us||ze===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Be=E.isCompressedTexture||E.image[0].isCompressedTexture,Ke=E.image[0]&&E.image[0].isDataTexture,F=[];for(let Fe=0;Fe<6;Fe++)!Be&&!Ke?F[Fe]=M(E.image[Fe],!0,s.maxCubemapSize):F[Fe]=Ke?E.image[Fe].image:E.image[Fe],F[Fe]=et(E,F[Fe]);let ce=F[0],Ee=r.convert(E.format,E.colorSpace),De=r.convert(E.type),ke=b(E.internalFormat,Ee,De,E.normalized,E.colorSpace),Ge=E.isVideoTexture!==!0,dt=Ue.__version===void 0||Se===!0,Te=pe.dataReady,wt=w(E,ce);$e(n.TEXTURE_CUBE_MAP,E);let it;if(E.isDepthTexture){if(ke=g(E.format===Bi,E.type),dt)if(Ge)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ke,ce.width,ce.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,ke,ce.width,ce.height,0,Ee,De,null)}else if(Be){Ge&&dt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,wt,ke,ce.width,ce.height);for(let Fe=0;Fe<6;Fe++){it=F[Fe].mipmaps;for(let At=0;At<it.length;At++){let _n=it[At];E.format!==Ei?Ee!==null?Ge?Te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At,0,0,_n.width,_n.height,Ee,_n.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At,ke,_n.width,_n.height,0,_n.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At,0,0,_n.width,_n.height,Ee,De,_n.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At,ke,_n.width,_n.height,0,Ee,De,_n.data)}}}else{if(it=E.mipmaps,Ge&&dt){it.length>0&&wt++;let Fe=st(F[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,wt,ke,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(Ke){Ge?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,F[Fe].width,F[Fe].height,Ee,De,F[Fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,ke,F[Fe].width,F[Fe].height,0,Ee,De,F[Fe].data);for(let At=0;At<it.length;At++){let Jn=it[At].image[Fe].image;Ge?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At+1,0,0,Jn.width,Jn.height,Ee,De,Jn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At+1,ke,Jn.width,Jn.height,0,Ee,De,Jn.data)}}else{Ge?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,Ee,De,F[Fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,ke,Ee,De,F[Fe]);for(let At=0;At<it.length;At++){let _n=it[At];Ge?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At+1,0,0,Ee,De,_n.image[Fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At+1,ke,Ee,De,_n.image[Fe])}}}v(E)&&E.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),Ue.__version=pe.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Oe(C,E,ie,Se,pe,Ue){let ze=r.convert(ie.format,ie.colorSpace),he=r.convert(ie.type),ue=b(ie.internalFormat,ze,he,ie.normalized,ie.colorSpace),Be=i.get(E),Ke=i.get(ie);if(Ke.__renderTarget=E,!Be.__hasExternalTextures){let F=Math.max(1,E.width>>Ue),ce=Math.max(1,E.height>>Ue);pe===n.TEXTURE_3D||pe===n.TEXTURE_2D_ARRAY?t.texImage3D(pe,Ue,ue,F,ce,E.depth,0,ze,he,null):t.texImage2D(pe,Ue,ue,F,ce,0,ze,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),xe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,pe,Ke.__webglTexture,0,ft(E)):(pe===n.TEXTURE_2D||pe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Se,pe,Ke.__webglTexture,Ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(C,E,ie){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){let Se=E.depthTexture,pe=Se&&Se.isDepthTexture?Se.type:null,Ue=g(E.stencilBuffer,pe),ze=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(E),Ue,E.width,E.height):ie?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(E),Ue,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ue,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ze,n.RENDERBUFFER,C)}else{let Se=E.textures;for(let pe=0;pe<Se.length;pe++){let Ue=Se[pe],ze=r.convert(Ue.format,Ue.colorSpace),he=r.convert(Ue.type),ue=b(Ue.internalFormat,ze,he,Ue.normalized,Ue.colorSpace);xe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(E),ue,E.width,E.height):ie?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(E),ue,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ue,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ot(C,E,ie){let Se=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=i.get(E.depthTexture);pe.__renderTarget=E;let Ue=Se?E.depthTexture.image[0]:E.depthTexture.image;(!pe.__webglTexture||Ue.width!==E.width||Ue.height!==E.height)&&(Ue.width=E.width,Ue.height=E.height,E.depthTexture.needsUpdate=!0),Se?_e(E.depthTexture,0):ye(E.depthTexture,0);let ze=pe.__webglTexture,he=ft(E),ue=Se?n.TEXTURE_CUBE_MAP_POSITIVE_X+ie:n.TEXTURE_2D,Be=E.depthTexture.format===Bi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Pi)xe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Be,ue,ze,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,Be,ue,ze,0);else if(E.depthTexture.format===Bi)xe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Be,ue,ze,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,Be,ue,ze,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Lt(C){let E=i.get(C),ie=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let Se=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Se){let pe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Se.removeEventListener("dispose",pe)};Se.addEventListener("dispose",pe),E.__depthDisposeCallback=pe}E.__boundDepthTexture=Se}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(ie)for(let Se=0;Se<6;Se++)ot(E.__webglFramebuffer[Se],C,Se);else C.texture.mipmaps.length>0?ot(E.__webglFramebuffer[0],C,0):ot(E.__webglFramebuffer,C,0);else if(ie){E.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[Se]),E.__webglDepthbuffer[Se]===void 0)E.__webglDepthbuffer[Se]=n.createRenderbuffer(),Tt(E.__webglDepthbuffer[Se],C,!1);else{let pe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=E.__webglDepthbuffer[Se];n.bindRenderbuffer(n.RENDERBUFFER,Ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,Ue)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Tt(E.__webglDepthbuffer,C,!1);else{let pe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,Ue)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(C,E,ie){let Se=i.get(C);E!==void 0&&Oe(Se.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ie!==void 0&&Lt(C)}function Bt(C){let E=C.texture,ie=i.get(C),Se=i.get(E);C.addEventListener("dispose",$),N(C);let pe=C.textures,Ue=C.isWebGLCubeRenderTarget===!0,ze=pe.length>1;if(ze||(Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture()),Se.__version=E.version,a.memory.textures++),Ue){ie.__webglFramebuffer=[];for(let he=0;he<6;he++)if(E.mipmaps.length>0){ie.__webglFramebuffer[he]=[];for(let ue=0;ue<E.mipmaps.length;ue++)ie.__webglFramebuffer[he][ue]=n.createFramebuffer()}else ie.__webglFramebuffer[he]=n.createFramebuffer()}else{if(E.mipmaps.length>0){ie.__webglFramebuffer=[];for(let he=0;he<E.mipmaps.length;he++)ie.__webglFramebuffer[he]=n.createFramebuffer()}else ie.__webglFramebuffer=n.createFramebuffer();if(ze)for(let he=0,ue=pe.length;he<ue;he++){let Be=i.get(pe[he]);Be.__webglTexture===void 0&&(Be.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&xe(C)===!1){ie.__webglMultisampledFramebuffer=n.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let he=0;he<pe.length;he++){let ue=pe[he];ie.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ie.__webglColorRenderbuffer[he]);let Be=r.convert(ue.format,ue.colorSpace),Ke=r.convert(ue.type),F=b(ue.internalFormat,Be,Ke,ue.normalized,ue.colorSpace,C.isXRRenderTarget===!0),ce=ft(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,F,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,ie.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(ie.__webglDepthRenderbuffer=n.createRenderbuffer(),Tt(ie.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ue){t.bindTexture(n.TEXTURE_CUBE_MAP,Se.__webglTexture),$e(n.TEXTURE_CUBE_MAP,E);for(let he=0;he<6;he++)if(E.mipmaps.length>0)for(let ue=0;ue<E.mipmaps.length;ue++)Oe(ie.__webglFramebuffer[he][ue],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ue);else Oe(ie.__webglFramebuffer[he],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);v(E)?_(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ze){for(let he=0,ue=pe.length;he<ue;he++){let Be=pe[he],Ke=i.get(Be),F=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(F=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,Ke.__webglTexture),$e(F,Be),Oe(ie.__webglFramebuffer,C,Be,n.COLOR_ATTACHMENT0+he,F,0),v(Be)&&_(F)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(he=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,Se.__webglTexture),$e(he,E),E.mipmaps.length>0)for(let ue=0;ue<E.mipmaps.length;ue++)Oe(ie.__webglFramebuffer[ue],C,E,n.COLOR_ATTACHMENT0,he,ue);else Oe(ie.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,he,0);v(E)?_(he):E.mipmaps.length>0&&n.texParameteri(he,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Lt(C)}function J(C){let E=C.textures;for(let ie=0,Se=E.length;ie<Se;ie++){let pe=E[ie];if(v(pe)&&pe.mipmapsAutoUpdate===!0){let Ue=A(C),ze=i.get(pe).__webglTexture;t.bindTexture(Ue,ze),_(Ue),t.unbindTexture()}}}let jt=[];function Ct(C){if(C.samples>0){if(xe(C)===!1){let E=C.textures,ie=C.width,Se=C.height,pe=n.COLOR_BUFFER_BIT,Ue=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ze=i.get(C),he=E.length>1;if(he)for(let Be=0;Be<E.length;Be++)t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Be=0;Be<E.length;Be++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(pe|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(pe|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ze.__webglColorRenderbuffer[Be]);let Ke=i.get(E[Be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ke,0)}n.blitFramebuffer(0,0,ie,Se,0,0,ie,Se,pe,n.NEAREST),l===!0&&(jt.length=0,jt.push(n.COLOR_ATTACHMENT0+Be),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&jt.push(Ue),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,jt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let Be=0;Be<E.length;Be++){t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,ze.__webglColorRenderbuffer[Be]);let Ke=i.get(E[Be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,Ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function ft(C){return Math.min(s.maxSamples,C.samples)}function xe(C){let E=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function xt(C){let E=a.render.frame;f.get(C)!==E&&(f.set(C,E),C.update())}function et(C,E){let ie=C.colorSpace,Se=C.format,pe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||ie!==La&&ie!==us&&(Dt.getTransfer(ie)===Yt?(Se!==Ei||pe!==Kn)&&mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):vt("WebGLTextures: Unsupported texture color space:",ie)),E}function st(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ie,this.resetTextureUnits=te,this.getTextureUnits=ne,this.setTextureUnits=ae,this.setTexture2D=ye,this.setTexture2DArray=Pe,this.setTexture3D=Ye,this.setTextureCube=_e,this.rebindTextures=Nt,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=xe,this.dispose=k}function qv(n,e){function t(i,s=us){let r,a=Dt.getTransfer(s);if(i===Kn)return n.UNSIGNED_BYTE;if(i===uc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===fc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===uu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===lu)return n.BYTE;if(i===cu)return n.SHORT;if(i===$r)return n.UNSIGNED_SHORT;if(i===hc)return n.INT;if(i===bi)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===yn)return n.HALF_FLOAT;if(i===fu)return n.ALPHA;if(i===du)return n.RGB;if(i===Ei)return n.RGBA;if(i===Pi)return n.DEPTH_COMPONENT;if(i===Bi)return n.DEPTH_STENCIL;if(i===dc)return n.RED;if(i===pc)return n.RED_INTEGER;if(i===Cs)return n.RG;if(i===mc)return n.RG_INTEGER;if(i===gc)return n.RGBA_INTEGER;if(i===xo||i===_o||i===vo||i===yo)if(a===Yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xc||i===_c||i===vc||i===yc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mc||i===Sc||i===bc||i===Ec||i===Tc||i===Mo||i===wc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Mc||i===Sc)return a===Yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ec)return r.COMPRESSED_R11_EAC;if(i===Tc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Mo)return r.COMPRESSED_RG11_EAC;if(i===wc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ac||i===Rc||i===Cc||i===Ic||i===Pc||i===Lc||i===Dc||i===Nc||i===Uc||i===Fc||i===Oc||i===Bc||i===zc||i===Hc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ac)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Cc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ic)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kc||i===Gc||i===Vc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===kc)return a===Yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wc||i===Xc||i===So||i===qc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===So)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zv=`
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

}`,Fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ya(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new nn({vertexShader:Yv,fragmentShader:Zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Jt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ou=class extends Li{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,d=null,u=null,p=null,m=null,y=typeof XRWebGLBinding<"u",h=new Fu,x={},M=t.getContextAttributes(),v=null,_=null,A=[],b=[],g=new me,w=null,N=null,R=new En;R.viewport=new en;let B=new En;B.viewport=new en;let $=[R,B],q=new lc,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ye=A[K];return ye===void 0&&(ye=new Fr,A[K]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(K){let ye=A[K];return ye===void 0&&(ye=new Fr,A[K]=ye),ye.getGripSpace()},this.getHand=function(K){let ye=A[K];return ye===void 0&&(ye=new Fr,A[K]=ye),ye.getHandSpace()};function Q(K){let ye=b.indexOf(K.inputSource);if(ye===-1)return;let Pe=A[ye];Pe!==void 0&&(Pe.update(K.inputSource,K.frame,c||a),Pe.dispatchEvent({type:K.type,data:K.inputSource}))}function Z(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",se);for(let K=0;K<A.length;K++){let ye=b[K];ye!==null&&(b[K]=null,A[K].disconnect(ye))}P=null,k=null,h.reset();for(let K in x)delete x[K];if(e.setRenderTarget(v),p=null,u=null,d=null,s=null,_=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(g.width,g.height,!1),N!==null){let K=N.camera;K.fov=N.fov,K.zoom=N.zoom,K.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",se),M.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,Ye=null,_e=null;M.depth&&(_e=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=M.stencil?Bi:Pi,Ye=M.stencil?rr:bi);let Me={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Me),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new mn(u.textureWidth,u.textureHeight,{format:Ei,type:Kn,depthTexture:new as(u.textureWidth,u.textureHeight,Ye,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Pe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Pe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new mn(p.framebufferWidth,p.framebufferHeight,{format:Ei,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function se(K){for(let ye=0;ye<K.removed.length;ye++){let Pe=K.removed[ye],Ye=b.indexOf(Pe);Ye>=0&&(b[Ye]=null,A[Ye].disconnect(Pe))}for(let ye=0;ye<K.added.length;ye++){let Pe=K.added[ye],Ye=b.indexOf(Pe);if(Ye===-1){for(let Me=0;Me<A.length;Me++)if(Me>=b.length){b.push(Pe),Ye=Me;break}else if(b[Me]===null){b[Me]=Pe,Ye=Me;break}if(Ye===-1)break}let _e=A[Ye];_e&&_e.connect(Pe)}}function H(K,ye){ye===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ye.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ye=K.near,Pe=K.far;h.texture!==null&&(h.depthNear>0&&(ye=h.depthNear),h.depthFar>0&&(Pe=h.depthFar)),q.near=B.near=R.near=ye,q.far=B.far=R.far=Pe,(P!==q.near||k!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),P=q.near,k=q.far),q.layers.mask=K.layers.mask|6,R.layers.mask=q.layers.mask&-5,B.layers.mask=q.layers.mask&-3;let Ye=K.parent,_e=q.cameras;H(q,Ye);for(let Me=0;Me<_e.length;Me++)H(_e[Me],Ye);q.projectionMatrix.copy(R.projectionMatrix),q.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&K.isPerspectiveCamera&&(N={camera:K,fov:K.fov,zoom:K.zoom}),te(K,q,Ye)};function te(K,ye,Pe){Pe===null?K.matrix.copy(ye.matrixWorld):(K.matrix.copy(Pe.matrixWorld),K.matrix.invert(),K.matrix.multiply(ye.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ye.projectionMatrix),K.projectionMatrixInverse.copy(ye.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Nr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(q)},this.getCameraTexture=function(K){return x[K]};let ne=null;function ae(K,ye){if(f=ye.getViewerPose(c||a),m=ye,f!==null){let Pe=f.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Ye=!1;Pe.length!==q.cameras.length&&(q.cameras.length=0,Ye=!0);for(let ve=0;ve<Pe.length;ve++){let $e=Pe[ve],yt=null;if(p!==null)yt=p.getViewport($e);else{let Le=d.getViewSubImage(u,$e);yt=Le.viewport,ve===0&&(e.setRenderTargetTextures(_,Le.colorTexture,Le.depthStencilTexture),e.setRenderTarget(_))}let de=$[ve];de===void 0&&(de=new En,de.layers.enable(ve),de.viewport=new en,$[ve]=de),de.matrix.fromArray($e.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray($e.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(yt.x,yt.y,yt.width,yt.height),ve===0&&(q.matrix.copy(de.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Ye===!0&&q.cameras.push(de)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let ve=d.getDepthInformation(Pe[0]);ve&&ve.isValid&&ve.texture&&h.init(ve,s.renderState)}if(_e&&_e.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let ve=0;ve<Pe.length;ve++){let $e=Pe[ve].camera;if($e){let yt=x[$e];yt||(yt=new Ya,x[$e]=yt);let de=d.getCameraImage($e);yt.sourceTexture=de}}}}for(let Pe=0;Pe<A.length;Pe++){let Ye=b[Pe],_e=A[Pe];Ye!==null&&_e!==void 0&&_e.update(Ye,ye,c||a)}ne&&ne(K,ye),ye.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ye}),m=null}let Ie=new sp;Ie.setAnimationLoop(ae),this.setAnimationLoop=function(K){ne=K},this.dispose=function(){}}},Jv=new Xt,pp=new Et;pp.set(-1,0,0,0,1,0,0,0,1);function $v(n,e){function t(h,x){h.matrixAutoUpdate===!0&&h.updateMatrix(),x.value.copy(h.matrix)}function i(h,x){x.color.getRGB(h.fogColor.value,bu(n)),x.isFog?(h.fogNear.value=x.near,h.fogFar.value=x.far):x.isFogExp2&&(h.fogDensity.value=x.density)}function s(h,x,M,v,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(h,x):x.isMeshLambertMaterial?(r(h,x),x.envMap&&(h.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(h,x),d(h,x)):x.isMeshPhongMaterial?(r(h,x),f(h,x),x.envMap&&(h.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(h,x),u(h,x),x.isMeshPhysicalMaterial&&p(h,x,_)):x.isMeshMatcapMaterial?(r(h,x),m(h,x)):x.isMeshDepthMaterial?r(h,x):x.isMeshDistanceMaterial?(r(h,x),y(h,x)):x.isMeshNormalMaterial?r(h,x):x.isLineBasicMaterial?(a(h,x),x.isLineDashedMaterial&&o(h,x)):x.isPointsMaterial?l(h,x,M,v):x.isSpriteMaterial?c(h,x):x.isShadowMaterial?(h.color.value.copy(x.color),h.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(h,x){h.opacity.value=x.opacity,x.color&&h.diffuse.value.copy(x.color),x.emissive&&h.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(h.map.value=x.map,t(x.map,h.mapTransform)),x.alphaMap&&(h.alphaMap.value=x.alphaMap,t(x.alphaMap,h.alphaMapTransform)),x.bumpMap&&(h.bumpMap.value=x.bumpMap,t(x.bumpMap,h.bumpMapTransform),h.bumpScale.value=x.bumpScale,x.side===Pn&&(h.bumpScale.value*=-1)),x.normalMap&&(h.normalMap.value=x.normalMap,t(x.normalMap,h.normalMapTransform),h.normalScale.value.copy(x.normalScale),x.side===Pn&&h.normalScale.value.negate()),x.displacementMap&&(h.displacementMap.value=x.displacementMap,t(x.displacementMap,h.displacementMapTransform),h.displacementScale.value=x.displacementScale,h.displacementBias.value=x.displacementBias),x.emissiveMap&&(h.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,h.emissiveMapTransform)),x.specularMap&&(h.specularMap.value=x.specularMap,t(x.specularMap,h.specularMapTransform)),x.alphaTest>0&&(h.alphaTest.value=x.alphaTest);let M=e.get(x),v=M.envMap,_=M.envMapRotation;v&&(h.envMap.value=v,h.envMapRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(pp),h.reflectivity.value=x.reflectivity,h.ior.value=x.ior,h.refractionRatio.value=x.refractionRatio),x.lightMap&&(h.lightMap.value=x.lightMap,h.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,h.lightMapTransform)),x.aoMap&&(h.aoMap.value=x.aoMap,h.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,h.aoMapTransform))}function a(h,x){h.diffuse.value.copy(x.color),h.opacity.value=x.opacity,x.map&&(h.map.value=x.map,t(x.map,h.mapTransform))}function o(h,x){h.dashSize.value=x.dashSize,h.totalSize.value=x.dashSize+x.gapSize,h.scale.value=x.scale}function l(h,x,M,v){h.diffuse.value.copy(x.color),h.opacity.value=x.opacity,h.size.value=x.size*M,h.scale.value=v*.5,x.map&&(h.map.value=x.map,t(x.map,h.uvTransform)),x.alphaMap&&(h.alphaMap.value=x.alphaMap,t(x.alphaMap,h.alphaMapTransform)),x.alphaTest>0&&(h.alphaTest.value=x.alphaTest)}function c(h,x){h.diffuse.value.copy(x.color),h.opacity.value=x.opacity,h.rotation.value=x.rotation,x.map&&(h.map.value=x.map,t(x.map,h.mapTransform)),x.alphaMap&&(h.alphaMap.value=x.alphaMap,t(x.alphaMap,h.alphaMapTransform)),x.alphaTest>0&&(h.alphaTest.value=x.alphaTest)}function f(h,x){h.specular.value.copy(x.specular),h.shininess.value=Math.max(x.shininess,1e-4)}function d(h,x){x.gradientMap&&(h.gradientMap.value=x.gradientMap)}function u(h,x){h.metalness.value=x.metalness,x.metalnessMap&&(h.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,h.metalnessMapTransform)),h.roughness.value=x.roughness,x.roughnessMap&&(h.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,h.roughnessMapTransform)),x.envMap&&(h.envMapIntensity.value=x.envMapIntensity)}function p(h,x,M){h.ior.value=x.ior,x.diffuseRoughness>0&&(h.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),x.sheen>0&&(h.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),h.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(h.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,h.sheenColorMapTransform)),x.sheenRoughnessMap&&(h.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,h.sheenRoughnessMapTransform))),x.clearcoat>0&&(h.clearcoat.value=x.clearcoat,h.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(h.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,h.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(h.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Pn&&h.clearcoatNormalScale.value.negate())),x.dispersion>0&&(h.dispersion.value=x.dispersion),x.retroreflectivity>0&&(h.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(h.iridescence.value=x.iridescence,h.iridescenceIOR.value=x.iridescenceIOR,h.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(h.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,h.iridescenceMapTransform)),x.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),x.transmission>0&&(h.transmission.value=x.transmission,h.transmissionSamplerMap.value=M.texture,h.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(h.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,h.transmissionMapTransform)),h.thickness.value=x.thickness,x.thicknessMap&&(h.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=x.attenuationDistance,h.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(h.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(h.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=x.specularIntensity,h.specularColor.value.copy(x.specularColor),x.specularColorMap&&(h.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,h.specularColorMapTransform)),x.specularIntensityMap&&(h.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,h.specularIntensityMapTransform))}function m(h,x){x.matcap&&(h.matcap.value=x.matcap)}function y(h,x){let M=e.get(x).light;h.referencePosition.value.setFromMatrixPosition(M.matrixWorld),h.nearDistance.value=M.shadow.camera.near,h.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Kv(n,e,t,i){let s={},r={};function a(M,v){let _=v.program;i.uniformBlockBinding(M,_,s[M.id])}function o(M,v){let _=s[M.id];_===void 0&&(m(M),_=l(M),s[M.id]=_,M.addEventListener("dispose",h));let A=v.program;i.updateUBOMapping(M,A);let b=e.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let v=n.createBuffer(),_=M.__size,A=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,_,A),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function c(M){let v=s[M.id],_=M.uniforms,A=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let b=0,g=_.length;b<g;b++){let w=_[b];if(Array.isArray(w))for(let N=0,R=w.length;N<R;N++)f(w[N],b,N,A);else f(w,b,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,v,_,A){if(u(M,v,_,A)===!0){let b=M.__offset,g=M.value;if(Array.isArray(g)){let w=0;for(let N=0;N<g.length;N++){let R=g[N],B=y(R,!0);d(R,M.__data,w),w+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,M.__data)}}function d(M,v,_){typeof M=="number"||typeof M=="boolean"?v[_]=M:M.isMatrix3?(v[_]=M.elements[0],v[_+1]=M.elements[1],v[_+2]=M.elements[2],v[_+3]=0,v[_+4]=M.elements[3],v[_+5]=M.elements[4],v[_+6]=M.elements[5],v[_+7]=0,v[_+8]=M.elements[6],v[_+9]=M.elements[7],v[_+10]=M.elements[8],v[_+11]=0):ArrayBuffer.isView(M)?v.set(M.subarray(0,v.length-_),_):M.toArray(v,_)}function u(M,v,_,A){let b=M.value,g=v+"_"+_;if(Array.isArray(b)){A[g]===void 0&&(A[g]=[]);let w=A[g],N=!1;for(let R=0;R<b.length;R++)p(b[R],w,R)===!0&&(N=!0);return N}return p(b,A,g)}function p(M,v,_){if(v[_]===void 0)return typeof M=="number"||typeof M=="boolean"?v[_]=M:ArrayBuffer.isView(M)?v[_]=M.slice():v[_]=M.clone(),!0;{let A=v[_];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return v[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function m(M){let v=M.uniforms,_=0,A=16;for(let g=0,w=v.length;g<w;g++){let N=Array.isArray(v[g])?v[g]:[v[g]];for(let R=0,B=N.length;R<B;R++){let $=N[R],q=Array.isArray($.value)?$.value:[$.value],P=Array.isArray(v[g])||Array.isArray($.value),k=_;for(let Z=0,se=q.length;Z<se;Z++){let H=q[Z],te=y(H,P),ne=_%A,ae=ne%te.boundary,Ie=ne+ae;_+=ae,Ie!==0&&A-Ie<te.storage&&(_+=A-Ie),Z===0&&(k=_),_+=te.storage}let Q=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new Q((_-k)/Float32Array.BYTES_PER_ELEMENT),$.__offset=k}}let b=_%A;return b>0&&(_+=A-b),M.__size=_,M.__cache={},this}function y(M,v){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):mt("WebGLRenderer: Unsupported uniform value type.",M),v===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function h(M){let v=M.target;v.removeEventListener("dispose",h),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function x(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:x}}var Qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function jv(){return zi===null&&(zi=new ka(Qv,16,16,Cs,yn),zi.name="DFG_LUT",zi.minFilter=Xn,zi.magFilter=Xn,zi.wrapS=Ri,zi.wrapT=Ri,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var eh=class{constructor(e={}){let{canvas:t=Td(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Kn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let y=p,h=new Set([gc,mc,pc]),x=new Set([Kn,bi,$r,rr,uc,fc]),M=new Uint32Array(4),v=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,g=[],w=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,B=!1,$=null,q=null,P=null,k=null;this._outputColorSpace=un;let Q=0,Z=0,se=null,H=-1,te=null,ne=new en,ae=new en,Ie=null,K=new Ve(0),ye=0,Pe=t.width,Ye=t.height,_e=1,Me=null,Wt=null,ve=new en(0,0,Pe,Ye),$e=new en(0,0,Pe,Ye),yt=!1,de=new Ms,Le=new Hl,Ae=!1,We=!1,Oe=new Xt,Tt=new U,ot=new en,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nt=!1;function Bt(){return se===null?_e:1}let J=i;function jt(S,L){return t.getContext(S,L)}let Ct,ft,xe,xt,et,st,C,E,ie,Se,pe,Ue,ze,he,ue,Be,Ke,F,ce,Ee,De,ke,Ge;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",wt,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),J===null){let L="webgl2";if(J=jt(L,S),J===null)throw jt(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(S){throw t.removeEventListener("webglcontextlost",wt,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),vt("WebGLRenderer: "+S.message),S}function dt(){Ct=new h_(J),Ct.init(),De=new qv(J,Ct),ft=new jx(J,Ct,e,De),xe=new Wv(J,Ct),ft.reversedDepthBuffer&&u&&xe.buffers.depth.setReversed(!0),q=J.createFramebuffer(),P=J.createFramebuffer(),k=J.createFramebuffer(),xt=new d_(J),et=new Iv,st=new Xv(J,Ct,xe,et,ft,De,xt),C=new c_(R),E=new f0(J),ke=new Kx(J,E),ie=new u_(J,E,xt,ke),Se=new m_(J,ie,E,ke,xt),F=new p_(J,ft,st),ue=new e_(et),pe=new Cv(R,C,Ct,ft,ke,ue),Ue=new $v(R,et),ze=new Lv,he=new Bv(Ct),Ke=new $x(R,C,xe,Se,m,l),Be=new Vv(R,Se,ft),Ge=new Kv(J,xt,ft,xe),ce=new Qx(J,Ct,xt),Ee=new f_(J,Ct,xt),xt.programs=pe.programs,R.capabilities=ft,R.extensions=Ct,R.properties=et,R.renderLists=ze,R.shadowMap=Be,R.state=xe,R.info=xt}y!==Kn&&(N=new x_(y,t.width,t.height,o,s,r));let Te=new Ou(R,J);this.xr=Te,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let S=Ct.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ct.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(S){S===void 0||S===_e||(_e=S,this.setSize(Pe,Ye,!1))},this.getSize=function(S){return S.set(Pe,Ye)},this.setSize=function(S,L,O=!0){if(Te.isPresenting){mt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=S,Ye=L,t.width=Math.floor(S*_e),t.height=Math.floor(L*_e),O===!0&&(t.style.width=S+"px",t.style.height=L+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,S,L)},this.getDrawingBufferSize=function(S){return S.set(Pe*_e,Ye*_e).floor()},this.setDrawingBufferSize=function(S,L,O){Pe=S,Ye=L,_e=O,t.width=Math.floor(S*O),t.height=Math.floor(L*O),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,S,L)},this.setEffects=function(S){if(y===Kn){vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let L=0;L<S.length;L++)if(S[L].isOutputPass===!0){mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ne)},this.getViewport=function(S){return S.copy(ve)},this.setViewport=function(S,L,O,W){S.isVector4?ve.set(S.x,S.y,S.z,S.w):ve.set(S,L,O,W),xe.viewport(ne.copy(ve).multiplyScalar(Bt()).round())},this.getScissor=function(S){return S.copy($e)},this.setScissor=function(S,L,O,W){S.isVector4?$e.set(S.x,S.y,S.z,S.w):$e.set(S,L,O,W),xe.scissor(ae.copy($e).multiplyScalar(Bt()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(S){xe.setScissorTest(yt=S)},this.setOpaqueSort=function(S){Me=S},this.setTransparentSort=function(S){Wt=S},this.getClearColor=function(S){return S.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(S=!0,L=!0,O=!0){let W=0;if(S){let X=!1;if(se!==null){let we=se.texture.format;X=h.has(we)}if(X){let we=se.texture.type,Xe=x.has(we),Re=Ke.getClearColor(),He=Ke.getClearAlpha(),Qe=Re.r,lt=Re.g,Mt=Re.b;Xe?(M[0]=Qe,M[1]=lt,M[2]=Mt,M[3]=He,J.clearBufferuiv(J.COLOR,0,M)):(v[0]=Qe,v[1]=lt,v[2]=Mt,v[3]=He,J.clearBufferiv(J.COLOR,0,v))}else W|=J.COLOR_BUFFER_BIT}L&&(W|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),O&&(W|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&J.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),$=S},this.dispose=function(){t.removeEventListener("webglcontextlost",wt,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),N!==null&&N.dispose(),Ke.dispose(),ze.dispose(),he.dispose(),st.dispose(),et.dispose(),C.dispose(),Se.dispose(),ie.dispose(),ke.dispose(),Ge.dispose(),pe.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",pa),Te.removeEventListener("sessionend",Vo),Ki.stop()};function wt(S){S.preventDefault(),Ua("WebGLRenderer: Context Lost."),B=!0}function it(){Ua("WebGLRenderer: Context Restored."),B=!1;let S=xt.autoReset,L=Be.enabled,O=Be.autoUpdate,W=Be.needsUpdate,X=Be.type;dt(),xt.autoReset=S,Be.enabled=L,Be.autoUpdate=O,Be.needsUpdate=W,Be.type=X}function Fe(S){vt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function At(S){let L=S.target;L.removeEventListener("dispose",At),_n(L)}function _n(S){Jn(S),et.remove(S)}function Jn(S){let L=et.get(S).programs;L!==void 0&&(L.forEach(function(O){pe.releaseProgram(O)}),(S.isShaderMaterial||S.isNodeMaterial)&&pe.releaseShaderCache(S))}this.renderBufferDirect=function(S,L,O,W,X,we){L===null&&(L=Lt);let Xe=X.isMesh&&X.matrixWorld.determinantAffine()<0,Re=V(S,L,O,W,X);xe.setMaterial(W,Xe);let He=O.index,Qe=1;if(W.wireframe===!0){if(He=ie.getWireframeAttribute(O),He===void 0)return;Qe=2}let lt=O.drawRange,Mt=O.attributes.position,tt=lt.start*Qe,Y=(lt.start+lt.count)*Qe;we!==null&&(tt=Math.max(tt,we.start*Qe),Y=Math.min(Y,(we.start+we.count)*Qe)),He!==null?(tt=Math.max(tt,0),Y=Math.min(Y,He.count)):Mt!=null&&(tt=Math.max(tt,0),Y=Math.min(Y,Mt.count));let re=Y-tt;if(re<0||re===1/0)return;ke.setup(X,W,Re,O,He);let le,Ce=ce;if(He!==null&&(le=E.get(He),Ce=Ee,Ce.setIndex(le)),X.isMesh)W.wireframe===!0?(xe.setLineWidth(W.wireframeLinewidth*Bt()),Ce.setMode(J.LINES)):Ce.setMode(J.TRIANGLES);else if(X.isLine){let Ze=W.linewidth;Ze===void 0&&(Ze=1),xe.setLineWidth(Ze*Bt()),X.isLineSegments?Ce.setMode(J.LINES):X.isLineLoop?Ce.setMode(J.LINE_LOOP):Ce.setMode(J.LINE_STRIP)}else X.isPoints?Ce.setMode(J.POINTS):X.isSprite&&Ce.setMode(J.TRIANGLES);if(X.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))Ce.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ze=X._multiDrawStarts,ge=X._multiDrawCounts,rt=X._multiDrawCount,Je=He?E.get(He).bytesPerElement:1,Rt=et.get(W).currentProgram.getUniforms();for(let kt=0;kt<rt;kt++)Rt.setValue(J,"_gl_DrawID",kt),Ce.render(Ze[kt]/Je,ge[kt])}else if(X.isInstancedMesh)Ce.renderInstances(tt,re,X.count);else if(O.isInstancedBufferGeometry){let Ze=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,ge=Math.min(O.instanceCount,Ze);Ce.renderInstances(tt,re,ge)}else Ce.render(tt,re)};function da(S,L,O,W){$!==null&&S.isNodeMaterial&&$.setObject(W,S),Ae===!0&&ue.setState(S,O,!1),S.transparent===!0&&S.side===qt&&S.forceSinglePass===!1?(S.side=Pn,S.needsUpdate=!0,D(S,L,W),S.side=As,S.needsUpdate=!0,D(S,L,W),S.side=qt):D(S,L,W)}this.compile=function(S,L,O=null){O===null&&(O=S),$!==null&&$.renderStart(S,L,O),b=he.get(O),b.init(L),w.push(b),O.traverseVisible(function(X){X.isLight&&X.layers.test(L.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),S!==O&&S.traverseVisible(function(X){X.isLight&&X.layers.test(L.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),$!==null&&$.updateLights(b.state.lightsArray),We=this.localClippingEnabled,Ae=ue.init(this.clippingPlanes,We),Ae===!0&&ue.setGlobalState(this.clippingPlanes,L),$!==null&&Be.render(b.state.shadowsArray,O,L);let W=new Set;return S.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let we=X.material;if(we)if(Array.isArray(we))for(let Xe=0;Xe<we.length;Xe++){let Re=we[Xe];da(Re,O,L,X),W.add(Re)}else da(we,O,L,X),W.add(we)}),b=w.pop(),$!==null&&$.renderEnd(),W},this.compileAsync=function(S,L,O=null){let W=this.compile(S,L,O);return new Promise(X=>{function we(){if(W.forEach(function(Xe){let He=et.get(Xe).currentProgram;(He===void 0||He.isReady())&&W.delete(Xe)}),W.size===0){X(S);return}setTimeout(we,10)}Ct.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let pi=null;function Go(S){pi&&pi(S)}function pa(){Ki.stop()}function Vo(){Ki.start()}let Ki=new sp;Ki.setAnimationLoop(Go),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(S){pi=S,Te.setAnimationLoop(S),S===null?Ki.stop():Ki.start()},Te.addEventListener("sessionstart",pa),Te.addEventListener("sessionend",Vo),this.render=function(S,L){if(L!==void 0&&L.isCamera!==!0){vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;$!==null&&$.renderStart(S,L);let O=Te.enabled===!0&&Te.isPresenting===!0,W=N!==null&&(se===null||O)&&N.begin(R,se);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(L),L=Te.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,L,se),b=he.get(S,w.length),b.init(L),b.state.textureUnits=st.getTextureUnits(),w.push(b),Oe.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Le.setFromArrayCamera(L):de.setFromProjectionMatrix(Oe,hi,L.reversedDepth),We=this.localClippingEnabled,Ae=ue.init(this.clippingPlanes,We),A=ze.get(S,g.length),A.init(),g.push(A),this.info.render.frame++,Te.enabled===!0&&Te.isPresenting===!0){let Xe=R.xr.getDepthSensingMesh();Xe!==null&&hr(Xe,L,-1/0,R.sortObjects)}hr(S,L,0,R.sortObjects),A.finish(),$!==null&&$.updateLights(b.state.lightsArray),R.sortObjects===!0&&A.sort(Me,Wt),Nt=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,Nt&&Ke.addToRenderList(A,S),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&ue.beginShadows();let X=b.state.shadowsArray;if(Be.render(X,S,L),Ae===!0&&ue.endShadows(),(W&&N.hasRenderPass())===!1){let Xe=A.opaque,Re=A.transmissive;if(b.setupLights(),L.isArrayCamera){let He=L.cameras;if(Re.length>0)for(let Qe=0,lt=He.length;Qe<lt;Qe++){let Mt=He[Qe];Wo(Xe,Re,S,Mt)}Nt&&Ke.render(S);for(let Qe=0,lt=He.length;Qe<lt;Qe++){let Mt=He[Qe];ma(A,S,Mt,Mt.viewport)}}else Re.length>0&&Wo(Xe,Re,S,L),Nt&&Ke.render(S),ma(A,S,L)}se!==null&&Z===0&&(st.updateMultisampleRenderTarget(se),st.updateRenderTargetMipmap(se)),W&&N.end(R),S.isScene===!0&&S.onAfterRender(R,S,L),ke.resetDefaultState(),H=-1,te=null,w.pop(),w.length>0?(b=w[w.length-1],st.setTextureUnits(b.state.textureUnits),Ae===!0&&ue.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,$!==null&&$.renderEnd()};function hr(S,L,O,W){if(S.visible===!1)return;if(S.layers.test(L.layers)){if(S.isGroup)O=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(L);else if(S.isLight)b.pushLight(S),S.castShadow&&b.pushShadow(S);else if(S.isSprite){let Xe=L.isArrayCamera?Le:de;if(!S.frustumCulled||S.intersectsFrustum(Xe)){W&&ot.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Oe);let Re=Se.update(S),He=S.material;He.visible&&A.push(S,Re,He,O,ot.z,null,L)}}else if(S.isMesh||S.isLine||S.isPoints){let Xe=L.isArrayCamera?Le:de;if(!S.frustumCulled||S.intersectsFrustum(Xe)){let Re=Se.update(S),He=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ot.copy(S.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),ot.copy(Re.boundingSphere.center)),ot.applyMatrix4(S.matrixWorld).applyMatrix4(Oe)),Array.isArray(He)){let Qe=Re.groups;for(let lt=0,Mt=Qe.length;lt<Mt;lt++){let tt=Qe[lt],Y=He[tt.materialIndex];Y&&Y.visible&&A.push(S,Re,Y,O,ot.z,tt,L)}}else He.visible&&A.push(S,Re,He,O,ot.z,null,L)}}}let we=S.children;for(let Xe=0,Re=we.length;Xe<Re;Xe++)hr(we[Xe],L,O,W)}function ma(S,L,O,W){let{opaque:X,transmissive:we,transparent:Xe}=S;b.setupLightsView(O),Ae===!0&&ue.setGlobalState(R.clippingPlanes,O),W&&xe.viewport(ne.copy(W)),X.length>0&&ur(X,L,O),we.length>0&&ur(we,L,O),Xe.length>0&&ur(Xe,L,O),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Wo(S,L,O,W){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[W.id]===void 0){let tt=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[W.id]=new mn(1,1,{generateMipmaps:!0,type:tt?yn:Kn,minFilter:sr,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}let we=b.state.transmissionRenderTarget[W.id],Xe=W.viewport||ne;we.setSize(Xe.z*R.transmissionResolutionScale,Xe.w*R.transmissionResolutionScale);let Re=R.getRenderTarget(),He=R.getActiveCubeFace(),Qe=R.getActiveMipmapLevel();R.setRenderTarget(we),R.getClearColor(K),ye=R.getClearAlpha(),ye<1&&R.setClearColor(16777215,.5),R.clear(),Nt&&Ke.render(O);let lt=R.toneMapping;R.toneMapping=Oi;let Mt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),b.setupLightsView(W),Ae===!0&&ue.setGlobalState(R.clippingPlanes,W),ur(S,O,W),st.updateMultisampleRenderTarget(we),st.updateRenderTargetMipmap(we),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Y=0,re=L.length;Y<re;Y++){let le=L[Y],{object:Ce,geometry:Ze,material:ge,group:rt}=le;if(ge.side===qt&&Ce.layers.test(W.layers)){let Je=ge.side;ge.side=Pn,ge.needsUpdate=!0,T(Ce,O,W,Ze,ge,rt),ge.side=Je,ge.needsUpdate=!0,tt=!0}}tt===!0&&(st.updateMultisampleRenderTarget(we),st.updateRenderTargetMipmap(we))}R.setRenderTarget(Re,He,Qe),R.setClearColor(K,ye),Mt!==void 0&&(W.viewport=Mt),R.toneMapping=lt}function ur(S,L,O){let W=L.isScene===!0?L.overrideMaterial:null;for(let X=0,we=S.length;X<we;X++){let Xe=S[X],{object:Re,geometry:He,group:Qe}=Xe,lt=Xe.material;lt.allowOverride===!0&&W!==null&&(lt=W),Re.layers.test(O.layers)&&T(Re,L,O,He,lt,Qe)}}function T(S,L,O,W,X,we){$!==null&&X.isNodeMaterial&&$.setObject(S,X),S.onBeforeRender(R,L,O,W,X,we),S.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),X.onBeforeRender(R,L,O,W,S,we),X.transparent===!0&&X.side===qt&&X.forceSinglePass===!1?(X.side=Pn,X.needsUpdate=!0,R.renderBufferDirect(O,L,W,X,S,we),X.side=As,X.needsUpdate=!0,R.renderBufferDirect(O,L,W,X,S,we),X.side=qt):R.renderBufferDirect(O,L,W,X,S,we),S.onAfterRender(R,L,O,W,X,we)}function I(S){let L=0;for(let O of S)O.texture!==null&&L++;return L}function D(S,L,O){L.isScene!==!0&&(L=Lt);let W=et.get(S),X=b.state.lights,we=b.state.shadowsArray,Xe=X.state.version,Re=pe.getParameters(S,X.state,we,L,O,b.state.lightProbeGridArray),He=pe.getProgramCacheKey(Re),Qe=W.programs;W.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?L.environment:null,W.fog=L.fog;let lt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;W.envMap=C.get(S.envMap||W.environment,lt),W.envMapRotation=W.environment!==null&&S.envMap===null?L.environmentRotation:S.envMapRotation,Qe===void 0&&(S.addEventListener("dispose",At),Qe=new Map,W.programs=Qe,W.programVariants=new Map);let Mt=Qe.get(He);if(Mt!==void 0){if(W.currentProgram===Mt&&W.lightsStateVersion===Xe)return G(S,Re),Mt}else Re.uniforms=pe.getUniforms(S),$!==null&&S.isNodeMaterial&&$.build(S,O,Re),S.onBeforeCompile(Re,R),Mt=pe.acquireProgram(Re,He),Qe.set(He,Mt),W.uniforms=Re.uniforms;let tt=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(tt.clippingPlanes=ue.uniform),G(S,Re),W.needsLights=j(S),W.lightsStateVersion=Xe,W.needsLights&&(tt.ambientLightColor.value=X.state.ambient,tt.sunLights.value=X.state.sun,tt.sunLightShadows.value=X.state.sunShadow,tt.directionalLights.value=X.state.directional,tt.directionalLightShadows.value=X.state.directionalShadow,tt.spotLights.value=X.state.spot,tt.spotLightShadows.value=X.state.spotShadow,tt.rectAreaLights.value=X.state.rectArea,tt.ltc_1.value=X.state.rectAreaLTC1,tt.ltc_2.value=X.state.rectAreaLTC2,tt.pointLights.value=X.state.point,tt.pointLightShadows.value=X.state.pointShadow,tt.hemisphereLights.value=X.state.hemi,tt.sunShadowMatrix.value=X.state.sunShadowMatrix,tt.sunShadowCascade.value=X.state.sunShadowCascade,tt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,tt.spotLightMatrix.value=X.state.spotLightMatrix,tt.spotLightMap.value=X.state.spotLightMap,tt.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=I(b.state.lightProbeGridArray),W.currentProgram=Mt,W.uniformsList=null,Mt}function z(S,L,O,W,X){let we=et.get(S),Xe=we.currentProgram.id+","+W+","+X,Re=we.programVariants.get(Xe);return Re===void 0?(Re=D(S,L,O),we.programVariants.set(Xe,Re)):(we.currentProgram=Re,we.uniformsList=null,we.outputColorSpace=W,we.toneMapping=X),Re}function ee(S){if(S.uniformsList===null){let L=S.currentProgram.getUniforms();S.uniformsList=Kr.seqWithValue(L.seq,S.uniforms)}return S.uniformsList}function G(S,L){let O=et.get(S);O.outputColorSpace=L.outputColorSpace,O.batching=L.batching,O.batchingColor=L.batchingColor,O.instancing=L.instancing,O.instancingColor=L.instancingColor,O.instancingMorph=L.instancingMorph,O.skinning=L.skinning,O.morphTargets=L.morphTargets,O.morphNormals=L.morphNormals,O.morphColors=L.morphColors,O.morphTargetsCount=L.morphTargetsCount,O.numClippingPlanes=L.numClippingPlanes,O.numIntersection=L.numClipIntersection,O.vertexAlphas=L.vertexAlphas,O.vertexTangents=L.vertexTangents,O.toneMapping=L.toneMapping}function V(S,L,O,W,X){L.isScene!==!0&&(L=Lt),st.resetTextureUnits();let we=L.fog,Xe=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?L.environment:null,Re=se===null?R.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Dt.workingColorSpace,He=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Qe=C.get(W.envMap||Xe,He),lt=W.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Mt=!!O.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),tt=!!O.morphAttributes.position,Y=!!O.morphAttributes.normal,re=!!O.morphAttributes.color,le=Oi;W.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(le=R.toneMapping);let Ce=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Ze=Ce!==void 0?Ce.length:0,ge=et.get(W),rt=b.state.lights;if(Ae===!0&&(We===!0||S!==te)){let _t=S===te&&W.id===H;ue.setState(W,S,_t)}let Je=!1,Rt=!1;W.version===ge.__version?ge.needsLights&&ge.lightsStateVersion!==rt.state.version||X.isBatchedMesh&&ge.batching===!1||!X.isBatchedMesh&&ge.batching===!0||X.isBatchedMesh&&ge.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&ge.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&ge.instancing===!1||!X.isInstancedMesh&&ge.instancing===!0||X.isSkinnedMesh&&ge.skinning===!1||!X.isSkinnedMesh&&ge.skinning===!0||X.isInstancedMesh&&ge.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ge.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ge.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ge.instancingMorph===!1&&X.morphTexture!==null||ge.envMap!==Qe||W.fog===!0&&ge.fog!==we||ge.numClippingPlanes!==void 0&&(ge.numClippingPlanes!==ue.numPlanes||ge.numIntersection!==ue.numIntersection)||ge.vertexAlphas!==lt||ge.vertexTangents!==Mt||ge.morphTargets!==tt||ge.morphNormals!==Y||ge.morphColors!==re||ge.morphTargetsCount!==Ze||ge.numLightProbeGrids!==I(b.state.lightProbeGridArray)?Je=!0:(ge.outputColorSpace!==Re||ge.toneMapping!==le)&&(Rt=!0):(Je=!0,ge.__version=W.version);let kt=ge.currentProgram;(Je===!0||Rt===!0)&&(kt=Rt===!0?z(W,L,X,Re,le):D(W,L,X),$&&W.isNodeMaterial&&$.onUpdateProgram(W,kt,ge));let rn=!1,Mn=!1,Nn=!1,je=kt.getUniforms(),pt=ge.uniforms;if(xe.useProgram(kt.program)&&(rn=!0,Mn=!0,Nn=!0),W.id!==H&&(H=W.id,Mn=!0),rn||te!==S){xe.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),je.setValue(J,"projectionMatrix",S.projectionMatrix),je.setValue(J,"viewMatrix",S.matrixWorldInverse);let ht=je.map.cameraPosition;ht!==void 0&&ht.setValue(J,Tt.setFromMatrixPosition(S.matrixWorld)),ft.logarithmicDepthBuffer&&je.setValue(J,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&je.setValue(J,"isOrthographic",S.isOrthographicCamera===!0),te!==S&&(te=S,Mn=!0,Nn=!0)}if(ge.needsLights&&(rt.state.sunShadowMap.length>0&&je.setValue(J,"sunShadowMap",rt.state.sunShadowMap,st),rt.state.directionalShadowMap.length>0&&je.setValue(J,"directionalShadowMap",rt.state.directionalShadowMap,st),rt.state.spotShadowMap.length>0&&je.setValue(J,"spotShadowMap",rt.state.spotShadowMap,st),rt.state.pointShadowMap.length>0&&je.setValue(J,"pointShadowMap",rt.state.pointShadowMap,st)),X.isSkinnedMesh){je.setOptional(J,X,"bindMatrix"),je.setOptional(J,X,"bindMatrixInverse");let _t=X.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),je.setValue(J,"boneTexture",_t.boneTexture,st))}X.isBatchedMesh&&(je.setOptional(J,X,"batchingTexture"),je.setValue(J,"batchingTexture",X._matricesTexture,st),je.setOptional(J,X,"batchingIdTexture"),je.setValue(J,"batchingIdTexture",X._indirectTexture,st),je.setOptional(J,X,"batchingColorTexture"),X._colorsTexture!==null&&je.setValue(J,"batchingColorTexture",X._colorsTexture,st));let Kt=O.morphAttributes;if((Kt.position!==void 0||Kt.normal!==void 0||Kt.color!==void 0)&&F.update(X,O,kt),(Mn||ge.receiveShadow!==X.receiveShadow)&&(ge.receiveShadow=X.receiveShadow,je.setValue(J,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&L.environment!==null&&(pt.envMapIntensity.value=L.environmentIntensity),pt.dfgLUT!==void 0&&(pt.dfgLUT.value=jv()),Mn){if(je.setValue(J,"toneMappingExposure",R.toneMappingExposure),ge.needsLights&&oe(pt,Nn),we&&W.fog===!0&&Ue.refreshFogUniforms(pt,we),Ue.refreshMaterialUniforms(pt,W,_e,Ye,b.state.transmissionRenderTarget[S.id]),ge.needsLights&&ge.numLightProbeGrids>0){let _t=_,ht=0;for(let hn of b.state.lightProbeGridArray)hn.texture!==null&&(_t.textures[ht]=hn.texture,_t.min[ht]=hn.boundingBox.min,_t.max[ht]=hn.boundingBox.max,_t.resolution[ht]=hn.resolution,_t.intensity[ht]=hn.intensity,ht++);for(let hn in _t)_t[hn].length=ht;pt.probesSH.value=_t.textures,pt.probesMin.value=_t.min,pt.probesMax.value=_t.max,pt.probesResolution.value=_t.resolution,pt.probesIntensity.value=_t.intensity}Kr.upload(J,ee(ge),pt,st)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Kr.upload(J,ee(ge),pt,st),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&je.setValue(J,"center",X.center),je.setValue(J,"modelViewMatrix",X.modelViewMatrix),je.setValue(J,"normalMatrix",X.normalMatrix),je.setValue(J,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let _t=W.uniformsGroups;for(let ht=0,hn=_t.length;ht<hn;ht++){let Sn=_t[ht];Ge.update(Sn,kt),Ge.bind(Sn,kt)}}return kt}function oe(S,L){S.ambientLightColor.needsUpdate=L,S.sunLights.needsUpdate=L,S.sunLightShadows.needsUpdate=L,S.directionalLights.needsUpdate=L,S.directionalLightShadows.needsUpdate=L,S.pointLights.needsUpdate=L,S.pointLightShadows.needsUpdate=L,S.spotLights.needsUpdate=L,S.spotLightShadows.needsUpdate=L,S.rectAreaLights.needsUpdate=L,S.hemisphereLights.needsUpdate=L}function j(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(S,L,O){let W=et.get(S);W.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),et.get(S.texture).__webglTexture=L,et.get(S.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:O,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,L){let O=et.get(S);O.__webglFramebuffer=L,O.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(S,L=0,O=0){se=S,Q=L,Z=O;let W=null,X=!1,we=!1;if(S){let Re=et.get(S);if(Re.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(J.FRAMEBUFFER,Re.__webglFramebuffer),ne.copy(S.viewport),ae.copy(S.scissor),Ie=S.scissorTest,xe.viewport(ne),xe.scissor(ae),xe.setScissorTest(Ie),H=-1;return}else if(Re.__webglFramebuffer===void 0)st.setupRenderTarget(S);else if(Re.__hasExternalTextures)st.rebindTextures(S,et.get(S.texture).__webglTexture,et.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let lt=S.depthTexture;if(Re.__boundDepthTexture!==lt){if(lt!==null&&et.has(lt)&&(S.width!==lt.image.width||S.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(S)}}let He=S.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(we=!0);let Qe=et.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Qe[L])?W=Qe[L][O]:W=Qe[L],X=!0):S.samples>0&&st.useMultisampledRTT(S)===!1?W=et.get(S).__webglMultisampledFramebuffer:Array.isArray(Qe)?W=Qe[O]:W=Qe,ne.copy(S.viewport),ae.copy(S.scissor),Ie=S.scissorTest}else ne.copy(ve).multiplyScalar(_e).round(),ae.copy($e).multiplyScalar(_e).round(),Ie=yt;if(O!==0&&(W=q),xe.bindFramebuffer(J.FRAMEBUFFER,W)&&xe.drawBuffers(S,W),xe.viewport(ne),xe.scissor(ae),xe.setScissorTest(Ie),X){let Re=et.get(S.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+L,Re.__webglTexture,O)}else if(we){let Re=L;for(let He=0;He<S.textures.length;He++){let Qe=et.get(S.textures[He]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+He,Qe.__webglTexture,O,Re)}}else if(S!==null&&O!==0){let Re=et.get(S.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Re.__webglTexture,O)}H=-1};function fe(S){let L=et.get(S);return(L.__readFormat!==S.format||L.__readType!==S.type)&&(L.__readFormat=S.format,L.__readType=S.type,L.__formatReadable=ft.textureFormatReadable(S.format),L.__typeReadable=ft.textureTypeReadable(S.type)),L}this.readRenderTargetPixels=function(S,L,O,W,X,we,Xe,Re=0){if(!(S&&S.isWebGLRenderTarget)){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Xe!==void 0&&(He=He[Xe]),Array.isArray(He)&&(He=He[0]),He){let Qe=xe.getBoundFramebuffer(J.READ_FRAMEBUFFER);xe.bindFramebuffer(J.READ_FRAMEBUFFER,He);try{let lt=S.textures[Re],Mt=lt.format,tt=lt.type;S.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Re);let Y=fe(lt);if(Y.__formatReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Y.__typeReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=S.width-W&&O>=0&&O<=S.height-X&&J.readPixels(L,O,W,X,De.convert(Mt),De.convert(tt),we)}finally{xe.bindFramebuffer(J.READ_FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(S,L,O,W,X,we,Xe,Re=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Xe!==void 0&&(He=He[Xe]),Array.isArray(He)&&(He=He[0]),He)if(L>=0&&L<=S.width-W&&O>=0&&O<=S.height-X){let Qe=xe.getBoundFramebuffer(J.READ_FRAMEBUFFER);xe.bindFramebuffer(J.READ_FRAMEBUFFER,He);let lt=S.textures[Re],Mt=lt.format,tt=lt.type;S.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Re);let Y=fe(lt);if(Y.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Y.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,re),J.bufferData(J.PIXEL_PACK_BUFFER,we.byteLength,J.STREAM_READ),J.readPixels(L,O,W,X,De.convert(Mt),De.convert(tt),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(J.READ_FRAMEBUFFER,Qe);let le=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await Ad(J,le,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,re),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,we),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(re),J.deleteSync(le),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,L=null,O=0){let W=Math.pow(2,-O),X=Math.floor(S.image.width*W),we=Math.floor(S.image.height*W),Xe=L!==null?L.x:0,Re=L!==null?L.y:0;st.setTexture2D(S,0),xe.activeTexture(J.TEXTURE0),J.copyTexSubImage2D(J.TEXTURE_2D,O,0,0,Xe,Re,X,we),xe.unbindTexture()},this.copyTextureToTexture=function(S,L,O=null,W=null,X=0,we=0){let Xe,Re,He,Qe,lt,Mt,tt,Y,re,le=S.isCompressedTexture?S.mipmaps[we]:S.image;if(O!==null)Xe=O.max.x-O.min.x,Re=O.max.y-O.min.y,He=O.isBox3?O.max.z-O.min.z:1,Qe=O.min.x,lt=O.min.y,Mt=O.isBox3?O.min.z:0;else{let je=Math.pow(2,-X);Xe=Math.floor(S.width*je),Re=Math.floor(S.height*je),S.isDataArrayTexture?He=le.depth:S.isData3DTexture?He=Math.floor(le.depth*je):He=1,Qe=0,lt=0,Mt=0}W!==null?(tt=W.x,Y=W.y,re=W.z):(tt=0,Y=0,re=0);let Ce=De.convert(L.format),Ze=De.convert(L.type),ge;L.isData3DTexture?(st.setTexture3D(L,0),ge=J.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(st.setTexture2DArray(L,0),ge=J.TEXTURE_2D_ARRAY):(st.setTexture2D(L,0),ge=J.TEXTURE_2D),xe.activeTexture(J.TEXTURE0),xe.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,L.flipY),xe.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),xe.pixelStorei(J.UNPACK_ALIGNMENT,L.unpackAlignment);let rt=xe.getParameter(J.UNPACK_ROW_LENGTH),Je=xe.getParameter(J.UNPACK_IMAGE_HEIGHT),Rt=xe.getParameter(J.UNPACK_SKIP_PIXELS),kt=xe.getParameter(J.UNPACK_SKIP_ROWS),rn=xe.getParameter(J.UNPACK_SKIP_IMAGES);xe.pixelStorei(J.UNPACK_ROW_LENGTH,le.width),xe.pixelStorei(J.UNPACK_IMAGE_HEIGHT,le.height),xe.pixelStorei(J.UNPACK_SKIP_PIXELS,Qe),xe.pixelStorei(J.UNPACK_SKIP_ROWS,lt),xe.pixelStorei(J.UNPACK_SKIP_IMAGES,Mt);let Mn=S.isDataArrayTexture||S.isData3DTexture,Nn=L.isDataArrayTexture||L.isData3DTexture;if(S.isDepthTexture){let je=et.get(S),pt=et.get(L),Kt=et.get(je.__renderTarget),_t=et.get(pt.__renderTarget);xe.bindFramebuffer(J.READ_FRAMEBUFFER,Kt.__webglFramebuffer),xe.bindFramebuffer(J.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let ht=0;ht<He;ht++)Mn&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,et.get(S).__webglTexture,X,Mt+ht),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,et.get(L).__webglTexture,we,re+ht)),J.blitFramebuffer(Qe,lt,Qe+Xe,lt+Re,tt,Y,tt+Xe,Y+Re,J.DEPTH_BUFFER_BIT,J.NEAREST);xe.bindFramebuffer(J.READ_FRAMEBUFFER,null),xe.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(X!==0||S.isRenderTargetTexture||et.has(S)){let je=et.get(S),pt=et.get(L);xe.bindFramebuffer(J.READ_FRAMEBUFFER,P),xe.bindFramebuffer(J.DRAW_FRAMEBUFFER,k);for(let Kt=0;Kt<He;Kt++)Mn?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,je.__webglTexture,X,Mt+Kt):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,je.__webglTexture,X),Nn?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,pt.__webglTexture,we,re+Kt):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,pt.__webglTexture,we),X!==0?J.blitFramebuffer(Qe,lt,Qe+Xe,lt+Re,tt,Y,tt+Xe,Y+Re,J.COLOR_BUFFER_BIT,J.NEAREST):Nn?J.copyTexSubImage3D(ge,we,tt,Y,re+Kt,Qe,lt,Xe,Re):J.copyTexSubImage2D(ge,we,tt,Y,Qe,lt,Xe,Re);xe.bindFramebuffer(J.READ_FRAMEBUFFER,null),xe.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Nn?S.isDataTexture||S.isData3DTexture?J.texSubImage3D(ge,we,tt,Y,re,Xe,Re,He,Ce,Ze,le.data):L.isCompressedArrayTexture?J.compressedTexSubImage3D(ge,we,tt,Y,re,le.width,le.height,He,Ce,le.data):J.texSubImage3D(ge,we,tt,Y,re,Xe,Re,He,Ce,Ze,le):S.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,we,tt,Y,Xe,Re,Ce,Ze,le.data):S.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,we,tt,Y,le.width,le.height,Ce,le.data):J.texSubImage2D(J.TEXTURE_2D,we,tt,Y,Xe,Re,Ce,Ze,le);xe.pixelStorei(J.UNPACK_ROW_LENGTH,rt),xe.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Je),xe.pixelStorei(J.UNPACK_SKIP_PIXELS,Rt),xe.pixelStorei(J.UNPACK_SKIP_ROWS,kt),xe.pixelStorei(J.UNPACK_SKIP_IMAGES,rn),we===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&J.generateMipmap(ge),xe.unbindTexture()},this.initRenderTarget=function(S){et.get(S).__webglFramebuffer===void 0&&st.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?st.setTextureCube(S,0):S.isData3DTexture?st.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?st.setTexture2DArray(S,0):st.setTexture2D(S,0),xe.unbindTexture()},this.resetState=function(){Q=0,Z=0,se=null,xe.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}};var ta={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ai=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ey=new er(-1,1,1,-1,0,1),Bu=class extends zt{constructor(){super(),this.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new gt([0,2,0,0,2,0],2))}},ty=new Bu,Is=class{constructor(e){this._mesh=new nt(ty,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ey)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var na=class extends ai{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof nn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ds.clone(e.uniforms),this.material=new nn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Is(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ao=class extends ai{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},sh=class extends ai{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ia=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new me);this._width=i.width,this._height=i.height,t=new mn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new na(ta),this.copyPass.material.blending=cs,this.timer=new oo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ao!==void 0&&(a instanceof Ao?i=!0:a instanceof sh&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var sa=class extends ai{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ve}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var mp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ve(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ps=class n extends ai{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new me(e.x,e.y):new me(256,256),this.clearColor=new Ve(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new mn(r,a,{type:yn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let d=new mn(r,a,{type:yn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new mn(r,a,{type:yn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=mp;this.highPassUniforms=ds.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new nn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new me(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ds.clone(ta.uniforms),this.blendMaterial=new nn({uniforms:this.copyUniforms,vertexShader:ta.vertexShader,fragmentShader:ta.fragmentShader,premultipliedAlpha:!0,blending:wn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ve,this._oldClearAlpha=1,this._basic=new St,this._fsQuad=new Is(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new me(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new nn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new me(.5,.5)},direction:{value:new me(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};Ps.BlurDirectionX=new me(1,0);Ps.BlurDirectionY=new me(0,1);var Ro={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var rh=class extends ai{constructor(){super(),this.isOutputPass=!0,this.uniforms=ds.clone(Ro.uniforms),this.material=new Xr({name:Ro.name,uniforms:this.uniforms,vertexShader:Ro.vertexShader,fragmentShader:Ro.fragmentShader}),this._fsQuad=new Is(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Dt.getTransfer(this._outputColorSpace)===Yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===lo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===co?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ho?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===uo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===po?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ir?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===fo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function $t(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new zt;l.morphTargetsRelative=o;let c=0;for(let f=0;f<n.length;++f){let d=n[f],u=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,f),c+=m}}if(t){let f=0,d=[];for(let u=0;u<n.length;++u){let p=n[u].index;for(let m=0;m<p.count;++m)d.push(p.getX(m)+f);f+=n[u].attributes.position.count}l.setIndex(d)}for(let f in r){let d=gp(r[f]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,d)}for(let f in a){let d=a[f][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<d;++u){let p=[];for(let y=0;y<a[f].length;++y)p.push(a[f][y][u]);let m=gp(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(m)}}}return l}function gp(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let f=n[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=f.isInterleavedBufferAttribute?qn:f.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}let a=new e(r),o=new on(a,t,i),l=0;for(let c=0;c<n.length;++c){let f=n[c];if(f.isInterleavedBufferAttribute){let d=l/t;for(let u=0,p=f.count;u<p;u++)for(let m=0;m<t;m++){let y=f.getComponent(u,m);o.setComponent(u+d,m,y)}}else a.set(f.array,l);l+=f.count*t}return s!==void 0&&(o.gpuType=s),o}var vp=new Float64Array(1),xp=new Int32Array(vp.buffer);function ah(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t=n.getIndex(),i=Object.values(n.attributes),s=0;for(let b of i)s+=b.itemSize;let r=i.length>0?i[0].count:0,a=t?t.count:r,o=e*.5,l=Math.pow(10,Math.log10(1/e)),c=o*l,f=new Float64Array(r*s),d=0;for(let b of i){let g=b.itemSize;for(let w=0;w<r;w++)for(let N=0;N<g;N++){let R=Math.trunc(b.getComponent(w,N)*l+c)+0;f[w*s+d+N]=R===R?R:.5}d+=g}let u=1;for(;u<r*2;)u<<=1;let p=u-1,m=new Uint32Array(u).fill(4294967295),y=new Uint32Array(r).fill(4294967295),h=new Uint32Array(r),x=new Uint32Array(a),M=0;for(let b=0;b<a;b++){let g=t?t.getX(b):b,w=y[g];if(w===4294967295){let N=g*s,R=-2128831035;for(let $=0;$<s;$++)vp[0]=f[N+$],R^=xp[0]^xp[1],R=Math.imul(R,2654435761),R^=R>>>16;R=Math.imul(R,2246822507),R^=R>>>13,R=Math.imul(R,3266489909),R^=R>>>16;let B=R&p;for(;;){let $=m[B];if($===4294967295){h[M]=g,w=M++,m[B]=g;break}let q=$*s,P=!0;for(let k=0;k<s;k++)if(f[q+k]!==f[N+k]){P=!1;break}if(P){w=y[$];break}B=B+1&p}y[g]=w}x[b]=w}let v=h.subarray(0,M),_=new Map,A=n.clone();for(let b in n.attributes)A.setAttribute(b,_p(n.attributes[b],v,_));for(let b in n.morphAttributes)A.morphAttributes[b]=n.morphAttributes[b].map(g=>_p(g,v,_));return A.setIndex(M>65535?new Zs(x.buffer,1):new Ys(x,1)),A}function _p(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,a=i?t.get(s):void 0;if(a===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let f=0;f<r;f++)l[c*r+f]=s.array[e[c]*r+f];a=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),a.setUsage(s.usage),i&&t.set(s,a)}let o=i?new n.constructor(a,n.itemSize,n.offset,n.normalized):a;return o.name=n.name,i||(o.gpuType=n.gpuType),o}var ln="#05060a",ct=Math.PI*2,di={melee:{c:"#ff2a55",d:"#8c1030",l:"#ff8fa6"},gun:{c:"#14c4f5",d:"#0a5b86",l:"#a6f1ff"},blast:{c:"#ffb400",d:"#a35400",l:"#ffe98a"}};function Ne(n,e,t,i=5,s=!0){n.beginPath(),e.forEach((r,a)=>r.length===2?n[a?"lineTo":"moveTo"](r[0],r[1]):n.quadraticCurveTo(...r)),s&&n.closePath(),t&&(n.fillStyle=t,n.fill()),i&&(n.lineWidth=i,n.strokeStyle=ln,n.lineJoin="round",n.stroke())}function fi(n,e,t,i,s,r,a,o,l=.38,c=.72){let f=n.createLinearGradient(e,t,i,s);return f.addColorStop(0,r),f.addColorStop(l,r),f.addColorStop(l+.01,a),f.addColorStop(c,a),f.addColorStop(c+.01,o),f.addColorStop(1,o),f}function Qn(n,e,t,i=0){for(let s=0;s<e;s++)n.save(),n.rotate(s/e*ct+i),(Ls[0]||Ls[1]!==1)&&(n.translate(Ls[0],0),n.scale(1-Ls[0]*.006,Ls[1])),t(s),n.restore()}function Io(n,e,t,i,s,r,a=5){n.lineCap="butt",a&&(n.beginPath(),n.arc(0,0,e,t,i),n.lineWidth=s+a*2,n.strokeStyle=ln,n.stroke()),n.beginPath(),n.arc(0,0,e,t,i),n.lineWidth=s,n.strokeStyle=r,n.stroke()}function oi(n,e,t,i){n.save(),n.shadowColor=e,n.shadowBlur=t,i(),n.restore()}function ny(n,e,t){Io(n,76,0,ct,25,"#2c3440",5.5),Io(n,85.5,0,ct,6,"#a9b7c6",0),Io(n,81.5,0,ct,2.5,"#5c697a",0),Io(n,66,0,ct,5,"#141922",0),Qn(n,t*6,()=>{n.beginPath(),n.moveTo(68,0),n.lineTo(80,0),n.lineWidth=2,n.strokeStyle="rgba(5,6,10,.7)",n.stroke()}),Qn(n,t,()=>{let i=ct/t*.33,s=65,r=88;n.beginPath(),n.arc(0,0,r,-i,i),n.lineTo(Math.cos(i*.8)*s,Math.sin(i*.8)*s),n.arc(0,0,s,i*.8,-i*.8,!0),n.closePath(),n.fillStyle=e.c,n.fill(),n.save(),n.clip(),n.beginPath(),n.arc(0,0,66,-i,i),n.lineWidth=11,n.strokeStyle=e.d,n.stroke(),n.fillStyle=e.d;for(let a=72;a<80;a+=3.6)for(let o=-i;o<i;o+=.052){let l=(80-a)/9*1.5;n.beginPath(),n.arc(Math.cos(o+a%2*.02)*a,Math.sin(o+a%2*.02)*a,l,0,ct),n.fill()}n.beginPath(),n.arc(0,0,87,-i,i),n.lineWidth=5,n.strokeStyle=e.l,n.stroke(),n.beginPath(),n.moveTo(64,-7),n.lineTo(76,-7),n.lineTo(80,0),n.lineTo(76,7),n.lineTo(64,7),n.lineWidth=2.6,n.strokeStyle=ln,n.stroke(),n.restore(),n.beginPath(),n.arc(0,0,r,-i,i),n.lineTo(Math.cos(i*.8)*s,Math.sin(i*.8)*s),n.arc(0,0,s,i*.8,-i*.8,!0),n.closePath(),n.lineWidth=4,n.strokeStyle=ln,n.stroke()}),Qn(n,t,()=>{n.beginPath(),n.arc(77,0,4.6,0,ct),n.fillStyle="#d5dfea",n.fill(),n.lineWidth=2.6,n.strokeStyle=ln,n.stroke()},ct/t/2)}var iy={vibrosword(n){let e=di.melee;Qn(n,2,()=>{let t=[[60,-62],[104,-70,118,-22],[127,12,104,58],[112,16,94,-14],[84,-34,60,-34]];oi(n,e.c,14,()=>Ne(n,t,"#e9f2fb",6)),n.save(),Ne(n,t,null,0),n.clip(),Ne(n,[[60,-62],[100,-64,110,-20],[117,10,104,58],[104,14,92,-10],[82,-30,60,-34]],"#9fb0c4",0),n.restore(),Ne(n,t,null,6),n.beginPath(),n.moveTo(72,-58),n.quadraticCurveTo(108,-60,116,-20),n.quadraticCurveTo(122,8,108,44),n.lineWidth=4,n.strokeStyle=e.c,n.stroke()})},chainaxe(n){let e=di.melee;Qn(n,3,()=>{let t=[];for(let i=0;i<=9;i++){let s=-.46+.92*i/9;if(t.push([Math.cos(s)*118,Math.sin(s)*118]),i<9){let r=s+.055;t.push([Math.cos(r)*127,Math.sin(r)*127])}}Ne(n,[[72,-16],[92,-44],...t,[92,44],[72,16]],"#d5dee8",5.5),Ne(n,[[74,-12],[92,-34],[108,-36],[112,0],[108,36],[92,34],[74,12]],e.c,4.5),Ne(n,[[78,4],[110,6],[106,32],[93,30]],e.d,0),Ne(n,[[90,-28],[105,-30],[107,-22],[88,-20]],e.l,0)})},plasmascythe(n){let e={c:"#b44dff",d:"#5a1a99",l:"#e6c2ff"};Qn(n,2,()=>{let t=[[58,60],[122,40,118,-26],[112,-60,78,-92],[96,-50,92,-18],[88,22,58,38]];oi(n,"#c86bff",24,()=>Ne(n,t,e.c,5.5)),n.save(),Ne(n,t,null,0),n.clip(),Ne(n,[[64,62],[132,40,126,-30],[118,-64,78,-92],[106,-52,104,-20],[100,26,60,50]],"#fbe9ff",0),n.restore(),Ne(n,t,null,5.5)})},hydrohammer(n){let e=di.melee;Qn(n,4,()=>{Ne(n,[[84,-11],[104,-11],[104,11],[84,11]],fi(n,0,-11,0,11,"#f3f8ff","#a9b7c6","#5f6c7c"),5),Ne(n,[[101,-29],[120,-29],[126,-22],[126,22],[120,29],[101,29]],fi(n,0,-29,0,29,e.l,e.c,e.d,.2,.68),5.5),Ne(n,[[107,-29],[112,-29],[112,29],[107,29]],"#fcee0a",3)})},gatling(n){let e=di.gun;Qn(n,6,()=>{for(let t of[-9,0,9])Ne(n,[[88,t-4.5],[122,t-4.5],[122,t+4.5],[88,t+4.5]],fi(n,0,t-4.5,0,t+4.5,"#eef5fb","#93a2b3","#525f6e"),3.5);Ne(n,[[108,-16],[114,-16],[114,16],[108,16]],e.c,4),n.fillStyle="#ffd23d";for(let t of[-9,0,9])n.beginPath(),n.arc(123,t,2.6,0,ct),n.fill()})},shotgun(n){let e={c:"#ff7a1a",d:"#9c3600",l:"#ffc78f"};Qn(n,6,()=>{Ne(n,[[88,-14],[112,-14],[112,14],[88,14]],fi(n,0,-14,0,14,e.l,e.c,e.d,.25,.7),5),Ne(n,[[110,-16],[123,-16],[123,16],[110,16]],fi(n,0,-16,0,16,"#fff3a8","#f0c02a","#9a6a08"),5)})},railgun(n){let e=di.gun;n.save(),Ne(n,[[-126,-20],[-104,-42],[-78,-36],[-78,36],[-104,42],[-126,20]],e.d,5.5),Ne(n,[[-118,-14],[-102,-30],[-92,-28],[-92,28],[-102,30],[-118,14]],e.c,4),oi(n,"#6ff",22,()=>Ne(n,[[84,-7],[126,-7],[126,7],[84,7]],"#eaffff",0));for(let t of[-1,1]){n.save(),n.scale(1,t),Ne(n,[[76,8],[126,8],[126,20],[112,27],[76,34]],t<0?"#c4d0dd":"#7d8b9b",5.5);for(let i of[90,102,114])Ne(n,[[i,9],[i+5,9],[i+5,19],[i,19]],e.c,2.5);n.restore()}n.restore()},smartpistol(n){let e={c:"#2fe39a",d:"#0c7a55",l:"#b5ffdc"};Qn(n,2,()=>{Ne(n,[[84,30],[100,34],[110,16],[126,10],[124,-52],[104,-56],[98,-18],[84,-10]],fi(n,84,0,126,0,"#5d6b7b","#aebccb","#eef4fa",.35,.75),5.5),Ne(n,[[108,-52],[120,-50],[121,-4],[109,0]],e.c,4),oi(n,e.c,14,()=>{n.fillStyle="#eafff6",n.beginPath(),n.arc(114,-58,5,0,ct),n.fill()})})},missilepod(n){let e=di.blast;Qn(n,4,()=>{for(let t of[-17,0,17])Ne(n,[[104,t-7],[114,t-7],[128,t-5,128,t],[128,t+5,114,t+7],[104,t+7]],"#ff2a55",4);Ne(n,[[84,-30],[110,-30],[110,30],[84,30]],fi(n,0,-30,0,30,e.l,e.c,e.d,.2,.7),5.5),n.fillStyle=ln;for(let t of[-20,0,20])Ne(n,[[90,t-5],[104,t-9],[104,t+1],[90,t+5]],ln,0)})},grenade(n){let e={c:"#8bd943",d:"#3e7413",l:"#dcff9f"};Qn(n,6,()=>{n.beginPath(),n.arc(106,0,20,0,ct),n.fillStyle=e.c,n.fill(),n.save(),n.clip(),n.beginPath(),n.arc(98,6,20,0,ct),n.fillStyle=e.d,n.globalAlpha=.55,n.fill(),n.globalAlpha=1,n.beginPath(),n.arc(112,-8,6,0,ct),n.fillStyle=e.l,n.fill(),n.restore(),n.lineWidth=5.5,n.strokeStyle=ln,n.beginPath(),n.arc(106,0,20,0,ct),n.stroke(),Ne(n,[[103,-20],[108,-20],[108,20],[103,20]],"#fcee0a",3)})},flamer(n){let e={c:"#ff5a1f",d:"#94220a",l:"#ffc06b"};Qn(n,3,()=>{let t=[[98,-18],[122,-10,126,26],[128,54,104,78],[112,44,96,30],[92,10,98,-18]];oi(n,"#ff7a1a",20,()=>Ne(n,t,"#ff4a1a",5.5)),Ne(n,[[102,-8],[116,2,118,26],[118,42,108,58],[112,34,101,24],[99,10,102,-8]],"#ffd23d",0),Ne(n,[[80,-34],[104,-38],[116,-18],[110,2],[80,6]],fi(n,0,-38,0,6,"#dfe8f1","#8e9cad","#4d5967",.3,.7),5.5)})},emp(n){let e={c:"#3d7bff",d:"#152f93",l:"#b8d2ff"};Io(n,112,0,ct,9,"#1b2b66",5),oi(n,"#6fb0ff",20,()=>{n.beginPath();for(let t=0;t<=48;t++){let i=t/48*ct,s=112+(t%2?7:-7);n.lineTo(Math.cos(i)*s,Math.sin(i)*s)}n.closePath(),n.lineWidth=4,n.strokeStyle="#dff0ff",n.lineJoin="miter",n.stroke()}),Qn(n,6,()=>{Ne(n,[[92,-13],[122,-15],[127,0],[122,15],[92,13]],fi(n,0,-15,0,15,e.l,e.c,e.d,.25,.7),5.5),Ne(n,[[104,-9],[115,-9],[115,9],[104,9]],"#eaf6ff",3)})}},sy={vibrosword:[di.melee,4],chainaxe:[di.melee,3],plasmascythe:[{c:"#b44dff",d:"#5a1a99",l:"#e6c2ff"},4],hydrohammer:[di.melee,4],gatling:[di.gun,6],shotgun:[{c:"#ff7a1a",d:"#9c3600",l:"#ffc78f"},6],railgun:[di.gun,5],smartpistol:[{c:"#2fe39a",d:"#0c7a55",l:"#b5ffdc"},4],missilepod:[di.blast,4],grenade:[{c:"#8bd943",d:"#3e7413",l:"#dcff9f"},6],flamer:[{c:"#ff5a1f",d:"#94220a",l:"#ffc06b"},3],emp:[{c:"#3d7bff",d:"#152f93",l:"#b8d2ff"},6]},ry={vibrosword:[-9,1.12],chainaxe:[-10,1.2],plasmascythe:[-6,1.1],hydrohammer:[-10,1.25],gatling:[-13,1.35],shotgun:[-12,1.15],railgun:[0,1.15],smartpistol:[-8,1.15],missilepod:[-10,1.25],grenade:[-7,1.25],flamer:[-6,1.12],emp:[-4,1.2]},Ls=[0,1];function Hu(n,e){Ls=[0,1],ny(n,...sy[e]),Ls=ry[e],iy[e](n),Ls=[0,1]}var Zt=41,ut=(n,e,t,i=0)=>{for(let s=0;s<e;s++)n.save(),n.rotate(s/e*ct+i),t(s),n.restore()};function Gt(n,e,t,i,s=5){n.beginPath(),n.arc(0,0,t,0,ct),n.arc(0,0,e,0,ct,!0),n.fillStyle=i,n.fill(),s&&(n.lineWidth=s,n.strokeStyle=ln,n.beginPath(),n.arc(0,0,t,0,ct),n.stroke(),n.beginPath(),n.arc(0,0,e,0,ct),n.stroke())}function Ft(n,e,t,i,s,r=4){n.beginPath(),n.arc(e,t,i,0,ct),s&&(n.fillStyle=s,n.fill()),r&&(n.lineWidth=r,n.strokeStyle=ln,n.stroke())}function bt(n,e,t,i,s=0){n.lineJoin=n.lineCap="round";let r=()=>{n.beginPath(),e.forEach((a,o)=>a.length===2?n[o?"lineTo":"moveTo"](a[0],a[1]):a.length===4?n.quadraticCurveTo(...a):n.bezierCurveTo(...a))};s&&(r(),n.lineWidth=t+s*2,n.strokeStyle=ln,n.stroke()),r(),n.lineWidth=t,n.strokeStyle=i,n.stroke()}function oh(n,e,t,i,s,r,a,o=5){let l=()=>{n.beginPath(),n.arc(0,0,t,-i,i),n.arc(0,0,e,i,-i,!0),n.closePath()};l(),n.fillStyle=s,n.fill(),n.save(),n.clip();let c=t-e;n.lineWidth=c*.5,n.strokeStyle=r,n.beginPath(),n.arc(0,0,e,-i,i),n.stroke(),n.fillStyle=r;for(let f=0;f<4;f++){let d=e+c*(.32+f*.1),u=.07*80/d;for(let p=-i-u;p<i+u;p+=u)n.beginPath(),n.arc(Math.cos(p+f%2*u/2)*d,Math.sin(p+f%2*u/2)*d,c*.055*(1-f*.2),0,ct),n.fill()}n.lineWidth=c*.2,n.strokeStyle=a,n.beginPath(),n.arc(0,0,t-1,-i,i),n.stroke(),n.restore(),o&&(l(),n.lineWidth=o,n.strokeStyle=ln,n.lineJoin="round",n.stroke())}function ay(n,e){e.forEach((t,i)=>t.length===2?n[i?"lineTo":"moveTo"](t[0],t[1]):n.quadraticCurveTo(...t)),n.closePath()}function ki(n,e,t){n.save(),n.beginPath(),ay(n,e),n.clip(),t(),n.restore()}function Co(n,e,t,i=5,s="#d5dfea"){Ft(n,e,t,i,s,3),bt(n,[[e-i*.5,t],[e+i*.5,t]],1.8,ln)}function sn(n,e,t,i=56){Gt(n,Zt,i,"#1b222d",5),n.beginPath(),n.arc(0,0,(Zt+i)/2+1,0,ct),n.lineWidth=5,n.strokeStyle=e,n.stroke(),n.beginPath(),n.arc(0,0,(Zt+i)/2+2,0,ct),n.lineWidth=1.6,n.strokeStyle=t,n.stroke()}var zu=(n,e,t,i,s,r,a=0,o='900 %px "Arial Black", Arial')=>{n.save(),n.translate(t,i),n.rotate(a),n.font=o.replace("%",s),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.lineWidth=s*.26,n.strokeStyle=ln,n.strokeText(e,0,0),n.fillStyle=r,n.fillText(e,0,0),n.restore()},oy={berserker(n){Gt(n,Zt,96,"#4a0d1a"),ut(n,6,()=>{let e=[[52,-26],[84,-52],[96,-42],[124,-30],[112,-12],[124,8],[98,12],[88,30],[62,22]];Ne(n,e,"#ff3348",0),ki(n,e,()=>{Ne(n,[[50,2],[92,-10],[130,0],[98,40],[50,34]],"#a30f2b",0),bt(n,[[62,-28],[86,-46],[98,-38],[122,-29]],7,"#ff9aa6")}),Ne(n,e,null,5.5),bt(n,[[70,-12],[84,-18],[92,-8],[106,-14]],3.5,ln)}),sn(n,"#d5dee8","#fff"),ut(n,6,()=>Ne(n,[[52,-7],[70,0],[52,7]],"#eef4fa",4),.52)},guardian(n){Gt(n,Zt,100,"#3c4756"),ut(n,6,()=>{oh(n,66,108,.24,"#fcee0a","#b28a00","#fffbb0")},ct/12),ut(n,6,()=>{let e=[[58,-22],[92,-34],[118,-26],[126,0],[118,26],[92,34],[58,22]];Ne(n,e,"#8fa3b8",0),ki(n,e,()=>{n.fillStyle="#56677b",n.fillRect(50,4,80,40),bt(n,[[92,-31],[116,-23],[123,0]],7,"#e3edf6")}),Ne(n,e,null,5.5),Ne(n,[[80,-12],[104,-12],[110,0],[104,12],[80,12]],"#4da3ff",4)}),sn(n,"#4da3ff","#dff0ff")},assassin(n){Gt(n,Zt,86,"#191327"),ut(n,6,e=>{let t=[[46,10],[70,-44,126,-34],[104,-12,100,18],[92,46,58,42]];Ne(n,t,e%2?"#2b2440":"#b066ff",0),ki(n,t,()=>{Ne(n,[[46,14],[78,-20,128,-34],[100,0,98,22],[90,50,50,46]],e%2?"#15101f":"#6a2bb8",0),bt(n,[[56,-4],[76,-36,122,-35]],6,e%2?"#6b5a99":"#ead2ff")}),Ne(n,t,null,5.5)}),sn(n,"#b066ff","#f1e2ff")},mage(n){Gt(n,Zt,104,"#0c3b46"),n.save(),n.globalAlpha=1;for(let e of[74,98]){let t=[0,1,2,3,4,5].map(i=>[Math.cos(i*ct/6)*e,Math.sin(i*ct/6)*e]);oi(n,"#29e0d0",10,()=>bt(n,[...t,t[0]],4,"#29e0d0"))}n.restore(),ut(n,6,e=>{let t=[[84,-20],[114,-24],[124,-12],[124,12],[114,24],[84,20]];Ne(n,t,"#1fbcae",0),ki(n,t,()=>{n.fillStyle="#0d7a75",n.fillRect(80,4,50,30),bt(n,[[90,-20],[114,-21],[121,-12]],5,"#c4fff8")}),Ne(n,t,null,5.5);let i=[[[95,-9],[113,0],[95,9]],[[95,0],[113,0]],[[95,-9],[113,-9],[95,9],[113,9]],[[104,-10],[104,10]],[[95,-9],[113,9]],[[113,-9],[95,0],[113,9]]][e];bt(n,i,4.5,"#eafffc",2.5)}),sn(n,"#29e0d0","#eafffc",60)},hunter(n){Gt(n,Zt,88,"#16332c"),ut(n,5,()=>{let e=[[48,26],[64,-30],[100,-50],[126,-14],[104,-18],[96,10],[112,22],[80,44]];Ne(n,e,"#2f7d5c",0),ki(n,e,()=>{Ne(n,[[48,28],[70,-8],[98,-20],[96,12],[114,24],[80,46]],"#17483a",0),bt(n,[[65,-29],[100,-47],[124,-15]],6,"#a4f5cf")}),Ne(n,e,null,5.5),oi(n,"#00f0ff",10,()=>bt(n,[[66,14],[76,-14],[98,-30]],5,"#7ff8ff"))}),sn(n,"#ffa53d","#ffe2b8")},mechcat(n){for(let e of[-1,1])n.save(),n.scale(e,1),Ne(n,[[34,-84],[92,-126],[104,-46]],"#ff9f1a",6),Ne(n,[[60,-86],[85,-106],[90,-66]],"#ffd6ea",4),n.restore();Gt(n,Zt,106,"#ff9f1a",6),n.save(),n.beginPath(),n.arc(0,0,103,0,ct),n.arc(0,0,Zt,0,ct,!0),n.clip(),Ne(n,[[-130,10],[0,46],[130,10],[130,130],[-130,130]],"#fff6ea",5),n.fillStyle="rgba(190,90,0,.55)";for(let e=64;e<110;e+=9)for(let t=-110;t<110;t+=9)n.beginPath(),n.arc(t+e%2*4,e,(e-58)/16,0,ct),n.fill();for(let e of[-24,0,24])Ne(n,[[e-8,-112],[e+8,-112],[e,-66]],"#7a3d00",4);n.restore();for(let e of[-1,1])for(let t of[-6,12,30])bt(n,[[e*62,8+t*.6],[e*98,t]],4.5,ln);for(let e of[-1,1]){Ft(n,e*74,78,27,"#ffb84d",5.5),Ft(n,e*74,85,10,"#ff6fae",3);for(let t of[-1,0,1])Ft(n,e*74+t*12,67+Math.abs(t)*4,5,"#ff6fae",2.5)}sn(n,"#00f0ff","#dffcff",54)},rat(n){ut(n,12,()=>Ne(n,[[92,-13],[120,-9],[120,9],[92,13]],"#b8492f",5)),Gt(n,Zt,104,"#d95a3a"),Gt(n,60,82,"#5a2417",4),ut(n,6,()=>{let e=[];for(let t=0;t<6;t++)e.push([93+Math.cos(t*ct/6)*13,Math.sin(t*ct/6)*13]);Ne(n,e,"#d5dee8",4),Ft(n,93,0,5.5,"#5c697a",3)}),ut(n,9,()=>Ne(n,[[58,-8],[78,4],[58,10]],"#ffb39c",3.5)),sn(n,"#ff6b6b","#ffe0dc")},rex(n){Gt(n,Zt,92,"#3b1018"),ut(n,4,()=>{let e=[[58,-34],[92,-40],[118,-34],[126,-14],[126,16],[116,34],[90,40],[58,34]];Ne(n,e,"#e8364a",0),ki(n,e,()=>{n.fillStyle="#961529",n.fillRect(50,14,90,40),n.fillStyle="#ff93a0",n.fillRect(50,-44,90,10)}),Ne(n,e,null,6);for(let t of[-17,0,17])bt(n,[[100,t],[125,t]],4.5,ln);for(let t of[-26,-9,8,25])Ft(n,109,t,5.5,"#e8f0f8",3);Ne(n,[[62,-20],[80,-24],[80,24],[62,20]],"#6d7c8d",4)}),ut(n,4,()=>Co(n,78,0,9),ct/8),sn(n,"#ffd23d","#fff7c9")},octo(n){ut(n,8,e=>{let t=e%2?"#8a5cff":"#29c4ff",i=e%2?"#4a27b0":"#0f6aa8";bt(n,[[60,0],[88,-30,112,-18],[128,0,112,12],[98,20,97,4]],17,i,5),bt(n,[[60,-3],[88,-33,111,-20],[124,-4,111,8]],9,t);for(let[r,a]of[[80,-14],[93,-19],[106,-14]])Ft(n,r,a+5,3.2,"#ffd0ee",0)}),Gt(n,Zt,78,"#6b46e0"),ut(n,8,()=>Ft(n,66,0,6,"#29e0ff",3.5),ct/16),sn(n,"#ff7ad9","#ffe3f7",54)},rider(n){ut(n,2,()=>{for(let e of[-1,1]){let t=[[30,e*82],[66,e*92,92,e*64],[108,e*46,122,e*40]];bt(n,t,14,"#93a2b3",5),bt(n,t,5,"#f3f8ff"),Ft(n,121,e*40,8,"#ff7a1a",4.5)}}),ut(n,2,()=>{n.save(),n.translate(0,-82),Gt(n,16,40,"#171b23",5),n.save(),ut(n,14,()=>bt(n,[[34,0],[40,0]],4,"#5c697a")),ut(n,8,()=>bt(n,[[8,0],[25,0]],3.5,"#d5dfea")),n.restore(),n.beginPath(),n.arc(0,0,25,0,ct),n.lineWidth=5,n.strokeStyle="#ffb000",n.stroke(),Ft(n,0,0,9,"#d5dfea",4),n.restore()});for(let e of[0,ct/2]){n.save(),n.rotate(e),oh(n,60,92,.62,"#ff7a1a","#9c3600","#ffd9b5");for(let t of[-26,0,26])Ne(n,[[72,t-6],[98,t-6],[98,t+6],[72,t+6]],"#93a2b3",4);n.restore()}Gt(n,Zt,70,"#ffb000"),ut(n,6,()=>Ne(n,[[58,-5],[70,-9],[70,9],[58,5]],ln,0)),sn(n,"#d5dfea","#fff",57)},tesla(n){Gt(n,Zt,108,"#24324a"),Gt(n,90,108,"#5b7492",4),oi(n,"#7fdfff",16,()=>ut(n,9,()=>bt(n,[[72,-14],[84,-4],[76,2],[88,14]],4.5,"#dff8ff"))),ut(n,3,()=>{for(let[e,t]of[[64,20],[77,26],[90,30],[103,26]])Ne(n,[[e-5,-t],[e+6,-t],[e+6,t],[e-5,t]],fi(n,0,-t,0,t,"#ffe0b8","#e8893a","#8a4312",.28,.7),4.5);oi(n,"#7fdfff",18,()=>Ft(n,118,0,9,"#eafaff",4))}),sn(n,"#7fdfff","#fff",58)},cactus(n){ut(n,6,()=>{let e=[[54,-20],[84,-42,112,-26],[130,0,112,26],[84,42,54,20]];Ne(n,e,"#3fd67f",0),ki(n,e,()=>{n.fillStyle="#1c8a4d",n.fillRect(50,10,90,40);for(let t of[-14,0,14])bt(n,[[56,t*.7],[86,t*1.6,120,t*.6]],3.5,"#0f5c33");bt(n,[[62,-25],[86,-36,110,-24]],5,"#c8ffdf")}),Ne(n,e,null,5.5);for(let[t,i,s]of[[118,-18,-.7],[125,0,0],[118,18,.7],[92,-34,-1.3],[92,34,1.3]])bt(n,[[t,i],[t+Math.cos(s)*9,i+Math.sin(s)*9]],3,"#fffbe0",2.2)}),ut(n,6,e=>{if(e%2)return Ft(n,88,0,6,"#1c8a4d",4);for(let t=0;t<5;t++)Ft(n,88+Math.cos(t*ct/5)*9,Math.sin(t*ct/5)*9,7,"#ff6fae",3);Ft(n,88,0,5.5,"#fcee0a",3)},ct/12),sn(n,"#59f2a1","#e4fff0",54)},erin(n){Gt(n,Zt,96,"#37424f"),ut(n,3,()=>{let e=[[52,-42],[92,-58],[118,-42],[127,0],[118,42],[92,58],[52,42]];Ne(n,e,"#fcee0a",0),ki(n,e,()=>{n.fillStyle="#c39a00",n.fillRect(40,18,100,50),Ne(n,[[86,-70],[104,-70],[104,70],[86,70]],"#3c4756",4),n.save(),n.translate(95,0),Ne(n,[[-9,-12],[9,-12],[9,12],[-9,12]],"#00f0ff",4),n.restore(),bt(n,[[93,-55],[116,-40],[124,0]],6,"#fffcc4")}),Ne(n,e,null,6);for(let t of[-34,34])Co(n,72,t,5.5);bt(n,[[104,26],[112,34],[106,40],[114,48]],3.5,ln)}),sn(n,"#8fa3b8","#f0f6fb")},jack(n){Gt(n,Zt,116,"#c96a14",6),ut(n,6,()=>{oh(n,60,114,.17,"#ffa53d","#a8520a","#ffe3bd",4.5),Ft(n,88,0,.1,null,0)},ct/12),ut(n,6,()=>{Ft(n,88,0,21,"#2a1a10",5.5),Ft(n,88,0,14,fi(n,78,-12,98,12,"#fff2b0","#e8b52a","#8d620a"),4),Ft(n,88,0,5,"#b03018",3)});for(let e=0;e<4;e++)n.save(),n.rotate(e*ct/4+ct/24*2),Ne(n,[[108,-6],[127,0],[108,6]],"#ff2a55",4),n.restore();sn(n,"#ff2a55","#ffd0da",57)},dj(n){Gt(n,Zt,120,"#15121c",6);for(let t=72;t<116;t+=6)n.beginPath(),n.arc(0,0,t,0,ct),n.lineWidth=1.4,n.strokeStyle="#3a3247",n.stroke();n.save(),n.globalAlpha=.28;for(let t of[.5,.5+ct/2])n.beginPath(),n.moveTo(0,0),n.arc(0,0,118,t,t+.5),n.closePath(),n.fillStyle="#fff",n.fill();n.restore();let e=[22,34,16,44,28,38,18,30,46,20,36,26];ut(n,24,t=>{let i=e[t%12];Ne(n,[[66,-5],[66+i,-7],[66+i,7],[66,5]],t%2?"#ff7ad9":"#7fdfff",3.5)}),Gt(n,Zt,64,"#ff4fc4",5),n.beginPath(),n.arc(0,0,58,0,ct),n.lineWidth=4,n.strokeStyle="#ffd0f0",n.stroke(),ut(n,4,()=>Ft(n,112,0,6.5,"#fcee0a",4))},spam(n){Gt(n,Zt,104,"#e8a800"),ut(n,6,e=>{n.save(),n.translate(90,0),n.rotate(.35);let t=34,i=25;Ne(n,[[-i,-t],[i,-t],[i,t],[-i,t]],"#ffffff",5.5),Ne(n,[[i,-t],[i,t],[-4,0]],"#ffe24a",4.5),bt(n,[[-i,-t],[-6,-5]],3.5,ln),bt(n,[[-i,t],[-6,5]],3.5,ln),e%2?(Ft(n,2,0,11,"#ff2a55",4.5),zu(n,"!",2,0,15,"#fff",Math.PI/2)):Ft(n,2,0,8,"#00c8f0",4),n.restore()}),sn(n,"#fcee0a","#fffce0")},nova(n){Gt(n,Zt,118,"#0b2a55",6),Gt(n,104,118,"#1586c4",4),ut(n,8,e=>{oi(n,"#00f0ff",6,()=>{bt(n,[[58,0],[76,0],[84,e%2?9:-9],[100,e%2?9:-9]],4.5,"#4ff5ff"),bt(n,[[62,14],[80,18]],3.5,"#1fb8dc")}),Ft(n,98,e%2?9:-9,6,"#eaffff",3.5),Ft(n,82,19,4.5,"#ff7ad9",3)}),ut(n,4,()=>{Ne(n,[[80,-17],[104,-17],[104,17],[80,17]],"#123d78",5),bt(n,[[86,-9],[98,9]],4.5,"#ff7ad9"),bt(n,[[98,-9],[86,9]],4.5,"#ff7ad9");for(let e of[-10,0,10])bt(n,[[106,e],[113,e]],4,"#d5dfea")},ct/16),sn(n,"#00f0ff","#eaffff",57)},raven(n){for(let[e,t,i,s,r]of[[12,1,"#4b2a80","#22113f","#c48bff"],[12,.82,"#2a2338","#120e1b","#8d79b8"],[9,.62,"#7a3fd0","#3c1a75","#e2c6ff"]])ut(n,e,()=>{n.scale(t,t);let a=[[50,14],[84,-30,128,-26],[116,-14,118,-4],[104,-4,104,8],[84,14,60,34]];Ne(n,a,i,0),ki(n,a,()=>{Ne(n,[[50,18],[90,-8,130,-26],[120,0,104,12],[84,24,58,40]],s,0),bt(n,[[58,0],[86,-24,124,-25]],4.5,r)}),Ne(n,a,null,5)},t*3);sn(n,"#b066ff","#f1e2ff",54)},twins(n){for(let e of[0,1]){n.save(),n.beginPath(),n.rect(e?0:-140,-140,140,280),n.clip(),Gt(n,Zt,118,e?"#f2f7fb":"#1fb3aa",6),Gt(n,98,118,e?"#aebccb":"#0c6f70",4),n.fillStyle=e?"#a9b7c6":"#0c7c7a";for(let t=10;t<100;t+=9)for(let i=-96;i<96;i+=9)Math.hypot(i,t)<96&&(n.beginPath(),n.arc(i+t%2*4,t,t/28,0,ct),n.fill());n.restore()}for(let[e,t]of[[-1,"#eafffc"],[1,"#1fb3aa"]])for(let i of[-58,58])bt(n,[[e*26,i],[e*52,i],[e*62,i*.75],[e*94,i*.75]],4.5,t,2);bt(n,[[0,-118],[0,-Zt]],7,"#fcee0a",4),bt(n,[[0,Zt],[0,118]],7,"#fcee0a",4),zu(n,"0",-77,0,46,"#eafffc"),zu(n,"1",77,0,46,"#29e0d0"),sn(n,"#fcee0a","#fff",53)},chrono(n){ut(n,16,()=>Ne(n,[[104,-9],[124,-7],[124,7],[104,9]],"#d99a2b",4.5)),Gt(n,Zt,112,"#f0b83c",5.5),Gt(n,56,98,"#dff6ff",5),ut(n,12,e=>bt(n,[[e%3?88:80,0],[95,0]],e%3?4:7,ln)),n.save(),n.rotate(-.95),Ne(n,[[50,-6],[84,-4],[92,0],[84,4],[50,6]],"#2d6fb8",3.5),n.restore(),n.save(),n.rotate(-2.45),Ne(n,[[50,-8],[72,-7],[80,0],[72,7],[50,8]],"#ff2a55",3.5),n.restore(),ut(n,8,()=>Co(n,105,0,4.5,"#fff3c4"),ct/16),sn(n,"#f0b83c","#fff3c4",57)},david(n){Gt(n,Zt,116,"#e3e9ef",6),Gt(n,98,116,"#b7c3cf",4),ut(n,8,()=>{Ne(n,[[62,-13],[96,-13],[96,13],[62,13]],fi(n,0,-13,0,13,"#ffffff","#d5dee6","#97a5b3",.3,.7),4.5);for(let e of[-5,4])bt(n,[[68,e],[90,e]],2.4,"#7d8b99")}),ut(n,16,e=>{n.save(),n.translate(108,0),n.rotate(e%2?1:.7),Ne(n,[[-12,0],[0,-9,13,0],[0,9,-12,0]],"#f6c343",3.5),n.restore()}),bt(n,[[70,70],[60,54],[72,44],[64,30]],3.5,"#5c697a"),bt(n,[[-88,-58],[-72,-52],[-70,-36]],3.5,"#5c697a"),sn(n,"#f6c343","#fff6d6",57)},sheep(n){ut(n,11,()=>Ft(n,100,0,27,"#c9a7ff",6)),Ft(n,0,0,104,"#c9a7ff",0),ut(n,11,()=>{n.beginPath(),n.arc(98,0,19,-1.2,1.2),n.lineWidth=7,n.strokeStyle="#f3e9ff",n.stroke()}),ut(n,9,()=>Ft(n,78,0,19,"#dcc6ff",4.5),.2),ut(n,9,()=>{n.beginPath(),n.arc(77,2,10,.2,5),n.lineWidth=4,n.strokeStyle="#8a63d8",n.stroke()},.2),ut(n,3,()=>oi(n,"#fcee0a",8,()=>Ne(n,[[92,-4],[104,-20],[103,-7],[115,-8],[100,14],[102,1]],"#fcee0a",4))),Gt(n,Zt,64,"#e9dcff",5),sn(n,"#7fdfff","#fff",54)},maiden(n){ut(n,12,e=>Ne(n,[[92,-9],[e%2?114:127,0],[92,9]],e%2?"#d8b46a":"#c4d0dd",4.5)),Gt(n,Zt,100,"#2c2533",5.5),Gt(n,90,100,"#d8b46a",4),ut(n,12,e=>{Ne(n,[[56,-7],[78,-13,88,0],[78,13,56,7]],e%2?"#c22b52":"#5a3fa8",4),bt(n,[[62,-4],[76,-7]],3,e%2?"#ff9ab0":"#c0a8ff")}),ut(n,12,()=>Ft(n,84,0,4.5,"#d8b46a",3),ct/24),sn(n,"#d8b46a","#fff1cf",55)},theseus(n){let e=[["#ff9a4d","#a8501a","#ffd9b5"],["#a9b7c6","#5c697a","#f0f6fb"],["#4fb8ad","#1f6e68","#c4fff8"],["#d9c08a","#8a7038","#fff3cf"],["#c25b5b","#6e2424","#ffc4c4"],["#8fa3b8","#4a5a6c","#e3edf6"],["#ffb36b","#a8601a","#ffe6cc"]],t=[118,108,124,110,120,106,116];Gt(n,Zt,96,"#20262f"),ut(n,7,i=>{oh(n,55,t[i],.41,...e[i],5.5),Co(n,t[i]-14,16,4.6),Co(n,t[i]-14,-16,4.6)}),ut(n,7,()=>{for(let i of[70,82,94])bt(n,[[i,-8],[i,8]],4,"#f0f6fb",2.5)},ct/14),sn(n,"#ffb36b","#fff",57)},proteus(n){let e=[[44,24],[58,-40,104,-44],[130,-40,124,-20],[118,-4,104,-14],[90,-20,88,4],[88,34,60,46]];ut(n,7,()=>{Ne(n,e,"#ff7ad9",6),ki(n,e,()=>{Ne(n,[[44,30],[70,-10,108,-20],[130,-10,100,10],[90,40,56,54]],"#c22f9b",0),bt(n,[[62,-18],[78,-36,104,-37]],7,"#ffe3f7")})}),ut(n,7,t=>Ft(n,114+t%3*3,20,5+t%2*3,t%2?"#7fdfff":"#ff7ad9",4)),sn(n,"#7fdfff","#fff",56)},host(n){n.scale(.94,.94),Gt(n,Zt,88,"#2b1145"),ut(n,8,e=>{let t=e%2?1:-1,i=[[52,10*t],[74,-34*t,98,-8*t],[112,10*t,124,-12*t]];bt(n,i,15,"#6a2bb8",5),bt(n,i.map(s=>s.map((r,a)=>a%2?r-3:r)),6,"#cf9bff")}),ut(n,4,()=>{Ne(n,[[70,0],[90,-24,112,0],[90,24,70,0]],"#fdf2ff",5.5),Ft(n,91,0,10,"#ff2a8a",4),Ne(n,[[91,-8],[94,0],[91,8],[88,0]],ln,0),Ft(n,95,-4,2.4,"#fff",0)},ct/16),sn(n,"#ff2a8a","#ffd0e6",56)},undead(n){Gt(n,Zt,92,"#16382c"),oi(n,"#59f2a1",12,()=>ut(n,5,()=>Ft(n,76,0,6,"#8dffc4",0),ct/10)),ut(n,10,()=>{bt(n,[[54,-8],[84,-22,98,4]],9,"#8d9688",4.5),bt(n,[[56,-10],[84,-24,97,0]],4,"#f4f3df")}),ut(n,5,()=>{let e=[[94,-20],[116,-24,124,-4],[126,16,110,20],[104,20,104,13],[92,13],[84,0,94,-20]];n.save(),n.translate(105,0),n.rotate(Math.PI/2),Ft(n,0,-5,20,"#ecebd6",5.5),Ne(n,[[-11,8],[11,8],[9,22],[-9,22]],"#ecebd6",5),n.fillStyle="#ecebd6",n.fillRect(-9,4,18,8),Ft(n,-8,-4,5.6,"#0f2a20",0),Ft(n,8,-4,5.6,"#0f2a20",0),Ft(n,-8,-4,2.4,"#8dffc4",0),Ft(n,8,-4,2.4,"#8dffc4",0),bt(n,[[-3,14],[-3,21]],2.6,ln),bt(n,[[4,14],[4,21]],2.6,ln),n.restore()}),sn(n,"#59f2a1","#e4fff0",55)}};function ku(n,e){oy[e](n),n.save(),n.globalCompositeOperation="destination-out",n.beginPath(),n.arc(0,0,Zt-2.5,0,ct),n.fill(),n.restore()}var or=Math.PI*2,Gi=272,ra=80,Vu=n=>n&&n.stops?Vu(n.stops[n.stops.length>>1]):typeof n=="string"&&n[0]==="#"?n:null;function ly(){let n=[],e=[],t={M:[1,0,0,1,0,0],fillStyle:"#000",strokeStyle:"#000",lineWidth:1,shadowBlur:0,globalAlpha:1,clip:!1,erase:!1},i=[],s=(d,u)=>{let p=t.M;return[p[0]*d+p[2]*u+p[4],p[1]*d+p[3]*u+p[5]]},r=()=>Math.sqrt(Math.abs(t.M[0]*t.M[3]-t.M[1]*t.M[2])),a=()=>i[i.length-1],o=(d,u,p,m,y,h)=>{let[x,M,v,_,A,b]=t.M;t.M=[x*d+v*u,M*d+_*u,x*p+v*m,M*p+_*m,x*y+v*h+A,M*y+_*h+b]},l=(d,u)=>{for(let p=1;p<=d;p++)a().p.push(s(...u(p/d)))},c=()=>{let d={stops:[],addColorStop(u,p){d.stops.push(p)}};return d},f={save(){e.push({...t})},restore(){t=e.pop()||t},translate(d,u){o(1,0,0,1,d,u)},scale(d,u){o(d,0,0,u,0,0)},rotate(d){o(Math.cos(d),Math.sin(d),-Math.sin(d),Math.cos(d),0,0)},beginPath(){i=[]},closePath(){a()&&(a().closed=!0)},moveTo(d,u){i.push({p:[s(d,u)],l:[d,u]})},lineTo(d,u){if(!a())return f.moveTo(d,u);a().p.push(s(d,u)),a().l=[d,u]},quadraticCurveTo(d,u,p,m){let[y,h]=a().l;l(6,x=>{let M=1-x;return[M*M*y+2*M*x*d+x*x*p,M*M*h+2*M*x*u+x*x*m]}),a().l=[p,m]},bezierCurveTo(d,u,p,m,y,h){let[x,M]=a().l;l(8,v=>{let _=1-v;return[_*_*_*x+3*_*_*v*d+3*_*v*v*p+v*v*v*y,_*_*_*M+3*_*_*v*u+3*_*v*v*m+v*v*v*h]}),a().l=[y,h]},arc(d,u,p,m,y,h){let x=y-m;h&&x>0&&(x-=or),!h&&x<0&&(x+=or);let M=Math.abs(x)>or-.01,v=Math.max(4,Math.min(64,Math.ceil(Math.abs(x)*Math.sqrt(p*r())*1.15)));if(M){i.push({p:Array.from({length:v},(_,A)=>s(d+Math.cos(A/v*or)*p,u+Math.sin(A/v*or)*p)),closed:!0,r:p*r(),c:s(d,u),l:[d+p,u]});return}(!a()||a().r)&&i.push({p:[]});for(let _=0;_<=v;_++){let A=m+x*_/v;a().p.push(s(d+Math.cos(A)*p,u+Math.sin(A)*p))}a().l=[d+Math.cos(y)*p,u+Math.sin(y)*p]},rect(d,u,p,m){f.moveTo(d,u),f.lineTo(d+p,u),f.lineTo(d+p,u+m),f.lineTo(d,u+m),f.closePath()},clip(){t.clip=!0},createLinearGradient:c,createRadialGradient:c,fillRect(){},strokeRect(){},fillText(){},strokeText(){},setLineDash(){},drawImage(){},measureText:()=>({width:10}),fill(){let d=Vu(t.fillStyle),u=i.length&&i[0].r>78;if(!d||t.erase||t.globalAlpha<.6||t.clip&&!u||d==="#05060a"||!i.length||i[0].p.length<3)return;let p=i[0],m=i.slice(1).filter(y=>y.r&&p.r&&y.r<p.r);p.r&&p.r<66&&Math.hypot(...p.c)<2||n.push({p:p.p,holes:m.map(y=>y.p),c:d,neon:t.shadowBlur>0})},stroke(){let d=Vu(t.strokeStyle),u=t.lineWidth*r();if(!(!d||t.erase||t.globalAlpha<.6||t.clip||d==="#05060a"||u<(t.shadowBlur>0?2.5:4))){for(let p of i)if(p.r){if(p.r<62)continue;let m=p.p.length,y=h=>Array.from({length:m},(x,M)=>[p.c[0]+Math.cos(M/m*or)*h,p.c[1]+Math.sin(M/m*or)*h]);n.push({p:y(p.r+u/2),holes:[y(p.r-u/2)],c:d,neon:t.shadowBlur>0})}else if(p.p.length>1){let m=p.closed?[...p.p,p.p[0]]:p.p,y=[],h=[];m.forEach((x,M)=>{let v=m[Math.max(0,M-1)],_=m[Math.min(m.length-1,M+1)],A=Math.hypot(_[0]-v[0],_[1]-v[1])||1,b=-(_[1]-v[1])/A*u/2,g=(_[0]-v[0])/A*u/2;y.push([x[0]+b,x[1]+g]),h.unshift([x[0]-b,x[1]-g])}),n.push({p:[...y,...h],holes:[],c:d,neon:t.shadowBlur>0})}}}};for(let d of["fillStyle","strokeStyle","lineWidth","shadowBlur","globalAlpha"])Object.defineProperty(f,d,{get:()=>t[d],set:u=>{t[d]=u}});return Object.defineProperty(f,"globalCompositeOperation",{set:d=>{t.erase=d==="destination-out"},get:()=>"source-over"}),{g:f,out:n}}var cy=n=>{let e=0;for(let t=0,i=n.length-1;t<n.length;i=t++)e+=n[i][0]*n[t][1]-n[t][0]*n[i][1];return Math.abs(e/2)},yp=(n,e,t)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++)n[s][1]>t!=n[r][1]>t&&e<(n[r][0]-n[s][0])*(t-n[s][1])/(n[r][1]-n[s][1])+n[s][0]&&(i=!i);return i};function Gu(n,e){let t=n.attributes.position,i=[];for(let r=0;r<t.count;r+=3)(t.getY(r)>e||t.getY(r+1)>e||t.getY(r+2)>e)&&i.push(r,r+1,r+2);let s=new zt;for(let r of["position","normal","uv","color"]){let a=n.attributes[r];if(!a)continue;let o=new Float32Array(i.length*a.itemSize);i.forEach((l,c)=>{for(let f=0;f<a.itemSize;f++)o[c*a.itemSize+f]=a.array[l*a.itemSize+f]}),s.setAttribute(r,new on(o,a.itemSize))}return s}function Wu(n,e,t,i,s,r){let{g:a,out:o}=ly();(n==="crown"?ku:Hu)(a,e);let l=t/128,c=new Float32Array(ra*ra),f=Gi/ra,d=[],u=[],p=[],m=0,y=0;for(let g of o){let w=cy(g.p);if(w<55)continue;let N=1e9,R=-1e9,B=1e9,$=-1e9;for(let[ve,$e]of g.p)N=Math.min(N,ve),R=Math.max(R,ve),B=Math.min(B,$e),$=Math.max($,$e);let q=[],P=ve=>Math.max(0,Math.min(ra-1,Math.floor((ve+Gi/2)/f)));for(let ve=P(B);ve<=P($);ve++)for(let $e=P(N);$e<=P(R);$e++){let yt=($e+.5)*f-Gi/2,de=(ve+.5)*f-Gi/2;yp(g.p,yt,de)&&!g.holes.some(Le=>yp(Le,yt,de))&&q.push(ve*ra+$e)}let k=q.length?q.map(ve=>c[ve]).sort((ve,$e)=>ve-$e):[c[P((B+$)/2)*ra+P((N+R)/2)]],Q=n==="crown"&&g.holes.length&&w>9e3,Z=Q?.03*y++:Math.min(s*1.7,k[Math.floor(k.length*.62)]),se=s*(w>9e3?.8:w>1300?1:w>350?.62:.4),H=Math.min(Z+se,n==="crown"?s*2.1:9);for(let ve of q)c[ve]=Math.max(c[ve],H);let te=ve=>ve.map($e=>new me($e[0]*l,$e[1]*l)),ne=new si(te(g.p));for(let ve of g.holes)ne.holes.push(new $s(te(ve)));let ae=Math.min(.045,Math.sqrt(w)*l*.09),Ie=8e-4*(m++%40),K;try{K=new ui(ne,{depth:Math.max(.02,H-ae),bevelEnabled:!0,bevelThickness:ae,bevelSize:ae,bevelOffset:-ae*.5,bevelSegments:1,curveSegments:1})}catch{continue}K=K.index?K.toNonIndexed():K,K.rotateX(Math.PI/2).translate(0,i+H-ae*1+Ie,0);let ye=new Ve(g.c),Pe=K.attributes.position,Ye=K.attributes.uv,_e=new Float32Array(Pe.count*3);for(let ve=0;ve<Pe.count;ve++){let $e=Pe.getX(ve),yt=Pe.getZ(ve);Ye.setXY(ve,.5+$e/l/Gi,.5-yt/l/Gi),r&&Pe.setY(ve,Pe.getY(ve)+r*Math.max(0,1-Math.hypot($e,yt)/t)),_e.set([ye.r,ye.g,ye.b],ve*3)}K.setAttribute("color",new on(_e,3));let Me=K.groups[0].count,Wt=(ve,$e)=>{let yt=new zt;for(let de of["position","normal","uv","color"]){let Le=K.attributes[de];yt.setAttribute(de,new on(Le.array.slice(ve*Le.itemSize,$e*Le.itemSize),Le.itemSize))}return yt};g.neon?p.push(Gu(Wt(0,Pe.count),i+.03)):(d.push(Gu(Wt(0,Me),i+.03)),u.push(Gu(Wt(Me,Pe.count),i+.03)))}let h=g=>(g=g.filter(w=>w.attributes.position.count)).length?$t(g):null,x={cap:h(d),side:h(u),neon:h(p)},M=h([...d,...u,...p]);for(let g of["normal","uv","color"])M.deleteAttribute(g);let v=ah(M,.002);v.computeVertexNormals(),x.ink=v;let _=document.createElement("canvas");_.width=_.height=512;let A=_.getContext("2d");A.scale(512/Gi,512/Gi),A.translate(Gi/2,Gi/2),(n==="crown"?ku:Hu)(A,e);let b=new Ss(_);return b.colorSpace=un,b.anisotropy=4,x.map=b,x}var Vi=Math.PI*2,Ut=(n,e,t)=>new U(n,e,t);function Mp({paint:n,neon:e,inkMat:t,inkOf:i,cvTex:s,once:r,cel:a}){let o=P=>{P=P.index?P.toNonIndexed():P;for(let k of Object.keys(P.attributes))["position","normal","uv"].includes(k)||P.deleteAttribute(k);return P.computeVertexNormals(),P},l=P=>(P=P.index?P.toNonIndexed():P,P),c=(P,k,Q,Z=0,se=0,H=0,te=.07)=>{let ne=new si,ae=P/2-te,Ie=k/2-te,K=Math.min(ae,Ie)*.35;return[[-ae+K,-Ie],[ae-K,-Ie],[ae,-Ie+K],[ae,Ie-K],[ae-K,Ie],[-ae+K,Ie],[-ae,Ie-K],[-ae,-Ie+K]].forEach((ye,Pe)=>ne[Pe?"lineTo":"moveTo"](...ye)),ne.closePath(),o(new ui(ne,{depth:Q-2*te,bevelEnabled:!0,bevelSize:te,bevelThickness:te,bevelSegments:1}).translate(Z,se,H-Q/2+te))},f=(P,k,Q,Z,se=16)=>l(new In(P,se,se>>1).translate(k,Q,Z)),d=(P,k)=>new Qs(P.map(Q=>new me(...Q)),k),u=(P,k,Q)=>P.applyQuaternion(new kn().setFromUnitVectors(Ut(0,1,0),k.clone().normalize())).translate(Q.x,Q.y,Q.z),p=(P,k,Q,Z=Q,se=8)=>{let H=k.clone().sub(P);return o(u(new tn(Z,Q,H.length(),se),H,P.clone().add(k).multiplyScalar(.5)))},m=(P,k,Q,Z,se=14)=>o(u(new tn(P*.86,P,k,se),Q,Z));function y(P,k,Q,Z=10,se=7,H=1){let te=new Mi(P),ne=l(new Fi(te,Z,1,se)),ae=ne.attributes.position,Ie=ne.attributes.uv,K=Ut(0,0,0);for(let ye=0;ye<ae.count;ye++){let Pe=Ie.getX(ye),Ye=k+(Q-k)*Pe;te.getPointAt(Pe,K),ae.setXYZ(ye,K.x+(ae.getX(ye)-K.x)*Ye*H,K.y+(ae.getY(ye)-K.y)*Ye,K.z+(ae.getZ(ye)-K.z)*Ye)}return o(ne)}let h=()=>n(8558260,{metalness:.32,roughness:.34}),x=()=>n(12899044,{metalness:.5,roughness:.26}),M=()=>n(2898e3,{metalness:.5,roughness:.4}),v=()=>n(16569866,{metalness:.2,roughness:.4}),_=()=>r("mR",()=>e(16719685,1.35)),A=()=>r("mC",()=>e(3528959,1.7)),b=()=>r("mH",()=>new St({color:new Ve(3,3,3)})),g=(P,k)=>r("mb"+P,()=>{let Q=new Map,Z=[];for(let[H,te,ne]of k())Q.has(te)||Q.set(te,[]),Q.get(te).push(H),ne||Z.push(H);let se=[...Q].map(([H,te])=>({g:$t(te),m:H}));return se.ink=Z.length?i($t(Z)):null,se});function w(P,k,Q=0,Z=0,se=0){let H=new at;H.position.set(Q,Z,se);for(let te of P){let ne=new nt(te.g,te.m);ne.castShadow=!te.m.isMeshBasicMaterial,ne.receiveShadow=ne.castShadow,ne.userData.m=te.m,H.add(ne)}return P.ink&&H.add(new nt(P.ink,t)),k.add(H),H}let N={};N[0]=()=>{let P=new at,k=new at;P.add(k);let Q=(H,te,ne,ae)=>{let Ie=new In(1,9,7,0,Vi,0,Math.PI*.5);return Ie.scale(1.5*ne,.98*ne,1.3*ne).translate(0,ae,0),Ie};w(g("crab",()=>{let H=[],te=(ne,ae,Ie,K)=>{let ye=o(Q(0,0,ne,ae)),Pe=ye.attributes.position;for(let Ye=0;Ye<Pe.count;Ye++)Pe.setX(Ye,Math.max(Ie,Math.min(K,Pe.getX(Ye))));return o(ye)};H.push([te(.95,1.32,-9,9),M()],[te(1.03,1.32,-.36,.36),h()],[te(1,1.32,.46,9),h()],[te(1,1.32,-9,-.46),h()]),H.push([o(d([[0,.78],[.75,.8],[1.26,1.08],[1.32,1.3],[0,1.34]],12).scale(1.12,1,1)),M()]),H.push([c(.62,.16,.5,0,2.3,.1),x()],[c(.4,.06,.12,0,2.4,.2,.02),A(),1],[c(.4,.06,.12,0,2.4,-.02,.02),A(),1]);for(let ne of[-1,1])H.push([c(.66,.78,1.1,ne*1.5,1.62,.1,.12),h()],[c(.2,.5,.72,ne*1.86,1.62,.12,.06),x()],[f(.17,ne*1.5,1.66,.68),_(),1],[m(.25,.1,Ut(0,0,1),Ut(ne*1.5,1.66,.65)),M()],[c(.34,.07,.5,ne*.92,2.13,.05,.02).rotateZ(0),v()]);for(let[ne,ae,Ie]of[[0,1.66,.19],[-.4,1.4,.23],[.4,1.4,.23]])H.push([m(Ie+.09,.2,Ut(ne*.35,.25,1),Ut(ne,ae,1.18-(ae-1.4)*.5)),M()],[f(Ie,ne*1.03,ae+.02,1.25-(ae-1.4)*.5),_(),1]);for(let ne of[-1,1])H.push([y([Ut(ne*.26,1.06,1.12),Ut(ne*.36,.84,1.42),Ut(ne*.1,.6,1.5)],.13,.03,6,6),x()]);return H}),k);let Z=[];for(let H of[-1,1])for(let te of[0,1,2]){let ne=[.55,-.15,-.8][te],ae=w(g("leg"+H+te,()=>{let Ie=Ut(0,0,0),K=Ut(H*.82,.42,[.32,0,-.35][te]),ye=Ut(H*1.24,-1.12,[.55,0,-.6][te]),Pe=[[p(Ie,K,.2,.17),M()],[f(.25,K.x,K.y,K.z,10),x()]];return Pe.push([y([K,K.clone().lerp(ye,.42).add(Ut(H*.26,.1,0)),ye],.3,.03,8,6,.8),h()],[c(.1,.42,.14,K.x+H*.32,K.y-.42,K.z,.03),v()]),Pe}),P,H*1.18,1.14,ne);ae.userData.s=H,ae.userData.p=(te+(H>0?1:0))%2,Z.push(ae)}let se=[-1,1].map(H=>{let te=w(g("arm"+H,()=>[[p(Ut(0,0,0),Ut(H*.34,.05,.62),.19,.17),M()],[f(.24,H*.34,.05,.62,10),x()],[y([Ut(H*.34,.05,.6),Ut(H*.42,.02,1),Ut(H*.16,0,1.3)],.34,.24,6,7),h()],[y([Ut(H*.3,0,1.2),Ut(H*.38,0,1.62),Ut(H*-.1,0,2.02)],.26,.03,8,6),x()]]),P,H*.86,.98,.75),ne=w(g("jaw"+H,()=>[[y([Ut(0,0,0),Ut(H*-.34,0,.34),Ut(H*-.22,0,.82)],.2,.03,8,6),x()]]),te,H*.12,0,1.18);return{A:te,J:ne,s:H}});return{root:P,step(H,te){let ne=Math.min(1,te.v/60),ae=H*(6+ne*9);k.position.y=.05*Math.sin(ae*2)*(.4+ne),k.rotation.z=.05*Math.sin(ae)*ne,Z.forEach(Ie=>{let K=Math.sin(ae+Ie.userData.p*Math.PI);Ie.rotation.z=Ie.userData.s*Math.max(0,K)*.3*(.18+ne),Ie.rotation.y=Math.cos(ae+Ie.userData.p*Math.PI)*.26*ne});for(let Ie of se){let K=Math.pow(Math.max(0,Math.sin(H*3.2+Ie.s)),6);Ie.J.rotation.y=Ie.s*(-.34+.42*K),Ie.A.rotation.y=Ie.s*.12*Math.sin(H*1.6),Ie.A.rotation.x=-.12-.1*Math.sin(H*2.1+Ie.s)}}}},N[2]=()=>{let P=new at,k=new at;P.add(k);let Q=1.62,Z=Q+.34,se=ne=>ne.rotateZ(-Math.PI/2),H=w(g("wheel",()=>{let ne=[];ne.push([o(se(d([[1.1,-.62],[1.42,-.62],[Q,-.42],[Q,.42],[1.42,.62],[1.1,.62],[1.1,-.62]].reverse(),22))),M()]);for(let ae=0;ae<22;ae++)ne.push([c(1.02,.12,.26,0,Q+.02,0,.03).rotateX(ae/22*Vi),h()]);for(let ae of[-1,1]){let Ie=[[0,ae*.5],[.55,ae*.62],[.98,ae*.5],[1.14,ae*.46],[1.14,ae*.3],[0,ae*.3]];ne.push([o(se(d(ae>0?Ie.reverse():Ie,18))),h()]),ne.push([se(new Fn(1.2,.085,6,30).rotateX(Math.PI/2).translate(0,ae*.58,0)).toNonIndexed(),x()]);for(let K=0;K<6;K++)ne.push([c(.08,.34,.2,ae*.6,.8,0,.02).rotateX(K/6*Vi),K%2?_():v(),K%2]),ne.push([m(.07,.1,Ut(ae,0,0),Ut(ae*.6,.86,0),6).rotateX((K+.5)/6*Vi),x()])}for(let[ae,Ie,K]of[[-.36,0,11],[0,.5,11],[.36,0,11]])for(let ye=0;ye<K;ye++)ne.push([o(new Js(.17,.46,7).translate(ae,Q+.26,0).rotateX((ye+Ie)/K*Vi)),x()]);return ne}),k,0,Z,0);w(g("pods",()=>{let ne=[[p(Ut(-1.05,0,0),Ut(1.05,0,0),.2,.2,10),M()]];for(let ae of[-1,1])ne.push([c(.5,.56,1.1,ae*1.18,0,.1,.1),h()],[c(.08,.26,.5,ae*1.45,.04,0,.02),_(),1],[c(.3,.08,.6,ae*1.18,.3,.1,.03),v()]),ne.push([p(Ut(ae*1.18,0,.6),Ut(ae*1.18,0,1.16),.2,.2,8),x()],[m(.13,.03,Ut(0,0,1),Ut(ae*1.18,0,1.18),8),_(),1]);return ne}),k,0,Z,0);let te=0;return{root:P,step(ne,ae,Ie){te+=Ie*(ae.v>25?ae.v/22.8/Q:2.2),H.rotation.x=te;let K=ae.v>60?0:1;k.rotation.z=.07*Math.sin(ne*2.3)*K,k.position.y=Math.abs(Math.sin(ne*17))*.05}}};let R=()=>r("veins",()=>s(512,256,P=>{let k=P.createLinearGradient(0,0,0,256);k.addColorStop(0,"#2a6fd0"),k.addColorStop(.3,"#2b2f8c"),k.addColorStop(1,"#3a1f78"),P.fillStyle=k,P.fillRect(0,0,512,256),P.lineCap=P.lineJoin="round";for(let[Q,Z]of[[24,"rgba(53,216,255,.28)"],[12,"#35d8ff"],[4,"#eaffff"]]){P.lineWidth=Q,P.strokeStyle=Z;for(let se=0;se<8;se++){let H=se*64+32;P.beginPath(),P.moveTo(H,70),P.bezierCurveTo(H+26,96,H-24,118,H+6,150),P.stroke(),P.beginPath(),P.moveTo(H+32,118),P.lineTo(H+32+(se%2?9:-9),146),P.stroke()}P.beginPath();for(let se=0;se<=32;se++)P[se?"lineTo":"moveTo"](se*16,200+(se%2?10:-10));P.stroke()}})),B={value:0},$=P=>{let k=P.clone(),Q=P.onBeforeCompile;return k.onBeforeCompile=Z=>{Q&&Q(Z),Z.uniforms.sw=B,Z.vertexShader=`uniform float sw;
`+Z.vertexShader.replace(/#include <begin_vertex>|vec3 transformed = position \+ normal \* 0.042;/,se=>se+`
{ float k = max(0., -position.y), a = atan(position.z, position.x); transformed.x += sin(sw * 3.2 + position.y * 2.1 + a * 2.) * k * .16; transformed.z += cos(sw * 2.7 + position.y * 2.4 + a * 3.) * k * .16; }`)},k.customProgramCacheKey=()=>"sway"+(P===t),k};N[5]=()=>{let P=new at,k=new at;P.add(k);let Q=w(r("mbbell",()=>{let H=d([[1.42,-.06],[1.62,.02],[1.66,.2],[1.55,.62],[1.24,1.06],[.78,1.36],[.36,1.48],[0,1.5]],32),te=r("bellM",()=>a(new gn({map:R(),emissive:16777215,emissiveMap:R(),emissiveIntensity:.55,metalness:.25,roughness:.16,envMapIntensity:1.5}))),ne=[{g:H,m:te}];return ne.ink=i(H),ne}),k);w(g("jelly",()=>{let H=[[o(d([[0,-.34],[.8,-.34],[1.3,-.2],[1.5,.02],[0,.04]],18)),M()],[f(.42,0,1.44,0).scale(1,1,1),A(),1],[new Fn(.48,.09,8,24).rotateX(Math.PI/2).translate(0,1.47,0).toNonIndexed(),x()]];for(let te=0;te<6;te++){let ne=te/6*Vi+Math.PI/2,ae=Ut(Math.cos(ne),-.12,Math.sin(ne));H.push([m(.33,.36,ae,ae.clone().multiplyScalar(1.56),12),h()],[f(.22,ae.x*1.72,ae.y*1.7,ae.z*1.72),_(),1])}return H}),k);let Z=r("mbcables",()=>{let H=[[],[],[]],te=[];for(let ae=0;ae<9;ae++){let Ie=ae/9*Vi+.2,K=ae%3?.95:.5,ye=1.5+ae*7%4*.22,Pe=Math.cos(Ie),Ye=Math.sin(Ie),_e=Ut(Pe*K*1.55,-ye,Ye*K*1.55);H[ae%3].push(y([Ut(Pe*K,-.25,Ye*K),Ut(Pe*K*1.05,-ye*.5,Ye*K*1.05),_e],.12,.06,9,6)),te.push(y([_e,_e.clone().add(Ut(Pe*.05,-.36,Ye*.05))],.15,.02,3,6))}let ne=[[H[0],$(x())],[H[1],$(v())],[H[2],$(h())],[te,$(_())]].map(([ae,Ie])=>({g:$t(ae),m:Ie}));return ne.ink=i($t([...H.flat(),...te])),ne.inkM=$(t),ne}),se=w(Z,k);return se.children[se.children.length-1].material=Z.inkM,{root:P,step(H,te){B.value=H;let ne=Math.sin(H*3.4);k.position.y=2.45+.16*Math.sin(H*1.9),Q.scale.set(1-.05*ne,1+.07*ne,1-.05*ne),k.rotation.x=Math.min(.35,te.v/900),k.rotation.z=.06*Math.sin(H*1.3)}}};let q={};return{has:P=>!!N[P],take(P){let k=(q[P]||(q[P]=[])).pop()||N[P]();return k.all||(k.all=[],k.root.traverse(Q=>{Q.isMesh&&Q.userData.m&&(Q.userData.m=Q.material,k.all.push(Q))})),k.yaw=null,k},give(P,k){q[P].push(k)},step(P,k,Q,Z){P.yaw==null&&(P.yaw=Z.dir||0);let se=(Z.dir==null?0:Z.dir-P.yaw)%Vi;if(se>Math.PI&&(se-=Vi),se<-Math.PI&&(se+=Vi),P.yaw+=se*(1-Math.exp(-Q*9)),P.root.rotation.y=P.yaw,P.step(k+(P.ph||(P.ph=Math.random()*9)),Z,Q),P.hot!==Z.flash){P.hot=Z.flash;for(let H of P.all)H.material=Z.flash?b():H.userData.m}}}}var Yn=Math.PI*2,Xu=(n,e,t)=>Math.max(e,Math.min(t,n)),Po=40,Ln=26;function Sp({gridFloor:n,scene:e,U:t,paint:i,steel:s,neon:r,inkMat:a,inkOf:o,cvTex:l,add:c,glowTex:f,colOf:d,once:u,cel:p,CYAN:m,PINK:y}){let h=T=>T/t,x=270,M=470,v=T=>(T-x)/t,_=T=>(T-M)/t,A=T=>{T=T.index?T.toNonIndexed():T;for(let I of Object.keys(T.attributes))["position","normal","uv"].includes(I)||T.deleteAttribute(I);return T.morphAttributes={},T},b=(T,I,D,z=0,ee=0,G=0)=>new Cn(h(T),h(I),h(D)).translate(h(z),h(ee),h(G)),g=(T,I,D,z=20,ee=0)=>new tn(h(T),h(I),h(D),z).translate(0,h(ee+D/2),0),w=(T,I,D=0,z=36)=>new Fn(h(T),h(I),8,z).rotateX(Math.PI/2).translate(0,h(D),0),N=(T,I,D=.5)=>new Jt(h(T),h(I)).rotateX(-Math.PI/2).translate(0,h(D),0),R=(T,I=.5,D=40)=>new os(h(T),D).rotateX(-Math.PI/2).translate(0,h(I),0);function B(T,I,D,z,ee=[0,0,1,0,1,1,0,1]){let G=new zt,V=[T,I,D,T,D,z],oe=[0,1,2,0,2,3];return G.setAttribute("position",new gt(V.flat(),3)),G.setAttribute("uv",new gt(oe.flatMap(j=>[ee[j*2],ee[j*2+1]]),2)),G.computeVertexNormals(),G}function $(T,I,D){let z=new U(...T),ee=new U(...I),G=z.distanceTo(ee),V=new tn(D,D,G,6);return V.applyQuaternion(new kn().setFromUnitVectors(new U(0,1,0),ee.clone().sub(z).normalize())),V.translate((z.x+ee.x)/2,(z.y+ee.y)/2,(z.z+ee.z)/2)}let q=T=>(T.wrapS=T.wrapT=Ii,T.anisotropy=8,T),P=T=>q(Object.assign(new vn(T),{colorSpace:un,needsUpdate:!0})),k=()=>u("hazT",()=>q(l(64,64,T=>{T.fillStyle="#fcee0a",T.fillRect(0,0,64,64),T.fillStyle="#0b0b0f";for(let I of[-64,0,64])T.beginPath(),T.moveTo(I,64),T.lineTo(I+32,64),T.lineTo(I+96,0),T.lineTo(I+64,0),T.fill()}))),Q=(T=16777215)=>u("hazM"+T,()=>p(new gn({map:k(),color:T,metalness:.35,roughness:.42}))),Z=u("ledT",()=>q(l(128,8,T=>{T.fillStyle="#000",T.fillRect(0,0,128,8),T.fillStyle="#fff",T.fillRect(0,0,26,8)}))),se=u("chevT2",()=>q(l(64,64,T=>{let I=T.createLinearGradient(0,64,0,0);I.addColorStop(0,"#123a6a"),I.addColorStop(1,"#5a1f6e"),T.fillStyle=I,T.fillRect(0,0,64,64),T.lineWidth=11,T.lineJoin="round",T.strokeStyle="#dff8ff",T.beginPath(),T.moveTo(8,48),T.lineTo(32,20),T.lineTo(56,48),T.stroke()}))),H=u("windT",()=>q(l(128,256,T=>{T.lineCap="round";for(let I=0;I<9;I++){let D=8+I*14,z=I*97%256,ee=50+I*31%60;for(let G of[0,256,-256]){let V=T.createLinearGradient(0,z+G+ee,0,z+G);V.addColorStop(0,"rgba(210,255,246,0)"),V.addColorStop(1,"rgba(230,255,250,.95)"),T.strokeStyle=V,T.lineWidth=4,T.beginPath(),T.moveTo(D,z+G+ee),T.lineTo(D,z+G),T.moveTo(D-6,z+G+9),T.lineTo(D,z+G),T.lineTo(D+6,z+G+9),T.stroke()}}}))),te=u("swirlT",()=>l(256,256,T=>{T.translate(128,128);let I=T.createRadialGradient(0,0,8,0,0,126);I.addColorStop(0,"#fff"),I.addColorStop(.25,"rgba(255,255,255,.55)"),I.addColorStop(1,"rgba(255,255,255,.12)"),T.fillStyle=I,T.beginPath(),T.arc(0,0,126,0,Yn),T.fill(),T.strokeStyle="#fff",T.lineCap="round";for(let D=0;D<5;D++){T.beginPath();for(let z=0;z<=30;z++){let ee=D*Yn/5+z*.12,G=14+z*3.6;T[z?"lineTo":"moveTo"](Math.cos(ee)*G,Math.sin(ee)*G)}T.lineWidth=9,T.stroke()}})),ne=u("hexT",()=>q(l(128,111,T=>{T.fillStyle="rgba(255,255,255,.22)",T.fillRect(0,0,128,111),T.strokeStyle="#fff",T.lineWidth=5;let I=(D,z)=>{T.beginPath();for(let ee=0;ee<6;ee++)T[ee?"lineTo":"moveTo"](D+Math.cos(ee*Yn/6)*37,z+Math.sin(ee*Yn/6)*37);T.closePath(),T.stroke()};for(let[D,z]of[[0,0],[128,0],[0,111],[128,111],[64,55]])I(D,z)}))),ae=()=>u("flameT",()=>l(96,160,T=>{for(let[I,D,z]of[[44,156,"255,70,10"],[32,122,"255,140,20"],[20,84,"255,225,110"],[10,46,"255,255,240"]]){let ee=T.createLinearGradient(0,160,0,160-D);ee.addColorStop(0,`rgba(${z},.95)`),ee.addColorStop(.6,`rgba(${z},.8)`),ee.addColorStop(1,`rgba(${z},0)`),T.fillStyle=ee,T.beginPath(),T.moveTo(48-I*.6,160),T.bezierCurveTo(48-I*1.3,160-D*.35,48-I*.2,160-D*.55,50,160-D),T.bezierCurveTo(48+I*.5,160-D*.6,48+I*1.25,160-D*.4,48+I*.6,160),T.fill()}})),Ie=()=>u("iceT",()=>l(512,384,T=>{let I=T.createLinearGradient(0,0,512,384);I.addColorStop(0,"#2f6f9c"),I.addColorStop(.5,"#4d9cc4"),I.addColorStop(1,"#2a5f8e"),T.fillStyle=I,T.fillRect(0,0,512,384);let D=5,z=()=>(D=D*16807%2147483647)/2147483647;for(let ee=0;ee<26;ee++){let G=z()*512,V=z()*384,oe=z()*6.3;T.fillStyle=`rgba(${ee%2?"200,240,255":"20,60,110"},${.08+z()*.12})`,T.beginPath();for(let j=0;j<4;j++){let fe=oe+j*1.5+z()*.6,S=30+z()*80;T.lineTo(G+Math.cos(fe)*S,V+Math.sin(fe)*S)}T.fill()}T.lineCap="round";for(let ee=0;ee<9;ee++){let G=z()*512,V=z()*384,oe=z()*6.3;T.beginPath(),T.moveTo(G,V);for(let j=0;j<7;j++)oe+=(z()-.5)*1.1,G+=Math.cos(oe)*38,V+=Math.sin(oe)*38,T.lineTo(G,V);T.strokeStyle="rgba(255,255,255,.75)",T.lineWidth=2.5,T.stroke(),T.strokeStyle="rgba(190,240,255,.25)",T.lineWidth=8,T.stroke()}T.strokeStyle="rgba(235,250,255,.5)",T.lineWidth=26,T.strokeRect(0,0,512,384)})),K={},ye=(T,I,D=256,z=64,ee="#0a0d18")=>K[T+I+D]||(K[T+I+D]=l(D,z,G=>{G.fillStyle=ee,G.beginPath(),G.moveTo(14,2),G.lineTo(D-2,2),G.lineTo(D-14,z-2),G.lineTo(2,z-2),G.closePath(),G.fill(),G.lineWidth=5,G.strokeStyle=I,G.stroke();let V=z*.72;do G.font=`italic 900 ${V}px Rajdhani, "Noto Sans TC", "Microsoft JhengHei", sans-serif`,V-=2;while(G.measureText(T).width>D-44&&V>10);G.textAlign="center",G.textBaseline="middle",G.fillStyle=I,G.fillText(T,D/2,z/2+3)})),Pe=(T,I,D,z)=>new St({map:ye(T,I,D,z),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-3,color:new Ve(1.15,1.15,1.15)}),Ye=(T,I=.5)=>c(null,T,I),_e=i,Me=(T,I,D,z=0)=>{let ee=new nt(T,I);return ee.castShadow=!!(z&1),ee.receiveShadow=!!(z&2),D.add(ee),ee},Wt=[],ve=null,$e={},yt=new Map,de=0,Le=[],Ae=null,We=null,Oe=null,Tt=null,ot=null,Lt=null,Nt=[];function Bt(){ve&&(e.remove(ve),ve.traverse(T=>{T.geometry&&!T.userData.keep&&T.geometry.dispose()}),Wt.forEach(T=>T.dispose()),Wt=[],ve=null,Le=[],Ae=null,We=null)}function J(T){Bt(),Oe=T,x=T.CX,M=T.CY,$e=T.img,ve=new at,e.add(ve);let I=T.HW,D=x-I,z=x+I,ee=T.y0,G=T.len-T.fun,V=T.top,oe=ee-G,j=Y=>ee-Y,fe=new Ve(T.floorCol).lerp(new Ve(16777215),.62).multiplyScalar(1.25),S=(Y,re,le=.5)=>{let Ce=P(Y);return Wt.push(Ce),p(new gn({map:Ce,color:re,roughness:.42,metalness:.25,envMapIntensity:.7,emissive:re,emissiveMap:Ce,emissiveIntensity:le,side:qt}))},L={road:n(S($e.floor,fe),h(I*2)/8,h(I),.6,1),deck:n(S($e.floor,fe.clone().lerp(new Ve(9425151),.6).multiplyScalar(1.45),.8),h(I*2)/8,h(I),.6,1.5),side:S($e.side,new Ve(11187408),.12),ramp:S($e.top,new Ve(14212848),.12),wall:_e(4148592,{metalness:.6,roughness:.36}),dark:_e(1514540,{metalness:.7,roughness:.5}),steel:_e(6977164,{metalness:.8,roughness:.3}),yel:_e(16576010,{roughness:.4}),haz:Q(),nc:r(m,2.2),np:r(y,2),nr:r(16722517,2.4),ny:r(16576010,1.5),white:new St({color:11450584,transparent:!0,opacity:.34,depthWrite:!1}),seam:new St({color:329226,transparent:!0,opacity:.35,depthWrite:!1}),black:new St({color:197642})},O={},W=900,X=(Y,re,le,Ce=!1)=>{let Ze=Math.floor(le/W),ge=O[Ze]||(O[Ze]={m:{},ink:[]});re=A(re),(ge.m[Y]||(ge.m[Y]=[])).push(re),Ce&&ge.ink.push(re)},we=(Y,re,le,Ce)=>{let Ze=I*2;return[(Y-D)/Ze,-Ce/Ze,(re-D)/Ze,-Ce/Ze,(re-D)/Ze,-le/Ze,(Y-D)/Ze,-le/Ze]},Xe=(Y,re,le,Ce,Ze,ge=0)=>{for(let rt=Ce;rt<Ze-.01;){let Je=Math.min(Ze,(Math.floor(rt/W)+1)*W);X(Y,B([v(re),h(ge),_(Je)],[v(le),h(ge),_(Je)],[v(le),h(ge),_(rt)],[v(re),h(ge),_(rt)],we(re,le,rt,Je)),(rt+Je)/2),rt=Je+1e-6}},Re=[[oe,ee]],He=(Y,re)=>{Re=Re.flatMap(([le,Ce])=>re<=le||Y>=Ce?[[le,Ce]]:[[le,Y],[re,Ce]].filter(Ze=>Ze[1]-Ze[0]>.5))};for(let Y of T.chasms)He(j(Y.y+Y.l),j(Y.y));let Qe={};for(let Y of T.cells){let re=Y.grp,le=Qe[re]||(Qe[re]=[1e9,-1e9,1e9,-1e9]);le[0]=Math.min(le[0],Y.x-Y.sw/2),le[1]=Math.max(le[1],Y.x+Y.sw/2),le[2]=Math.min(le[2],Y.y-Y.sl/2),le[3]=Math.max(le[3],Y.y+Y.sl/2)}for(let Y in Qe)He(Qe[Y][2],Qe[Y][3]);for(let[Y,re]of Re){Xe("road",D,z,Y,re);for(let[le,Ce]of[[re,1],[Y,-1]])le>oe+1&&le<ee-1&&(X("side",B([v(D),h(-34),_(le)],[v(z),h(-34),_(le)],[v(z),0,_(le)],[v(D),0,_(le)],[0,0,5,0,5,1,0,1]),le),X("haz",b(I*2,5,9,0,1,0).translate(0,0,_(le-Ce*5)),le,!1),X("nr",b(I*2,3,3,0,-5,0).translate(0,0,_(le+Ce*2)),le))}for(let Y in Qe){let re=Qe[Y];Xe("road",D,re[0],re[2],re[3]),Xe("road",re[1],z,re[2],re[3])}{let Y=B([v(D),0,_(oe)],[v(z),0,_(oe)],[v(x+T.gw),0,_(V)],[v(x-T.gw),0,_(V)],[0,0,1,0,.66,.7,.34,.7]);X("road",Y,oe)}for(let[Y,re]of Re){for(let le of[-1,1])for(let Ce=Y;Ce<re;Ce+=W){let Ze=Math.min(re,Ce+W);X("white",N(4,Ze-Ce,.9).translate(v(x+le*(I-56)),0,_((Ce+Ze)/2)),(Ce+Ze)/2)}for(let le=Math.ceil(Y/60)*60;le+28<re;le+=60)X("ny",N(5,26,.9).translate(0,0,_(le+14)),le);for(let le=Math.ceil(Y/240)*240;le<re;le+=240)X("seam",N(I*2,3,.7).translate(0,0,_(le)),le)}for(let Y=0;Y<10;Y++)for(let re=0;re<2;re++)X((Y+re)%2?"black":"white",N(I/5,11,1.1).translate(v(D+(Y+.5)*I/5),0,_(j(150)+5+re*11)),j(150));if(T.noBoss)for(let Y=-4;Y<4;Y++)for(let re=0;re<2;re++)X(Y+re&1?"black":"yel",N(T.gw/4,10,1.2).translate(v(x+(Y+.5)*T.gw/4),0,_(V+14+re*10)),V);for(let Y=oe;Y<ee+24;Y+=W){let re=Math.min(ee+24,Y+W),le=(Y+re)/2;for(let Ce of[-1,1])X("dark",b(26,42,re-Y,0,-22,0).translate(v(x+Ce*(I+12)),0,_(le)),le)}for(let Y=60;Y<G;Y+=320)for(let re of[-1,1])X("dark",b(30,340,30,0,-190,0).translate(v(x+re*(I+4)),0,_(j(Y))),j(Y)),X(re<0?"nc":"np",b(3,300,3,re*17,-190,14).translate(v(x+re*(I+4)),0,_(j(Y))),j(Y));let lt=Y=>{let re=new si;return[[0,0],[0,Ln-6],[5,Ln],[21,Ln],[25,Ln-5],[25,-12],[0,-12]].forEach(([le,Ce],Ze)=>re[Ze?"lineTo":"moveTo"](h(le)*Y,h(Ce))),re},Mt=[];for(let Y of[-1,1]){let re=[[0,G]];for(let ge of T.gaps)ge.side===Y&&(re=re.flatMap(([rt,Je])=>ge.to<=rt||ge.from>=Je?[[rt,Je]]:[[rt,ge.from],[ge.to,Je]].filter(Rt=>Rt[1]-Rt[0]>1)));let le=lt(Y),Ce=Y<0?"nc":"np",Ze=v(x+Y*I);for(let[ge,rt]of re){let Je=Math.max(1,Math.round((rt-ge)/118)),Rt=(rt-ge)/Je;for(let kt=0;kt<Je;kt++){let rn=j(ge+(kt+.5)*Rt);X(kt%6===3?"yel":"wall",new ui(le,{depth:h(Rt-3),bevelEnabled:!1}).translate(Ze,0,_(rn)-h(Rt-3)/2),rn,!0),X(Ce,b(2.5,2.5,Rt).translate(Ze-Y*h(1),h(16),_(rn)),rn),X(Ce,b(2,2,Rt).translate(Ze+Y*h(24),h(Ln-2),_(rn)),rn),Mt.push(A(B([Ze-Y*h(1.5),h(6),_(rn+Rt/2)],[Ze-Y*h(1.5),h(6),_(rn-Rt/2)],[Ze-Y*h(1.5),h(9),_(rn-Rt/2)],[Ze-Y*h(1.5),h(9),_(rn+Rt/2)],[0,0,Rt/90,0,Rt/90,1,0,1])))}}{let ge=[Ze,_(oe)],rt=[v(x+Y*T.gw),_(V)],Je=h(Ln),Rt=.8;for(let kt=0;kt<3;kt++){let rn=Sn=>[ge[0]+(rt[0]-ge[0])*Sn,ge[1]+(rt[1]-ge[1])*Sn],Mn=rn(kt/3+.01),Nn=rn((kt+1)/3-.01),je=Je+(Rt-Je)*kt/3,pt=Je+(Rt-Je)*(kt+1)/3,Kt=Y*h(25),_t=[[Mn[0],0,Mn[1]],[Nn[0],0,Nn[1]],[Nn[0],pt,Nn[1]],[Mn[0],je,Mn[1]]],ht=_t.map(Sn=>[Sn[0]+Kt,Sn[1],Sn[2]]),hn=(Sn,Hs,Qi,gs)=>Y<0?B(Sn,Hs,Qi,gs):B(Hs,Sn,gs,Qi);X("wall",$t([hn(_t[0],_t[1],_t[2],_t[3]),hn(ht[1],ht[0],ht[3],ht[2]),hn(_t[3],_t[2],ht[2],ht[3]),hn(ht[0],_t[0],_t[3],ht[3]),hn(_t[1],ht[1],ht[2],_t[2])]),oe-1,!0),X(Ce,$([Mn[0],je,Mn[1]],[Nn[0],pt,Nn[1]],.05),oe-1)}}}X("dark",b(I*2+50,Ln+14,24,0,(Ln-14)/2,0).translate(0,0,_(ee+12)),ee,!0),X("haz",B([v(D),h(4),_(ee)],[v(z),h(4),_(ee)],[v(z),h(20),_(ee)],[v(D),h(20),_(ee)],[0,0,14,0,14,1,0,1]),ee);for(let Y of T.gaps){let re=x+Y.side*I,le=j((Y.from+Y.to)/2),Ce=Y.to-Y.from;X("nr",b(5,4,Ce,0,1,0).translate(v(re),0,_(le)),le),X("haz",b(12,3,Ce,0,.6,0).translate(v(re-Y.side*8),0,_(le)),le);let Ze=Me(new Jt(h(Ce),h(46)).rotateY(Math.PI/2).translate(v(re),h(20),_(le)),new St({map:jt(),color:16722517,transparent:!0,opacity:.4,depthWrite:!1,side:qt,blending:wn}),ve);Le.push(rt=>{Ze.material.opacity=.3+.2*Math.sin(rt*5)});let ge=Me(N(64,20,1.6).translate(v(re-Y.side*50),0,_(j(Y.to)-14)),Pe("OUT","#ff2a55",192,60),ve)}for(let Y of T.signs)Me(N(170,40,1.4).translate(0,0,_(j(Y.y))),Pe(Y.txt,Y.col||"#fcee0a",256,60),ve);for(let Y=500;Y<G;Y+=500)if(!T.chasms.some(re=>Y>re.y-60&&Y<re.y+re.l+60)){let re=Me(N(150,56,1).translate(0,0,_(j(Y)-60)),new St({map:K["n"+Y]||(K["n"+Y]=l(192,72,le=>{le.font="italic 900 70px Rajdhani, sans-serif",le.textAlign="center",le.textBaseline="middle",le.fillStyle="#fcee0a",le.fillText(Y,96,38)})),transparent:!0,opacity:.22,depthWrite:!1}),ve)}for(let Y of T.chasms)for(let re of Y.planks){let le=Y.l+14,Ce=(Je,Rt)=>{let kt=[],rn=Math.round(le/27);for(let Mn=0;Mn<rn;Mn++)kt.push(b(re.w-8,7,23,0,-4,-le/2+(Mn+.5)*le/rn));return kt},Ze=j(Y.y+Y.l/2),ge=new at;ge.position.set(v(re.x),0,_(Ze)),ve.add(ge);let rt=$t(Ce().map(A));Me(rt,re.sway?_e(11041605,{metalness:.1,roughness:.7}):L.steel,ge,3),Me(o(rt),a,ge);for(let Je of[-1,1])Me(b(5,9,le,Je*(re.w/2-2),-1,0),L.yel,ge,1);re.sway&&Le.push(Je=>{ge.position.x=v(re.x+Math.sin((Je+re.ph)*1.6)*re.sway),ge.rotation.z=Math.cos((Je+re.ph)*1.6)*.06})}let tt=(Y,re,le,Ce,Ze)=>{let ge=Y.cx-Y.w/2,rt=Y.cx+Y.w/2,Je=j(Y.y),Rt=j(Y.y+Y.l),kt=(je,pt,Kt,_t)=>{let ht=Y.w;return[0,-_t/ht,1,-_t/ht,1,-Kt/ht,0,-Kt/ht]},rn=Ce-le,Mn=Y.l;for(let je=Rt;je<Je-.01;){let pt=Math.min(Je,(Math.floor(je/W)+1)*W),Kt=(je+pt)/2;re("deck",B([v(ge),h(Ce),_(pt)],[v(rt),h(Ce),_(pt)],[v(rt),h(Ce),_(je)],[v(ge),h(Ce),_(je)],kt(ge,rt,je,pt)),Kt);for(let _t of[-1,1]){let ht=v(_t<0?ge:rt),hn=[ht,h(le),_(je)],Sn=[ht,h(le),_(pt)],Hs=[ht,h(Ce),_(pt)],Qi=[ht,h(Ce),_(je)],gs=[0,0,(pt-je)/80,0,(pt-je)/80,1,0,1];re("side",_t<0?B(hn,Sn,Hs,Qi,gs):B(Sn,hn,Qi,Hs,gs),Kt),re("haz",b(6,5,pt-je,0,0,0).translate(ht-_t*h(3),h(Ce-1),_(Kt)),Kt,!0),re(_t<0?"nc":"np",b(2.5,2.5,pt-je).translate(ht+_t*h(1),h(Ce-9),_(Kt)),Kt)}je=pt+1e-6}for(let[je,pt]of[[Je,1],[Rt,-1]]){let Kt=[v(ge),h(le),_(je)],_t=[v(rt),h(le),_(je)],ht=[v(rt),h(Ce),_(je)],hn=[v(ge),h(Ce),_(je)],Sn=[0,0,Y.w/80,0,Y.w/80,1,0,1];re("side",pt>0?B(Kt,_t,ht,hn,Sn):B(_t,Kt,hn,ht,Sn),je),(pt>0?!Y.up:!Y.down)&&re("haz",b(Y.w,5,6).translate(v(Y.cx),h(Ce-1),_(je-pt*3)),je,!0)}let Nn=(je,pt,Kt)=>{re(Kt,Kt==="ramp"?B([v(ge),h(le),_(je)],[v(rt),h(le),_(je)],[v(rt),h(Ce),_(pt)],[v(ge),h(Ce),_(pt)],[0,0,1,0,1,1,0,1]):B([v(rt),h(le),_(je)],[v(ge),h(le),_(je)],[v(ge),h(Ce),_(pt)],[v(rt),h(Ce),_(pt)],[0,0,1,0,1,1.3,0,1.3]),(je+pt)/2);for(let _t of[-1,1]){let ht=v(_t<0?ge:rt),hn=B([ht,h(le),_(je)],[ht,h(le),_(pt)],[ht,h(Ce),_(pt)],[ht,h(Ce),_(pt)],[0,0,1.6,0,1.6,1,1.6,1]);re("side",hn,pt);let Sn=[ht,h(le+6),_(je)],Hs=[ht,h(Ce+12),_(pt)];re("yel",$(Sn,Hs,h(2.6)),pt,!0);for(let Qi of[0,.5,1]){let gs=je+(pt-je)*Qi,tf=le+rn*Qi;re("steel",$([ht,h(tf),_(gs)],[ht,h(tf+6+6*Qi),_(gs)],h(2)),pt)}}};Y.up&&Nn(Je+Y.up,Je,"ramp"),Y.down&&Nn(Rt-Y.down,Rt,"deck")};for(let Y of T.decks)if(Y.lift){let re=new at,le={};ve.add(re),tt(Y,(Ze,ge,rt,Je)=>(le[Ze]||(le[Ze]=[])).push(A(ge)),-14,0);for(let Ze in le)Me($t(le[Ze]),L[Ze],re,3);let Ce=[-1,1].flatMap(Ze=>[-1,1].map(ge=>Me(g(7,7,100,10,-100),L.steel,re,1).position.set(v(Y.cx+Ze*Y.w*.36),0,_(j(Y.y+Y.l/2)+ge*Y.l*.38))));Me(N(80,26,1).translate(v(Y.cx),0,_(j(Y.y)-24)),Pe("LIFT","#fcee0a",192,60),re),Le.push((Ze,ge)=>{re.position.y=h(ge.lv(Y.i)*Po)})}else tt(Y,X,Y.b*Po,Y.h*Po),Me(N(56,22,1).translate(v(Y.cx),h(Y.h*Po),_(j(Y.y)-20)),Pe(`${Y.h+1}F`,"#fcee0a",160,60),ve);for(let Y=700;Y<G-250;Y+=900){let re=j(Y),le=134,Ce=new at,Ze={},ge=[],rt=(Je,Rt,kt,rn)=>{Rt=A(Rt),(Ze[Je]||(Ze[Je]=[])).push(Rt),rn&&ge.push(Rt)};ve.add(Ce);for(let Je of[-1,1]){let Rt=v(x+Je*(I+12));rt("dark",b(18,le-Ln,18,0,(le+Ln)/2,0).translate(Rt,0,_(re)),re,!0),rt("steel",b(28,7,26,0,Ln+3,0).translate(Rt,0,_(re)),re,!0),rt(Je<0?"nc":"np",b(3,le-Ln-14,3,-Je*10,(le+Ln)/2,0).translate(Rt,0,_(re)),re)}rt("dark",b(I*2+60,18,20,0,le+8,0).translate(0,0,_(re)),re,!0),rt("haz",B([v(D-24),h(le+2),_(re+11)],[v(z+24),h(le+2),_(re+11)],[v(z+24),h(le+9),_(re+11)],[v(D-24),h(le+9),_(re+11)],[0,0,20,0,20,.6,0,.6]),re),rt("nc",b(I*2,2.5,2.5,0,le+14,0).translate(0,0,_(re+11)),re),rt("dark",b(164,38,6,0,le-25,0).translate(0,0,_(re)),re,!0),Me(new Jt(h(154),h(32)).translate(0,h(le-25),_(re+4)),new St({map:ye(`GOAL ${Math.max(0,Math.round((G-Y)/10))}M`,"#fcee0a",256,54),color:new Ve(1.3,1.3,1.3)}),Ce);for(let Je in Ze)Me($t(Ze[Je]),L[Je],Ce,1);Me(o($t(ge)),a,Ce),Le.push((Je,Rt)=>{Ce.visible=Rt.py>re+30})}for(let Y of[-1,1])for(let re=200+(Y>0?225:0);re<G-60;re+=450){let le=j(re);if(T.gaps.some(Ze=>Ze.side===Y&&re>Ze.from-20&&re<Ze.to+20))continue;let Ce=v(x+Y*(I+13));X("steel",g(2.6,4,84,8,Ln).translate(Ce,0,_(le)),le,!0),X("steel",$([Ce,h(Ln+82),_(le)],[Ce-Y*h(40),h(Ln+92),_(le)],h(2.4)),le),X("dark",b(26,6,12,0,Ln+92,0).translate(Ce-Y*h(44),0,_(le)),le,!0),X("lamp",b(20,3,9,0,Ln+88,0).translate(Ce-Y*h(44),0,_(le)),le),X("poolL",N(120,120,1.2).translate(v(x+Y*(I-40)),0,_(le)),le)}L.lamp=r(16771520,2.2),L.poolL=c(f(),16767392,.16);for(let Y in O){let re=O[Y];for(let le in re.m)Me($t(re.m[le]),L[le],ve,["road","deck","ramp","side","wall","yel","haz","steel","dark"].includes(le)?le==="road"?2:3:0);re.ink.length&&Me(o($t(re.ink)),a,ve)}if(Mt.length){let Y=Me($t(Mt),new St({map:Z,blending:wn,transparent:!0,depthWrite:!1,side:qt,color:new Ve(1.6,1.6,1.6)}),ve)}for(let Y of T.lowg)Me(new Cn(h(I*2),h(120),h(Y.to-Y.from)).translate(0,h(60),_(j((Y.from+Y.to)/2))),Ye(8015871,.07),ve);if(T.cells.length){let Y=T.cells.length,re=new Cn(1,1,1);Ae=new Ga(re,p(new gn({color:16777215,metalness:.4,roughness:.5})),Y),Ae.receiveShadow=!0,Ae.frustumCulled=!1,Ae.userData.y=new Float32Array(Y),ve.add(Ae)}if(T.chase){We=new at,ve.add(We);let Y=h(1400),re=h(170);Me(new Jt(Y,re,60,1).translate(0,re/2,0),u("virus",()=>new nn({transparent:!0,side:qt,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:"varying vec2 v; uniform float t; void main(){ v = uv; vec3 p = position; p.y += step(.5,uv.y)*(sin(p.x*7.+t*20.)*.35+sin(p.x*2.3-t*9.)*.4); gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"varying vec2 v; uniform float t; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); } void main(){ vec2 g = floor(vec2(v.x*150., v.y*18.-t*8.)); float n = h(g+floor(t*12.)); float s = step(.5, fract(v.y*9.-t*2.)); vec3 c = mix(vec3(.55,0.,.1), vec3(1.6,.16,.35), n*.7+s*.3); c += step(.955,n)*1.4 + smoothstep(.9,1.,v.y)*vec3(2.,1.4,1.6); gl_FragColor = vec4(c, .86); }"})),We),Me(N(1400,2600,3).translate(0,0,h(1300)),Ye(16715840,.5),We);for(let le=-1;le<2;le+=2)Me(new Jt(h(150),h(44)).translate(h(le*100),h(92),.1),Pe("VIRUS","#ffffff",256,64),We)}}let jt=()=>u("beam2",()=>l(8,64,T=>{let I=T.createLinearGradient(0,64,0,0);I.addColorStop(0,"rgba(255,255,255,.95)"),I.addColorStop(1,"rgba(255,255,255,0)"),T.fillStyle=I,T.fillRect(0,0,8,64)})),Ct={},ft=(T,I)=>Ct[T]||(Ct[T]=(()=>{let D=I().map(([G,V,oe=1])=>({g:A(G),m:V,ink:oe})),z=new Map;D.forEach(G=>z.set(G.m,(z.get(G.m)||[]).concat(G.g)));let ee=D.filter(G=>G.ink).map(G=>G.g);return{parts:[...z].map(([G,V])=>[$t(V),G]),ink:ee.length?o($t(ee)):null}})()),xe=(T,I)=>{let D=new at;for(let[z,ee]of T.parts)Me(z,ee,D,3);return T.ink&&Me(T.ink,a,D),I.add(D),D},xt=()=>_e(2304828,{metalness:.75,roughness:.35}),et=()=>s(11451596,.24),st=()=>_e(16576010,{roughness:.36}),C=()=>_e(14688572,{roughness:.34}),E=(T,I,D)=>{let z=Me(T,I,D);return z.userData.own=1,z},ie=(T,I=.8)=>T.r?R(T.r,I):N(T.w,T.l,I),Se=(T,I,D,z=2)=>E(T.r?w(T.r,z,1.5):$t([[T.w,z*2,0,T.l/2],[T.w,z*2,0,-T.l/2],[z*2,T.l,T.w/2,0],[z*2,T.l,-T.w/2,0]].map(([ee,G,V,oe])=>A(b(ee,z*2,G,V,1,oe)))),I,D),pe=T=>(T=T.clone(),T.userData={cp:1},T),Ue=T=>(T-3)/12*Yn,ze={boost(T,I){xe(ft(`boost${T.w}${T.l}`,()=>[[b(T.w+10,5,T.l+10,0,1.5,0),xt()],[b(5,7,T.l+6,-T.w/2-3,3,0),st()],[b(5,7,T.l+6,T.w/2+3,3,0),st()]]),I);let D=pe(se);return D.repeat.set(1,T.l/T.w*.9),D.needsUpdate=!0,E(N(T.w,T.l,4.6),new St({map:D,color:new Ve(1.7,1.7,1.7)}),I),I.rotation.y=-Math.atan2(T.dy,T.dx)-Math.PI/2,(z,ee)=>{D.offset.y=-ee.time*1.8}},bumper(T,I){let D=T.r,z=xe(ft("bump"+D,()=>[[g(D+3,D+6,6,24),xt()],[g(D*.78,D*.86,24,24,5),et()],[g(D,D,9,28,27),_e(16732120,{roughness:.3})],[g(D*.55,D*.95,7,24,36),xt()],[new In(h(D*.4),16,10).translate(0,h(43),0),st()]]),I),ee=E(w(D*.86,2.6,16),r(y,2.4),I);return(G,V)=>{let oe=Xu(1-(V.time-G.hitAt)/.22,0,1);I.scale.set(1+oe*.28,1-oe*.2,1+oe*.28),ee.material.color.set(oe?16777215:y).multiplyScalar(2+oe*3)}},barrel(T,I){let D=T.r;xe(ft("barrel"+D,()=>[[g(D,D,38,22),C()],[g(D+1.8,D+1.8,4,22,1),xt()],[g(D+1.8,D+1.8,4,22,33),xt()],[g(D+.8,D+.8,10,22,14),Q()],[g(D*.3,D*.3,4,12,38),et()]]),I);let z=E(new In(h(4),10,8).translate(0,h(44),0),r(16752688,2),I);return(ee,G)=>{z.material.color.set(16752688).multiplyScalar(1+2*(Math.sin(G.time*7+ee.x)>0))}},spikes(T,I){let D=T.r,z=T.skin==="fire",ee=E(R(D,1.2),c(f(),z?12601864:16722517,.7),I);if(z){E(w(D,2,1.5),r(16742938,1.6),I);let fe=Array.from({length:5},(S,L)=>{let O=L*Yn/4,W=L?D*.5:0,X=new nt(u("flG",()=>$t([0,1,2].map(we=>A(new Jt(h(46),h(74)).translate(0,h(37),0).rotateY(we*Math.PI/3))))),u("flM",()=>new St({map:ae(),transparent:!0,depthWrite:!1,side:qt,blending:wn,color:new Ve(.42,.42,.42)})));return I.add(X),X.position.set(h(Math.cos(O)*W),0,h(Math.sin(O)*W)),X});return(S,L)=>{let O=L.spikesOn(S);ee.material.opacity=O?.95:.3,fe.forEach((W,X)=>{W.visible=O,W.scale.set(.85+.2*Math.sin(L.time*17+X),.75+.4*Math.abs(Math.sin(L.time*11+X*2)),.85+.2*Math.sin(L.time*17+X)),W.rotation.y=Math.sin(L.time*5+X)*.5})}}let G=ft("spkb"+D,()=>[[g(D,D+4,4,32,-1),xt()],[w(D-2,3,3),st()]]);xe(G,I);let V=xe(ft("spk"+D,()=>{let fe=[];for(let S=-D;S<=D;S+=19)for(let L=-D+(Math.round(S/19)&1?9:0);L<=D;L+=19)Math.hypot(L,S)<D-9&&fe.push([new Js(h(6.4),h(30),6).translate(h(L),h(15),h(S)),s(14673904,.18)]);return fe}),I),oe=E(w(D+1,2,4),r(16722517,2),I),j=0;return(fe,S)=>{let L=S.spikesOn(fe),O=fe.on+fe.off,W=!L&&fe.on&&((S.time-(fe.t0||0))%O+O)%O>O-.7;j+=((L?1:.06)-j)*.35,V.scale.y=Math.max(.03,j),oe.material.color.set(W&&Math.sin(S.time*30)>0?16576010:16722517).multiplyScalar(L?2.6:1.3),ee.material.opacity=L?.9:.25}},laser(T,I){let D=ft("lpost",()=>[[g(9,12,6,8),xt()],[g(6.5,6.5,30,8,5),et()],[g(9,7,8,8,33),xt()],[g(3,3,5,8,41),C()]]),z=xe(D,I),ee=xe(D,I),G=E(new tn(h(2.6),h(2.6),1,8).rotateZ(Math.PI/2),r(16722517,3.6),I),V=E(new tn(h(9),h(9),1,10).rotateZ(Math.PI/2),c(null,16722517,.3),I);return G.position.y=V.position.y=h(24),(oe,j)=>{let fe=j.seg(oe,0),S=h(Math.hypot(fe.x2-fe.x1,fe.y2-fe.y1)),L=j.laserOn(oe,j.time),O=!L&&j.laserOn(oe,j.time+.5);I.rotation.y=-Math.atan2(fe.y2-fe.y1,fe.x2-fe.x1),I.position.x=v((fe.x1+fe.x2)/2),I.position.z=_((fe.y1+fe.y2)/2),z.position.x=-S/2,ee.position.x=S/2,G.scale.x=V.scale.x=S;let W=L?1:.16;G.scale.y=G.scale.z=W,V.visible=L,V.scale.y=V.scale.z=1+.15*Math.sin(j.time*40),G.material.color.set(O&&Math.sin(j.time*40)>0?16576010:16722517).multiplyScalar(L?4:1.6)}},magnet(T,I){let D=T.power>0,z=D?16732120:61695,ee=()=>new Fn(h(17),h(7),10,20,Math.PI),G=ft("mag"+D,()=>[[g(28,32,6,24),xt()],[ee().translate(0,h(26),0),_e(D?14688572:2064352,{roughness:.3})],[g(7,7,14,12,12).translate(h(17),0,0),_e(D?14688572:2064352,{roughness:.3})],[g(7,7,14,12,12).translate(h(-17),0,0),_e(D?14688572:2064352,{roughness:.3})],[g(7.6,7.6,7,12,6).translate(h(17),0,0),et()],[g(7.6,7.6,7,12,6).translate(h(-17),0,0),et()]]),V=xe(G,I);E(R(T.r,1),c(f(),z,.35),I),E(w(T.r,1.4,1.5,64),r(z,1.2),I);let oe=[0,1,2].map(()=>E(new Si(.93,1,56).rotateX(-Math.PI/2).translate(0,h(2),0),c(null,z,.6),I));return(j,fe)=>{V.rotation.y=fe.time*.9,oe.forEach((S,L)=>{let O=(((D?-fe.time:fe.time)*.7+L/3)%1+1)%1,W=Math.max(.02,h(j.r)*O);S.scale.set(W,1,W),S.material.opacity=.8*Math.sin(O*Math.PI)})}},mover(T,I){let D=T.len,z=T.skin==="door"||T.lock;if(T.skin==="popup"){let G=u("ad",()=>l(256,160,V=>{V.fillStyle="#f2f6fb",V.fillRect(0,0,256,160),V.fillStyle="#2b6cff",V.fillRect(0,0,256,40),V.fillStyle="#ff2a55",V.fillRect(214,5,34,30),V.fillStyle="#fff",V.font="900 30px sans-serif",V.textAlign="center",V.fillText("\xD7",231,31),V.fillStyle="#05060a",V.font="900 60px sans-serif",V.fillText("\u5EE3\u544A\uFF01",128,122)}));xe(ft("pop"+D,()=>[[b(D,44,8,0,24,0),_e(9413563)]]),I);for(let V of[1,-1]){let oe=E(new Jt(h(D-4),h(40)).translate(0,h(24),h(4.6)),new St({map:G}),I);oe.rotation.y=V>0?0:Math.PI}}else if(T.hp!=null){xe(ft("fwf"+D,()=>{let j=Math.max(1,Math.round(D/95)),fe=[[b(D+8,8,16,0,3,0),xt()],[b(D+4,5,10,0,55,0),xt()]];for(let S=0;S<=j;S++)fe.push([b(9,58,14,-D/2+D*S/j,52/2+3,0),et()]);return fe}),I);let V=pe(ne);V.repeat.set(D/46,1.3),V.needsUpdate=!0;let oe=E(new Jt(h(D),h(52)).translate(0,h(52/2+4),0),new St({map:V,transparent:!0,opacity:.85,side:qt,depthWrite:!1}),I);I.userData.fw=oe}else if(z)xe(ft("door"+D,()=>{let G=Math.max(1,Math.round(D/110)),V=[[b(D+14,9,20,0,58,0),xt()],[b(D,8,22,0,2,0),xt()]];for(let oe=0;oe<G;oe++){let j=D/G,fe=-D/2+j*(oe+.5),S=new Cn(h(j-5),h(50),h(12)).translate(h(fe),h(30),0),L=S.attributes.uv;for(let O=0;O<L.count;O++)L.setXY(O,L.getX(O)*j/44,L.getY(O));V.push([S,Q()],[b(j*.5,13,15,fe,30,0),xt()])}for(let oe of[-1,1])V.push([b(13,66,22,oe*(D/2+3),33,0),et()]);return V}),I);else{let G=T.skin==="sweep",V=G?34:18,oe=G?30:17,j=!T.speed&&T.move==="spin";if(xe(ft("mv"+D+G+j,()=>{let fe=new Cn(h(D),h(oe),h(V)).translate(0,h(oe/2+(j?3:8)),0),S=fe.attributes.uv;for(let O=0;O<S.count;O++)S.setXY(O,S.getX(O)*D/40,S.getY(O));let L=[[fe,G?Q(16728160):Q()]];for(let O of[-1,1])L.push([b(13,oe+5,V+5,O*(D/2-5),oe/2+(j?3:8),0),et()]);return j?L.push([b(D+6,7,V+10,0,2,0),xt()]):T.move==="spin"&&L.push([g(G?24:17,G?30:21,oe+13,20),xt()],[g(G?13:9,G?17:12,7,16,oe+13),st()]),L}),I),!j){let fe=[-1,1].map(S=>E(new In(h(4.5),10,8).translate(h(S*(D/2-5)),h(oe+13),0),r(16722517,2),I));I.userData.l=fe}}let ee=new Ve;return(G,V)=>{let oe=V.seg(G,V.time),j=Xu(1-(V.time-G.hitAt)/.2,0,1);I.position.x=v((oe.x1+oe.x2)/2),I.position.z=_((oe.y1+oe.y2)/2),I.rotation.y=-Math.atan2(oe.y2-oe.y1,oe.x2-oe.x1),I.position.y+=j*.12,I.userData.l&&I.userData.l.forEach(S=>S.material.color.set(16722517).multiplyScalar(1+2.2*(.5+.5*Math.sin(V.time*9))));let fe=I.userData.fw;if(fe){let S=Xu(G.hp/G.hp0,0,1),L=G.flash>0;L&&(G.flash-=1/60),ee.set(L?16777215:S>.5?4182271:16726634),fe.material.color.copy(ee).multiplyScalar(L?3:1.5+.25*Math.sin(V.time*5)),fe.material.opacity=S<.5&&Math.sin(V.time*31)>.6?.3:.85,fe.material.map.offset.y=V.time*.12}}},ice(T,I){E(ie(T,1.4),u("iceM"+!!T.r,()=>{let ee=Ie();return new gn({map:ee,color:10476799,emissive:7325951,emissiveMap:ee,emissiveIntensity:.3,metalness:.2,roughness:.06,envMapIntensity:1.6,transparent:!0,opacity:.8})}),I).receiveShadow=!0,Se(T,r(11074559,1.3),I,1.6);let D=T.r?T.r*1.5:T.w,z=T.r?T.r*1.5:T.l;return xe(ft(`icec${D}${z}`,()=>{let ee=[],G=Math.round(D*z/9e3)+3;for(let V=0;V<G;V++){let oe=5+V*7%8,j=(V*.618%1-.5)*D*.96,fe=((V*.377+.2)%1-.5)*z*.96;Math.abs(j)<D*.42&&Math.abs(fe)<z*.42||ee.push([new js(h(oe)).scale(.7,1.3,.7).translate(h(j),h(oe*.4),h(fe)),_e(13169407,{metalness:.1,roughness:.08})])}return ee.push([new js(h(6)).translate(h(-D*.48),h(3),h(-z*.48)),_e(13169407,{metalness:.1,roughness:.08})]),ee}),I),()=>{}},wind(T,I){let D=Ue(T.dir),z=pe(H),ee=T.r?T.r*2:T.w,G=T.r?T.r*2:T.l,V=E(ie(T,6),new St({map:z,transparent:!0,depthWrite:!1,opacity:.9}),I);z.center.set(.5,.5);let oe=Math.abs(Math.cos(D))>.7;z.repeat.set(oe?G/150:ee/150,oe?ee/260:G/260),T.r&&z.repeat.set(1.4,1.1);let j=V.geometry.attributes.uv;for(let O=0;O<j.count;O++){let W=j.getX(O)-.5,X=j.getY(O)-.5,we=-D-Math.PI/2;j.setXY(O,.5+W*Math.cos(we)-X*Math.sin(we),.5+W*Math.sin(we)+X*Math.cos(we))}z.needsUpdate=!0,E(ie(T,1),Ye(8388576,.08),I),Se(T,r(14221302,.8),I,1);let fe=ft("fan",()=>[[g(22,26,9,20),xt()],[w(20,3,10),et()]]),S=ft("fanb",()=>[0,1,2,3].map(O=>[b(30,3,9).rotateX(.5).translate(h(0),h(11),0).rotateY(O*Math.PI/4),st()])),L=[-1,1].map(O=>{let W=new at;return I.add(W),W.position.set(-Math.cos(D)*h(oe?ee/2-26:0)+(oe?0:O*h(ee/2-34)),0,-Math.sin(D)*h(oe?0:G/2-26)+(oe?O*h(G/2-34):0)),xe(fe,W),xe(S,W)});return(O,W)=>{z.offset.y=-W.time*1.3*O.power,L.forEach(X=>{X.rotation.y=W.time*14})}},portal(T,I){let D=!!T.dst,z=D?3520767:16735432,ee=T.r;xe(ft("port"+ee+D,()=>[[w(ee+5,6,4),xt()],...[0,1,2,3].map(j=>[b(15,14,11,ee+6,7,0).rotateY(j*Yn/4+.4),_e(D?2064352:13645978)])]),I);let G=E(new Jt(h(ee*2),h(ee*2)).rotateX(-Math.PI/2).translate(0,h(5),0),new St({map:te,color:z,transparent:!0,depthWrite:!1}),I),V=E(new tn(h(ee*1.05),h(ee*.9),h(70),28,1,!0).translate(0,h(38),0),c(jt(),z,.5),I),oe=E(w(ee,2.4,9),r(z,2.4),I);return(j,fe)=>{let S=fe.time-j.hitAt<.3;G.rotation.y=fe.time*(D?4:-4),G.material.color.set(z).multiplyScalar(S?4:1.5),V.material.opacity=.4+.2*Math.sin(fe.time*5)+(S?.5:0),oe.position.y=h(4+4*Math.sin(fe.time*3))}},rail(T,I){let D=T.x2-T.x,z=T.y2-T.y,ee=Math.hypot(D,z);xe(ft("rail"+Math.round(ee),()=>{let V=[],oe=Math.max(2,Math.round(ee/40));for(let j of[-10,10])V.push([$([0,h(16),h(j)],[h(ee),h(16),h(j)],h(3.8)),st()]);for(let j=0;j<=oe;j++){V.push([b(7,5,34,ee*j/oe,10,0),xt()]);for(let fe of[-13,13])V.push([b(5,10,5,ee*j/oe,5,fe),et()])}for(let j of[0,ee])V.push([g(18,21,15,20).translate(h(j),0,0),xt()]);return V}),I);for(let V of[0,ee])E(w(11,2.6,16).translate(h(V),0,0),r(m,2.4),I);let G=[0,1,2,3].map(()=>E(new In(h(5),8,6).scale(2.6,.8,.8),r(15400959,2.4),I));return I.rotation.y=-Math.atan2(z,D),(V,oe)=>G.forEach((j,fe)=>j.position.set(h(ee)*((oe.time*.55+fe/4)%1),h(20),h(fe%2?10:-10)))},ramp(T,I){let D=T.w,z=T.l,ee=34,G=h(D/2),V=h(z/2),oe=h(ee);xe(ft(`ramp${D}${z}`,()=>[[$t([B([G,0,V],[G,0,-V],[G,oe,-V],[G,oe,-V]),B([-G,0,-V],[-G,0,V],[-G,oe,-V],[-G,oe,-V]),B([G,0,-V],[-G,0,-V],[-G,oe,-V],[G,oe,-V])]),xt()],[$([-G-.1,h(7),V],[-G-.1,oe+h(12),-V],h(3)),st()],[$([G+.1,h(7),V],[G+.1,oe+h(12),-V],h(3)),st()],...[-1,1].flatMap(fe=>[0,.5,1].map(S=>[$([fe*(G+.1),oe*S,V-2*V*S],[fe*(G+.1),oe*S+h(7+5*S),V-2*V*S],h(2.2)),et()]))]),I),E(B([-G,.03,V],[G,.03,V],[G,oe+.03,-V],[-G,oe+.03,-V]),Oe&&Oe.rampM||he(),I);let j=E($([-G,oe,-V],[G,oe,-V],h(2.6)),r(y,2.6),I);return(fe,S)=>j.material.color.set(y).multiplyScalar(1.8+Math.sin(S.time*6))},belt(T,I){let D=Ue(T.dir),z=Math.abs(Math.cos(D))>.7,ee=z?T.l:T.w,G=z?T.w:T.l,V=P($e.belt);V.userData.cp=1,V.repeat.set(1,G/(ee*$e.belt.height/$e.belt.width)),E(N(ee-10,G,5),p(new gn({map:V,metalness:.3,roughness:.5,emissive:16777215,emissiveMap:V,emissiveIntensity:.25})),I).receiveShadow=!0,xe(ft(`belt${ee}|${G}`,()=>[[b(9,11,G+6,-ee/2,4,0),xt()],[b(9,11,G+6,ee/2,4,0),xt()],[new tn(h(7),h(7),h(ee),12).rotateZ(Math.PI/2).translate(0,h(1),h(G/2)),et()],[new tn(h(7),h(7),h(ee),12).rotateZ(Math.PI/2).translate(0,h(1),h(-G/2)),et()]]),I);for(let oe of[-1,1])E(b(2.5,2.5,G,oe*ee/2,10.5,0),r(16576010,1.5),I);return I.rotation.y=-D-Math.PI/2,(oe,j)=>{V.offset.y=-j.time*120*(oe.power||1)/(ee*$e.belt.height/$e.belt.width)}},turn(T,I){let D=T.r;xe(ft("turnb"+D,()=>[[g(D+7,D+10,5,48),xt()],[w(D+5,3,5,56),st()]]),I);let z=new at;return I.add(z),xe(ft("turn"+D,()=>[[g(D,D,8,48,1),_e(3819112)],[g(15,19,9,16,8),et()],...[0,1,2,3,4,5].map(ee=>[b(D*.62,4,13,D*.6,10,0).rotateY(ee*Yn/6),ee%2?_e(3520767,{roughness:.3}):_e(16735432,{roughness:.3})])]),z),E(w(D-3,2,9.5,56),r(m,1.8),z),(ee,G)=>{z.rotation.y=-G.time*(ee.speed||.5)*Yn}},switch(T,I){let D=T.r;xe(ft("swb"+D,()=>[[g(D+7,D+11,6,28),xt()],[w(D+4,3,6),et()]]),I);let z=xe(ft("swc"+D,()=>[[g(D-2,D,12,28),st()],[g(D*.5,D*.62,3,20,12),xt()]]),I),ee=E(w(D+13,2,2,48),r(16576010,2),I);return(G,V)=>{z.position.y=h(G.on?-4:5),ee.visible=!G.on;let oe=1+.14*Math.sin(V.time*6);ee.scale.set(oe,1,oe)}},oneway(T,I){let D=T.w||380,z=pe(se);z.repeat.set(Math.round(D/40),1),z.needsUpdate=!0,E(N(D,40,1.6),new St({map:z,blending:wn,transparent:!0,depthWrite:!1}),I);let ee=E(new Jt(h(D),h(30)).translate(0,h(15),0),new St({map:jt(),color:m,transparent:!0,opacity:.4,side:qt,depthWrite:!1,blending:wn}),I);return E(b(D,4,5,0,2,0),r(m,2.2),I),xe(ft("ow"+D,()=>[-1,1].map(G=>[b(12,34,14,G*(D/2-6),17,0),xt()])),I),(G,V)=>{z.offset.y=-V.time*1.2}},chip(T,I){let D=new at;I.add(D);let z=E(new js(h(17)).scale(1,1.25,.6),T.had?_e(4879492,{transparent:!0,opacity:.5}):p(new gn({color:55551,emissive:51455,emissiveIntensity:.7,metalness:.4,roughness:.12})),D);Me(o(z.geometry),a,D).userData.own=1;let ee=E(w(24,1.8,0),r(T.had?3828346:m,T.had?.8:2.2),D);return E(R(30,1),c(f(),m,T.had?.15:.6),I),T.had||E(new tn(h(9),h(14),h(110),16,1,!0).translate(0,h(56),0),c(jt(),m,.35),I),(G,V)=>{D.position.y=h(30+Math.sin(V.time*4+(G.idx||0))*5),D.rotation.y=V.time*2,ee.rotation.x=Math.sin(V.time*2)*.5}},pit(T,I){return E(R(T.r,1.2),new St({color:131848}),I),E(w(T.r,4,1.5),r(16722517,1.8),I),xe(ft("pit"+T.r,()=>[[w(T.r+8,5,2),Q()]]),I),()=>{}},tube(T,I){let z=Array.from({length:41},(Qe,lt)=>{let Mt=Oe.tubePt(T,lt/40);return new U(h(Mt.x-T.x),h(Mt.z),h(Mt.y-T.y))}),ee=new U(0,h(4),0),G=new U(h(T.ex-T.x),h(4),h(T.ey-T.y)),V=new Mi([ee,...z,G]),oe=h(26);E(new Fi(V,90,oe,16),u("tubeGl",()=>new gn({color:10476799,transparent:!0,opacity:.2,roughness:.04,metalness:.2,envMapIntensity:2.6,depthWrite:!1,side:qt})),I);let j=[],fe=new U,S=new U,L=new U(0,0,1),O=Math.max(6,Math.round(V.getLength()/2.6));for(let Qe=0;Qe<=O;Qe++)V.getPointAt(Qe/O,fe),V.getTangentAt(Qe/O,S),j.push(A(new Fn(oe*1.05,h(3.4),6,24).applyQuaternion(new kn().setFromUnitVectors(L,S)).translate(fe.x,fe.y,fe.z)));let W=$t(j),X=E(W,et(),I);X.castShadow=!0,E(o(W),a,I);let we=[0,1,2,3].map(()=>E(new Fn(oe*.8,h(3),6,24),r(y,2.6),I)),Xe=ft("tbm"+T.r,()=>[[g(T.r+10,T.r+15,7,32),xt()],[w(T.r+6,5,8),_e(16732120,{roughness:.3})]]);xe(Xe,I);let Re=new at;Re.position.set(G.x,0,G.z),I.add(Re),xe(Xe,Re);let He=E(new Jt(h(T.r*2),h(T.r*2)).rotateX(-Math.PI/2).translate(0,h(9),0),new St({map:te,color:y,transparent:!0,depthWrite:!1}),I);return(Qe,lt)=>{let Mt=lt.tubeOpen(Qe);He.rotation.y=lt.time*4,He.material.color.set(Mt?y:3752014).multiplyScalar(Mt?1.6:1),we.forEach((tt,Y)=>{let re=(lt.time*.5+Y/4)%1;V.getPointAt(re,tt.position),V.getTangentAt(re,S),tt.quaternion.setFromUnitVectors(L,S),tt.visible=Mt})}}},he=()=>u("rampM",()=>{let T=P($e.top);return p(new gn({map:T,emissive:16777215,emissiveMap:T,emissiveIntensity:.12,metalness:.3,roughness:.4,side:qt}))});function ue(T,I){e.remove(I.G),I.G.traverse(D=>{if(D.userData.own){D.geometry.dispose();let z=D.material.map;z&&z.userData.cp&&z.dispose()}}),yt.delete(T)}function Be(T){de++;let I=_(T.camy),D=T.tr;D.time=T.time;for(let z of D.props){if(z.dead||!ze[z.type])continue;let ee=z.type==="rail"?Math.max(z.y,z.y2):z.type==="tube"?Math.max(z.y,z.ey):z.y,G=z.type==="rail"?Math.min(z.y,z.y2):z.type==="tube"?Math.min(z.y,z.ey):z.y,V=yt.get(z);if(!(_(ee)>I-78&&_(G)<I+26)){V&&(V.G.visible=!1,V.s=de);continue}if(!V){if(z.type==="belt"&&!$e.belt||z.type==="ramp"&&!$e.top)continue;let j=new at;e.add(j),V={G:j,up:ze[z.type](z,j)},yt.set(z,V)}V.s=de,V.G.visible=!0,V.G.position.set(v(z.x),h(z.deck?D.lv(z.deck.i)*Po:0),_(z.y)),V.up(z,D)}for(let[z,ee]of yt)ee.s!==de&&ue(z,ee)}let Ke=Mp({paint:i,neon:r,inkMat:a,inkOf:o,cvTex:l,once:u,cel:p}),F=new Map,ce=0;function Ee(T,I,D,z,ee){ce++;for(let G of T){let V=F.get(G.id);if(!V){let fe=new at;V={G:fe,sk:G.sk,M:Ke.take(G.sk)},fe.add(V.M.root),Me(R(34,1.5),u("mobSh",()=>new St({map:f(),color:0,transparent:!0,opacity:.6,depthWrite:!1})),fe),Me(w(40,2,2,40),u("mobRg",()=>r(16722517,1.6)),fe),e.add(fe),F.set(G.id,V)}V.n=ce,V.G.position.set(v(G.x),h(G.z),_(G.y)),V.G.scale.setScalar(G.k||1);let oe=Math.hypot(G.vx,G.vy),j=G.sk===2;Ke.step(V.M,I,D,{v:oe,flash:G.flash,dir:j&&oe>40?Math.atan2(G.vx,G.vy):Math.atan2(ee-G.x,z-G.y)})}for(let[G,V]of F)V.n!==ce&&(e.remove(V.G),V.G.remove(V.M.root),V.G.traverse(oe=>{oe.geometry&&oe.geometry.dispose()}),Ke.give(V.sk,V.M),F.delete(G))}let De=[];function ke(T,I,D){T.forEach((z,ee)=>{let G=De[ee];if(!G){let j=new at;G=De[ee]={G:j,c:Me(new Jt(1,1).translate(0,.5,0),new St({transparent:!0,alphaTest:.35,side:qt}),j),b:Array.from({length:6},(fe,S)=>Me(new Jt(1,1).translate(0,.5,0),new St({transparent:!1,alphaTest:.35,side:qt,color:S>4?329226:4016760}),j)),s:Me(R(34,1.5),new St({map:f(),color:0,transparent:!0,opacity:.6,depthWrite:!1}),j),r:Me(w(40,2,2,40),r(16722517,1.6),j)},e.add(j)}G.G.visible=!0;let V=u("mobT"+z.img.src,()=>{let j=new vn(z.img);return j.colorSpace=un,j.needsUpdate=!0,j});G.c.material.map!==V&&(G.c.material.map=V,G.c.material.needsUpdate=!0);let oe=h(104)*(z.k||1);G.c.scale.set(oe*z.face,oe*z.img.height/z.img.width,1),G.c.position.y=h(4+Math.sin(D*7+z.x*.05)*3),G.G.position.set(v(z.x),h(z.z),_(z.y)),G.G.rotation.y=I,G.c.rotation.x=-.5,G.c.material.color.setScalar(z.flash?2.6:1.35),G.c.rotation.y=Math.sin(D*1.7+ee*2)*.32,G.b.forEach((j,fe)=>{j.material.map!==V&&(j.material.map=V,j.material.onBeforeCompile=L=>{L.fragmentShader=L.fragmentShader.replace("#include <map_fragment>","diffuseColor.a = texture2D(map, vMapUv).a;")},j.material.needsUpdate=!0),j.scale.copy(G.c.scale),j.rotation.copy(G.c.rotation),j.position.copy(G.c.position);let S=-(fe+1)*h(2.1);j.translateZ(S)})});for(let z=T.length;z<De.length;z++)De[z].G.visible=!1}let Ge=()=>u("rock",()=>new io(h(16),0)),dt=[],Te=(T,I)=>dt[T]||(dt[T]=I()),wt=[],it=[],Fe=null;function At(T,I){let D=T?T.shots:[];for(let V=0;V<Math.max(D.length,dt.length);V++){let oe=Te(V,()=>{let j=new at;return Me(Ge(),_e(9081244,{metalness:.1,roughness:.8}),j,1),Me(u("rockI",()=>o(Ge())),a,j),e.add(j),j});oe.visible=V<D.length,oe.visible&&(oe.position.set(v(D[V].x),h(22),_(D[V].y)),oe.rotation.set(I*9,I*7,0))}let z=T?T.rings:[];for(let V=0;V<Math.max(z.length,wt.length);V++){let oe=wt[V]||(wt[V]=Me(new tn(1,1,h(26),64,1,!0).translate(0,h(13),0),c(jt(),y,.95),e));if(oe.visible=V<z.length,oe.visible){oe.position.set(v(z[V].x),0,_(z[V].y));let j=Math.max(.01,h(z[V].r));oe.scale.set(j,1,j),oe.material.color.copy(d(z[V].col||"#ff4fd8")).multiplyScalar(2)}}let ee=T?T.bolts.filter(V=>V.t<=0):[];for(let V=0;V<Math.max(ee.length,it.length);V++){let oe=it[V]||(it[V]=(()=>{let j=new at;for(let fe=0;fe<3;fe++){let S=[0,0,0],L=[];for(let O=1;O<10;O++){let W=[(Math.random()-.5)*1.5,O*2,(Math.random()-.5)*1.5];L.push(A($(S,W,.13-fe*.03))),S=W}Me($t(L),r(fe?8380415:16777215,4),j)}return e.add(j),j})());oe.visible=V<ee.length&&ee[V].fx>0,oe.visible&&(oe.position.set(v(ee[V].x),0,_(ee[V].y)),oe.rotation.y=Math.floor(I*30)*1.7,oe.children.forEach((j,fe)=>{j.visible=(Math.floor(I*30)+fe)%2===0}))}let G=T&&T.shield;if(G&&!Fe){Fe=new at;let V=new tn(1,1,h(46),28,1,!0,Math.PI/2-1.13,2.26).translate(0,h(27),0);Me(V,new St({map:ne,color:16576010,transparent:!0,opacity:.85,side:qt,depthWrite:!1}),Fe),e.add(Fe)}if(Fe&&(Fe.visible=!!G,G)){let V=h(G.r);Fe.position.set(v(G.x),0,_(G.y)),Fe.scale.set(V,1,V),Fe.rotation.y=-G.a;let oe=Fe.children[0].material;oe.opacity=G.off?.2:.85,oe.color.set(G.hit?16777215:16576010).multiplyScalar(G.hit?3:1.5)}}let _n=()=>u("zoneT",()=>l(256,256,T=>{let I=T.createRadialGradient(128,128,20,128,128,127);I.addColorStop(0,"rgba(255,255,255,.10)"),I.addColorStop(.7,"rgba(255,255,255,.22)"),I.addColorStop(1,"rgba(255,255,255,.6)"),T.fillStyle=I,T.beginPath(),T.arc(128,128,127,0,Yn),T.fill(),T.globalCompositeOperation="destination-out";for(let D=0;D<256;D+=14)for(let z=(D/14&1)*7;z<256;z+=14)T.beginPath(),T.arc(z,D,2.6,0,Yn),T.fill()})),Jn=()=>u("ringG",()=>new Si(.962,1,72).rotateX(-Math.PI/2)),da=()=>u("dashG",()=>$t(Array.from({length:16},(T,I)=>new Si(.95,1,4,1,I*Yn/16,Yn/16*.62).rotateX(-Math.PI/2)))),pi=T=>new St({transparent:!0,depthWrite:!1,side:qt,...T}),Go={zone(){let T=new at,I=new tn(1,1,1,64,1,!0).translate(0,.5,0);return T.userData={f:Me(new os(1,56).rotateX(-Math.PI/2).translate(0,.07,0),pi({map:_n()}),T),d:Me(da(),pi({}),T),p:Me(Jn(),pi({}),T),c:Me(I,c(jt(),16777215,.5),T)},T.userData.d.position.y=.12,T.userData.p.position.y=.14,T},box(){let T=new at;return T.userData={f:Me(new Jt(2,2).rotateX(-Math.PI/2).translate(0,.08,0),pi({map:ne}),T),c:Me(new tn(Math.SQRT2,Math.SQRT2,1,4,1,!0).rotateY(Math.PI/4).translate(0,.5,0),c(jt(),16777215,.8),T),n:Me($t([[2,0,1],[2,0,-1]].flatMap(([I,,D])=>[new Cn(I,.06,.05).translate(0,.09,D),new Cn(.05,.06,I).translate(D,.09,0)])),r(16777215,2),T)},T},dome(){let T=new at,I=pe(ne);return I.repeat.set(9,4),I.needsUpdate=!0,T.userData={s:Me(new In(1,36,14,0,Yn,0,Math.PI/2),pi({map:I,blending:wn}),T),r:Me(Jn(),pi({}),T),t:I},T.userData.r.position.y=.14,T},beam(){let T=new at,I=new tn(1,1,1,8).rotateZ(Math.PI/2).translate(.5,0,0);return T.userData={a:Me(I,r(16777215,3),T),b:Me(I,c(null,16777215,.28),T)},T},cloud(){let T=new at;for(let I=0;I<12;I++){let D=new Ha(new zr({map:f(),transparent:!0,depthWrite:!1}));T.add(D)}return T.userData={},T},arm(){let T=new at,I=u("armG",()=>new In(1,12,9)),D=u("armI",()=>o(I));for(let z=0;z<16;z++){let ee=new at;Me(I,_e(12079103,{roughness:.25}),ee,1),Me(D,a,ee),T.add(ee)}return T},cross(){let T=new at;return T.userData={m:Me($t([da().clone(),...[0,1,2,3].map(I=>new Jt(.44,.07).rotateX(-Math.PI/2).translate(1,0,0).rotateY(I*Yn/4))]),pi({color:16722517}),T)},T}},pa={};function Vo(T,I,D){for(let z in Go){let ee=pa[z]||(pa[z]=[]),G=T.filter(V=>V.k===z);for(let V=0;V<Math.max(G.length,ee.length);V++){let oe=ee[V],j=G[V];if(!j){oe.visible=!1;continue}oe||(oe=ee[V]=Go[z](),e.add(oe)),oe.visible=!0;let fe=oe.userData,S=d(j.col||"#fff"),L=j.a==null?1:j.a;if(oe.position.set(v(j.x),h(j.z||0)+(j.k==="zone"||j.k==="cross"||j.k==="dome",0),_(j.y)),z==="zone"){let O=Math.max(.01,h(j.r));for(let W of[fe.f,fe.d,fe.p,fe.c])W.material.color.copy(S);if(fe.f.scale.set(O,1,O),fe.d.scale.set(O,1,O),fe.d.rotation.y=-I*.7,fe.c.scale.set(O,h(j.h||40),O),fe.f.material.opacity=(j.fill==null?.5:j.fill)*L*.55,fe.f.visible=j.fill!==0,fe.c.material.opacity=(j.r<14?.5:.14+.2*(j.pr||0))*L,fe.d.material.color.multiplyScalar(1.7),fe.p.visible=j.pr!=null,fe.p.visible){let W=Math.max(.01,O*(j.inn?1-j.pr:j.pr));fe.p.scale.set(W,1,W),fe.p.material.color.multiplyScalar(2.2)}}else if(z==="box"){let O=h(j.r);oe.scale.set(O,1,O),fe.c.scale.y=h(j.on?60:16),fe.f.material.color.copy(S),fe.c.material.color.copy(S),fe.n.material.color.copy(S).multiplyScalar(j.on?2.4:1),fe.f.material.opacity=j.on?.5:.18,fe.c.material.opacity=j.on?.6+.3*Math.sin(I*18):.3}else if(z==="dome"){let O=h(j.r);fe.s.scale.set(O,O*.92,O),fe.r.scale.set(O,1,O),fe.s.material.color.copy(S),fe.s.material.opacity=L*(.32+.12*Math.sin(I*10)),fe.r.material.color.copy(S).multiplyScalar(2),fe.t.offset.x=I*.06}else if(z==="beam"){let O=h(j.x2-j.x),W=h(j.y2-j.y),X=Math.max(.01,Math.hypot(O,W)),we=h(j.w||3);oe.position.y=h((j.z||0)+(j.h||24)),oe.rotation.y=-Math.atan2(W,O),fe.a.scale.set(X,we,we),fe.b.scale.set(X,we*3.2,we*3.2),fe.a.material.color.copy(S).multiplyScalar(2.6),fe.b.material.color.copy(S),fe.a.visible=!j.dash||Math.sin(I*30)>-.3}else if(z==="cloud"){let O=h(j.r);oe.children.forEach((W,X)=>{let we=X*2.4+I*(.25+X%3*.1),Xe=O*(X%4?.72:.3),Re=.5+X%3*.5+.2*Math.sin(I*2+X);W.position.set(Math.cos(we)*Xe,Re,Math.sin(we)*Xe),W.scale.setScalar(O*1.15),W.material.color.set(X%2?16751334:13127640),W.material.opacity=.42*L})}else if(z==="arm"){let O=h(j.x2-j.x),W=h(j.y2-j.y),X=Math.hypot(O,W)||1;oe.children.forEach((we,Xe)=>{let Re=Xe/15,He=Math.sin(I*12-Re*7)*.5*Math.sin(Re*Math.PI);we.position.set(O*Re-W/X*He,.8+Math.sin(Re*Math.PI)*1.7,W*Re+O/X*He),we.scale.setScalar(.42-Re*.17)})}else{let O=h(j.r);oe.position.y+=.35,oe.rotation.y=-I,oe.scale.set(O,1,O),fe.m.material.color.copy(S).multiplyScalar(2)}}}}let Ki=new Xt,hr=new U,ma=new U,Wo=new kn,ur=new Ve;return{mobs:Ke,set(T){T?J(T):Bt();for(let[I,D]of yt)ue(I,D)},frame(T){let I=T.tr,D=!!(ve&&I&&I.road);ve&&(ve.visible=D),Be({...T,tr:I||{props:[]}});{let z=I?I.mobs:[];Ee(z.filter(ee=>Ke.has(ee.sk)),T.time,T.dt||.016,I?I.py:0,I?I.px:0),ke(z.filter(ee=>!Ke.has(ee.sk)),T.yaw||0,T.time)}if(At(I&&I.boss,T.time),Vo(I&&I.fx||[],T.time),!!D){Z.offset.x=-T.time*3.4;for(let z of Le)z(T.time,I);if(Ae){let z=Ae.userData.y;Oe.cells.forEach((ee,G)=>{z[G]=ee.st===2?z[G]-.5*Math.min(1,T.dt*60):0;let V=ee.st===1?Math.sin(T.time*70+G)*.05:0;hr.set(v(ee.x)+V,h(-7)+Math.max(-26,z[G]),_(ee.y)),ma.set(h(ee.sw-4),h(14),h(ee.sl-4)),Ae.setMatrixAt(G,Ki.compose(hr,Wo,ma)),Ae.setColorAt(G,ur.set(ee.st===1?14696540:5924756))}),Ae.instanceMatrix.needsUpdate=!0,Ae.instanceColor&&(Ae.instanceColor.needsUpdate=!0)}We&&(We.visible=!!I.chase,I.chase&&(We.position.z=_(I.chase.y),u("virus").uniforms.t.value=T.time))}}}}var Fs=Math.PI*2,Os=(n,e,t)=>Math.max(e,Math.min(t,n)),Pp=(n,e)=>n+Math.random()*(e-n),Bo=(n,e,t)=>n+(e-n)*t,Qt=22.8,Ht=10,aa=6.2,Ju=.42,hy=329226,Dn=3520767,Zn=16735432,uh=-8,ms=n=>n<aa-.8?-Ju+.05*(n/aa)**2:n<aa?Bo(-Ju+.04,0,Jc.smoothstep(n,aa-.8,aa)):0,Vt,xn,On,li,qu,Ns,Ti=0,Do=0,Yi=270,Zi=470,zs=1,ua=!1,Us,jn,No,Bs,Bn,Uo,Fo,la,bp;var $u,Ku,ca,zo,Tn,ch,Wi,fh,uy,qi,Lp=[],oa=[Dn,Zn],dh=[];function fa(n){return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
  { float l = max(max(reflectedLight.directDiffuse.r, reflectedLight.directDiffuse.g), reflectedLight.directDiffuse.b); float s = l < 0.02 ? 0.0 : (floor(l * 3.0) + smoothstep(0.35, 0.65, fract(l * 3.0))) / 3.0; reflectedLight.directDiffuse *= mix(1.0, s / max(l, 0.001), 0.8); }`)},n}function Ep(n,e,t,i,s){let r=n.onBeforeCompile,a=Object.prototype.hasOwnProperty.call(n,"onBeforeCompile"),o=l=>l.toFixed(4);return n.customProgramCacheKey=()=>["gf",e,t,i,s,a].join(),n.onBeforeCompile=l=>{a&&r(l),l.uniforms.gT=Tn.t,l.uniforms.gK=Tn.k,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 gW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
gW = (modelMatrix * vec4(transformed, 1.)).xyz;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 gW; uniform float gT, gK;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  { float mx = max(max(diffuseColor.r, diffuseColor.g), diffuseColor.b), mn = min(min(diffuseColor.r, diffuseColor.g), diffuseColor.b), sat = smoothstep(.12, .4, mx - mn) * ${o(i)}; vec3 dk = mix(vec3(.34,.27,.80), vec3(1.), sat); diffuseColor.rgb *= dk; totalEmissiveRadiance *= dk;
    vec2 p = gW.xz / ${o(e)}, f = fwidth(p) * 1.1, d = abs(fract(p - .5) - .5), w = vec2(.016), l = smoothstep(w + f, w, d) * min(vec2(1.), (w * 2. + f) / max(f * 2., vec2(1e-4))); float run = pow(1. - fract(gW.z / 26. + gT * .5), 10.), g = max(l.x, l.y);
    vec3 c = mix(vec3(.16,.62,1.), vec3(1.,.27,.74), smoothstep(-${o(t)}, ${o(t)}, gW.x)); totalEmissiveRadiance += c * (g * (.36 + .9 * run) + (exp(-d.x * 11.) + exp(-d.y * 11.)) * .055) * ${o(s)} * gK * (1. - sat * .8); }`)},n}var Tp={},ei=(n,e)=>Tp[n]||(Tp[n]=e()),Vn=(n,e={})=>ei("p"+n+JSON.stringify(e),()=>fa(new gn(Object.assign({color:n,metalness:.45,roughness:.34},e)))),ph=(n=12175060,e=.2)=>Vn(n,{metalness:.95,roughness:e}),ps=(n,e=2.4)=>new St({color:new Ve(n).multiplyScalar(e)}),ju=ei("ink",()=>{let n=new St({color:hy,side:Pn});return n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normal * 0.042;")},n}),Dp=n=>{let e=n.clone();for(let t of Object.keys(e.attributes))t!=="position"&&e.deleteAttribute(t);return e=ah(e,.001),e.computeVertexNormals(),e};function cn(n,e,t,i=!0){let s=new nt(n,e);return s.castShadow=i,s.receiveShadow=!0,t.add(s),s.add(new nt(Dp(n),ju)),s}var lr=(n,e=48)=>new Qs(n.map(t=>new me(t[0],t[1])),e),wp=(n,e,t,i=24)=>new tn(n,e,t,i);function Ji(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new Ss(i);return s.colorSpace=un,s}var ko=()=>ei("gt",()=>Ji(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)})),fy=()=>ei("bt",()=>Ji(256,256,n=>{n.translate(128,128);for(let e=0;e<26;e++){n.strokeStyle=`rgba(255,255,255,${.15+Math.random()*.6})`,n.lineWidth=1+Math.random()*3;let t=74+Math.random()*52,i=Math.random()*Fs;n.beginPath(),n.arc(0,0,t,i,i+.5+Math.random()*1.5),n.stroke()}})),$i=(n,e,t=1)=>new St({map:n,color:e,transparent:!0,opacity:t,depthWrite:!1,side:qt,blending:wn}),Yu={},cr=n=>{if(Yu[n])return Yu[n];let e=new Ve(16777215);try{let t=/(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(n);t?e.setRGB(t[1]/255,t[2]/255,t[3]/255,un):e.set(n)}catch{}return Yu[n]=e},Ap={};function Oo(n,e){return Ap[n+e]||(Ap[n+e]=(()=>{let t=n==="crown"?Wu("crown",e,1.36,1.36,.2,.2):Wu("ring",e,2.2,.96,.3,0);return t.capM=fa(new gn({map:t.map,metalness:.3,roughness:.36,envMapIntensity:.9,emissive:16777215,emissiveMap:t.map,emissiveIntensity:.1})),t.sideM=fa(new gn({vertexColors:!0,metalness:.55,roughness:.3})),t.neonM=new St({vertexColors:!0,color:new Ve(1.2,1.2,1.2)}),t})())}var Rp=(n,e,t)=>ei("boss"+n+t,()=>{let i=e.clone();return i.onBeforeCompile=e.onBeforeCompile,i.color=new Ve(1,.36,.4),i.emissive=new Ve(9043992),i.emissiveMap=null,i.emissiveIntensity=.55,i});function Cp(n,e,t){for(let[i,s,r]of[[n.cap,t?Rp(t,n.capM,0):n.capM,!0],[n.side,t?Rp(t,n.sideM,1):n.sideM,!0],[n.neon,n.neonM,!1]])if(i){let a=new nt(i,s);a.castShadow=r,a.receiveShadow=r,e.add(a)}e.add(new nt(n.ink,ju))}var dy=()=>ei("base",()=>({tip:lr([[0,0],[.09,.03],[.16,.16],[.2,.42],[.42,.5],[.42,.6],[0,.6]],20),hull:lr([[.42,.56],[.95,.66],[1.16,.8],[1.16,.96],[.4,.98]],36),core:new Fn(1.17,.07,10,48).rotateX(Math.PI/2).translate(0,.88,0),neck:lr([[.3,.96],[1.12,.96],[1.12,1.38],[.3,1.4]],40),collar:lr([[.43,1.5],[.61,1.5],[.61,1.88],[.55,1.96],[.45,1.94],[.43,1.84]],40),pic:new os(.44,40).rotateX(-Math.PI/2),glass:new In(.47,28,10,0,Fs,0,Math.PI/2).scale(1,.42,1),pool:new Jt(6.8,6.8).rotateX(-Math.PI/2),blur:new Si(1.4,2.3,64,1).rotateX(-Math.PI/2),shield:new In(2.55,32,20)})),Xi={},lh=0;function Ho(n,e=xn){let t=dy(),i=new at,s=new at,r=new at,a=new at,o=new at,l=new at,c=new at;i.add(s),s.add(r,c),r.add(l,o,a);let f=n.side?16722517:61695;cn(t.tip,ph(14674160,.14),l),cn(t.hull,Vn(2304568,{metalness:.8,roughness:.3}),l),l.add(new nt(t.core,ps(n.glow,2.4))),cn(t.neck,ph(5858679,.28),l),cn(t.collar,Vn(new Ve(n.color).getHex(),{metalness:.75,roughness:.2}),a),Cp(Oo("ring",n.w),o),Cp(Oo("crown",n.c),a,n.boss&&n.c);let d=new vn(n.img);d.colorSpace=un,d.needsUpdate=!0,d.anisotropy=4;let[u,p,m]=n.face;d.repeat.set(2*m/256,2*m/256),d.offset.set((u-m)/256,1-(p+m)/256);let y=new nt(t.pic,new St({map:d,toneMapped:!1}));y.position.y=1.9,c.add(y);let h=new nt(t.glass,ei("glass",()=>new gn({color:16777215,transparent:!0,opacity:.16,roughness:.02,metalness:.2,envMapIntensity:2.4,depthWrite:!1})));h.position.y=1.92,c.add(h);let x=new nt(t.pool,$i(ko(),f,.42)),M=new nt(t.blur,$i(fy(),f,.3));i.add(x),M.position.y=1.32,s.add(M);let v=new nt(t.shield,new nn({transparent:!0,depthWrite:!1,side:qt,blending:wn,uniforms:{t:{value:0}},vertexShader:"varying vec3 n, v, p; void main(){ vec4 q = modelViewMatrix * vec4(position,1.); n = normalMatrix * normal; v = -q.xyz; p = position; gl_Position = projectionMatrix * q; }",fragmentShader:"uniform float t; varying vec3 n, v, p; void main(){ float f = pow(1. - abs(dot(normalize(n), normalize(v))), 2.); float h = step(.92, fract(p.y * 2.2 - t * 1.4)); gl_FragColor = vec4(vec3(.35,.72,1.) * (f * 1.1 + h * .18 + .03), 1.); }"}));v.position.y=1,v.visible=!1,i.add(v);let _=16,A=new zt;A.setAttribute("position",new on(new Float32Array(_*6),3)),A.setAttribute("color",new on(new Float32Array(_*6),3));let b=[];for(let w=0;w<_-1;w++)b.push(w*2,w*2+1,w*2+2,w*2+1,w*2+3,w*2+2);A.setIndex(b);let g=new nt(A,ei("tr",()=>new St({vertexColors:!0,transparent:!0,depthWrite:!1,side:qt,blending:wn})));return g.frustumCulled=!1,e.add(g),e.add(i),{root:i,tilt:s,spin:r,cg:a,rg:o,bg:l,pg:c,pic:y,pool:x,blur:M,shield:v,trail:g,lx:0,lz:0,img:n.img,f:d}}function py(n){let e=Xi[n];xn.remove(e.root,e.trail),e.f.dispose(),e.trail.geometry.dispose(),delete Xi[n]}function my(n){lh++;let e=n.time;for(let t of n.tops){let i=Xi[t.key];if(i||(i=Xi[t.key]=Ho(t)),i.stamp=lh,i.img!==t.img&&t.img.complete&&(i.img=i.f.image=t.img,i.f.needsUpdate=!0),i.root.visible=!t.hide,i.trail.visible=!t.hide,t.hide)continue;let s=(t.x-Yi)/Qt,r=(t.y-Zi)/Qt,a=Math.hypot(s,r),o=a>Ht?0:ms(a),l=o+t.h,c=t.vx/Qt,f=t.vy/Qt;i.root.position.set(s,l,r);let d=Os(t.spin,0,1),u=t.stop?0:.02+(1-d)*.2+t.wob,p=e*(9-4*d)+t.side*2,m=1-Math.exp(-9*n.dt);i.lx=Bo(i.lx,Os(f*.018,-.3,.3)+Math.sin(p)*u,m),i.lz=Bo(i.lz,Os(-c*.018,-.3,.3)+Math.cos(p)*u,m),i.pic.rotation.y=n.yaw||0,i.tilt.rotation.set(i.lx+t.tumble*.8,0,i.lz+t.tumble),i.spin.rotation.y=-t.ang,i.blur.rotation.y=t.ang*.31,i.blur.material.opacity=.42*d;let y=t.h-(t.fz||0);i.pool.position.y=.06-y,i.pool.material.opacity=.42*Os(1-y/5,0,1),i.pool.visible=a<Ht+1||!!t.road,i.root.scale.setScalar(t.s||1);{let A=t.burst||0,b=(g,w,N,R,B,$)=>{if(!A){g.userData.b&&(g.position.set(0,0,0),g.rotation.set(0,0,0),g.userData.b=0);return}g.userData.b=1,g.position.set(w*A,Math.max(-1.1,N*A-7*A*A),R*A),g.rotation.set(B*A,0,$*A)};b(i.cg,2.6,8.5,.8,5,7),b(i.pg,.4,9.5,-.6,.6,.4),b(i.rg,-3.2,5.5,1.6,4,-6),b(i.bg,.8,3,-2.4,-7,3),A?(i.blur.visible=i.pool.visible=!1,i.trail.visible=!1):i.blur.visible=!0}i.shield.visible=!!t.shield&&!t.burst,i.shield.material.uniforms.t.value=e;let h=i.trail.geometry.attributes.position,x=i.trail.geometry.attributes.color,M=t.trail,v=M.length,_=cr(t.trailCol);if(i.trail.visible=v>2,t.burst&&(i.trail.visible=!1),v>2){for(let A=0;A<16;A++){let b=Math.min(A,v-1),g=M[Math.max(0,b-1)],w=M[Math.min(v-1,b+1)],N=Math.hypot(w.x-g.x,w.y-g.y)||1,R=b/v,B=(3+17*R*R)/Qt,$=-(w.y-g.y)/N*B,q=(w.x-g.x)/N*B,P=(M[b].x-Yi)/Qt,k=(M[b].y-Zi)/Qt,Q=ms(Math.min(Ht,Math.hypot(P,k)))+.12+(t.fz||0);h.setXYZ(A*2,P+$,Q,k+q),h.setXYZ(A*2+1,P-$,Q,k-q);let Z=.75*R;x.setXYZ(A*2,_.r*Z,_.g*Z,_.b*Z),x.setXYZ(A*2+1,_.r*Z,_.g*Z,_.b*Z)}h.needsUpdate=x.needsUpdate=!0}}for(let t in Xi)Xi[t].stamp!==lh&&(Xi[t].root.visible=Xi[t].trail.visible=!1,lh-Xi[t].stamp>1200&&py(t))}var Ip=n=>{for(;n.children.length;)n.children.pop().traverse(t=>{t.geometry&&t.geometry.dispose()})},Lo=(n,e,t,i,s,r,a=.05)=>{let o=new si,l=Math.max(2,Math.ceil((i-t)/.09));for(let c=0;c<=l;c++){let f=t+(i-t)*c/l;o[c?"lineTo":"moveTo"](Math.cos(f)*e,Math.sin(f)*e)}for(let c=l;c>=0;c--){let f=t+(i-t)*c/l;o.lineTo(Math.cos(f)*n,Math.sin(f)*n)}return new ui(o,{depth:s,bevelEnabled:a>0,bevelSize:a,bevelThickness:a,bevelSegments:1}).rotateX(Math.PI/2).translate(0,r+s,0)};function hh(n,e,t,i,s){let r=[],a=Math.max(4,Math.ceil((i-t)/.06));for(let o=0;o<=a;o++){let l=t+(i-t)*o/a;r.push(new U(Math.cos(l)*n,e,Math.sin(l)*n))}return new Fi(new Mi(r),a,s,6)}function gy(n,e,t){let i=[],s=[],r=[],a=0;n.forEach((l,c)=>{let f=n[Math.max(0,c-1)],d=n[Math.min(n.length-1,c+1)],u=Math.hypot(d.x-f.x,d.z-f.z)||1,p=-(d.z-f.z)/u*e,m=(d.x-f.x)/u*e;c&&(a+=Math.hypot(l.x-n[c-1].x,l.z-n[c-1].z));let y=ms(Math.hypot(l.x,l.z))+t;i.push(l.x+p,y,l.z+m,l.x-p,y,l.z-m),s.push(a,0,a,1),c&&r.push(c*2-2,c*2,c*2-1,c*2-1,c*2,c*2+1)});let o=new zt;return o.setAttribute("position",new gt(i,3)),o.setAttribute("uv",new gt(s,2)),o.setIndex(r),o.computeVertexNormals(),o}var Ds;function xy(n){let e=Os((n.wallH||24)/24,.45,2.2)*.8;qi=null,oa=n.lit||[Dn,Zn],Lp.forEach(o=>{o.visible=!n.road}),Uo.color.set(oa[0]),Fo.color.set(oa[1]),Ip(jn),Ip(No),Us.map&&Us.map.dispose();let t=new Ss(n.floor);t.colorSpace=un,t.anisotropy=8,Us.map=Us.emissiveMap=t,Us.needsUpdate=!0;let i=n.gates.slice().sort((o,l)=>o.a-l.a),s=[],r=[],a=i.length?i.map((o,l)=>[o.a+o.half,l+1<i.length?i[l+1].a-i[l+1].half:i[0].a-i[0].half+Fs]):[[0,Fs]];for(let[o,l]of a){let c=Math.max(1,Math.round((l-o)/.27));for(let f=0;f<c;f++){let d=(l-o)/c,u=.011;(f%5===2?r:s).push(Lo(Ht,Ht+1.2,o+d*f+u,o+d*(f+1)-u,e,.12))}jn.add(new nt(Lo(Ht+.06,Ht+1.1,o,l,.4,-.2,0),Vn(1053727,{}))),jn.add(new nt(hh(Ht-.02,e-.08,o+.02,l-.02,.05),ps(oa[0],2.4)),new nt(hh(Ht+1.27,e,o+.02,l-.02,.045),ps(oa[1],2)))}cn($t(s),Vn(4872830,{metalness:.6,roughness:.36}),jn),r.length&&cn($t(r),Vn(16576010,{roughness:.4}),jn);for(let o of i){let l=cr(o.col);for(let u of[-1,1]){let p=o.a+u*(o.half+.035),m=wp(.3,.36,o.goal?2.6:1.9,8).translate(0,.95,0),y=new at;y.position.set(Math.cos(p)*(Ht+.6),0,Math.sin(p)*(Ht+.6)),cn(m,Vn(1843760,{metalness:.8}),y),cn(wp(.4,.4,.16,8).translate(0,o.goal?2.62:1.92,0),ph(13490404,.2),y);let h=new nt(new In(.24,14,10).translate(0,o.goal?2.84:2.12,0),new St({color:l.clone().multiplyScalar(2.6)}));y.add(h),jn.add(y)}if(o.goal){qi=new at;let u=3;for(let p=0;p<u;p++){let m=2*o.half/u,y=Lo(Ht+.15,Ht+.75,o.a-o.half+m*p+.004,o.a-o.half+m*(p+1)-.004,2,0,.05),h=y.attributes.uv,x=y.attributes.position;for(let M=0;M<x.count;M++)h.setXY(M,(x.getX(M)+x.getY(M))*.8,0);cn(y,fa(new gn({map:ei("hzG",()=>{let M=Ji(64,4,v=>{v.fillStyle="#fcee0a",v.fillRect(0,0,64,4),v.fillStyle="#0b0b0f",v.fillRect(0,0,30,4)});return M.wrapS=Ii,M}),metalness:.35,roughness:.4,emissive:16719936,emissiveIntensity:0})),qi)}jn.add(qi)}if((o.door||o.goal)&&(jn.add(new nt(Lo(Ht-.1,Ht+1.3,o.a-o.half,o.a+o.half,.04,-.02,0),Vn(2765648))),o.door))continue;let c=new nt(Lo(Ht,Ht+1.5,o.a-o.half,o.a+o.half,.05,-.7,0),new St({color:l.clone().multiplyScalar(.9)}));jn.add(c);let f=new nt(hh(Ht-.02,.05,o.a-o.half,o.a+o.half,.08),new St({color:l.clone().multiplyScalar(2.6)}));jn.add(f);let d=new nt(new Jt(o.half*Ht*2.6,3.2).translate(0,1.2,0),$i(ei("beam",()=>Ji(8,64,u=>{let p=u.createLinearGradient(0,64,0,0);p.addColorStop(0,"rgba(255,255,255,.9)"),p.addColorStop(1,"rgba(255,255,255,0)"),u.fillStyle=p,u.fillRect(0,0,8,64)})),l.clone(),.4));d.position.set(Math.cos(o.a)*(Ht+.9),-.5,Math.sin(o.a)*(Ht+.9)),d.rotation.y=Math.PI/2-o.a,d.userData.beam=1,jn.add(d)}n.rails.length&&!Ds&&(Ds=Ji(64,64,o=>{o.fillStyle="#0f3d47",o.fillRect(0,0,64,64),o.strokeStyle="#00f0ff",o.lineWidth=9,o.beginPath(),o.moveTo(16,8),o.lineTo(44,32),o.lineTo(16,56),o.stroke()}),Ds.wrapS=Ii,Ds.repeat.x=1);for(let o of n.rails){let l=o.filter((f,d)=>d%4===0||d===o.length-1).map(f=>({x:(f.x-Yi)/Qt,z:(f.y-Zi)/Qt})),c=gy(l,.5,.1);No.add(new nt(c,ei("chev",()=>new gn({map:Ds,emissive:16777215,emissiveMap:Ds,emissiveIntensity:.85,roughness:.4,side:qt}))));for(let f of[-1,1]){let d=l.map((u,p)=>{let m=l[Math.max(0,p-1)],y=l[Math.min(l.length-1,p+1)],h=Math.hypot(y.x-m.x,y.z-m.z)||1,x=u.x-(y.z-m.z)/h*.5*f,M=u.z+(y.x-m.x)/h*.5*f;return new U(x,ms(Math.hypot(x,M))+.17,M)});cn(new Fi(new Mi(d),d.length*2,.085,6),Vn(16576010,{roughness:.3}),No)}}n.goalOnly&&(Bs.visible=!1),Bs.visible=n.core>0,Bs.scale.set((n.core||.3)*Ht,1,(n.core||.3)*Ht)}var Qu=420,ha,Np=[],Up=[],db=new U;function _y(n){let e=0,t=ha.geometry.attributes.position,i=ha.geometry.attributes.color;for(let s of n.particles){if(e>=Qu)break;s.z3==null&&(s.f3=n.zAt?n.zAt(s.x,s.y)/Qt:0,s.z3=.9,s.vz3=Pp(1,7.5),s.at3=n.time);let r=Math.min(.05,Math.max(0,n.time-s.at3));s.at3=n.time,s.vz3-=16*r,s.z3+=s.vz3*r,s.z3<.06&&(s.z3=.06,s.vz3=Math.abs(s.vz3)*.4);let a=(s.x-Yi)/Qt,o=(s.y-Zi)/Qt,l=ms(Math.min(Ht,Math.hypot(a,o)))+s.f3,c=Math.min(1,s.t*2.5)*1.9,f=cr(s.color),d=s.streak?.055:.03,u=(s.vx||0)/Qt,p=(s.vy||0)/Qt,m=s.streak?0:.08;t.setXYZ(e*2,a,l+s.z3,o),t.setXYZ(e*2+1,a-u*d-m,l+s.z3-s.vz3*d*.6-m,o-p*d),i.setXYZ(e*2,f.r*c,f.g*c,f.b*c),i.setXYZ(e*2+1,f.r*c*.2,f.g*c*.2,f.b*c*.2),e++}ha.geometry.setDrawRange(0,e*2),t.needsUpdate=i.needsUpdate=!0,Np.forEach((s,r)=>{let a=n.waves[r];if(s.visible=!!a,!a)return;let o=a.t/a.max,l=(8+(1-o)*a.R1)/Qt,c=(a.x-Yi)/Qt,f=(a.y-Zi)/Qt;s.position.set(c,ms(Math.min(Ht,Math.hypot(c,f)))+.3+(n.zAt?n.zAt(a.x,a.y)/Qt:0),f),s.scale.set(l,1,l),s.material.color.copy(cr(a.col)),s.material.opacity=o*.9}),Up.forEach((s,r)=>{let a=n.decals[r];if(s.visible=!!a,!a)return;let o=(a.x-Yi)/Qt,l=(a.y-Zi)/Qt;s.position.set(o,ms(Math.min(Ht,Math.hypot(o,l)))+.03+r*.001,l),s.rotation.y=-a.a,s.scale.setScalar(a.r/Qt*1.1),s.material.opacity=Math.min(1,a.life/2)*.8})}function vy(n){Vt=new eh({canvas:n,alpha:!0,antialias:!1,powerPreference:"high-performance"}),Vt.toneMapping=ir,Vt.toneMappingExposure=.98,Vt.shadowMap.enabled=!0,Vt.shadowMap.type=tr,xn=new Di,On=new En(46,1,1,400),On.matrixAutoUpdate=!0,Wi=new at,xn.add(Wi),xn.fog=new Ba(2888816,60,170);{let s=new Di,r=(o,l,c,f,d,u,p,m)=>{let y=new nt(new Cn(o,l,c),new St({color:new Ve(p).multiplyScalar(m)}));y.position.set(f,d,u),s.add(y)};s.background=new Ve(789024),r(16,.5,5,0,12,0,16777215,7),r(1,10,14,-14,5,0,Dn,5),r(1,10,14,14,5,0,Zn,5),r(12,2,1,0,3,14,10479871,4),r(12,2,1,0,3,-14,16748508,4),r(30,1,30,0,-8,0,1709632,1);let a=new Qr(Vt);xn.environment=a.fromScene(s,.03).texture,xn.environmentIntensity=.55,a.dispose()}{let s=[];for(let c=0;c<=60;c++){let f=c/60*Ht;s.push([Math.max(f,1e-4),ms(f)])}let r=lr(s,96),a=r.attributes.position,o=r.attributes.uv;for(let c=0;c<a.count;c++)o.setXY(c,.5+a.getX(c)/Ht*.5,.5-a.getZ(c)/Ht*.5);r.computeVertexNormals(),Us=new gn({color:16777215,roughness:.4,metalness:.2,envMapIntensity:.8,side:qt,emissive:16777215,emissiveIntensity:.42}),Ep(Us,Ht/6,Ht,1,.8);let l=new nt(r,Us);l.receiveShadow=!0,Wi.add(l),Wi.add(uy=new nt(new Fn(aa+.02,.035,6,96).rotateX(Math.PI/2).translate(0,.03,0),ps(Zn,2.2)))}jn=new at,No=new at,Wi.add(jn,No),Wi.add(new nt(lr([[Ht-.1,-.05],[Ht+1.3,-1.2],[Ht+1.8,-1.6],[Ht+.8,-4],[3,-6]],48),Vn(1514284,{side:qt,metalness:.7}))),Bs=new nt(new Si(.955,1,72).rotateX(-Math.PI/2),ps(16576010,1.6)),Bs.material.transparent=!0,Bs.position.y=-Ju+.06,Wi.add(Bs);{$u=ps(Dn,1.2),Ku=ps(Zn,1.2);let s=[[14.4,-1.4,.07],[18.4,-3.4,.09],[23.4,-5.6,.11]];for(let r of[0,1])for(let a of[0,1]){let o=[];for(let[c,f,d]of s)for(let u=0;u<8;u++){let p=(u+.5)*Fs/8,m=Math.abs(p-Math.PI/2)<.8?1:0,y=Math.cos(p)<0?1:0;m!==r||y!==a||o.push(hh(c,f,p-Fs/16+.05,p+Fs/16-.05,d))}let l=new nt($t(o),a?$u:Ku);Wi.add(l),r&&Lp.push(l)}}Tn={t:{value:0},k:{value:1},c:{value:new me},tint:{value:new Ve(Zn)},far:{value:72},hz:{value:0}},ca=new nt(new In(190,32,20),new nn({side:Pn,fog:!1,depthWrite:!1,uniforms:Tn,vertexShader:"varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying vec3 v; uniform float t, k, hz;
    float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
    float stars(vec2 q, float n, float cut){ q *= n; vec2 i = floor(q), f = fract(q) - .5; float a = h1(i); vec2 o = vec2(h1(i + 7.3), h1(i + 3.1)) * .7 - .35; float w = max(fwidth(q.y), .04), d = length(f - o); return step(cut, a) * smoothstep(w * (1. + 1.6 * h1(i + 1.7)), 0., d) * (.6 + .4 * sin(t * (1. + 3. * a) + a * 90.)); }
    void main(){ vec3 d = normalize(v); float h = d.y - hz; vec3 c = mix(vec3(.10,.035,.46), vec3(.004,.003,.022), smoothstep(0., .20, h)); c += vec3(.40,.10,.56) * exp(-abs(h) * 34.) * k + vec3(.9,.5,.9) * exp(-abs(h) * 260.); vec2 q = vec2(atan(d.x, -d.z) * 1.6, h * 2.); c += vec3(1.,.9,.95) * (stars(q, 16., .72) + .65 * stars(q + 4.7, 34., .7)) * smoothstep(.0, .06, h) * 1.4; gl_FragColor = vec4(c, 1.); }`})),ca.renderOrder=-2,xn.add(ca),zo=new nt(new os(72,64).rotateX(-Math.PI/2).translate(0,uh,0),new nn({fog:!1,uniforms:Tn,vertexShader:"varying vec3 w; void main(){ vec4 q = modelMatrix * vec4(position,1.); w = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }",fragmentShader:`varying vec3 w; uniform float t, k, far; uniform vec2 c; uniform vec3 tint;
    float ln(float x, float wd, float f){ float d = abs(fract(x - .5) - .5); return smoothstep(wd + f, wd, d) * min(1., .5 * (wd * 2. + f) / max(f, 1e-4)); }
    void main(){ vec2 p = w.xz / vec2(6., 6.), f = fwidth(p) * 1.2; float r = length(w.xz - c), fade = 1. - pow(clamp((r - 24.) / (far - 24.), 0., 1.), 1.8);
      vec2 d = abs(fract(p - .5) - .5); float a = ln(p.x, .012, f.x), b = ln(p.y, .007, f.y), ha = exp(-d.x * 13.), hb = exp(-d.y * 17.);
      float run = pow(max(0., 1. - fract(w.z / 90. + t * .16) * 1.0), 14.); // a pulse of light runs toward the horizon
      vec3 base = mix(vec3(.006,.004,.040), vec3(.030,.020,.26), .6 * (1. - d.x * 2.) * (1. - d.y)), pk = mix(vec3(1.,.30,.78), tint, .3);
      vec3 col = base + pk * (ha * .13 + hb * .05) * (.8 + 1.1 * run) + (mix(pk, vec3(1.), .3) * a * .85 + pk * b * .5) * (.75 + 1.1 * run) * k;
      col = mix(vec3(.40,.10,.56) * k + vec3(.10,.035,.46), col, clamp(fade, 0., 1.)); gl_FragColor = vec4(col, 1.); }`})),xn.add(zo);{let r=new zt,a=new Float32Array(420*3),o=new Float32Array(420);for(let l=0;l<420;l++)a[l*3]=Math.random(),a[l*3+1]=Math.random(),a[l*3+2]=Math.random(),o[l]=Math.random();r.setAttribute("position",new on(a,3)),r.setAttribute("s",new on(o,1)),ch=new Wa(r,new nn({transparent:!0,depthWrite:!1,blending:wn,uniforms:{...Tn,px:{value:900}},vertexShader:`attribute float s; uniform float t, px; uniform vec2 c; varying float o; void main(){ vec3 b = vec3(80., 6.5, 80.), q = position * b; q.y = mod(q.y + t * (.15 + .35 * s), b.y); q.xz = mod(q.xz - c, b.xz) - b.xz * .5 + c; vec4 e = viewMatrix * vec4(q.x, ${uh.toFixed(1)} + q.y, q.z, 1.); o = (.35 + .65 * s) * sin(3.14159 * q.y / b.y) * (.65 + .35 * sin(t * (1. + 2. * s) + s * 50.)); gl_PointSize = clamp((.08 + .22 * s * s * s) * px / -e.z, 1.8, 11.); gl_Position = projectionMatrix * e; }`,fragmentShader:"varying float o; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1.,.82,.95) * o * (smoothstep(1., 0., d) + smoothstep(.45, .1, d)), 1.); }"})),ch.frustumCulled=!1,xn.add(ch)}dh=[0,1].map(s=>{let r=new at,a=Ji(512,288,()=>{}),o=new nt(new Jt(7.6,4.28),new St({map:a}));return cn(new Cn(8.2,4.9,.5).translate(0,0,-.32),Vn(2765640,{metalness:.8}),r,!1),r.add(o),r.position.set(s?5.2:-5.2,1.5,-13.4),r.lookAt(s?1:-1,24,14),Wi.add(r),a.userData={G0:r},a}),Bn=new ls(16773856,2.5),Bn.position.set(-7,17,7),Bn.castShadow=!0,Object.assign(Bn.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:4,far:40}),Bn.shadow.bias=-6e-4,Bn.shadow.normalBias=.03,xn.add(Bn,Bn.target),Uo=new $n(Dn,95,30),Fo=new $n(Zn,95,30),Uo.position.set(-11,6,-3),Fo.position.set(11,6,-3),bp=new ws(11122431,3810656,.9),la=new $n(16769162,0,16),xn.add(Uo,Fo,bp,la);{let s=new zt;s.setAttribute("position",new on(new Float32Array(Qu*6),3)),s.setAttribute("color",new on(new Float32Array(Qu*6),3)),ha=new Va(s,new Gr({vertexColors:!0,transparent:!0,blending:wn,depthWrite:!1})),ha.frustumCulled=!1,xn.add(ha)}let e=new Si(.88,1,56).rotateX(-Math.PI/2);Np=Array.from({length:8},()=>{let s=new nt(e,$i(null,16777215));return s.visible=!1,xn.add(s),s});let t=Ji(128,128,s=>{let r=s.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,"rgba(6,5,10,.95)"),r.addColorStop(1,"rgba(6,5,10,0)"),s.fillStyle=r,s.fillRect(0,0,128,128),s.strokeStyle="#05060a",s.lineWidth=3;for(let a=0;a<9;a++){let o=a/9*Fs,l=6;for(s.beginPath(),s.moveTo(64,64);l<56;)l+=14,o+=Pp(-.25,.25),s.lineTo(64+Math.cos(o)*l,64+Math.sin(o)*l);s.stroke()}s.strokeStyle="rgba(255,160,60,.8)",s.lineWidth=3;for(let a of[54,66,76])s.beginPath(),s.moveTo(20,a),s.lineTo(108,a+4),s.stroke()}),i=new Jt(2,2).rotateX(-Math.PI/2);Up=Array.from({length:24},()=>{let s=new nt(i,new St({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return s.visible=!1,xn.add(s),s}),fh=Sp({gridFloor:Ep,scene:xn,U:Qt,paint:Vn,steel:ph,neon:ps,inkMat:ju,inkOf:Dp,cvTex:Ji,add:$i,glowTex:ko,colOf:cr,once:ei,cel:fa,CYAN:Dn,PINK:Zn}),li=null}function yy(n,e,t){Ti=n,Do=e;let i=Math.min(t,[1,1.5,2][zs]);Vt.setPixelRatio(i),Vt.setSize(n,e,!1),On.aspect=n/e,li&&(li.renderTarget1.dispose(),li.renderTarget2.dispose(),li.passes.forEach(r=>r.dispose&&r.dispose()));let s=[512,1024,1536][zs];Bn.shadow.mapSize.x!==s&&(Bn.shadow.mapSize.set(s,s),Bn.shadow.map&&(Bn.shadow.map.dispose(),Bn.shadow.map=null)),li=new ia(Vt,new mn(4,4,{type:yn,samples:[0,2,4][zs]})),li.addPass(new sa(xn,On)),qu=new Ps(new me(n,e),.3,.35,1.05),li.addPass(qu),li.addPass(ef()),Ns=new na({uniforms:{tDiffuse:{value:null},inv:{value:0},sh:{value:0},dim:{value:0},foc:{value:new me(.5,.5)},asp:{value:1}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float inv, sh, dim, asp; uniform vec2 foc; varying vec2 u; void main(){ vec3 c = vec3(texture2D(tDiffuse, u + vec2(sh,0.)).r, texture2D(tDiffuse, u).g, texture2D(tDiffuse, u - vec2(sh,0.)).b); c = mix(c, 1. - c, inv); float d = length((u - foc) * vec2(1., asp)); c *= 1. - dim * smoothstep(.16, .42, d); gl_FragColor = vec4(c, 1.); }"}),li.addPass(Ns),li.setPixelRatio(i),li.setSize(n,e),qu.setSize(n*i/2,e*i/2),Ns.uniforms.asp.value=e/n}var Zu="";function My(n){let e=n.map(t=>t.name+t.score+(t.tag||"")+t.img.src.length).join("|");e!==Zu&&(Zu=e,n.forEach((t,i)=>{if(!t.img.complete||!t.img.naturalWidth){Zu="";return}let s=dh[i].image.getContext("2d"),r=i?"#ff5c9a":"#35d6ff";s.setTransform(1,0,0,1,0,0),s.fillStyle="#0a0d1c",s.fillRect(0,0,512,288),s.fillStyle=r,s.globalAlpha=.3;for(let o=-200;o<512;o+=60)s.beginPath(),s.moveTo(o,288),s.lineTo(o+160,0),s.lineTo(o+190,0),s.lineTo(o+30,288),s.fill();s.globalAlpha=1,s.drawImage(t.img,i?226:10,6,276,276);let a=i?16:496;s.textAlign=i?"left":"right",s.lineJoin="round",s.strokeStyle="#05060a",s.lineWidth=12,s.font='italic 900 46px Rajdhani, "Arial Black", sans-serif',s.strokeText(t.tag||(i?"RIVAL":"YOU"),a,76),s.fillStyle=r,s.fillText(t.tag||(i?"RIVAL":"YOU"),a,76),s.lineWidth=20,s.font='italic 900 150px Rajdhani, "Arial Black", sans-serif',t.score!==""&&(s.strokeText(t.score,a,220),s.fillStyle="#fcee0a",s.fillText(t.score,a,220)),dh[i].needsUpdate=!0}))}function Sy(n){if(ua)return;Yi=n.CX,Zi=n.CY,(n.vw!==Ti||n.vh!==Do)&&yy(n.vw,n.vh,n.dpr);let e=Math.min(.97,n.K),t=Math.sqrt(1-e*e),i=t/n.P/Qt,s=n.zs*Qt*i,r=(n.camx-Yi)/Qt,a=(n.camy-Zi)/Qt,o=n.yaw||0;On.position.set(r+Math.sin(o)*t*i,e*i,a+Math.cos(o)*t*i),On.up.set(0,1,0),On.lookAt(r,0,a),On.fov=2*Math.atan(Do/2/s)*180/Math.PI,On.near=Math.max(i*.25,i-33),On.far=i+260,On.updateProjectionMatrix();{let u=On.projectionMatrix.elements;u[8]=-(n.cx-Ti/2)/(Ti/2),u[9]=(n.cy-Do/2)/(Do/2),On.projectionMatrixInverse.copy(On.projectionMatrix).invert()}my(n),_y(n);{let u=.9+n.cheer*1.6*(.6+.4*Math.sin(n.time*18));$u.color.set(Dn).multiplyScalar(u),Ku.color.set(Zn).multiplyScalar(u)}let l=n.tr&&n.tr.road,c=l&&a>62;Wi.visible=!c,c||My(n.board),dh.forEach(u=>{u.userData.G0.visible=!n.noScreens});{let u=l?r:0,p=l?Math.round((a-4)*4)/4:0,m=l?17:12;ca.position.copy(On.position),Tn.hz.value=-Math.sin(Math.atan2(On.position.y-uh,72+t*i)),zo.position.set(r,0,a),Bn.position.set(u-7,17,p+7),Bn.target.position.set(u,0,p),Bn.target.updateMatrixWorld();let y=Bn.shadow.camera;y.right!==m&&(y.left=y.bottom=-m,y.right=y.top=m,y.updateProjectionMatrix()),Tn.c.value.set(r,a),Tn.t.value=n.time%1e3,Tn.k.value=1+n.cheer*.9*(.6+.4*Math.sin(n.time*18)),Tn.tint.value.set(oa[1]),ch.material.uniforms.px.value=s*Math.min(n.dpr,[1,1.5,2][zs]),Uo.position.set(-11,6,p-3),Fo.position.set(11,6,p-3)}if(fh.frame(n),qi&&n.gate){let u=n.gate;qi.userData.y=Bo(qi.userData.y||0,u.open?-2.3:0,.18),qi.position.y=qi.userData.y,qi.children.forEach((p,m)=>{p.material.emissive&&(p.material.emissiveIntensity=u.flash>0?2.2:(1-u.f)*.55*(.7+.3*Math.sin(n.time*8)),p.position.y=Math.sin(m*7+1)*(1-u.f)*.18,p.rotation.x=Math.sin(m*5)*(1-u.f)*.1)})}xn.fog.near=i+8,xn.fog.far=i+120,Ds&&(Ds.offset.x=-n.time*1.4);let f=.5+.5*Math.sin(n.time*4);for(let u of jn.children)u.userData.beam&&(u.material.opacity=.28+.25*f);Bs.material.color.copy(cr(n.coreCol)).multiplyScalar(n.coreOn?2.6+f:1.1),n.hit?(la.position.set((n.hit.x-Yi)/Qt,2.6,(n.hit.y-Zi)/Qt),la.intensity=Math.max(la.intensity,75*n.hit.k)):la.intensity*=Math.exp(-14*n.dt);let d=Ns.uniforms.dim;d.value=Bo(d.value,n.focus?.72:0,1-Math.exp(-14*n.dt)),n.focus&&Ns.uniforms.foc.value.set(n.focus.x,1-n.focus.y),Ns.uniforms.inv.value=n.inv?1:0,Ns.uniforms.sh.value=n.rgb*.012,Ns.enabled=n.inv||n.rgb>0||d.value>.01,li.render(n.dt)}function ef(){let n=new rh;return n.material.fragmentShader=n.material.fragmentShader.replace(/\}\s*$/,"gl_FragColor.a = 1.; }"),n}var fn=null;function by(n,e){if(ua||!n.length)return!1;let t=n.length;if(!fn){let s=new Di;s.environment=xn.environment,s.environmentIntensity=.7;let r=new ls(16773856,2.4),a=new $n(Dn,30,20),o=new $n(Zn,30,20);r.position.set(-4,8,6),a.position.set(-5,2,1),o.position.set(5,2,1),s.add(r,a,o,new ws(12635391,4862064,1));let l=new En(24,1,1,60);fn={sc:s,cam:l,m:new Map,w:0,h:0}}(Ti!==-3||fn.w!==t*e||fn.h!==e)&&(Ti=-3,fn.w=t*e,fn.h=e,Vt.setPixelRatio(1),Vt.setSize(fn.w,fn.h,!1));for(let s of fn.m.values())s.root.visible=!1;Vt.setRenderTarget(null),Vt.setClearColor(0,0),Vt.setScissorTest(!1),Vt.setViewport(0,0,fn.w,fn.h),Vt.clear(),Vt.setScissorTest(!0);let i=Vt.autoClear;return Vt.autoClear=!1,n.forEach((s,r)=>{let a=s.top.key+(s.mode||""),o=fn.m.get(a);if(!o){if(fn.m.size>9){let[l,c]=fn.m.entries().next().value;fn.sc.remove(c.root,c.trail),c.f.dispose(),c.trail.geometry.dispose(),fn.m.delete(l)}o=Ho(s.top,fn.sc),fn.m.set(a,o),o.pool.visible=o.blur.visible=o.trail.visible=o.shield.visible=!1,o.cg.visible=o.pg.visible=!s.mode,o.rg.visible=!s.mode||s.mode==="w",o.bg.visible=!s.mode||s.mode==="a"}o.img!==s.top.img&&s.top.img.complete&&(o.img=o.f.image=s.top.img,o.f.needsUpdate=!0),o.root.visible=!0,o.root.rotation.y=-s.ang,fn.cam.position.set(0,10.6,9.4),fn.cam.lookAt(0,.85,0),Vt.setViewport(r*e,0,e,e),Vt.setScissor(r*e,0,e,e),Vt.clearDepth(),Vt.render(fn.sc,fn.cam),o.root.visible=!1}),Vt.autoClear=i,Vt.setScissorTest(!1),Vt.setClearColor(0,1),Vt.setViewport(0,0,fn.w,fn.h),!0}function Fp(n){let e=lr([[0,-.8],[3.15,-.8],[3.15,-.5],[2.85,-.42],[2.85,-.12],[2.75,-.02],[0,-.02]],72);cn(e,Vn(3424362,{metalness:.35,roughness:.5}),n);for(let[t,i,s]of[[2.6,0,Dn],[2.9,-.27,Zn],[3.18,-.66,Dn]])n.add(new nt(new Fn(t,.022,6,96).rotateX(Math.PI/2).translate(0,i,0),ps(s,2.2)))}var Ot=null;function Ey(n){if(ua)return!1;let e=Math.min(n.dpr,2),t=Math.max(2,Math.round(n.w)),i=Math.max(2,Math.round(n.h));if(!Ot){let d=new Di;d.environment=xn.environment,d.environmentIntensity=.6,d.background=new Ve(263694),Ot={sc:d,cam:new En(30,1,.5,60),key:"",w:0,h:0};let u=new ls(16773856,2.1),p=new $n(Dn,38,20),m=new $n(Zn,38,20);u.position.set(-4,8,5),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),Object.assign(u.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20}),u.shadow.bias=-6e-4,u.shadow.normalBias=.02,p.position.set(-5,2.4,-2),m.position.set(5,2.4,-2),d.add(u,p,m,new ws(11122431,3810656,.8)),Fp(d);let y=new nt(new Jt(13,13).rotateX(-Math.PI/2).translate(0,-.82,0),$i(ko(),4865279,.5));d.add(y)}let s=n.top,r=s.key+(n.mode||"");if(Ot.key!==r){Ot.t&&(Ot.sc.remove(Ot.t.root,Ot.t.trail),Ot.t.f.dispose(),Ot.t.trail.geometry.dispose());let d=Ot.t=Ho(s,Ot.sc);Ot.key=r,d.pool.visible=d.blur.visible=d.trail.visible=d.shield.visible=!1,d.cg.visible=d.pg.visible=!n.mode,d.rg.visible=!n.mode||n.mode==="w",d.bg.visible=!n.mode||n.mode==="a"}let a=Ot.t;if(a.img!==s.img&&s.img.complete&&(a.img=a.f.image=s.img,a.f.needsUpdate=!0),Ot.w!==t||Ot.h!==i||Ot.pr!==e||Ti!==-1){Ot.w=t,Ot.h=i,Ot.pr=e,Ti=-1,Vt.setPixelRatio(e),Vt.setSize(t,i,!1),Ot.comp&&(Ot.comp.renderTarget1.dispose(),Ot.comp.renderTarget2.dispose(),Ot.comp.passes.forEach(u=>u.dispose&&u.dispose())),Ot.comp=new ia(Vt,new mn(4,4,{type:yn,samples:4})),Ot.comp.addPass(new sa(Ot.sc,Ot.cam));let d=new Ps(new me(t,i),.3,.35,1.05);Ot.comp.addPass(d),Ot.comp.addPass(ef()),Ot.comp.setPixelRatio(e),Ot.comp.setSize(t,i),d.setSize(t*e/2,i*e/2),Ot.cam.aspect=t/i}a.root.rotation.y=-n.ang,a.root.position.y=n.mode==="w"?.1+.08*Math.sin(n.time*2):0;let o=Os(n.tilt,.12,.985),l=12.8*Math.max(1,i/t>1.25?1.12:.8*i/t+.12)/n.zoom,c=l*(t<i?Math.max(1,i/t*.82):1),f=.55;return Ot.cam.position.set(0,f+o*c,Math.sqrt(1-o*o)*c),Ot.cam.lookAt(0,f,0),Ot.cam.updateProjectionMatrix(),Ot.comp.render(.016),!0}function Ty(){let n=new at,e=4.5,t=3.1,i=(M,v,_)=>{let A=new si;return[[-M+_,-v],[M-_,-v],[M,-v+_],[M,v-_],[M-_,v],[-M+_,v],[-M,v-_],[-M,-v+_]].forEach(([b,g],w)=>A[w?"lineTo":"moveTo"](b,g)),A.closePath(),A},s=(M,v,_,A,b,g)=>new ui(i(M/2-g,v/2-g,_),{depth:A-2*g,bevelEnabled:!0,bevelSize:g,bevelThickness:g,bevelSegments:1}).rotateX(-Math.PI/2).translate(0,b+g,0),r=(M,v,_,A,b,g)=>new Cn(M,v,_).translate(A,b,g),a=Vn(8884902,{metalness:.35,roughness:.5}),o=Vn(2304828,{metalness:.7,roughness:.4}),l=Vn(9675965,{metalness:.75,roughness:.3}),c=ei("hzC",()=>{let M=Ji(64,64,v=>{v.fillStyle="#fcee0a",v.fillRect(0,0,64,64),v.fillStyle="#0b0b0f";for(let _=-1;_<3;_++)v.beginPath(),v.moveTo(_*32,64),v.lineTo(_*32+16,64),v.lineTo(_*32+80,0),v.lineTo(_*32+64,0),v.fill()});return M.wrapS=M.wrapT=Ii,fa(new gn({map:M,metalness:.2,roughness:.45,emissive:16777215,emissiveMap:M,emissiveIntensity:.12}))}),f=new St({color:Dn}),d=1.95;cn(s(e,t,.42,d,0,.09),a,n),n.add(new nt(s(e+.02,t+.02,.42,.13,d-.03,.02),f));for(let M of[-1,1])cn(r(.62,1.35,.1,M*1.62,.95,t/2),c,n),cn(r(.1,1.3,1.5,M*e/2,.95,0),o,n),cn(new Fn(.34,.07,8,16,Math.PI).rotateZ(Math.PI).rotateY(Math.PI/2).translate(M*(e/2+.1),1.15,0),l,n);cn(r(2.2,.5,.1,0,.42,t/2),o,n),cn(new tn(.36,.36,.1,6).rotateX(Math.PI/2).translate(0,1.02,t/2+.03),l,n);let u=new nt(new Jt(e-.5,t-.5).rotateX(-Math.PI/2).translate(0,d+.11,0),f);n.add(u);let p=new at;p.position.set(0,d+.1,-t/2+.1),n.add(p);let m=new at;m.position.z=t/2-.1,p.add(m),cn(s(e,t,.42,.86,0,.2),a,m),cn(r(e-.9,.1,t-1,0,.87,0),o,m);for(let M of[-1,1])cn(r(.5,.1,t-1.1,M*1.72,.94,0),c,m);m.add(new nt($t([r(2.5,.05,.07,0,.94,.8),r(2.5,.05,.07,0,.94,-.8),r(.07,.05,1.6,-1.25,.94,0),r(.07,.05,1.6,1.25,.94,0)]),f));let y=[-.95,0,.95].map(M=>{cn(r(.4,.42,.2,M,d-.35,t/2+.05),l,n);let v=new at;v.position.set(M,d-.25,t/2+.2),cn(r(.32,.92,.14,0,.4,0),l,v),cn(new tn(.11,.11,.46,10).rotateZ(Math.PI/2),o,v),cn(r(.44,.16,.22,0,.84,0),o,v),n.add(v);let _=new nt(new Jt(1.7,1.7),$i(ko(),Dn,0));return _.position.set(M,d+.05,t/2+.36),n.add(_),{g:v,f:_,k:0}}),h=new nt(new tn(4.6,1.5,9,24,1,!0).translate(0,d+4.5,0),$i(ei("beam",()=>Ji(8,64,M=>{let v=M.createLinearGradient(0,64,0,0);v.addColorStop(0,"rgba(255,255,255,.9)"),v.addColorStop(1,"rgba(255,255,255,0)"),M.fillStyle=v,M.fillRect(0,0,8,64)})),Dn,0));n.add(h);let x=new $n(Dn,0,14);return x.position.set(0,d+1.2,.3),n.add(x),{C:n,lid:p,cl:y,seam:f,beam:h,lp:x,col:new Ve(Dn),a:0}}var be=null;function wy(n){if(ua)return!1;let e=Math.round(n.w),t=Math.round(n.h),i=Math.min(n.dpr,[1,1.5,2][zs]);if(!be){let u=new Di;u.environment=xn.environment,u.environmentIntensity=.6,be={sc:u,cam:new En(30,1,1,400),key:"",w:0,h:0},be.sky=new nt(ca.geometry,ca.material),be.sky.renderOrder=-2,be.gr=new nt(zo.geometry,zo.material),u.add(be.sky,be.gr);let p=new ls(16773856,2.2),m=new $n(Dn,45,22),y=new $n(Zn,45,22);p.position.set(-4,8,7),p.castShadow=!0,p.shadow.mapSize.set(1024,1024),Object.assign(p.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:22}),p.shadow.bias=-6e-4,p.shadow.normalBias=.02,m.position.set(-5,2.6,1),y.position.set(5,2.6,1),be.la=m,be.lb=y,u.add(p,m,y,new ws(11122431,3810656,.8)),be.pod=new at,u.add(be.pod),Fp(be.pod),be.cr=Ty(),be.pod.add(be.cr.C),be.ring=new nt(new Fn(1,.03,6,72).rotateX(Math.PI/2),$i(null,16777215,0)),be.ring.position.y=.06,u.add(be.ring);let h=new Jt(5.7,5.7,24,1),x=h.attributes.position;for(let _=0;_<x.count;_++)x.setZ(_,x.getX(_)**2*.075);be.hm=new nn({transparent:!0,depthWrite:!1,side:qt,uniforms:{map:{value:null},t:Tn.t,red:{value:0}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform sampler2D map; uniform float t, red; varying vec2 u;
      void main(){ vec2 q = abs(u - .5); float cut = max(max(q.x, q.y) - .5, (q.x + q.y - .93) * .7071), e = -cut; if (e < 0.) discard; vec3 c = texture2D(map, clamp((u - .5) * .97 + .5, 0., 1.)).rgb; float lum = dot(c, vec3(.3,.6,.1)); vec3 n = mix(vec3(.16,.62,1.), vec3(1.,.27,.74), u.x); n = mix(n, vec3(1.,.05,.12), red); c = mix(c, vec3(lum * 1.1, lum * .28, lum * .34), red * .6);
        float sw = fract(u.y * .8 - t * .12), scan = .93 + .07 * sin(u.y * 620.); c = c * scan + n * (smoothstep(.97, 1., sw) * .35 + smoothstep(.10, 0., e) * .22); float ln = smoothstep(.013, .007, e); c = mix(c, n * 2.2, ln); float a = mix(.95, 1., lum) * smoothstep(-.02, .20, u.y); gl_FragColor = vec4(c, max(a, ln * smoothstep(0., .1, u.y))); }`}),be.holo=new nt(h,be.hm),be.holo.position.set(0,3.95,-1.9),u.add(be.holo);let M=be.gw=new nt(new Jt(11,11),$i(ko(),8011007,.5));M.position.set(0,3.9,-2.6),M.renderOrder=-1,u.add(M);let v=new zt;v.setAttribute("position",new gt([-.9,0,-1.3,.9,0,-1.3,-2.8,2.4,-1.75,2.8,2.4,-1.75],3)),v.setAttribute("color",new gt([.25,.55,1,1,.35,.8,0,0,0,0,0,0],3)),v.setIndex([0,1,2,1,3,2]),be.beam=new nt(v,new St({vertexColors:!0,transparent:!0,opacity:.6,depthWrite:!1,side:qt,blending:wn})),u.add(be.beam)}{let u=n.duel,p=u?u.a.key+"|"+u.b.key:"";if(be.pod.scale.set(u?1.62:1,1,u?1.25:1),u&&be.dk!==p){for(let m of be.d||[])be.sc.remove(m.root,m.trail),m.f.dispose(),m.trail.geometry.dispose();be.d=[u.a,u.b].map(m=>{let y=Ho(m,be.sc);return y.trail.visible=y.shield.visible=!1,y}),be.dk=p}be.d&&be.d.forEach((m,y)=>{if(m.root.visible=!!u,!u)return;let h=y?u.b:u.a;m.img!==h.img&&h.img.complete&&(m.img=m.f.image=h.img,m.f.needsUpdate=!0);let x=u.t%1.6/1.6,M=b=>1-(1-b)**3,v=x<.55?(1-M(x/.55))*3.1:x<.7?0:M((x-.7)/.3)*1.5,_=y?1:-1,A=x>.53&&x<.8?1-(x-.53)/.27:0;m.root.position.set(_*(2.05+v),.12+(A?Math.sin((1-A)*Math.PI)*.35:0),y?-.25:.25),m.root.rotation.y=-_*u.t*14,m.tilt.rotation.z=-_*.1-_*A*.28,m.pool.position.y=.02-m.root.position.y,m.blur.material.opacity=.2,y&&(be.hitK=A)})}let s=n.top,r=n.crate,a=n.fit||{w:6.9,h:8.3,ty:2.85};if(be.cr.C.visible=!!r,s&&be.key!==s.key){be.t&&(be.sc.remove(be.t.root,be.t.trail),be.t.f.dispose(),be.t.trail.geometry.dispose());let u=be.t=Ho(s,be.sc);be.key=s.key,u.trail.visible=u.shield.visible=!1,u.root.scale.setScalar(.86),u.root.position.z=.75}let o=be.t;if(o&&(o.root.visible=!!s),s&&o.img!==s.img&&s.img.complete&&(o.img=o.f.image=s.img,o.f.needsUpdate=!0),n.face&&be.src!==n.face&&n.face.complete&&n.face.naturalWidth){be.src=n.face,be.hm.uniforms.map.value&&be.hm.uniforms.map.value.dispose();let u=new vn(n.face);u.colorSpace=un,u.anisotropy=4,u.needsUpdate=!0,be.hm.uniforms.map.value=u}be.holo.visible=be.gw.visible=be.beam.visible=!!n.face&&!!be.src;{let u=n.red?1:0;be.hm.uniforms.red.value=u,be.la.color.set(u?16722517:Dn),be.lb.color.set(u?16722517:Zn),be.la.intensity=be.lb.intensity=r?16:45}if(be.w!==e||be.h!==t||be.pr!==i||Ti!==-2){be.w=e,be.h=t,be.pr=i,Ti=-2,Vt.setPixelRatio(i),Vt.setSize(e,t,!1),be.comp&&(be.comp.renderTarget1.dispose(),be.comp.renderTarget2.dispose(),be.comp.passes.forEach(p=>p.dispose&&p.dispose())),be.comp=new ia(Vt,new mn(4,4,{type:yn,samples:[0,2,4][zs]})),be.comp.addPass(new sa(be.sc,be.cam));let u=new Ps(new me(e,t),.3,.35,1.05);be.comp.addPass(u),be.comp.addPass(ef()),be.comp.setPixelRatio(i),be.comp.setSize(e,t),u.setSize(e*i/2,t*i/2),be.cam.aspect=e/t}let l=17,c=a.ty,f=Math.min(n.box.w/a.w,n.box.h/a.h)*(.82+.18*n.in),d=be.cam;d.position.set(n.px*2.6,c+l*.22+n.py*1.4,l*.975),d.lookAt(0,c,0),d.fov=2*Math.atan(t/2/(f*l))*180/Math.PI,d.updateProjectionMatrix();{let u=d.projectionMatrix.elements;u[8]=-(n.box.x+n.box.w*(a.cx||.5)-e/2)/(e/2),u[9]=(n.box.y+n.box.h/2-t/2)/(t/2),d.projectionMatrixInverse.copy(d.projectionMatrix).invert()}if(be.sky.position.copy(d.position),be.gr.position.set(0,0,0),Tn.c.value.set(0,0),Tn.t.value=n.time%1e3,Tn.k.value=1+.8*(1-n.in),Tn.tint.value.set(n.red?16722517:Zn),Tn.hz.value=-Math.sin(Math.atan2(d.position.y-uh,72+l)),be.pod.position.y=0,be.ring.material.opacity=0,be.ring.position.y=.06,n.duel&&be.hitK>0&&(be.ring.position.y=1.2,be.ring.scale.setScalar(.4+(1-be.hitK)*6),be.ring.material.color.set(16774048),be.ring.material.opacity=be.hitK,Tn.k.value+=be.hitK*.9),s){let u=n.fall?1:0,p=n.drop==null?1:Os(n.drop/.42,0,1),m=(1-p*p)*9,y=n.drop==null?1:Os((n.drop-.42)/.7,0,1);o.root.rotation.y=u?.5:-n.ang,o.tilt.rotation.z=u*.95,o.root.position.set(u*-.3,u?.9+m:.12+.09*Math.sin(n.time*1.8)+m,.75-.75*(n.face?0:1)),o.pool.position.y=.02-o.root.position.y,o.pool.visible=!u,o.blur.visible=!u,o.blur.material.opacity=.12,y>0&&y<1&&(be.ring.scale.setScalar(1.5+y*5),be.ring.material.color.set(n.red?16722517:16761072),be.ring.material.opacity=(1-y)*.9)}if(r){let u=be.cr,p=1-Math.exp(-14*n.dt),m=cr("rgb("+r.glow+")");u.col.lerp(m,1-Math.exp(-9*n.dt)),u.a+=(r.lid-u.a)*(r.lid<u.a?1:1-Math.exp(-11*n.dt)),u.lid.rotation.x=-u.a*1.95-(r.rattle?Math.random()*.06*r.rattle:0),u.cl.forEach((h,x)=>{let M=x<r.open?1:0;h.k=M?h.k+(M-h.k)*p:0,h.g.rotation.x=h.k*2.3,h.f.material.color.copy(u.col),h.f.material.opacity=h.k*(.65+.2*Math.sin(n.time*9+x))*(1-u.a)});let y=.5+.16*Math.sin(n.time*3)+r.open*.5+u.a*1.6;u.seam.color.copy(u.col).multiplyScalar(1+y),u.beam.material.color.copy(u.col),u.beam.material.opacity=Math.min(1,u.a*1.2)*.85,u.beam.visible=u.a>.02,u.lp.color.copy(u.col),u.lp.intensity=u.a*260+r.open*3,u.C.position.set(r.shake*(Math.random()-.5)*.5,r.y+(r.y>.01?0:.04+.04*Math.sin(n.time*2)),r.shake*(Math.random()-.5)*.3),u.C.rotation.set(r.shake*(Math.random()-.5)*.08,-.52+.1*Math.sin(n.time*.7)+r.y*.12,r.shake*(Math.random()-.5)*.08),be.pod.position.y=-r.sink,be.pod.visible=r.sink<13,Tn.tint.value.copy(u.col),Tn.k.value=1+u.a*.7+r.open*.08}else be.pod.visible=!0;return be.holo.position.y=3.95+.06*Math.sin(n.time*1.1+1),be.beam.material.opacity=.5+.1*Math.sin(n.time*7),be.comp.render(.016),!0}window.SPIN3D={init(n,e){try{vy(n)}catch(t){return console.warn("3D off:",t.message),ua=!0,!1}return n.addEventListener("webglcontextlost",t=>{t.preventDefault(),ua=!0,e()}),!0},arena(n){Yi=n.CX,Zi=n.CY,xy(n)},view:Ey,stage:wy,minis:by,track(n){fh.set(n)},frame:Sy,quality(n){n!==zs&&(zs=n,Ti=0)},warm(n){for(let e of n)Oo("ring",e.w),Oo("crown",e.c)},part:Oo,dbg:()=>({trk:fh,THREE:{Scene:Di,PerspectiveCamera:En,DirectionalLight:ls},scene:xn,cam:On,renderer:Vt,tops:Xi,bowl:ms,U:Qt})};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
