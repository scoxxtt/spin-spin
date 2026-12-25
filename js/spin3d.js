(()=>{var rd=0,fu=1,ad=2;var cr=1,od=2,sa=3,Ls=0,Dn=1,Vt=2,ps=0,ra=1,Cn=2,du=3,pu=4,ld=5;var hr=100,cd=101,hd=102,ud=103,fd=104,dd=200,pd=201,md=202,gd=203,mu=204,gu=205,xd=206,_d=207,vd=208,yd=209,Md=210,Sd=211,bd=212,Ed=213,Td=214,Bl=0,Hl=1,zl=2,kr=3,kl=4,Gl=5,Vl=6,Wl=7,xu=0,wd=1,Ad=2,Gi=0,yo=1,Mo=2,So=3,bo=4,Eo=5,To=6,ur=7;var _u=300,ms=301,Ds=302,wo=303,Ao=304,Ui=1e3,Di=1001,Xl=1002,gn=1003,_c=1004;var vu=1005;var Qn=1006,Rd=1007;var fr=1008;var ii=1009,yu=1010,Mu=1011,aa=1012,vc=1013,Ai=1014,ei=1015,Mn=1016,yc=1017,Mc=1018,dr=1020,Su=35902,bu=35899,Eu=1021,Tu=1022,Ri=1023,Fi=1026,Vi=1027,Sc=1028,bc=1029,Ns=1030,Ec=1031;var Tc=1033,Ro=33776,Co=33777,Io=33778,Po=33779,wc=35840,Ac=35841,Rc=35842,Cc=35843,Ic=36196,Pc=37492,Lc=37496,Dc=37488,Nc=37489,Lo=37490,Uc=37491,Fc=37808,Oc=37809,Bc=37810,Hc=37811,zc=37812,kc=37813,Gc=37814,Vc=37815,Wc=37816,Xc=37817,qc=37818,Yc=37819,Zc=37820,Jc=37821,$c=36492,Kc=36494,Qc=36495,jc=36283,eh=36284,Do=36285,th=36286;var Va=2300,ql=2301,Fl=2302,eu=2303,tu=2400,nu=2401,iu=2402;var Cd=3200;var nh=0,Id=1,gs="",fn="srgb",Wa="srgb-linear",Xa="linear",qt="srgb";var Ol=7680;var Pd=519,Ld=512,Dd=513,Nd=514,wu=515,Ud=516,Fd=517,Au=518,Ru=519,Cu=35044;var Iu="300 es",mi=2e3,Gr=2001;function jp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var e0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(e0.Float16Array=Float16Array);function t0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function qa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Od(){let n=qa("canvas");return n.style.display="block",n}var mf={},Vr=null;function Ya(...n){let e="THREE."+n.shift();Vr?Vr("log",e,...n):console.log(e,...n)}function Bd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function mt(...n){n=Bd(n);let e="THREE."+n.shift();if(Vr)Vr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function _t(...n){n=Bd(n);let e="THREE."+n.shift();if(Vr)Vr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ni(...n){let e=n.join(" ");e in mf||(mf[e]=!0,mt(...n))}function Hd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var zd={[Bl]:Bl,[zl]:Vl,[kl]:kl,[kr]:Gl,[Hl]:Hl,[Vl]:zl,[Wl]:Wl,[Gl]:kr},Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gf=1234567,Ha=Math.PI/180,Wr=180/Math.PI;function xs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]).toLowerCase()}function It(n,e,t){return Math.max(e,Math.min(t,n))}function Pu(n,e){return(n%e+e)%e}function n0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function i0(n,e,t){return n!==e?(t-n)/(e-n):0}function za(n,e,t){return(1-t)*n+t*e}function s0(n,e,t,i){return za(n,e,1-Math.exp(-t*i))}function r0(n,e=1){return e-Math.abs(Pu(n,e*2)-e)}function a0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function o0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function l0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function c0(n,e){return n+Math.random()*(e-n)}function h0(n){return n*(.5-Math.random())}function u0(n){n!==void 0&&(gf=n);let e=gf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function f0(n){return n*Ha}function d0(n){return n*Wr}function p0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function m0(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function No(n){return Math.pow(2,Math.floor(Math.log2(n)))}function g0(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),f=a((e+i)/2),m=r((e-i)/2),u=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*f,l*m,l*u,o*c);break;case"YZY":n.set(l*u,o*f,l*m,o*c);break;case"ZXZ":n.set(l*m,l*u,o*f,o*c);break;case"XZX":n.set(o*f,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*f,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*f,o*c);break;default:mt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ih(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=ih(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Du(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=ih(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var sh={DEG2RAD:Ha,RAD2DEG:Wr,generateUUID:xs,clamp:It,euclideanModulo:Pu,mapLinear:n0,inverseLerp:i0,lerp:za,damp:s0,pingpong:r0,smoothstep:a0,smootherstep:o0,randInt:l0,randFloat:c0,randFloatSpread:h0,seededRandom:u0,degToRad:f0,radToDeg:d0,isPowerOfTwo:p0,ceilPowerOfTwo:m0,floorPowerOfTwo:No,setQuaternionFromProperEuler:g0,normalize:Du,denormalize:Lu},be=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(It(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],m=i[s+3],u=r[a+0],p=r[a+1],g=r[a+2],M=r[a+3];if(m!==M||l!==u||c!==p||f!==g){let x=l*u+c*p+f*g+m*M;x<0&&(u=-u,p=-p,g=-g,M=-M,x=-x);let h=1-o;if(x<.9995){let y=Math.acos(x),T=Math.sin(y);h=Math.sin(h*y)/T,o=Math.sin(o*y)/T,l=l*h+u*o,c=c*h+p*o,f=f*h+g*o,m=m*h+M*o}else{l=l*h+u*o,c=c*h+p*o,f=f*h+g*o,m=m*h+M*o;let y=1/Math.sqrt(l*l+c*c+f*f+m*m);l*=y,c*=y,f*=y,m*=y}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],m=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+f*m+l*p-c*u,e[t+1]=l*g+f*u+c*m-o*p,e[t+2]=c*g+f*p+o*u-l*m,e[t+3]=f*g-o*m-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),m=o(r/2),u=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*f*m+c*p*g,this._y=c*p*m-u*f*g,this._z=c*f*g+u*p*m,this._w=c*f*m-u*p*g;break;case"YXZ":this._x=u*f*m+c*p*g,this._y=c*p*m-u*f*g,this._z=c*f*g-u*p*m,this._w=c*f*m+u*p*g;break;case"ZXY":this._x=u*f*m-c*p*g,this._y=c*p*m+u*f*g,this._z=c*f*g+u*p*m,this._w=c*f*m-u*p*g;break;case"ZYX":this._x=u*f*m-c*p*g,this._y=c*p*m+u*f*g,this._z=c*f*g-u*p*m,this._w=c*f*m+u*p*g;break;case"YZX":this._x=u*f*m+c*p*g,this._y=c*p*m+u*f*g,this._z=c*f*g-u*p*m,this._w=c*f*m-u*p*g;break;case"XZY":this._x=u*f*m-c*p*g,this._y=c*p*m-u*f*g,this._z=c*f*g+u*p*m,this._w=c*f*m+u*p*g;break;default:mt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],m=t[10],u=i+o+m;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>m){let p=2*Math.sqrt(1+i-o-m);this._w=(f-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>m){let p=2*Math.sqrt(1+o-i-m);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+m-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),f=2*(o*t-r*s),m=2*(r*i-a*t);return this.x=t+l*c+a*m-o*f,this.y=i+l*f+o*c-r*m,this.z=s+l*m+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ah.copy(this).projectOnVector(e),this.sub(Ah)}reflect(e){return this.sub(Ah.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(It(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ah=new V,xf=new Vn,bt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],m=i[7],u=i[2],p=i[5],g=i[8],M=s[0],x=s[3],h=s[6],y=s[1],T=s[4],v=s[7],b=s[2],E=s[5],d=s[8];return r[0]=a*M+o*y+l*b,r[3]=a*x+o*T+l*E,r[6]=a*h+o*v+l*d,r[1]=c*M+f*y+m*b,r[4]=c*x+f*T+m*E,r[7]=c*h+f*v+m*d,r[2]=u*M+p*y+g*b,r[5]=u*x+p*T+g*E,r[8]=u*h+p*v+g*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],m=f*a-o*c,u=o*l-f*r,p=c*r-a*l,g=t*m+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return e[0]=m*M,e[1]=(s*c-f*i)*M,e[2]=(o*i-s*a)*M,e[3]=u*M,e[4]=(f*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=p*M,e[7]=(i*l-c*t)*M,e[8]=(a*t-i*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rh.makeScale(e,t)),this}rotate(e){return Ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rh.makeRotation(-e)),this}translate(e,t){return Ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rh=new bt,_f=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vf=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function x0(){let n={enabled:!0,workingColorSpace:Wa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===qt&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===qt&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gs?Xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Wa]:{primaries:e,whitePoint:i,transfer:Xa,toXYZ:_f,fromXYZ:vf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:i,transfer:qt,toXYZ:_f,fromXYZ:vf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),n}var Ut=x0();function cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Sr,Yl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Sr===void 0&&(Sr=qa("canvas")),Sr.width=e.width,Sr.height=e.height;let s=Sr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Sr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=cs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(cs(t[i]/255)*255):t[i]=cs(t[i]);return{data:t,width:e.width,height:e.height}}else return mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_0=0,Xr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ch(s[a].image)):r.push(Ch(s[a]))}else r=Ch(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ch(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(mt("Texture: Unable to serialize Texture."),{})}var v0=0,Ih=new V,vn=class n extends Oi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Di,s=Di,r=Qn,a=fr,o=Ri,l=ii,c=n.DEFAULT_ANISOTROPY,f=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=xs(),this.name="",this.source=new Xr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ih).x}get height(){return this.source.getSize(Ih).y}get depth(){return this.source.getSize(Ih).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){mt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){mt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_u)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ui:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case Xl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ui:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case Xl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=_u;vn.DEFAULT_ANISOTROPY=1;var en=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=It(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],f=l[4],m=l[8],u=l[1],p=l[5],g=l[9],M=l[2],x=l[6],h=l[10];if(Math.abs(f-u)<.01&&Math.abs(m-M)<.01&&Math.abs(g-x)<.01){if(Math.abs(f+u)<.1&&Math.abs(m+M)<.1&&Math.abs(g+x)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,v=(p+1)/2,b=(h+1)/2,E=(f+u)/4,d=(m+M)/4,S=(g+x)/4;return T>v&&T>b?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=E/i,r=d/i):v>b?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=S/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=d/r,s=S/r),this.set(i,s,r,t),this}let y=Math.sqrt((x-g)*(x-g)+(m-M)*(m-M)+(u-f)*(u-f));return Math.abs(y)<.001&&(y=1),this.x=(x-g)/y,this.y=(m-M)/y,this.z=(u-f)/y,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this.w=It(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this.w=It(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zl=class extends Oi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Zl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Za=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jl=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ot=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,f,m,u,p,g,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,f,m,u,p,g,M,x)}set(e,t,i,s,r,a,o,l,c,f,m,u,p,g,M,x){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=f,h[10]=m,h[14]=u,h[3]=p,h[7]=g,h[11]=M,h[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/br.setFromMatrixColumn(e,0).length(),r=1/br.setFromMatrixColumn(e,1).length(),a=1/br.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let u=a*f,p=a*m,g=o*f,M=o*m;t[0]=l*f,t[4]=-l*m,t[8]=c,t[1]=p+g*c,t[5]=u-M*c,t[9]=-o*l,t[2]=M-u*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*f,p=l*m,g=c*f,M=c*m;t[0]=u+M*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*m,t[5]=a*f,t[9]=-o,t[2]=p*o-g,t[6]=M+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*f,p=l*m,g=c*f,M=c*m;t[0]=u-M*o,t[4]=-a*m,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*f,t[9]=M-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*f,p=a*m,g=o*f,M=o*m;t[0]=l*f,t[4]=g*c-p,t[8]=u*c+M,t[1]=l*m,t[5]=M*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,g=o*l,M=o*c;t[0]=l*f,t[4]=M-u*m,t[8]=g*m+p,t[1]=m,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=p*m+g,t[10]=u-M*m}else if(e.order==="XZY"){let u=a*l,p=a*c,g=o*l,M=o*c;t[0]=l*f,t[4]=-m,t[8]=c*f,t[1]=u*m+M,t[5]=a*f,t[9]=p*m-g,t[2]=g*m-p,t[6]=o*f,t[10]=M*m+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(y0,e,M0)}lookAt(e,t,i){let s=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Ms.crossVectors(i,oi),Ms.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Ms.crossVectors(i,oi)),Ms.normalize(),tl.crossVectors(oi,Ms),s[0]=Ms.x,s[4]=tl.x,s[8]=oi.x,s[1]=Ms.y,s[5]=tl.y,s[9]=oi.y,s[2]=Ms.z,s[6]=tl.z,s[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],m=i[5],u=i[9],p=i[13],g=i[2],M=i[6],x=i[10],h=i[14],y=i[3],T=i[7],v=i[11],b=i[15],E=s[0],d=s[4],S=s[8],F=s[12],C=s[1],N=s[5],D=s[9],I=s[13],B=s[2],G=s[6],j=s[10],Q=s[14],ae=s[3],se=s[7],ue=s[11],Ee=s[15];return r[0]=a*E+o*C+l*B+c*ae,r[4]=a*d+o*N+l*G+c*se,r[8]=a*S+o*D+l*j+c*ue,r[12]=a*F+o*I+l*Q+c*Ee,r[1]=f*E+m*C+u*B+p*ae,r[5]=f*d+m*N+u*G+p*se,r[9]=f*S+m*D+u*j+p*ue,r[13]=f*F+m*I+u*Q+p*Ee,r[2]=g*E+M*C+x*B+h*ae,r[6]=g*d+M*N+x*G+h*se,r[10]=g*S+M*D+x*j+h*ue,r[14]=g*F+M*I+x*Q+h*Ee,r[3]=y*E+T*C+v*B+b*ae,r[7]=y*d+T*N+v*G+b*se,r[11]=y*S+T*D+v*j+b*ue,r[15]=y*F+T*I+v*Q+b*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],m=e[6],u=e[10],p=e[14],g=e[3],M=e[7],x=e[11],h=e[15],y=l*p-c*u,T=o*p-c*m,v=o*u-l*m,b=a*p-c*f,E=a*u-l*f,d=a*m-o*f;return t*(M*y-x*T+h*v)-i*(g*y-x*b+h*E)+s*(g*T-M*b+h*d)-r*(g*v-M*E+x*d)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(a*f-o*c)-i*(r*f-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],m=e[9],u=e[10],p=e[11],g=e[12],M=e[13],x=e[14],h=e[15],y=t*o-i*a,T=t*l-s*a,v=t*c-r*a,b=i*l-s*o,E=i*c-r*o,d=s*c-r*l,S=f*M-m*g,F=f*x-u*g,C=f*h-p*g,N=m*x-u*M,D=m*h-p*M,I=u*h-p*x,B=y*I-T*D+v*N+b*C-E*F+d*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/B;return e[0]=(o*I-l*D+c*N)*G,e[1]=(s*D-i*I-r*N)*G,e[2]=(M*d-x*E+h*b)*G,e[3]=(u*E-m*d-p*b)*G,e[4]=(l*C-a*I-c*F)*G,e[5]=(t*I-s*C+r*F)*G,e[6]=(x*v-g*d-h*T)*G,e[7]=(f*d-u*v+p*T)*G,e[8]=(a*D-o*C+c*S)*G,e[9]=(i*C-t*D-r*S)*G,e[10]=(g*E-M*v+h*y)*G,e[11]=(m*v-f*E-p*y)*G,e[12]=(o*F-a*N-l*S)*G,e[13]=(t*N-i*F+s*S)*G,e[14]=(M*T-g*b-x*y)*G,e[15]=(f*b-m*T+u*y)*G,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,f=a+a,m=o+o,u=r*c,p=r*f,g=r*m,M=a*f,x=a*m,h=o*m,y=l*c,T=l*f,v=l*m,b=i.x,E=i.y,d=i.z;return s[0]=(1-(M+h))*b,s[1]=(p+v)*b,s[2]=(g-T)*b,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(u+h))*E,s[6]=(x+y)*E,s[7]=0,s[8]=(g+T)*d,s[9]=(x-y)*d,s[10]=(1-(u+M))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=br.set(s[0],s[1],s[2]).length(),o=br.set(s[4],s[5],s[6]).length(),l=br.set(s[8],s[9],s[10]).length();r<0&&(a=-a),vi.copy(this);let c=1/a,f=1/o,m=1/l;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=f,vi.elements[5]*=f,vi.elements[6]*=f,vi.elements[8]*=m,vi.elements[9]*=m,vi.elements[10]*=m,t.setFromRotationMatrix(vi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=mi,l=!1){let c=this.elements,f=2*r/(t-e),m=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s),g,M;if(l)g=r/(a-r),M=a*r/(a-r);else if(o===mi)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Gr)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=mi,l=!1){let c=this.elements,f=2/(t-e),m=2/(i-s),u=-(t+e)/(t-e),p=-(i+s)/(i-s),g,M;if(l)g=1/(a-r),M=a/(a-r);else if(o===mi)g=-2/(a-r),M=-(a+r)/(a-r);else if(o===Gr)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},br=new V,vi=new Ot,y0=new V(0,0,0),M0=new V(1,1,1),Ms=new V,tl=new V,oi=new V,yf=new Ot,Mf=new Vn,hs=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],m=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-It(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-It(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mf.setFromEuler(this),this.setFromQuaternion(Mf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hs.DEFAULT_ORDER="XYZ";var Ja=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},S0=0,Sf=new V,Er=new Vn,ss=new Ot,nl=new V,Ra=new V,b0=new V,E0=new Vn,bf=new V(1,0,0),Ef=new V(0,1,0),Tf=new V(0,0,1),wf={type:"added"},T0={type:"removed"},Tr={type:"childadded",child:null},Ph={type:"childremoved",child:null},Lh=!0,Dh=!0,Fn=class n extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new hs,i=new Vn,s=new V(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ot},normalMatrix:{value:new bt}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=Lh,this.matrixWorldAutoUpdate=Dh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(bf,e)}rotateY(e){return this.rotateOnAxis(Ef,e)}rotateZ(e){return this.rotateOnAxis(Tf,e)}translateOnAxis(e,t){return Sf.copy(e).applyQuaternion(this.quaternion),this.position.add(Sf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bf,e)}translateY(e){return this.translateOnAxis(Ef,e)}translateZ(e){return this.translateOnAxis(Tf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?nl.copy(e):nl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(Ra,nl,this.up):ss.lookAt(nl,Ra,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(ss),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wf),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(T0),Ph.child=e,this.dispatchEvent(Ph),Ph.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wf),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,e,b0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,E0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let m=l[c];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),m=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),m.length>0&&(i.shapes=m),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Dh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Dh=e}};Fn.DEFAULT_UP=new V(0,1,0);var Qe=class extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},w0={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let x=t.getJointPose(M,i),h=this._getHandJoint(c,M);x!==null&&(h.matrix.fromArray(x.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=x.radius),h.visible=x!==null}let f=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=f.position.distanceTo(m.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(w0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Qe;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Js={h:0,s:0,l:0};function Nh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ut.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ut.workingColorSpace){if(e=Pu(e,1),t=It(t,0,1),i=It(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Nh(a,r,e+1/3),this.g=Nh(a,r,e),this.b=Nh(a,r,e-1/3)}return Ut.colorSpaceToWorking(this,s),this}setStyle(e,t=fn){function i(r){r!==void 0&&parseFloat(r)<1&&mt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:mt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){let i=kd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}copyLinearToSRGB(e){return this.r=zr(e.r),this.g=zr(e.g),this.b=zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return Ut.workingToColorSpace(Gn.copy(this),e),Math.round(It(Gn.r*255,0,255))*65536+Math.round(It(Gn.g*255,0,255))*256+Math.round(It(Gn.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.workingToColorSpace(Gn.copy(this),t);let i=Gn.r,s=Gn.g,r=Gn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=f<=.5?m/(a+o):m/(2-a-o),a){case i:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-i)/m+2;break;case r:l=(i-s)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Ut.workingColorSpace){return Ut.workingToColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=fn){Ut.workingToColorSpace(Gn.copy(this),e);let t=Gn.r,i=Gn.g,s=Gn.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(Js),yi.s===0&&(yi.h=Js.h),Js.s===0&&(Js.h=yi.h);let i=za(yi.h,Js.h,t),s=za(yi.s,Js.s,t),r=za(yi.l,Js.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new ze;ze.NAMES=kd;var $a=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ze(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bi=class extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hs,this.environmentIntensity=1,this.environmentRotation=new hs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mi=new V,rs=new V,Uh=new V,as=new V,wr=new V,Ar=new V,Af=new V,Fh=new V,Oh=new V,Bh=new V,Hh=new en,zh=new en,kh=new en,Yr=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Mi.subVectors(e,t),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Mi.subVectors(s,t),rs.subVectors(i,t),Uh.subVectors(e,t);let a=Mi.dot(Mi),o=Mi.dot(rs),l=Mi.dot(Uh),c=rs.dot(rs),f=rs.dot(Uh),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let u=1/m,p=(c*l-o*f)*u,g=(a*f-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,as.x),l.addScaledVector(a,as.y),l.addScaledVector(o,as.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Hh.setScalar(0),zh.setScalar(0),kh.setScalar(0),Hh.fromBufferAttribute(e,t),zh.fromBufferAttribute(e,i),kh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Hh,r.x),a.addScaledVector(zh,r.y),a.addScaledVector(kh,r.z),a}static isFrontFacing(e,t,i,s){return Mi.subVectors(i,t),rs.subVectors(e,t),Mi.cross(rs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),Mi.cross(rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;wr.subVectors(s,i),Ar.subVectors(r,i),Fh.subVectors(e,i);let l=wr.dot(Fh),c=Ar.dot(Fh);if(l<=0&&c<=0)return t.copy(i);Oh.subVectors(e,s);let f=wr.dot(Oh),m=Ar.dot(Oh);if(f>=0&&m<=f)return t.copy(s);let u=l*m-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),t.copy(i).addScaledVector(wr,a);Bh.subVectors(e,r);let p=wr.dot(Bh),g=Ar.dot(Bh);if(g>=0&&p<=g)return t.copy(r);let M=p*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Ar,o);let x=f*g-p*m;if(x<=0&&m-f>=0&&p-g>=0)return Af.subVectors(r,s),o=(m-f)/(m-f+(p-g)),t.copy(s).addScaledVector(Af,o);let h=1/(x+M+u);return a=M*h,o=u*h,t.copy(i).addScaledVector(wr,a).addScaledVector(Ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Si):Si.fromBufferAttribute(r,a),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),il.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),il.copy(i.boundingBox)),il.applyMatrix4(e.matrixWorld),this.union(il)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ca),sl.subVectors(this.max,Ca),Rr.subVectors(e.a,Ca),Cr.subVectors(e.b,Ca),Ir.subVectors(e.c,Ca),!Gh(A0,Rr,Cr,Ir,sl)))return!1;Ss.subVectors(Cr,Rr),bs.subVectors(Ir,Cr),$s.subVectors(Rr,Ir);let t=[0,-Ss.z,Ss.y,0,-bs.z,bs.y,0,-$s.z,$s.y,Ss.z,0,-Ss.x,bs.z,0,-bs.x,$s.z,0,-$s.x,-Ss.y,Ss.x,0,-bs.y,bs.x,0,-$s.y,$s.x,0];return Gh(t,Rr,Cr,Ir,sl)?(rl.crossVectors(Ss,bs),t=[rl.x,rl.y,rl.z],Gh(t,Rr,Cr,Ir,sl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(os),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},os=[new V,new V,new V,new V,new V,new V,new V,new V],Si=new V,il=new Hi,Rr=new V,Cr=new V,Ir=new V,Ss=new V,bs=new V,$s=new V,Ca=new V,sl=new V,rl=new V,Ks=new V,A0=[1,0,0,0,1,0,0,0,1];function Gh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ks.fromArray(n,r);let o=s.x*Math.abs(Ks.x)+s.y*Math.abs(Ks.y)+s.z*Math.abs(Ks.z),l=e.dot(Ks),c=t.dot(Ks),f=i.dot(Ks);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var bn=new V,al=new be,R0=0,on=class extends Oi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:R0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Cu,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=e!==void 0?ih(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)al.fromBufferAttribute(this,t),al.applyMatrix3(e),this.setXY(t,al.x,al.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix3(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Du(e,this.array)}};var tr=class extends on{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var nr=class extends on{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var lt=class extends on{constructor(e,t,i){super(new Float32Array(e),t,i)}},C0=new Hi,Ia=new V,Vh=new V,zi=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):C0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ia.subVectors(e,this.center);let t=Ia.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ia,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ia.copy(e.center).add(Vh)),this.expandByPoint(Ia.copy(e.center).sub(Vh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},I0=0,pi=new Ot,Wh=new Fn,Pr=new V,li=new Hi,Pa=new Hi,Pi=new V,ol=new V,ll=new V,Ft=class n extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jp(e)?nr:tr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new bt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,i){return pi.makeTranslation(e,t,i),this.applyMatrix4(pi),this}scale(e,t,i){return pi.makeScale(e,t,i),this.applyMatrix4(pi),this}lookAt(e){return Wh.lookAt(e),Wh.updateMatrix(),this.applyMatrix4(Wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];li.setFromBufferAttribute(r),this.morphTargetsRelative?(ol.addVectors(this.boundingBox.min,li.min),ll.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(ol),this.boundingBox.expandByPoint(ll)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Pa.setFromBufferAttribute(o),this.morphTargetsRelative?(ol.addVectors(li.min,Pa.min),ll.addVectors(li.max,Pa.max),li.expandByPoint(ol),li.expandByPoint(ll)):(li.expandByPoint(Pa.min),li.expandByPoint(Pa.max))}li.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Pi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Pi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Pi.fromBufferAttribute(o,c),l&&(Pr.fromBufferAttribute(e,c),Pi.add(Pr)),s=Math.max(s,i.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new on(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)o[F]=new V,l[F]=new V;let f=new V,m=new V,u=new V,p=new be,g=new be,M=new be,x=new V,h=new V;function y(F,C,N){c[F]=c[C]=c[N]=1,f.fromBufferAttribute(i,F),m.fromBufferAttribute(i,C),u.fromBufferAttribute(i,N),p.fromBufferAttribute(r,F),g.fromBufferAttribute(r,C),M.fromBufferAttribute(r,N),m.sub(f),u.sub(f),g.sub(p),M.sub(p);let D=1/(g.x*M.y-M.x*g.y);isFinite(D)&&(x.copy(m).multiplyScalar(M.y).addScaledVector(u,-g.y).multiplyScalar(D),h.copy(u).multiplyScalar(g.x).addScaledVector(m,-M.x).multiplyScalar(D),o[F].add(x),o[C].add(x),o[N].add(x),l[F].add(h),l[C].add(h),l[N].add(h))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let F=0,C=T.length;F<C;++F){let N=T[F],D=N.start,I=N.count;for(let B=D,G=Math.min(e.count,D+I);B<G;B+=3)y(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let v=new V,b=new V,E=new V,d=new V;function S(F){E.fromBufferAttribute(s,F),d.copy(E);let C=o[F];v.copy(C),v.sub(E.multiplyScalar(E.dot(C))).normalize(),v.lengthSq()===0&&(Math.abs(d.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(d,v).normalize()),b.crossVectors(d,C);let D=b.dot(l[F])<0?-1:1;a.setXYZW(F,v.x,v.y,v.z,D)}for(let F=0,C=i.count;F<C;++F)c[F]&&S(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,f=new V,m=new V;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),M=e.getX(u+1),x=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,x),f.subVectors(a,r),m.subVectors(s,r),f.cross(m),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,x),o.add(f),l.add(f),c.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,r),m.subVectors(s,r),f.cross(m),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Pi.fromBufferAttribute(e,t),Pi.normalize(),e.setXYZ(t,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,m=o.normalized,u=new c.constructor(l.length*f),p=0,g=0;for(let M=0,x=l.length;M<x;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*f;for(let h=0;h<f;h++)u[g++]=c[p++]}return new on(u,f,m)}if(this.index===null)return mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,m=c.length;f<m;f++){let u=c[f],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let m=0,u=c.length;m<u;m++){let p=c[m];f.push(p.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],m=r[c];for(let u=0,p=m.length;u<p;u++)f.push(m[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ka=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Cu,this.updateRanges=[],this.version=0,this.uuid=xs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Rf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=xs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Kn=new V,Zr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?ih(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix4(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kn.fromBufferAttribute(this,t),Kn.applyNormalMatrix(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kn.fromBufferAttribute(this,t),Kn.transformDirection(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ya("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new on(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ya("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Du(e,this.data.array)}},Xh=new V,P0=new V,L0=new bt,bi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Xh.subVectors(i,t).cross(P0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Xh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||L0.getNormalMatrix(e),s=this.coplanarPoint(Xh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},D0=0,Ei=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=ra,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mu,this.blendDst=gu,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ol,this.stencilZFail=Ol,this.stencilZPass=Ol,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){mt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new bi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new be().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Jr=class extends Ei{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lr,La=new V,Dr=new V,Nr=new V,Ur=new be,Da=new be,Gd=new Ot,cl=new V,Na=new V,hl=new V,Cf=new be,qh=new be,If=new be,Qa=class extends Fn{constructor(e=new Jr){if(super(),this.isSprite=!0,this.type="Sprite",Lr===void 0){Lr=new Ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ka(t,5);Lr.setIndex([0,1,2,0,2,3]),Lr.setAttribute("position",new Zr(i,3,0,!1)),Lr.setAttribute("uv",new Zr(i,2,3,!1))}this.geometry=Lr,this.material=e,this.center=new be(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&_t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Dr.setFromMatrixScale(this.matrixWorld),Gd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Nr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Dr.multiplyScalar(-Nr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;ul(cl.set(-.5,-.5,0),Nr,a,Dr,s,r),ul(Na.set(.5,-.5,0),Nr,a,Dr,s,r),ul(hl.set(.5,.5,0),Nr,a,Dr,s,r),Cf.set(0,0),qh.set(1,0),If.set(1,1);let o=e.ray.intersectTriangle(cl,Na,hl,!1,La);if(o===null&&(ul(Na.set(-.5,.5,0),Nr,a,Dr,s,r),qh.set(0,1),o=e.ray.intersectTriangle(cl,hl,Na,!1,La),o===null))return;let l=e.ray.origin.distanceTo(La);l<e.near||l>e.far||t.push({distance:l,point:La.clone(),uv:Yr.getInterpolation(La,cl,Na,hl,Cf,qh,If,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ul(n,e,t,i,s,r){Ur.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Da.x=r*Ur.x-s*Ur.y,Da.y=s*Ur.x+r*Ur.y):Da.copy(Ur),n.copy(e),n.x+=Da.x,n.y+=Da.y,n.applyMatrix4(Gd)}var ls=new V,Yh=new V,fl=new V,dl=new V,$r=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ls.copy(this.origin).addScaledVector(this.direction,t),ls.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Yh.copy(e).add(t).multiplyScalar(.5),fl.copy(t).sub(e).normalize(),dl.copy(this.origin).sub(Yh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fl),o=dl.dot(this.direction),l=-dl.dot(fl),c=dl.lengthSq(),f=Math.abs(1-a*a),m,u,p,g;if(f>0)if(m=a*l-o,u=a*o-l,g=r*f,m>=0)if(u>=-g)if(u<=g){let M=1/f;m*=M,u*=M,p=m*(m+a*u+2*o)+u*(a*m+u+2*l)+c}else u=r,m=Math.max(0,-(a*u+o)),p=-m*m+u*(u+2*l)+c;else u=-r,m=Math.max(0,-(a*u+o)),p=-m*m+u*(u+2*l)+c;else u<=-g?(m=Math.max(0,-(-a*r+o)),u=m>0?-r:Math.min(Math.max(-r,-l),r),p=-m*m+u*(u+2*l)+c):u<=g?(m=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(m=Math.max(0,-(a*r+o)),u=m>0?r:Math.min(Math.max(-r,-l),r),p=-m*m+u*(u+2*l)+c);else u=a>0?-r:r,m=Math.max(0,-(a*u+o)),p=-m*m+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Yh).addScaledVector(fl,u),p}intersectSphere(e,t){if(e.radius<0)return null;ls.subVectors(e.center,this.origin);let i=ls.dot(this.direction),s=ls.dot(ls)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-u.z)*m,l=(e.max.z-u.z)*m):(o=(e.max.z-u.z)*m,l=(e.min.z-u.z)*m),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ls)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,m=e.x-a.x,u=e.y-a.y,p=e.z-a.z,g=t.x-a.x,M=t.y-a.y,x=t.z-a.z,h=i.x-a.x,y=i.y-a.y,T=i.z-a.z,v=Math.abs(l),b=Math.abs(c),E=Math.abs(f),d,S,F,C,N,D,I,B,G,j,Q,ae;if(v>=b&&v>=E?(F=l,D=m,G=g,ae=h,l>=0?(d=c,S=f,C=u,N=p,I=M,B=x,j=y,Q=T):(d=f,S=c,C=p,N=u,I=x,B=M,j=T,Q=y)):b>=E?(F=c,D=u,G=M,ae=y,c>=0?(d=f,S=l,C=p,N=m,I=x,B=g,j=T,Q=h):(d=l,S=f,C=m,N=p,I=g,B=x,j=h,Q=T)):(F=f,D=p,G=x,ae=T,f>=0?(d=l,S=c,C=m,N=u,I=g,B=M,j=h,Q=y):(d=c,S=l,C=u,N=m,I=M,B=g,j=y,Q=h)),F===0)return null;let se=d/F,ue=S/F,Ee=1/F,Ae=C-se*D,qe=N-ue*D,fe=I-se*G,we=B-ue*G,Ne=j-se*ae,Ze=Q-ue*ae,Be=Ne*we-Ze*fe,nt=Ae*Ze-qe*Ne,Ct=fe*qe-we*Ae;if(s){if(Be<0||nt<0||Ct<0)return null}else if((Be<0||nt<0||Ct<0)&&(Be>0||nt>0||Ct>0))return null;let H=Be+nt+Ct;if(H===0)return null;let W=Ee*(Be*D+nt*G+Ct*ae);return(H>0?W<0:W>0)?null:this.at(W/H,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class extends Ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.combine=xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pf=new Ot,Qs=new $r,pl=new zi,Lf=new V,ml=new V,gl=new V,xl=new V,Df=new V,Nf=new V,Uf=new V,_l=new be,vl=new be,yl=new be,Zh=new en,Ml=new en,Ff=new V,Sl=new V,je=class extends Fn{constructor(e=new Ft,t=new yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ml.setScalar(0);for(let c=0,f=a.length;c<f;c++){let m=l[c];m!==0&&(Zh.fromBufferAttribute(a[c],t),o?Ml.addScaledVector(Zh,m):Ml.addScaledVector(Zh.sub(i),m))}i.add(Ml)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(r),Qs.copy(e.ray).recast(e.near),!(pl.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(pl,Lf)===null||Qs.origin.distanceToSquared(Lf)>(e.far-e.near)**2))&&(Pf.copy(r).invert(),Qs.copy(e.ray).applyMatrix4(Pf),!(i.boundingBox!==null&&Qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,m=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=u.length;g<M;g++){let x=u[g],h=a[x.materialIndex],y=Math.max(x.start,p.start),T=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let v=y,b=T;v<b;v+=3){let E=o.getX(v),d=o.getX(v+1),S=o.getX(v+2);s=bl(this,h,e,i,c,f,m,E,d,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let x=g,h=M;x<h;x+=3){let y=o.getX(x),T=o.getX(x+1),v=o.getX(x+2);s=bl(this,a,e,i,c,f,m,y,T,v),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,M=u.length;g<M;g++){let x=u[g],h=a[x.materialIndex],y=Math.max(x.start,p.start),T=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let v=y,b=T;v<b;v+=3){let E=v,d=v+1,S=v+2;s=bl(this,h,e,i,c,f,m,E,d,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let x=g,h=M;x<h;x+=3){let y=x,T=x+1,v=x+2;s=bl(this,a,e,i,c,f,m,y,T,v),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function N0(n,e,t,i,s,r,a,o){let l;if(e.side===Dn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ls,o),l===null)return null;Sl.copy(o),Sl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Sl);return c<t.near||c>t.far?null:{distance:c,point:Sl.clone(),object:n}}function bl(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,ml),n.getVertexAttribute("position",l,gl),n.getVertexAttribute("position",c,xl);let f=N0(n,e,t,i,ml,gl,xl,Ff);if(f){let m=new V;Yr.getBarycoord(Ff,ml,gl,xl,m),s&&(n.getVertexAttribute("uv",o,_l),n.getVertexAttribute("uv",l,vl),n.getVertexAttribute("uv",c,yl),f.uv=new be().addScaledVector(_l,m.x).addScaledVector(vl,m.y).addScaledVector(yl,m.z)),r&&(n.getVertexAttribute("uv1",o,_l),n.getVertexAttribute("uv1",l,vl),n.getVertexAttribute("uv1",c,yl),f.uv1=new be().addScaledVector(_l,m.x).addScaledVector(vl,m.y).addScaledVector(yl,m.z)),a&&(n.getVertexAttribute("normal",o,Df),n.getVertexAttribute("normal",l,Nf),n.getVertexAttribute("normal",c,Uf),f.normal=new V().addScaledVector(Df,m.x).addScaledVector(Nf,m.y).addScaledVector(Uf,m.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new V,materialIndex:0};Yr.getNormal(ml,gl,xl,u.normal),f.face=u,f.barycoord=m}return f}var ja=class extends vn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=gn,f=gn,m,u){super(null,a,o,l,c,f,s,r,m,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kr=class extends on{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fr=new Ot,Of=new Ot,El=[],Bf=new Hi,U0=new Ot,Ua=new je,Fa=new zi,eo=class extends je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,U0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fr),Bf.copy(e.boundingBox).applyMatrix4(Fr),this.boundingBox.union(Bf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fr),Fa.copy(e.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(Fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ua.geometry=this.geometry,Ua.material=this.material,Ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fa.copy(this.boundingSphere),Fa.applyMatrix4(i),e.ray.intersectsSphere(Fa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),Of.multiplyMatrices(i,Fr),Ua.matrixWorld=Of,Ua.raycast(e,El);for(let a=0,o=El.length;a<o;a++){let l=El[a];l.instanceId=r,l.object=this,t.push(l)}El.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ja(new Float32Array(s*this.count),s,this.count,Sc,ei));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},js=new zi,F0=new be(.5,.5),Tl=new V,Ts=class{constructor(e=new bi,t=new bi,i=new bi,s=new bi,r=new bi,a=new bi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=mi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],m=r[5],u=r[6],p=r[7],g=r[8],M=r[9],x=r[10],h=r[11],y=r[12],T=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-a,p-f,h-g,b-y).normalize(),s[1].setComponents(c+a,p+f,h+g,b+y).normalize(),s[2].setComponents(c+o,p+m,h+M,b+T).normalize(),s[3].setComponents(c-o,p-m,h-M,b-T).normalize(),i)s[4].setComponents(l,u,x,v).normalize(),s[5].setComponents(c-l,p-u,h-x,b-v).normalize();else if(s[4].setComponents(c-l,p-u,h-x,b-v).normalize(),t===mi)s[5].setComponents(c+l,p+u,h+x,b+v).normalize();else if(t===Gr)s[5].setComponents(l,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(e){js.center.set(0,0,0);let t=F0.distanceTo(e.center);return js.radius=.7071067811865476+t,js.applyMatrix4(e.matrixWorld),this.intersectsSphere(js)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Tl.x=s.normal.x>0?e.max.x:e.min.x,Tl.y=s.normal.y>0?e.max.y:e.min.y,Tl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hf=new Ot,$l=class n{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Hf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ts),i[s].setFromProjectionMatrix(Hf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ts),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Qr=class extends Ei{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Kl=new V,Ql=new V,zf=new Ot,Oa=new $r,wl=new zi,Jh=new V,kf=new V,jl=class extends Fn{constructor(e=new Ft,t=new Qr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Kl.fromBufferAttribute(t,s-1),Ql.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Kl.distanceTo(Ql);e.setAttribute("lineDistance",new lt(i,1))}else mt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wl.copy(i.boundingSphere),wl.applyMatrix4(s),wl.radius+=r,e.ray.intersectsSphere(wl)===!1)return;zf.copy(s).invert(),Oa.copy(e.ray).applyMatrix4(zf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let M=p,x=g-1;M<x;M+=c){let h=f.getX(M),y=f.getX(M+1),T=Al(this,e,Oa,l,h,y,M);T&&t.push(T)}if(this.isLineLoop){let M=f.getX(g-1),x=f.getX(p),h=Al(this,e,Oa,l,M,x,g-1);h&&t.push(h)}}else{let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let M=p,x=g-1;M<x;M+=c){let h=Al(this,e,Oa,l,M,M+1,M);h&&t.push(h)}if(this.isLineLoop){let M=Al(this,e,Oa,l,g-1,p,g-1);M&&t.push(M)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Al(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Kl.fromBufferAttribute(o,s),Ql.fromBufferAttribute(o,r),t.distanceSqToSegment(Kl,Ql,Jh,kf)>i)return;Jh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Jh);if(!(c<e.near||c>e.far))return{distance:c,point:kf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Gf=new V,Vf=new V,to=class extends jl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Gf.fromBufferAttribute(t,s),Vf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Gf.distanceTo(Vf);e.setAttribute("lineDistance",new lt(i,1))}else mt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ec=class extends Ei{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wf=new Ot,su=new $r,Rl=new zi,Cl=new V,no=class extends Fn{constructor(e=new Ft,t=new ec){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rl.copy(i.boundingSphere),Rl.applyMatrix4(s),Rl.radius+=r,e.ray.intersectsSphere(Rl)===!1)return;Wf.copy(s).invert(),su.copy(e.ray).applyMatrix4(Wf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,m=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,M=p;g<M;g++){let x=c.getX(g);Cl.fromBufferAttribute(m,x),Xf(Cl,x,l,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(m.count,a.start+a.count);for(let g=u,M=p;g<M;g++)Cl.fromBufferAttribute(m,g),Xf(Cl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xf(n,e,t,i,s,r,a){let o=su.distanceSqToPoint(n);if(o<t){let l=new V;su.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var io=class extends vn{constructor(e=[],t=ms,i,s,r,a,o,l,c,f){super(e,t,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ws=class extends vn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var us=class extends vn{constructor(e,t,i=Ai,s,r,a,o=gn,l=gn,c,f=Fi,m=1){if(f!==Fi&&f!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:m};super(u,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},so=class extends us{constructor(e,t=Ai,i=ms,s,r,a=gn,o=gn,l,c=Fi){let f={width:e,height:e,depth:1},m=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ro=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Rn=class n extends Ft{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],m=[],u=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(m,2));function g(M,x,h,y,T,v,b,E,d,S,F){let C=v/d,N=b/S,D=v/2,I=b/2,B=E/2,G=d+1,j=S+1,Q=0,ae=0,se=new V;for(let ue=0;ue<j;ue++){let Ee=ue*N-I;for(let Ae=0;Ae<G;Ae++){let qe=Ae*C-D;se[M]=qe*y,se[x]=Ee*T,se[h]=B,c.push(se.x,se.y,se.z),se[M]=0,se[x]=0,se[h]=E>0?1:-1,f.push(se.x,se.y,se.z),m.push(Ae/d),m.push(1-ue/S),Q+=1}}for(let ue=0;ue<S;ue++)for(let Ee=0;Ee<d;Ee++){let Ae=u+Ee+G*ue,qe=u+Ee+G*(ue+1),fe=u+(Ee+1)+G*(ue+1),we=u+(Ee+1)+G*ue;l.push(Ae,qe,we),l.push(qe,fe,we),ae+=6}o.addGroup(p,ae,F),p+=ae,u+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var fs=class n extends Ft{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new V,f=new be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let m=0,u=3;m<=t;m++,u+=3){let p=i+m/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[u]/e+1)/2,f.y=(a[u+1]/e+1)/2,l.push(f.x,f.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Qt=class n extends Ft{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],m=[],u=[],p=[],g=0,M=[],x=i/2,h=0;y(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(f),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(p,2));function y(){let v=new V,b=new V,E=0,d=(t-e)/i;for(let S=0;S<=r;S++){let F=[],C=S/r,N=C*(t-e)+e;for(let D=0;D<=s;D++){let I=D/s,B=I*l+o,G=Math.sin(B),j=Math.cos(B);b.x=N*G,b.y=-C*i+x,b.z=N*j,m.push(b.x,b.y,b.z),v.set(G,d,j).normalize(),u.push(v.x,v.y,v.z),p.push(I,1-C),F.push(g++)}M.push(F)}for(let S=0;S<s;S++)for(let F=0;F<r;F++){let C=M[F][S],N=M[F+1][S],D=M[F+1][S+1],I=M[F][S+1];(e>0||F!==0)&&(f.push(C,N,I),E+=3),(t>0||F!==r-1)&&(f.push(N,D,I),E+=3)}c.addGroup(h,E,0),h+=E}function T(v){let b=g,E=new be,d=new V,S=0,F=v===!0?e:t,C=v===!0?1:-1;for(let D=1;D<=s;D++)m.push(0,x*C,0),u.push(0,C,0),p.push(.5,.5),g++;let N=g;for(let D=0;D<=s;D++){let B=D/s*l+o,G=Math.cos(B),j=Math.sin(B);d.x=F*j,d.y=x*C,d.z=F*G,m.push(d.x,d.y,d.z),u.push(0,C,0),E.x=G*.5+.5,E.y=j*.5*C+.5,p.push(E.x,E.y),g++}for(let D=0;D<s;D++){let I=b+D,B=N+D;v===!0?f.push(B,B+1,I):f.push(B+1,B,I),S+=3}c.addGroup(h,S,v===!0?1:2),h+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},As=class n extends Qt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ao=class n extends Ft{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),f(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let T=new V,v=new V,b=new V;for(let E=0;E<t.length;E+=3)p(t[E+0],T),p(t[E+1],v),p(t[E+2],b),l(T,v,b,y)}function l(y,T,v,b){let E=b+1,d=[];for(let S=0;S<=E;S++){d[S]=[];let F=y.clone().lerp(v,S/E),C=T.clone().lerp(v,S/E),N=E-S;for(let D=0;D<=N;D++)D===0&&S===E?d[S][D]=F:d[S][D]=F.clone().lerp(C,D/N)}for(let S=0;S<E;S++)for(let F=0;F<2*(E-S)-1;F++){let C=Math.floor(F/2);F%2===0?(u(d[S][C+1]),u(d[S+1][C]),u(d[S][C])):(u(d[S][C+1]),u(d[S+1][C+1]),u(d[S+1][C]))}}function c(y){let T=new V;for(let v=0;v<r.length;v+=3)T.x=r[v+0],T.y=r[v+1],T.z=r[v+2],T.normalize().multiplyScalar(y),r[v+0]=T.x,r[v+1]=T.y,r[v+2]=T.z}function f(){let y=new V;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];let v=x(y)/2/Math.PI+.5,b=h(y)/Math.PI+.5;a.push(v,1-b)}g(),m()}function m(){for(let y=0;y<a.length;y+=6){let T=a[y+0],v=a[y+2],b=a[y+4],E=Math.max(T,v,b),d=Math.min(T,v,b);E>.9&&d<.1&&(T<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),b<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function p(y,T){let v=y*3;T.x=e[v+0],T.y=e[v+1],T.z=e[v+2]}function g(){let y=new V,T=new V,v=new V,b=new V,E=new be,d=new be,S=new be;for(let F=0,C=0;F<r.length;F+=9,C+=6){y.set(r[F+0],r[F+1],r[F+2]),T.set(r[F+3],r[F+4],r[F+5]),v.set(r[F+6],r[F+7],r[F+8]),E.set(a[C+0],a[C+1]),d.set(a[C+2],a[C+3]),S.set(a[C+4],a[C+5]),b.copy(y).add(T).add(v).divideScalar(3);let N=x(b);M(E,C+0,y,N),M(d,C+2,T,N),M(S,C+4,v,N)}}function M(y,T,v,b){b<0&&y.x===1&&(a[T]=y.x-1),v.x===0&&v.z===0&&(a[T]=b/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function h(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){mt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let f=i[s],u=i[s+1]-f,p=(a-f)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new be:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new V,s=[],r=[],a=[],o=new V,l=new Ot;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),m=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),m<=c&&(c=m,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(It(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(It(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},jr=class extends ci{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new be){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),m=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*f-p*m+this.aX,c=u*m+p*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},tc=class extends jr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nu(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,m){let u=(a-r)/c-(o-r)/(c+f)+(o-a)/f,p=(o-a)/f-(l-a)/(f+m)+(l-o)/m;u*=f,p*=f,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var qf=new V,Yf=new V,$h=new Nu,Kh=new Nu,Qh=new Nu,Ti=class extends ci{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new V){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(Yf.subVectors(s[0],s[1]).add(s[0]),c=Yf);let m=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(qf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=qf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(m),p),M=Math.pow(m.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p);M<1e-4&&(M=1),g<1e-4&&(g=M),x<1e-4&&(x=M),$h.initNonuniformCatmullRom(c.x,m.x,u.x,f.x,g,M,x),Kh.initNonuniformCatmullRom(c.y,m.y,u.y,f.y,g,M,x),Qh.initNonuniformCatmullRom(c.z,m.z,u.z,f.z,g,M,x)}else this.curveType==="catmullrom"&&($h.initCatmullRom(c.x,m.x,u.x,f.x,this.tension),Kh.initCatmullRom(c.y,m.y,u.y,f.y,this.tension),Qh.initCatmullRom(c.z,m.z,u.z,f.z,this.tension));return i.set($h.calc(l),Kh.calc(l),Qh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function O0(n,e){let t=1-n;return t*t*e}function B0(n,e){return 2*(1-n)*n*e}function H0(n,e){return n*n*e}function ka(n,e,t,i){return O0(n,e)+B0(n,t)+H0(n,i)}function z0(n,e){let t=1-n;return t*t*t*e}function k0(n,e){let t=1-n;return 3*t*t*n*e}function G0(n,e){return 3*(1-n)*n*n*e}function V0(n,e){return n*n*n*e}function Ga(n,e,t,i,s){return z0(n,e)+k0(n,t)+G0(n,i)+V0(n,s)}var oo=class extends ci{constructor(e=new be,t=new be,i=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new be){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ga(e,s.x,r.x,a.x,o.x),Ga(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nc=class extends ci{constructor(e=new V,t=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new V){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ga(e,s.x,r.x,a.x,o.x),Ga(e,s.y,r.y,a.y,o.y),Ga(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lo=class extends ci{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ki=class extends ci{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},co=class extends ci{constructor(e=new be,t=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new be){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ka(e,s.x,r.x,a.x),ka(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends ci{constructor(e=new V,t=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new V){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ka(e,s.x,r.x,a.x),ka(e,s.y,r.y,a.y),ka(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return i.set(Zf(o,l.x,c.x,f.x,m.x),Zf(o,l.y,c.y,f.y,m.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},ic=Object.freeze({__proto__:null,ArcCurve:tc,CatmullRomCurve3:Ti,CubicBezierCurve:oo,CubicBezierCurve3:nc,EllipseCurve:jr,LineCurve:lo,LineCurve3:ki,QuadraticBezierCurve:co,QuadraticBezierCurve3:ho,SplineCurve:uo}),sc=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ic[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new ic[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ir=class extends sc{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new lo(this.currentPoint.clone(),new be(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new co(this.currentPoint.clone(),new be(e,t),new be(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new oo(this.currentPoint.clone(),new be(e,t),new be(i,s),new be(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new uo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new jr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},On=class extends ir{constructor(e){super(e),this.uuid=xs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ir().fromJSON(s))}return this}};function W0(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Vd(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=J0(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let f=o,m=l;for(let u=t;u<s;u+=t){let p=n[u],g=n[u+1];p<o&&(o=p),g<l&&(l=g),p>f&&(f=p),g>m&&(m=g)}c=Math.max(f-o,m-l),c=c!==0?32767/c:0}return fo(r,a,t,o,l,c,0),a}function Vd(n,e,t,i,s){let r;if(s===am(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Jf(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Jf(a/i|0,n[a],n[a+1],r);return r&&ea(r,r.next)&&(mo(r),r=r.next),r}function sr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ea(t,t.next)||mn(t.prev,t,t.next)===0)){if(mo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function fo(n,e,t,i,s,r,a){if(!n)return;!a&&r&&em(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?q0(n,i,s,r):X0(n)){e.push(l.i,n.i,c.i),mo(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Y0(sr(n),e),fo(n,e,t,i,s,r,2)):a===2&&Z0(n,e,t,i,s,r):fo(sr(n),e,t,i,s,r,1);break}}}function X0(n){let e=n.prev,t=n,i=n.next;if(mn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,f=Math.min(s,r,a),m=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=f&&g.x<=u&&g.y>=m&&g.y<=p&&Ba(s,o,r,l,a,c,g.x,g.y)&&mn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function q0(n,e,t,i){let s=n.prev,r=n,a=n.next;if(mn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,m=r.y,u=a.y,p=Math.min(o,l,c),g=Math.min(f,m,u),M=Math.max(o,l,c),x=Math.max(f,m,u),h=ru(p,g,e,t,i),y=ru(M,x,e,t,i),T=n.prevZ,v=n.nextZ;for(;T&&T.z>=h&&v&&v.z<=y;){if(T.x>=p&&T.x<=M&&T.y>=g&&T.y<=x&&T!==s&&T!==a&&Ba(o,f,l,m,c,u,T.x,T.y)&&mn(T.prev,T,T.next)>=0||(T=T.prevZ,v.x>=p&&v.x<=M&&v.y>=g&&v.y<=x&&v!==s&&v!==a&&Ba(o,f,l,m,c,u,v.x,v.y)&&mn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;T&&T.z>=h;){if(T.x>=p&&T.x<=M&&T.y>=g&&T.y<=x&&T!==s&&T!==a&&Ba(o,f,l,m,c,u,T.x,T.y)&&mn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;v&&v.z<=y;){if(v.x>=p&&v.x<=M&&v.y>=g&&v.y<=x&&v!==s&&v!==a&&Ba(o,f,l,m,c,u,v.x,v.y)&&mn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Y0(n,e){let t=n;do{let i=t.prev,s=t.next.next;!ea(i,s)&&Xd(i,t,t.next,s)&&po(i,s)&&po(s,i)&&(e.push(i.i,t.i,s.i),mo(t),mo(t.next),t=n=s),t=t.next}while(t!==n);return sr(t)}function Z0(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&im(a,o)){let l=qd(a,o);a=sr(a,a.next),l=sr(l,l.next),fo(a,e,t,i,s,r,0),fo(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function J0(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Vd(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(nm(c))}s.sort($0);for(let r=0;r<s.length;r++)t=K0(s[r],t);return t}function $0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function K0(n,e){let t=Q0(n,e);if(!t)return e;let i=qd(t,n);return sr(i,i.next),sr(t,t.next)}function Q0(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(ea(n,t))return t;do{if(ea(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let m=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=i&&m>r&&(r=m,a=t.x<t.next.x?t:t.next,m===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Wd(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let m=Math.abs(s-t.y)/(i-t.x);po(t,n)&&(m<f||m===f&&(t.x>a.x||t.x===a.x&&j0(a,t)))&&(a=t,f=m)}t=t.next}while(t!==o);return a}function j0(n,e){return mn(n.prev,n,e.prev)<0&&mn(e.next,n,n.next)<0}function em(n,e,t,i){let s=n;do s.z===0&&(s.z=ru(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,tm(s)}function tm(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function ru(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function nm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Wd(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Ba(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Wd(n,e,t,i,s,r,a,o)}function im(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!sm(n,e)&&(po(n,e)&&po(e,n)&&rm(n,e)&&(mn(n.prev,n,e.prev)||mn(n,e.prev,e))||ea(n,e)&&mn(n.prev,n,n.next)>0&&mn(e.prev,e,e.next)>0)}function mn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ea(n,e){return n.x===e.x&&n.y===e.y}function Xd(n,e,t,i){let s=Pl(mn(n,e,t)),r=Pl(mn(n,e,i)),a=Pl(mn(t,i,n)),o=Pl(mn(t,i,e));return!!(s!==r&&a!==o||s===0&&Il(n,t,e)||r===0&&Il(n,i,e)||a===0&&Il(t,n,i)||o===0&&Il(t,e,i))}function Il(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Pl(n){return n>0?1:n<0?-1:0}function sm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Xd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function po(n,e){return mn(n.prev,n,n.next)<0?mn(n,e,n.next)>=0&&mn(n,n.prev,e)>=0:mn(n,e,n.prev)<0||mn(n,n.next,e)<0}function rm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function qd(n,e){let t=au(n.i,n.x,n.y),i=au(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Jf(n,e,t,i){let s=au(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function mo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function au(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function am(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var ou=class{static triangulate(e,t,i=2){return W0(e,t,i)}},er=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];$f(e),Kf(i,e);let a=e.length;t.forEach($f);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Kf(i,t[l]);let o=ou.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function $f(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Kf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Wn=class n extends Ft{constructor(e=new On([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,h=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:om,T,v=!1,b,E,d,S;if(h){T=h.getSpacedPoints(f),v=!0,u=!1;let ee=h.isCatmullRomCurve3?h.closed:!1;b=h.computeFrenetFrames(f,ee),E=new V,d=new V,S=new V}u||(x=0,p=0,g=0,M=0);let F=o.extractPoints(c),C=F.shape,N=F.holes;!er.isClockWise(C)&&(C=C.reverse());for(let ee=0,J=N.length;ee<J;ee++){let k=N[ee];er.isClockWise(k)&&(N[ee]=k.reverse())}function I(ee){let k=10000000000000001e-36,ne=ee[0];for(let X=1;X<=ee.length;X++){let te=X%ee.length,oe=ee[te],_e=oe.x-ne.x,De=oe.y-ne.y,it=_e*_e+De*De,$=Math.max(Math.abs(oe.x),Math.abs(oe.y),Math.abs(ne.x),Math.abs(ne.y)),$t=k*$*$;if(it<=$t){ee.splice(te,1),X--;continue}ne=oe}}I(C),N.forEach(I);let B=N.length,G=C;for(let ee=0;ee<B;ee++){let J=N[ee];C=C.concat(J)}function j(ee,J,k){return J||_t("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(J,k)}let Q=C.length;function ae(ee,J,k){let ne,X,te,oe=ee.x-J.x,_e=ee.y-J.y,De=k.x-ee.x,it=k.y-ee.y,$=oe*oe+_e*_e,$t=oe*it-_e*De;if(Math.abs($t)>Number.EPSILON){let Rt=Math.sqrt($),Kt=Math.sqrt(De*De+it*it),Fe=J.x-_e/Rt,sn=J.y+oe/Rt,Ye=k.x-it/Kt,$e=k.y+De/Kt,L=((Ye-Fe)*it-($e-sn)*De)/(oe*it-_e*De);ne=Fe+oe*L-ee.x,X=sn+_e*L-ee.y;let A=ne*ne+X*X;if(A<=2)return new be(ne,X);te=Math.sqrt(A/2)}else{let Rt=!1;oe>Number.EPSILON?De>Number.EPSILON&&(Rt=!0):oe<-Number.EPSILON?De<-Number.EPSILON&&(Rt=!0):Math.sign(_e)===Math.sign(it)&&(Rt=!0),Rt?(ne=-_e,X=oe,te=Math.sqrt($)):(ne=oe,X=_e,te=Math.sqrt($/2))}return new be(ne/te,X/te)}let se=[];for(let ee=0,J=G.length,k=J-1,ne=ee+1;ee<J;ee++,k++,ne++)k===J&&(k=0),ne===J&&(ne=0),se[ee]=ae(G[ee],G[k],G[ne]);let ue=[],Ee,Ae=se.concat();for(let ee=0,J=B;ee<J;ee++){let k=N[ee];Ee=[];for(let ne=0,X=k.length,te=X-1,oe=ne+1;ne<X;ne++,te++,oe++)te===X&&(te=0),oe===X&&(oe=0),Ee[ne]=ae(k[ne],k[te],k[oe]);ue.push(Ee),Ae=Ae.concat(Ee)}let qe;if(x===0)qe=er.triangulateShape(G,N);else{let ee=[],J=[];for(let k=0;k<x;k++){let ne=k/x,X=p*Math.cos(ne*Math.PI/2),te=g*Math.sin(ne*Math.PI/2)+M;for(let oe=0,_e=G.length;oe<_e;oe++){let De=j(G[oe],se[oe],te);nt(De.x,De.y,-X),ne===0&&ee.push(De)}for(let oe=0,_e=B;oe<_e;oe++){let De=N[oe];Ee=ue[oe];let it=[];for(let $=0,$t=De.length;$<$t;$++){let Rt=j(De[$],Ee[$],te);nt(Rt.x,Rt.y,-X),ne===0&&it.push(Rt)}ne===0&&J.push(it)}}qe=er.triangulateShape(ee,J)}let fe=qe.length,we=g+M;for(let ee=0;ee<Q;ee++){let J=u?j(C[ee],Ae[ee],we):C[ee];v?(d.copy(b.normals[0]).multiplyScalar(J.x),E.copy(b.binormals[0]).multiplyScalar(J.y),S.copy(T[0]).add(d).add(E),nt(S.x,S.y,S.z)):nt(J.x,J.y,0)}for(let ee=1;ee<=f;ee++)for(let J=0;J<Q;J++){let k=u?j(C[J],Ae[J],we):C[J];v?(d.copy(b.normals[ee]).multiplyScalar(k.x),E.copy(b.binormals[ee]).multiplyScalar(k.y),S.copy(T[ee]).add(d).add(E),nt(S.x,S.y,S.z)):nt(k.x,k.y,m/f*ee)}for(let ee=x-1;ee>=0;ee--){let J=ee/x,k=p*Math.cos(J*Math.PI/2),ne=g*Math.sin(J*Math.PI/2)+M;for(let X=0,te=G.length;X<te;X++){let oe=j(G[X],se[X],ne);nt(oe.x,oe.y,m+k)}for(let X=0,te=N.length;X<te;X++){let oe=N[X];Ee=ue[X];for(let _e=0,De=oe.length;_e<De;_e++){let it=j(oe[_e],Ee[_e],ne);v?nt(it.x,it.y+T[f-1].y,T[f-1].x+k):nt(it.x,it.y,m+k)}}}Ne(),Ze();function Ne(){let ee=s.length/3;if(u){let J=0,k=Q*J;for(let ne=0;ne<fe;ne++){let X=qe[ne];Ct(X[2]+k,X[1]+k,X[0]+k)}J=f+x*2,k=Q*J;for(let ne=0;ne<fe;ne++){let X=qe[ne];Ct(X[0]+k,X[1]+k,X[2]+k)}}else{for(let J=0;J<fe;J++){let k=qe[J];Ct(k[2],k[1],k[0])}for(let J=0;J<fe;J++){let k=qe[J];Ct(k[0]+Q*f,k[1]+Q*f,k[2]+Q*f)}}i.addGroup(ee,s.length/3-ee,0)}function Ze(){let ee=s.length/3,J=0;Be(G,J),J+=G.length;for(let k=0,ne=N.length;k<ne;k++){let X=N[k];Be(X,J),J+=X.length}i.addGroup(ee,s.length/3-ee,1)}function Be(ee,J){let k=ee.length;for(;--k>=0;){let ne=k,X=k-1;X<0&&(X=ee.length-1);for(let te=0,oe=f+x*2;te<oe;te++){let _e=Q*te,De=Q*(te+1),it=J+ne+_e,$=J+X+_e,$t=J+X+De,Rt=J+ne+De;H(it,$,$t,Rt)}}}function nt(ee,J,k){l.push(ee),l.push(J),l.push(k)}function Ct(ee,J,k){W(ee),W(J),W(k);let ne=s.length/3,X=y.generateTopUV(i,s,ne-3,ne-2,ne-1);me(X[0]),me(X[1]),me(X[2])}function H(ee,J,k,ne){W(ee),W(J),W(ne),W(J),W(k),W(ne);let X=s.length/3,te=y.generateSideWallUV(i,s,X-6,X-3,X-2,X-1);me(te[0]),me(te[1]),me(te[3]),me(te[1]),me(te[2]),me(te[3])}function W(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function me(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return lm(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ic[s.type]().fromJSON(s)),new n(i,e.options)}},om={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],f=e[s*3+1];return[new be(r,a),new be(o,l),new be(c,f)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],f=e[i*3+1],m=e[i*3+2],u=e[s*3],p=e[s*3+1],g=e[s*3+2],M=e[r*3],x=e[r*3+1],h=e[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new be(a,1-l),new be(c,1-m),new be(u,1-g),new be(M,1-h)]:[new be(o,1-l),new be(f,1-m),new be(p,1-g),new be(x,1-h)]}};function lm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var rr=class n extends ao{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ar=class n extends Ft{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=It(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],f=1/t,m=new V,u=new be,p=new V,g=new V,M=new V,x=0,h=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:x=e[y+1].x-e[y].x,h=e[y+1].y-e[y].y,p.x=h*1,p.y=-x,p.z=h*0,M.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:x=e[y+1].x-e[y].x,h=e[y+1].y-e[y].y,p.x=h*1,p.y=-x,p.z=h*0,g.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),l.push(p.x,p.y,p.z),M.copy(g)}for(let y=0;y<=t;y++){let T=i+y*f*s,v=Math.sin(T),b=Math.cos(T);for(let E=0;E<=e.length-1;E++){m.x=e[E].x*v,m.y=e[E].y,m.z=e[E].x*b,a.push(m.x,m.y,m.z),u.x=y/t,u.y=E/(e.length-1),o.push(u.x,u.y);let d=l[3*E+0]*v,S=l[3*E+1],F=l[3*E+0]*b;c.push(d,S,F)}}for(let y=0;y<t;y++)for(let T=0;T<e.length-1;T++){let v=T+y*e.length,b=v,E=v+e.length,d=v+e.length+1,S=v+1;r.push(b,E,S),r.push(d,S,E)}this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("uv",new lt(o,2)),this.setAttribute("normal",new lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},or=class n extends ao{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Zt=class n extends Ft{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,m=e/o,u=t/l,p=[],g=[],M=[],x=[];for(let h=0;h<f;h++){let y=h*u-a;for(let T=0;T<c;T++){let v=T*m-r;g.push(v,-y,0),M.push(0,0,1),x.push(T/o),x.push(1-h/l)}}for(let h=0;h<l;h++)for(let y=0;y<o;y++){let T=y+c*h,v=y+c*(h+1),b=y+1+c*(h+1),E=y+1+c*h;p.push(T,v,E),p.push(v,b,E)}this.setIndex(p),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(M,3)),this.setAttribute("uv",new lt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},wi=class n extends Ft{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],f=[],m=e,u=(t-e)/s,p=new V,g=new be;for(let M=0;M<=s;M++){for(let x=0;x<=i;x++){let h=r+x/i*a;p.x=m*Math.cos(h),p.y=m*Math.sin(h),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,f.push(g.x,g.y)}m+=u}for(let M=0;M<s;M++){let x=M*(i+1);for(let h=0;h<i;h++){let y=h+x,T=y,v=y+i+1,b=y+i+2,E=y+1;o.push(T,v,E),o.push(v,b,E)}}this.setIndex(o),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var yn=class n extends Ft{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,f=[],m=new V,u=new V,p=[],g=[],M=[],x=[];for(let h=0;h<=i;h++){let y=[],T=h/i,v=a+T*o,b=e*Math.cos(v),E=Math.sqrt(e*e-b*b),d=0;h===0&&a===0?d=.5/t:h===i&&l===Math.PI&&(d=-.5/t);for(let S=0;S<=t;S++){let F=S/t,C=s+F*r;m.x=-E*Math.cos(C),m.y=b,m.z=E*Math.sin(C),g.push(m.x,m.y,m.z),u.copy(m).normalize(),M.push(u.x,u.y,u.z),x.push(F+d,1-T),y.push(c++)}f.push(y)}for(let h=0;h<i;h++)for(let y=0;y<t;y++){let T=f[h][y+1],v=f[h][y],b=f[h+1][y],E=f[h+1][y+1];(h!==0||a>0)&&p.push(T,v,E),(h!==i-1||l<Math.PI)&&p.push(v,b,E)}this.setIndex(p),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(M,3)),this.setAttribute("uv",new lt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Tn=class n extends Ft{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],m=[],u=new V,p=new V,g=new V;for(let M=0;M<=i;M++){let x=a+M/i*o;for(let h=0;h<=s;h++){let y=h/s*r;p.x=(e+t*Math.cos(x))*Math.cos(y),p.y=(e+t*Math.cos(x))*Math.sin(y),p.z=t*Math.sin(x),c.push(p.x,p.y,p.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),g.subVectors(p,u).normalize(),f.push(g.x,g.y,g.z),m.push(h/s),m.push(M/i)}}for(let M=1;M<=i;M++)for(let x=1;x<=s;x++){let h=(s+1)*M+x-1,y=(s+1)*(M-1)+x-1,T=(s+1)*(M-1)+x,v=(s+1)*M+x;l.push(h,y,v),l.push(y,T,v)}this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var jn=class n extends Ft{constructor(e=new ho(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,l=new V,c=new be,f=new V,m=[],u=[],p=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(p,2));function M(){for(let T=0;T<t;T++)x(T);x(r===!1?t:0),y(),h()}function x(T){f=e.getPointAt(T/t,f);let v=a.normals[T],b=a.binormals[T];for(let E=0;E<=s;E++){let d=E/s*Math.PI*2,S=Math.sin(d),F=-Math.cos(d);l.x=F*v.x+S*b.x,l.y=F*v.y+S*b.y,l.z=F*v.z+S*b.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=f.x+i*l.x,o.y=f.y+i*l.y,o.z=f.z+i*l.z,m.push(o.x,o.y,o.z)}}function h(){for(let T=1;T<=t;T++)for(let v=1;v<=s;v++){let b=(s+1)*(T-1)+(v-1),E=(s+1)*T+(v-1),d=(s+1)*T+v,S=(s+1)*(T-1)+v;g.push(b,E,S),g.push(E,d,S)}}function y(){for(let T=0;T<=t;T++)for(let v=0;v<=s;v++)c.x=T/t,c.y=v/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new ic[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function pr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Qf(s))s.isRenderTargetTexture?(mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Qf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Xn(n){let e={};for(let t=0;t<n.length;t++){let i=pr(n[t]);for(let s in i)e[s]=i[s]}return e}function Qf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function cm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Uu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}var _s={clone:pr,merge:Xn},hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends Ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hm,this.fragmentShader=um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=cm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ze().setHex(s.value);break;case"v2":this.uniforms[i].value=new be().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new en().fromArray(s.value);break;case"m3":this.uniforms[i].value=new bt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ot().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ta=class extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ln=class extends Ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var rc=class extends Ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ac=class extends Ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Or(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ll(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Rs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oc=class extends Rs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tu,endingEnd:tu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nu:r=e,o=2*t-i;break;case iu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case nu:a=e,l=2*i-t;break;case iu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),M=g*g,x=M*g,h=-u*x+2*u*M-u*g,y=(1+u)*x+(-1.5-2*u)*M+(-.5+u)*g+1,T=(-1-p)*x+(1.5+p)*M+.5*g,v=p*x-p*M;for(let b=0;b!==o;++b)r[b]=h*a[f+b]+y*a[c+b]+T*a[l+b]+v*a[m+b];return r}},lc=class extends Rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-t)/(s-t),m=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*m+a[l+u]*f;return r}},cc=class extends Rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},hc=class extends Rs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.inTangents,m=this.outTangents;if(!f||!m){let g=(i-t)/(s-t),M=1-g;for(let x=0;x!==o;++x)r[x]=a[c+x]*M+a[l+x]*g;return r}let u=o*2,p=e-1;for(let g=0;g!==o;++g){let M=a[c+g],x=a[l+g],h=p*u+g*2,y=m[h],T=m[h+1],v=e*u+g*2,b=f[v],E=f[v+1],d=dm(i,t,y,b,s);r[g]=Yd(d,M,T,E,x)}return r}};function Yd(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function fm(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function dm(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Yd(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=fm(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var hi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Or(t,this.TimeBufferType),this.values=Or(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Or(e.times,Array),values:Or(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ll(e.settings)&&(i.settings={inTangents:Or(e.settings.inTangents,Array),outTangents:Or(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Va:t=this.InterpolantFactoryMethodDiscrete;break;case ql:t=this.InterpolantFactoryMethodLinear;break;case Fl:t=this.InterpolantFactoryMethodSmooth;break;case eu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return mt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Va;case this.InterpolantFactoryMethodLinear:return ql;case this.InterpolantFactoryMethodSmooth:return Fl;case this.InterpolantFactoryMethodBezier:return eu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ll(this.settings)&&(jf(this.settings.inTangents,e),jf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ll(this.settings)&&(ed(this.settings.inTangents,e),ed(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(_t("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(_t("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){_t("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){_t("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&t0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){_t("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Fl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let m=o*i,u=m-i,p=m+i;for(let g=0;g!==i;++g){let M=t[m+g];if(M!==t[u+g]||M!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let m=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[m+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ll(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function jf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ed(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=ql;var Cs=class extends hi{constructor(e,t,i){super(e,t,i)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Va;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends hi{constructor(e,t,i,s){super(e,t,i,s)}};uc.prototype.ValueTypeName="color";var fc=class extends hi{constructor(e,t,i,s){super(e,t,i,s)}};fc.prototype.ValueTypeName="number";var dc=class extends Rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let f=c+o;c!==f;c+=4)Vn.slerpFlat(r,0,a,c-o,a,c,l);return r}},go=class extends hi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new dc(this.times,this.values,this.getValueSize(),e)}};go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends hi{constructor(e,t,i){super(e,t,i)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Va;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends hi{constructor(e,t,i,s){super(e,t,i,s)}};pc.prototype.ValueTypeName="vector";var mc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,m){return c.push(f,m),this},this.removeHandler=function(f){let m=c.indexOf(f);return m!==-1&&c.splice(m,2),this},this.getHandler=function(f){for(let m=0,u=c.length;m<u;m+=2){let p=c[m],g=c[m+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zd=new mc,gc=class{constructor(e){this.manager=e!==void 0?e:Zd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};gc.DEFAULT_MATERIAL_NAME="__DEFAULT";var na=class extends Fn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ps=class extends na{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},jh=new Ot,td=new V,nd=new V,xo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;td.setFromMatrixPosition(e.matrixWorld),t.position.copy(td),nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){jh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(jh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Gr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(jh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Dl=new V,Nl=new Vn,Li=new V,_o=class extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Dl,Nl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dl,Nl,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Dl,Nl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dl,Nl,Li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Es=new V,id=new be,sd=new be,En=class extends _o{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ha*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wr*2*Math.atan(Math.tan(Ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Es.x,Es.y).multiplyScalar(-e/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Es.x,Es.y).multiplyScalar(-e/Es.z)}getViewSize(e,t){return this.getViewBounds(e,id,sd),t.subVectors(sd,id)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ha*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var lu=class extends xo{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0}},ni=class extends na{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new lu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},lr=class extends _o{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cu=class extends xo{constructor(){super(new lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ds=class extends na{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.target=new Fn,this.shadow=new cu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Br=-90,Hr=1,ia=class extends Fn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(Br,Hr,e,t);s.layers=this.layers,this.add(s);let r=new En(Br,Hr,e,t);r.layers=this.layers,this.add(r);let a=new En(Br,Hr,e,t);a.layers=this.layers,this.add(a);let o=new En(Br,Hr,e,t);o.layers=this.layers,this.add(o);let l=new En(Br,Hr,e,t);l.layers=this.layers,this.add(l);let c=new En(Br,Hr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,m=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(m,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},xc=class extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},vo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=pm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function pm(){this._document.hidden===!1&&this.reset()}var Fu="\\[\\]\\.:\\/",mm=new RegExp("["+Fu+"]","g"),Ou="[^"+Fu+"]",gm="[^"+Fu.replace("\\.","")+"]",xm=/((?:WC+[\/:])*)/.source.replace("WC",Ou),_m=/(WCOD+)?/.source.replace("WCOD",gm),vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ou),ym=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ou),Mm=new RegExp("^"+xm+_m+vm+ym+"$"),Sm=["material","materials","bones","map"],Ul=["__proto__","constructor","prototype"],hu=class{constructor(e,t,i){let s=i||an.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},an=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mm,"")}static parseTrackName(e){let t=Mm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Sm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){mt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ul.includes(i)||Ul.includes(t.objectIndex)||Ul.includes(s)||Ul.includes(r)){_t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){_t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){_t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){_t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){_t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){_t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;_t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){_t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};an.Composite=hu;an.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};an.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};an.prototype.GetterByBindingType=[an.prototype._getValue_direct,an.prototype._getValue_array,an.prototype._getValue_arrayElement,an.prototype._getValue_toArray];an.prototype.SetterByBindingTypeAndVersioning=[[an.prototype._setValue_direct,an.prototype._setValue_direct_setNeedsUpdate,an.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[an.prototype._setValue_array,an.prototype._setValue_array_setNeedsUpdate,an.prototype._setValue_array_setMatrixWorldNeedsUpdate],[an.prototype._setValue_arrayElement,an.prototype._setValue_arrayElement_setNeedsUpdate,an.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[an.prototype._setValue_fromArray,an.prototype._setValue_fromArray_setNeedsUpdate,an.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jv=new Float32Array(1);var uu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Bu(n,e,t,i){let s=bm(i);switch(t){case Eu:return n*e;case Sc:return n*e/s.components*s.byteLength;case bc:return n*e/s.components*s.byteLength;case Ns:return n*e*2/s.components*s.byteLength;case Ec:return n*e*2/s.components*s.byteLength;case Tu:return n*e*3/s.components*s.byteLength;case Ri:return n*e*4/s.components*s.byteLength;case Tc:return n*e*4/s.components*s.byteLength;case Ro:case Co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Io:case Po:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ac:case Cc:return Math.max(n,16)*Math.max(e,8)/4;case wc:case Rc:return Math.max(n,8)*Math.max(e,8)/2;case Ic:case Pc:case Dc:case Nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lc:case Lo:case Uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case zc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case kc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case qc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Zc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Jc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case $c:case Kc:case Qc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case jc:case eh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Do:case th:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bm(n){switch(n){case ii:case yu:return{byteLength:1,components:1};case aa:case Mu:case Mn:return{byteLength:2,components:1};case yc:case Mc:return{byteLength:2,components:4};case Ai:case vc:case ei:return{byteLength:4,components:1};case Su:case bu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function gp(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Rm(n){let e=new WeakMap;function t(l,c){let f=l.array,m=l.usage,u=f.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,f,m),l.onUploadCallback();let g;if(f instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=n.HALF_FLOAT;else if(f instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=n.SHORT;else if(f instanceof Uint32Array)g=n.UNSIGNED_INT;else if(f instanceof Int32Array)g=n.INT;else if(f instanceof Int8Array)g=n.BYTE;else if(f instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,f){let m=c.array,u=c.updateRanges;if(n.bindBuffer(f,l),u.length===0)n.bufferSubData(f,0,m);else{u.sort(s);let p=0;for(let g=1;g<u.length;g++){let M=u[p],x=u[g];x.start<=M.start+M.count+1?M.count=Math.max(M.count,x.start+x.count-M.start):(++p,u[p]=x)}u.length=p+1;for(let g=0,M=u.length;g<M;g++){let x=u[g];n.bufferSubData(f,x.start*m.BYTES_PER_ELEMENT,m,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=e.get(l);(!m||m.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var Cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Im=`#ifdef USE_ALPHAHASH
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
#endif`,Pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Um=`#ifdef USE_AOMAP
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
#endif`,Fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Om=`#ifdef USE_BATCHING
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
#endif`,Bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gm=`#ifdef USE_IRIDESCENCE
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
#endif`,Vm=`#ifdef USE_BUMPMAP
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qm=`#define PI 3.141592653589793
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
} // validated`,jm=`vec3 transformedNormal = objectNormal;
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
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ag=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mg=`#ifdef USE_GRADIENTMAP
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
}`,gg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yg=`#ifdef USE_ANISOTROPY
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
#endif`,Mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tg=`PhysicalMaterial material;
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
#endif`,wg=`uniform sampler2D dfgLUT;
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
}`,Ag=`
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ig=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bg=`#if defined( USE_POINTS_UV )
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
#endif`,Hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kg=`#ifdef USE_NORMALMAP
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
#endif`,Qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ex=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ix=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ox=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dx=`float getShadowMask() {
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
}`,px=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xx=`#ifdef USE_SKINNING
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
#endif`,_x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sx=`#ifdef USE_TRANSMISSION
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
#endif`,bx=`#ifdef USE_TRANSMISSION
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cx=`uniform sampler2D t2D;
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Px=`uniform float backgroundBlurriness;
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nx=`#include <common>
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
}`,Ux=`#if DEPTH_PACKING == 3200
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
}`,Fx=`#define DISTANCE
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
}`,Ox=`#define DISTANCE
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`uniform float scale;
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
}`,kx=`uniform vec3 diffuse;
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
}`,Gx=`#include <common>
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Wx=`#define LAMBERT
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
}`,Xx=`#define LAMBERT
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
}`,qx=`#define MATCAP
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
}`,Yx=`#define MATCAP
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
}`,Zx=`#define NORMAL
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
}`,Jx=`#define NORMAL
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
}`,$x=`#define PHONG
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
}`,Kx=`#define PHONG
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
}`,Qx=`#define STANDARD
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
}`,jx=`#define STANDARD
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
}`,e_=`#define TOON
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
}`,t_=`#define TOON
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
}`,n_=`uniform float size;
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#include <common>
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
}`,r_=`uniform vec3 color;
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
}`,a_=`uniform float rotation;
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
}`,o_=`uniform vec3 diffuse;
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
}`,Pt={alphahash_fragment:Cm,alphahash_pars_fragment:Im,alphamap_fragment:Pm,alphamap_pars_fragment:Lm,alphatest_fragment:Dm,alphatest_pars_fragment:Nm,aomap_fragment:Um,aomap_pars_fragment:Fm,batching_pars_vertex:Om,batching_vertex:Bm,begin_vertex:Hm,beginnormal_vertex:zm,bsdfs:km,iridescence_fragment:Gm,bumpmap_pars_fragment:Vm,clipping_planes_fragment:Wm,clipping_planes_pars_fragment:Xm,clipping_planes_pars_vertex:qm,clipping_planes_vertex:Ym,color_fragment:Zm,color_pars_fragment:Jm,color_pars_vertex:$m,color_vertex:Km,common:Qm,defaultnormal_vertex:jm,displacementmap_pars_vertex:eg,displacementmap_vertex:tg,emissivemap_fragment:ng,emissivemap_pars_fragment:ig,colorspace_fragment:sg,colorspace_pars_fragment:rg,envmap_fragment:ag,envmap_common_pars_fragment:og,envmap_pars_fragment:lg,envmap_pars_vertex:cg,envmap_physical_pars_fragment:yg,envmap_vertex:hg,fog_vertex:ug,fog_pars_vertex:fg,fog_fragment:dg,fog_pars_fragment:pg,gradientmap_pars_fragment:mg,lightmap_pars_fragment:gg,lights_lambert_fragment:xg,lights_lambert_pars_fragment:_g,lights_pars_begin:vg,lights_toon_fragment:Mg,lights_toon_pars_fragment:Sg,lights_phong_fragment:bg,lights_phong_pars_fragment:Eg,lights_physical_fragment:Tg,lights_physical_pars_fragment:wg,lights_fragment_begin:Ag,lights_fragment_maps:Rg,lights_fragment_end:Cg,lightprobes_pars_fragment:Ig,logdepthbuf_fragment:Pg,logdepthbuf_pars_fragment:Lg,logdepthbuf_pars_vertex:Dg,logdepthbuf_vertex:Ng,map_fragment:Ug,map_pars_fragment:Fg,map_particle_fragment:Og,map_particle_pars_fragment:Bg,metalnessmap_fragment:Hg,metalnessmap_pars_fragment:zg,morphinstance_vertex:kg,morphcolor_vertex:Gg,morphnormal_vertex:Vg,morphtarget_pars_vertex:Wg,morphtarget_vertex:Xg,normal_fragment_begin:qg,normal_fragment_maps:Yg,normal_pars_fragment:Zg,normal_pars_vertex:Jg,normal_vertex:$g,normalmap_pars_fragment:Kg,clearcoat_normal_fragment_begin:Qg,clearcoat_normal_fragment_maps:jg,clearcoat_pars_fragment:ex,iridescence_pars_fragment:tx,opaque_fragment:nx,packing:ix,premultiplied_alpha_fragment:sx,project_vertex:rx,dithering_fragment:ax,dithering_pars_fragment:ox,roughnessmap_fragment:lx,roughnessmap_pars_fragment:cx,shadowmap_pars_fragment:hx,shadowmap_pars_vertex:ux,shadowmap_vertex:fx,shadowmask_pars_fragment:dx,skinbase_vertex:px,skinning_pars_vertex:mx,skinning_vertex:gx,skinnormal_vertex:xx,specularmap_fragment:_x,specularmap_pars_fragment:vx,tonemapping_fragment:yx,tonemapping_pars_fragment:Mx,transmission_fragment:Sx,transmission_pars_fragment:bx,uv_pars_fragment:Ex,uv_pars_vertex:Tx,uv_vertex:wx,worldpos_vertex:Ax,background_vert:Rx,background_frag:Cx,backgroundCube_vert:Ix,backgroundCube_frag:Px,cube_vert:Lx,cube_frag:Dx,depth_vert:Nx,depth_frag:Ux,distance_vert:Fx,distance_frag:Ox,equirect_vert:Bx,equirect_frag:Hx,linedashed_vert:zx,linedashed_frag:kx,meshbasic_vert:Gx,meshbasic_frag:Vx,meshlambert_vert:Wx,meshlambert_frag:Xx,meshmatcap_vert:qx,meshmatcap_frag:Yx,meshnormal_vert:Zx,meshnormal_frag:Jx,meshphong_vert:$x,meshphong_frag:Kx,meshphysical_vert:Qx,meshphysical_frag:jx,meshtoon_vert:e_,meshtoon_frag:t_,points_vert:n_,points_frag:i_,shadow_vert:s_,shadow_frag:r_,sprite_vert:a_,sprite_frag:o_},Oo=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new io(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rn(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:ps});r.uniforms.tEquirect.value=t;let a=new je(s,r),o=t.minFilter;return t.minFilter===fr&&(t.minFilter=Qn),new ia(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},oh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ia(1,10,null),this._boxMesh=new je(new Rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ms||e.mapping===Ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=$d(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$d(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function lh(n,e,t){return new Oo(n,{minFilter:fr,generateMipmaps:e,type:Mn,colorSpace:Wa,depthBuffer:t})}function ca(n,e,t){return new tn({name:n,uniforms:e,vertexShader:Pt.cube_vert,fragmentShader:t,side:Dn,blending:ps,depthTest:!1,depthWrite:!1})}function Jd(n){return ca(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $d(n){return ca(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var l_=256,Kd=256,c_=512,ku=class{constructor(e){this._cubeMapGenerator=new oh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(No(6/r),16),l_),o=Math.min(2*a,Kd),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=lh(a,!1,!1),i.texture.minFilter=Qn);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=h_());let u=this._blurMaterial.uniforms;return u.envMap.value=m.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(m.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ms||e.mapping===Ds?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(No(s),Kd),c_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function h_(){return ca("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ke={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},Xi={basic:{uniforms:Xn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:Xn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:Xn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:Xn([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:Xn([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new ze(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:Xn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:Xn([Ke.points,Ke.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:Xn([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:Xn([Ke.common,Ke.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:Xn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:Xn([Ke.sprite,Ke.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distance:{uniforms:Xn([Ke.common,Ke.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distance_vert,fragmentShader:Pt.distance_frag},shadow:{uniforms:Xn([Ke.lights,Ke.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};Xi.physical={uniforms:Xn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};var rh={r:0,b:0,g:0},u_=new Ot,xp=new bt;xp.set(-1,0,0,0,1,0,0,0,1);function f_(n,e,t,i,s,r){let a=new ze(0),o=s===!0?0:1,l,c,f=null,m=0,u=null,p=new WeakMap,g=null;function M(b){let E=b.isScene===!0?b.background:null;if(E&&E.isTexture){let d=E.mapping;(d===ms||d===Ds||d===wo||d===Ao)&&b.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=x(b):E=e.get(E)}return E}function x(b){let E=b.background,d=p.get(b);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},p.set(b,d));let S=b.backgroundBlurriness;if(d.texture!==E||d.version!==E.pmremVersion||d.blurriness!==S){let F=E.image;if(!(F&&(E.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;g===null&&(g=new ku(n)),d.renderTarget=g.fromTexture(E,S,d.renderTarget),d.texture!==E&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),E.addEventListener("dispose",d.onTextureDispose),d.texture=E),d.version=E.pmremVersion,d.blurriness=S}return d.renderTarget.texture}function h(b){let E=!1,d=M(b);d===null?T(a,o):d&&d.isColor&&(T(d,1),E=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(b,E){let d=M(E);d&&d.isCubeTexture?(c===void 0&&(c=new je(new Rn(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:pr(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,F,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(u_.makeRotationFromEuler(E.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xp),c.material.toneMapped=Ut.getTransfer(d.colorSpace)!==qt,(f!==d||m!==d.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=d,m=d.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new je(new Zt(2,2),new tn({name:"BackgroundMaterial",uniforms:pr(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ut.getTransfer(d.colorSpace)!==qt,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(f!==d||m!==d.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=d,m=d.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function T(b,E){b.getRGB(rh,Uu(n)),t.buffers.color.setClear(rh.r,rh.g,rh.b,E,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(b,E=1){a.set(b),o=E,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,T(a,o)},render:h,addToRenderList:y,dispose:v}}function d_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(N,D,I,B,G){let j=!1,Q=m(N,B,I,D);r!==Q&&(r=Q,c(r.object)),j=p(N,B,I,G),j&&g(N,B,I,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,v(N,D,I,B),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function f(N){return n.deleteVertexArray(N)}function m(N,D,I,B){let G=B.wireframe===!0,j=i[D.id];j===void 0&&(j={},i[D.id]=j);let Q=N.isInstancedMesh===!0?N.id:0,ae=j[Q];ae===void 0&&(ae={},j[Q]=ae);let se=ae[I.id];se===void 0&&(se={},ae[I.id]=se);let ue=se[G];return ue===void 0&&(ue=u(l()),se[G]=ue),ue}function u(N){let D=[],I=[],B=[];for(let G=0;G<t;G++)D[G]=0,I[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:B,object:N,attributes:{},index:null}}function p(N,D,I,B){let G=r.attributes,j=D.attributes,Q=0,ae=I.getAttributes();for(let se in ae)if(ae[se].location>=0){let Ee=G[se],Ae=j[se];if(Ae===void 0&&(se==="instanceMatrix"&&N.instanceMatrix&&(Ae=N.instanceMatrix),se==="instanceColor"&&N.instanceColor&&(Ae=N.instanceColor)),Ee===void 0||Ee.attribute!==Ae||Ae&&Ee.data!==Ae.data)return!0;Q++}return r.attributesNum!==Q||r.index!==B}function g(N,D,I,B){let G={},j=D.attributes,Q=0,ae=I.getAttributes();for(let se in ae)if(ae[se].location>=0){let Ee=j[se];Ee===void 0&&(se==="instanceMatrix"&&N.instanceMatrix&&(Ee=N.instanceMatrix),se==="instanceColor"&&N.instanceColor&&(Ee=N.instanceColor));let Ae={};Ae.attribute=Ee,Ee&&Ee.data&&(Ae.data=Ee.data),G[se]=Ae,Q++}r.attributes=G,r.attributesNum=Q,r.index=B}function M(){let N=r.newAttributes;for(let D=0,I=N.length;D<I;D++)N[D]=0}function x(N){h(N,0)}function h(N,D){let I=r.newAttributes,B=r.enabledAttributes,G=r.attributeDivisors;I[N]=1,B[N]===0&&(n.enableVertexAttribArray(N),B[N]=1),G[N]!==D&&(n.vertexAttribDivisor(N,D),G[N]=D)}function y(){let N=r.newAttributes,D=r.enabledAttributes;for(let I=0,B=D.length;I<B;I++)D[I]!==N[I]&&(n.disableVertexAttribArray(I),D[I]=0)}function T(N,D,I,B,G,j,Q){Q===!0?n.vertexAttribIPointer(N,D,I,G,j):n.vertexAttribPointer(N,D,I,B,G,j)}function v(N,D,I,B){M();let G=B.attributes,j=I.getAttributes(),Q=D.defaultAttributeValues;for(let ae in j){let se=j[ae];if(se.location>=0){let ue=G[ae];if(ue===void 0&&(ae==="instanceMatrix"&&N.instanceMatrix&&(ue=N.instanceMatrix),ae==="instanceColor"&&N.instanceColor&&(ue=N.instanceColor)),ue!==void 0){let Ee=ue.normalized,Ae=ue.itemSize,qe=e.get(ue);if(qe===void 0)continue;let fe=qe.buffer,we=qe.type,Ne=qe.bytesPerElement,Ze=we===n.INT||we===n.UNSIGNED_INT||ue.gpuType===vc;if(ue.isInterleavedBufferAttribute){let Be=ue.data,nt=Be.isInterleavedBuffer===!0?Be.stride:Be.itemSize,Ct=ue.offset;if(Be.isInstancedInterleavedBuffer||Be.isInstancedBufferAttribute){for(let H=0;H<se.locationSize;H++)h(se.location+H,Be.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Be.meshPerAttribute*Be.count)}else for(let H=0;H<se.locationSize;H++)x(se.location+H);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let H=0;H<se.locationSize;H++)T(se.location+H,Ae/se.locationSize,we,Ee,nt*Ne,(Ct+Ae/se.locationSize*H)*Ne,Ze)}else{if(ue.isInstancedBufferAttribute){for(let Be=0;Be<se.locationSize;Be++)h(se.location+Be,ue.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Be=0;Be<se.locationSize;Be++)x(se.location+Be);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let Be=0;Be<se.locationSize;Be++)T(se.location+Be,Ae/se.locationSize,we,Ee,Ae*Ne,Ae/se.locationSize*Be*Ne,Ze)}}else if(Q!==void 0){let Ee=Q[ae];if(Ee!==void 0)switch(Ee.length){case 2:n.vertexAttrib2fv(se.location,Ee);break;case 3:n.vertexAttrib3fv(se.location,Ee);break;case 4:n.vertexAttrib4fv(se.location,Ee);break;default:n.vertexAttrib1fv(se.location,Ee)}}}}y()}function b(){F();for(let N in i){let D=i[N];for(let I in D){let B=D[I];for(let G in B){let j=B[G];for(let Q in j)f(j[Q].object),delete j[Q];delete B[G]}}delete i[N]}}function E(N){if(i[N.id]===void 0)return;let D=i[N.id];for(let I in D){let B=D[I];for(let G in B){let j=B[G];for(let Q in j)f(j[Q].object),delete j[Q];delete B[G]}}delete i[N.id]}function d(N){for(let D in i){let I=i[D];for(let B in I){let G=I[B];if(G[N.id]===void 0)continue;let j=G[N.id];for(let Q in j)f(j[Q].object),delete j[Q];delete G[N.id]}}}function S(N){for(let D in i){let I=i[D],B=N.isInstancedMesh===!0?N.id:0,G=I[B];if(G!==void 0){for(let j in G){let Q=G[j];for(let ae in Q)f(Q[ae].object),delete Q[ae];delete G[j]}delete I[B],Object.keys(I).length===0&&delete i[D]}}}function F(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:d,initAttributes:M,enableAttribute:x,disableUnusedAttributes:y}}function p_(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),t.update(c,i,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let p=0;p<f;p++)u+=c[p];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function m_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==Ri&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let S=d===Mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==ii&&d!==ei&&!S&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(mt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&mt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:x,maxAttributes:h,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:v,maxSamples:b,samples:E}}function g_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new bi,o=new bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let p=m.length!==0||u||i!==0||s;return s=u,i=m.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){t=f(m,u,0)},this.setState=function(m,u,p){let g=m.clippingPlanes,M=m.clipIntersection,x=m.clipShadows,h=n.get(m);if(!s||g===null||g.length===0||r&&!x)r?f(null):c();else{let y=r?0:i,T=y*4,v=h.clippingState||null;l.value=v,v=f(g,u,T,p);for(let b=0;b!==T;++b)v[b]=t[b];h.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(m,u,p,g){let M=m!==null?m.length:0,x=null;if(M!==0){if(x=l.value,g!==!0||x===null){let h=p+M*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(x===null||x.length<h)&&(x=new Float32Array(h));for(let T=0,v=p;T!==M;++T,v+=4)a.copy(m[T]).applyMatrix4(y,o),a.normal.toArray(x,v),x[v+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,x}}var Qd=256,x_=3,__=20,_p=256,vp=16,v_=3,y_=new V,M_=new ze,la=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new oh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=y_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(M_));let x=new ia(i,s,f);return x.position.copy(o),x.update(l,e),l.autoClear=m,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,e.background=M,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qd,No(e))}_fromTexture(e,t){e.mapping===ms||e.mapping===Ds?this._setSize(e.image.length===0?Qd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=lh(e,!1,!1),i=Math.log2(e)-x_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=lh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=S_(),this._integrationMaterial=b_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/vp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-v_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(_p*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=E_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function S_(){return ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_p}u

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
	`)}function b_(){return ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vp}},`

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
	`)}function E_(){return ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${__}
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
	`)}function T_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===wo||p===Ao)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let M=new Oo(g.height);return M.fromEquirectangularTexture(n,u),e.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===wo||p===Ao,M=p===ms||p===Ds;if(g||M){let x=t.get(u),h=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return i===null&&(i=new la(n)),x=g?i.fromEquirectangular(u,x):i.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),x.texture;if(x!==void 0)return x.texture;{let y=u.image;return g&&y&&y.height>0||M&&y&&l(y)?(i===null&&(i=new la(n)),x=g?i.fromEquirectangular(u):i.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),u.addEventListener("dispose",f),x.texture):null}}}return u}function o(u,p){return p===wo?u.mapping=ms:p===Ao&&(u.mapping=Ds),u}function l(u){let p=0,g=6;for(let M=0;M<g;M++)u[M]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function m(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function w_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ni("WebGLRenderer: "+i+" extension not supported."),s}}}function A_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let x in g.attributes)e.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let M=r.get(g);M&&(e.remove(M),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function f(g){let M=g.attributes;for(let x in M)e.update(M[x],n.ARRAY_BUFFER)}function m(g){let M=g.index,x=g.attributes.position,h=0;if(x===void 0)return;let y=M!==null?M.count:x.count-1,T=x.count>=65535?nr:tr,v=new T(Math.ceil(y/3)*6,1),b=v.array;if(M!==null){let d=M.array;h=M.version;for(let S=0,F=0;S<y;S+=3){let C=d[S+0],N=d[S+1],D=d[S+2];b[F++]=C,b[F++]=N,b[F++]=N,b[F++]=D,b[F++]=D,b[F++]=C}}else{h=x.version;for(let d=0,S=0;d<y;d+=3){let F=d+0,C=d+1,N=d+2;b[S++]=F,b[S++]=C,b[S++]=C,b[S++]=N,b[S++]=N,b[S++]=F}}v.version=h;let E=r.get(g);E&&e.remove(E),r.set(g,v)}function u(g){let M=r.get(g);if(M){let x=g.index;x!==null&&M.version<x.version&&m(g)}else m(g);return r.get(g)}function p(){for(let g in s){let M=s[g].deref();M!==void 0&&l(M)}}return{get:c,update:f,getWireframeAttribute:u,dispose:p}}function R_(n,e,t){let i;function s(m){i=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,u){n.drawElements(i,u,r,m*a),t.update(u,i,1)}function c(m,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,m*a,p),t.update(u,i,p))}function f(m,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,m,0,p);let M=0;for(let x=0;x<p;x++)M+=u[x];t.update(M,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function C_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:_t("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function I_(n,e,t){let i=new WeakMap,s=new en;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==m){let F=function(){d.dispose(),i.delete(o),o.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),M===!0&&(T=3);let v=o.attributes.position.count*T,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*b*4*m),d=new Za(E,v,b,m);d.type=ei,d.needsUpdate=!0;let S=T*4;for(let C=0;C<m;C++){let N=x[C],D=h[C],I=y[C],B=v*b*4*C;for(let G=0;G<N.count;G++){let j=G*S;p===!0&&(s.fromBufferAttribute(N,G),E[B+j+0]=s.x,E[B+j+1]=s.y,E[B+j+2]=s.z,E[B+j+3]=0),g===!0&&(s.fromBufferAttribute(D,G),E[B+j+4]=s.x,E[B+j+5]=s.y,E[B+j+6]=s.z,E[B+j+7]=0),M===!0&&(s.fromBufferAttribute(I,G),E[B+j+8]=s.x,E[B+j+9]=s.y,E[B+j+10]=s.z,E[B+j+11]=I.itemSize===4?s.w:1)}}u={count:m,texture:d,size:new be(v,b)},i.set(o,u),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function P_(n,e,t,i,s){let r=new WeakMap;function a(c){let f=s.render.frame,m=c.geometry,u=e.get(c,m);if(r.get(u)!==f&&(e.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return u}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var L_={[yo]:"LINEAR_TONE_MAPPING",[Mo]:"REINHARD_TONE_MAPPING",[So]:"CINEON_TONE_MAPPING",[bo]:"ACES_FILMIC_TONE_MAPPING",[To]:"AGX_TONE_MAPPING",[ur]:"NEUTRAL_TONE_MAPPING",[Eo]:"CUSTOM_TONE_MAPPING"};function D_(n,e,t,i,s,r){let a=new xn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Ft;f.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new lt([0,2,0,0,2,0],2));let m=new ta({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new je(f,m),p=new lr(-1,1,1,-1,0,1),g=null,M=null,x=!1,h,y=null,T=[],v=!1,b=performance.now();this.setSize=function(E,d){a.setSize(E,d),o!==null&&o.setSize(E,d),l!==null&&l.setSize(E,d);for(let S=0;S<T.length;S++){let F=T[S];F.setSize&&F.setSize(E,d)}},this.setEffects=function(E){T=E,v=T.length>0&&T[0].isRenderPass===!0;let d=a.width,S=a.height;T.length>0&&o===null&&(o=new xn(d,S,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new xn(d,S,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&T.some(C=>C.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&c===null&&(c=new us(d,S),r===!0&&(c.format=Vi,c.type=dr)),a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let C=0;C<T.length;C++){let N=T[C];N.setSize&&N.setSize(d,S),F&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(E,d){if(x||E.toneMapping===Gi&&T.length===0)return!1;if(y=d,d!==null){let S=d.width,F=d.height;(a.width!==S||a.height!==F)&&this.setSize(S,F)}return v===!1&&E.setRenderTarget(a),h=E.toneMapping,E.toneMapping=Gi,!0},this.hasRenderPass=function(){return v},this.end=function(E){E.toneMapping=h,x=!0;let d=performance.now(),S=(d-b)/1e3;b=d;let F=a,C=o;for(let N=0;N<T.length;N++){let D=T[N];D.enabled!==!1&&(D.render(E,C,F,S),D.needsSwap!==!1&&(F=C,C=C===o?l:o))}if(g!==E.outputColorSpace||M!==E.toneMapping){g=E.outputColorSpace,M=E.toneMapping,m.defines={},Ut.getTransfer(g)===qt&&(m.defines.SRGB_TRANSFER="");let N=L_[M];N&&(m.defines[N]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=F.texture,E.setRenderTarget(y),E.render(u,p),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),m.dispose()}}var yp=new vn,Mp=new us(1,1),Sp=new so(1),bp=new Za,Ep=new Jl,Tp=new io,jd=[],ep=[],tp=new Float32Array(16),np=new Float32Array(9),ip=new Float32Array(4);function ha(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=jd[s];if(r===void 0&&(r=new Float32Array(s),jd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function In(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Pn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function hh(n,e){let t=ep[e];t===void 0&&(t=new Int32Array(e),ep[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function N_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function U_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2fv(this.addr,e),Pn(t,e)}}function F_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(In(t,e))return;n.uniform3fv(this.addr,e),Pn(t,e)}}function O_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4fv(this.addr,e),Pn(t,e)}}function B_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Pn(t,e)}else{if(In(t,i))return;ip.set(i),n.uniformMatrix2fv(this.addr,!1,ip),Pn(t,i)}}function H_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Pn(t,e)}else{if(In(t,i))return;np.set(i),n.uniformMatrix3fv(this.addr,!1,np),Pn(t,i)}}function z_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Pn(t,e)}else{if(In(t,i))return;tp.set(i),n.uniformMatrix4fv(this.addr,!1,tp),Pn(t,i)}}function k_(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function G_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2iv(this.addr,e),Pn(t,e)}}function V_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;n.uniform3iv(this.addr,e),Pn(t,e)}}function W_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4iv(this.addr,e),Pn(t,e)}}function X_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function q_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2uiv(this.addr,e),Pn(t,e)}}function Y_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;n.uniform3uiv(this.addr,e),Pn(t,e)}}function Z_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4uiv(this.addr,e),Pn(t,e)}}function uh(n){return n.version===0&&(n.compareFunction=Ru,n.needsUpdate=!0),n}function J_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=uh(Mp):r=yp,t.setTexture2D(e||r,s)}function $_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ep,s)}function K_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=uh(Sp):r=Tp,t.setTextureCube(e||r,s)}function Q_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||bp,s)}function j_(n){switch(n){case 5126:return N_;case 35664:return U_;case 35665:return F_;case 35666:return O_;case 35674:return B_;case 35675:return H_;case 35676:return z_;case 5124:case 35670:return k_;case 35667:case 35671:return G_;case 35668:case 35672:return V_;case 35669:case 35673:return W_;case 5125:return X_;case 36294:return q_;case 36295:return Y_;case 36296:return Z_;case 35678:case 36198:case 36298:case 36306:case 35682:return J_;case 35679:case 36299:case 36307:return $_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return Q_}}function e1(n,e){n.uniform1fv(this.addr,e)}function t1(n,e){let t=ha(e,this.size,2);n.uniform2fv(this.addr,t)}function n1(n,e){let t=ha(e,this.size,3);n.uniform3fv(this.addr,t)}function i1(n,e){let t=ha(e,this.size,4);n.uniform4fv(this.addr,t)}function s1(n,e){let t=ha(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function r1(n,e){let t=ha(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function a1(n,e){let t=ha(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function o1(n,e){n.uniform1iv(this.addr,e)}function l1(n,e){n.uniform2iv(this.addr,e)}function c1(n,e){n.uniform3iv(this.addr,e)}function h1(n,e){n.uniform4iv(this.addr,e)}function u1(n,e){n.uniform1uiv(this.addr,e)}function f1(n,e){n.uniform2uiv(this.addr,e)}function d1(n,e){n.uniform3uiv(this.addr,e)}function p1(n,e){n.uniform4uiv(this.addr,e)}function m1(n,e,t){let i=this.cache,s=e.length,r=hh(t,s);In(i,r)||(n.uniform1iv(this.addr,r),Pn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=uh(Mp):a=yp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function g1(n,e,t){let i=this.cache,s=e.length,r=hh(t,s);In(i,r)||(n.uniform1iv(this.addr,r),Pn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ep,r[a])}function x1(n,e,t){let i=this.cache,s=e.length,r=hh(t,s);In(i,r)||(n.uniform1iv(this.addr,r),Pn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=uh(Sp):a=Tp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function _1(n,e,t){let i=this.cache,s=e.length,r=hh(t,s);In(i,r)||(n.uniform1iv(this.addr,r),Pn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||bp,r[a])}function v1(n){switch(n){case 5126:return e1;case 35664:return t1;case 35665:return n1;case 35666:return i1;case 35674:return s1;case 35675:return r1;case 35676:return a1;case 5124:case 35670:return o1;case 35667:case 35671:return l1;case 35668:case 35672:return c1;case 35669:case 35673:return h1;case 5125:return u1;case 36294:return f1;case 36295:return d1;case 36296:return p1;case 35678:case 36198:case 36298:case 36306:case 35682:return m1;case 35679:case 36299:case 36307:return g1;case 35680:case 36300:case 36308:case 36293:return x1;case 36289:case 36303:case 36311:case 36292:return _1}}var Gu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=j_(t.type)}},Vu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=v1(t.type)}},Wu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Hu=/(\w+)(\])?(\[|\.)?/g;function sp(n,e){n.seq.push(e),n.map[e.id]=e}function y1(n,e,t){let i=n.name,s=i.length;for(Hu.lastIndex=0;;){let r=Hu.exec(i),a=Hu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){sp(t,c===void 0?new Gu(o,n,e):new Vu(o,n,e));break}else{let m=t.map[o];m===void 0&&(m=new Wu(o),sp(t,m)),t=m}}}var oa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);y1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function rp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var M1=37297,S1=0;function b1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var ap=new bt;function E1(n){Ut._getMatrix(ap,Ut.workingColorSpace,n);let e=`mat3( ${ap.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(n)){case Xa:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return mt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function op(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+b1(n.getShaderSource(e),o)}else return r}function T1(n,e){let t=E1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var w1={[yo]:"Linear",[Mo]:"Reinhard",[So]:"Cineon",[bo]:"ACESFilmic",[To]:"AgX",[ur]:"Neutral",[Eo]:"Custom"};function A1(n,e){let t=w1[e];return t===void 0?(mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ah=new V;function R1(){Ut.getLuminanceCoefficients(ah);let n=ah.x.toFixed(4),e=ah.y.toFixed(4),t=ah.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function I1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function P1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Fo(n){return n!==""}function lp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var L1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xu(n){return n.replace(L1,D1)}function D1(n,e){let t=Pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xu(t)}var N1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hp(n){return n.replace(N1,U1)}function U1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function up(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var F1={[cr]:"SHADOWMAP_TYPE_PCF",[sa]:"SHADOWMAP_TYPE_VSM"};function O1(n){return F1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var B1={[Ds]:"ENVMAP_MODE_REFRACTION"};function H1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":B1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var z1={[xu]:"ENVMAP_BLENDING_MULTIPLY",[wd]:"ENVMAP_BLENDING_MIX",[Ad]:"ENVMAP_BLENDING_ADD"};function k1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":z1[n.combine]||"ENVMAP_BLENDING_NONE"}function G1(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=O1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=H1(t),m=k1(t),u=C1(t),p=I1(r),g=s.createProgram(),M,x,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Fo).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Fo).join(`
`),x.length>0&&(x+=`
`)):(M=[up(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),x=[up(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?Pt.tonemapping_pars_fragment:"",t.toneMapping!==Gi?A1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,T1("linearToOutputTexel",t.outputColorSpace),R1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fo).join(`
`)),a=Xu(a),a=lp(a,t),a=cp(a,t),o=Xu(o),o=lp(o,t),o=cp(o,t),a=hp(a),o=hp(o),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",t.glslVersion===Iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=h+M+a,T=h+x+o,v=rp(s,s.VERTEX_SHADER,y),b=rp(s,s.FRAGMENT_SHADER,T);s.attachShader(g,v),s.attachShader(g,b),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(C){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(v)||"",I=s.getShaderInfoLog(b)||"",B=N.trim(),G=D.trim(),j=I.trim(),Q=!0,ae=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,v,b);else{let se=op(s,v,"vertex"),ue=op(s,b,"fragment");_t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+se+`
`+ue)}else B!==""?mt("WebGLProgram: Program Info Log:",B):(G===""||j==="")&&(ae=!1);ae&&(C.diagnostics={runnable:Q,programLog:B,vertexShader:{log:G,prefix:M},fragmentShader:{log:j,prefix:x}})}s.deleteShader(v),s.deleteShader(b),d=new oa(s,g),S=P1(s,g)}let d;this.getUniforms=function(){return d===void 0&&E(this),d};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(g,M1)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=b,this}var V1=0,qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Yu(e),t.set(e,i)),i}},Yu=class{constructor(e){this.id=V1++,this.code=e,this.usedTimes=0}};function W1(n){return n===Ns||n===Lo||n===Do}function X1(n,e,t,i,s,r){let a=new Ja,o=new qu,l=new Set,c=[],f=new Map,m=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return l.add(d),d===0?"uv":`uv${d}`}function g(d,S,F,C,N,D){let I=C.fog,B=N.geometry,G=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?C.environment:null,j=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,Q=e.get(d.envMap||G,j),ae=u[d.type],se=i.precision;d.precision!==null&&(se=i.getMaxPrecision(d.precision),se!==d.precision&&mt("WebGLProgram.getParameters:",d.precision,"not supported, using",se,"instead."));let ue=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Ee=ue!==void 0?ue.length:0,Ae=0;B.morphAttributes.position!==void 0&&(Ae=1),B.morphAttributes.normal!==void 0&&(Ae=2),B.morphAttributes.color!==void 0&&(Ae=3);let qe,fe,we,Ne;if(ae){let Xe=Xi[ae];qe=Xe.vertexShader,fe=Xe.fragmentShader}else{qe=d.vertexShader,fe=d.fragmentShader;let Xe=o.getVertexShaderStage(d),wt=o.getFragmentShaderStage(d);o.update(d,Xe,wt),we=Xe.id,Ne=wt.id}let Ze=n.getRenderTarget(),Be=n.state.buffers.depth.getReversed(),nt=N.isInstancedMesh===!0,Ct=N.isBatchedMesh===!0,H=!!d.map,W=!!d.matcap,me=!!Q,ee=me&&Q.isPMREMTexture===!0,J=!!d.aoMap,k=!!d.lightMap,ne=!!d.bumpMap&&d.wireframe===!1,X=!!d.normalMap,te=!!d.displacementMap,oe=!!d.emissiveMap,_e=!!d.metalnessMap,De=!!d.roughnessMap,it=d.anisotropy>0,$=d.clearcoat>0,$t=d.diffuseRoughness>0,Rt=d.dispersion>0,Kt=d.retroreflectivity>0,Fe=d.iridescence>0,sn=d.sheen>0,Ye=d.transmission>0,$e=it&&!!d.anisotropyMap,L=$&&!!d.clearcoatMap,A=$&&!!d.clearcoatNormalMap,le=$&&!!d.clearcoatRoughnessMap,Ie=$t&&!!d.diffuseRoughnessMap,he=Fe&&!!d.iridescenceMap,He=Fe&&!!d.iridescenceThicknessMap,Ge=sn&&!!d.sheenColorMap,ve=sn&&!!d.sheenRoughnessMap,Se=!!d.specularMap,ke=!!d.specularColorMap,st=!!d.specularIntensityMap,Y=Ye&&!!d.transmissionMap,ye=Ye&&!!d.thicknessMap,Te=!!d.gradientMap,Ue=!!d.alphaMap,Ve=d.alphaTest>0,We=!!d.alphaHash,gt=!!d.extensions,Re=Gi;d.toneMapped&&(Ze===null||Ze.isXRRenderTarget===!0)&&(Re=n.toneMapping);let Tt=ee?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,at={shaderID:ae,shaderType:d.type,shaderName:d.name,vertexShader:qe,fragmentShader:fe,defines:d.defines,customVertexShaderID:we,customFragmentShaderID:Ne,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:se,batching:Ct,batchingColor:Ct&&N._colorsTexture!==null,instancing:nt,instancingColor:nt&&N.instanceColor!==null,instancingMorph:nt&&N.morphTexture!==null,outputColorSpace:Ze===null?n.outputColorSpace:Ze.isXRRenderTarget===!0?Ze.texture.colorSpace:Ut.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:H,matcap:W,envMap:me,envMapMode:me&&Q.mapping,envMapPMREM:ee,envMapMaxLod:ee?Tt.length-1:null,envMapSize:ee?Tt[0].width:null,aoMap:J,lightMap:k,bumpMap:ne,normalMap:X,displacementMap:te,emissiveMap:oe,normalMapObjectSpace:X&&d.normalMapType===Id,normalMapTangentSpace:X&&d.normalMapType===nh,packedNormalMap:X&&d.normalMapType===nh&&W1(d.normalMap.format),metalnessMap:_e,roughnessMap:De,anisotropy:it,anisotropyMap:$e,clearcoat:$,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:le,diffuseRoughness:$t,diffuseRoughnessMap:Ie,dispersion:Rt,retroreflection:Kt,iridescence:Fe,iridescenceMap:he,iridescenceThicknessMap:He,sheen:sn,sheenColorMap:Ge,sheenRoughnessMap:ve,specularMap:Se,specularColorMap:ke,specularIntensityMap:st,transmission:Ye,transmissionMap:Y,thicknessMap:ye,gradientMap:Te,opaque:d.transparent===!1&&d.blending===ra&&d.alphaToCoverage===!1,alphaMap:Ue,alphaTest:Ve,alphaHash:We,combine:d.combine,mapUv:H&&p(d.map.channel),aoMapUv:J&&p(d.aoMap.channel),lightMapUv:k&&p(d.lightMap.channel),bumpMapUv:ne&&p(d.bumpMap.channel),normalMapUv:X&&p(d.normalMap.channel),displacementMapUv:te&&p(d.displacementMap.channel),emissiveMapUv:oe&&p(d.emissiveMap.channel),metalnessMapUv:_e&&p(d.metalnessMap.channel),roughnessMapUv:De&&p(d.roughnessMap.channel),anisotropyMapUv:$e&&p(d.anisotropyMap.channel),clearcoatMapUv:L&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ie&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:he&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:He&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:ve&&p(d.sheenRoughnessMap.channel),specularMapUv:Se&&p(d.specularMap.channel),specularColorMapUv:ke&&p(d.specularColorMap.channel),specularIntensityMapUv:st&&p(d.specularIntensityMap.channel),transmissionMapUv:Y&&p(d.transmissionMap.channel),thicknessMapUv:ye&&p(d.thicknessMap.channel),alphaMapUv:Ue&&p(d.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(X||it),vertexNormals:!!B.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(H||Ue),fog:!!I,useFog:d.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||B.attributes.normal===void 0&&X===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Be,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Ae,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Xe=>Xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:Re,decodeVideoTexture:H&&d.map.isVideoTexture===!0&&Ut.getTransfer(d.map.colorSpace)===qt,decodeVideoTextureEmissive:oe&&d.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(d.emissiveMap.colorSpace)===qt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Vt,flipSided:d.side===Dn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:gt&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&d.extensions.multiDraw===!0||Ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function M(d){let S=[];if(d.shaderID?S.push(d.shaderID):(S.push(d.customVertexShaderID),S.push(d.customFragmentShaderID)),d.defines!==void 0)for(let F in d.defines)S.push(F),S.push(d.defines[F]);return d.isRawShaderMaterial===!1&&(x(S,d),h(S,d)),S.push(d.customProgramCacheKey),S.join()}function x(d,S){d.push(S.precision),d.push(S.outputColorSpace),d.push(S.envMapMode),d.push(S.envMapPMREM),d.push(S.envMapMaxLod),d.push(S.envMapSize),d.push(S.mapUv),d.push(S.alphaMapUv),d.push(S.lightMapUv),d.push(S.aoMapUv),d.push(S.bumpMapUv),d.push(S.normalMapUv),d.push(S.displacementMapUv),d.push(S.emissiveMapUv),d.push(S.metalnessMapUv),d.push(S.roughnessMapUv),d.push(S.anisotropyMapUv),d.push(S.clearcoatMapUv),d.push(S.clearcoatNormalMapUv),d.push(S.clearcoatRoughnessMapUv),d.push(S.diffuseRoughnessMapUv),d.push(S.iridescenceMapUv),d.push(S.iridescenceThicknessMapUv),d.push(S.sheenColorMapUv),d.push(S.sheenRoughnessMapUv),d.push(S.specularMapUv),d.push(S.specularColorMapUv),d.push(S.specularIntensityMapUv),d.push(S.transmissionMapUv),d.push(S.thicknessMapUv),d.push(S.combine),d.push(S.fogExp2),d.push(S.sizeAttenuation),d.push(S.morphTargetsCount),d.push(S.numSunLights),d.push(S.numDirLights),d.push(S.numPointLights),d.push(S.numSpotLights),d.push(S.numSpotLightMaps),d.push(S.numHemiLights),d.push(S.numRectAreaLights),d.push(S.numSunLightShadows),d.push(S.numDirLightShadows),d.push(S.numPointLightShadows),d.push(S.numSpotLightShadows),d.push(S.numSpotLightShadowsWithMaps),d.push(S.numLightProbeGrids),d.push(S.shadowMapType),d.push(S.toneMapping),d.push(S.numClippingPlanes),d.push(S.numClipIntersection),d.push(S.depthPacking)}function h(d,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function y(d){let S=u[d.type],F;if(S){let C=Xi[S];F=_s.clone(C.uniforms)}else F=d.uniforms;return F}function T(d,S){let F=f.get(S);return F!==void 0?++F.usedTimes:(F=new G1(n,S,d,s),c.push(F),f.set(S,F)),F}function v(d){if(--d.usedTimes===0){let S=c.indexOf(d);c[S]=c[c.length-1],c.pop(),f.delete(d.cacheKey),d.destroy()}}function b(d){o.remove(d)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:y,acquireProgram:T,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:E}}function q1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Y1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function fp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function dp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,M,x,h){let y=n[e];return y===void 0?(y={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:x,group:h},n[e]=y):(y.id=u.id,y.object=u,y.geometry=p,y.material=g,y.materialVariant=a(u),y.groupOrder=M,y.renderOrder=u.renderOrder,y.z=x,y.group=h),e++,y}function l(u,p,g,M,x,h,y){y.reversedDepth===!0&&(x=-x);let T=o(u,p,g,M,x,h);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(u,p,g,M,x,h){let y=o(u,p,g,M,x,h);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function f(u,p){t.length>1&&t.sort(u||Y1),i.length>1&&i.sort(p||fp),s.length>1&&s.sort(p||fp)}function m(){for(let u=e,p=n.length;u<p;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:m,sort:f}}function Z1(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new dp,n.set(i,[a])):s>=r.length?(a=new dp,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function J1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new ze};break;case"SpotLight":t={position:new V,direction:new V,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function $1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var K1=0;function Q1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function j1(n){let e=new J1,t=$1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new Ot,a=new Ot;function o(c){let f=0,m=0,u=0,p=0,g=0,M=0,x=0,h=0,y=0,T=0,v=0,b=0,E=0,d=0,S=0,F=0;c.sort(Q1);for(let N=0,D=c.length;N<D;N++){let I=c[N],B=I.color,G=I.intensity,j=I.distance,Q=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ns?Q=I.shadow.map.texture:Q=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)f+=B.r*G,m+=B.g*G,u+=B.b*G;else if(I.isSunLight){let ae=e.get(I);if(ae.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let se=I.shadow,ue=t.get(I);ue.shadowIntensity=se.intensity,ue.shadowBias=se.bias,ue.shadowNormalBias=se.normalBias,ue.shadowRadius=se.radius,ue.shadowMapSize.copy(se.mapSize).multiply(se.getFrameExtents()),i.sunShadow[g]=ue,i.sunShadowMap[g]=Q;let Ee=se.getViewportCount();for(let Ae=0;Ae<Ee;Ae++)i.sunShadowMatrix[M+Ae]=se.getMatrix(Ae),i.sunShadowCascade[M+Ae]=se._cascadeData[Ae];M+=Ee,g++}i.sun[p]=ae,p++}else if(I.isDirectionalLight){let ae=e.get(I);if(ae.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let se=I.shadow,ue=t.get(I);ue.shadowIntensity=se.intensity,ue.shadowBias=se.bias,ue.shadowNormalBias=se.normalBias,ue.shadowRadius=se.radius,ue.shadowMapSize=se.mapSize,i.directionalShadow[x]=ue,i.directionalShadowMap[x]=Q,i.directionalShadowMatrix[x]=I.shadow.matrix,b++}i.directional[x]=ae,x++}else if(I.isSpotLight){let ae=e.get(I);ae.position.setFromMatrixPosition(I.matrixWorld),ae.color.copy(B).multiplyScalar(G),ae.distance=j,ae.coneCos=Math.cos(I.angle),ae.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),ae.decay=I.decay,i.spot[y]=ae;let se=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,se.updateMatrices(I),I.castShadow&&F++),i.spotLightMatrix[y]=se.matrix,I.castShadow){let ue=t.get(I);ue.shadowIntensity=se.intensity,ue.shadowBias=se.bias,ue.shadowNormalBias=se.normalBias,ue.shadowRadius=se.radius,ue.shadowMapSize=se.mapSize,i.spotShadow[y]=ue,i.spotShadowMap[y]=Q,d++}y++}else if(I.isRectAreaLight){let ae=e.get(I);ae.color.copy(B).multiplyScalar(G),ae.halfWidth.set(I.width*.5,0,0),ae.halfHeight.set(0,I.height*.5,0),i.rectArea[T]=ae,T++}else if(I.isPointLight){let ae=e.get(I);if(ae.color.copy(I.color).multiplyScalar(I.intensity),ae.distance=I.distance,ae.decay=I.decay,I.castShadow){let se=I.shadow,ue=t.get(I);ue.shadowIntensity=se.intensity,ue.shadowBias=se.bias,ue.shadowNormalBias=se.normalBias,ue.shadowRadius=se.radius,ue.shadowMapSize=se.mapSize,ue.shadowCameraNear=se.camera.near,ue.shadowCameraFar=se.camera.far,i.pointShadow[h]=ue,i.pointShadowMap[h]=Q,i.pointShadowMatrix[h]=I.shadow.matrix,E++}i.point[h]=ae,h++}else if(I.isHemisphereLight){let ae=e.get(I);ae.skyColor.copy(I.color).multiplyScalar(G),ae.groundColor.copy(I.groundColor).multiplyScalar(G),i.hemi[v]=ae,v++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ke.LTC_FLOAT_1,i.rectAreaLTC2=Ke.LTC_FLOAT_2):(i.rectAreaLTC1=Ke.LTC_HALF_1,i.rectAreaLTC2=Ke.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=m,i.ambient[2]=u;let C=i.hash;(C.sunLength!==p||C.directionalLength!==x||C.pointLength!==h||C.spotLength!==y||C.rectAreaLength!==T||C.hemiLength!==v||C.numSunShadows!==g||C.numDirectionalShadows!==b||C.numPointShadows!==E||C.numSpotShadows!==d||C.numSpotMaps!==S)&&(i.sun.length=p,i.directional.length=x,i.spot.length=y,i.rectArea.length=T,i.point.length=h,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+S-F,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=F,C.sunLength=p,C.directionalLength=x,C.pointLength=h,C.spotLength=y,C.rectAreaLength=T,C.hemiLength=v,C.numSunShadows=g,C.numDirectionalShadows=b,C.numPointShadows=E,C.numSpotShadows=d,C.numSpotMaps=S,i.version=K1++)}function l(c,f){let m=0,u=0,p=0,g=0,M=0,x=0,h=f.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let v=c[y];if(v.isSunLight){let b=i.sun[m];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(h),m++}else if(v.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(h),u++}else if(v.isSpotLight){let b=i.spot[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(h),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(h),g++}else if(v.isRectAreaLight){let b=i.rectArea[M];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(h),a.identity(),r.copy(v.matrixWorld),r.premultiply(h),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),M++}else if(v.isPointLight){let b=i.point[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(h),p++}else if(v.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(h),x++}}}return{setup:o,setupView:l,state:i}}function pp(n){let e=new j1(n),t=[],i=[],s=[];function r(m){f.camera=m,t.length=0,i.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function o(m){i.push(m)}function l(){e.setup(t),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function c(m){e.setupView(t,m)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ev(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new pp(n),e.set(s,[o])):r>=a.length?(o=new pp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nv=`uniform sampler2D shadow_pass;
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
}`,iv=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],sv=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],mp=new Ot,Uo=new V,zu=new V;function rv(n,e,t){let i=new Ts,s=new be,r=new be,a=new en,o=new rc,l=new ac,c={},f=t.maxTextureSize,m={[Ls]:Dn,[Dn]:Ls,[Vt]:Vt},u=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:tv,fragmentShader:nv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ft;g.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new je(g,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let h=this.type;this.render=function(E,d,S){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;this.type===od&&(mt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);let F=n.getRenderTarget(),C=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),D=n.state;D.setBlending(ps),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=h!==this.type;I&&d.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(G=>G.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,G=E.length;B<G;B++){let j=E[B],Q=j.shadow;if(Q===void 0){mt("WebGLShadowMap:",j,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let ae=Q.getFrameExtents();s.multiply(ae),r.copy(Q.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ae.x),s.x=r.x*ae.x,Q.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ae.y),s.y=r.y*ae.y,Q.mapSize.y=r.y));let se=n.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=se,Q.map===null||I===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===sa){if(j.isPointLight){mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new xn(s.x,s.y,{format:Ns,type:Mn,minFilter:Qn,magFilter:Qn,generateMipmaps:!1}),Q.map.texture.name=j.name+".shadowMap",Q.map.depthTexture=new us(s.x,s.y,ei),Q.map.depthTexture.name=j.name+".shadowMapDepth",Q.map.depthTexture.format=Fi,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=gn,Q.map.depthTexture.magFilter=gn}else j.isPointLight?(Q.map=new Oo(s.x),Q.map.depthTexture=new so(s.x,Ai)):(Q.map=new xn(s.x,s.y),Q.map.depthTexture=new us(s.x,s.y,Ai)),Q.map.depthTexture.name=j.name+".shadowMap",Q.map.depthTexture.format=Fi,this.type===cr?(Q.map.depthTexture.compareFunction=se?Au:wu,Q.map.depthTexture.minFilter=Qn,Q.map.depthTexture.magFilter=Qn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=gn,Q.map.depthTexture.magFilter=gn);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let ue=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();j.isPointLight!==!0&&Q.updateMatrices(j,S);let Ee=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:S.layers;for(let Ae=0;Ae<ue;Ae++){let qe=Q.getCamera(Ae);if(j.isPointLight){let fe=Q.camera,we=Q.matrix,Ne=j.distance||fe.far;Ne!==fe.far&&(fe.far=Ne,fe.updateProjectionMatrix()),Uo.setFromMatrixPosition(j.matrixWorld),fe.position.copy(Uo),zu.copy(fe.position),zu.add(iv[Ae]),fe.up.copy(sv[Ae]),fe.lookAt(zu),fe.updateMatrixWorld(),we.makeTranslation(-Uo.x,-Uo.y,-Uo.z),mp.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(mp,fe.coordinateSystem,fe.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)n.setRenderTarget(Q.map,Ae),n.clear();else{Ae===0&&(n.setRenderTarget(Q.map),n.clear());let fe=Q.getViewport(Ae);a.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),D.viewport(a)}i=Q.getFrustum(Ae),v(d,S,qe,j,Ee,this.type)}Q.isPointLightShadow!==!0&&this.type===sa&&y(Q,S),Q.needsUpdate=!1}h=this.type,x.needsUpdate=!1,n.setRenderTarget(F,C,N)};function y(E,d){let S=e.update(M);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new xn(s.x,s.y,{format:Ns,type:Mn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(d,null,S,u,M,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(d,null,S,p,M,null)}function T(E,d,S,F){let C=null,N=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)C=N;else if(C=S.isPointLight===!0?l:o,n.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let D=C.uuid,I=d.uuid,B=c[D];B===void 0&&(B={},c[D]=B);let G=B[I];G===void 0&&(G=C.clone(),B[I]=G,d.addEventListener("dispose",b)),C=G}if(C.visible=d.visible,C.wireframe=d.wireframe,F===sa?C.side=d.shadowSide!==null?d.shadowSide:d.side:C.side=d.shadowSide!==null?d.shadowSide:m[d.side],C.alphaMap=d.alphaMap,C.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,C.map=d.map,C.clipShadows=d.clipShadows,C.clippingPlanes=d.clippingPlanes,C.clipIntersection=d.clipIntersection,C.displacementMap=d.displacementMap,C.displacementScale=d.displacementScale,C.displacementBias=d.displacementBias,C.wireframeLinewidth=d.wireframeLinewidth,C.linewidth=d.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let D=n.properties.get(C);D.light=S}return C}function v(E,d,S,F,C,N){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===sa)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let B=e.update(E),G=E.material;if(Array.isArray(G)){let j=B.groups;for(let Q=0,ae=j.length;Q<ae;Q++){let se=j[Q],ue=G[se.materialIndex];if(ue&&ue.visible){let Ee=T(E,ue,F,N);E.onBeforeShadow(n,E,d,S,B,Ee,se),n.renderBufferDirect(S,null,B,Ee,E,se),E.onAfterShadow(n,E,d,S,B,Ee,se)}}}else if(G.visible){let j=T(E,G,F,N);E.onBeforeShadow(n,E,d,S,B,j,null),n.renderBufferDirect(S,null,B,j,E,null),E.onAfterShadow(n,E,d,S,B,j,null)}}let I=E.children;for(let B=0,G=I.length;B<G;B++)v(I[B],d,S,F,C,N)}function b(E){E.target.removeEventListener("dispose",b);for(let S in c){let F=c[S],C=E.target.uuid;C in F&&(F[C].dispose(),delete F[C])}}}function av(n,e){function t(){let Y=!1,ye=new en,Te=null,Ue=new en(0,0,0,0);return{setMask:function(Ve){Te!==Ve&&!Y&&(n.colorMask(Ve,Ve,Ve,Ve),Te=Ve)},setLocked:function(Ve){Y=Ve},setClear:function(Ve,We,gt,Re,Tt){Tt===!0&&(Ve*=Re,We*=Re,gt*=Re),ye.set(Ve,We,gt,Re),Ue.equals(ye)===!1&&(n.clearColor(Ve,We,gt,Re),Ue.copy(ye))},reset:function(){Y=!1,Te=null,Ue.set(-1,0,0,0)}}}function i(){let Y=!1,ye=!1,Te=null,Ue=null,Ve=null;return{setReversed:function(We){if(ye!==We){let gt=e.get("EXT_clip_control");We?gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.ZERO_TO_ONE_EXT):gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.NEGATIVE_ONE_TO_ONE_EXT),ye=We;let Re=Ve;Ve=null,this.setClear(Re)}},getReversed:function(){return ye},setTest:function(We){We?Be(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(We){Te!==We&&!Y&&(n.depthMask(We),Te=We)},setFunc:function(We){if(ye&&(We=zd[We]),Ue!==We){switch(We){case Bl:n.depthFunc(n.NEVER);break;case Hl:n.depthFunc(n.ALWAYS);break;case zl:n.depthFunc(n.LESS);break;case kr:n.depthFunc(n.LEQUAL);break;case kl:n.depthFunc(n.EQUAL);break;case Gl:n.depthFunc(n.GEQUAL);break;case Vl:n.depthFunc(n.GREATER);break;case Wl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ue=We}},setLocked:function(We){Y=We},setClear:function(We){Ve!==We&&(Ve=We,ye&&(We=1-We),n.clearDepth(We))},reset:function(){Y=!1,Te=null,Ue=null,Ve=null,ye=!1}}}function s(){let Y=!1,ye=null,Te=null,Ue=null,Ve=null,We=null,gt=null,Re=null,Tt=null;return{setTest:function(at){Y||(at?Be(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(at){ye!==at&&!Y&&(n.stencilMask(at),ye=at)},setFunc:function(at,Xe,wt){(Te!==at||Ue!==Xe||Ve!==wt)&&(n.stencilFunc(at,Xe,wt),Te=at,Ue=Xe,Ve=wt)},setOp:function(at,Xe,wt){(We!==at||gt!==Xe||Re!==wt)&&(n.stencilOp(at,Xe,wt),We=at,gt=Xe,Re=wt)},setLocked:function(at){Y=at},setClear:function(at){Tt!==at&&(n.clearStencil(at),Tt=at)},reset:function(){Y=!1,ye=null,Te=null,Ue=null,Ve=null,We=null,gt=null,Re=null,Tt=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,f={},m={},u={},p=new WeakMap,g=[],M=null,x=!1,h=null,y=null,T=null,v=null,b=null,E=null,d=null,S=new ze(0,0,0),F=0,C=!1,N=null,D=null,I=null,B=null,G=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,ae=0,se=n.getParameter(n.VERSION);se.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(se)[1]),Q=ae>=1):se.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),Q=ae>=2);let ue=null,Ee={},Ae=n.getParameter(n.SCISSOR_BOX),qe=n.getParameter(n.VIEWPORT),fe=new en().fromArray(Ae),we=new en().fromArray(qe);function Ne(Y,ye,Te,Ue){let Ve=new Uint8Array(4),We=n.createTexture();n.bindTexture(Y,We),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let gt=0;gt<Te;gt++)Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?n.texImage3D(ye,0,n.RGBA,1,1,Ue,0,n.RGBA,n.UNSIGNED_BYTE,Ve):n.texImage2D(ye+gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ve);return We}let Ze={};Ze[n.TEXTURE_2D]=Ne(n.TEXTURE_2D,n.TEXTURE_2D,1),Ze[n.TEXTURE_CUBE_MAP]=Ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ze[n.TEXTURE_2D_ARRAY]=Ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ze[n.TEXTURE_3D]=Ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Be(n.DEPTH_TEST),a.setFunc(kr),X(!1),te(fu),Be(n.CULL_FACE),k(ps);function Be(Y){f[Y]!==!0&&(n.enable(Y),f[Y]=!0)}function nt(Y){f[Y]!==!1&&(n.disable(Y),f[Y]=!1)}function Ct(Y,ye){return Y===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===ye&&u[n.READ_FRAMEBUFFER]===ye?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ye),u[n.DRAW_FRAMEBUFFER]=ye,u[n.READ_FRAMEBUFFER]=ye,!0):u[Y]===ye?!1:(n.bindFramebuffer(Y,ye),u[Y]=ye,!0)}function H(Y){return Y===n.FRAMEBUFFER&&(Y=n.DRAW_FRAMEBUFFER),u[Y]||null}function W(Y,ye){let Te=g,Ue=!1;if(Y){Te=p.get(ye),Te===void 0&&(Te=[],p.set(ye,Te));let Ve=Y.textures;if(Te.length!==Ve.length||Te[0]!==n.COLOR_ATTACHMENT0){for(let We=0,gt=Ve.length;We<gt;We++)Te[We]=n.COLOR_ATTACHMENT0+We;Te.length=Ve.length,Ue=!0}}else Te[0]!==n.BACK&&(Te[0]=n.BACK,Ue=!0);Ue&&n.drawBuffers(Te)}function me(Y){return M!==Y?(n.useProgram(Y),M=Y,!0):!1}let ee={[hr]:n.FUNC_ADD,[cd]:n.FUNC_SUBTRACT,[hd]:n.FUNC_REVERSE_SUBTRACT};ee[ud]=n.MIN,ee[fd]=n.MAX;let J={[dd]:n.ZERO,[pd]:n.ONE,[md]:n.SRC_COLOR,[mu]:n.SRC_ALPHA,[Md]:n.SRC_ALPHA_SATURATE,[vd]:n.DST_COLOR,[xd]:n.DST_ALPHA,[gd]:n.ONE_MINUS_SRC_COLOR,[gu]:n.ONE_MINUS_SRC_ALPHA,[yd]:n.ONE_MINUS_DST_COLOR,[_d]:n.ONE_MINUS_DST_ALPHA,[Sd]:n.CONSTANT_COLOR,[bd]:n.ONE_MINUS_CONSTANT_COLOR,[Ed]:n.CONSTANT_ALPHA,[Td]:n.ONE_MINUS_CONSTANT_ALPHA};function k(Y,ye,Te,Ue,Ve,We,gt,Re,Tt,at){if(Y===ps){x===!0&&(nt(n.BLEND),x=!1);return}if(x===!1&&(Be(n.BLEND),x=!0),Y!==ld){if(Y!==h||at!==C){if((y!==hr||b!==hr)&&(n.blendEquation(n.FUNC_ADD),y=hr,b=hr),at)switch(Y){case ra:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cn:n.blendFunc(n.ONE,n.ONE);break;case du:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:_t("WebGLState: Invalid blending: ",Y);break}else switch(Y){case ra:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case du:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pu:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",Y);break}T=null,v=null,E=null,d=null,S.set(0,0,0),F=0,h=Y,C=at}return}Ve=Ve||ye,We=We||Te,gt=gt||Ue,(ye!==y||Ve!==b)&&(n.blendEquationSeparate(ee[ye],ee[Ve]),y=ye,b=Ve),(Te!==T||Ue!==v||We!==E||gt!==d)&&(n.blendFuncSeparate(J[Te],J[Ue],J[We],J[gt]),T=Te,v=Ue,E=We,d=gt),(Re.equals(S)===!1||Tt!==F)&&(n.blendColor(Re.r,Re.g,Re.b,Tt),S.copy(Re),F=Tt),h=Y,C=!1}function ne(Y,ye){Y.side===Vt?nt(n.CULL_FACE):Be(n.CULL_FACE);let Te=Y.side===Dn;ye&&(Te=!Te),X(Te),Y.blending===ra&&Y.transparent===!1?k(ps):k(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Ue=Y.stencilWrite;o.setTest(Ue),Ue&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),_e(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Be(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function X(Y){N!==Y&&(Y?n.frontFace(n.CW):n.frontFace(n.CCW),N=Y)}function te(Y){Y!==rd?(Be(n.CULL_FACE),Y!==D&&(Y===fu?n.cullFace(n.BACK):Y===ad?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),D=Y}function oe(Y){Y!==I&&(Q&&n.lineWidth(Y),I=Y)}function _e(Y,ye,Te){Y?(Be(n.POLYGON_OFFSET_FILL),(B!==ye||G!==Te)&&(B=ye,G=Te,a.getReversed()&&(ye=-ye,Te=-Te),n.polygonOffset(ye,Te))):nt(n.POLYGON_OFFSET_FILL)}function De(Y){Y?Be(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function it(Y){Y===void 0&&(Y=n.TEXTURE0+j-1),ue!==Y&&(n.activeTexture(Y),ue=Y)}function $(Y,ye,Te){Te===void 0&&(ue===null?Te=n.TEXTURE0+j-1:Te=ue);let Ue=Ee[Te];Ue===void 0&&(Ue={type:void 0,texture:void 0},Ee[Te]=Ue),(Ue.type!==Y||Ue.texture!==ye)&&(ue!==Te&&(n.activeTexture(Te),ue=Te),n.bindTexture(Y,ye||Ze[Y]),Ue.type=Y,Ue.texture=ye)}function $t(){let Y=Ee[ue];Y!==void 0&&Y.type!==void 0&&(n.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function Rt(){try{n.compressedTexImage2D(...arguments)}catch(Y){_t("WebGLState:",Y)}}function Kt(){try{n.compressedTexImage3D(...arguments)}catch(Y){_t("WebGLState:",Y)}}function Fe(){try{n.texSubImage2D(...arguments)}catch(Y){_t("WebGLState:",Y)}}function sn(){try{n.texSubImage3D(...arguments)}catch(Y){_t("WebGLState:",Y)}}function Ye(){try{n.compressedTexSubImage2D(...arguments)}catch(Y){_t("WebGLState:",Y)}}function $e(){try{n.compressedTexSubImage3D(...arguments)}catch(Y){_t("WebGLState:",Y)}}function L(){try{n.texStorage2D(...arguments)}catch(Y){_t("WebGLState:",Y)}}function A(){try{n.texStorage3D(...arguments)}catch(Y){_t("WebGLState:",Y)}}function le(){try{n.texImage2D(...arguments)}catch(Y){_t("WebGLState:",Y)}}function Ie(){try{n.texImage3D(...arguments)}catch(Y){_t("WebGLState:",Y)}}function he(Y){return m[Y]!==void 0?m[Y]:n.getParameter(Y)}function He(Y,ye){m[Y]!==ye&&(n.pixelStorei(Y,ye),m[Y]=ye)}function Ge(Y){fe.equals(Y)===!1&&(n.scissor(Y.x,Y.y,Y.z,Y.w),fe.copy(Y))}function ve(Y){we.equals(Y)===!1&&(n.viewport(Y.x,Y.y,Y.z,Y.w),we.copy(Y))}function Se(Y,ye){let Te=c.get(ye);Te===void 0&&(Te=new WeakMap,c.set(ye,Te));let Ue=Te.get(Y);Ue===void 0&&(Ue=n.getUniformBlockIndex(ye,Y.name),n.uniformBlockBinding(ye,Ue,Ue),Te.set(Y,Ue))}function ke(Y,ye,Te){let Ve=c.get(ye).get(Y);l[Ve]!==Te&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ve,Te),l[Ve]=Te)}function st(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},m={},ue=null,Ee={},u={},l={},p=new WeakMap,g=[],M=null,x=!1,h=null,y=null,T=null,v=null,b=null,E=null,d=null,S=new ze(0,0,0),F=0,C=!1,N=null,D=null,I=null,B=null,G=null,fe.set(0,0,n.canvas.width,n.canvas.height),we.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Be,disable:nt,bindFramebuffer:Ct,getBoundFramebuffer:H,drawBuffers:W,useProgram:me,setBlending:k,setMaterial:ne,setFlipSided:X,setCullFace:te,setLineWidth:oe,setPolygonOffset:_e,setScissorTest:De,activeTexture:it,bindTexture:$,unbindTexture:$t,compressedTexImage2D:Rt,compressedTexImage3D:Kt,texImage2D:le,texImage3D:Ie,pixelStorei:He,getParameter:he,updateUBOMapping:Se,uniformBlockBinding:ke,texStorage2D:L,texStorage3D:A,texSubImage2D:Fe,texSubImage3D:sn,compressedTexSubImage2D:Ye,compressedTexSubImage3D:$e,scissor:Ge,viewport:ve,reset:st}}function ov(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,f=new WeakMap,m=new Set,u,p=new WeakMap,g=new Set,M=new FinalizationRegistry(L=>g.delete(L)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(L,A){return x?new OffscreenCanvas(L,A):qa("canvas")}function y(L,A,le){let Ie=1,he=$e(L);if((he.width>le||he.height>le)&&(Ie=le/Math.max(he.width,he.height)),Ie<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let He=Math.floor(Ie*he.width),Ge=Math.floor(Ie*he.height);u===void 0&&(u=h(He,Ge));let ve=A?h(He,Ge):u;return ve.width=He,ve.height=Ge,ve.getContext("2d").drawImage(L,0,0,He,Ge),mt("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+He+"x"+Ge+")."),ve}else return"data"in L&&mt("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),L;return L}function T(L){return L.type===ei&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function v(L){n.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(L,A,le,Ie,he,He=!1){if(L!==null){if(n[L]!==void 0)return n[L];mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ge;Ie&&(Ge=e.get("EXT_texture_norm16"),Ge||mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ve=A;if(A===n.RED&&(le===n.FLOAT&&(ve=n.R32F),le===n.HALF_FLOAT&&(ve=n.R16F),le===n.UNSIGNED_BYTE&&(ve=n.R8),le===n.UNSIGNED_SHORT&&Ge&&(ve=Ge.R16_EXT),le===n.SHORT&&Ge&&(ve=Ge.R16_SNORM_EXT)),A===n.RED_INTEGER&&(le===n.UNSIGNED_BYTE&&(ve=n.R8UI),le===n.UNSIGNED_SHORT&&(ve=n.R16UI),le===n.UNSIGNED_INT&&(ve=n.R32UI),le===n.BYTE&&(ve=n.R8I),le===n.SHORT&&(ve=n.R16I),le===n.INT&&(ve=n.R32I)),A===n.RG&&(le===n.FLOAT&&(ve=n.RG32F),le===n.HALF_FLOAT&&(ve=n.RG16F),le===n.UNSIGNED_BYTE&&(ve=n.RG8),le===n.UNSIGNED_SHORT&&Ge&&(ve=Ge.RG16_EXT),le===n.SHORT&&Ge&&(ve=Ge.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(le===n.UNSIGNED_BYTE&&(ve=n.RG8UI),le===n.UNSIGNED_SHORT&&(ve=n.RG16UI),le===n.UNSIGNED_INT&&(ve=n.RG32UI),le===n.BYTE&&(ve=n.RG8I),le===n.SHORT&&(ve=n.RG16I),le===n.INT&&(ve=n.RG32I)),A===n.RGB_INTEGER&&(le===n.UNSIGNED_BYTE&&(ve=n.RGB8UI),le===n.UNSIGNED_SHORT&&(ve=n.RGB16UI),le===n.UNSIGNED_INT&&(ve=n.RGB32UI),le===n.BYTE&&(ve=n.RGB8I),le===n.SHORT&&(ve=n.RGB16I),le===n.INT&&(ve=n.RGB32I)),A===n.RGBA_INTEGER&&(le===n.UNSIGNED_BYTE&&(ve=n.RGBA8UI),le===n.UNSIGNED_SHORT&&(ve=n.RGBA16UI),le===n.UNSIGNED_INT&&(ve=n.RGBA32UI),le===n.BYTE&&(ve=n.RGBA8I),le===n.SHORT&&(ve=n.RGBA16I),le===n.INT&&(ve=n.RGBA32I)),A===n.RGB&&(le===n.UNSIGNED_SHORT&&Ge&&(ve=Ge.RGB16_EXT),le===n.SHORT&&Ge&&(ve=Ge.RGB16_SNORM_EXT),le===n.UNSIGNED_INT_5_9_9_9_REV&&(ve=n.RGB9_E5),le===n.UNSIGNED_INT_10F_11F_11F_REV&&(ve=n.R11F_G11F_B10F)),A===n.RGBA){let Se=He?Xa:Ut.getTransfer(he);le===n.FLOAT&&(ve=n.RGBA32F),le===n.HALF_FLOAT&&(ve=n.RGBA16F),le===n.UNSIGNED_BYTE&&(ve=Se===qt?n.SRGB8_ALPHA8:n.RGBA8),le===n.UNSIGNED_SHORT&&Ge&&(ve=Ge.RGBA16_EXT),le===n.SHORT&&Ge&&(ve=Ge.RGBA16_SNORM_EXT),le===n.UNSIGNED_SHORT_4_4_4_4&&(ve=n.RGBA4),le===n.UNSIGNED_SHORT_5_5_5_1&&(ve=n.RGB5_A1)}return(ve===n.R16F||ve===n.R32F||ve===n.RG16F||ve===n.RG32F||ve===n.RGBA16F||ve===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function d(L,A){let le;return L?A===null||A===Ai||A===dr?le=n.DEPTH24_STENCIL8:A===ei?le=n.DEPTH32F_STENCIL8:A===aa&&(le=n.DEPTH24_STENCIL8,mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ai||A===dr?le=n.DEPTH_COMPONENT24:A===ei?le=n.DEPTH_COMPONENT32F:A===aa&&(le=n.DEPTH_COMPONENT16),le}function S(L,A){return T(L)===!0||L.isFramebufferTexture&&L.minFilter!==gn&&L.minFilter!==Qn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function F(L){let A=new WeakRef(L);i.get(L).__ref=A,g.add(A),M.register(L,A,A)}function C(L){let A=i.get(L).__ref;A!==void 0&&(g.delete(A),M.unregister(A))}function N(L){I(L.target)}function D(L){B(L.target)}function I(L){L.removeEventListener("dispose",N),C(L),j(L),L.isVideoTexture&&f.delete(L),L.isHTMLTexture&&m.delete(L)}function B(L){L.removeEventListener("dispose",D),C(L),ae(L)}function G(){for(let L of g){let A=L.deref();A!==void 0&&(A.isRenderTarget===!0?B(A):I(A))}g.clear(),m.clear()}function j(L){let A=i.get(L);if(A.__webglInit===void 0)return;let le=L.source,Ie=p.get(le);if(Ie){let he=Ie[A.__cacheKey];he.usedTimes--,he.usedTimes===0&&Q(L),Object.keys(Ie).length===0&&p.delete(le)}i.remove(L)}function Q(L){let A=i.get(L);n.deleteTexture(A.__webglTexture);let le=L.source,Ie=p.get(le);delete Ie[A.__cacheKey],a.memory.textures--}function ae(L){let A=i.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();let le=L.depthTexture;if(le&&le.renderTarget===L&&I(le),L.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(A.__webglFramebuffer[he]))for(let He=0;He<A.__webglFramebuffer[he].length;He++)n.deleteFramebuffer(A.__webglFramebuffer[he][He]);else n.deleteFramebuffer(A.__webglFramebuffer[he]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[he])}else{if(Array.isArray(A.__webglFramebuffer))for(let he=0;he<A.__webglFramebuffer.length;he++)n.deleteFramebuffer(A.__webglFramebuffer[he]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let he=0;he<A.__webglColorRenderbuffer.length;he++)A.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[he]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Ie=L.textures;for(let he=0,He=Ie.length;he<He;he++){let Ge=i.get(Ie[he]);Ge.__webglTexture&&(n.deleteTexture(Ge.__webglTexture),a.memory.textures--),i.remove(Ie[he])}i.remove(L)}let se=0;function ue(){se=0}function Ee(){return se}function Ae(L){se=L}function qe(){let L=se;return L>=s.maxTextures&&mt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),se+=1,L}function fe(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function we(L,A){let le=i.get(L);if(L.isVideoTexture&&sn(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&le.__version!==L.version){let Ie=L.image;if(Ie===null)mt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ie.complete===!1)mt("WebGLRenderer: Texture marked for update but image is incomplete");else{k(le,L,A);return}}else L.isExternalTexture&&(le.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,le.__webglTexture,n.TEXTURE0+A)}function Ne(L,A){let le=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&le.__version!==L.version){k(le,L,A);return}else L.isExternalTexture&&(le.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,le.__webglTexture,n.TEXTURE0+A)}function Ze(L,A){let le=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&le.__version!==L.version){k(le,L,A);return}t.bindTexture(n.TEXTURE_3D,le.__webglTexture,n.TEXTURE0+A)}function Be(L,A){let le=i.get(L);if(L.version>0&&le.__version!==L.version){ne(le,L,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture,n.TEXTURE0+A)}let nt={[Ui]:n.REPEAT,[Di]:n.CLAMP_TO_EDGE,[Xl]:n.MIRRORED_REPEAT},Ct={[gn]:n.NEAREST,[_c]:n.NEAREST_MIPMAP_NEAREST,[vu]:n.NEAREST_MIPMAP_LINEAR,[Qn]:n.LINEAR,[Rd]:n.LINEAR_MIPMAP_NEAREST,[fr]:n.LINEAR_MIPMAP_LINEAR},H={[Ld]:n.NEVER,[Ru]:n.ALWAYS,[Dd]:n.LESS,[wu]:n.LEQUAL,[Nd]:n.EQUAL,[Au]:n.GEQUAL,[Ud]:n.GREATER,[Fd]:n.NOTEQUAL};function W(L,A){let le=A.magFilter,Ie=A.minFilter;if(A.type===ei&&A.format!==Fi&&A.format!==Vi&&e.has("OES_texture_float_linear")===!1&&((le!==gn||Ie!==gn&&Ie!==_c)&&Ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),le=gn,Ie=Ie!==gn&&Ie!==Qn&&A.mipmaps.length>0?_c:gn),n.texParameteri(L,n.TEXTURE_WRAP_S,nt[A.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,nt[A.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,nt[A.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Ct[le]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Ct[Ie]),A.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,H[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===gn||A.minFilter!==vu&&A.minFilter!==fr||A.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function me(L,A){let le=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",N),F(A));let Ie=A.source,he=p.get(Ie);he===void 0&&(he={},p.set(Ie,he));let He=fe(A);if(He!==L.__cacheKey){he[He]===void 0&&(he[He]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,le=!0),he[He].usedTimes++;let Ge=he[L.__cacheKey];Ge!==void 0&&(he[L.__cacheKey].usedTimes--,Ge.usedTimes===0&&Q(A)),L.__cacheKey=He,L.__webglTexture=he[He].texture}return le}function ee(L,A,le){return Math.floor(Math.floor(L/le)/A)}function J(L,A,le,Ie){let He=L.updateRanges;if(He.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,le,Ie,A.data);else{He.sort((st,Y)=>st.start-Y.start);let Ge=0;for(let st=1;st<He.length;st++){let Y=He[Ge],ye=He[st],Te=Y.start+Y.count,Ue=ee(ye.start,A.width,4),Ve=ee(Y.start,A.width,4);ye.start<=Te+1&&Ue===Ve&&ee(ye.start+ye.count-1,A.width,4)===Ue?Y.count=Math.max(Y.count,ye.start+ye.count-Y.start):(++Ge,He[Ge]=ye)}He.length=Ge+1;let ve=t.getParameter(n.UNPACK_ROW_LENGTH),Se=t.getParameter(n.UNPACK_SKIP_PIXELS),ke=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let st=0,Y=He.length;st<Y;st++){let ye=He[st],Te=Math.floor(ye.start/4),Ue=Math.ceil(ye.count/4),Ve=Te%A.width,We=Math.floor(Te/A.width),gt=Ue,Re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,We),t.texSubImage2D(n.TEXTURE_2D,0,Ve,We,gt,Re,le,Ie,A.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ve),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(n.UNPACK_SKIP_ROWS,ke)}}function k(L,A,le){let Ie=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Ie=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Ie=n.TEXTURE_3D);let he=me(L,A),He=A.source;t.bindTexture(Ie,L.__webglTexture,n.TEXTURE0+le);let Ge=i.get(He);if(He.version!==Ge.__version||he===!0){if(t.activeTexture(n.TEXTURE0+le),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let Re=Ut.getPrimaries(Ut.workingColorSpace),Tt=A.colorSpace===gs?null:Ut.getPrimaries(A.colorSpace),at=A.colorSpace===gs||Re===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,at)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let Se=y(A.image,!1,s.maxTextureSize);Se=Ye(A,Se);let ke=r.convert(A.format,A.colorSpace),st=r.convert(A.type),Y=E(A.internalFormat,ke,st,A.normalized,A.colorSpace,A.isVideoTexture);W(Ie,A);let ye,Te=A.mipmaps,Ue=A.isVideoTexture!==!0,Ve=Ge.__version===void 0||he===!0,We=He.dataReady,gt=S(A,Se);if(A.isDepthTexture)Y=d(A.format===Vi,A.type),Ve&&(Ue?t.texStorage2D(n.TEXTURE_2D,1,Y,Se.width,Se.height):t.texImage2D(n.TEXTURE_2D,0,Y,Se.width,Se.height,0,ke,st,null));else if(A.isDataTexture)if(Te.length>0){Ue&&Ve&&t.texStorage2D(n.TEXTURE_2D,gt,Y,Te[0].width,Te[0].height);for(let Re=0,Tt=Te.length;Re<Tt;Re++)ye=Te[Re],Ue?We&&t.texSubImage2D(n.TEXTURE_2D,Re,0,0,ye.width,ye.height,ke,st,ye.data):t.texImage2D(n.TEXTURE_2D,Re,Y,ye.width,ye.height,0,ke,st,ye.data);A.generateMipmaps=!1}else Ue?(Ve&&t.texStorage2D(n.TEXTURE_2D,gt,Y,Se.width,Se.height),We&&J(A,Se,ke,st)):t.texImage2D(n.TEXTURE_2D,0,Y,Se.width,Se.height,0,ke,st,Se.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ue&&Ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,gt,Y,Te[0].width,Te[0].height,Se.depth);for(let Re=0,Tt=Te.length;Re<Tt;Re++)if(ye=Te[Re],A.format!==Ri)if(ke!==null)if(Ue){if(We)if(A.layerUpdates.size>0){let at=Bu(ye.width,ye.height,A.format,A.type);for(let Xe of A.layerUpdates){let wt=ye.data.subarray(Xe*at/ye.data.BYTES_PER_ELEMENT,(Xe+1)*at/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Re,0,0,Xe,ye.width,ye.height,1,ke,wt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Re,0,0,0,ye.width,ye.height,Se.depth,ke,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Re,Y,ye.width,ye.height,Se.depth,0,ye.data,0,0);else mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?We&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Re,0,0,0,ye.width,ye.height,Se.depth,ke,st,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Re,Y,ye.width,ye.height,Se.depth,0,ke,st,ye.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ue&&Ve&&t.texStorage2D(n.TEXTURE_2D,gt,Y,Te[0].width,Te[0].height);for(let Re=0,Tt=Te.length;Re<Tt;Re++)ye=Te[Re],A.format!==Ri?ke!==null?Ue?We&&t.compressedTexSubImage2D(n.TEXTURE_2D,Re,0,0,ye.width,ye.height,ke,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,Re,Y,ye.width,ye.height,0,ye.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?We&&t.texSubImage2D(n.TEXTURE_2D,Re,0,0,ye.width,ye.height,ke,st,ye.data):t.texImage2D(n.TEXTURE_2D,Re,Y,ye.width,ye.height,0,ke,st,ye.data)}else if(A.isDataArrayTexture)if(Ue){if(Ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,gt,Y,Se.width,Se.height,Se.depth),We)if(A.layerUpdates.size>0){let Re=Bu(Se.width,Se.height,A.format,A.type);for(let Tt of A.layerUpdates){let at=Se.data.subarray(Tt*Re/Se.data.BYTES_PER_ELEMENT,(Tt+1)*Re/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Tt,Se.width,Se.height,1,ke,st,at)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,ke,st,Se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Y,Se.width,Se.height,Se.depth,0,ke,st,Se.data);else if(A.isData3DTexture)Ue?(Ve&&t.texStorage3D(n.TEXTURE_3D,gt,Y,Se.width,Se.height,Se.depth),We&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,ke,st,Se.data)):t.texImage3D(n.TEXTURE_3D,0,Y,Se.width,Se.height,Se.depth,0,ke,st,Se.data);else if(A.isFramebufferTexture){if(Ve)if(Ue)t.texStorage2D(n.TEXTURE_2D,gt,Y,Se.width,Se.height);else{let Re=Se.width,Tt=Se.height;for(let at=0;at<gt;at++)t.texImage2D(n.TEXTURE_2D,at,Y,Re,Tt,0,ke,st,null),Re>>=1,Tt>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Re=n.canvas;if(Re.getAttribute("content")!=="drawable"&&Re.setAttribute("content","drawable"),Se.hasAttribute("drawable")||Se.setAttribute("drawable",""),Se.parentNode!==Re){Re.appendChild(Se),m.add(A),Re.onpaint=wt=>{let un=wt.changedElements;for(let Jn of m)un.includes(Jn.image)&&(Jn.needsUpdate=!0)},Re.requestPaint();return}let Tt;try{Tt=Re.getElementImageDefaultSize(Se)}catch(wt){if(wt.name!=="InvalidStateError")throw wt;Re.requestPaint();return}let at=Math.ceil(Tt.width),Xe=Math.ceil(Tt.height);if(at===0||Xe===0)return;(Ve||L.__width!==at||L.__height!==Xe)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,at,Xe,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=at,L.__height=Xe),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Se,{width:at,height:Xe}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Te.length>0){if(Ue&&Ve){let Re=$e(Te[0]);t.texStorage2D(n.TEXTURE_2D,gt,Y,Re.width,Re.height)}for(let Re=0,Tt=Te.length;Re<Tt;Re++)ye=Te[Re],Ue?We&&t.texSubImage2D(n.TEXTURE_2D,Re,0,0,ke,st,ye):t.texImage2D(n.TEXTURE_2D,Re,Y,ke,st,ye);A.generateMipmaps=!1}else if(Ue){if(Ve){let Re=$e(Se);t.texStorage2D(n.TEXTURE_2D,gt,Y,Re.width,Re.height)}We&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ke,st,Se)}else t.texImage2D(n.TEXTURE_2D,0,Y,ke,st,Se);T(A)&&A.mipmapsAutoUpdate===!0&&v(Ie),Ge.__version=He.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ne(L,A,le){if(A.image.length!==6)return;let Ie=me(L,A),he=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+le);let He=i.get(he);if(he.version!==He.__version||Ie===!0){t.activeTexture(n.TEXTURE0+le);let Ge=Ut.getPrimaries(Ut.workingColorSpace),ve=A.colorSpace===gs?null:Ut.getPrimaries(A.colorSpace),Se=A.colorSpace===gs||Ge===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let ke=A.isCompressedTexture||A.image[0].isCompressedTexture,st=A.image[0]&&A.image[0].isDataTexture,Y=[];for(let Xe=0;Xe<6;Xe++)!ke&&!st?Y[Xe]=y(A.image[Xe],!0,s.maxCubemapSize):Y[Xe]=st?A.image[Xe].image:A.image[Xe],Y[Xe]=Ye(A,Y[Xe]);let ye=Y[0],Te=r.convert(A.format,A.colorSpace),Ue=r.convert(A.type),Ve=E(A.internalFormat,Te,Ue,A.normalized,A.colorSpace),We=A.isVideoTexture!==!0,gt=He.__version===void 0||Ie===!0,Re=he.dataReady,Tt=S(A,ye);W(n.TEXTURE_CUBE_MAP,A);let at;if(A.isDepthTexture){if(Ve=d(A.format===Vi,A.type),gt)if(We)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ve,ye.width,ye.height);else for(let Xe=0;Xe<6;Xe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Ve,ye.width,ye.height,0,Te,Ue,null)}else if(ke){We&&gt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Ve,ye.width,ye.height);for(let Xe=0;Xe<6;Xe++){at=Y[Xe].mipmaps;for(let wt=0;wt<at.length;wt++){let un=at[wt];A.format!==Ri?Te!==null?We?Re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,wt,0,0,un.width,un.height,Te,un.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,wt,Ve,un.width,un.height,0,un.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,wt,0,0,un.width,un.height,Te,Ue,un.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,wt,Ve,un.width,un.height,0,Te,Ue,un.data)}}}else{if(at=A.mipmaps,We&&gt){at.length>0&&Tt++;let Xe=$e(Y[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Ve,Xe.width,Xe.height)}for(let Xe=0;Xe<6;Xe++)if(st){We?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,Y[Xe].width,Y[Xe].height,Te,Ue,Y[Xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Ve,Y[Xe].width,Y[Xe].height,0,Te,Ue,Y[Xe].data);for(let wt=0;wt<at.length;wt++){let Jn=at[wt].image[Xe].image;We?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,wt+1,0,0,Jn.width,Jn.height,Te,Ue,Jn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,wt+1,Ve,Jn.width,Jn.height,0,Te,Ue,Jn.data)}}else{We?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,Te,Ue,Y[Xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Ve,Te,Ue,Y[Xe]);for(let wt=0;wt<at.length;wt++){let un=at[wt];We?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,wt+1,0,0,Te,Ue,un.image[Xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,wt+1,Ve,Te,Ue,un.image[Xe])}}}T(A)&&A.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),He.__version=he.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function X(L,A,le,Ie,he,He){let Ge=r.convert(le.format,le.colorSpace),ve=r.convert(le.type),Se=E(le.internalFormat,Ge,ve,le.normalized,le.colorSpace),ke=i.get(A),st=i.get(le);if(st.__renderTarget=A,!ke.__hasExternalTextures){let Y=Math.max(1,A.width>>He),ye=Math.max(1,A.height>>He);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,He,Se,Y,ye,A.depth,0,Ge,ve,null):t.texImage2D(he,He,Se,Y,ye,0,Ge,ve,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Fe(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ie,he,st.__webglTexture,0,Kt(A)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Ie,he,st.__webglTexture,He),t.bindFramebuffer(n.FRAMEBUFFER,null)}function te(L,A,le){if(n.bindRenderbuffer(n.RENDERBUFFER,L),A.depthBuffer){let Ie=A.depthTexture,he=Ie&&Ie.isDepthTexture?Ie.type:null,He=d(A.stencilBuffer,he),Ge=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Fe(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Kt(A),He,A.width,A.height):le?n.renderbufferStorageMultisample(n.RENDERBUFFER,Kt(A),He,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,He,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ge,n.RENDERBUFFER,L)}else{let Ie=A.textures;for(let he=0;he<Ie.length;he++){let He=Ie[he],Ge=r.convert(He.format,He.colorSpace),ve=r.convert(He.type),Se=E(He.internalFormat,Ge,ve,He.normalized,He.colorSpace);Fe(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Kt(A),Se,A.width,A.height):le?n.renderbufferStorageMultisample(n.RENDERBUFFER,Kt(A),Se,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Se,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function oe(L,A,le){let Ie=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=i.get(A.depthTexture);he.__renderTarget=A;let He=Ie?A.depthTexture.image[0]:A.depthTexture.image;(!he.__webglTexture||He.width!==A.width||He.height!==A.height)&&(He.width=A.width,He.height=A.height,A.depthTexture.needsUpdate=!0),Ie?Be(A.depthTexture,0):we(A.depthTexture,0);let Ge=he.__webglTexture,ve=Kt(A),Se=Ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+le:n.TEXTURE_2D,ke=A.depthTexture.format===Vi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Fi)Fe(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ke,Se,Ge,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,ke,Se,Ge,0);else if(A.depthTexture.format===Vi)Fe(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ke,Se,Ge,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,ke,Se,Ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(L){let A=i.get(L),le=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let Ie=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Ie){let he=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Ie.removeEventListener("dispose",he)};Ie.addEventListener("dispose",he),A.__depthDisposeCallback=he}A.__boundDepthTexture=Ie}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(le)for(let Ie=0;Ie<6;Ie++)oe(A.__webglFramebuffer[Ie],L,Ie);else L.texture.mipmaps.length>0?oe(A.__webglFramebuffer[0],L,0):oe(A.__webglFramebuffer,L,0);else if(le){A.__webglDepthbuffer=[];for(let Ie=0;Ie<6;Ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[Ie]),A.__webglDepthbuffer[Ie]===void 0)A.__webglDepthbuffer[Ie]=n.createRenderbuffer(),te(A.__webglDepthbuffer[Ie],L,!1);else{let he=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,He=A.__webglDepthbuffer[Ie];n.bindRenderbuffer(n.RENDERBUFFER,He),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,He)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),te(A.__webglDepthbuffer,L,!1);else{let he=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,He=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,He),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,He)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function De(L,A,le){let Ie=i.get(L);A!==void 0&&X(Ie.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),le!==void 0&&_e(L)}function it(L){let A=L.texture,le=i.get(L),Ie=i.get(A);L.addEventListener("dispose",D),F(L);let he=L.textures,He=L.isWebGLCubeRenderTarget===!0,Ge=he.length>1;if(Ge||(Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture()),Ie.__version=A.version,a.memory.textures++),He){le.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(A.mipmaps.length>0){le.__webglFramebuffer[ve]=[];for(let Se=0;Se<A.mipmaps.length;Se++)le.__webglFramebuffer[ve][Se]=n.createFramebuffer()}else le.__webglFramebuffer[ve]=n.createFramebuffer()}else{if(A.mipmaps.length>0){le.__webglFramebuffer=[];for(let ve=0;ve<A.mipmaps.length;ve++)le.__webglFramebuffer[ve]=n.createFramebuffer()}else le.__webglFramebuffer=n.createFramebuffer();if(Ge)for(let ve=0,Se=he.length;ve<Se;ve++){let ke=i.get(he[ve]);ke.__webglTexture===void 0&&(ke.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&Fe(L)===!1){le.__webglMultisampledFramebuffer=n.createFramebuffer(),le.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer);for(let ve=0;ve<he.length;ve++){let Se=he[ve];le.__webglColorRenderbuffer[ve]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,le.__webglColorRenderbuffer[ve]);let ke=r.convert(Se.format,Se.colorSpace),st=r.convert(Se.type),Y=E(Se.internalFormat,ke,st,Se.normalized,Se.colorSpace,L.isXRRenderTarget===!0),ye=Kt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,Y,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,le.__webglColorRenderbuffer[ve])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(le.__webglDepthRenderbuffer=n.createRenderbuffer(),te(le.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(He){t.bindTexture(n.TEXTURE_CUBE_MAP,Ie.__webglTexture),W(n.TEXTURE_CUBE_MAP,A);for(let ve=0;ve<6;ve++)if(A.mipmaps.length>0)for(let Se=0;Se<A.mipmaps.length;Se++)X(le.__webglFramebuffer[ve][Se],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Se);else X(le.__webglFramebuffer[ve],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);T(A)?v(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ge){for(let ve=0,Se=he.length;ve<Se;ve++){let ke=he[ve],st=i.get(ke),Y=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Y=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,st.__webglTexture),W(Y,ke),X(le.__webglFramebuffer,L,ke,n.COLOR_ATTACHMENT0+ve,Y,0),T(ke)&&v(Y)}t.unbindTexture()}else{let ve=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ve=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,Ie.__webglTexture),W(ve,A),A.mipmaps.length>0)for(let Se=0;Se<A.mipmaps.length;Se++)X(le.__webglFramebuffer[Se],L,A,n.COLOR_ATTACHMENT0,ve,Se);else X(le.__webglFramebuffer,L,A,n.COLOR_ATTACHMENT0,ve,0);T(A)?v(ve):A.mipmaps.length>0&&n.texParameteri(ve,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&_e(L)}function $(L){let A=L.textures;for(let le=0,Ie=A.length;le<Ie;le++){let he=A[le];if(T(he)&&he.mipmapsAutoUpdate===!0){let He=b(L),Ge=i.get(he).__webglTexture;t.bindTexture(He,Ge),v(He),t.unbindTexture()}}}let $t=[];function Rt(L){if(L.samples>0){if(Fe(L)===!1){let A=L.textures,le=L.width,Ie=L.height,he=n.COLOR_BUFFER_BIT,He=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ge=i.get(L),ve=A.length>1;if(ve)for(let ke=0;ke<A.length;ke++)t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let ke=0;ke<A.length;ke++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),ve){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ge.__webglColorRenderbuffer[ke]);let st=i.get(A[ke]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,le,Ie,0,0,le,Ie,he,n.NEAREST),l===!0&&($t.length=0,$t.push(n.COLOR_ATTACHMENT0+ke),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&$t.push(He),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$t))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ve)for(let ke=0;ke<A.length;ke++){t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,Ge.__webglColorRenderbuffer[ke]);let st=i.get(A[ke]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,st,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let A=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Kt(L){return Math.min(s.maxSamples,L.samples)}function Fe(L){let A=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function sn(L){let A=a.render.frame;f.get(L)!==A&&(f.set(L,A),L.update())}function Ye(L,A){let le=L.colorSpace,Ie=L.format,he=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||le!==Wa&&le!==gs&&(Ut.getTransfer(le)===qt?(Ie!==Ri||he!==ii)&&mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",le)),A}function $e(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=qe,this.resetTextureUnits=ue,this.getTextureUnits=Ee,this.setTextureUnits=Ae,this.setTexture2D=we,this.setTexture2DArray=Ne,this.setTexture3D=Ze,this.setTextureCube=Be,this.rebindTextures=De,this.setupRenderTarget=it,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=X,this.useMultisampledRTT=Fe,this.dispose=G}function lv(n,e){function t(i,s=gs){let r,a=Ut.getTransfer(s);if(i===ii)return n.UNSIGNED_BYTE;if(i===yc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Mc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Su)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===yu)return n.BYTE;if(i===Mu)return n.SHORT;if(i===aa)return n.UNSIGNED_SHORT;if(i===vc)return n.INT;if(i===Ai)return n.UNSIGNED_INT;if(i===ei)return n.FLOAT;if(i===Mn)return n.HALF_FLOAT;if(i===Eu)return n.ALPHA;if(i===Tu)return n.RGB;if(i===Ri)return n.RGBA;if(i===Fi)return n.DEPTH_COMPONENT;if(i===Vi)return n.DEPTH_STENCIL;if(i===Sc)return n.RED;if(i===bc)return n.RED_INTEGER;if(i===Ns)return n.RG;if(i===Ec)return n.RG_INTEGER;if(i===Tc)return n.RGBA_INTEGER;if(i===Ro||i===Co||i===Io||i===Po)if(a===qt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wc||i===Ac||i===Rc||i===Cc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ic||i===Pc||i===Lc||i===Dc||i===Nc||i===Lo||i===Uc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ic||i===Pc)return a===qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Lc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Dc)return r.COMPRESSED_R11_EAC;if(i===Nc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Lo)return r.COMPRESSED_RG11_EAC;if(i===Uc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fc||i===Oc||i===Bc||i===Hc||i===zc||i===kc||i===Gc||i===Vc||i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===Jc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Fc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$c||i===Kc||i===Qc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===$c)return a===qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jc||i===eh||i===Do||i===th)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===jc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===eh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Do)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===dr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hv=`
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

}`,Zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ro(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new tn({vertexShader:cv,fragmentShader:hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new Zt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ju=class extends Oi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,m=null,u=null,p=null,g=null,M=typeof XRWebGLBinding<"u",x=new Zu,h={},y=t.getContextAttributes(),T=null,v=null,b=[],E=[],d=new be,S=null,F=null,C=new En;C.viewport=new en;let N=new En;N.viewport=new en;let D=[C,N],I=new xc,B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(fe){let we=b[fe];return we===void 0&&(we=new qr,b[fe]=we),we.getTargetRaySpace()},this.getControllerGrip=function(fe){let we=b[fe];return we===void 0&&(we=new qr,b[fe]=we),we.getGripSpace()},this.getHand=function(fe){let we=b[fe];return we===void 0&&(we=new qr,b[fe]=we),we.getHandSpace()};function j(fe){let we=E.indexOf(fe.inputSource);if(we===-1)return;let Ne=b[we];Ne!==void 0&&(Ne.update(fe.inputSource,fe.frame,c||a),Ne.dispatchEvent({type:fe.type,data:fe.inputSource}))}function Q(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",ae);for(let fe=0;fe<b.length;fe++){let we=E[fe];we!==null&&(E[fe]=null,b[fe].disconnect(we))}B=null,G=null,x.reset();for(let fe in h)delete h[fe];if(e.setRenderTarget(T),p=null,u=null,m=null,s=null,v=null,qe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(d.width,d.height,!1),F!==null){let fe=F.camera;fe.fov=F.fov,fe.zoom=F.zoom,fe.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(fe){r=fe,i.isPresenting===!0&&mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(fe){o=fe,i.isPresenting===!0&&mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(fe){c=fe},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return m===null&&M&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(fe){if(s=fe,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(d),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,Ze=null,Be=null;y.depth&&(Be=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=y.stencil?Vi:Fi,Ze=y.stencil?dr:Ai);let nt={colorFormat:t.RGBA8,depthFormat:Be,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(nt),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new xn(u.textureWidth,u.textureHeight,{format:Ri,type:ii,depthTexture:new us(u.textureWidth,u.textureHeight,Ze,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ne={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ne),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new xn(p.framebufferWidth,p.framebufferHeight,{format:Ri,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qe.setContext(s),qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ae(fe){for(let we=0;we<fe.removed.length;we++){let Ne=fe.removed[we],Ze=E.indexOf(Ne);Ze>=0&&(E[Ze]=null,b[Ze].disconnect(Ne))}for(let we=0;we<fe.added.length;we++){let Ne=fe.added[we],Ze=E.indexOf(Ne);if(Ze===-1){for(let nt=0;nt<b.length;nt++)if(nt>=E.length){E.push(Ne),Ze=nt;break}else if(E[nt]===null){E[nt]=Ne,Ze=nt;break}if(Ze===-1)break}let Be=b[Ze];Be&&Be.connect(Ne)}}function se(fe,we){we===null?fe.matrixWorld.copy(fe.matrix):fe.matrixWorld.multiplyMatrices(we.matrixWorld,fe.matrix),fe.matrixWorldInverse.copy(fe.matrixWorld).invert()}this.updateCamera=function(fe){if(s===null)return;let we=fe.near,Ne=fe.far;x.texture!==null&&(x.depthNear>0&&(we=x.depthNear),x.depthFar>0&&(Ne=x.depthFar)),I.near=N.near=C.near=we,I.far=N.far=C.far=Ne,(B!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),B=I.near,G=I.far),I.layers.mask=fe.layers.mask|6,C.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let Ze=fe.parent,Be=I.cameras;se(I,Ze);for(let nt=0;nt<Be.length;nt++)se(Be[nt],Ze);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),F===null&&fe.isPerspectiveCamera&&(F={camera:fe,fov:fe.fov,zoom:fe.zoom}),ue(fe,I,Ze)};function ue(fe,we,Ne){Ne===null?fe.matrix.copy(we.matrixWorld):(fe.matrix.copy(Ne.matrixWorld),fe.matrix.invert(),fe.matrix.multiply(we.matrixWorld)),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.updateMatrixWorld(!0),fe.projectionMatrix.copy(we.projectionMatrix),fe.projectionMatrixInverse.copy(we.projectionMatrixInverse),fe.isPerspectiveCamera&&(fe.fov=Wr*2*Math.atan(1/fe.projectionMatrix.elements[5]),fe.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(fe){l=fe,u!==null&&(u.fixedFoveation=fe),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=fe)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(I)},this.getCameraTexture=function(fe){return h[fe]};let Ee=null;function Ae(fe,we){if(f=we.getViewerPose(c||a),g=we,f!==null){let Ne=f.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Ze=!1;Ne.length!==I.cameras.length&&(I.cameras.length=0,Ze=!0);for(let H=0;H<Ne.length;H++){let W=Ne[H],me=null;if(p!==null)me=p.getViewport(W);else{let J=m.getViewSubImage(u,W);me=J.viewport,H===0&&(e.setRenderTargetTextures(v,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(v))}let ee=D[H];ee===void 0&&(ee=new En,ee.layers.enable(H),ee.viewport=new en,D[H]=ee),ee.matrix.fromArray(W.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(W.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(me.x,me.y,me.width,me.height),H===0&&(I.matrix.copy(ee.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ze===!0&&I.cameras.push(ee)}let Be=s.enabledFeatures;if(Be&&Be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){m=i.getBinding();let H=m.getDepthInformation(Ne[0]);H&&H.isValid&&H.texture&&x.init(H,s.renderState)}if(Be&&Be.includes("camera-access")&&M){e.state.unbindTexture(),m=i.getBinding();for(let H=0;H<Ne.length;H++){let W=Ne[H].camera;if(W){let me=h[W];me||(me=new ro,h[W]=me);let ee=m.getCameraImage(W);me.sourceTexture=ee}}}}for(let Ne=0;Ne<b.length;Ne++){let Ze=E[Ne],Be=b[Ne];Ze!==null&&Be!==void 0&&Be.update(Ze,we,c||a)}Ee&&Ee(fe,we),we.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:we}),g=null}let qe=new gp;qe.setAnimationLoop(Ae),this.setAnimationLoop=function(fe){Ee=fe},this.dispose=function(){}}},uv=new Ot,wp=new bt;wp.set(-1,0,0,0,1,0,0,0,1);function fv(n,e){function t(x,h){x.matrixAutoUpdate===!0&&x.updateMatrix(),h.value.copy(x.matrix)}function i(x,h){h.color.getRGB(x.fogColor.value,Uu(n)),h.isFog?(x.fogNear.value=h.near,x.fogFar.value=h.far):h.isFogExp2&&(x.fogDensity.value=h.density)}function s(x,h,y,T,v){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(x,h):h.isMeshLambertMaterial?(r(x,h),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(x,h),m(x,h)):h.isMeshPhongMaterial?(r(x,h),f(x,h),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(x,h),u(x,h),h.isMeshPhysicalMaterial&&p(x,h,v)):h.isMeshMatcapMaterial?(r(x,h),g(x,h)):h.isMeshDepthMaterial?r(x,h):h.isMeshDistanceMaterial?(r(x,h),M(x,h)):h.isMeshNormalMaterial?r(x,h):h.isLineBasicMaterial?(a(x,h),h.isLineDashedMaterial&&o(x,h)):h.isPointsMaterial?l(x,h,y,T):h.isSpriteMaterial?c(x,h):h.isShadowMaterial?(x.color.value.copy(h.color),x.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(x,h){x.opacity.value=h.opacity,h.color&&x.diffuse.value.copy(h.color),h.emissive&&x.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(x.map.value=h.map,t(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.bumpMap&&(x.bumpMap.value=h.bumpMap,t(h.bumpMap,x.bumpMapTransform),x.bumpScale.value=h.bumpScale,h.side===Dn&&(x.bumpScale.value*=-1)),h.normalMap&&(x.normalMap.value=h.normalMap,t(h.normalMap,x.normalMapTransform),x.normalScale.value.copy(h.normalScale),h.side===Dn&&x.normalScale.value.negate()),h.displacementMap&&(x.displacementMap.value=h.displacementMap,t(h.displacementMap,x.displacementMapTransform),x.displacementScale.value=h.displacementScale,x.displacementBias.value=h.displacementBias),h.emissiveMap&&(x.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,x.emissiveMapTransform)),h.specularMap&&(x.specularMap.value=h.specularMap,t(h.specularMap,x.specularMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest);let y=e.get(h),T=y.envMap,v=y.envMapRotation;T&&(x.envMap.value=T,x.envMapRotation.value.setFromMatrix4(uv.makeRotationFromEuler(v)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(wp),x.reflectivity.value=h.reflectivity,x.ior.value=h.ior,x.refractionRatio.value=h.refractionRatio),h.lightMap&&(x.lightMap.value=h.lightMap,x.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,x.lightMapTransform)),h.aoMap&&(x.aoMap.value=h.aoMap,x.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,x.aoMapTransform))}function a(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,h.map&&(x.map.value=h.map,t(h.map,x.mapTransform))}function o(x,h){x.dashSize.value=h.dashSize,x.totalSize.value=h.dashSize+h.gapSize,x.scale.value=h.scale}function l(x,h,y,T){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.size.value=h.size*y,x.scale.value=T*.5,h.map&&(x.map.value=h.map,t(h.map,x.uvTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function c(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.rotation.value=h.rotation,h.map&&(x.map.value=h.map,t(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function f(x,h){x.specular.value.copy(h.specular),x.shininess.value=Math.max(h.shininess,1e-4)}function m(x,h){h.gradientMap&&(x.gradientMap.value=h.gradientMap)}function u(x,h){x.metalness.value=h.metalness,h.metalnessMap&&(x.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,x.metalnessMapTransform)),x.roughness.value=h.roughness,h.roughnessMap&&(x.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,x.roughnessMapTransform)),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)}function p(x,h,y){x.ior.value=h.ior,h.diffuseRoughness>0&&(x.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),h.sheen>0&&(x.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),x.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(x.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,x.sheenColorMapTransform)),h.sheenRoughnessMap&&(x.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,x.sheenRoughnessMapTransform))),h.clearcoat>0&&(x.clearcoat.value=h.clearcoat,x.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(x.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,x.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(x.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Dn&&x.clearcoatNormalScale.value.negate())),h.dispersion>0&&(x.dispersion.value=h.dispersion),h.retroreflectivity>0&&(x.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(x.iridescence.value=h.iridescence,x.iridescenceIOR.value=h.iridescenceIOR,x.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(x.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,x.iridescenceMapTransform)),h.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),h.transmission>0&&(x.transmission.value=h.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(x.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,x.transmissionMapTransform)),x.thickness.value=h.thickness,h.thicknessMap&&(x.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=h.attenuationDistance,x.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(x.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(x.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=h.specularIntensity,x.specularColor.value.copy(h.specularColor),h.specularColorMap&&(x.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,x.specularColorMapTransform)),h.specularIntensityMap&&(x.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,h){h.matcap&&(x.matcap.value=h.matcap)}function M(x,h){let y=e.get(h).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function dv(n,e,t,i){let s={},r={};function a(y,T){let v=T.program;i.uniformBlockBinding(y,v,s[y.id])}function o(y,T){let v=s[y.id];v===void 0&&(g(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",x));let b=T.program;i.updateUBOMapping(y,b);let E=e.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let T=n.createBuffer(),v=y.__size,b=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,v,b),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],v=y.uniforms,b=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let E=0,d=v.length;E<d;E++){let S=v[E];if(Array.isArray(S))for(let F=0,C=S.length;F<C;F++)f(S[F],E,F,b);else f(S,E,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,T,v,b){if(u(y,T,v,b)===!0){let E=y.__offset,d=y.value;if(Array.isArray(d)){let S=0;for(let F=0;F<d.length;F++){let C=d[F],N=M(C,!0);m(C,y.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else m(d,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,y.__data)}}function m(y,T,v){typeof y=="number"||typeof y=="boolean"?T[v]=y:y.isMatrix3?(T[v]=y.elements[0],T[v+1]=y.elements[1],T[v+2]=y.elements[2],T[v+3]=0,T[v+4]=y.elements[3],T[v+5]=y.elements[4],T[v+6]=y.elements[5],T[v+7]=0,T[v+8]=y.elements[6],T[v+9]=y.elements[7],T[v+10]=y.elements[8],T[v+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-v),v):y.toArray(T,v)}function u(y,T,v,b){let E=y.value,d=T+"_"+v;if(Array.isArray(E)){b[d]===void 0&&(b[d]=[]);let S=b[d],F=!1;for(let C=0;C<E.length;C++)p(E[C],S,C)===!0&&(F=!0);return F}return p(E,b,d)}function p(y,T,v){if(T[v]===void 0)return typeof y=="number"||typeof y=="boolean"?T[v]=y:ArrayBuffer.isView(y)?T[v]=y.slice():T[v]=y.clone(),!0;{let b=T[v];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return T[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function g(y){let T=y.uniforms,v=0,b=16;for(let d=0,S=T.length;d<S;d++){let F=Array.isArray(T[d])?T[d]:[T[d]];for(let C=0,N=F.length;C<N;C++){let D=F[C],I=Array.isArray(D.value)?D.value:[D.value],B=Array.isArray(T[d])||Array.isArray(D.value),G=v;for(let Q=0,ae=I.length;Q<ae;Q++){let se=I[Q],ue=M(se,B),Ee=v%b,Ae=Ee%ue.boundary,qe=Ee+Ae;v+=Ae,qe!==0&&b-qe<ue.storage&&(v+=b-qe),Q===0&&(G=v),v+=ue.storage}let j=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new j((v-G)/Float32Array.BYTES_PER_ELEMENT),D.__offset=G}}let E=v%b;return E>0&&(v+=b-E),y.__size=v,y.__cache={},this}function M(y,T){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):mt("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function x(y){let T=y.target;T.removeEventListener("dispose",x),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function h(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:h}}var pv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function mv(){return Wi===null&&(Wi=new ja(pv,16,16,Ns,Mn),Wi.name="DFG_LUT",Wi.minFilter=Qn,Wi.magFilter=Qn,Wi.wrapS=Di,Wi.wrapT=Di,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var ch=class{constructor(e={}){let{canvas:t=Od(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:p=ii}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let M=p,x=new Set([Tc,Ec,bc]),h=new Set([ii,Ai,aa,dr,yc,Mc]),y=new Uint32Array(4),T=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,E=null,d=[],S=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,D=null,I=null,B=null,G=null;this._outputColorSpace=fn;let j=0,Q=0,ae=null,se=-1,ue=null,Ee=new en,Ae=new en,qe=null,fe=new ze(0),we=0,Ne=t.width,Ze=t.height,Be=1,nt=null,Ct=null,H=new en(0,0,Ne,Ze),W=new en(0,0,Ne,Ze),me=!1,ee=new Ts,J=new $l,k=!1,ne=!1,X=new Ot,te=new V,oe=new en,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function it(){return ae===null?Be:1}let $=i;function $t(_,R){return t.getContext(_,R)}let Rt,Kt,Fe,sn,Ye,$e,L,A,le,Ie,he,He,Ge,ve,Se,ke,st,Y,ye,Te,Ue,Ve,We;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Tt,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",Xe,!1),$===null){let R="webgl2";if($=$t(R,_),$===null)throw $t(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}gt()}catch(_){throw t.removeEventListener("webglcontextlost",Tt,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),_t("WebGLRenderer: "+_.message),_}function gt(){Rt=new w_($),Rt.init(),Ue=new lv($,Rt),Kt=new m_($,Rt,e,Ue),Fe=new av($,Rt),Kt.reversedDepthBuffer&&u&&Fe.buffers.depth.setReversed(!0),I=$.createFramebuffer(),B=$.createFramebuffer(),G=$.createFramebuffer(),sn=new C_($),Ye=new q1,$e=new ov($,Rt,Fe,Ye,Kt,Ue,sn),L=new T_(C),A=new Rm($),Ve=new d_($,A),le=new A_($,A,sn,Ve),Ie=new P_($,le,A,Ve,sn),Y=new I_($,Kt,$e),Se=new g_(Ye),he=new X1(C,L,Rt,Kt,Ve,Se),He=new fv(C,Ye),Ge=new Z1,ve=new ev(Rt),st=new f_(C,L,Fe,Ie,g,l),ke=new rv(C,Ie,Kt),We=new dv($,sn,Kt,Fe),ye=new p_($,Rt,sn),Te=new R_($,Rt,sn),sn.programs=he.programs,C.capabilities=Kt,C.extensions=Rt,C.properties=Ye,C.renderLists=Ge,C.shadowMap=ke,C.state=Fe,C.info=sn}M!==ii&&(F=new D_(M,t.width,t.height,o,s,r));let Re=new Ju(C,$);this.xr=Re,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let _=Rt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Rt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Be},this.setPixelRatio=function(_){_===void 0||_===Be||(Be=_,this.setSize(Ne,Ze,!1))},this.getSize=function(_){return _.set(Ne,Ze)},this.setSize=function(_,R,P=!0){if(Re.isPresenting){mt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=_,Ze=R,t.width=Math.floor(_*Be),t.height=Math.floor(R*Be),P===!0&&(t.style.width=_+"px",t.style.height=R+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,_,R)},this.getDrawingBufferSize=function(_){return _.set(Ne*Be,Ze*Be).floor()},this.setDrawingBufferSize=function(_,R,P){Ne=_,Ze=R,Be=P,t.width=Math.floor(_*P),t.height=Math.floor(R*P),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,_,R)},this.setEffects=function(_){if(M===ii){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let R=0;R<_.length;R++)if(_[R].isOutputPass===!0){mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(Ee)},this.getViewport=function(_){return _.copy(H)},this.setViewport=function(_,R,P,O){_.isVector4?H.set(_.x,_.y,_.z,_.w):H.set(_,R,P,O),Fe.viewport(Ee.copy(H).multiplyScalar(it()).round())},this.getScissor=function(_){return _.copy(W)},this.setScissor=function(_,R,P,O){_.isVector4?W.set(_.x,_.y,_.z,_.w):W.set(_,R,P,O),Fe.scissor(Ae.copy(W).multiplyScalar(it()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(_){Fe.setScissorTest(me=_)},this.setOpaqueSort=function(_){nt=_},this.setTransparentSort=function(_){Ct=_},this.getClearColor=function(_){return _.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(_=!0,R=!0,P=!0){let O=0;if(_){let q=!1;if(ae!==null){let pe=ae.texture.format;q=x.has(pe)}if(q){let pe=ae.texture.type,de=h.has(pe),xe=st.getClearColor(),Me=st.getClearAlpha(),Je=xe.r,ot=xe.g,ut=xe.b;de?(y[0]=Je,y[1]=ot,y[2]=ut,y[3]=Me,$.clearBufferuiv($.COLOR,0,y)):(T[0]=Je,T[1]=ot,T[2]=ut,T[3]=Me,$.clearBufferiv($.COLOR,0,T))}else O|=$.COLOR_BUFFER_BIT}R&&(O|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),P&&(O|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&$.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),D=_},this.dispose=function(){t.removeEventListener("webglcontextlost",Tt,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),F!==null&&F.dispose(),st.dispose(),Ge.dispose(),ve.dispose(),$e.dispose(),Ye.dispose(),L.dispose(),Ie.dispose(),le.dispose(),Ve.dispose(),We.dispose(),he.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",ba),Re.removeEventListener("sessionend",Ea),$n.stop()};function Tt(_){_.preventDefault(),Ya("WebGLRenderer: Context Lost."),N=!0}function at(){Ya("WebGLRenderer: Context Restored."),N=!1;let _=sn.autoReset,R=ke.enabled,P=ke.autoUpdate,O=ke.needsUpdate,q=ke.type;gt(),sn.autoReset=_,ke.enabled=R,ke.autoUpdate=P,ke.needsUpdate=O,ke.type=q}function Xe(_){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function wt(_){let R=_.target;R.removeEventListener("dispose",wt),un(R)}function un(_){Jn(_),Ye.remove(_)}function Jn(_){let R=Ye.get(_).programs;R!==void 0&&(R.forEach(function(P){he.releaseProgram(P)}),(_.isShaderMaterial||_.isNodeMaterial)&&he.releaseShaderCache(_))}this.renderBufferDirect=function(_,R,P,O,q,pe){R===null&&(R=_e);let de=q.isMesh&&q.matrixWorld.determinantAffine()<0,xe=z(_,R,P,O,q);Fe.setMaterial(O,de);let Me=P.index,Je=1;if(O.wireframe===!0){if(Me=le.getWireframeAttribute(P),Me===void 0)return;Je=2}let ot=P.drawRange,ut=P.attributes.position,tt=ot.start*Je,ft=(ot.start+ot.count)*Je;pe!==null&&(tt=Math.max(tt,pe.start*Je),ft=Math.min(ft,(pe.start+pe.count)*Je)),Me!==null?(tt=Math.max(tt,0),ft=Math.min(ft,Me.count)):ut!=null&&(tt=Math.max(tt,0),ft=Math.min(ft,ut.count));let Jt=ft-tt;if(Jt<0||Jt===1/0)return;Ve.setup(q,O,xe,P,Me);let Nt,kt=ye;if(Me!==null&&(Nt=A.get(Me),kt=Te,kt.setIndex(Nt)),q.isMesh)O.wireframe===!0?(Fe.setLineWidth(O.wireframeLinewidth*it()),kt.setMode($.LINES)):kt.setMode($.TRIANGLES);else if(q.isLine){let re=O.linewidth;re===void 0&&(re=1),Fe.setLineWidth(re*it()),q.isLineSegments?kt.setMode($.LINES):q.isLineLoop?kt.setMode($.LINE_LOOP):kt.setMode($.LINE_STRIP)}else q.isPoints?kt.setMode($.POINTS):q.isSprite&&kt.setMode($.TRIANGLES);if(q.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))kt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let re=q._multiDrawStarts,ie=q._multiDrawCounts,ge=q._multiDrawCount,Le=Me?A.get(Me).bytesPerElement:1,rt=Ye.get(O).currentProgram.getUniforms();for(let et=0;et<ge;et++)rt.setValue($,"_gl_DrawID",et),kt.render(re[et]/Le,ie[et])}else if(q.isInstancedMesh)kt.renderInstances(tt,Jt,q.count);else if(P.isInstancedBufferGeometry){let re=P._maxInstanceCount!==void 0?P._maxInstanceCount:1/0,ie=Math.min(P.instanceCount,re);kt.renderInstances(tt,Jt,ie)}else kt.render(tt,Jt)};function ri(_,R,P,O){D!==null&&_.isNodeMaterial&&D.setObject(O,_),k===!0&&Se.setState(_,P,!1),_.transparent===!0&&_.side===Vt&&_.forceSinglePass===!1?(_.side=Dn,_.needsUpdate=!0,Ys(_,R,O),_.side=Ls,_.needsUpdate=!0,Ys(_,R,O),_.side=Vt):Ys(_,R,O)}this.compile=function(_,R,P=null){P===null&&(P=_),D!==null&&D.renderStart(_,R,P),E=ve.get(P),E.init(R),S.push(E),P.traverseVisible(function(q){q.isLight&&q.layers.test(R.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),_!==P&&_.traverseVisible(function(q){q.isLight&&q.layers.test(R.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),ne=this.localClippingEnabled,k=Se.init(this.clippingPlanes,ne),k===!0&&Se.setGlobalState(this.clippingPlanes,R),D!==null&&ke.render(E.state.shadowsArray,P,R);let O=new Set;return _.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let pe=q.material;if(pe)if(Array.isArray(pe))for(let de=0;de<pe.length;de++){let xe=pe[de];ri(xe,P,R,q),O.add(xe)}else ri(pe,P,R,q),O.add(pe)}),E=S.pop(),D!==null&&D.renderEnd(),O},this.compileAsync=function(_,R,P=null){let O=this.compile(_,R,P);return new Promise(q=>{function pe(){if(O.forEach(function(de){let Me=Ye.get(de).currentProgram;(Me===void 0||Me.isReady())&&O.delete(de)}),O.size===0){q(_);return}setTimeout(pe,10)}Rt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Sa=null;function Th(_){Sa&&Sa(_)}function ba(){$n.stop()}function Ea(){$n.start()}let $n=new gp;$n.setAnimationLoop(Th),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(_){Sa=_,Re.setAnimationLoop(_),_===null?$n.stop():$n.start()},Re.addEventListener("sessionstart",ba),Re.addEventListener("sessionend",Ea),this.render=function(_,R){if(R!==void 0&&R.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;D!==null&&D.renderStart(_,R);let P=Re.enabled===!0&&Re.isPresenting===!0,O=F!==null&&(ae===null||P)&&F.begin(C,ae);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(R),R=Re.getCamera()),_.isScene===!0&&_.onBeforeRender(C,_,R,ae),E=ve.get(_,S.length),E.init(R),E.state.textureUnits=$e.getTextureUnits(),S.push(E),X.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?J.setFromArrayCamera(R):ee.setFromProjectionMatrix(X,mi,R.reversedDepth),ne=this.localClippingEnabled,k=Se.init(this.clippingPlanes,ne),b=Ge.get(_,d.length),b.init(),d.push(b),this.info.render.frame++,Re.enabled===!0&&Re.isPresenting===!0){let de=C.xr.getDepthSensingMesh();de!==null&&yr(de,R,-1/0,C.sortObjects)}yr(_,R,0,C.sortObjects),b.finish(),D!==null&&D.updateLights(E.state.lightsArray),C.sortObjects===!0&&b.sort(nt,Ct),De=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,De&&st.addToRenderList(b,_),this.info.autoReset===!0&&this.info.reset(),k===!0&&Se.beginShadows();let q=E.state.shadowsArray;if(ke.render(q,_,R),k===!0&&Se.endShadows(),(O&&F.hasRenderPass())===!1){let de=b.opaque,xe=b.transmissive;if(E.setupLights(),R.isArrayCamera){let Me=R.cameras;if(xe.length>0)for(let Je=0,ot=Me.length;Je<ot;Je++){let ut=Me[Je];el(de,xe,_,ut)}De&&st.render(_);for(let Je=0,ot=Me.length;Je<ot;Je++){let ut=Me[Je];Ta(b,_,ut,ut.viewport)}}else xe.length>0&&el(de,xe,_,R),De&&st.render(_),Ta(b,_,R)}ae!==null&&Q===0&&($e.updateMultisampleRenderTarget(ae),$e.updateRenderTargetMipmap(ae)),O&&F.end(C),_.isScene===!0&&_.onAfterRender(C,_,R),Ve.resetDefaultState(),se=-1,ue=null,S.pop(),S.length>0?(E=S[S.length-1],$e.setTextureUnits(E.state.textureUnits),k===!0&&Se.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,d.pop(),d.length>0?b=d[d.length-1]:b=null,D!==null&&D.renderEnd()};function yr(_,R,P,O){if(_.visible===!1)return;if(_.layers.test(R.layers)){if(_.isGroup)P=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(R);else if(_.isLight)E.pushLight(_),_.castShadow&&E.pushShadow(_);else if(_.isSprite){let de=R.isArrayCamera?J:ee;if(!_.frustumCulled||_.intersectsFrustum(de)){O&&oe.setFromMatrixPosition(_.matrixWorld).applyMatrix4(X);let xe=Ie.update(_),Me=_.material;Me.visible&&b.push(_,xe,Me,P,oe.z,null,R)}}else if(_.isMesh||_.isLine||_.isPoints){let de=R.isArrayCamera?J:ee;if(!_.frustumCulled||_.intersectsFrustum(de)){let xe=Ie.update(_),Me=_.material;if(O&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),oe.copy(_.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),oe.copy(xe.boundingSphere.center)),oe.applyMatrix4(_.matrixWorld).applyMatrix4(X)),Array.isArray(Me)){let Je=xe.groups;for(let ot=0,ut=Je.length;ot<ut;ot++){let tt=Je[ot],ft=Me[tt.materialIndex];ft&&ft.visible&&b.push(_,xe,ft,P,oe.z,tt,R)}}else Me.visible&&b.push(_,xe,Me,P,oe.z,null,R)}}}let pe=_.children;for(let de=0,xe=pe.length;de<xe;de++)yr(pe[de],R,P,O)}function Ta(_,R,P,O){let{opaque:q,transmissive:pe,transparent:de}=_;E.setupLightsView(P),k===!0&&Se.setGlobalState(C.clippingPlanes,P),O&&Fe.viewport(Ee.copy(O)),q.length>0&&Mr(q,R,P),pe.length>0&&Mr(pe,R,P),de.length>0&&Mr(de,R,P),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function el(_,R,P,O){if((P.isScene===!0?P.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[O.id]===void 0){let tt=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[O.id]=new xn(1,1,{generateMipmaps:!0,type:tt?Mn:ii,minFilter:fr,samples:Math.max(4,Kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ut.workingColorSpace})}let pe=E.state.transmissionRenderTarget[O.id],de=O.viewport||Ee;pe.setSize(de.z*C.transmissionResolutionScale,de.w*C.transmissionResolutionScale);let xe=C.getRenderTarget(),Me=C.getActiveCubeFace(),Je=C.getActiveMipmapLevel();C.setRenderTarget(pe),C.getClearColor(fe),we=C.getClearAlpha(),we<1&&C.setClearColor(16777215,.5),C.clear(),De&&st.render(P);let ot=C.toneMapping;C.toneMapping=Gi;let ut=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),E.setupLightsView(O),k===!0&&Se.setGlobalState(C.clippingPlanes,O),Mr(_,P,O),$e.updateMultisampleRenderTarget(pe),$e.updateRenderTargetMipmap(pe),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let ft=0,Jt=R.length;ft<Jt;ft++){let Nt=R[ft],{object:kt,geometry:re,material:ie,group:ge}=Nt;if(ie.side===Vt&&kt.layers.test(O.layers)){let Le=ie.side;ie.side=Dn,ie.needsUpdate=!0,wa(kt,P,O,re,ie,ge),ie.side=Le,ie.needsUpdate=!0,tt=!0}}tt===!0&&($e.updateMultisampleRenderTarget(pe),$e.updateRenderTargetMipmap(pe))}C.setRenderTarget(xe,Me,Je),C.setClearColor(fe,we),ut!==void 0&&(O.viewport=ut),C.toneMapping=ot}function Mr(_,R,P){let O=R.isScene===!0?R.overrideMaterial:null;for(let q=0,pe=_.length;q<pe;q++){let de=_[q],{object:xe,geometry:Me,group:Je}=de,ot=de.material;ot.allowOverride===!0&&O!==null&&(ot=O),xe.layers.test(P.layers)&&wa(xe,R,P,Me,ot,Je)}}function wa(_,R,P,O,q,pe){D!==null&&q.isNodeMaterial&&D.setObject(_,q),_.onBeforeRender(C,R,P,O,q,pe),_.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),q.onBeforeRender(C,R,P,O,_,pe),q.transparent===!0&&q.side===Vt&&q.forceSinglePass===!1?(q.side=Dn,q.needsUpdate=!0,C.renderBufferDirect(P,R,O,q,_,pe),q.side=Ls,q.needsUpdate=!0,C.renderBufferDirect(P,R,O,q,_,pe),q.side=Vt):C.renderBufferDirect(P,R,O,q,_,pe),_.onAfterRender(C,R,P,O,q,pe)}function Aa(_){let R=0;for(let P of _)P.texture!==null&&R++;return R}function Ys(_,R,P){R.isScene!==!0&&(R=_e);let O=Ye.get(_),q=E.state.lights,pe=E.state.shadowsArray,de=q.state.version,xe=he.getParameters(_,q.state,pe,R,P,E.state.lightProbeGridArray),Me=he.getProgramCacheKey(xe),Je=O.programs;O.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,O.fog=R.fog;let ot=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;O.envMap=L.get(_.envMap||O.environment,ot),O.envMapRotation=O.environment!==null&&_.envMap===null?R.environmentRotation:_.envMapRotation,Je===void 0&&(_.addEventListener("dispose",wt),Je=new Map,O.programs=Je,O.programVariants=new Map);let ut=Je.get(Me);if(ut!==void 0){if(O.currentProgram===ut&&O.lightsStateVersion===de)return U(_,xe),ut}else xe.uniforms=he.getUniforms(_),D!==null&&_.isNodeMaterial&&D.build(_,P,xe),_.onBeforeCompile(xe,C),ut=he.acquireProgram(xe,Me),Je.set(Me,ut),O.uniforms=xe.uniforms;let tt=O.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(tt.clippingPlanes=Se.uniform),U(_,xe),O.needsLights=ce(_),O.lightsStateVersion=de,O.needsLights&&(tt.ambientLightColor.value=q.state.ambient,tt.sunLights.value=q.state.sun,tt.sunLightShadows.value=q.state.sunShadow,tt.directionalLights.value=q.state.directional,tt.directionalLightShadows.value=q.state.directionalShadow,tt.spotLights.value=q.state.spot,tt.spotLightShadows.value=q.state.spotShadow,tt.rectAreaLights.value=q.state.rectArea,tt.ltc_1.value=q.state.rectAreaLTC1,tt.ltc_2.value=q.state.rectAreaLTC2,tt.pointLights.value=q.state.point,tt.pointLightShadows.value=q.state.pointShadow,tt.hemisphereLights.value=q.state.hemi,tt.sunShadowMatrix.value=q.state.sunShadowMatrix,tt.sunShadowCascade.value=q.state.sunShadowCascade,tt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,tt.spotLightMatrix.value=q.state.spotLightMatrix,tt.spotLightMap.value=q.state.spotLightMap,tt.pointShadowMatrix.value=q.state.pointShadowMatrix),O.numLightProbeGrids=Aa(E.state.lightProbeGridArray),O.currentProgram=ut,O.uniformsList=null,ut}function wh(_,R,P,O,q){let pe=Ye.get(_),de=pe.currentProgram.id+","+O+","+q,xe=pe.programVariants.get(de);return xe===void 0?(xe=Ys(_,R,P),pe.programVariants.set(de,xe)):(pe.currentProgram=xe,pe.uniformsList=null,pe.outputColorSpace=O,pe.toneMapping=q),xe}function w(_){if(_.uniformsList===null){let R=_.currentProgram.getUniforms();_.uniformsList=oa.seqWithValue(R.seq,_.uniforms)}return _.uniformsList}function U(_,R){let P=Ye.get(_);P.outputColorSpace=R.outputColorSpace,P.batching=R.batching,P.batchingColor=R.batchingColor,P.instancing=R.instancing,P.instancingColor=R.instancingColor,P.instancingMorph=R.instancingMorph,P.skinning=R.skinning,P.morphTargets=R.morphTargets,P.morphNormals=R.morphNormals,P.morphColors=R.morphColors,P.morphTargetsCount=R.morphTargetsCount,P.numClippingPlanes=R.numClippingPlanes,P.numIntersection=R.numClipIntersection,P.vertexAlphas=R.vertexAlphas,P.vertexTangents=R.vertexTangents,P.toneMapping=R.toneMapping}function z(_,R,P,O,q){R.isScene!==!0&&(R=_e),$e.resetTextureUnits();let pe=R.fog,de=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?R.environment:null,xe=ae===null?C.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Ut.workingColorSpace,Me=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Je=L.get(O.envMap||de,Me),ot=O.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,ut=!!P.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),tt=!!P.morphAttributes.position,ft=!!P.morphAttributes.normal,Jt=!!P.morphAttributes.color,Nt=Gi;O.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Nt=C.toneMapping);let kt=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,re=kt!==void 0?kt.length:0,ie=Ye.get(O),ge=E.state.lights;if(k===!0&&(ne===!0||_!==ue)){let zt=_===ue&&O.id===se;Se.setState(O,_,zt)}let Le=!1,rt=!1;O.version===ie.__version?ie.needsLights&&ie.lightsStateVersion!==ge.state.version||q.isBatchedMesh&&ie.batching===!1||!q.isBatchedMesh&&ie.batching===!0||q.isBatchedMesh&&ie.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&ie.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&ie.instancing===!1||!q.isInstancedMesh&&ie.instancing===!0||q.isSkinnedMesh&&ie.skinning===!1||!q.isSkinnedMesh&&ie.skinning===!0||q.isInstancedMesh&&ie.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ie.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ie.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ie.instancingMorph===!1&&q.morphTexture!==null||ie.envMap!==Je||O.fog===!0&&ie.fog!==pe||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==Se.numPlanes||ie.numIntersection!==Se.numIntersection)||ie.vertexAlphas!==ot||ie.vertexTangents!==ut||ie.morphTargets!==tt||ie.morphNormals!==ft||ie.morphColors!==Jt||ie.morphTargetsCount!==re||ie.numLightProbeGrids!==Aa(E.state.lightProbeGridArray)?Le=!0:(ie.outputColorSpace!==xe||ie.toneMapping!==Nt)&&(rt=!0):(Le=!0,ie.__version=O.version);let et=ie.currentProgram;(Le===!0||rt===!0)&&(et=rt===!0?wh(O,R,q,xe,Nt):Ys(O,R,q),D&&O.isNodeMaterial&&D.onUpdateProgram(O,et,ie));let Mt=!1,vt=!1,At=!1,xt=et.getUniforms(),Dt=ie.uniforms;if(Fe.useProgram(et.program)&&(Mt=!0,vt=!0,At=!0),O.id!==se&&(se=O.id,vt=!0),Mt||ue!==_){Fe.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),xt.setValue($,"projectionMatrix",_.projectionMatrix),xt.setValue($,"viewMatrix",_.matrixWorldInverse);let ct=xt.map.cameraPosition;ct!==void 0&&ct.setValue($,te.setFromMatrixPosition(_.matrixWorld)),Kt.logarithmicDepthBuffer&&xt.setValue($,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&xt.setValue($,"isOrthographic",_.isOrthographicCamera===!0),ue!==_&&(ue=_,vt=!0,At=!0)}if(ie.needsLights&&(ge.state.sunShadowMap.length>0&&xt.setValue($,"sunShadowMap",ge.state.sunShadowMap,$e),ge.state.directionalShadowMap.length>0&&xt.setValue($,"directionalShadowMap",ge.state.directionalShadowMap,$e),ge.state.spotShadowMap.length>0&&xt.setValue($,"spotShadowMap",ge.state.spotShadowMap,$e),ge.state.pointShadowMap.length>0&&xt.setValue($,"pointShadowMap",ge.state.pointShadowMap,$e)),q.isSkinnedMesh){xt.setOptional($,q,"bindMatrix"),xt.setOptional($,q,"bindMatrixInverse");let zt=q.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),xt.setValue($,"boneTexture",zt.boneTexture,$e))}q.isBatchedMesh&&(xt.setOptional($,q,"batchingTexture"),xt.setValue($,"batchingTexture",q._matricesTexture,$e),xt.setOptional($,q,"batchingIdTexture"),xt.setValue($,"batchingIdTexture",q._indirectTexture,$e),xt.setOptional($,q,"batchingColorTexture"),q._colorsTexture!==null&&xt.setValue($,"batchingColorTexture",q._colorsTexture,$e));let pn=P.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&Y.update(q,P,et),(vt||ie.receiveShadow!==q.receiveShadow)&&(ie.receiveShadow=q.receiveShadow,xt.setValue($,"receiveShadow",q.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&R.environment!==null&&(Dt.envMapIntensity.value=R.environmentIntensity),Dt.dfgLUT!==void 0&&(Dt.dfgLUT.value=mv()),vt){if(xt.setValue($,"toneMappingExposure",C.toneMappingExposure),ie.needsLights&&Z(Dt,At),pe&&O.fog===!0&&He.refreshFogUniforms(Dt,pe),He.refreshMaterialUniforms(Dt,O,Be,Ze,E.state.transmissionRenderTarget[_.id]),ie.needsLights&&ie.numLightProbeGrids>0){let zt=v,ct=0;for(let Et of E.state.lightProbeGridArray)Et.texture!==null&&(zt.textures[ct]=Et.texture,zt.min[ct]=Et.boundingBox.min,zt.max[ct]=Et.boundingBox.max,zt.resolution[ct]=Et.resolution,zt.intensity[ct]=Et.intensity,ct++);for(let Et in zt)zt[Et].length=ct;Dt.probesSH.value=zt.textures,Dt.probesMin.value=zt.min,Dt.probesMax.value=zt.max,Dt.probesResolution.value=zt.resolution,Dt.probesIntensity.value=zt.intensity}oa.upload($,w(ie),Dt,$e)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(oa.upload($,w(ie),Dt,$e),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&xt.setValue($,"center",q.center),xt.setValue($,"modelViewMatrix",q.modelViewMatrix),xt.setValue($,"normalMatrix",q.normalMatrix),xt.setValue($,"modelMatrix",q.matrixWorld),O.uniformsGroups!==void 0){let zt=O.uniformsGroups;for(let ct=0,Et=zt.length;ct<Et;ct++){let Sn=zt[ct];We.update(Sn,et),We.bind(Sn,et)}}return et}function Z(_,R){_.ambientLightColor.needsUpdate=R,_.sunLights.needsUpdate=R,_.sunLightShadows.needsUpdate=R,_.directionalLights.needsUpdate=R,_.directionalLightShadows.needsUpdate=R,_.pointLights.needsUpdate=R,_.pointLightShadows.needsUpdate=R,_.spotLights.needsUpdate=R,_.spotLightShadows.needsUpdate=R,_.rectAreaLights.needsUpdate=R,_.hemisphereLights.needsUpdate=R}function ce(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(_,R,P){let O=Ye.get(_);O.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Ye.get(_.texture).__webglTexture=R,Ye.get(_.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:P,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,R){let P=Ye.get(_);P.__webglFramebuffer=R,P.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(_,R=0,P=0){ae=_,j=R,Q=P;let O=null,q=!1,pe=!1;if(_){let xe=Ye.get(_);if(xe.__useDefaultFramebuffer!==void 0){Fe.bindFramebuffer($.FRAMEBUFFER,xe.__webglFramebuffer),Ee.copy(_.viewport),Ae.copy(_.scissor),qe=_.scissorTest,Fe.viewport(Ee),Fe.scissor(Ae),Fe.setScissorTest(qe),se=-1;return}else if(xe.__webglFramebuffer===void 0)$e.setupRenderTarget(_);else if(xe.__hasExternalTextures)$e.rebindTextures(_,Ye.get(_.texture).__webglTexture,Ye.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let ot=_.depthTexture;if(xe.__boundDepthTexture!==ot){if(ot!==null&&Ye.has(ot)&&(_.width!==ot.image.width||_.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(_)}}let Me=_.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(pe=!0);let Je=Ye.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Je[R])?O=Je[R][P]:O=Je[R],q=!0):_.samples>0&&$e.useMultisampledRTT(_)===!1?O=Ye.get(_).__webglMultisampledFramebuffer:Array.isArray(Je)?O=Je[P]:O=Je,Ee.copy(_.viewport),Ae.copy(_.scissor),qe=_.scissorTest}else Ee.copy(H).multiplyScalar(Be).round(),Ae.copy(W).multiplyScalar(Be).round(),qe=me;if(P!==0&&(O=I),Fe.bindFramebuffer($.FRAMEBUFFER,O)&&Fe.drawBuffers(_,O),Fe.viewport(Ee),Fe.scissor(Ae),Fe.setScissorTest(qe),q){let xe=Ye.get(_.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+R,xe.__webglTexture,P)}else if(pe){let xe=R;for(let Me=0;Me<_.textures.length;Me++){let Je=Ye.get(_.textures[Me]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Me,Je.__webglTexture,P,xe)}}else if(_!==null&&P!==0){let xe=Ye.get(_.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,xe.__webglTexture,P)}se=-1};function K(_){let R=Ye.get(_);return(R.__readFormat!==_.format||R.__readType!==_.type)&&(R.__readFormat=_.format,R.__readType=_.type,R.__formatReadable=Kt.textureFormatReadable(_.format),R.__typeReadable=Kt.textureTypeReadable(_.type)),R}this.readRenderTargetPixels=function(_,R,P,O,q,pe,de,xe=0){if(!(_&&_.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ye.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&de!==void 0&&(Me=Me[de]),Array.isArray(Me)&&(Me=Me[0]),Me){let Je=Fe.getBoundFramebuffer($.READ_FRAMEBUFFER);Fe.bindFramebuffer($.READ_FRAMEBUFFER,Me);try{let ot=_.textures[xe],ut=ot.format,tt=ot.type;_.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+xe);let ft=K(ot);if(ft.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=_.width-O&&P>=0&&P<=_.height-q&&$.readPixels(R,P,O,q,Ue.convert(ut),Ue.convert(tt),pe)}finally{Fe.bindFramebuffer($.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(_,R,P,O,q,pe,de,xe=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ye.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&de!==void 0&&(Me=Me[de]),Array.isArray(Me)&&(Me=Me[0]),Me)if(R>=0&&R<=_.width-O&&P>=0&&P<=_.height-q){let Je=Fe.getBoundFramebuffer($.READ_FRAMEBUFFER);Fe.bindFramebuffer($.READ_FRAMEBUFFER,Me);let ot=_.textures[xe],ut=ot.format,tt=ot.type;_.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+xe);let ft=K(ot);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Jt),$.bufferData($.PIXEL_PACK_BUFFER,pe.byteLength,$.STREAM_READ),$.readPixels(R,P,O,q,Ue.convert(ut),Ue.convert(tt),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null),Fe.bindFramebuffer($.READ_FRAMEBUFFER,Je);let Nt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Hd($,Nt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Jt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,pe),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(Jt),$.deleteSync(Nt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,R=null,P=0){let O=Math.pow(2,-P),q=Math.floor(_.image.width*O),pe=Math.floor(_.image.height*O),de=R!==null?R.x:0,xe=R!==null?R.y:0;$e.setTexture2D(_,0),Fe.activeTexture($.TEXTURE0),$.copyTexSubImage2D($.TEXTURE_2D,P,0,0,de,xe,q,pe),Fe.unbindTexture()},this.copyTextureToTexture=function(_,R,P=null,O=null,q=0,pe=0){let de,xe,Me,Je,ot,ut,tt,ft,Jt,Nt=_.isCompressedTexture?_.mipmaps[pe]:_.image;if(P!==null)de=P.max.x-P.min.x,xe=P.max.y-P.min.y,Me=P.isBox3?P.max.z-P.min.z:1,Je=P.min.x,ot=P.min.y,ut=P.isBox3?P.min.z:0;else{let xt=Math.pow(2,-q);de=Math.floor(_.width*xt),xe=Math.floor(_.height*xt),_.isDataArrayTexture?Me=Nt.depth:_.isData3DTexture?Me=Math.floor(Nt.depth*xt):Me=1,Je=0,ot=0,ut=0}O!==null?(tt=O.x,ft=O.y,Jt=O.z):(tt=0,ft=0,Jt=0);let kt=Ue.convert(R.format),re=Ue.convert(R.type),ie;R.isData3DTexture?($e.setTexture3D(R,0),ie=$.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?($e.setTexture2DArray(R,0),ie=$.TEXTURE_2D_ARRAY):($e.setTexture2D(R,0),ie=$.TEXTURE_2D),Fe.activeTexture($.TEXTURE0),Fe.pixelStorei($.UNPACK_FLIP_Y_WEBGL,R.flipY),Fe.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),Fe.pixelStorei($.UNPACK_ALIGNMENT,R.unpackAlignment);let ge=Fe.getParameter($.UNPACK_ROW_LENGTH),Le=Fe.getParameter($.UNPACK_IMAGE_HEIGHT),rt=Fe.getParameter($.UNPACK_SKIP_PIXELS),et=Fe.getParameter($.UNPACK_SKIP_ROWS),Mt=Fe.getParameter($.UNPACK_SKIP_IMAGES);Fe.pixelStorei($.UNPACK_ROW_LENGTH,Nt.width),Fe.pixelStorei($.UNPACK_IMAGE_HEIGHT,Nt.height),Fe.pixelStorei($.UNPACK_SKIP_PIXELS,Je),Fe.pixelStorei($.UNPACK_SKIP_ROWS,ot),Fe.pixelStorei($.UNPACK_SKIP_IMAGES,ut);let vt=_.isDataArrayTexture||_.isData3DTexture,At=R.isDataArrayTexture||R.isData3DTexture;if(_.isDepthTexture){let xt=Ye.get(_),Dt=Ye.get(R),pn=Ye.get(xt.__renderTarget),zt=Ye.get(Dt.__renderTarget);Fe.bindFramebuffer($.READ_FRAMEBUFFER,pn.__webglFramebuffer),Fe.bindFramebuffer($.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let ct=0;ct<Me;ct++)vt&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ye.get(_).__webglTexture,q,ut+ct),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ye.get(R).__webglTexture,pe,Jt+ct)),$.blitFramebuffer(Je,ot,Je+de,ot+xe,tt,ft,tt+de,ft+xe,$.DEPTH_BUFFER_BIT,$.NEAREST);Fe.bindFramebuffer($.READ_FRAMEBUFFER,null),Fe.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(q!==0||_.isRenderTargetTexture||Ye.has(_)){let xt=Ye.get(_),Dt=Ye.get(R);Fe.bindFramebuffer($.READ_FRAMEBUFFER,B),Fe.bindFramebuffer($.DRAW_FRAMEBUFFER,G);for(let pn=0;pn<Me;pn++)vt?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,xt.__webglTexture,q,ut+pn):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,xt.__webglTexture,q),At?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Dt.__webglTexture,pe,Jt+pn):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Dt.__webglTexture,pe),q!==0?$.blitFramebuffer(Je,ot,Je+de,ot+xe,tt,ft,tt+de,ft+xe,$.COLOR_BUFFER_BIT,$.NEAREST):At?$.copyTexSubImage3D(ie,pe,tt,ft,Jt+pn,Je,ot,de,xe):$.copyTexSubImage2D(ie,pe,tt,ft,Je,ot,de,xe);Fe.bindFramebuffer($.READ_FRAMEBUFFER,null),Fe.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else At?_.isDataTexture||_.isData3DTexture?$.texSubImage3D(ie,pe,tt,ft,Jt,de,xe,Me,kt,re,Nt.data):R.isCompressedArrayTexture?$.compressedTexSubImage3D(ie,pe,tt,ft,Jt,Nt.width,Nt.height,Me,kt,Nt.data):$.texSubImage3D(ie,pe,tt,ft,Jt,de,xe,Me,kt,re,Nt):_.isDataTexture?$.texSubImage2D($.TEXTURE_2D,pe,tt,ft,de,xe,kt,re,Nt.data):_.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,pe,tt,ft,Nt.width,Nt.height,kt,Nt.data):$.texSubImage2D($.TEXTURE_2D,pe,tt,ft,de,xe,kt,re,Nt);Fe.pixelStorei($.UNPACK_ROW_LENGTH,ge),Fe.pixelStorei($.UNPACK_IMAGE_HEIGHT,Le),Fe.pixelStorei($.UNPACK_SKIP_PIXELS,rt),Fe.pixelStorei($.UNPACK_SKIP_ROWS,et),Fe.pixelStorei($.UNPACK_SKIP_IMAGES,Mt),pe===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&$.generateMipmap(ie),Fe.unbindTexture()},this.initRenderTarget=function(_){Ye.get(_).__webglFramebuffer===void 0&&$e.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?$e.setTextureCube(_,0):_.isData3DTexture?$e.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?$e.setTexture2DArray(_,0):$e.setTexture2D(_,0),Fe.unbindTexture()},this.resetState=function(){j=0,Q=0,ae=null,Fe.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}};var fa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ui=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},gv=new lr(-1,1,1,-1,0,1),$u=class extends Ft{constructor(){super(),this.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new lt([0,2,0,0,2,0],2))}},xv=new $u,Us=class{constructor(e){this._mesh=new je(xv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,gv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var da=class extends ui{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof tn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=_s.clone(e.uniforms),this.material=new tn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Us(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Bo=class extends ui{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},fh=class extends ui{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var pa=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new be);this._width=i.width,this._height=i.height,t=new xn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Mn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new da(fa),this.copyPass.material.blending=ps,this.timer=new vo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Bo!==void 0&&(a instanceof Bo?i=!0:a instanceof fh&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ma=class extends ui{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ze}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Ap={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ze(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Fs=class n extends ui{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new be(e.x,e.y):new be(256,256),this.clearColor=new ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new xn(r,a,{type:Mn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let m=new xn(r,a,{type:Mn,depthBuffer:!1});m.texture.name="UnrealBloomPass.h"+f,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);let u=new xn(r,a,{type:Mn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Ap;this.highPassUniforms=_s.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new be(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=_s.clone(fa.uniforms),this.blendMaterial=new tn({uniforms:this.copyUniforms,vertexShader:fa.vertexShader,fragmentShader:fa.fragmentShader,premultipliedAlpha:!0,blending:Cn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ze,this._oldClearAlpha=1,this._basic=new yt,this._fsQuad=new Us(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new be(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new tn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new be(.5,.5)},direction:{value:new be(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};Fs.BlurDirectionX=new be(1,0);Fs.BlurDirectionY=new be(0,1);var Ho={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var dh=class extends ui{constructor(){super(),this.isOutputPass=!0,this.uniforms=_s.clone(Ho.uniforms),this.material=new ta({name:Ho.name,uniforms:this.uniforms,vertexShader:Ho.vertexShader,fragmentShader:Ho.fragmentShader}),this._fsQuad=new Us(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ut.getTransfer(this._outputColorSpace)===qt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===yo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Mo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===So?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===bo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===To?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ur?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Eo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function Lt(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ft;l.morphTargetsRelative=o;let c=0;for(let f=0;f<n.length;++f){let m=n[f],u=0,p=0;if(t!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in m.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(m.attributes[g]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in m.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(m.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=m.index.count;else if(m.attributes.position!==void 0)g=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,f),c+=g}}if(t){let f=0,m=[];for(let u=0;u<n.length;++u){let p=n[u].index;for(let g=0;g<p.count;++g)m.push(p.getX(g)+f);f+=n[u].attributes.position.count}l.setIndex(m)}for(let f in r){let m=Rp(r[f]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,m)}for(let f in a){let m=a[f][0].length;if(m!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<m;++u){let p=[];for(let M=0;M<a[f].length;++M)p.push(a[f][M][u]);let g=Rp(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}}return l}function Rp(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let f=n[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let m=f.isInterleavedBufferAttribute?ei:f.gpuType;if(s===-1&&(s=m),s!==m)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}let a=new e(r),o=new on(a,t,i),l=0;for(let c=0;c<n.length;++c){let f=n[c];if(f.isInterleavedBufferAttribute){let m=l/t;for(let u=0,p=f.count;u<p;u++)for(let g=0;g<t;g++){let M=f.getComponent(u,g);o.setComponent(u+m,g,M)}}else a.set(f.array,l);l+=f.count*t}return s!==void 0&&(o.gpuType=s),o}var Pp=new Float64Array(1),Cp=new Int32Array(Pp.buffer);function ph(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t=n.getIndex(),i=Object.values(n.attributes),s=0;for(let E of i)s+=E.itemSize;let r=i.length>0?i[0].count:0,a=t?t.count:r,o=e*.5,l=Math.pow(10,Math.log10(1/e)),c=o*l,f=new Float64Array(r*s),m=0;for(let E of i){let d=E.itemSize;for(let S=0;S<r;S++)for(let F=0;F<d;F++){let C=Math.trunc(E.getComponent(S,F)*l+c)+0;f[S*s+m+F]=C===C?C:.5}m+=d}let u=1;for(;u<r*2;)u<<=1;let p=u-1,g=new Uint32Array(u).fill(4294967295),M=new Uint32Array(r).fill(4294967295),x=new Uint32Array(r),h=new Uint32Array(a),y=0;for(let E=0;E<a;E++){let d=t?t.getX(E):E,S=M[d];if(S===4294967295){let F=d*s,C=-2128831035;for(let D=0;D<s;D++)Pp[0]=f[F+D],C^=Cp[0]^Cp[1],C=Math.imul(C,2654435761),C^=C>>>16;C=Math.imul(C,2246822507),C^=C>>>13,C=Math.imul(C,3266489909),C^=C>>>16;let N=C&p;for(;;){let D=g[N];if(D===4294967295){x[y]=d,S=y++,g[N]=d;break}let I=D*s,B=!0;for(let G=0;G<s;G++)if(f[I+G]!==f[F+G]){B=!1;break}if(B){S=M[D];break}N=N+1&p}M[d]=S}h[E]=S}let T=x.subarray(0,y),v=new Map,b=n.clone();for(let E in n.attributes)b.setAttribute(E,Ip(n.attributes[E],T,v));for(let E in n.morphAttributes)b.morphAttributes[E]=n.morphAttributes[E].map(d=>Ip(d,T,v));return b.setIndex(y>65535?new nr(h.buffer,1):new tr(h,1)),b}function Ip(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,a=i?t.get(s):void 0;if(a===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let f=0;f<r;f++)l[c*r+f]=s.array[e[c]*r+f];a=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),a.setUsage(s.usage),i&&t.set(s,a)}let o=i?new n.constructor(a,n.itemSize,n.offset,n.normalized):a;return o.name=n.name,i||(o.gpuType=n.gpuType),o}var cn="#05060a",ht=Math.PI*2,xi={melee:{c:"#ff2a55",d:"#8c1030",l:"#ff8fa6"},gun:{c:"#14c4f5",d:"#0a5b86",l:"#a6f1ff"},blast:{c:"#ffb400",d:"#a35400",l:"#ffe98a"}};function Oe(n,e,t,i=5,s=!0){n.beginPath(),e.forEach((r,a)=>r.length===2?n[a?"lineTo":"moveTo"](r[0],r[1]):n.quadraticCurveTo(...r)),s&&n.closePath(),t&&(n.fillStyle=t,n.fill()),i&&(n.lineWidth=i,n.strokeStyle=cn,n.lineJoin="round",n.stroke())}function gi(n,e,t,i,s,r,a,o,l=.38,c=.72){let f=n.createLinearGradient(e,t,i,s);return f.addColorStop(0,r),f.addColorStop(l,r),f.addColorStop(l+.01,a),f.addColorStop(c,a),f.addColorStop(c+.01,o),f.addColorStop(1,o),f}function si(n,e,t,i=0){for(let s=0;s<e;s++)n.save(),n.rotate(s/e*ht+i),(Os[0]||Os[1]!==1)&&(n.translate(Os[0],0),n.scale(1-Os[0]*.006,Os[1])),t(s),n.restore()}function ko(n,e,t,i,s,r,a=5){n.lineCap="butt",a&&(n.beginPath(),n.arc(0,0,e,t,i),n.lineWidth=s+a*2,n.strokeStyle=cn,n.stroke()),n.beginPath(),n.arc(0,0,e,t,i),n.lineWidth=s,n.strokeStyle=r,n.stroke()}function fi(n,e,t,i){n.save(),n.shadowColor=e,n.shadowBlur=t,i(),n.restore()}function _v(n,e,t){ko(n,76,0,ht,25,"#2c3440",5.5),ko(n,85.5,0,ht,6,"#a9b7c6",0),ko(n,81.5,0,ht,2.5,"#5c697a",0),ko(n,66,0,ht,5,"#141922",0),si(n,t*6,()=>{n.beginPath(),n.moveTo(68,0),n.lineTo(80,0),n.lineWidth=2,n.strokeStyle="rgba(5,6,10,.7)",n.stroke()}),si(n,t,()=>{let i=ht/t*.33,s=65,r=88;n.beginPath(),n.arc(0,0,r,-i,i),n.lineTo(Math.cos(i*.8)*s,Math.sin(i*.8)*s),n.arc(0,0,s,i*.8,-i*.8,!0),n.closePath(),n.fillStyle=e.c,n.fill(),n.save(),n.clip(),n.beginPath(),n.arc(0,0,66,-i,i),n.lineWidth=11,n.strokeStyle=e.d,n.stroke(),n.fillStyle=e.d;for(let a=72;a<80;a+=3.6)for(let o=-i;o<i;o+=.052){let l=(80-a)/9*1.5;n.beginPath(),n.arc(Math.cos(o+a%2*.02)*a,Math.sin(o+a%2*.02)*a,l,0,ht),n.fill()}n.beginPath(),n.arc(0,0,87,-i,i),n.lineWidth=5,n.strokeStyle=e.l,n.stroke(),n.beginPath(),n.moveTo(64,-7),n.lineTo(76,-7),n.lineTo(80,0),n.lineTo(76,7),n.lineTo(64,7),n.lineWidth=2.6,n.strokeStyle=cn,n.stroke(),n.restore(),n.beginPath(),n.arc(0,0,r,-i,i),n.lineTo(Math.cos(i*.8)*s,Math.sin(i*.8)*s),n.arc(0,0,s,i*.8,-i*.8,!0),n.closePath(),n.lineWidth=4,n.strokeStyle=cn,n.stroke()}),si(n,t,()=>{n.beginPath(),n.arc(77,0,4.6,0,ht),n.fillStyle="#d5dfea",n.fill(),n.lineWidth=2.6,n.strokeStyle=cn,n.stroke()},ht/t/2)}var vv={vibrosword(n){let e=xi.melee;si(n,2,()=>{let t=[[60,-62],[104,-70,118,-22],[127,12,104,58],[112,16,94,-14],[84,-34,60,-34]];fi(n,e.c,14,()=>Oe(n,t,"#e9f2fb",6)),n.save(),Oe(n,t,null,0),n.clip(),Oe(n,[[60,-62],[100,-64,110,-20],[117,10,104,58],[104,14,92,-10],[82,-30,60,-34]],"#9fb0c4",0),n.restore(),Oe(n,t,null,6),n.beginPath(),n.moveTo(72,-58),n.quadraticCurveTo(108,-60,116,-20),n.quadraticCurveTo(122,8,108,44),n.lineWidth=4,n.strokeStyle=e.c,n.stroke()})},chainaxe(n){let e=xi.melee;si(n,3,()=>{let t=[];for(let i=0;i<=9;i++){let s=-.46+.92*i/9;if(t.push([Math.cos(s)*118,Math.sin(s)*118]),i<9){let r=s+.055;t.push([Math.cos(r)*127,Math.sin(r)*127])}}Oe(n,[[72,-16],[92,-44],...t,[92,44],[72,16]],"#d5dee8",5.5),Oe(n,[[74,-12],[92,-34],[108,-36],[112,0],[108,36],[92,34],[74,12]],e.c,4.5),Oe(n,[[78,4],[110,6],[106,32],[93,30]],e.d,0),Oe(n,[[90,-28],[105,-30],[107,-22],[88,-20]],e.l,0)})},plasmascythe(n){let e={c:"#b44dff",d:"#5a1a99",l:"#e6c2ff"};si(n,2,()=>{let t=[[58,60],[122,40,118,-26],[112,-60,78,-92],[96,-50,92,-18],[88,22,58,38]];fi(n,"#c86bff",24,()=>Oe(n,t,e.c,5.5)),n.save(),Oe(n,t,null,0),n.clip(),Oe(n,[[64,62],[132,40,126,-30],[118,-64,78,-92],[106,-52,104,-20],[100,26,60,50]],"#fbe9ff",0),n.restore(),Oe(n,t,null,5.5)})},hydrohammer(n){let e=xi.melee;si(n,4,()=>{Oe(n,[[84,-11],[104,-11],[104,11],[84,11]],gi(n,0,-11,0,11,"#f3f8ff","#a9b7c6","#5f6c7c"),5),Oe(n,[[101,-29],[120,-29],[126,-22],[126,22],[120,29],[101,29]],gi(n,0,-29,0,29,e.l,e.c,e.d,.2,.68),5.5),Oe(n,[[107,-29],[112,-29],[112,29],[107,29]],"#fcee0a",3)})},gatling(n){let e=xi.gun;si(n,6,()=>{for(let t of[-9,0,9])Oe(n,[[88,t-4.5],[122,t-4.5],[122,t+4.5],[88,t+4.5]],gi(n,0,t-4.5,0,t+4.5,"#eef5fb","#93a2b3","#525f6e"),3.5);Oe(n,[[108,-16],[114,-16],[114,16],[108,16]],e.c,4),n.fillStyle="#ffd23d";for(let t of[-9,0,9])n.beginPath(),n.arc(123,t,2.6,0,ht),n.fill()})},shotgun(n){let e={c:"#ff7a1a",d:"#9c3600",l:"#ffc78f"};si(n,6,()=>{Oe(n,[[88,-14],[112,-14],[112,14],[88,14]],gi(n,0,-14,0,14,e.l,e.c,e.d,.25,.7),5),Oe(n,[[110,-16],[123,-16],[123,16],[110,16]],gi(n,0,-16,0,16,"#fff3a8","#f0c02a","#9a6a08"),5)})},railgun(n){let e=xi.gun;n.save(),Oe(n,[[-126,-20],[-104,-42],[-78,-36],[-78,36],[-104,42],[-126,20]],e.d,5.5),Oe(n,[[-118,-14],[-102,-30],[-92,-28],[-92,28],[-102,30],[-118,14]],e.c,4),fi(n,"#6ff",22,()=>Oe(n,[[84,-7],[126,-7],[126,7],[84,7]],"#eaffff",0));for(let t of[-1,1]){n.save(),n.scale(1,t),Oe(n,[[76,8],[126,8],[126,20],[112,27],[76,34]],t<0?"#c4d0dd":"#7d8b9b",5.5);for(let i of[90,102,114])Oe(n,[[i,9],[i+5,9],[i+5,19],[i,19]],e.c,2.5);n.restore()}n.restore()},smartpistol(n){let e={c:"#2fe39a",d:"#0c7a55",l:"#b5ffdc"};si(n,2,()=>{Oe(n,[[84,30],[100,34],[110,16],[126,10],[124,-52],[104,-56],[98,-18],[84,-10]],gi(n,84,0,126,0,"#5d6b7b","#aebccb","#eef4fa",.35,.75),5.5),Oe(n,[[108,-52],[120,-50],[121,-4],[109,0]],e.c,4),fi(n,e.c,14,()=>{n.fillStyle="#eafff6",n.beginPath(),n.arc(114,-58,5,0,ht),n.fill()})})},missilepod(n){let e=xi.blast;si(n,4,()=>{for(let t of[-17,0,17])Oe(n,[[104,t-7],[114,t-7],[128,t-5,128,t],[128,t+5,114,t+7],[104,t+7]],"#ff2a55",4);Oe(n,[[84,-30],[110,-30],[110,30],[84,30]],gi(n,0,-30,0,30,e.l,e.c,e.d,.2,.7),5.5),n.fillStyle=cn;for(let t of[-20,0,20])Oe(n,[[90,t-5],[104,t-9],[104,t+1],[90,t+5]],cn,0)})},grenade(n){let e={c:"#8bd943",d:"#3e7413",l:"#dcff9f"};si(n,6,()=>{n.beginPath(),n.arc(106,0,20,0,ht),n.fillStyle=e.c,n.fill(),n.save(),n.clip(),n.beginPath(),n.arc(98,6,20,0,ht),n.fillStyle=e.d,n.globalAlpha=.55,n.fill(),n.globalAlpha=1,n.beginPath(),n.arc(112,-8,6,0,ht),n.fillStyle=e.l,n.fill(),n.restore(),n.lineWidth=5.5,n.strokeStyle=cn,n.beginPath(),n.arc(106,0,20,0,ht),n.stroke(),Oe(n,[[103,-20],[108,-20],[108,20],[103,20]],"#fcee0a",3)})},flamer(n){let e={c:"#ff5a1f",d:"#94220a",l:"#ffc06b"};si(n,3,()=>{let t=[[98,-18],[122,-10,126,26],[128,54,104,78],[112,44,96,30],[92,10,98,-18]];fi(n,"#ff7a1a",20,()=>Oe(n,t,"#ff4a1a",5.5)),Oe(n,[[102,-8],[116,2,118,26],[118,42,108,58],[112,34,101,24],[99,10,102,-8]],"#ffd23d",0),Oe(n,[[80,-34],[104,-38],[116,-18],[110,2],[80,6]],gi(n,0,-38,0,6,"#dfe8f1","#8e9cad","#4d5967",.3,.7),5.5)})},emp(n){let e={c:"#3d7bff",d:"#152f93",l:"#b8d2ff"};ko(n,112,0,ht,9,"#1b2b66",5),fi(n,"#6fb0ff",20,()=>{n.beginPath();for(let t=0;t<=48;t++){let i=t/48*ht,s=112+(t%2?7:-7);n.lineTo(Math.cos(i)*s,Math.sin(i)*s)}n.closePath(),n.lineWidth=4,n.strokeStyle="#dff0ff",n.lineJoin="miter",n.stroke()}),si(n,6,()=>{Oe(n,[[92,-13],[122,-15],[127,0],[122,15],[92,13]],gi(n,0,-15,0,15,e.l,e.c,e.d,.25,.7),5.5),Oe(n,[[104,-9],[115,-9],[115,9],[104,9]],"#eaf6ff",3)})}},yv={vibrosword:[xi.melee,4],chainaxe:[xi.melee,3],plasmascythe:[{c:"#b44dff",d:"#5a1a99",l:"#e6c2ff"},4],hydrohammer:[xi.melee,4],gatling:[xi.gun,6],shotgun:[{c:"#ff7a1a",d:"#9c3600",l:"#ffc78f"},6],railgun:[xi.gun,5],smartpistol:[{c:"#2fe39a",d:"#0c7a55",l:"#b5ffdc"},4],missilepod:[xi.blast,4],grenade:[{c:"#8bd943",d:"#3e7413",l:"#dcff9f"},6],flamer:[{c:"#ff5a1f",d:"#94220a",l:"#ffc06b"},3],emp:[{c:"#3d7bff",d:"#152f93",l:"#b8d2ff"},6]},Mv={vibrosword:[-9,1.12],chainaxe:[-10,1.2],plasmascythe:[-6,1.1],hydrohammer:[-10,1.25],gatling:[-13,1.35],shotgun:[-12,1.15],railgun:[0,1.15],smartpistol:[-8,1.15],missilepod:[-10,1.25],grenade:[-7,1.25],flamer:[-6,1.12],emp:[-4,1.2]},Os=[0,1];function Qu(n,e){Os=[0,1],_v(n,...yv[e]),Os=Mv[e],vv[e](n),Os=[0,1]}var Yt=41,dt=(n,e,t,i=0)=>{for(let s=0;s<e;s++)n.save(),n.rotate(s/e*ht+i),t(s),n.restore()};function Wt(n,e,t,i,s=5){n.beginPath(),n.arc(0,0,t,0,ht),n.arc(0,0,e,0,ht,!0),n.fillStyle=i,n.fill(),s&&(n.lineWidth=s,n.strokeStyle=cn,n.beginPath(),n.arc(0,0,t,0,ht),n.stroke(),n.beginPath(),n.arc(0,0,e,0,ht),n.stroke())}function Bt(n,e,t,i,s,r=4){n.beginPath(),n.arc(e,t,i,0,ht),s&&(n.fillStyle=s,n.fill()),r&&(n.lineWidth=r,n.strokeStyle=cn,n.stroke())}function St(n,e,t,i,s=0){n.lineJoin=n.lineCap="round";let r=()=>{n.beginPath(),e.forEach((a,o)=>a.length===2?n[o?"lineTo":"moveTo"](a[0],a[1]):a.length===4?n.quadraticCurveTo(...a):n.bezierCurveTo(...a))};s&&(r(),n.lineWidth=t+s*2,n.strokeStyle=cn,n.stroke()),r(),n.lineWidth=t,n.strokeStyle=i,n.stroke()}function mh(n,e,t,i,s,r,a,o=5){let l=()=>{n.beginPath(),n.arc(0,0,t,-i,i),n.arc(0,0,e,i,-i,!0),n.closePath()};l(),n.fillStyle=s,n.fill(),n.save(),n.clip();let c=t-e;n.lineWidth=c*.5,n.strokeStyle=r,n.beginPath(),n.arc(0,0,e,-i,i),n.stroke(),n.fillStyle=r;for(let f=0;f<4;f++){let m=e+c*(.32+f*.1),u=.07*80/m;for(let p=-i-u;p<i+u;p+=u)n.beginPath(),n.arc(Math.cos(p+f%2*u/2)*m,Math.sin(p+f%2*u/2)*m,c*.055*(1-f*.2),0,ht),n.fill()}n.lineWidth=c*.2,n.strokeStyle=a,n.beginPath(),n.arc(0,0,t-1,-i,i),n.stroke(),n.restore(),o&&(l(),n.lineWidth=o,n.strokeStyle=cn,n.lineJoin="round",n.stroke())}function Sv(n,e){e.forEach((t,i)=>t.length===2?n[i?"lineTo":"moveTo"](t[0],t[1]):n.quadraticCurveTo(...t)),n.closePath()}function qi(n,e,t){n.save(),n.beginPath(),Sv(n,e),n.clip(),t(),n.restore()}function zo(n,e,t,i=5,s="#d5dfea"){Bt(n,e,t,i,s,3),St(n,[[e-i*.5,t],[e+i*.5,t]],1.8,cn)}function nn(n,e,t,i=56){Wt(n,Yt,i,"#1b222d",5),n.beginPath(),n.arc(0,0,(Yt+i)/2+1,0,ht),n.lineWidth=5,n.strokeStyle=e,n.stroke(),n.beginPath(),n.arc(0,0,(Yt+i)/2+2,0,ht),n.lineWidth=1.6,n.strokeStyle=t,n.stroke()}var Ku=(n,e,t,i,s,r,a=0,o='900 %px "Arial Black", Arial')=>{n.save(),n.translate(t,i),n.rotate(a),n.font=o.replace("%",s),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.lineWidth=s*.26,n.strokeStyle=cn,n.strokeText(e,0,0),n.fillStyle=r,n.fillText(e,0,0),n.restore()},bv={berserker(n){Wt(n,Yt,96,"#4a0d1a"),dt(n,6,()=>{let e=[[52,-26],[84,-52],[96,-42],[124,-30],[112,-12],[124,8],[98,12],[88,30],[62,22]];Oe(n,e,"#ff3348",0),qi(n,e,()=>{Oe(n,[[50,2],[92,-10],[130,0],[98,40],[50,34]],"#a30f2b",0),St(n,[[62,-28],[86,-46],[98,-38],[122,-29]],7,"#ff9aa6")}),Oe(n,e,null,5.5),St(n,[[70,-12],[84,-18],[92,-8],[106,-14]],3.5,cn)}),nn(n,"#d5dee8","#fff"),dt(n,6,()=>Oe(n,[[52,-7],[70,0],[52,7]],"#eef4fa",4),.52)},guardian(n){Wt(n,Yt,100,"#3c4756"),dt(n,6,()=>{mh(n,66,108,.24,"#fcee0a","#b28a00","#fffbb0")},ht/12),dt(n,6,()=>{let e=[[58,-22],[92,-34],[118,-26],[126,0],[118,26],[92,34],[58,22]];Oe(n,e,"#8fa3b8",0),qi(n,e,()=>{n.fillStyle="#56677b",n.fillRect(50,4,80,40),St(n,[[92,-31],[116,-23],[123,0]],7,"#e3edf6")}),Oe(n,e,null,5.5),Oe(n,[[80,-12],[104,-12],[110,0],[104,12],[80,12]],"#4da3ff",4)}),nn(n,"#4da3ff","#dff0ff")},assassin(n){Wt(n,Yt,86,"#191327"),dt(n,6,e=>{let t=[[46,10],[70,-44,126,-34],[104,-12,100,18],[92,46,58,42]];Oe(n,t,e%2?"#2b2440":"#b066ff",0),qi(n,t,()=>{Oe(n,[[46,14],[78,-20,128,-34],[100,0,98,22],[90,50,50,46]],e%2?"#15101f":"#6a2bb8",0),St(n,[[56,-4],[76,-36,122,-35]],6,e%2?"#6b5a99":"#ead2ff")}),Oe(n,t,null,5.5)}),nn(n,"#b066ff","#f1e2ff")},mage(n){Wt(n,Yt,104,"#0c3b46"),n.save(),n.globalAlpha=1;for(let e of[74,98]){let t=[0,1,2,3,4,5].map(i=>[Math.cos(i*ht/6)*e,Math.sin(i*ht/6)*e]);fi(n,"#29e0d0",10,()=>St(n,[...t,t[0]],4,"#29e0d0"))}n.restore(),dt(n,6,e=>{let t=[[84,-20],[114,-24],[124,-12],[124,12],[114,24],[84,20]];Oe(n,t,"#1fbcae",0),qi(n,t,()=>{n.fillStyle="#0d7a75",n.fillRect(80,4,50,30),St(n,[[90,-20],[114,-21],[121,-12]],5,"#c4fff8")}),Oe(n,t,null,5.5);let i=[[[95,-9],[113,0],[95,9]],[[95,0],[113,0]],[[95,-9],[113,-9],[95,9],[113,9]],[[104,-10],[104,10]],[[95,-9],[113,9]],[[113,-9],[95,0],[113,9]]][e];St(n,i,4.5,"#eafffc",2.5)}),nn(n,"#29e0d0","#eafffc",60)},hunter(n){Wt(n,Yt,88,"#16332c"),dt(n,5,()=>{let e=[[48,26],[64,-30],[100,-50],[126,-14],[104,-18],[96,10],[112,22],[80,44]];Oe(n,e,"#2f7d5c",0),qi(n,e,()=>{Oe(n,[[48,28],[70,-8],[98,-20],[96,12],[114,24],[80,46]],"#17483a",0),St(n,[[65,-29],[100,-47],[124,-15]],6,"#a4f5cf")}),Oe(n,e,null,5.5),fi(n,"#00f0ff",10,()=>St(n,[[66,14],[76,-14],[98,-30]],5,"#7ff8ff"))}),nn(n,"#ffa53d","#ffe2b8")},mechcat(n){for(let e of[-1,1])n.save(),n.scale(e,1),Oe(n,[[34,-84],[92,-126],[104,-46]],"#ff9f1a",6),Oe(n,[[60,-86],[85,-106],[90,-66]],"#ffd6ea",4),n.restore();Wt(n,Yt,106,"#ff9f1a",6),n.save(),n.beginPath(),n.arc(0,0,103,0,ht),n.arc(0,0,Yt,0,ht,!0),n.clip(),Oe(n,[[-130,10],[0,46],[130,10],[130,130],[-130,130]],"#fff6ea",5),n.fillStyle="rgba(190,90,0,.55)";for(let e=64;e<110;e+=9)for(let t=-110;t<110;t+=9)n.beginPath(),n.arc(t+e%2*4,e,(e-58)/16,0,ht),n.fill();for(let e of[-24,0,24])Oe(n,[[e-8,-112],[e+8,-112],[e,-66]],"#7a3d00",4);n.restore();for(let e of[-1,1])for(let t of[-6,12,30])St(n,[[e*62,8+t*.6],[e*98,t]],4.5,cn);for(let e of[-1,1]){Bt(n,e*74,78,27,"#ffb84d",5.5),Bt(n,e*74,85,10,"#ff6fae",3);for(let t of[-1,0,1])Bt(n,e*74+t*12,67+Math.abs(t)*4,5,"#ff6fae",2.5)}nn(n,"#00f0ff","#dffcff",54)},rat(n){dt(n,12,()=>Oe(n,[[92,-13],[120,-9],[120,9],[92,13]],"#b8492f",5)),Wt(n,Yt,104,"#d95a3a"),Wt(n,60,82,"#5a2417",4),dt(n,6,()=>{let e=[];for(let t=0;t<6;t++)e.push([93+Math.cos(t*ht/6)*13,Math.sin(t*ht/6)*13]);Oe(n,e,"#d5dee8",4),Bt(n,93,0,5.5,"#5c697a",3)}),dt(n,9,()=>Oe(n,[[58,-8],[78,4],[58,10]],"#ffb39c",3.5)),nn(n,"#ff6b6b","#ffe0dc")},rex(n){Wt(n,Yt,92,"#3b1018"),dt(n,4,()=>{let e=[[58,-34],[92,-40],[118,-34],[126,-14],[126,16],[116,34],[90,40],[58,34]];Oe(n,e,"#e8364a",0),qi(n,e,()=>{n.fillStyle="#961529",n.fillRect(50,14,90,40),n.fillStyle="#ff93a0",n.fillRect(50,-44,90,10)}),Oe(n,e,null,6);for(let t of[-17,0,17])St(n,[[100,t],[125,t]],4.5,cn);for(let t of[-26,-9,8,25])Bt(n,109,t,5.5,"#e8f0f8",3);Oe(n,[[62,-20],[80,-24],[80,24],[62,20]],"#6d7c8d",4)}),dt(n,4,()=>zo(n,78,0,9),ht/8),nn(n,"#ffd23d","#fff7c9")},octo(n){dt(n,8,e=>{let t=e%2?"#8a5cff":"#29c4ff",i=e%2?"#4a27b0":"#0f6aa8";St(n,[[60,0],[88,-30,112,-18],[128,0,112,12],[98,20,97,4]],17,i,5),St(n,[[60,-3],[88,-33,111,-20],[124,-4,111,8]],9,t);for(let[r,a]of[[80,-14],[93,-19],[106,-14]])Bt(n,r,a+5,3.2,"#ffd0ee",0)}),Wt(n,Yt,78,"#6b46e0"),dt(n,8,()=>Bt(n,66,0,6,"#29e0ff",3.5),ht/16),nn(n,"#ff7ad9","#ffe3f7",54)},rider(n){dt(n,2,()=>{for(let e of[-1,1]){let t=[[30,e*82],[66,e*92,92,e*64],[108,e*46,122,e*40]];St(n,t,14,"#93a2b3",5),St(n,t,5,"#f3f8ff"),Bt(n,121,e*40,8,"#ff7a1a",4.5)}}),dt(n,2,()=>{n.save(),n.translate(0,-82),Wt(n,16,40,"#171b23",5),n.save(),dt(n,14,()=>St(n,[[34,0],[40,0]],4,"#5c697a")),dt(n,8,()=>St(n,[[8,0],[25,0]],3.5,"#d5dfea")),n.restore(),n.beginPath(),n.arc(0,0,25,0,ht),n.lineWidth=5,n.strokeStyle="#ffb000",n.stroke(),Bt(n,0,0,9,"#d5dfea",4),n.restore()});for(let e of[0,ht/2]){n.save(),n.rotate(e),mh(n,60,92,.62,"#ff7a1a","#9c3600","#ffd9b5");for(let t of[-26,0,26])Oe(n,[[72,t-6],[98,t-6],[98,t+6],[72,t+6]],"#93a2b3",4);n.restore()}Wt(n,Yt,70,"#ffb000"),dt(n,6,()=>Oe(n,[[58,-5],[70,-9],[70,9],[58,5]],cn,0)),nn(n,"#d5dfea","#fff",57)},tesla(n){Wt(n,Yt,108,"#24324a"),Wt(n,90,108,"#5b7492",4),fi(n,"#7fdfff",16,()=>dt(n,9,()=>St(n,[[72,-14],[84,-4],[76,2],[88,14]],4.5,"#dff8ff"))),dt(n,3,()=>{for(let[e,t]of[[64,20],[77,26],[90,30],[103,26]])Oe(n,[[e-5,-t],[e+6,-t],[e+6,t],[e-5,t]],gi(n,0,-t,0,t,"#ffe0b8","#e8893a","#8a4312",.28,.7),4.5);fi(n,"#7fdfff",18,()=>Bt(n,118,0,9,"#eafaff",4))}),nn(n,"#7fdfff","#fff",58)},cactus(n){dt(n,6,()=>{let e=[[54,-20],[84,-42,112,-26],[130,0,112,26],[84,42,54,20]];Oe(n,e,"#3fd67f",0),qi(n,e,()=>{n.fillStyle="#1c8a4d",n.fillRect(50,10,90,40);for(let t of[-14,0,14])St(n,[[56,t*.7],[86,t*1.6,120,t*.6]],3.5,"#0f5c33");St(n,[[62,-25],[86,-36,110,-24]],5,"#c8ffdf")}),Oe(n,e,null,5.5);for(let[t,i,s]of[[118,-18,-.7],[125,0,0],[118,18,.7],[92,-34,-1.3],[92,34,1.3]])St(n,[[t,i],[t+Math.cos(s)*9,i+Math.sin(s)*9]],3,"#fffbe0",2.2)}),dt(n,6,e=>{if(e%2)return Bt(n,88,0,6,"#1c8a4d",4);for(let t=0;t<5;t++)Bt(n,88+Math.cos(t*ht/5)*9,Math.sin(t*ht/5)*9,7,"#ff6fae",3);Bt(n,88,0,5.5,"#fcee0a",3)},ht/12),nn(n,"#59f2a1","#e4fff0",54)},erin(n){Wt(n,Yt,96,"#37424f"),dt(n,3,()=>{let e=[[52,-42],[92,-58],[118,-42],[127,0],[118,42],[92,58],[52,42]];Oe(n,e,"#fcee0a",0),qi(n,e,()=>{n.fillStyle="#c39a00",n.fillRect(40,18,100,50),Oe(n,[[86,-70],[104,-70],[104,70],[86,70]],"#3c4756",4),n.save(),n.translate(95,0),Oe(n,[[-9,-12],[9,-12],[9,12],[-9,12]],"#00f0ff",4),n.restore(),St(n,[[93,-55],[116,-40],[124,0]],6,"#fffcc4")}),Oe(n,e,null,6);for(let t of[-34,34])zo(n,72,t,5.5);St(n,[[104,26],[112,34],[106,40],[114,48]],3.5,cn)}),nn(n,"#8fa3b8","#f0f6fb")},jack(n){Wt(n,Yt,116,"#c96a14",6),dt(n,6,()=>{mh(n,60,114,.17,"#ffa53d","#a8520a","#ffe3bd",4.5),Bt(n,88,0,.1,null,0)},ht/12),dt(n,6,()=>{Bt(n,88,0,21,"#2a1a10",5.5),Bt(n,88,0,14,gi(n,78,-12,98,12,"#fff2b0","#e8b52a","#8d620a"),4),Bt(n,88,0,5,"#b03018",3)});for(let e=0;e<4;e++)n.save(),n.rotate(e*ht/4+ht/24*2),Oe(n,[[108,-6],[127,0],[108,6]],"#ff2a55",4),n.restore();nn(n,"#ff2a55","#ffd0da",57)},dj(n){Wt(n,Yt,120,"#15121c",6);for(let t=72;t<116;t+=6)n.beginPath(),n.arc(0,0,t,0,ht),n.lineWidth=1.4,n.strokeStyle="#3a3247",n.stroke();n.save(),n.globalAlpha=.28;for(let t of[.5,.5+ht/2])n.beginPath(),n.moveTo(0,0),n.arc(0,0,118,t,t+.5),n.closePath(),n.fillStyle="#fff",n.fill();n.restore();let e=[22,34,16,44,28,38,18,30,46,20,36,26];dt(n,24,t=>{let i=e[t%12];Oe(n,[[66,-5],[66+i,-7],[66+i,7],[66,5]],t%2?"#ff7ad9":"#7fdfff",3.5)}),Wt(n,Yt,64,"#ff4fc4",5),n.beginPath(),n.arc(0,0,58,0,ht),n.lineWidth=4,n.strokeStyle="#ffd0f0",n.stroke(),dt(n,4,()=>Bt(n,112,0,6.5,"#fcee0a",4))},spam(n){Wt(n,Yt,104,"#e8a800"),dt(n,6,e=>{n.save(),n.translate(90,0),n.rotate(.35);let t=34,i=25;Oe(n,[[-i,-t],[i,-t],[i,t],[-i,t]],"#ffffff",5.5),Oe(n,[[i,-t],[i,t],[-4,0]],"#ffe24a",4.5),St(n,[[-i,-t],[-6,-5]],3.5,cn),St(n,[[-i,t],[-6,5]],3.5,cn),e%2?(Bt(n,2,0,11,"#ff2a55",4.5),Ku(n,"!",2,0,15,"#fff",Math.PI/2)):Bt(n,2,0,8,"#00c8f0",4),n.restore()}),nn(n,"#fcee0a","#fffce0")},nova(n){Wt(n,Yt,118,"#0b2a55",6),Wt(n,104,118,"#1586c4",4),dt(n,8,e=>{fi(n,"#00f0ff",6,()=>{St(n,[[58,0],[76,0],[84,e%2?9:-9],[100,e%2?9:-9]],4.5,"#4ff5ff"),St(n,[[62,14],[80,18]],3.5,"#1fb8dc")}),Bt(n,98,e%2?9:-9,6,"#eaffff",3.5),Bt(n,82,19,4.5,"#ff7ad9",3)}),dt(n,4,()=>{Oe(n,[[80,-17],[104,-17],[104,17],[80,17]],"#123d78",5),St(n,[[86,-9],[98,9]],4.5,"#ff7ad9"),St(n,[[98,-9],[86,9]],4.5,"#ff7ad9");for(let e of[-10,0,10])St(n,[[106,e],[113,e]],4,"#d5dfea")},ht/16),nn(n,"#00f0ff","#eaffff",57)},raven(n){for(let[e,t,i,s,r]of[[12,1,"#4b2a80","#22113f","#c48bff"],[12,.82,"#2a2338","#120e1b","#8d79b8"],[9,.62,"#7a3fd0","#3c1a75","#e2c6ff"]])dt(n,e,()=>{n.scale(t,t);let a=[[50,14],[84,-30,128,-26],[116,-14,118,-4],[104,-4,104,8],[84,14,60,34]];Oe(n,a,i,0),qi(n,a,()=>{Oe(n,[[50,18],[90,-8,130,-26],[120,0,104,12],[84,24,58,40]],s,0),St(n,[[58,0],[86,-24,124,-25]],4.5,r)}),Oe(n,a,null,5)},t*3);nn(n,"#b066ff","#f1e2ff",54)},twins(n){for(let e of[0,1]){n.save(),n.beginPath(),n.rect(e?0:-140,-140,140,280),n.clip(),Wt(n,Yt,118,e?"#f2f7fb":"#1fb3aa",6),Wt(n,98,118,e?"#aebccb":"#0c6f70",4),n.fillStyle=e?"#a9b7c6":"#0c7c7a";for(let t=10;t<100;t+=9)for(let i=-96;i<96;i+=9)Math.hypot(i,t)<96&&(n.beginPath(),n.arc(i+t%2*4,t,t/28,0,ht),n.fill());n.restore()}for(let[e,t]of[[-1,"#eafffc"],[1,"#1fb3aa"]])for(let i of[-58,58])St(n,[[e*26,i],[e*52,i],[e*62,i*.75],[e*94,i*.75]],4.5,t,2);St(n,[[0,-118],[0,-Yt]],7,"#fcee0a",4),St(n,[[0,Yt],[0,118]],7,"#fcee0a",4),Ku(n,"0",-77,0,46,"#eafffc"),Ku(n,"1",77,0,46,"#29e0d0"),nn(n,"#fcee0a","#fff",53)},chrono(n){dt(n,16,()=>Oe(n,[[104,-9],[124,-7],[124,7],[104,9]],"#d99a2b",4.5)),Wt(n,Yt,112,"#f0b83c",5.5),Wt(n,56,98,"#dff6ff",5),dt(n,12,e=>St(n,[[e%3?88:80,0],[95,0]],e%3?4:7,cn)),n.save(),n.rotate(-.95),Oe(n,[[50,-6],[84,-4],[92,0],[84,4],[50,6]],"#2d6fb8",3.5),n.restore(),n.save(),n.rotate(-2.45),Oe(n,[[50,-8],[72,-7],[80,0],[72,7],[50,8]],"#ff2a55",3.5),n.restore(),dt(n,8,()=>zo(n,105,0,4.5,"#fff3c4"),ht/16),nn(n,"#f0b83c","#fff3c4",57)},david(n){Wt(n,Yt,116,"#e3e9ef",6),Wt(n,98,116,"#b7c3cf",4),dt(n,8,()=>{Oe(n,[[62,-13],[96,-13],[96,13],[62,13]],gi(n,0,-13,0,13,"#ffffff","#d5dee6","#97a5b3",.3,.7),4.5);for(let e of[-5,4])St(n,[[68,e],[90,e]],2.4,"#7d8b99")}),dt(n,16,e=>{n.save(),n.translate(108,0),n.rotate(e%2?1:.7),Oe(n,[[-12,0],[0,-9,13,0],[0,9,-12,0]],"#f6c343",3.5),n.restore()}),St(n,[[70,70],[60,54],[72,44],[64,30]],3.5,"#5c697a"),St(n,[[-88,-58],[-72,-52],[-70,-36]],3.5,"#5c697a"),nn(n,"#f6c343","#fff6d6",57)},sheep(n){dt(n,11,()=>Bt(n,100,0,27,"#c9a7ff",6)),Bt(n,0,0,104,"#c9a7ff",0),dt(n,11,()=>{n.beginPath(),n.arc(98,0,19,-1.2,1.2),n.lineWidth=7,n.strokeStyle="#f3e9ff",n.stroke()}),dt(n,9,()=>Bt(n,78,0,19,"#dcc6ff",4.5),.2),dt(n,9,()=>{n.beginPath(),n.arc(77,2,10,.2,5),n.lineWidth=4,n.strokeStyle="#8a63d8",n.stroke()},.2),dt(n,3,()=>fi(n,"#fcee0a",8,()=>Oe(n,[[92,-4],[104,-20],[103,-7],[115,-8],[100,14],[102,1]],"#fcee0a",4))),Wt(n,Yt,64,"#e9dcff",5),nn(n,"#7fdfff","#fff",54)},maiden(n){dt(n,12,e=>Oe(n,[[92,-9],[e%2?114:127,0],[92,9]],e%2?"#d8b46a":"#c4d0dd",4.5)),Wt(n,Yt,100,"#2c2533",5.5),Wt(n,90,100,"#d8b46a",4),dt(n,12,e=>{Oe(n,[[56,-7],[78,-13,88,0],[78,13,56,7]],e%2?"#c22b52":"#5a3fa8",4),St(n,[[62,-4],[76,-7]],3,e%2?"#ff9ab0":"#c0a8ff")}),dt(n,12,()=>Bt(n,84,0,4.5,"#d8b46a",3),ht/24),nn(n,"#d8b46a","#fff1cf",55)},theseus(n){let e=[["#ff9a4d","#a8501a","#ffd9b5"],["#a9b7c6","#5c697a","#f0f6fb"],["#4fb8ad","#1f6e68","#c4fff8"],["#d9c08a","#8a7038","#fff3cf"],["#c25b5b","#6e2424","#ffc4c4"],["#8fa3b8","#4a5a6c","#e3edf6"],["#ffb36b","#a8601a","#ffe6cc"]],t=[118,108,124,110,120,106,116];Wt(n,Yt,96,"#20262f"),dt(n,7,i=>{mh(n,55,t[i],.41,...e[i],5.5),zo(n,t[i]-14,16,4.6),zo(n,t[i]-14,-16,4.6)}),dt(n,7,()=>{for(let i of[70,82,94])St(n,[[i,-8],[i,8]],4,"#f0f6fb",2.5)},ht/14),nn(n,"#ffb36b","#fff",57)},proteus(n){let e=[[44,24],[58,-40,104,-44],[130,-40,124,-20],[118,-4,104,-14],[90,-20,88,4],[88,34,60,46]];dt(n,7,()=>{Oe(n,e,"#ff7ad9",6),qi(n,e,()=>{Oe(n,[[44,30],[70,-10,108,-20],[130,-10,100,10],[90,40,56,54]],"#c22f9b",0),St(n,[[62,-18],[78,-36,104,-37]],7,"#ffe3f7")})}),dt(n,7,t=>Bt(n,114+t%3*3,20,5+t%2*3,t%2?"#7fdfff":"#ff7ad9",4)),nn(n,"#7fdfff","#fff",56)},host(n){n.scale(.94,.94),Wt(n,Yt,88,"#2b1145"),dt(n,8,e=>{let t=e%2?1:-1,i=[[52,10*t],[74,-34*t,98,-8*t],[112,10*t,124,-12*t]];St(n,i,15,"#6a2bb8",5),St(n,i.map(s=>s.map((r,a)=>a%2?r-3:r)),6,"#cf9bff")}),dt(n,4,()=>{Oe(n,[[70,0],[90,-24,112,0],[90,24,70,0]],"#fdf2ff",5.5),Bt(n,91,0,10,"#ff2a8a",4),Oe(n,[[91,-8],[94,0],[91,8],[88,0]],cn,0),Bt(n,95,-4,2.4,"#fff",0)},ht/16),nn(n,"#ff2a8a","#ffd0e6",56)},undead(n){Wt(n,Yt,92,"#16382c"),fi(n,"#59f2a1",12,()=>dt(n,5,()=>Bt(n,76,0,6,"#8dffc4",0),ht/10)),dt(n,10,()=>{St(n,[[54,-8],[84,-22,98,4]],9,"#8d9688",4.5),St(n,[[56,-10],[84,-24,97,0]],4,"#f4f3df")}),dt(n,5,()=>{let e=[[94,-20],[116,-24,124,-4],[126,16,110,20],[104,20,104,13],[92,13],[84,0,94,-20]];n.save(),n.translate(105,0),n.rotate(Math.PI/2),Bt(n,0,-5,20,"#ecebd6",5.5),Oe(n,[[-11,8],[11,8],[9,22],[-9,22]],"#ecebd6",5),n.fillStyle="#ecebd6",n.fillRect(-9,4,18,8),Bt(n,-8,-4,5.6,"#0f2a20",0),Bt(n,8,-4,5.6,"#0f2a20",0),Bt(n,-8,-4,2.4,"#8dffc4",0),Bt(n,8,-4,2.4,"#8dffc4",0),St(n,[[-3,14],[-3,21]],2.6,cn),St(n,[[4,14],[4,21]],2.6,cn),n.restore()}),nn(n,"#59f2a1","#e4fff0",55)}};function ju(n,e){bv[e](n),n.save(),n.globalCompositeOperation="destination-out",n.beginPath(),n.arc(0,0,Yt-2.5,0,ht),n.fill(),n.restore()}var Bs=Math.PI*2,Yi=272,ga=80,tf=n=>n&&n.stops?tf(n.stops[n.stops.length>>1]):typeof n=="string"&&n[0]==="#"?n:null;function Ev(){let n=[],e=[],t={M:[1,0,0,1,0,0],fillStyle:"#000",strokeStyle:"#000",lineWidth:1,shadowBlur:0,globalAlpha:1,clip:!1,erase:!1},i=[],s=(m,u)=>{let p=t.M;return[p[0]*m+p[2]*u+p[4],p[1]*m+p[3]*u+p[5]]},r=()=>Math.sqrt(Math.abs(t.M[0]*t.M[3]-t.M[1]*t.M[2])),a=()=>i[i.length-1],o=(m,u,p,g,M,x)=>{let[h,y,T,v,b,E]=t.M;t.M=[h*m+T*u,y*m+v*u,h*p+T*g,y*p+v*g,h*M+T*x+b,y*M+v*x+E]},l=(m,u)=>{for(let p=1;p<=m;p++)a().p.push(s(...u(p/m)))},c=()=>{let m={stops:[],addColorStop(u,p){m.stops.push(p)}};return m},f={save(){e.push({...t})},restore(){t=e.pop()||t},translate(m,u){o(1,0,0,1,m,u)},scale(m,u){o(m,0,0,u,0,0)},rotate(m){o(Math.cos(m),Math.sin(m),-Math.sin(m),Math.cos(m),0,0)},beginPath(){i=[]},closePath(){a()&&(a().closed=!0)},moveTo(m,u){i.push({p:[s(m,u)],l:[m,u]})},lineTo(m,u){if(!a())return f.moveTo(m,u);a().p.push(s(m,u)),a().l=[m,u]},quadraticCurveTo(m,u,p,g){let[M,x]=a().l;l(6,h=>{let y=1-h;return[y*y*M+2*y*h*m+h*h*p,y*y*x+2*y*h*u+h*h*g]}),a().l=[p,g]},bezierCurveTo(m,u,p,g,M,x){let[h,y]=a().l;l(8,T=>{let v=1-T;return[v*v*v*h+3*v*v*T*m+3*v*T*T*p+T*T*T*M,v*v*v*y+3*v*v*T*u+3*v*T*T*g+T*T*T*x]}),a().l=[M,x]},arc(m,u,p,g,M,x){let h=M-g;x&&h>0&&(h-=Bs),!x&&h<0&&(h+=Bs);let y=Math.abs(h)>Bs-.01,T=Math.max(4,Math.min(64,Math.ceil(Math.abs(h)*Math.sqrt(p*r())*1.15)));if(y){i.push({p:Array.from({length:T},(v,b)=>s(m+Math.cos(b/T*Bs)*p,u+Math.sin(b/T*Bs)*p)),closed:!0,r:p*r(),c:s(m,u),l:[m+p,u]});return}(!a()||a().r)&&i.push({p:[]});for(let v=0;v<=T;v++){let b=g+h*v/T;a().p.push(s(m+Math.cos(b)*p,u+Math.sin(b)*p))}a().l=[m+Math.cos(M)*p,u+Math.sin(M)*p]},rect(m,u,p,g){f.moveTo(m,u),f.lineTo(m+p,u),f.lineTo(m+p,u+g),f.lineTo(m,u+g),f.closePath()},clip(){t.clip=!0},createLinearGradient:c,createRadialGradient:c,fillRect(){},strokeRect(){},fillText(){},strokeText(){},setLineDash(){},drawImage(){},measureText:()=>({width:10}),fill(){let m=tf(t.fillStyle),u=i.length&&i[0].r>78;if(!m||t.erase||t.globalAlpha<.6||t.clip&&!u||m==="#05060a"||!i.length||i[0].p.length<3)return;let p=i[0],g=i.slice(1).filter(M=>M.r&&p.r&&M.r<p.r);p.r&&p.r<66&&Math.hypot(...p.c)<2||n.push({p:p.p,holes:g.map(M=>M.p),c:m,neon:t.shadowBlur>0})},stroke(){let m=tf(t.strokeStyle),u=t.lineWidth*r();if(!(!m||t.erase||t.globalAlpha<.6||t.clip||m==="#05060a"||u<(t.shadowBlur>0?2.5:4))){for(let p of i)if(p.r){if(p.r<62)continue;let g=p.p.length,M=x=>Array.from({length:g},(h,y)=>[p.c[0]+Math.cos(y/g*Bs)*x,p.c[1]+Math.sin(y/g*Bs)*x]);n.push({p:M(p.r+u/2),holes:[M(p.r-u/2)],c:m,neon:t.shadowBlur>0})}else if(p.p.length>1){let g=p.closed?[...p.p,p.p[0]]:p.p,M=[],x=[];g.forEach((h,y)=>{let T=g[Math.max(0,y-1)],v=g[Math.min(g.length-1,y+1)],b=Math.hypot(v[0]-T[0],v[1]-T[1])||1,E=-(v[1]-T[1])/b*u/2,d=(v[0]-T[0])/b*u/2;M.push([h[0]+E,h[1]+d]),x.unshift([h[0]-E,h[1]-d])}),n.push({p:[...M,...x],holes:[],c:m,neon:t.shadowBlur>0})}}}};for(let m of["fillStyle","strokeStyle","lineWidth","shadowBlur","globalAlpha"])Object.defineProperty(f,m,{get:()=>t[m],set:u=>{t[m]=u}});return Object.defineProperty(f,"globalCompositeOperation",{set:m=>{t.erase=m==="destination-out"},get:()=>"source-over"}),{g:f,out:n}}var Tv=n=>{let e=0;for(let t=0,i=n.length-1;t<n.length;i=t++)e+=n[i][0]*n[t][1]-n[t][0]*n[i][1];return Math.abs(e/2)},Lp=(n,e,t)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++)n[s][1]>t!=n[r][1]>t&&e<(n[r][0]-n[s][0])*(t-n[s][1])/(n[r][1]-n[s][1])+n[s][0]&&(i=!i);return i};function ef(n,e){let t=n.attributes.position,i=[];for(let r=0;r<t.count;r+=3)(t.getY(r)>e||t.getY(r+1)>e||t.getY(r+2)>e)&&i.push(r,r+1,r+2);let s=new Ft;for(let r of["position","normal","uv","color"]){let a=n.attributes[r];if(!a)continue;let o=new Float32Array(i.length*a.itemSize);i.forEach((l,c)=>{for(let f=0;f<a.itemSize;f++)o[c*a.itemSize+f]=a.array[l*a.itemSize+f]}),s.setAttribute(r,new on(o,a.itemSize))}return s}function nf(n,e,t,i,s,r){let{g:a,out:o}=Ev();(n==="crown"?ju:Qu)(a,e);let l=t/128,c=new Float32Array(ga*ga),f=Yi/ga,m=[],u=[],p=[],g=0,M=0;if(n==="crown"){let d=7;for(let F of e)d=(d*31+F.charCodeAt(0))%9973;let S=5+d%3;for(let F of o){let C=Math.max(...F.p.map(([D,I])=>Math.hypot(D,I))),N=Math.min(...F.p.map(([D,I])=>Math.hypot(D,I)));C>78&&N>C*.97&&(F.p=F.p.map(([D,I])=>{let B=(Math.atan2(I,D)/Bs+1)%1*S,G=Math.floor(B),j=B-G,Q=1-(.1+.14*(d*(G+3)*7%10)/10)*(j<.82?1-j/.82:(j-.82)/.18);return[D*Q,I*Q]}))}}for(let d of o){let S=Tv(d.p);if(S<55)continue;let F=1e9,C=-1e9,N=1e9,D=-1e9;for(let[H,W]of d.p)F=Math.min(F,H),C=Math.max(C,H),N=Math.min(N,W),D=Math.max(D,W);let I=[],B=H=>Math.max(0,Math.min(ga-1,Math.floor((H+Yi/2)/f)));for(let H=B(N);H<=B(D);H++)for(let W=B(F);W<=B(C);W++){let me=(W+.5)*f-Yi/2,ee=(H+.5)*f-Yi/2;Lp(d.p,me,ee)&&!d.holes.some(J=>Lp(J,me,ee))&&I.push(H*ga+W)}let G=I.length?I.map(H=>c[H]).sort((H,W)=>H-W):[c[B((N+D)/2)*ga+B((F+C)/2)]],j=n==="crown"&&d.holes.length&&S>9e3,Q=j?.03*M++:Math.min(s*1.7,G[Math.floor(G.length*.62)]),ae=s*(S>9e3?.8:S>1300?1:S>350?.62:.4),se=Math.min(Q+ae,n==="crown"?s*2.1:9);for(let H of I)c[H]=Math.max(c[H],se);let ue=H=>H.map(W=>new be(W[0]*l,W[1]*l)),Ee=new On(ue(d.p));for(let H of d.holes)Ee.holes.push(new ir(ue(H)));let Ae=Math.min(.045,Math.sqrt(S)*l*.09),qe=8e-4*(g++%40),fe;try{fe=new Wn(Ee,{depth:Math.max(.02,se-Ae),bevelEnabled:!0,bevelThickness:Ae,bevelSize:Ae,bevelOffset:-Ae*.5,bevelSegments:1,curveSegments:1})}catch{continue}fe=fe.index?fe.toNonIndexed():fe,fe.rotateX(Math.PI/2).translate(0,i+se-Ae*1+qe,0);let we=new ze(d.c),Ne=fe.attributes.position,Ze=fe.attributes.uv,Be=new Float32Array(Ne.count*3);for(let H=0;H<Ne.count;H++){let W=Ne.getX(H),me=Ne.getZ(H);Ze.setXY(H,.5+W/l/Yi,.5-me/l/Yi),r&&Ne.setY(H,Ne.getY(H)+r*Math.max(0,1-Math.hypot(W,me)/t)),Be.set([we.r,we.g,we.b],H*3)}fe.setAttribute("color",new on(Be,3));let nt=fe.groups[0].count,Ct=(H,W)=>{let me=new Ft;for(let ee of["position","normal","uv","color"]){let J=fe.attributes[ee];me.setAttribute(ee,new on(J.array.slice(H*J.itemSize,W*J.itemSize),J.itemSize))}return me};d.neon?p.push(ef(Ct(0,Ne.count),i+.03)):(m.push(ef(Ct(0,nt),i+.03)),u.push(ef(Ct(nt,Ne.count),i+.03)))}let x=d=>(d=d.filter(S=>S.attributes.position.count)).length?Lt(d):null,h={cap:x(m),side:x(u),neon:x(p)},y=x([...m,...u,...p]);for(let d of["normal","uv","color"])y.deleteAttribute(d);let T=ph(y,.002);T.computeVertexNormals(),h.ink=T;let v=document.createElement("canvas");v.width=v.height=512;let b=v.getContext("2d");b.scale(512/Yi,512/Yi),b.translate(Yi/2,Yi/2),(n==="crown"?ju:Qu)(b,e);let E=new ws(v);return E.colorSpace=fn,E.anisotropy=4,h.map=E,h}var wv=Math.PI*2,Av={sweep:[[0,0],[.25,.3],[.55,.62],[.86,1],[.9,.62],[1,0]],axe:[[0,.05],[.12,.78],[.24,.66],[.36,.96],[.48,.82],[.62,1],[.74,.8],[.88,.86],[1,.02]],moon:[[0,0],[.18,.55],[.4,.82],[.66,.8],[.94,1],[1,.3]],ram:[[0,.1],[.1,.84],[.45,1],[.7,.88],[.8,.45],[1,.12]],claw:[[0,0],[.4,.34],[.8,1],[1,.05]],step:[[0,.08],[.2,.46],[.34,.4],[.52,.76],[.64,.66],[.84,1],[1,.08]],flame:[[0,0],[.16,.5],[.26,.26],[.48,.8],[.58,.5],[.84,1],[1,0]],bolt:[[0,0],[.3,.8],[.44,.42],[.72,1],[1,0]]},Dp={vibrosword:["#ff2a55",[["sweep",0,.43,1],["sweep",.47,.34,.8],["claw",.85,.12,.5]]],chainaxe:["#ff2a55",[["axe",0,.27,1],["axe",.34,.22,.82],["axe",.64,.25,.93],["claw",.91,.08,.45]]],plasmascythe:["#b44dff",[["moon",0,.4,1],["moon",.46,.3,.86],["claw",.8,.16,.7]]],hydrohammer:["#ff2a55",[["ram",0,.26,1],["ram",.3,.16,.72],["ram",.5,.24,.94],["ram",.79,.16,.66]]],gatling:["#14c4f5",[["step",0,.27,1],["claw",.3,.12,.7],["step",.45,.22,.86],["claw",.7,.1,.62],["claw",.83,.13,.8]]],shotgun:["#ff7a1a",[["ram",0,.2,1],["claw",.22,.1,.6],["ram",.35,.18,.84],["claw",.56,.1,.7],["ram",.69,.19,.93],["claw",.9,.08,.5]]],railgun:["#14c4f5",[["sweep",.02,.5,1],["step",.56,.24,.78],["claw",.84,.13,.6]]],smartpistol:["#2fe39a",[["step",0,.3,1],["claw",.34,.12,.62],["step",.5,.27,.88],["claw",.82,.14,.7]]],missilepod:["#ffb400",[["step",0,.2,.92],["sweep",.24,.24,1],["step",.52,.18,.76],["sweep",.73,.23,.9]]],grenade:["#8bd943",[["claw",0,.18,1],["claw",.2,.13,.72],["claw",.36,.17,.92],["claw",.55,.12,.66],["claw",.69,.16,.97],["claw",.87,.11,.6]]],flamer:["#ff5a1f",[["flame",0,.36,1],["flame",.39,.26,.8],["flame",.68,.29,.92]]],emp:["#3d7bff",[["bolt",0,.21,1],["bolt",.23,.14,.7],["bolt",.39,.19,.9],["bolt",.6,.13,.64],["bolt",.75,.2,.96]]]};function Np(n,e=1.2,t=1.42,i=2.62){let[s,r]=Dp[n]||Dp.vibrosword,a=new ze(s),o=new ze("#2b3650"),l=new ze("#46556f"),c=new ze("#e8f1fa"),f=new ze("#93a5bb"),m=new ze("#141a26"),u=[],p=[],g=[],M=(y,T,v,b,E=u)=>{if(E.push(...y,...T,...v),b)for(let d=0;d<3;d++)p.push(b.r,b.g,b.b)},x=(y,T,v,b,E,d)=>{M(y,T,v,E,d),M(y,v,b,E,d)};r.forEach(([y,T,v,b])=>{let E=Av[y],d=E.map(([C,N])=>{let D=t+(i-t)*N*b,I=ae=>-(T+C*v)*wv-.42*Math.max(0,ae-t)/(i-t),B=1+.1*N*b,G=(ae,se)=>{let ue=I(ae);return[Math.cos(ue)*ae,se,Math.sin(ue)*ae]},j=e+(D-e)*.5,Q=e+(D-e)*.8;return[G(e,B+.16),G(j,B+.2+.12*N),G(Q,B+.13),G(D,B-.03),G(Q,B-.15),G(e,B-.2)]});for(let C=0;C+1<d.length;C++){let N=d[C],D=d[C+1],I=C===d.length-2;x(N[0],N[1],D[1],D[0],I?o:a),x(N[1],N[2],D[2],D[1],I?o:C%2?l:o),x(N[2],N[3],D[3],D[2],I?f:c),x(N[3],N[4],D[4],D[3],m),x(N[4],N[5],D[5],D[4],m),x(N[5],N[0],D[0],D[5],m);let B=(G,j)=>[G[0],G[1]+j,G[2]];I||x(B(N[1],.012),B(N[1].map((G,j)=>G+(N[2][j]-G)*.16),.014),B(D[1].map((G,j)=>G+(D[2][j]-G)*.16),.014),B(D[1],.012),null,g)}let S=d[0],F=d[d.length-1];for(let C=1;C<5;C++)M(S[0],S[C+1],S[C],f),M(F[0],F[C],F[C+1],f)});let h=(y,T)=>{let v=0;for(let E=0;E<y.length;E+=9)v+=y[E]*(y[E+4]*y[E+8]-y[E+5]*y[E+7])-y[E+1]*(y[E+3]*y[E+8]-y[E+5]*y[E+6])+y[E+2]*(y[E+3]*y[E+7]-y[E+4]*y[E+6]);if(T&&v<0)for(let E=0;E<y.length;E+=9)for(let d=0;d<3;d++)[y[E+3+d],y[E+6+d]]=[y[E+6+d],y[E+3+d]];let b=new Ft;return b.setAttribute("position",new lt(y,3)),T&&b.setAttribute("color",new lt(T,3)),b.computeVertexNormals(),b};return{body:h(u,p),edge:h(g),col:s}}var wn=Math.PI*2,Ce=(n,e,t)=>new V(n,e,t);function Up({paint:n,neon:e,inkMat:t,inkOf:i,cvTex:s,once:r,cel:a}){let o=H=>{H=H.index?H.toNonIndexed():H;for(let W of Object.keys(H.attributes))["position","normal","uv"].includes(W)||H.deleteAttribute(W);return H.computeVertexNormals(),H},l=H=>(H=H.index?H.toNonIndexed():H,H),c=(H,W,me,ee=0,J=0,k=0,ne=.07)=>{let X=new On,te=H/2-ne,oe=W/2-ne,_e=Math.min(te,oe)*.35;return[[-te+_e,-oe],[te-_e,-oe],[te,-oe+_e],[te,oe-_e],[te-_e,oe],[-te+_e,oe],[-te,oe-_e],[-te,-oe+_e]].forEach((De,it)=>X[it?"lineTo":"moveTo"](...De)),X.closePath(),o(new Wn(X,{depth:me-2*ne,bevelEnabled:!0,bevelSize:ne,bevelThickness:ne,bevelSegments:1}).translate(ee,J,k-me/2+ne))},f=(H,W,me,ee,J=16)=>l(new yn(H,J,J>>1).translate(W,me,ee)),m=(H,W)=>new ar(H.map(me=>new be(...me)),W),u=(H,W,me)=>H.applyQuaternion(new Vn().setFromUnitVectors(Ce(0,1,0),W.clone().normalize())).translate(me.x,me.y,me.z),p=(H,W,me,ee=me,J=8)=>{let k=W.clone().sub(H);return o(u(new Qt(ee,me,k.length(),J),k,H.clone().add(W).multiplyScalar(.5)))},g=(H,W,me,ee,J=14)=>o(u(new Qt(H*.86,H,W,J),me,ee));function M(H,W,me,ee=10,J=7,k=1){let ne=new Ti(H),X=l(new jn(ne,ee,1,J)),te=X.attributes.position,oe=X.attributes.uv,_e=Ce(0,0,0);for(let De=0;De<te.count;De++){let it=oe.getX(De),$=W+(me-W)*it;ne.getPointAt(it,_e),te.setXYZ(De,_e.x+(te.getX(De)-_e.x)*$*k,_e.y+(te.getY(De)-_e.y)*$,_e.z+(te.getZ(De)-_e.z)*$)}return o(X)}let x=()=>n(8558260,{metalness:.32,roughness:.34}),h=()=>n(12899044,{metalness:.5,roughness:.26}),y=()=>n(2898e3,{metalness:.5,roughness:.4}),T=()=>n(16569866,{metalness:.2,roughness:.4}),v=()=>r("mR",()=>e(16719685,1.35)),b=()=>r("mC",()=>e(3528959,1.7)),E=()=>r("mH",()=>new yt({color:new ze(3,3,3)})),d=(H,W)=>r("mb"+H,()=>{let me=new Map,ee=[];for(let[k,ne,X]of W())me.has(ne)||me.set(ne,[]),me.get(ne).push(k),X||ee.push(k);let J=[...me].map(([k,ne])=>({g:Lt(ne),m:k}));return J.ink=ee.length?i(Lt(ee)):null,J});function S(H,W,me=0,ee=0,J=0){let k=new Qe;k.position.set(me,ee,J);for(let ne of H){let X=new je(ne.g,ne.m);X.castShadow=!ne.m.isMeshBasicMaterial,X.receiveShadow=X.castShadow,X.userData.m=ne.m,k.add(X)}return H.ink&&k.add(new je(H.ink,t)),W.add(k),k}let F={};F[0]=()=>{let H=new Qe,W=new Qe;H.add(W);let me=(k,ne,X,te)=>{let oe=new yn(1,9,7,0,wn,0,Math.PI*.5);return oe.scale(1.5*X,.98*X,1.3*X).translate(0,te,0),oe};S(d("crab",()=>{let k=[],ne=(X,te,oe,_e)=>{let De=o(me(0,0,X,te)),it=De.attributes.position;for(let $=0;$<it.count;$++)it.setX($,Math.max(oe,Math.min(_e,it.getX($))));return o(De)};k.push([ne(.95,1.32,-9,9),y()],[ne(1.03,1.32,-.36,.36),x()],[ne(1,1.32,.46,9),x()],[ne(1,1.32,-9,-.46),x()]),k.push([o(m([[0,.78],[.75,.8],[1.26,1.08],[1.32,1.3],[0,1.34]],12).scale(1.12,1,1)),y()]),k.push([c(.62,.16,.5,0,2.3,.1),h()],[c(.4,.06,.12,0,2.4,.2,.02),b(),1],[c(.4,.06,.12,0,2.4,-.02,.02),b(),1]);for(let X of[-1,1])k.push([c(.66,.78,1.1,X*1.5,1.62,.1,.12),x()],[c(.2,.5,.72,X*1.86,1.62,.12,.06),h()],[f(.17,X*1.5,1.66,.68),v(),1],[g(.25,.1,Ce(0,0,1),Ce(X*1.5,1.66,.65)),y()],[c(.34,.07,.5,X*.92,2.13,.05,.02).rotateZ(0),T()]);for(let[X,te,oe]of[[0,1.66,.19],[-.4,1.4,.23],[.4,1.4,.23]])k.push([g(oe+.09,.2,Ce(X*.35,.25,1),Ce(X,te,1.18-(te-1.4)*.5)),y()],[f(oe,X*1.03,te+.02,1.25-(te-1.4)*.5),v(),1]);for(let X of[-1,1])k.push([M([Ce(X*.26,1.06,1.12),Ce(X*.36,.84,1.42),Ce(X*.1,.6,1.5)],.13,.03,6,6),h()]);return k}),W);let ee=[];for(let k of[-1,1])for(let ne of[0,1,2]){let X=[.55,-.15,-.8][ne],te=S(d("leg"+k+ne,()=>{let oe=Ce(0,0,0),_e=Ce(k*.82,.42,[.32,0,-.35][ne]),De=Ce(k*1.24,-1.12,[.55,0,-.6][ne]),it=[[p(oe,_e,.2,.17),y()],[f(.25,_e.x,_e.y,_e.z,10),h()]];return it.push([M([_e,_e.clone().lerp(De,.42).add(Ce(k*.26,.1,0)),De],.3,.03,8,6,.8),x()],[c(.1,.42,.14,_e.x+k*.32,_e.y-.42,_e.z,.03),T()]),it}),H,k*1.18,1.14,X);te.userData.s=k,te.userData.p=(ne+(k>0?1:0))%2,ee.push(te)}let J=[-1,1].map(k=>{let ne=S(d("arm"+k,()=>[[p(Ce(0,0,0),Ce(k*.34,.05,.62),.19,.17),y()],[f(.24,k*.34,.05,.62,10),h()],[M([Ce(k*.34,.05,.6),Ce(k*.42,.02,1),Ce(k*.16,0,1.3)],.34,.24,6,7),x()],[M([Ce(k*.3,0,1.2),Ce(k*.38,0,1.62),Ce(k*-.1,0,2.02)],.26,.03,8,6),h()]]),H,k*.86,.98,.75),X=S(d("jaw"+k,()=>[[M([Ce(0,0,0),Ce(k*-.34,0,.34),Ce(k*-.22,0,.82)],.2,.03,8,6),h()]]),ne,k*.12,0,1.18);return{A:ne,J:X,s:k}});return{root:H,step(k,ne){let X=Math.min(1,ne.v/60),te=k*(6+X*9);W.position.y=.05*Math.sin(te*2)*(.4+X),W.rotation.z=.05*Math.sin(te)*X,ee.forEach(oe=>{let _e=Math.sin(te+oe.userData.p*Math.PI);oe.rotation.z=oe.userData.s*Math.max(0,_e)*.3*(.18+X),oe.rotation.y=Math.cos(te+oe.userData.p*Math.PI)*.26*X});for(let oe of J){let _e=Math.pow(Math.max(0,Math.sin(k*3.2+oe.s)),6);oe.J.rotation.y=oe.s*(-.34+.42*_e),oe.A.rotation.y=oe.s*.12*Math.sin(k*1.6),oe.A.rotation.x=-.12-.1*Math.sin(k*2.1+oe.s)}}}},F[2]=()=>{let H=new Qe,W=new Qe;H.add(W);let me=1.62,ee=me+.34,J=X=>X.rotateZ(-Math.PI/2),k=S(d("wheel",()=>{let X=[];X.push([o(J(m([[1.1,-.62],[1.42,-.62],[me,-.42],[me,.42],[1.42,.62],[1.1,.62],[1.1,-.62]].reverse(),22))),y()]);for(let te=0;te<22;te++)X.push([c(1.02,.12,.26,0,me+.02,0,.03).rotateX(te/22*wn),x()]);for(let te of[-1,1]){let oe=[[0,te*.5],[.55,te*.62],[.98,te*.5],[1.14,te*.46],[1.14,te*.3],[0,te*.3]];X.push([o(J(m(te>0?oe.reverse():oe,18))),x()]),X.push([J(new Tn(1.2,.085,6,30).rotateX(Math.PI/2).translate(0,te*.58,0)).toNonIndexed(),h()]);for(let _e=0;_e<6;_e++)X.push([c(.08,.34,.2,te*.6,.8,0,.02).rotateX(_e/6*wn),_e%2?v():T(),_e%2]),X.push([g(.07,.1,Ce(te,0,0),Ce(te*.6,.86,0),6).rotateX((_e+.5)/6*wn),h()])}for(let[te,oe,_e]of[[-.36,0,11],[0,.5,11],[.36,0,11]])for(let De=0;De<_e;De++)X.push([o(new As(.17,.46,7).translate(te,me+.26,0).rotateX((De+oe)/_e*wn)),h()]);return X}),W,0,ee,0);S(d("pods",()=>{let X=[[p(Ce(-1.05,0,0),Ce(1.05,0,0),.2,.2,10),y()]];for(let te of[-1,1])X.push([c(.5,.56,1.1,te*1.18,0,.1,.1),x()],[c(.08,.26,.5,te*1.45,.04,0,.02),v(),1],[c(.3,.08,.6,te*1.18,.3,.1,.03),T()]),X.push([p(Ce(te*1.18,0,.6),Ce(te*1.18,0,1.16),.2,.2,8),h()],[g(.13,.03,Ce(0,0,1),Ce(te*1.18,0,1.18),8),v(),1]);return X}),W,0,ee,0);let ne=0;return{root:H,step(X,te,oe){ne+=oe*(te.v>25?te.v/22.8/me:2.2),k.rotation.x=ne;let _e=te.v>60?0:1;W.rotation.z=.07*Math.sin(X*2.3)*_e,W.position.y=Math.abs(Math.sin(X*17))*.05}}};let C=()=>r("veins",()=>s(512,256,H=>{let W=H.createLinearGradient(0,0,0,256);W.addColorStop(0,"#2a6fd0"),W.addColorStop(.3,"#2b2f8c"),W.addColorStop(1,"#3a1f78"),H.fillStyle=W,H.fillRect(0,0,512,256),H.lineCap=H.lineJoin="round";for(let[me,ee]of[[24,"rgba(53,216,255,.28)"],[12,"#35d8ff"],[4,"#eaffff"]]){H.lineWidth=me,H.strokeStyle=ee;for(let J=0;J<8;J++){let k=J*64+32;H.beginPath(),H.moveTo(k,70),H.bezierCurveTo(k+26,96,k-24,118,k+6,150),H.stroke(),H.beginPath(),H.moveTo(k+32,118),H.lineTo(k+32+(J%2?9:-9),146),H.stroke()}H.beginPath();for(let J=0;J<=32;J++)H[J?"lineTo":"moveTo"](J*16,200+(J%2?10:-10));H.stroke()}})),N={value:0},D=H=>{let W=H.clone(),me=H.onBeforeCompile;return W.onBeforeCompile=ee=>{me&&me(ee),ee.uniforms.sw=N,ee.vertexShader=`uniform float sw;
`+ee.vertexShader.replace(/#include <begin_vertex>|vec3 transformed = position \+ normal \* 0.042;/,J=>J+`
{ float k = max(0., -position.y), a = atan(position.z, position.x); transformed.x += sin(sw * 3.2 + position.y * 2.1 + a * 2.) * k * .16; transformed.z += cos(sw * 2.7 + position.y * 2.4 + a * 3.) * k * .16; }`)},W.customProgramCacheKey=()=>"sway"+(H===t),W};F[5]=()=>{let H=new Qe,W=new Qe;H.add(W);let me=S(r("mbbell",()=>{let k=m([[1.42,-.06],[1.62,.02],[1.66,.2],[1.55,.62],[1.24,1.06],[.78,1.36],[.36,1.48],[0,1.5]],32),ne=r("bellM",()=>a(new ln({map:C(),emissive:16777215,emissiveMap:C(),emissiveIntensity:.55,metalness:.25,roughness:.16,envMapIntensity:1.5}))),X=[{g:k,m:ne}];return X.ink=i(k),X}),W);S(d("jelly",()=>{let k=[[o(m([[0,-.34],[.8,-.34],[1.3,-.2],[1.5,.02],[0,.04]],18)),y()],[f(.42,0,1.44,0).scale(1,1,1),b(),1],[new Tn(.48,.09,8,24).rotateX(Math.PI/2).translate(0,1.47,0).toNonIndexed(),h()]];for(let ne=0;ne<6;ne++){let X=ne/6*wn+Math.PI/2,te=Ce(Math.cos(X),-.12,Math.sin(X));k.push([g(.33,.36,te,te.clone().multiplyScalar(1.56),12),x()],[f(.22,te.x*1.72,te.y*1.7,te.z*1.72),v(),1])}return k}),W);let ee=r("mbcables",()=>{let k=[[],[],[]],ne=[];for(let te=0;te<9;te++){let oe=te/9*wn+.2,_e=te%3?.95:.5,De=1.5+te*7%4*.22,it=Math.cos(oe),$=Math.sin(oe),$t=Ce(it*_e*1.55,-De,$*_e*1.55);k[te%3].push(M([Ce(it*_e,-.25,$*_e),Ce(it*_e*1.05,-De*.5,$*_e*1.05),$t],.12,.06,9,6)),ne.push(M([$t,$t.clone().add(Ce(it*.05,-.36,$*.05))],.15,.02,3,6))}let X=[[k[0],D(h())],[k[1],D(T())],[k[2],D(x())],[ne,D(v())]].map(([te,oe])=>({g:Lt(te),m:oe}));return X.ink=i(Lt([...k.flat(),...ne])),X.inkM=D(t),X}),J=S(ee,W);return J.children[J.children.length-1].material=ee.inkM,{root:H,step(k,ne){N.value=k;let X=Math.sin(k*3.4);W.position.y=2.45+.16*Math.sin(k*1.9),me.scale.set(1-.05*X,1+.07*X,1-.05*X),W.rotation.x=Math.min(.35,ne.v/900),W.rotation.z=.06*Math.sin(k*1.3)}}};let I=()=>n(8677082,{metalness:.45,roughness:.22}),B=()=>n(4404606,{metalness:.4,roughness:.3}),G=()=>n(15655622,{metalness:.05,roughness:.5}),j=()=>n(3124882,{metalness:.15,roughness:.32}),Q=()=>n(1333327,{metalness:.2,roughness:.4}),ae=()=>n(5857418,{metalness:.1,roughness:.7}),se=()=>n(2961748,{metalness:.1,roughness:.75}),ue=()=>r("mV",()=>e(12078591,1.7)),Ee=()=>r("mT",()=>e(3014600,1.35)),Ae=()=>r("mP",()=>e(16734400,1.6)),qe=(H,W,me,ee,J,k,ne,X=14)=>l(new yn(H,X,X>>1).scale(W,me,ee).translate(J,k,ne)),fe=(H,W,me,ee,J,k,ne)=>Lt([o(new Qt(0,H,W*.35,6).translate(0,W*.82,0)),o(new Qt(H,H*.7,W*.65,6).translate(0,W*.325,0))]).rotateX(me).rotateZ(ee).translate(J,k,ne),we=(H,W,me,ee,J,k)=>()=>d(H,()=>[[M(W.slice(0,2).concat([W[1].clone().lerp(W[2],.1)]),me,me*.8,6,6),k()],[f(me*1.15,W[1].x,W[1].y,W[1].z,8),J()],[M([W[1],W[1].clone().lerp(W[2],.5).add(Ce(Math.sign(W[1].x)*.12,.05,0)),W[2]],me*.95,ee,7,6),J()]]),Ne=(H,W,me,ee)=>H.forEach(J=>{let k=Math.sin(W+J.userData.p*Math.PI);J.rotation.z=J.userData.s*Math.max(0,k)*.34*me,J.rotation.y=J.userData.s*Math.cos(W+J.userData.p*Math.PI)*.36*ee}),Ze=(H,W,me,ee,J,k,ne,X)=>{let te=new rr(H,1),oe=te.attributes.position;for(let _e=0;_e<oe.count;_e++){let De=oe.getX(_e),it=oe.getY(_e),$=oe.getZ(_e),$t=1+.13*Math.sin(De*5.1+X)*Math.cos(it*4.3+$*3.7+X);oe.setXYZ(_e,De*$t,it*$t,$*$t)}return o(te.scale(J,k,ne).translate(W,me,ee))},Be=()=>r("iris",()=>s(512,256,H=>{H.fillStyle="#efe6ff",H.fillRect(0,0,512,256);let W=128,me=128;H.strokeStyle="rgba(190,80,255,.55)",H.lineWidth=3;for(let J=0;J<26;J++){let k=J/26*wn;H.beginPath(),H.moveTo(W+Math.cos(k)*62,me+Math.sin(k)*62),H.quadraticCurveTo(W+Math.cos(k+.2)*90,me+Math.sin(k+.2)*90,W+Math.cos(k-.1)*(105+J%3*14),me+Math.sin(k-.1)*(105+J%3*14)),H.stroke()}let ee=H.createRadialGradient(W,me,8,W,me,64);ee.addColorStop(0,"#ffffff"),ee.addColorStop(.3,"#ff8be0"),ee.addColorStop(.62,"#a63dff"),ee.addColorStop(1,"#2a1260"),H.fillStyle=ee,H.beginPath(),H.arc(W,me,64,0,wn),H.fill(),H.strokeStyle="#160a34",H.lineWidth=7,H.stroke(),H.lineWidth=2,H.strokeStyle="rgba(255,255,255,.5)";for(let J=0;J<30;J++){let k=J/30*wn;H.beginPath(),H.moveTo(W+Math.cos(k)*26,me+Math.sin(k)*26),H.lineTo(W+Math.cos(k)*56,me+Math.sin(k)*56),H.stroke()}H.fillStyle="#0a0416",H.beginPath(),H.ellipse(W,me,11,38,0,0,wn),H.fill(),H.fillStyle="#fff",H.beginPath(),H.arc(W-20,me-24,9,0,wn),H.fill()})),nt=()=>r("mbeye",()=>{let H=new yn(1.16,28,18),W=r("eyeM",()=>a(new ln({map:Be(),emissive:16777215,emissiveMap:Be(),emissiveIntensity:.38,roughness:.08,metalness:0,envMapIntensity:1.4}))),me=[{g:H,m:W}];return me.ink=i(H),me});F[1]=()=>{let H=new Qe,W=new Qe;H.add(W);let me=S(nt(),W),ee=te=>S(d("lid"+te,()=>{let oe=new yn(1.27,20,6,0,wn,0,Math.PI*.42);te<0&&oe.rotateX(Math.PI);let _e=[[o(oe),I()]];for(let De=0;De<5;De++){let it=(De-2)*.5,$=1.16;_e.push([M([Ce(Math.sin(it)*$*.7,te*.86,Math.cos(it)*$*.55-.25),Ce(Math.sin(it)*$*1,te*1.3,-.35),Ce(Math.sin(it)*$*1.25,te*(1.7-Math.abs(it)*.35),-.95)],.17,.02,6,6),De%2?G():B()])}return _e}),W),J=ee(1),k=ee(-1);S(d("eyeback",()=>{let te=[[qe(1.22,1,1,.8,0,0,-.36),B()]];for(let oe of[-1,1])te.push([M([Ce(oe*1,0,-.3),Ce(oe*1.6,.25,-.5),Ce(oe*2.05,.05,.1)],.24,.03,8,6),I()],[f(.13,oe*1.24,.1,.02,8),ue(),1]);return te}),W);let ne=r("mbeyet",()=>{let te=[[],[]];for(let _e=0;_e<6;_e++){let De=_e/6*wn,it=Math.cos(De)*.5,$=Math.sin(De)*.4-.4;te[_e%2].push(M([Ce(it,-.9,$),Ce(it*1.3,-1.5,$*1.2),Ce(it*1.6,-2.1-_e%3*.16,$*1.5)],.13,.02,8,6))}let oe=[[te[0],D(I())],[te[1],D(ue())]].map(([_e,De])=>({g:Lt(_e),m:De}));return oe.ink=i(Lt(te.flat())),oe.inkM=D(t),oe}),X=S(ne,W);return X.children[X.children.length-1].material=ne.inkM,{root:H,step(te,oe){N.value=te,W.position.y=2.5+.18*Math.sin(te*2);let _e=Math.pow(Math.max(0,Math.sin(te*1.35)),40),De=Math.min(1,oe.v/260);J.rotation.x=-.5+_e*.75+De*.3,k.rotation.x=.5-_e*.75-De*.3;let it=Math.floor(te*.8);me.rotation.y=.28*Math.sin(it*12.9)*(1-De),me.rotation.x=-.24+.14*Math.sin(it*7.7),W.rotation.z=.08*Math.sin(te*1.4)}}},F[3]=()=>{let H=new Qe,W=[],me=J=>d("lar"+J,()=>{let k=[.98,1.08,1,.84,.62][J],ne=[[qe(k,1.08,.86,.74,0,0,0,18),J%2?j():Q()]];for(let X of[-1,1])ne.push([f(.15*k+.04,X*k*.98,.12,.12,8),Ee(),1],[M([Ce(X*k*.8,-.35,0),Ce(X*k*1.2,-.5,.05),Ce(X*k*1.3,-.82*k,.1)],.15,.04,5,5),Q()]);return ne.push([M([Ce(0,k*.7,.1),Ce(0,k*1.15,-.12),Ce(0,k*1.42,-.5)],.24,.02,6,6),Ae(),0]),ne}),ee=d("larf",()=>{let J=[];for(let[k,ne]of[[-.62,.95],[-.22,1.25],[.22,1.25],[.62,.95]])J.push([M([Ce(k*.7,.4,.5),Ce(k,ne*.8,.75),Ce(k*1.25,ne,1)],.1,.07,6,6),j()],[f(.21,k*1.28,ne+.08,1.05,10),Ee(),1]);return J.push([qe(.34,1.5,.6,.6,0,-.1,.72),Q()],[c(.5,.09,.1,0,-.1,.93,.03),Ae(),1]),J});for(let J=0;J<5;J++){let k=S(me(J),H,0,.95,1.1-J*.78);J||S(ee,k),W.push(k)}return{root:H,step(J,k){let ne=.5+Math.min(1,k.v/80)*.9;W.forEach((X,te)=>{let oe=Math.sin(J*5.5+te*1.15);X.position.y=.9-te*.05+.13*ne*oe,X.position.x=.12*ne*Math.sin(J*2.6+te*.9),X.scale.set(1-.05*oe*ne,1+.09*oe*ne,1+.12*ne*Math.cos(J*5.5+te*1.15))})}}},F[4]=()=>{let H=new Qe,W=new Qe;H.add(W),S(d("btl",()=>{let ne=[[qe(1,1.18,.62,1.35,0,1,-.35,18),B()],[qe(.82,1.15,.72,.7,0,1.12,.92,16),I()],[g(.5,.34,Ce(0,.12,1),Ce(0,1.18,1.46),9),G()]];for(let X of[-1,1])ne.push([f(.2,X*.66,1.32,1.3,10),Ae(),1],[M([Ce(X*.5,.95,1.35),Ce(X*1,.8,1.8),Ce(X*.62,.72,2.3)],.2,.03,8,6),G()],[qe(.5,1.2,.06,2,X*.55,1.5,-.5,10),ue(),1]);return ne}),W);let me=S(d("drl",()=>{let ne=[[o(new As(.42,1.7,9).rotateX(Math.PI/2).translate(0,0,.85)),G()]],X=[];for(let te=0;te<=26;te++){let oe=te/26,_e=oe*wn*2.6,De=.46*(1-oe)+.02;X.push(Ce(Math.cos(_e)*De,Math.sin(_e)*De,.05+oe*1.6))}return ne.push([M(X,.1,.03,48,5),Ae()]),ne}),W,0,1.2,1.55);me.rotation.order="YXZ",me.rotation.x=-.12;let ee=[-1,1].map(ne=>{let X=S(d("ely"+ne,()=>{let te=new yn(1,14,8,ne>0?Math.PI*.5:-Math.PI*.5,Math.PI,0,Math.PI*.55).scale(1.3,.86,1.55).translate(0,0,-.95),oe=[[o(te),I()]];for(let _e of[-.25,-.95,-1.6])oe.push([qe(.17,1,.45,1,ne*.66,.68-Math.abs(_e+.9)*.16,_e,8),Ee(),1]);return oe}),W,ne*.05,.98,.55);return X.userData.x=ne,X}),J=[];for(let ne of[-1,1])for(let X of[0,1,2]){let te=S(we("btleg"+ne+X,[Ce(0,0,0),Ce(ne*.75,.32,[.4,0,-.4][X]),Ce(ne*1.2,-.92,[.7,.05,-.75][X])],.17,.03,I,B)(),H,ne*.95,.92,[.75,-.1,-.9][X]);te.userData.s=ne,te.userData.p=(X+(ne>0?1:0))%2,J.push(te)}let k=0;return{root:H,step(ne,X,te){let oe=Math.min(1,X.v/160);k+=te*(4+oe*26),me.rotation.z=k;let _e=ne*(7+oe*12);Ne(J,_e,.25+oe,oe),W.position.y=.05*Math.sin(_e*2)+oe*.12;for(let De of ee)De.rotation.z=-De.userData.x*(.03+oe*.42+oe*.1*Math.sin(ne*46)),De.rotation.y=De.userData.x*oe*-.3}}},F[6]=()=>{let H=new Qe;S(d("podroot",()=>{let J=[[o(m([[0,.98],[.62,.95],[.92,.62],[.72,.2],[0,.12]].reverse(),9)),Q()]];for(let k=0;k<7;k++){let ne=k/7*wn+.2,X=1.75+k*5%3*.24,te=Math.cos(ne),oe=Math.sin(ne);J.push([M([Ce(te*.5,.62,oe*.5),Ce(te*1.15,.6,oe*1.15),Ce(Math.cos(ne+.24)*X,.08,Math.sin(ne+.24)*X)],.3,.04,8,6),k%2?j():Q()]),k%2&&J.push([f(.13,te*1.12,.8,oe*1.12,8),Ae(),1])}return J}),H);let W=new Qe;W.position.y=1.15,H.add(W),S(d("podneck",()=>[[M([Ce(0,-.35,0),Ce(0,.2,-.12),Ce(0,.6,.1)],.55,.46,6,9),j()],[qe(.78,1,.86,1,0,.82,.12,14),Q()]]),W);let me=S(d("podseed",()=>[[qe(.52,1,1,1,0,0,0,14),Ae(),1]]),W,0,1.2,.5),ee=[];for(let J=0;J<6;J++){let k=new Qe;k.position.set(0,1,.32),k.rotation.set(.72,0,0),W.add(k);let ne=new Qe;ne.rotation.y=J/6*wn,k.add(ne);let X=S(d("petal"+J%2,()=>{let te=new On;te.moveTo(-.3,0),te.quadraticCurveTo(-.62,.75,0,1.62),te.quadraticCurveTo(.62,.75,.3,0);let oe=new Wn(te,{depth:.1,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1,curveSegments:6}),_e=oe.attributes.position;for(let De=0;De<_e.count;De++)_e.setZ(De,_e.getZ(De)+.42*Math.sin(Math.min(1,_e.getY(De)/1.62)*Math.PI)-Math.abs(_e.getX(De))*.4);return[[o(oe),J%2?I():j()],[M([Ce(0,.15,-.04),Ce(0,.8,.36),Ce(0,1.4,.06)],.06,.03,6,5),Ee(),1]]}),ne,0,0,.5);ee.push(X)}return{root:H,step(J){let k=.5+.5*Math.sin(J*2.2),ne=.12+.62*k*k;ee.forEach((te,oe)=>{te.rotation.x=ne+.05*Math.sin(J*5+oe)});let X=.75+.35*k;me.scale.setScalar(X),W.rotation.x=.1+.08*Math.sin(J*2.2+1),W.rotation.z=.1*Math.sin(J*1.2)}}},F[7]=()=>{let H=new Qe,W=new Qe;H.add(W),S(d("hnd",()=>{let ne=[[M([Ce(0,1.35,1),Ce(0,1.62,.2),Ce(0,1.42,-.7),Ce(0,1.3,-1.45)],.74,.34,12,9,.9),B()],[qe(.8,1.02,.9,.85,0,1.45,.62,14),I()]];for(let X=0;X<6;X++){let te=.95-X*.45,oe=[.62,.95,1.05,.85,.62,.42][X],_e=1.95-Math.abs(X-1.5)*.09;ne.push([M([Ce(0,_e-.2,te),Ce(0,_e+oe*.55,te-.22),Ce(0,_e+oe,te-.72)],.2,.02,6,5),X%2?G():ue(),X%2?0:1])}for(let X of[-1,1])for(let te of[.55,.1,-.35])ne.push([c(.06,.34,.12,X*.78-X*Math.abs(te-.4)*.16,1.5,te,.02),Ee(),1]);return ne}),W);let me=S(d("hhd",()=>{let ne=[[M([Ce(0,0,-.1),Ce(0,.16,.5),Ce(0,-.06,1.35)],.5,.2,9,8,1.1),I()],[M([Ce(0,.32,.05),Ce(0,.42,.55),Ce(0,.16,1.36)],.26,.1,8,6,1.5),G()]];for(let X of[-1,1])ne.push([M([Ce(X*.36,.3,.1),Ce(X*.7,.62,-.3),Ce(X*.62,.95,-.95)],.17,.02,8,6),G()],[qe(.13,.7,.8,1.7,X*.4,.2,.55,8),Ae(),1],[qe(.09,.7,.8,1.6,X*.34,.14,.95,8),Ae(),1]);return ne}),W,0,1.5,1.05),ee=S(d("hjw",()=>[[M([Ce(0,0,0),Ce(0,-.08,.5),Ce(0,.02,1.1)],.28,.08,7,6,1.3),B()]]),me,0,-.26,.15),J=S(d("htl",()=>[[M([Ce(0,0,0),Ce(0,.4,-.7),Ce(0,1,-1.1),Ce(0,1.5,-.95)],.24,.05,12,6),I()],[M([Ce(0,1.4,-1),Ce(0,1.8,-.75),Ce(0,1.86,-.3)],.2,.02,6,5),Ae(),1]]),W,0,1.32,-1.4),k=[];for(let ne of[-1,1])for(let X of[0,1,2]){let te=S(we("hleg"+ne+X,[Ce(0,0,0),Ce(ne*.62,.25,[.5,-.1,-.5][X]),Ce(ne*.95,-1.38,[.55,.05,-.35][X])],.22,.05,I,B)(),H,ne*.52,1.38,[.8,-.1,-1.05][X]);te.userData.s=ne,te.userData.p=(X+(ne>0?1:0))%2,k.push(te)}return{root:H,step(ne,X){let te=Math.min(1,X.v/150),oe=ne*(5+te*13);Ne(k,oe,.2+te,.15+te*1.2),W.position.y=.07*Math.sin(oe*2)*(.4+te),W.rotation.x=.05*Math.sin(oe)*te,me.rotation.x=.08*Math.sin(ne*2.3)+te*.16,ee.rotation.x=.1+.2*Math.max(0,Math.sin(ne*2.8))+te*.18,J.rotation.y=.45*Math.sin(ne*3.1)}}},F[8]=()=>{let H=new Qe,W=new Qe;H.add(W),S(d("rck",()=>{let J=[[Ze(1.25,0,1.28,-.15,1.28,.78,1.16,1),ae()],[Ze(.9,0,.92,-.1,1.5,.66,1.4,4),se()]];for(let k of[-1,1])J.push([Ze(.62,k*1.38,1.42,.35,1,.9,1.1,k+3),ae()],[M([Ce(k*1,.98,1.1),Ce(k*1.2,.9,1.6),Ce(k*.8,.7,2)],.27,.04,7,5),G()]);return[[0,1.5,0,-.12,0,-.1,.36],[.55,1.15,.45,.02,.5,.1,.27],[-.55,1.25,-.45,.02,-.5,.12,.29],[.3,.95,.2,-.65,.3,-.7,.24],[-.32,1,-.25,-.7,-.3,-.72,.25],[.05,.75,0,.6,0,.6,.2],[.98,.7,.85,.1,.95,-.2,.18],[-.98,.75,-.85,.1,-.95,-.2,.18]].forEach(([k,ne,X,te,,oe,_e],De)=>J.push([fe(_e,ne,te*.9,-X*.75,k,1.85-Math.abs(k)*.18,oe),De%3===1?Ee():De%3?ue():Ae()])),J}),W);let me=S(d("rckh",()=>[[Ze(.62,0,0,.1,1.15,.82,1,7),ae()],[c(.86,.13,.14,0,.08,.7,.04),Ae(),1],[c(1.02,.3,.3,0,.3,.5,.08),se()]]),W,0,1,1.25),ee=[];for(let J of[-1,1])for(let k of[0,1]){let ne=S(d("rckl"+J+k,()=>[[Ze(.44,J*.2,-.3,0,1,1.25,1,J+k),se()],[Ze(.42,J*.28,-.74,.08,1.2,.62,1.3,J+k+2),ae()]]),H,J*1.05,1,k?-.95:.8);ne.userData.s=J,ne.userData.p=(k+(J>0?1:0))%2,ee.push(ne)}return{root:H,step(J,k){let ne=Math.min(1,k.v/60),X=J*(3+ne*5);ee.forEach(te=>{let oe=Math.sin(X+te.userData.p*Math.PI);te.position.y=1+Math.max(0,oe)*.3*(.12+ne),te.rotation.x=-.3*Math.cos(X+te.userData.p*Math.PI)*ne}),W.position.y=.05*Math.sin(X*2)*(.5+ne)+.02*Math.sin(J*2),W.rotation.z=.06*Math.sin(X)*ne,me.rotation.y=.25*Math.sin(J*1.1)}}};let Ct={};return{kit:{horn:M,gem:fe,rough:Ze,ball:f,bake:d,put:S,eyeB:nt},has:H=>!!F[H],take(H){let W=(Ct[H]||(Ct[H]=[])).pop()||F[H]();return W.all||(W.all=[],W.root.traverse(me=>{me.isMesh&&me.userData.m&&(me.userData.m=me.material,W.all.push(me))})),W.yaw=null,W},give(H,W){Ct[H].push(W)},step(H,W,me,ee){H.yaw==null&&(H.yaw=ee.dir||0);let J=(ee.dir==null?0:ee.dir-H.yaw)%wn;if(J>Math.PI&&(J-=wn),J<-Math.PI&&(J+=wn),H.yaw+=J*(1-Math.exp(-me*9)),H.root.rotation.y=H.yaw,H.step(W+(H.ph||(H.ph=Math.random()*9)),ee,me),H.hot!==ee.flash){H.hot=ee.flash;for(let k of H.all)k.material=ee.flash?E():k.userData.m}}}}var Hs=Math.PI*2,vs=(n,e,t)=>new V(n,e,t),Ci=(n,e,t)=>vs(Math.cos(e)*n,t,Math.sin(e)*n),gh=n=>()=>(n=(n*16807+11)%2147483647)/2147483647,xh=n=>{let e=7;for(let t of n)e=(e*31+t.charCodeAt(0))%999983;return e+1};function Fp({paint:n,neon:e,once:t,kit:i}){let{horn:s,gem:r,rough:a,ball:o,bake:l,put:c,eyeB:f}=i,m=()=>n(15655622,{metalness:.05,roughness:.5}),u=()=>n(4864658,{metalness:.75,roughness:.16}),p=()=>n(4143724,{metalness:.15,roughness:.7}),g=()=>n(3877490,{metalness:.3,roughness:.3}),M=()=>n(2064240,{metalness:.2,roughness:.35}),x=(N,D=1.6)=>t("bg"+N+D,()=>e(N,D)),h={hunter:[6,.72,.42,.13,.55,0],guardian:[5,.5,.2,.3,.3,1],mechcat:[5,.7,.3,.17,.75,0],cactus:[12,.62,.5,.1,.05,0],erin:[4,.55,.22,.34,.25,1],jack:[7,.62,.3,.14,.7,0]};function y(N,D,I){return l("wild"+N+(I?"B":""),()=>{let[B,G,j,Q,ae,se]=h[N]||[7,.6,.34,.15,.5,0],ue=gh(xh(N)),Ee=[],Ae=n(new ze(I?9049136:D).lerp(new ze(I?2752528:1862226),.45).getHex(),{metalness:.25,roughness:.28}),qe=x(I?16719685:6160296,1.35);for(let we=0;we<B;we++){let Ne=(we+ue()*.35)/B*Hs,Ze=.78+ue()*.4,Be=G*Ze,nt=ae*Ze;Ee.push([s([Ci(.86,Ne,1.52),Ci(1.12+Be*.35,Ne-nt*.28,1.6+j*Ze),Ci(1.12+Be,Ne-nt,1.62+j*Ze*.55)],Q*(.85+ue()*.3),.02,9,se?5:7,1),we%3===1?m():Ae]);let Ct=Ne+Math.PI/B,H=.98+ue()*.12;Ee.push([o(.07+ue()*.045,Math.cos(Ct)*H,1.66,Math.sin(Ct)*H,8),qe,1])}let fe=[];for(let we=0;we<=40;we++){let Ne=we/40*Hs;fe.push(Ci(.8+.07*Math.sin(Ne*B),Ne,1.64+.05*Math.cos(Ne*B*1.5)))}return Ee.push([s(fe,.06,.06,60,5),n(3121012,{metalness:.1,roughness:.4})]),Ee})}function T(N,D){return l("void"+N+(D?"B":""),()=>{let I=gh(xh(N)+77),B=4+Math.floor(I()*3),G=[],j=x(D?16719685:[12999935,16734400,7321343][xh(N)%3],1.7);for(let Q=0;Q<B;Q++){let ae=(Q+I()*.4)/B*Hs,se=1.36+I()*.22,ue=.62+I()*.5,Ee=1.78+I()*.25,Ae=.15+I()*.08,qe=1.15+I()*.3,fe=new Ot().makeRotationY(-ae).multiply(new Ot().makeTranslation(se,Ee,0)).multiply(new Ot().makeRotationX(qe)),we=(Ne,Ze)=>G.push([Ne.applyMatrix4(fe),Ze,Ze===j?1:0]);we(r(Ae,ue,0,0,0,-ue/2,0),u()),we(r(Ae*.55,ue*.5,0,0,Ae*.55,-ue*.35,0),n(9268202,{metalness:.5,roughness:.15})),we(new Qt(.035,.035,ue*.9,4).toNonIndexed().translate(Ae*.9,0,0),j),we(o(.05,0,-ue*.62,0,6),j)}return G})}function v(N,D){if(N.fac==="wild"){let I=c(y(N.c,N.color,N.boss),D.cg);I.children[0].onBeforeRender=()=>{let B=Math.sin(performance.now()/420),G=1+.035*B;I.scale.set(G,1,G),I.position.y=.02*B}}if(N.fac==="void"){let I=c(T(N.c,N.boss),D.pg),B=c(f(),D.pic,0,.02,.92),G=xh(N.c),j=()=>{let ae=performance.now()/1e3+G%9;I.rotation.y=-ae*.8,I.position.y=.05*Math.sin(ae*2.1);let se=Math.floor(ae*.9),ue=Math.pow(Math.max(0,Math.sin(ae*1.7)),60);B.rotation.set(-.8+.16*Math.sin(se*7.3),.5*Math.sin(se*12.9),0),B.scale.set(.3,.3*(1-.85*ue),.3)};j(),I.children[0].onBeforeRender=j;let Q=new je(t("eyerim",()=>new Tn(.345,.06,7,20).rotateX(-.8)),n(N.boss?5900834:3877490,{metalness:.6,roughness:.2}));Q.position.copy(B.position),D.pic.add(Q)}}let b=(N,D,I,B,G)=>{let j=c(f(),N,D,I,B);j.scale.setScalar(G);let Q=vs(),ae=Math.abs(D*7+B);return j.children.forEach(se=>{se.castShadow=se.receiveShadow=!1}),j.children[0].onBeforeRender=(se,ue,Ee)=>{let Ae=performance.now()/1e3+ae,qe=Math.floor(Ae*.5);Q.copy(Ee.position),Q.x+=6*Math.sin(qe*5.1),Q.y-=9,j.lookAt(Q),j.scale.y=G*(1-.92*Math.pow(Math.max(0,Math.sin(Ae*.8)),90))},j},E=(N,D,I,B,G,j)=>{N.push([s([D,I,B],G,.03,10,6),j%3===2?M():g()]);let Q=.13*G/.3+.06,ae=D.clone().multiplyScalar(.25).add(I.clone().multiplyScalar(.5)).add(B.clone().multiplyScalar(.25));N.push([o(Q+.07,ae.x,ae.y+G*.85,ae.z,8),x(j%2?3014600:16734400,1.4),1])},d=(N,D)=>{let I=new Map;for(let[G,j,Q]of N){let ae=j.uuid+(Q?1:0);I.has(ae)||I.set(ae,[j,[]]),I.get(ae)[1].push(G)}let B=new Qe;for(let[G,j]of I.values()){let Q=new je(Lt(j),G);Q.receiveShadow=!G.isMeshBasicMaterial,B.add(Q)}return D.add(B),B},S=(N,D,I,B,G,j)=>{if(N.push([a(j,I,B,G,1.2,.8,1,D()*9),p()]),D()<.55)for(let Q=0;Q<2;Q++)N.push([r(j*.22,j*(.9+D()*.6),(D()-.5)*.8,(D()-.5)*.9,I+(Q-.5)*j*.6,B+j*.5,G),x([12999935,16734400,7321343][Math.floor(D()*3)],1.3),1])};function F(N,D,I){let B=I.R,G=gh(I.seed||5),j=[],Q=ae=>I.gates.some(se=>Math.abs(((ae-se.a)%Hs+Hs*1.5)%Hs-Math.PI)<se.half+.14);if(D.k===1){let ae=Math.round(9+D.n*13);for(let se=0;se<ae;se++){let ue=(se+G()*.6)/ae*Hs,Ee=Math.sin(ue)>.35;if(Q(ue)||I.road&&Ee)continue;let Ae=Ee?I.WH+.25:I.WH*1.5+.3+G()*.7;E(j,Ci(B+2.9,ue+.1,-1.9),Ci(B+1.75,ue,Ae),Ci(B+.3,ue-.12-G()*.12,Ae*.5),.2+.16*D.n,se)}d(j,N)}if(D.k===2){for(let ae=0;ae<10;ae++){let se=.3-ae*.415,ue=Math.sin(se);ue<-.72||Q(se)||I.road&&ue>.35||j.push([s([Ci(B+1.7,se,-.8),Ci(B+3.5,se,2),Ci(B+2.9,se,4.4),Ci(B+1.2,se,5.8)],.42,.04,14,7),m()])}for(let ae=0;ae<26;ae++){let se=G()*Hs,ue=Math.sin(se)>.2,Ee=15.5+G()*13;I.road&&ue||S(j,G,Math.cos(se)*Ee,ue?-5-G()*3:-5+G()*11,Math.sin(se)*Ee,.5+G()*1.5)}d(j,N),I.gates.some(ae=>ae.goal)?(b(N,-9.5,1.6,-19,2.7),b(N,9.5,.4,-18,1.8)):(b(N,-17,.5,-14,2.4),b(N,17.5,-.5,-13,2)),I.road||b(N,-7.5,-4.6,13,1.5)}}function C(N,D,I){let B=gh(I.seed||9),G=I.w+.5,j=I.z0-I.z1,Q=D.k===2?5.5:11-5*D.n,ae=[],se=0,ue=()=>{ae.length&&d(ae,N),ae=[]};for(let Ee=5,Ae=0;Ee<j-4;Ee+=Q,Ae++){let qe=I.z0-Ee,fe=Ae%2?1:-1;if(Math.floor(Ee/90)!==se&&(se=Math.floor(Ee/90),ue()),D.k===1)for(let we of B()<D.n?[-1,1]:[fe]){let Ne=qe+(B()-.5)*3;E(ae,vs(we*(G+1.9),-2.6,Ne+.8),vs(we*(G+.7),3+B()*.9,Ne),vs(we*(G-1.5),1.5,Ne-1.6),.26+.16*D.n,Ae)}else{if(S(ae,B,fe*(G+1.9+B()*3.4),-2+B()*5,qe,.6+B()*1.4),Ae%3===0)for(let we of[-1,1])ae.push([s([vs(we*(G+.5),-1.4,qe),vs(we*(G+1.5),1.6,qe),vs(we*(G+1),3.7,qe-.3),vs(we*(G-.9),5,qe-.7)],.36,.04,12,6),m()]);Ae%9===5&&b(N,fe*(G+1.9),2.6,qe-2.7,1.5)}}ue()}return{dressTop:v,arena:F,road:C}}var ti=Math.PI*2,sf=(n,e,t)=>Math.max(e,Math.min(t,n)),Go=40,Nn=26;function Op({bowl:n,gridFloor:e,scene:t,U:i,paint:s,steel:r,neon:a,inkMat:o,inkOf:l,cvTex:c,add:f,glowTex:m,colOf:u,once:p,cel:g,CYAN:M,PINK:x}){let h=w=>w/i,y=270,T=470,v=w=>(w-y)/i,b=w=>(w-T)/i,E=w=>{w=w.index?w.toNonIndexed():w;for(let U of Object.keys(w.attributes))["position","normal","uv"].includes(U)||w.deleteAttribute(U);return w.morphAttributes={},w},d=(w,U,z,Z=0,ce=0,K=0)=>new Rn(h(w),h(U),h(z)).translate(h(Z),h(ce),h(K)),S=(w,U,z,Z=20,ce=0)=>new Qt(h(w),h(U),h(z),Z).translate(0,h(ce+z/2),0),F=(w,U,z=0,Z=36)=>new Tn(h(w),h(U),8,Z).rotateX(Math.PI/2).translate(0,h(z),0),C=(w,U,z=.5)=>new Zt(h(w),h(U)).rotateX(-Math.PI/2).translate(0,h(z),0),N=(w,U=.5,z=40)=>new fs(h(w),z).rotateX(-Math.PI/2).translate(0,h(U),0);function D(w,U,z,Z,ce=[0,0,1,0,1,1,0,1]){let K=new Ft,_=[w,U,z,w,z,Z],R=[0,1,2,0,2,3];return K.setAttribute("position",new lt(_.flat(),3)),K.setAttribute("uv",new lt(R.flatMap(P=>[ce[P*2],ce[P*2+1]]),2)),K.computeVertexNormals(),K}function I(w,U,z){let Z=new V(...w),ce=new V(...U),K=Z.distanceTo(ce),_=new Qt(z,z,K,6);return _.applyQuaternion(new Vn().setFromUnitVectors(new V(0,1,0),ce.clone().sub(Z).normalize())),_.translate((Z.x+ce.x)/2,(Z.y+ce.y)/2,(Z.z+ce.z)/2)}let B=w=>(w.wrapS=w.wrapT=Ui,w.anisotropy=8,w),G=w=>B(Object.assign(new vn(w),{colorSpace:fn,needsUpdate:!0})),j=(w,U)=>n(Math.hypot(v(w),b(U))),Q=(w,U,z=24)=>Math.max(j(w,U),j(w-z,U),j(w+z,U),j(w,U-z),j(w,U+z)),ae=()=>p("hazT",()=>B(c(64,64,w=>{w.fillStyle="#fcee0a",w.fillRect(0,0,64,64),w.fillStyle="#0b0b0f";for(let U of[-64,0,64])w.beginPath(),w.moveTo(U,64),w.lineTo(U+32,64),w.lineTo(U+96,0),w.lineTo(U+64,0),w.fill()}))),se=(w=16777215)=>p("hazM"+w,()=>g(new ln({map:ae(),color:w,metalness:.35,roughness:.42}))),ue=p("ledT",()=>B(c(128,8,w=>{w.fillStyle="#000",w.fillRect(0,0,128,8),w.fillStyle="#fff",w.fillRect(0,0,26,8)}))),Ee=p("chevT2",()=>B(c(64,64,w=>{let U=w.createLinearGradient(0,64,0,0);U.addColorStop(0,"#123a6a"),U.addColorStop(1,"#5a1f6e"),w.fillStyle=U,w.fillRect(0,0,64,64),w.lineWidth=11,w.lineJoin="round",w.strokeStyle="#dff8ff",w.beginPath(),w.moveTo(8,48),w.lineTo(32,20),w.lineTo(56,48),w.stroke()}))),Ae=p("windT",()=>B(c(128,256,w=>{w.lineCap="round";for(let U=0;U<9;U++){let z=8+U*14,Z=U*97%256,ce=50+U*31%60;for(let K of[0,256,-256]){let _=w.createLinearGradient(0,Z+K+ce,0,Z+K);_.addColorStop(0,"rgba(210,255,246,0)"),_.addColorStop(1,"rgba(230,255,250,.95)"),w.strokeStyle=_,w.lineWidth=4,w.beginPath(),w.moveTo(z,Z+K+ce),w.lineTo(z,Z+K),w.moveTo(z-6,Z+K+9),w.lineTo(z,Z+K),w.lineTo(z+6,Z+K+9),w.stroke()}}}))),qe=p("swirlT",()=>c(256,256,w=>{w.translate(128,128);let U=w.createRadialGradient(0,0,8,0,0,126);U.addColorStop(0,"#fff"),U.addColorStop(.25,"rgba(255,255,255,.55)"),U.addColorStop(1,"rgba(255,255,255,.12)"),w.fillStyle=U,w.beginPath(),w.arc(0,0,126,0,ti),w.fill(),w.strokeStyle="#fff",w.lineCap="round";for(let z=0;z<5;z++){w.beginPath();for(let Z=0;Z<=30;Z++){let ce=z*ti/5+Z*.12,K=14+Z*3.6;w[Z?"lineTo":"moveTo"](Math.cos(ce)*K,Math.sin(ce)*K)}w.lineWidth=9,w.stroke()}})),fe=p("hexT",()=>B(c(128,111,w=>{w.fillStyle="rgba(255,255,255,.22)",w.fillRect(0,0,128,111),w.strokeStyle="#fff",w.lineWidth=5;let U=(z,Z)=>{w.beginPath();for(let ce=0;ce<6;ce++)w[ce?"lineTo":"moveTo"](z+Math.cos(ce*ti/6)*37,Z+Math.sin(ce*ti/6)*37);w.closePath(),w.stroke()};for(let[z,Z]of[[0,0],[128,0],[0,111],[128,111],[64,55]])U(z,Z)}))),we=()=>p("flameT",()=>c(96,160,w=>{for(let[U,z,Z]of[[44,156,"255,70,10"],[32,122,"255,140,20"],[20,84,"255,225,110"],[10,46,"255,255,240"]]){let ce=w.createLinearGradient(0,160,0,160-z);ce.addColorStop(0,`rgba(${Z},.95)`),ce.addColorStop(.6,`rgba(${Z},.8)`),ce.addColorStop(1,`rgba(${Z},0)`),w.fillStyle=ce,w.beginPath(),w.moveTo(48-U*.6,160),w.bezierCurveTo(48-U*1.3,160-z*.35,48-U*.2,160-z*.55,50,160-z),w.bezierCurveTo(48+U*.5,160-z*.6,48+U*1.25,160-z*.4,48+U*.6,160),w.fill()}})),Ne=()=>p("iceT",()=>c(512,384,w=>{let U=w.createLinearGradient(0,0,512,384);U.addColorStop(0,"#2f6f9c"),U.addColorStop(.5,"#4d9cc4"),U.addColorStop(1,"#2a5f8e"),w.fillStyle=U,w.fillRect(0,0,512,384);let z=5,Z=()=>(z=z*16807%2147483647)/2147483647;for(let ce=0;ce<26;ce++){let K=Z()*512,_=Z()*384,R=Z()*6.3;w.fillStyle=`rgba(${ce%2?"200,240,255":"20,60,110"},${.08+Z()*.12})`,w.beginPath();for(let P=0;P<4;P++){let O=R+P*1.5+Z()*.6,q=30+Z()*80;w.lineTo(K+Math.cos(O)*q,_+Math.sin(O)*q)}w.fill()}w.lineCap="round";for(let ce=0;ce<9;ce++){let K=Z()*512,_=Z()*384,R=Z()*6.3;w.beginPath(),w.moveTo(K,_);for(let P=0;P<7;P++)R+=(Z()-.5)*1.1,K+=Math.cos(R)*38,_+=Math.sin(R)*38,w.lineTo(K,_);w.strokeStyle="rgba(255,255,255,.75)",w.lineWidth=2.5,w.stroke(),w.strokeStyle="rgba(190,240,255,.25)",w.lineWidth=8,w.stroke()}w.strokeStyle="rgba(235,250,255,.5)",w.lineWidth=26,w.strokeRect(0,0,512,384)})),Ze={},Be=(w,U,z=256,Z=64,ce="#0a0d18")=>Ze[w+U+z]||(Ze[w+U+z]=c(z,Z,K=>{K.fillStyle=ce,K.beginPath(),K.moveTo(14,2),K.lineTo(z-2,2),K.lineTo(z-14,Z-2),K.lineTo(2,Z-2),K.closePath(),K.fill(),K.lineWidth=5,K.strokeStyle=U,K.stroke();let _=Z*.72;do K.font=`italic 900 ${_}px Rajdhani, "Noto Sans TC", "Microsoft JhengHei", sans-serif`,_-=2;while(K.measureText(w).width>z-44&&_>10);K.textAlign="center",K.textBaseline="middle",K.fillStyle=U,K.fillText(w,z/2,Z/2+3)})),nt=(w,U,z,Z)=>new yt({map:Be(w,U,z,Z),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-3,color:new ze(1.15,1.15,1.15)}),Ct=(w,U=.5)=>f(null,w,U),H=s,W=(w,U,z,Z=0)=>{let ce=new je(w,U);return ce.castShadow=!!(Z&1),ce.receiveShadow=!!(Z&2),z.add(ce),ce},me=[],ee=null,J={},k=new Map,ne=0,X=[],te=null,oe=null,_e=null,De=null,it=null,$=null,$t=[];function Rt(){ee&&(t.remove(ee),ee.traverse(w=>{w.geometry&&!w.userData.keep&&w.geometry.dispose()}),me.forEach(w=>w.dispose()),me=[],ee=null,X=[],te=null,oe=null)}function Kt(w){Rt(),_e=w,y=w.CX,T=w.CY,J=w.img,ee=new Qe,t.add(ee);let U=w.HW,z=y-U,Z=y+U,ce=w.y0,K=w.len-w.fun,_=w.top,R=ce-K,P=re=>ce-re,O=new ze(w.floorCol).lerp(new ze(16777215),.62).multiplyScalar(1.25),q=(re,ie,ge=.5)=>{let Le=G(re);return me.push(Le),g(new ln({map:Le,color:ie,roughness:.42,metalness:.25,envMapIntensity:.7,emissive:ie,emissiveMap:Le,emissiveIntensity:ge,side:Vt}))},pe={road:e(q(J.floor,O),h(U*2)/8,h(U),.6,1),deck:e(q(J.floor,O.clone().lerp(new ze(9425151),.6).multiplyScalar(1.45),.8),h(U*2)/8,h(U),.6,1.5),side:q(J.side,new ze(11187408),.12),ramp:q(J.top,new ze(14212848),.12),wall:H(4148592,{metalness:.6,roughness:.36}),dark:H(1514540,{metalness:.7,roughness:.5}),steel:H(6977164,{metalness:.8,roughness:.3}),yel:H(16576010,{roughness:.4}),haz:se(),nc:a(M,2.2),np:a(x,2),nr:a(16722517,2.4),ny:a(16576010,1.5),white:new yt({color:11450584,transparent:!0,opacity:.34,depthWrite:!1}),seam:new yt({color:329226,transparent:!0,opacity:.35,depthWrite:!1}),black:new yt({color:197642})},de={},xe=900,Me=(re,ie,ge,Le=!1)=>{let rt=Math.floor(ge/xe),et=de[rt]||(de[rt]={m:{},ink:[]});ie=E(ie),(et.m[re]||(et.m[re]=[])).push(ie),Le&&et.ink.push(ie)},Je=(re,ie,ge,Le)=>{let rt=U*2;return[(re-z)/rt,-Le/rt,(ie-z)/rt,-Le/rt,(ie-z)/rt,-ge/rt,(re-z)/rt,-ge/rt]},ot=(re,ie,ge,Le,rt,et=0)=>{for(let Mt=Le;Mt<rt-.01;){let vt=Math.min(rt,(Math.floor(Mt/xe)+1)*xe);Me(re,D([v(ie),h(et),b(vt)],[v(ge),h(et),b(vt)],[v(ge),h(et),b(Mt)],[v(ie),h(et),b(Mt)],Je(ie,ge,Mt,vt)),(Mt+vt)/2),Mt=vt+1e-6}},ut=[[R,ce]],tt=(re,ie)=>{ut=ut.flatMap(([ge,Le])=>ie<=ge||re>=Le?[[ge,Le]]:[[ge,re],[ie,Le]].filter(rt=>rt[1]-rt[0]>.5))};for(let re of w.chasms)tt(P(re.y+re.l),P(re.y));let ft={};for(let re of w.cells){let ie=re.grp,ge=ft[ie]||(ft[ie]=[1e9,-1e9,1e9,-1e9]);ge[0]=Math.min(ge[0],re.x-re.sw/2),ge[1]=Math.max(ge[1],re.x+re.sw/2),ge[2]=Math.min(ge[2],re.y-re.sl/2),ge[3]=Math.max(ge[3],re.y+re.sl/2)}for(let re in ft)tt(ft[re][2],ft[re][3]);for(let[re,ie]of ut){ot("road",z,Z,re,ie);for(let[ge,Le]of[[ie,1],[re,-1]])ge>R+1&&ge<ce-1&&(Me("side",D([v(z),h(-34),b(ge)],[v(Z),h(-34),b(ge)],[v(Z),0,b(ge)],[v(z),0,b(ge)],[0,0,5,0,5,1,0,1]),ge),Me("haz",d(U*2,5,9,0,1,0).translate(0,0,b(ge-Le*5)),ge,!1),Me("nr",d(U*2,3,3,0,-5,0).translate(0,0,b(ge+Le*2)),ge))}for(let re in ft){let ie=ft[re];ot("road",z,ie[0],ie[2],ie[3]),ot("road",ie[1],Z,ie[2],ie[3])}{let re=D([v(z),0,b(R)],[v(Z),0,b(R)],[v(y+w.gw),0,b(_)],[v(y-w.gw),0,b(_)],[0,0,1,0,.66,.7,.34,.7]);Me("road",re,R)}for(let[re,ie]of ut){for(let ge of[-1,1])for(let Le=re;Le<ie;Le+=xe){let rt=Math.min(ie,Le+xe);Me("white",C(4,rt-Le,.9).translate(v(y+ge*(U-56)),0,b((Le+rt)/2)),(Le+rt)/2)}for(let ge=Math.ceil(re/60)*60;ge+28<ie;ge+=60)Me("ny",C(5,26,.9).translate(0,0,b(ge+14)),ge);for(let ge=Math.ceil(re/240)*240;ge<ie;ge+=240)Me("seam",C(U*2,3,.7).translate(0,0,b(ge)),ge)}for(let re=0;re<10;re++)for(let ie=0;ie<2;ie++)Me((re+ie)%2?"black":"white",C(U/5,11,1.1).translate(v(z+(re+.5)*U/5),0,b(P(150)+5+ie*11)),P(150));if(w.noBoss)for(let re=-4;re<4;re++)for(let ie=0;ie<2;ie++)Me(re+ie&1?"black":"yel",C(w.gw/4,10,1.2).translate(v(y+(re+.5)*w.gw/4),0,b(_+14+ie*10)),_);for(let re=R;re<ce+24;re+=xe){let ie=Math.min(ce+24,re+xe),ge=(re+ie)/2;for(let Le of[-1,1])Me("dark",d(26,42,ie-re,0,-22,0).translate(v(y+Le*(U+12)),0,b(ge)),ge)}for(let re=60;re<K;re+=320)for(let ie of[-1,1])Me("dark",d(30,340,30,0,-190,0).translate(v(y+ie*(U+4)),0,b(P(re))),P(re)),Me(ie<0?"nc":"np",d(3,300,3,ie*17,-190,14).translate(v(y+ie*(U+4)),0,b(P(re))),P(re));let Jt=re=>{let ie=new On;return[[0,0],[0,Nn-6],[5,Nn],[21,Nn],[25,Nn-5],[25,-12],[0,-12]].forEach(([ge,Le],rt)=>ie[rt?"lineTo":"moveTo"](h(ge)*re,h(Le))),ie},Nt=[];for(let re of[-1,1]){let ie=[[0,K]];for(let et of w.gaps)et.side===re&&(ie=ie.flatMap(([Mt,vt])=>et.to<=Mt||et.from>=vt?[[Mt,vt]]:[[Mt,et.from],[et.to,vt]].filter(At=>At[1]-At[0]>1)));let ge=Jt(re),Le=re<0?"nc":"np",rt=v(y+re*U);for(let[et,Mt]of ie){let vt=Math.max(1,Math.round((Mt-et)/118)),At=(Mt-et)/vt;for(let xt=0;xt<vt;xt++){let Dt=P(et+(xt+.5)*At);Me(xt%6===3?"yel":"wall",new Wn(ge,{depth:h(At-3),bevelEnabled:!1}).translate(rt,0,b(Dt)-h(At-3)/2),Dt,!0),Me(Le,d(2.5,2.5,At).translate(rt-re*h(1),h(16),b(Dt)),Dt),Me(Le,d(2,2,At).translate(rt+re*h(24),h(Nn-2),b(Dt)),Dt),Nt.push(E(D([rt-re*h(1.5),h(6),b(Dt+At/2)],[rt-re*h(1.5),h(6),b(Dt-At/2)],[rt-re*h(1.5),h(9),b(Dt-At/2)],[rt-re*h(1.5),h(9),b(Dt+At/2)],[0,0,At/90,0,At/90,1,0,1])))}}{let et=[rt,b(R)],Mt=[v(y+re*w.gw),b(_)],vt=h(Nn),At=.8;for(let xt=0;xt<3;xt++){let Dt=Un=>[et[0]+(Mt[0]-et[0])*Un,et[1]+(Mt[1]-et[1])*Un],pn=Dt(xt/3+.01),zt=Dt((xt+1)/3-.01),ct=vt+(At-vt)*xt/3,Et=vt+(At-vt)*(xt+1)/3,Sn=re*h(25),rn=[[pn[0],0,pn[1]],[zt[0],0,zt[1]],[zt[0],Et,zt[1]],[pn[0],ct,pn[1]]],Gt=rn.map(Un=>[Un[0]+Sn,Un[1],Un[2]]),ai=(Un,Zs,is,ys)=>re<0?D(Un,Zs,is,ys):D(Zs,Un,ys,is);Me("wall",Lt([ai(rn[0],rn[1],rn[2],rn[3]),ai(Gt[1],Gt[0],Gt[3],Gt[2]),ai(rn[3],rn[2],Gt[2],Gt[3]),ai(Gt[0],rn[0],rn[3],Gt[3]),ai(rn[1],Gt[1],Gt[2],rn[2])]),R-1,!0),Me(Le,I([pn[0],ct,pn[1]],[zt[0],Et,zt[1]],.05),R-1)}}}Me("dark",d(U*2+50,Nn+14,24,0,(Nn-14)/2,0).translate(0,0,b(ce+12)),ce,!0),Me("haz",D([v(z),h(4),b(ce)],[v(Z),h(4),b(ce)],[v(Z),h(20),b(ce)],[v(z),h(20),b(ce)],[0,0,14,0,14,1,0,1]),ce);for(let re of w.gaps){let ie=y+re.side*U,ge=P((re.from+re.to)/2),Le=re.to-re.from;Me("nr",d(5,4,Le,0,1,0).translate(v(ie),0,b(ge)),ge),Me("haz",d(12,3,Le,0,.6,0).translate(v(ie-re.side*8),0,b(ge)),ge);let rt=W(new Zt(h(Le),h(46)).rotateY(Math.PI/2).translate(v(ie),h(20),b(ge)),new yt({map:Fe(),color:16722517,transparent:!0,opacity:.4,depthWrite:!1,side:Vt,blending:Cn}),ee);X.push(Mt=>{rt.material.opacity=.3+.2*Math.sin(Mt*5)});let et=W(C(64,20,1.6).translate(v(ie-re.side*50),0,b(P(re.to)-14)),nt("OUT","#ff2a55",192,60),ee)}for(let re of w.signs)W(C(170,40,1.4).translate(0,0,b(P(re.y))),nt(re.txt,re.col||"#fcee0a",256,60),ee);for(let re=500;re<K;re+=500)if(!w.chasms.some(ie=>re>ie.y-60&&re<ie.y+ie.l+60)){let ie=W(C(150,56,1).translate(0,0,b(P(re)-60)),new yt({map:Ze["n"+re]||(Ze["n"+re]=c(192,72,ge=>{ge.font="italic 900 70px Rajdhani, sans-serif",ge.textAlign="center",ge.textBaseline="middle",ge.fillStyle="#fcee0a",ge.fillText(re,96,38)})),transparent:!0,opacity:.22,depthWrite:!1}),ee)}for(let re of w.chasms)for(let ie of re.planks){let ge=re.l+14,Le=(vt,At)=>{let xt=[],Dt=Math.round(ge/27);for(let pn=0;pn<Dt;pn++)xt.push(d(ie.w-8,7,23,0,-4,-ge/2+(pn+.5)*ge/Dt));return xt},rt=P(re.y+re.l/2),et=new Qe;et.position.set(v(ie.x),0,b(rt)),ee.add(et);let Mt=Lt(Le().map(E));W(Mt,ie.sway?H(11041605,{metalness:.1,roughness:.7}):pe.steel,et,3),W(l(Mt),o,et);for(let vt of[-1,1])W(d(5,9,ge,vt*(ie.w/2-2),-1,0),pe.yel,et,1);ie.sway&&X.push(vt=>{et.position.x=v(ie.x+Math.sin((vt+ie.ph)*1.6)*ie.sway),et.rotation.z=Math.cos((vt+ie.ph)*1.6)*.06})}let kt=(re,ie,ge,Le,rt)=>{let et=re.cx-re.w/2,Mt=re.cx+re.w/2,vt=P(re.y),At=P(re.y+re.l),xt=(ct,Et,Sn,rn)=>{let Gt=re.w;return[0,-rn/Gt,1,-rn/Gt,1,-Sn/Gt,0,-Sn/Gt]},Dt=Le-ge,pn=re.l;for(let ct=At;ct<vt-.01;){let Et=Math.min(vt,(Math.floor(ct/xe)+1)*xe),Sn=(ct+Et)/2;ie("deck",D([v(et),h(Le),b(Et)],[v(Mt),h(Le),b(Et)],[v(Mt),h(Le),b(ct)],[v(et),h(Le),b(ct)],xt(et,Mt,ct,Et)),Sn);for(let rn of[-1,1]){let Gt=v(rn<0?et:Mt),ai=[Gt,h(ge),b(ct)],Un=[Gt,h(ge),b(Et)],Zs=[Gt,h(Le),b(Et)],is=[Gt,h(Le),b(ct)],ys=[0,0,(Et-ct)/80,0,(Et-ct)/80,1,0,1];ie("side",rn<0?D(ai,Un,Zs,is,ys):D(Un,ai,is,Zs,ys),Sn),ie("haz",d(6,5,Et-ct,0,0,0).translate(Gt-rn*h(3),h(Le-1),b(Sn)),Sn,!0),ie(rn<0?"nc":"np",d(2.5,2.5,Et-ct).translate(Gt+rn*h(1),h(Le-9),b(Sn)),Sn)}ct=Et+1e-6}for(let[ct,Et]of[[vt,1],[At,-1]]){let Sn=[v(et),h(ge),b(ct)],rn=[v(Mt),h(ge),b(ct)],Gt=[v(Mt),h(Le),b(ct)],ai=[v(et),h(Le),b(ct)],Un=[0,0,re.w/80,0,re.w/80,1,0,1];ie("side",Et>0?D(Sn,rn,Gt,ai,Un):D(rn,Sn,ai,Gt,Un),ct),(Et>0?!re.up:!re.down)&&ie("haz",d(re.w,5,6).translate(v(re.cx),h(Le-1),b(ct-Et*3)),ct,!0)}let zt=(ct,Et,Sn)=>{ie(Sn,Sn==="ramp"?D([v(et),h(ge),b(ct)],[v(Mt),h(ge),b(ct)],[v(Mt),h(Le),b(Et)],[v(et),h(Le),b(Et)],[0,0,1,0,1,1,0,1]):D([v(Mt),h(ge),b(ct)],[v(et),h(ge),b(ct)],[v(et),h(Le),b(Et)],[v(Mt),h(Le),b(Et)],[0,0,1,0,1,1.3,0,1.3]),(ct+Et)/2);for(let rn of[-1,1]){let Gt=v(rn<0?et:Mt),ai=D([Gt,h(ge),b(ct)],[Gt,h(ge),b(Et)],[Gt,h(Le),b(Et)],[Gt,h(Le),b(Et)],[0,0,1.6,0,1.6,1,1.6,1]);ie("side",ai,Et);let Un=[Gt,h(ge+6),b(ct)],Zs=[Gt,h(Le+12),b(Et)];ie("yel",I(Un,Zs,h(2.6)),Et,!0);for(let is of[0,.5,1]){let ys=ct+(Et-ct)*is,pf=ge+Dt*is;ie("steel",I([Gt,h(pf),b(ys)],[Gt,h(pf+6+6*is),b(ys)],h(2)),Et)}}};re.up&&zt(vt+re.up,vt,"ramp"),re.down&&zt(At-re.down,At,"deck")};for(let re of w.decks)if(re.lift){let ie=new Qe,ge={};ee.add(ie),kt(re,(rt,et,Mt,vt)=>(ge[rt]||(ge[rt]=[])).push(E(et)),-14,0);for(let rt in ge)W(Lt(ge[rt]),pe[rt],ie,3);let Le=[-1,1].flatMap(rt=>[-1,1].map(et=>W(S(7,7,100,10,-100),pe.steel,ie,1).position.set(v(re.cx+rt*re.w*.36),0,b(P(re.y+re.l/2)+et*re.l*.38))));W(C(80,26,1).translate(v(re.cx),0,b(P(re.y)-24)),nt("LIFT","#fcee0a",192,60),ie),X.push((rt,et)=>{ie.position.y=h(et.lv(re.i)*Go)})}else kt(re,Me,re.b*Go,re.h*Go),W(C(56,22,1).translate(v(re.cx),h(re.h*Go),b(P(re.y)-20)),nt(`${re.h+1}F`,"#fcee0a",160,60),ee);for(let re=700;re<K-250;re+=900){let ie=P(re),ge=134,Le=new Qe,rt={},et=[],Mt=(vt,At,xt,Dt)=>{At=E(At),(rt[vt]||(rt[vt]=[])).push(At),Dt&&et.push(At)};ee.add(Le);for(let vt of[-1,1]){let At=v(y+vt*(U+12));Mt("dark",d(18,ge-Nn,18,0,(ge+Nn)/2,0).translate(At,0,b(ie)),ie,!0),Mt("steel",d(28,7,26,0,Nn+3,0).translate(At,0,b(ie)),ie,!0),Mt(vt<0?"nc":"np",d(3,ge-Nn-14,3,-vt*10,(ge+Nn)/2,0).translate(At,0,b(ie)),ie)}Mt("dark",d(U*2+60,18,20,0,ge+8,0).translate(0,0,b(ie)),ie,!0),Mt("haz",D([v(z-24),h(ge+2),b(ie+11)],[v(Z+24),h(ge+2),b(ie+11)],[v(Z+24),h(ge+9),b(ie+11)],[v(z-24),h(ge+9),b(ie+11)],[0,0,20,0,20,.6,0,.6]),ie),Mt("nc",d(U*2,2.5,2.5,0,ge+14,0).translate(0,0,b(ie+11)),ie),Mt("dark",d(164,38,6,0,ge-25,0).translate(0,0,b(ie)),ie,!0),W(new Zt(h(154),h(32)).translate(0,h(ge-25),b(ie+4)),new yt({map:Be(`GOAL ${Math.max(0,Math.round((K-re)/10))}M`,"#fcee0a",256,54),color:new ze(1.3,1.3,1.3)}),Le);for(let vt in rt)W(Lt(rt[vt]),pe[vt],Le,1);W(l(Lt(et)),o,Le),X.push((vt,At)=>{Le.visible=At.py>ie+30})}for(let re of[-1,1])for(let ie=200+(re>0?225:0);ie<K-60;ie+=450){let ge=P(ie);if(w.gaps.some(rt=>rt.side===re&&ie>rt.from-20&&ie<rt.to+20))continue;let Le=v(y+re*(U+13));Me("steel",S(2.6,4,84,8,Nn).translate(Le,0,b(ge)),ge,!0),Me("steel",I([Le,h(Nn+82),b(ge)],[Le-re*h(40),h(Nn+92),b(ge)],h(2.4)),ge),Me("dark",d(26,6,12,0,Nn+92,0).translate(Le-re*h(44),0,b(ge)),ge,!0),Me("lamp",d(20,3,9,0,Nn+88,0).translate(Le-re*h(44),0,b(ge)),ge),Me("poolL",C(120,120,1.2).translate(v(y+re*(U-40)),0,b(ge)),ge)}pe.lamp=a(16771520,2.2),pe.poolL=f(m(),16767392,.16);for(let re in de){let ie=de[re];for(let ge in ie.m)W(Lt(ie.m[ge]),pe[ge],ee,["road","deck","ramp","side","wall","yel","haz","steel","dark"].includes(ge)?ge==="road"?2:3:0);ie.ink.length&&W(l(Lt(ie.ink)),o,ee)}if(Nt.length){let re=W(Lt(Nt),new yt({map:ue,blending:Cn,transparent:!0,depthWrite:!1,side:Vt,color:new ze(1.6,1.6,1.6)}),ee)}for(let re of w.lowg)W(new Rn(h(U*2),h(120),h(re.to-re.from)).translate(0,h(60),b(P((re.from+re.to)/2))),Ct(8015871,.07),ee);if(w.cells.length){let re=w.cells.length,ie=new Rn(1,1,1);te=new eo(ie,g(new ln({color:16777215,metalness:.4,roughness:.5})),re),te.receiveShadow=!0,te.frustumCulled=!1,te.userData.y=new Float32Array(re),ee.add(te)}if(w.chase){oe=new Qe,ee.add(oe);let re=h(1400),ie=h(170);W(new Zt(re,ie,60,1).translate(0,ie/2,0),p("virus",()=>new tn({transparent:!0,side:Vt,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:"varying vec2 v; uniform float t; void main(){ v = uv; vec3 p = position; p.y += step(.5,uv.y)*(sin(p.x*7.+t*20.)*.35+sin(p.x*2.3-t*9.)*.4); gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"varying vec2 v; uniform float t; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); } void main(){ vec2 g = floor(vec2(v.x*150., v.y*18.-t*8.)); float n = h(g+floor(t*12.)); float s = step(.5, fract(v.y*9.-t*2.)); vec3 c = mix(vec3(.55,0.,.1), vec3(1.6,.16,.35), n*.7+s*.3); c += step(.955,n)*1.4 + smoothstep(.9,1.,v.y)*vec3(2.,1.4,1.6); gl_FragColor = vec4(c, .86); }"})),oe),W(C(1400,2600,3).translate(0,0,h(1300)),Ct(16715840,.5),oe);for(let ge=-1;ge<2;ge+=2)W(new Zt(h(150),h(44)).translate(h(ge*100),h(92),.1),nt("VIRUS","#ffffff",256,64),oe)}w.theme&&Ve.road(ee,w.theme,{w:h(U),z0:b(ce),z1:b(R),seed:Math.round(w.len)})}let Fe=()=>p("beam2",()=>c(8,64,w=>{let U=w.createLinearGradient(0,64,0,0);U.addColorStop(0,"rgba(255,255,255,.95)"),U.addColorStop(1,"rgba(255,255,255,0)"),w.fillStyle=U,w.fillRect(0,0,8,64)})),sn={},Ye=(w,U)=>sn[w]||(sn[w]=(()=>{let z=U().map(([K,_,R=1])=>({g:E(K),m:_,ink:R})),Z=new Map;z.forEach(K=>Z.set(K.m,(Z.get(K.m)||[]).concat(K.g)));let ce=z.filter(K=>K.ink).map(K=>K.g);return{parts:[...Z].map(([K,_])=>[Lt(_),K]),ink:ce.length?l(Lt(ce)):null}})()),$e=(w,U)=>{let z=new Qe;for(let[Z,ce]of w.parts)W(Z,ce,z,3);return w.ink&&W(w.ink,o,z),U.add(z),z},L=()=>H(2304828,{metalness:.75,roughness:.35}),A=()=>r(11451596,.24),le=()=>H(16576010,{roughness:.36}),Ie=()=>H(14688572,{roughness:.34}),he=(w,U,z)=>{let Z=W(w,U,z);return Z.userData.own=1,Z},He=(w,U=.8)=>w.r?N(w.r,U):C(w.w,w.l,U),Ge=(w,U,z,Z=2)=>he(w.r?F(w.r,Z,1.5):Lt([[w.w,Z*2,0,w.l/2],[w.w,Z*2,0,-w.l/2],[Z*2,w.l,w.w/2,0],[Z*2,w.l,-w.w/2,0]].map(([ce,K,_,R])=>E(d(ce,Z*2,K,_,1,R)))),U,z),ve=w=>(w=w.clone(),w.userData={cp:1},w),Se=w=>(w-3)/12*ti,ke={boost(w,U){$e(Ye(`boost${w.w}${w.l}`,()=>[[d(w.w+10,5,w.l+10,0,1.5,0),L()],[d(5,7,w.l+6,-w.w/2-3,3,0),le()],[d(5,7,w.l+6,w.w/2+3,3,0),le()]]),U);let z=ve(Ee);return z.repeat.set(1,w.l/w.w*.9),z.needsUpdate=!0,he(C(w.w,w.l,4.6),new yt({map:z,color:new ze(1.7,1.7,1.7)}),U),U.rotation.y=-Math.atan2(w.dy,w.dx)-Math.PI/2,(Z,ce)=>{z.offset.y=-ce.time*1.8}},bumper(w,U){let z=w.r,Z=$e(Ye("bump"+z,()=>[[S(z+3,z+6,6,24),L()],[S(z*.78,z*.86,24,24,5),A()],[S(z,z,9,28,27),H(16732120,{roughness:.3})],[S(z*.55,z*.95,7,24,36),L()],[new yn(h(z*.4),16,10).translate(0,h(43),0),le()]]),U),ce=he(F(z*.86,2.6,16),a(x,2.4),U);return(K,_)=>{let R=sf(1-(_.time-K.hitAt)/.22,0,1);U.scale.set(1+R*.28,1-R*.2,1+R*.28),ce.material.color.set(R?16777215:x).multiplyScalar(2+R*3)}},barrel(w,U){let z=w.r;$e(Ye("barrel"+z,()=>[[S(z,z,38,22),Ie()],[S(z+1.8,z+1.8,4,22,1),L()],[S(z+1.8,z+1.8,4,22,33),L()],[S(z+.8,z+.8,10,22,14),se()],[S(z*.3,z*.3,4,12,38),A()]]),U);let Z=he(new yn(h(4),10,8).translate(0,h(44),0),a(16752688,2),U);return(ce,K)=>{Z.material.color.set(16752688).multiplyScalar(1+2*(Math.sin(K.time*7+ce.x)>0))}},spikes(w,U){let z=w.r,Z=w.skin==="fire",ce=he(N(z,1.2),f(m(),Z?12601864:16722517,.7),U);if(Z){he(F(z,2,1.5),a(16742938,1.6),U);let O=Array.from({length:5},(q,pe)=>{let de=pe*ti/4,xe=pe?z*.5:0,Me=new je(p("flG",()=>Lt([0,1,2].map(Je=>E(new Zt(h(46),h(74)).translate(0,h(37),0).rotateY(Je*Math.PI/3))))),p("flM",()=>new yt({map:we(),transparent:!0,depthWrite:!1,side:Vt,blending:Cn,color:new ze(.42,.42,.42)})));return U.add(Me),Me.position.set(h(Math.cos(de)*xe),0,h(Math.sin(de)*xe)),Me});return(q,pe)=>{let de=pe.spikesOn(q);ce.material.opacity=de?.95:.3,O.forEach((xe,Me)=>{xe.visible=de,xe.scale.set(.85+.2*Math.sin(pe.time*17+Me),.75+.4*Math.abs(Math.sin(pe.time*11+Me*2)),.85+.2*Math.sin(pe.time*17+Me)),xe.rotation.y=Math.sin(pe.time*5+Me)*.5})}}let K=Ye("spkb"+z,()=>[[S(z,z+4,4,32,-1),L()],[F(z-2,3,3),le()]]);$e(K,U);let _=$e(Ye("spk"+z,()=>{let O=[];for(let q=-z;q<=z;q+=19)for(let pe=-z+(Math.round(q/19)&1?9:0);pe<=z;pe+=19)Math.hypot(pe,q)<z-9&&O.push([new As(h(6.4),h(30),6).translate(h(pe),h(15),h(q)),r(14673904,.18)]);return O}),U),R=he(F(z+1,2,4),a(16722517,2),U),P=0;return(O,q)=>{let pe=q.spikesOn(O),de=O.on+O.off,xe=!pe&&O.on&&((q.time-(O.t0||0))%de+de)%de>de-.7;P+=((pe?1:.06)-P)*.35,_.scale.y=Math.max(.03,P),R.material.color.set(xe&&Math.sin(q.time*30)>0?16576010:16722517).multiplyScalar(pe?2.6:1.3),ce.material.opacity=pe?.9:.25}},laser(w,U){let z=Ye("lpost",()=>[[S(9,12,6,8),L()],[S(6.5,6.5,30,8,5),A()],[S(9,7,8,8,33),L()],[S(3,3,5,8,41),Ie()]]),Z=$e(z,U),ce=$e(z,U),K=he(new Qt(h(2.6),h(2.6),1,8).rotateZ(Math.PI/2),a(16722517,3.6),U),_=he(new Qt(h(9),h(9),1,10).rotateZ(Math.PI/2),f(null,16722517,.3),U);return K.position.y=_.position.y=h(24),(R,P)=>{let O=P.seg(R,0),q=h(Math.hypot(O.x2-O.x1,O.y2-O.y1)),pe=P.laserOn(R,P.time),de=!pe&&P.laserOn(R,P.time+.5);U.rotation.y=-Math.atan2(O.y2-O.y1,O.x2-O.x1),U.position.x=v((O.x1+O.x2)/2),U.position.z=b((O.y1+O.y2)/2),Z.position.x=-q/2,ce.position.x=q/2,K.scale.x=_.scale.x=q;let xe=pe?1:.16;K.scale.y=K.scale.z=xe,_.visible=pe,_.scale.y=_.scale.z=1+.15*Math.sin(P.time*40),K.material.color.set(de&&Math.sin(P.time*40)>0?16576010:16722517).multiplyScalar(pe?4:1.6)}},magnet(w,U){let z=w.power>0,Z=z?16732120:61695,ce=()=>new Tn(h(17),h(7),10,20,Math.PI),K=Ye("mag"+z,()=>[[S(28,32,6,24),L()],[ce().translate(0,h(26),0),H(z?14688572:2064352,{roughness:.3})],[S(7,7,14,12,12).translate(h(17),0,0),H(z?14688572:2064352,{roughness:.3})],[S(7,7,14,12,12).translate(h(-17),0,0),H(z?14688572:2064352,{roughness:.3})],[S(7.6,7.6,7,12,6).translate(h(17),0,0),A()],[S(7.6,7.6,7,12,6).translate(h(-17),0,0),A()]]),_=$e(K,U);he(N(w.r,1),f(m(),Z,.35),U),he(F(w.r,1.4,1.5,64),a(Z,1.2),U);let R=[0,1,2].map(()=>he(new wi(.93,1,56).rotateX(-Math.PI/2).translate(0,h(2),0),f(null,Z,.6),U));return(P,O)=>{_.rotation.y=O.time*.9,R.forEach((q,pe)=>{let de=(((z?-O.time:O.time)*.7+pe/3)%1+1)%1,xe=Math.max(.02,h(P.r)*de);q.scale.set(xe,1,xe),q.material.opacity=.8*Math.sin(de*Math.PI)})}},mover(w,U){let z=w.len,Z=w.skin==="door"||w.lock;if(w.skin==="popup"){let K=p("ad",()=>c(256,160,_=>{_.fillStyle="#f2f6fb",_.fillRect(0,0,256,160),_.fillStyle="#2b6cff",_.fillRect(0,0,256,40),_.fillStyle="#ff2a55",_.fillRect(214,5,34,30),_.fillStyle="#fff",_.font="900 30px sans-serif",_.textAlign="center",_.fillText("\xD7",231,31),_.fillStyle="#05060a",_.font="900 60px sans-serif",_.fillText("\u5EE3\u544A\uFF01",128,122)}));$e(Ye("pop"+z,()=>[[d(z,44,8,0,24,0),H(9413563)]]),U);for(let _ of[1,-1]){let R=he(new Zt(h(z-4),h(40)).translate(0,h(24),h(4.6)),new yt({map:K}),U);R.rotation.y=_>0?0:Math.PI}}else if(w.hp!=null){$e(Ye("fwf"+z,()=>{let P=Math.max(1,Math.round(z/95)),O=[[d(z+8,8,16,0,3,0),L()],[d(z+4,5,10,0,55,0),L()]];for(let q=0;q<=P;q++)O.push([d(9,58,14,-z/2+z*q/P,52/2+3,0),A()]);return O}),U);let _=ve(fe);_.repeat.set(z/46,1.3),_.needsUpdate=!0;let R=he(new Zt(h(z),h(52)).translate(0,h(52/2+4),0),new yt({map:_,transparent:!0,opacity:.85,side:Vt,depthWrite:!1}),U);U.userData.fw=R}else if(Z)$e(Ye("door"+z,()=>{let K=Math.max(1,Math.round(z/110)),_=[[d(z+14,9,20,0,58,0),L()],[d(z,8,22,0,2,0),L()]];for(let R=0;R<K;R++){let P=z/K,O=-z/2+P*(R+.5),q=new Rn(h(P-5),h(50),h(12)).translate(h(O),h(30),0),pe=q.attributes.uv;for(let de=0;de<pe.count;de++)pe.setXY(de,pe.getX(de)*P/44,pe.getY(de));_.push([q,se()],[d(P*.5,13,15,O,30,0),L()])}for(let R of[-1,1])_.push([d(13,66,22,R*(z/2+3),33,0),A()]);return _}),U);else{let K=w.skin==="sweep",_=K?34:18,R=K?30:17,P=!w.speed&&w.move==="spin";if($e(Ye("mv"+z+K+P,()=>{let O=new Rn(h(z),h(R),h(_)).translate(0,h(R/2+(P?3:8)),0),q=O.attributes.uv;for(let de=0;de<q.count;de++)q.setXY(de,q.getX(de)*z/40,q.getY(de));let pe=[[O,K?se(16728160):se()]];for(let de of[-1,1])pe.push([d(13,R+5,_+5,de*(z/2-5),R/2+(P?3:8),0),A()]);return P?pe.push([d(z+6,7,_+10,0,2,0),L()]):w.move==="spin"&&pe.push([S(K?24:17,K?30:21,R+13,20),L()],[S(K?13:9,K?17:12,7,16,R+13),le()]),pe}),U),!P){let O=[-1,1].map(q=>he(new yn(h(4.5),10,8).translate(h(q*(z/2-5)),h(R+13),0),a(16722517,2),U));U.userData.l=O}}let ce=new ze;return(K,_)=>{let R=_.seg(K,_.time),P=sf(1-(_.time-K.hitAt)/.2,0,1);U.position.x=v((R.x1+R.x2)/2),U.position.z=b((R.y1+R.y2)/2),U.rotation.y=-Math.atan2(R.y2-R.y1,R.x2-R.x1),U.position.y+=P*.12,U.userData.l&&U.userData.l.forEach(q=>q.material.color.set(16722517).multiplyScalar(1+2.2*(.5+.5*Math.sin(_.time*9))));let O=U.userData.fw;if(O){let q=sf(K.hp/K.hp0,0,1),pe=K.flash>0;pe&&(K.flash-=1/60),ce.set(pe?16777215:q>.5?4182271:16726634),O.material.color.copy(ce).multiplyScalar(pe?3:1.5+.25*Math.sin(_.time*5)),O.material.opacity=q<.5&&Math.sin(_.time*31)>.6?.3:.85,O.material.map.offset.y=_.time*.12}}},ice(w,U){he(He(w,1.4),p("iceM"+!!w.r,()=>{let ce=Ne();return new ln({map:ce,color:10476799,emissive:7325951,emissiveMap:ce,emissiveIntensity:.3,metalness:.2,roughness:.06,envMapIntensity:1.6,transparent:!0,opacity:.8})}),U).receiveShadow=!0,Ge(w,a(11074559,1.3),U,1.6);let z=w.r?w.r*1.5:w.w,Z=w.r?w.r*1.5:w.l;return $e(Ye(`icec${z}${Z}`,()=>{let ce=[],K=Math.round(z*Z/9e3)+3;for(let _=0;_<K;_++){let R=5+_*7%8,P=(_*.618%1-.5)*z*.96,O=((_*.377+.2)%1-.5)*Z*.96;Math.abs(P)<z*.42&&Math.abs(O)<Z*.42||ce.push([new or(h(R)).scale(.7,1.3,.7).translate(h(P),h(R*.4),h(O)),H(13169407,{metalness:.1,roughness:.08})])}return ce.push([new or(h(6)).translate(h(-z*.48),h(3),h(-Z*.48)),H(13169407,{metalness:.1,roughness:.08})]),ce}),U),()=>{}},wind(w,U){let z=Se(w.dir),Z=ve(Ae),ce=w.r?w.r*2:w.w,K=w.r?w.r*2:w.l,_=he(He(w,6),new yt({map:Z,transparent:!0,depthWrite:!1,opacity:.9}),U);Z.center.set(.5,.5);let R=Math.abs(Math.cos(z))>.7;Z.repeat.set(R?K/150:ce/150,R?ce/260:K/260),w.r&&Z.repeat.set(1.4,1.1);let P=_.geometry.attributes.uv;for(let de=0;de<P.count;de++){let xe=P.getX(de)-.5,Me=P.getY(de)-.5,Je=-z-Math.PI/2;P.setXY(de,.5+xe*Math.cos(Je)-Me*Math.sin(Je),.5+xe*Math.sin(Je)+Me*Math.cos(Je))}Z.needsUpdate=!0,he(He(w,1),Ct(8388576,.08),U),Ge(w,a(14221302,.8),U,1);let O=Ye("fan",()=>[[S(22,26,9,20),L()],[F(20,3,10),A()]]),q=Ye("fanb",()=>[0,1,2,3].map(de=>[d(30,3,9).rotateX(.5).translate(h(0),h(11),0).rotateY(de*Math.PI/4),le()])),pe=[-1,1].map(de=>{let xe=new Qe;return U.add(xe),xe.position.set(-Math.cos(z)*h(R?ce/2-26:0)+(R?0:de*h(ce/2-34)),0,-Math.sin(z)*h(R?0:K/2-26)+(R?de*h(K/2-34):0)),$e(O,xe),$e(q,xe)});return(de,xe)=>{Z.offset.y=-xe.time*1.3*de.power,pe.forEach(Me=>{Me.rotation.y=xe.time*14})}},portal(w,U){let z=!!w.dst,Z=z?3520767:16735432,ce=w.r;$e(Ye("port"+ce+z,()=>[[F(ce+5,6,4),L()],...[0,1,2,3].map(P=>[d(15,14,11,ce+6,7,0).rotateY(P*ti/4+.4),H(z?2064352:13645978)])]),U);let K=he(new Zt(h(ce*2),h(ce*2)).rotateX(-Math.PI/2).translate(0,h(5),0),new yt({map:qe,color:Z,transparent:!0,depthWrite:!1}),U),_=he(new Qt(h(ce*1.05),h(ce*.9),h(70),28,1,!0).translate(0,h(38),0),f(Fe(),Z,.5),U),R=he(F(ce,2.4,9),a(Z,2.4),U);return(P,O)=>{let q=O.time-P.hitAt<.3;K.rotation.y=O.time*(z?4:-4),K.material.color.set(Z).multiplyScalar(q?4:1.5),_.material.opacity=.4+.2*Math.sin(O.time*5)+(q?.5:0),R.position.y=h(4+4*Math.sin(O.time*3))}},rail(w,U){let z=w.x2-w.x,Z=w.y2-w.y,ce=Math.hypot(z,Z);$e(Ye("rail"+Math.round(ce),()=>{let _=[],R=Math.max(2,Math.round(ce/40));for(let P of[-10,10])_.push([I([0,h(16),h(P)],[h(ce),h(16),h(P)],h(3.8)),le()]);for(let P=0;P<=R;P++){_.push([d(7,5,34,ce*P/R,10,0),L()]);for(let O of[-13,13])_.push([d(5,10,5,ce*P/R,5,O),A()])}for(let P of[0,ce])_.push([S(18,21,15,20).translate(h(P),0,0),L()]);return _}),U);for(let _ of[0,ce])he(F(11,2.6,16).translate(h(_),0,0),a(M,2.4),U);let K=[0,1,2,3].map(()=>he(new yn(h(5),8,6).scale(2.6,.8,.8),a(15400959,2.4),U));return U.rotation.y=-Math.atan2(Z,z),(_,R)=>K.forEach((P,O)=>P.position.set(h(ce)*((R.time*.55+O/4)%1),h(20),h(O%2?10:-10)))},ramp(w,U){let z=w.w,Z=w.l,ce=34,K=h(z/2),_=h(Z/2),R=h(ce);$e(Ye(`ramp${z}${Z}`,()=>[[Lt([D([K,0,_],[K,0,-_],[K,R,-_],[K,R,-_]),D([-K,0,-_],[-K,0,_],[-K,R,-_],[-K,R,-_]),D([K,0,-_],[-K,0,-_],[-K,R,-_],[K,R,-_])]),L()],[I([-K-.1,h(7),_],[-K-.1,R+h(12),-_],h(3)),le()],[I([K+.1,h(7),_],[K+.1,R+h(12),-_],h(3)),le()],...[-1,1].flatMap(O=>[0,.5,1].map(q=>[I([O*(K+.1),R*q,_-2*_*q],[O*(K+.1),R*q+h(7+5*q),_-2*_*q],h(2.2)),A()]))]),U),he(D([-K,.03,_],[K,.03,_],[K,R+.03,-_],[-K,R+.03,-_]),_e&&_e.rampM||st(),U);let P=he(I([-K,R,-_],[K,R,-_],h(2.6)),a(x,2.6),U);return(O,q)=>P.material.color.set(x).multiplyScalar(1.8+Math.sin(q.time*6))},belt(w,U){let z=Se(w.dir),Z=Math.abs(Math.cos(z))>.7,ce=Z?w.l:w.w,K=Z?w.w:w.l,_=G(J.belt);_.userData.cp=1,_.repeat.set(1,K/(ce*J.belt.height/J.belt.width)),he(C(ce-10,K,5),g(new ln({map:_,metalness:.3,roughness:.5,emissive:16777215,emissiveMap:_,emissiveIntensity:.25})),U).receiveShadow=!0,$e(Ye(`belt${ce}|${K}`,()=>[[d(9,11,K+6,-ce/2,4,0),L()],[d(9,11,K+6,ce/2,4,0),L()],[new Qt(h(7),h(7),h(ce),12).rotateZ(Math.PI/2).translate(0,h(1),h(K/2)),A()],[new Qt(h(7),h(7),h(ce),12).rotateZ(Math.PI/2).translate(0,h(1),h(-K/2)),A()]]),U);for(let R of[-1,1])he(d(2.5,2.5,K,R*ce/2,10.5,0),a(16576010,1.5),U);return U.rotation.y=-z-Math.PI/2,(R,P)=>{_.offset.y=-P.time*120*(R.power||1)/(ce*J.belt.height/J.belt.width)}},turn(w,U){let z=w.r;$e(Ye("turnb"+z,()=>[[S(z+7,z+10,5,48),L()],[F(z+5,3,5,56),le()]]),U);let Z=new Qe;return U.add(Z),$e(Ye("turn"+z,()=>[[S(z,z,8,48,1),H(3819112)],[S(15,19,9,16,8),A()],...[0,1,2,3,4,5].map(ce=>[d(z*.62,4,13,z*.6,10,0).rotateY(ce*ti/6),ce%2?H(3520767,{roughness:.3}):H(16735432,{roughness:.3})])]),Z),he(F(z-3,2,9.5,56),a(M,1.8),Z),(ce,K)=>{Z.rotation.y=-K.time*(ce.speed||.5)*ti}},switch(w,U){let z=w.r;$e(Ye("swb"+z,()=>[[S(z+7,z+11,6,28),L()],[F(z+4,3,6),A()]]),U);let Z=$e(Ye("swc"+z,()=>[[S(z-2,z,12,28),le()],[S(z*.5,z*.62,3,20,12),L()]]),U),ce=he(F(z+13,2,2,48),a(16576010,2),U);return(K,_)=>{Z.position.y=h(K.on?-4:5),ce.visible=!K.on;let R=1+.14*Math.sin(_.time*6);ce.scale.set(R,1,R)}},oneway(w,U){let z=w.w||380,Z=ve(Ee);Z.repeat.set(Math.round(z/40),1),Z.needsUpdate=!0,he(C(z,40,1.6),new yt({map:Z,blending:Cn,transparent:!0,depthWrite:!1}),U);let ce=he(new Zt(h(z),h(30)).translate(0,h(15),0),new yt({map:Fe(),color:M,transparent:!0,opacity:.4,side:Vt,depthWrite:!1,blending:Cn}),U);return he(d(z,4,5,0,2,0),a(M,2.2),U),$e(Ye("ow"+z,()=>[-1,1].map(K=>[d(12,34,14,K*(z/2-6),17,0),L()])),U),(K,_)=>{Z.offset.y=-_.time*1.2}},chip(w,U){let z=new Qe;U.add(z);let Z=he(new or(h(17)).scale(1,1.25,.6),w.had?H(4879492,{transparent:!0,opacity:.5}):g(new ln({color:55551,emissive:51455,emissiveIntensity:.7,metalness:.4,roughness:.12})),z);W(l(Z.geometry),o,z).userData.own=1;let ce=he(F(24,1.8,0),a(w.had?3828346:M,w.had?.8:2.2),z);return he(N(30,1),f(m(),M,w.had?.15:.6),U),w.had||he(new Qt(h(9),h(14),h(110),16,1,!0).translate(0,h(56),0),f(Fe(),M,.35),U),(K,_)=>{z.position.y=h(30+Math.sin(_.time*4+(K.idx||0))*5),z.rotation.y=_.time*2,ce.rotation.x=Math.sin(_.time*2)*.5}},pit(w,U){return he(N(w.r,1.2),new yt({color:131848}),U),he(F(w.r,4,1.5),a(16722517,1.8),U),$e(Ye("pit"+w.r,()=>[[F(w.r+8,5,2),se()]]),U),()=>{}},tube(w,U){let Z=Array.from({length:41},(ft,Jt)=>{let Nt=_e.tubePt(w,Jt/40);return new V(h(Nt.x-w.x),h(Nt.z),h(Nt.y-w.y))}),ce=new V(0,h(4),0),K=new V(h(w.ex-w.x),h(4),h(w.ey-w.y)),_=new Ti([ce,...Z,K]),R=h(26);he(new jn(_,90,R,16),p("tubeGl",()=>new ln({color:10476799,transparent:!0,opacity:.2,roughness:.04,metalness:.2,envMapIntensity:2.6,depthWrite:!1,side:Vt})),U);let P=[],O=new V,q=new V,pe=new V(0,0,1),de=Math.max(6,Math.round(_.getLength()/2.6));for(let ft=0;ft<=de;ft++)_.getPointAt(ft/de,O),_.getTangentAt(ft/de,q),P.push(E(new Tn(R*1.05,h(3.4),6,24).applyQuaternion(new Vn().setFromUnitVectors(pe,q)).translate(O.x,O.y,O.z)));let xe=Lt(P),Me=he(xe,A(),U);Me.castShadow=!0,he(l(xe),o,U);let Je=[0,1,2,3].map(()=>he(new Tn(R*.8,h(3),6,24),a(x,2.6),U)),ot=Ye("tbm"+w.r,()=>[[S(w.r+10,w.r+15,7,32),L()],[F(w.r+6,5,8),H(16732120,{roughness:.3})]]);$e(ot,U);let ut=new Qe;ut.position.set(K.x,0,K.z),U.add(ut),$e(ot,ut);let tt=he(new Zt(h(w.r*2),h(w.r*2)).rotateX(-Math.PI/2).translate(0,h(9),0),new yt({map:qe,color:x,transparent:!0,depthWrite:!1}),U);return(ft,Jt)=>{let Nt=Jt.tubeOpen(ft);tt.rotation.y=Jt.time*4,tt.material.color.set(Nt?x:3752014).multiplyScalar(Nt?1.6:1),Je.forEach((kt,re)=>{let ie=(Jt.time*.5+re/4)%1;_.getPointAt(ie,kt.position),_.getTangentAt(ie,q),kt.quaternion.setFromUnitVectors(pe,q),kt.visible=Nt})}}},st=()=>p("rampM",()=>{let w=G(J.top);return g(new ln({map:w,emissive:16777215,emissiveMap:w,emissiveIntensity:.12,metalness:.3,roughness:.4,side:Vt}))});function Y(w,U){t.remove(U.G),U.G.traverse(z=>{if(z.userData.own){z.geometry.dispose();let Z=z.material.map;Z&&Z.userData.cp&&Z.dispose()}}),k.delete(w)}function ye(w){ne++;let U=b(w.camy),z=w.tr;z.time=w.time;for(let Z of z.props){if(Z.dead||!ke[Z.type])continue;let ce=Z.type==="rail"?Math.max(Z.y,Z.y2):Z.type==="tube"?Math.max(Z.y,Z.ey):Z.y,K=Z.type==="rail"?Math.min(Z.y,Z.y2):Z.type==="tube"?Math.min(Z.y,Z.ey):Z.y,_=k.get(Z);if(!(b(ce)>U-78&&b(K)<U+26)){_&&(_.G.visible=!1,_.s=ne);continue}if(!_){if(Z.type==="belt"&&!J.belt||Z.type==="ramp"&&!J.top)continue;let P=new Qe;t.add(P),_={G:P,up:ke[Z.type](Z,P)},k.set(Z,_)}_.s=ne,_.G.visible=!0,_.G.position.set(v(Z.x),Z.deck?h(z.lv(Z.deck.i)*Go):Q(Z.x,Z.y),b(Z.y)),_.up(Z,z)}for(let[Z,ce]of k)ce.s!==ne&&Y(Z,ce)}let Te=Up({paint:s,neon:a,inkMat:o,inkOf:l,cvTex:c,once:p,cel:g}),Ue=new Map,Ve=Fp({paint:s,neon:a,once:p,kit:Te.kit}),We=0;function gt(w,U,z,Z,ce){We++;for(let K of w){let _=Ue.get(K.id);if(!_){let O=new Qe;_={G:O,sk:K.sk,M:Te.take(K.sk)},O.add(_.M.root),W(N(34,1.5),p("mobSh",()=>new yt({map:m(),color:0,transparent:!0,opacity:.6,depthWrite:!1})),O),W(F(40,2,2,40),p("mobRg",()=>a(16722517,1.6)),O),t.add(O),Ue.set(K.id,_)}_.n=We,_.G.position.set(v(K.x),h(K.z)+j(K.x,K.y),b(K.y)),_.G.scale.setScalar((K.k||1)*.76);let R=Math.hypot(K.vx,K.vy),P=K.sk===2;Te.step(_.M,U,z,{v:R,flash:K.flash,dir:P&&R>40?Math.atan2(K.vx,K.vy):Math.atan2(ce-K.x,Z-K.y)})}for(let[K,_]of Ue)_.n!==We&&(t.remove(_.G),_.G.remove(_.M.root),_.G.traverse(R=>{R.geometry&&R.geometry.dispose()}),Te.give(_.sk,_.M),Ue.delete(K))}let Re=[];function Tt(w,U,z){w.forEach((Z,ce)=>{let K=Re[ce];if(!K){let P=new Qe;K=Re[ce]={G:P,c:W(new Zt(1,1).translate(0,.5,0),new yt({transparent:!0,alphaTest:.35,side:Vt}),P),b:Array.from({length:6},(O,q)=>W(new Zt(1,1).translate(0,.5,0),new yt({transparent:!1,alphaTest:.35,side:Vt,color:q>4?329226:4016760}),P)),s:W(N(34,1.5),new yt({map:m(),color:0,transparent:!0,opacity:.6,depthWrite:!1}),P),r:W(F(31,2,2,40),a(16722517,1.6),P)},t.add(P)}K.G.visible=!0;let _=p("mobT"+Z.img.src,()=>{let P=new vn(Z.img);return P.colorSpace=fn,P.needsUpdate=!0,P});K.c.material.map!==_&&(K.c.material.map=_,K.c.material.needsUpdate=!0);let R=h(80)*(Z.k||1);K.c.scale.set(R*Z.face,R*Z.img.height/Z.img.width,1),K.c.position.y=h(4+Math.sin(z*7+Z.x*.05)*3),K.G.position.set(v(Z.x),h(Z.z)+j(Z.x,Z.y),b(Z.y)),K.G.rotation.y=U,K.c.rotation.x=-.5,K.c.material.color.setScalar(Z.flash?2.6:1.35),K.c.rotation.y=Math.sin(z*1.7+ce*2)*.32,K.b.forEach((P,O)=>{P.material.map!==_&&(P.material.map=_,P.material.onBeforeCompile=pe=>{pe.fragmentShader=pe.fragmentShader.replace("#include <map_fragment>","diffuseColor.a = texture2D(map, vMapUv).a;")},P.material.needsUpdate=!0),P.scale.copy(K.c.scale),P.rotation.copy(K.c.rotation),P.position.copy(K.c.position);let q=-(O+1)*h(2.1);P.translateZ(q)})});for(let Z=w.length;Z<Re.length;Z++)Re[Z].G.visible=!1}let at=()=>p("rock",()=>new rr(h(16),0)),Xe=[],wt=(w,U)=>Xe[w]||(Xe[w]=U()),un=[],Jn=[],ri=null;function Sa(w,U){let z=w?w.shots:[];for(let _=0;_<Math.max(z.length,Xe.length);_++){let R=wt(_,()=>{let P=new Qe;return W(at(),H(9081244,{metalness:.1,roughness:.8}),P,1),W(p("rockI",()=>l(at())),o,P),t.add(P),P});R.visible=_<z.length,R.visible&&(R.position.set(v(z[_].x),h(22),b(z[_].y)),R.rotation.set(U*9,U*7,0))}let Z=w?w.rings:[];for(let _=0;_<Math.max(Z.length,un.length);_++){let R=un[_]||(un[_]=W(new Qt(1,1,h(26),64,1,!0).translate(0,h(13),0),f(Fe(),x,.95),t));if(R.visible=_<Z.length,R.visible){R.position.set(v(Z[_].x),0,b(Z[_].y));let P=Math.max(.01,h(Z[_].r));R.scale.set(P,1,P),R.material.color.copy(u(Z[_].col||"#ff4fd8")).multiplyScalar(2)}}let ce=w?w.bolts.filter(_=>_.t<=0):[];for(let _=0;_<Math.max(ce.length,Jn.length);_++){let R=Jn[_]||(Jn[_]=(()=>{let P=new Qe;for(let O=0;O<3;O++){let q=[0,0,0],pe=[];for(let de=1;de<10;de++){let xe=[(Math.random()-.5)*1.5,de*2,(Math.random()-.5)*1.5];pe.push(E(I(q,xe,.13-O*.03))),q=xe}W(Lt(pe),a(O?8380415:16777215,4),P)}return t.add(P),P})());R.visible=_<ce.length&&ce[_].fx>0,R.visible&&(R.position.set(v(ce[_].x),0,b(ce[_].y)),R.rotation.y=Math.floor(U*30)*1.7,R.children.forEach((P,O)=>{P.visible=(Math.floor(U*30)+O)%2===0}))}let K=w&&w.shield;if(K&&!ri){ri=new Qe;let _=new Qt(1,1,h(46),28,1,!0,Math.PI/2-1.13,2.26).translate(0,h(27),0);W(_,new yt({map:fe,color:16576010,transparent:!0,opacity:.85,side:Vt,depthWrite:!1}),ri),t.add(ri)}if(ri&&(ri.visible=!!K,K)){let _=h(K.r);ri.position.set(v(K.x),0,b(K.y)),ri.scale.set(_,1,_),ri.rotation.y=-K.a;let R=ri.children[0].material;R.opacity=K.off?.2:.85,R.color.set(K.hit?16777215:16576010).multiplyScalar(K.hit?3:1.5)}}let Th=()=>p("zoneT",()=>c(256,256,w=>{let U=w.createRadialGradient(128,128,20,128,128,127);U.addColorStop(0,"rgba(255,255,255,.10)"),U.addColorStop(.7,"rgba(255,255,255,.22)"),U.addColorStop(1,"rgba(255,255,255,.6)"),w.fillStyle=U,w.beginPath(),w.arc(128,128,127,0,ti),w.fill(),w.globalCompositeOperation="destination-out";for(let z=0;z<256;z+=14)for(let Z=(z/14&1)*7;Z<256;Z+=14)w.beginPath(),w.arc(Z,z,2.6,0,ti),w.fill()})),ba=()=>p("ringG",()=>new wi(.962,1,72).rotateX(-Math.PI/2)),Ea=()=>p("dashG",()=>Lt(Array.from({length:16},(w,U)=>new wi(.95,1,4,1,U*ti/16,ti/16*.62).rotateX(-Math.PI/2)))),$n=w=>new yt({transparent:!0,depthWrite:!1,side:Vt,...w}),yr={zone(){let w=new Qe,U=new Qt(1,1,1,64,1,!0).translate(0,.5,0);return w.userData={f:W(new fs(1,56).rotateX(-Math.PI/2).translate(0,.07,0),$n({map:Th()}),w),d:W(Ea(),$n({}),w),p:W(ba(),$n({}),w),c:W(U,f(Fe(),16777215,.5),w)},w.userData.d.position.y=.12,w.userData.p.position.y=.14,w},box(){let w=new Qe;return w.userData={f:W(new Zt(2,2).rotateX(-Math.PI/2).translate(0,.08,0),$n({map:fe}),w),c:W(new Qt(Math.SQRT2,Math.SQRT2,1,4,1,!0).rotateY(Math.PI/4).translate(0,.5,0),f(Fe(),16777215,.8),w),n:W(Lt([[2,0,1],[2,0,-1]].flatMap(([U,,z])=>[new Rn(U,.06,.05).translate(0,.09,z),new Rn(.05,.06,U).translate(z,.09,0)])),a(16777215,2),w)},w},dome(){let w=new Qe,U=ve(fe);return U.repeat.set(9,4),U.needsUpdate=!0,w.userData={s:W(new yn(1,36,14,0,ti,0,Math.PI/2),$n({map:U,blending:Cn}),w),r:W(ba(),$n({}),w),t:U},w.userData.r.position.y=.14,w},beam(){let w=new Qe,U=new Qt(1,1,1,8).rotateZ(Math.PI/2).translate(.5,0,0);return w.userData={a:W(U,a(16777215,3),w),b:W(U,f(null,16777215,.28),w)},w},cloud(){let w=new Qe;for(let U=0;U<12;U++){let z=new Qa(new Jr({map:m(),transparent:!0,depthWrite:!1}));w.add(z)}return w.userData={},w},arm(){let w=new Qe,U=p("armG",()=>new yn(1,12,9)),z=p("armI",()=>l(U));for(let Z=0;Z<16;Z++){let ce=new Qe;W(U,H(12079103,{roughness:.25}),ce,1),W(z,o,ce),w.add(ce)}return w},cross(){let w=new Qe;return w.userData={m:W(Lt([Ea().clone(),...[0,1,2,3].map(U=>new Zt(.44,.07).rotateX(-Math.PI/2).translate(1,0,0).rotateY(U*ti/4))]),$n({color:16722517}),w)},w}},Ta={};function el(w,U,z){for(let Z in yr){let ce=Ta[Z]||(Ta[Z]=[]),K=w.filter(_=>_.k===Z);for(let _=0;_<Math.max(K.length,ce.length);_++){let R=ce[_],P=K[_];if(!P){R.visible=!1;continue}R||(R=ce[_]=yr[Z](),t.add(R)),R.visible=!0;let O=R.userData,q=u(P.col||"#fff"),pe=P.a==null?1:P.a;if(R.position.set(v(P.x),h(P.z||0)+j(P.x,P.y),b(P.y)),Z==="zone"){let de=Math.max(.01,h(P.r));for(let xe of[O.f,O.d,O.p,O.c])xe.material.color.copy(q);if(O.f.scale.set(de,1,de),O.d.scale.set(de,1,de),O.d.rotation.y=-U*.7,O.c.scale.set(de,h(P.h||40),de),O.f.material.opacity=(P.fill==null?.5:P.fill)*pe*.55,O.f.visible=P.fill!==0,O.c.material.opacity=(P.r<14?.5:.14+.2*(P.pr||0))*pe,O.d.material.color.multiplyScalar(1.7),O.p.visible=P.pr!=null,O.p.visible){let xe=Math.max(.01,de*(P.inn?1-P.pr:P.pr));O.p.scale.set(xe,1,xe),O.p.material.color.multiplyScalar(2.2)}}else if(Z==="box"){let de=h(P.r);R.scale.set(de,1,de),O.c.scale.y=h(P.on?60:16),O.f.material.color.copy(q),O.c.material.color.copy(q),O.n.material.color.copy(q).multiplyScalar(P.on?2.4:1),O.f.material.opacity=P.on?.5:.18,O.c.material.opacity=P.on?.6+.3*Math.sin(U*18):.3}else if(Z==="dome"){let de=h(P.r);O.s.scale.set(de,de*.92,de),O.r.scale.set(de,1,de),O.s.material.color.copy(q),O.s.material.opacity=pe*(.32+.12*Math.sin(U*10)),O.r.material.color.copy(q).multiplyScalar(2),O.t.offset.x=U*.06}else if(Z==="beam"){let de=h(P.x2-P.x),xe=h(P.y2-P.y),Me=Math.max(.01,Math.hypot(de,xe)),Je=h(P.w||3);R.position.y=h((P.z||0)+(P.h||24)),R.rotation.y=-Math.atan2(xe,de),O.a.scale.set(Me,Je,Je),O.b.scale.set(Me,Je*3.2,Je*3.2),O.a.material.color.copy(q).multiplyScalar(2.6),O.b.material.color.copy(q),O.a.visible=!P.dash||Math.sin(U*30)>-.3}else if(Z==="cloud"){let de=h(P.r);R.children.forEach((xe,Me)=>{let Je=Me*2.4+U*(.25+Me%3*.1),ot=de*(Me%4?.72:.3),ut=.5+Me%3*.5+.2*Math.sin(U*2+Me);xe.position.set(Math.cos(Je)*ot,ut,Math.sin(Je)*ot),xe.scale.setScalar(de*1.15),xe.material.color.set(Me%2?16751334:13127640),xe.material.opacity=.42*pe})}else if(Z==="arm"){let de=h(P.x2-P.x),xe=h(P.y2-P.y),Me=Math.hypot(de,xe)||1;R.children.forEach((Je,ot)=>{let ut=ot/15,tt=Math.sin(U*12-ut*7)*.5*Math.sin(ut*Math.PI);Je.position.set(de*ut-xe/Me*tt,.8+Math.sin(ut*Math.PI)*1.7,xe*ut+de/Me*tt),Je.scale.setScalar(.42-ut*.17)})}else{let de=h(P.r);R.position.y+=.35,R.rotation.y=-U,R.scale.set(de,1,de),O.m.material.color.copy(q).multiplyScalar(2)}}}}let Mr=new Ot,wa=new V,Aa=new V,Ys=new Vn,wh=new ze;return{mobs:Te,dress:Ve,set(w){w?Kt(w):Rt();for(let[U,z]of k)Y(U,z)},frame(w){let U=w.tr,z=!!(ee&&U&&U.road);ee&&(ee.visible=z),ye({...w,tr:U||{props:[]}});{let Z=U?U.mobs:[];gt(Z.filter(ce=>Te.has(ce.sk)),w.time,w.dt||.016,U?U.py:0,U?U.px:0),Tt(Z.filter(ce=>!Te.has(ce.sk)),w.yaw||0,w.time)}if(Sa(U&&U.boss,w.time),el(U&&U.fx||[],w.time),!!z){ue.offset.x=-w.time*3.4;for(let Z of X)Z(w.time,U);if(te){let Z=te.userData.y;_e.cells.forEach((ce,K)=>{Z[K]=ce.st===2?Z[K]-.5*Math.min(1,w.dt*60):0;let _=ce.st===1?Math.sin(w.time*70+K)*.05:0;wa.set(v(ce.x)+_,h(-7)+Math.max(-26,Z[K]),b(ce.y)),Aa.set(h(ce.sw-4),h(14),h(ce.sl-4)),te.setMatrixAt(K,Mr.compose(wa,Ys,Aa)),te.setColorAt(K,wh.set(ce.st===1?14696540:5924756))}),te.instanceMatrix.needsUpdate=!0,te.instanceColor&&(te.instanceColor.needsUpdate=!0)}oe&&(oe.visible=!!U.chase,U.chase&&(oe.position.z=b(U.chase.y),p("virus").uniforms.t.value=w.time))}}}}var mr=Math.PI*2,Ws=(n,e,t)=>Math.max(e,Math.min(t,n)),Yp=(n,e)=>n+Math.random()*(e-n),Zo=(n,e,t)=>n+(e-n)*t,jt=22.8,pt=10,gr=6.2,Mh=.82,Rv=329226,Ln=3520767,Yn=16735432,Cv=.68,Sh=-8,Ki=gr-1.25,Qi=n=>n<Ki?-Mh+.1*(n/Ki)**2:n<gr?Zo(-Mh+.1,0,sh.smoothstep(n,Ki,gr)*.55+(n-Ki)/(gr-Ki)*.45):0,Xt,_n,Bn,di,rf,Gs,Ii=0,Vo=0,ji=270,es=470,qs=1,Ma=!1,Vs,qn,Wo,Xs,Hn,Xo,qo,xa,Bp;var lf,cf,va,Jo,An,yh,_i,xr,Iv,$i,Zp=[],zs=[Ln,Yn],bh=[];function _r(n){return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
  { float l = max(max(reflectedLight.directDiffuse.r, reflectedLight.directDiffuse.g), reflectedLight.directDiffuse.b); float s = l < 0.02 ? 0.0 : (floor(l * 3.0) + smoothstep(0.35, 0.65, fract(l * 3.0))) / 3.0; reflectedLight.directDiffuse *= mix(1.0, s / max(l, 0.001), 0.8); }`)},n}function Hp(n,e,t,i,s,r=0){let a=n.onBeforeCompile,o=Object.prototype.hasOwnProperty.call(n,"onBeforeCompile"),l=c=>c.toFixed(4);return n.customProgramCacheKey=()=>["gf",e,t,i,s,o,r].join(),n.onBeforeCompile=c=>{o&&a(c),c.uniforms.gT=An.t,c.uniforms.gK=An.k,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 gW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
gW = (modelMatrix * vec4(transformed, 1.)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 gW; uniform float gT, gK;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  { float mx = max(max(diffuseColor.r, diffuseColor.g), diffuseColor.b), mn = min(min(diffuseColor.r, diffuseColor.g), diffuseColor.b), sat = smoothstep(.12, .4, mx - mn) * ${l(i)}; vec3 dk = mix(vec3(.34,.27,.80), vec3(1.), sat); diffuseColor.rgb *= dk; totalEmissiveRadiance *= dk;
    vec2 p = gW.xz / ${l(e)}, f = fwidth(p) * 1.1, d = abs(fract(p - .5) - .5), w = vec2(.016), l = smoothstep(w + f, w, d) * min(vec2(1.), (w * 2. + f) / max(f * 2., vec2(1e-4))); float run = pow(1. - fract(gW.z / 26. + gT * .5), 10.), g = max(l.x, l.y);
    vec3 c = mix(vec3(.16,.62,1.), vec3(1.,.27,.74), smoothstep(-${l(t)}, ${l(t)}, gW.x)); totalEmissiveRadiance += c * (g * (.36 + .9 * run) + (exp(-d.x * 11.) + exp(-d.y * 11.)) * .055) * ${l(s)} * gK * (1. - sat * .8); ${r?`{ float q = length(gW.xz), sl = smoothstep(${l(Ki-.15)}, ${l(Ki+.1)}, q) * (1. - smoothstep(${l(gr-.12)}, ${l(gr)}, q)), fr = .5 - .5 * gW.z / max(q, .01), sh = mix(1., mix(.30, .62, fr), sl) * mix(.80, 1., smoothstep(${l(Ki-2.2)}, ${l(Ki+.4)}, q)); diffuseColor.rgb *= sh; totalEmissiveRadiance *= sh; // the slope falls into shade, darkest on the near side; ribs of light run down it
    float an = atan(gW.z, gW.x) * 5.7296, rb = abs(fract(an) - .5), rw = fwidth(an) * .9; if (rw < .4) totalEmissiveRadiance += c * sl * smoothstep(.045 + rw, .045, rb) * .55; }`:""} }`)},n}var zp={},Zn=(n,e)=>zp[n]||(zp[n]=e()),zn=(n,e={})=>Zn("p"+n+JSON.stringify(e),()=>_r(new ln(Object.assign({color:n,metalness:.45,roughness:.34},e)))),hf=(n=12175060,e=.2)=>zn(n,{metalness:.95,roughness:e}),Zi=(n,e=2.4)=>new yt({color:new ze(n).multiplyScalar(e)}),Eh=Zn("ink",()=>{let n=new yt({color:Rv,side:Dn});return n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normal * 0.042;")},n}),ff=n=>{let e=n.clone();for(let t of Object.keys(e.attributes))t!=="position"&&e.deleteAttribute(t);return e=ph(e,.001),e.computeVertexNormals(),e};function hn(n,e,t,i=!0){let s=new je(n,e);return s.castShadow=i,s.receiveShadow=!0,t.add(s),s.add(new je(ff(n),Eh)),s}var _a=(n,e=48)=>new ar(n.map(t=>new be(t[0],t[1])),e);function ts(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new ws(i);return s.colorSpace=fn,s}var jo=()=>Zn("gt",()=>ts(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)})),Pv=()=>Zn("bt",()=>ts(256,256,n=>{n.translate(128,128);for(let e=0;e<26;e++){n.strokeStyle=`rgba(255,255,255,${.15+Math.random()*.6})`,n.lineWidth=1+Math.random()*3;let t=74+Math.random()*52,i=Math.random()*mr;n.beginPath(),n.arc(0,0,t,i,i+.5+Math.random()*1.5),n.stroke()}})),ns=(n,e,t=1)=>new yt({map:n,color:e,transparent:!0,opacity:t,depthWrite:!1,side:Vt,blending:Cn}),af={},vr=n=>{if(af[n])return af[n];let e=new ze(16777215);try{let t=/(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(n);t?e.setRGB(t[1]/255,t[2]/255,t[3]/255,fn):e.set(n)}catch{}return af[n]=e},kp={};function Yo(n,e){return kp[n+e]||(kp[n+e]=(()=>{let t=n==="crown"?nf("crown",e,1.24,1.36,.2,.2):nf("ring",e,1.66,1.12,.2,0);return t.capM=_r(new ln({map:t.map,metalness:.3,roughness:.36,envMapIntensity:.9,emissive:16777215,emissiveMap:t.map,emissiveIntensity:.1})),t.sideM=_r(new ln({vertexColors:!0,metalness:.55,roughness:.3})),t.neonM=new yt({vertexColors:!0,color:new ze(1.2,1.2,1.2)}),t})())}var Gp=(n,e,t)=>Zn("boss"+n+t,()=>{let i=e.clone();return i.onBeforeCompile=e.onBeforeCompile,i.color=new ze(1,.36,.4),i.emissive=new ze(9043992),i.emissiveMap=null,i.emissiveIntensity=.55,i});function Vp(n,e,t){for(let[i,s,r]of[[n.cap,t?Gp(t,n.capM,0):n.capM,!0],[n.side,t?Gp(t,n.sideM,1):n.sideM,!0],[n.neon,n.neonM,!1]])if(i){let a=new je(i,s);a.castShadow=r,a.receiveShadow=r,e.add(a)}e.add(new je(n.ink,Eh))}var Wp=n=>(n=n.toNonIndexed(),n.computeVertexNormals(),n),Lv=()=>Zn("base",()=>({tip:_a([[0,0],[.09,.03],[.16,.16],[.2,.42],[.42,.5],[.42,.6],[0,.6]],20),hull:Wp(_a([[.42,.5],[.72,.56],[1.14,.84],[1,.96],[.4,.98]],7)),core:new Tn(1.1,.07,8,28).rotateX(Math.PI/2).translate(0,.93,0),neck:Wp(_a([[.3,.96],[1.06,.96],[.92,1.36],[.3,1.38]],9)),collar:_a([[.43,1.5],[.61,1.5],[.61,1.88],[.55,1.96],[.45,1.94],[.43,1.84]],40),pic:new fs(.44,40).rotateX(-Math.PI/2),glass:new yn(.47,28,10,0,mr,0,Math.PI/2).scale(1,.42,1),pool:new Zt(6.8,6.8).rotateX(-Math.PI/2),blur:new wi(1.4,2.3,64,1).rotateX(-Math.PI/2),shield:new yn(2.55,32,20)})),Ji={},_h=0;function $o(n,e=_n){let t=Lv(),i=new Qe,s=new Qe,r=new Qe,a=new Qe,o=new Qe,l=new Qe,c=new Qe;i.add(s),s.add(r,c),r.add(l,o,a);let f=n.side?16722517:61695;hn(t.tip,hf(14674160,.14),l),hn(t.hull,zn(2304568,{metalness:.8,roughness:.3}),l),l.add(new je(t.core,Zi(n.glow,2.4))),hn(t.neck,hf(5858679,.28),l),hn(t.collar,zn(new ze(n.color).getHex(),{metalness:.75,roughness:.2}),a),Vp(Yo("ring",n.w),o);{let S=Zn("bl"+n.w,()=>{let C=Np(n.w);return C.ink=ff(C.body),C.edgeM=new yt({color:new ze(C.col).multiplyScalar(1.5),side:Vt}),C}),F=new je(S.body,Zn("bladeM",()=>_r(new ln({vertexColors:!0,flatShading:!0,metalness:.45,roughness:.28}))));F.castShadow=F.receiveShadow=!0,o.add(F,new je(S.ink,Eh),new je(S.edge,S.edgeM))}Vp(Yo("crown",n.c),a,n.boss&&n.c);let m=new vn(n.img);m.colorSpace=fn,m.needsUpdate=!0,m.anisotropy=4;let[u,p,g]=n.face;m.repeat.set(2*g/256,2*g/256),m.offset.set((u-g)/256,1-(p+g)/256);let M=new je(t.pic,new yt({map:m,toneMapped:!1}));M.position.y=1.9,c.add(M);let x=new je(t.glass,Zn("glass",()=>new ln({color:16777215,transparent:!0,opacity:.16,roughness:.02,metalness:.2,envMapIntensity:2.4,depthWrite:!1})));x.position.y=1.92,c.add(x),xr&&n.fac&&xr.dress.dressTop(n,{cg:a,pg:c,pic:M});let h=new je(t.pool,ns(jo(),f,.42)),y=new je(t.blur,ns(Pv(),f,.3));i.add(h),y.position.y=1.32,s.add(y);let T=new je(t.shield,new tn({transparent:!0,depthWrite:!1,side:Vt,blending:Cn,uniforms:{t:{value:0}},vertexShader:"varying vec3 n, v, p; void main(){ vec4 q = modelViewMatrix * vec4(position,1.); n = normalMatrix * normal; v = -q.xyz; p = position; gl_Position = projectionMatrix * q; }",fragmentShader:"uniform float t; varying vec3 n, v, p; void main(){ float f = pow(1. - abs(dot(normalize(n), normalize(v))), 2.); float h = step(.92, fract(p.y * 2.2 - t * 1.4)); gl_FragColor = vec4(vec3(.35,.72,1.) * (f * 1.1 + h * .18 + .03), 1.); }"}));T.position.y=1,T.visible=!1,i.add(T);let v=16,b=new Ft;b.setAttribute("position",new on(new Float32Array(v*6),3)),b.setAttribute("color",new on(new Float32Array(v*6),3));let E=[];for(let S=0;S<v-1;S++)E.push(S*2,S*2+1,S*2+2,S*2+1,S*2+3,S*2+2);b.setIndex(E);let d=new je(b,Zn("tr",()=>new yt({vertexColors:!0,transparent:!0,depthWrite:!1,side:Vt,blending:Cn})));return d.frustumCulled=!1,e.add(d),e.add(i),{root:i,tilt:s,spin:r,cg:a,rg:o,bg:l,pg:c,pic:M,pool:h,blur:y,shield:T,trail:d,lx:0,lz:0,img:n.img,f:m}}function Dv(n){let e=Ji[n];_n.remove(e.root,e.trail),e.f.dispose(),e.trail.geometry.dispose(),delete Ji[n]}function Nv(n){_h++;let e=n.time;for(let t of n.tops){let i=Ji[t.key];if(i||(i=Ji[t.key]=$o(t)),i.stamp=_h,i.img!==t.img&&t.img.complete&&(i.img=i.f.image=t.img,i.f.needsUpdate=!0),i.root.visible=!t.hide,i.trail.visible=!t.hide,t.hide)continue;let s=(t.x-ji)/jt,r=(t.y-es)/jt,a=Math.hypot(s,r),o=a>pt?0:Qi(a),l=o+t.h,c=t.vx/jt,f=t.vy/jt;i.root.position.set(s,l,r);let m=Ws(t.spin,0,1),u=t.stop?0:.02+(1-m)*.2+t.wob,p=e*(9-4*m)+t.side*2,g=1-Math.exp(-9*n.dt);i.lx=Zo(i.lx,Ws(f*.018,-.3,.3)+Math.sin(p)*u,g),i.lz=Zo(i.lz,Ws(-c*.018,-.3,.3)+Math.cos(p)*u,g),i.pic.rotation.y=n.yaw||0,i.tilt.rotation.set(i.lx+t.tumble*.8,0,i.lz+t.tumble),i.spin.rotation.y=-t.ang,i.blur.rotation.y=t.ang*.31,i.blur.material.opacity=.42*m;let M=t.h-(t.fz||0);i.pool.position.y=.06-M,i.pool.material.opacity=.42*Ws(1-M/5,0,1),i.pool.visible=a<pt+1||!!t.road,i.root.scale.setScalar((t.s||1)*Cv);{let b=t.burst||0,E=(d,S,F,C,N,D)=>{if(!b){d.userData.b&&(d.position.set(0,0,0),d.rotation.set(0,0,0),d.userData.b=0);return}d.userData.b=1,d.position.set(S*b,Math.max(-1.1,F*b-7*b*b),C*b),d.rotation.set(N*b,0,D*b)};E(i.cg,2.6,8.5,.8,5,7),E(i.pg,.4,9.5,-.6,.6,.4),E(i.rg,-3.2,5.5,1.6,4,-6),E(i.bg,.8,3,-2.4,-7,3),b?(i.blur.visible=i.pool.visible=!1,i.trail.visible=!1):i.blur.visible=!0}i.shield.visible=!!t.shield&&!t.burst,i.shield.material.uniforms.t.value=e;let x=i.trail.geometry.attributes.position,h=i.trail.geometry.attributes.color,y=t.trail,T=y.length,v=vr(t.trailCol);if(i.trail.visible=T>2,t.burst&&(i.trail.visible=!1),T>2){for(let b=0;b<16;b++){let E=Math.min(b,T-1),d=y[Math.max(0,E-1)],S=y[Math.min(T-1,E+1)],F=Math.hypot(S.x-d.x,S.y-d.y)||1,C=E/T,N=(3+17*C*C)/jt,D=-(S.y-d.y)/F*N,I=(S.x-d.x)/F*N,B=(y[E].x-ji)/jt,G=(y[E].y-es)/jt,j=Qi(Math.min(pt,Math.hypot(B,G)))+.12+(t.fz||0);x.setXYZ(b*2,B+D,j,G+I),x.setXYZ(b*2+1,B-D,j,G-I);let Q=.75*C;h.setXYZ(b*2,v.r*Q,v.g*Q,v.b*Q),h.setXYZ(b*2+1,v.r*Q,v.g*Q,v.b*Q)}x.needsUpdate=h.needsUpdate=!0}}for(let t in Ji)Ji[t].stamp!==_h&&(Ji[t].root.visible=Ji[t].trail.visible=!1,_h-Ji[t].stamp>1200&&Dv(t))}var Xp=n=>{for(;n.children.length;)n.children.pop().traverse(t=>{t.geometry&&t.geometry.dispose()})},vh=(n,e,t,i,s,r,a=.05)=>{let o=new On,l=Math.max(2,Math.ceil((i-t)/.09));for(let c=0;c<=l;c++){let f=t+(i-t)*c/l;o[c?"lineTo":"moveTo"](Math.cos(f)*e,Math.sin(f)*e)}for(let c=l;c>=0;c--){let f=t+(i-t)*c/l;o.lineTo(Math.cos(f)*n,Math.sin(f)*n)}return new Wn(o,{depth:s,bevelEnabled:a>0,bevelSize:a,bevelThickness:a,bevelSegments:1}).rotateX(Math.PI/2).translate(0,r+s,0)};function Uv(n,e,t,i,s){let r=[],a=Math.max(4,Math.ceil((i-t)/.06));for(let o=0;o<=a;o++){let l=t+(i-t)*o/a;r.push(new V(Math.cos(l)*n,e,Math.sin(l)*n))}return new jn(new Ti(r),a,s,6)}function Fv(n,e,t){let i=[],s=[],r=[],a=0;n.forEach((l,c)=>{let f=n[Math.max(0,c-1)],m=n[Math.min(n.length-1,c+1)],u=Math.hypot(m.x-f.x,m.z-f.z)||1,p=-(m.z-f.z)/u*e,g=(m.x-f.x)/u*e;c&&(a+=Math.hypot(l.x-n[c-1].x,l.z-n[c-1].z));let M=Qi(Math.hypot(l.x,l.z))+t;i.push(l.x+p,M,l.z+g,l.x-p,M,l.z-g),s.push(a,0,a,1),c&&r.push(c*2-2,c*2,c*2-1,c*2-1,c*2,c*2+1)});let o=new Ft;return o.setAttribute("position",new lt(i,3)),o.setAttribute("uv",new lt(s,2)),o.setIndex(r),o.computeVertexNormals(),o}var Ko=(n,e,t,i)=>new Wn(n.reduce((s,[r,a],o)=>(s[o?"lineTo":"moveTo"](Math.cos(a)*r,Math.sin(a)*r),s),new On),{depth:e,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:1}).rotateX(Math.PI/2).translate(0,t+e,0),Qo=(n,e)=>{let t=n.attributes.position;for(let i=0;i<t.count;i++){let s=e(t.getX(i),t.getY(i),t.getZ(i));t.setXYZ(i,s[0],s[1],s[2])}return n.computeVertexNormals(),n};function Ov(n,e,t,i){let s=(e-n)/2,r=pt/Math.cos(s)+.05,a=(e-n)*.2;return Qo(Ko([[r,n],[r,e],[pt+.85,e],[pt+1.3,e-a],[pt+1.3,n+a],[pt+.85,n]],t,i,.05),(o,l,c)=>{let f=Math.hypot(o,c),m=Math.max(0,l-i)*.2+f,u=m/f;return[o*u,l-Math.max(0,f-pt-.45)*.42*(l>i+t*.5?1:0),c*u]})}function qp(n,e,t,i,s,r){let a=n+(i-.12)*.2,o=1/Math.cos((t-e)/2),l=c=>new V(Math.cos(c)*a*o,i,Math.sin(c)*a*o);return new jn(new ki(l(e),l(t)),1,r,5)}function Bv(n,e,t){let i=e-n,s=pt+1.32,r=[[s,n],[s,e],[s+t*.34,e],[s+t*.5,n+i*.8],[s+t,n+i*.2],[s+t*.62,n-.01]],a=(u,p)=>p-Math.max(0,u-s)*.3-(p<-.1?-.25*Math.max(0,u-s)/t:0),o=Qo(Ko(r,.42,-.36,.05),(u,p,g)=>[u,a(Math.hypot(u,g),p),g]),l=r.slice(2).map(([u,p])=>new V(Math.cos(p)*(u+.03),a(u,.06)+.03,Math.sin(p)*(u+.03))),c=[],f=[[s+.14,n+i*.14],[s+.14,e-i*.14],[s+t*.28,e-i*.14],[s+t*.4,n+i*.68],[s+t*.72,n+i*.24],[s+t*.5,n+i*.12]],m=Qo(Ko(f,.1,.06,.03),(u,p,g)=>[u,a(Math.hypot(u,g),p),g]);for(let u=0;u+1<l.length;u++)c.push(new jn(new ki(l[u],l[u+1]),1,.06,5));return{body:o,inlay:m,edge:Lt(c)}}function Hv(n,e,t){let i=(e-n)*.22;return Qo(Ko([[pt+.22,n],[pt+.22,e],[pt+.62,e],[pt+.9,e-i],[pt+.9,n+i],[pt+.62,n]],.07,.12+t+.03,.03),(s,r,a)=>{let o=Math.hypot(s,a),l=(o+t*.2)/o;return[s*l,r-Math.max(0,o-pt-.45+0)*.42,a*l]})}function zv(n,e,t){return Qo(Ko([[pt+1.24,n],[pt+1.24,e],[pt+1.42,e-.02],[pt+1.42,n+.02]],t*.3,.12+t*.08,.03),(i,s,r)=>[i,s,r])}function kv(n,e){let t=new On;return[[0,0],[1.1,0],[1.75,e],[.75,e*.62],[.62,e*.34]].forEach(([i,s],r)=>t[r?"lineTo":"moveTo"](i,s)),new Wn(t,{depth:.16,bevelEnabled:!0,bevelSize:.06,bevelThickness:.1,bevelSegments:1}).translate(0,0,-.08).rotateY(-n).translate(Math.cos(n)*(pt+1.35),-.1,Math.sin(n)*(pt+1.35))}function Gv(n){let e=new On;return[[-.42,0],[.5,0],[.62,n*.55],[.34,n*1.12],[-.2,n*.92]].forEach(([t,i],s)=>e[s?"lineTo":"moveTo"](t,i)),new Wn(e,{depth:.34,bevelEnabled:!0,bevelSize:.08,bevelThickness:.1,bevelSegments:1}).translate(0,0,-.17)}var ks;function Vv(n){let e=Ws((n.wallH||24)/24,.45,2.2)*.8;$i=null,zs=n.lit||[Ln,Yn],Zp.forEach(d=>{d.visible=!n.road}),Xo.color.set(zs[0]),qo.color.set(zs[1]),Xp(qn),Xp(Wo),Vs.map&&Vs.map.dispose();let t=new ws(n.floor);t.colorSpace=fn,t.anisotropy=8,Vs.map=Vs.emissiveMap=t,Vs.needsUpdate=!0;let i=n.gates.slice().sort((d,S)=>d.a-S.a),s=[],r=[],a=i.length?i.map((d,S)=>[d.a+d.half,S+1<i.length?i[S+1].a-i[S+1].half:i[0].a-i[0].half+mr]):[[0,mr]],o=[],l=[],c=[],f=[],m=[],u=[],p=[],g=[],M=[],x=[],h=[1,1.28,.92,1.12,1.42,.98,1.2],y=d=>Math.sin(d)>.35,T=d=>Math.sin(d)<-.72,v=0;for(let[d,S]of a){let F=Math.max(1,Math.round((S-d)/.3)),C=(S-d)/F,N=.012;for(let D=0;D<F;D++,v++){let I=d+C*D,B=I+C,G=I+C/2,j=e*(y(G)?.86+.14*(v%2):h[v%7]);(v%5===2?r:s).push(Ov(I+N,B-N,j,.12)),(Math.cos(G)<0?o:l).push(qp(pt-.07,I+.04,B-.04,.12+j*.86,j,.05),qp(pt+1.4,I+.09,B-.09,.12+j*.36,j,.05)),g.push(Hv(I+.045,B-.045,j)),v%2&&M.push(zv(I+.1,B-.1,j))}qn.add(new je(vh(pt+.06,pt+1.1,d,S,.4,-.2,0),zn(1053727,{})));for(let D=d+.02,I=v;D<S-.1;I++){let B=Math.min([.42,.26,.52,.32,.38][I%5],S-.02-D),G=D+B/2;if(!(n.road&&y(G))&&B>.12){let j=T(G)?1.1:[2.9,1.5,3.6,1.9,2.4][I%5]*Math.min(1,B/.3),Q=Bv(D,D+B-.03,j);(I%2?c:f).push(Q.body),(Math.cos(G)<0?m:u).push(Q.edge),x.push(Q.inlay),!y(G)&&!T(G)&&I%2&&p.push(kv(G,1.5+e*.7))}D+=B}}let b=n.theme,E=b&&b.k===2?[3418206,13220072,2366536,4010098,9271496,5916569,1183016,6968752]:[4872830,16576010,3819112,5662092,10466002,8886717,2305095,8228790];b&&xr.dress.arena(qn,b,{R:pt,WH:e,road:!!n.road,gates:i,seed:b.s}),hn(Lt(s),zn(E[0],{metalness:.6,roughness:.36}),qn),r.length&&hn(Lt(r),zn(E[1],{roughness:.4}),qn);for(let[d,S,F]of[[o,zs[0],2.4],[l,zs[1],2.4],[m,zs[0],1.7],[u,zs[1],1.7]])d.length&&qn.add(new je(Lt(d),Zi(S,F)));for(let[d,S]of[[c,E[2]],[f,E[3]],[p,E[4]],[g,E[5]],[M,E[6]],[x,E[7]]])d.length&&hn(Lt(d),zn(S,{metalness:.55,roughness:.34,flatShading:!0}),qn);for(let d of i){let S=vr(d.col);for(let D of[-1,1]){let I=d.a+D*(d.half+.035),B=d.goal?2.6:1.9,G=Gv(B),j=new Qe;j.position.set(Math.cos(I)*(pt+.62),0,Math.sin(I)*(pt+.62)),j.rotation.y=-I,hn(G,zn(2831698,{metalness:.6,flatShading:!0}),j);let Q=new je(new Rn(.1,B*.62,.16).rotateZ(-.16).translate(-.36+B*.03,B*.5,0),new yt({color:S.clone().multiplyScalar(2.6)}));j.add(Q);let ae=Q.clone();ae.position.set(.98+B*.06,0,0),j.add(ae),qn.add(j)}if(d.goal){$i=new Qe;let D=3;for(let I=0;I<D;I++){let B=2*d.half/D,G=vh(pt+.15,pt+.75,d.a-d.half+B*I+.004,d.a-d.half+B*(I+1)-.004,2,0,.05),j=G.attributes.uv,Q=G.attributes.position;for(let ae=0;ae<Q.count;ae++)j.setXY(ae,(Q.getX(ae)+Q.getY(ae))*.8,0);hn(G,_r(new ln({map:Zn("hzG",()=>{let ae=ts(64,4,se=>{se.fillStyle="#fcee0a",se.fillRect(0,0,64,4),se.fillStyle="#0b0b0f",se.fillRect(0,0,30,4)});return ae.wrapS=Ui,ae}),metalness:.35,roughness:.4,emissive:16719936,emissiveIntensity:0})),$i)}qn.add($i)}if((d.door||d.goal)&&(qn.add(new je(vh(pt-.1,pt+1.3,d.a-d.half,d.a+d.half,.04,-.02,0),zn(2765648))),d.door))continue;let F=new je(vh(pt,pt+1.5,d.a-d.half,d.a+d.half,.05,-.7,0),new yt({color:S.clone().multiplyScalar(.9)}));qn.add(F);let C=new je(Uv(pt-.02,.05,d.a-d.half,d.a+d.half,.08),new yt({color:S.clone().multiplyScalar(2.6)}));qn.add(C);let N=new je(new Zt(d.half*pt*2.6,3.2).translate(0,1.2,0),ns(Zn("beam",()=>ts(8,64,D=>{let I=D.createLinearGradient(0,64,0,0);I.addColorStop(0,"rgba(255,255,255,.9)"),I.addColorStop(1,"rgba(255,255,255,0)"),D.fillStyle=I,D.fillRect(0,0,8,64)})),S.clone(),.4));N.position.set(Math.cos(d.a)*(pt+.9),-.5,Math.sin(d.a)*(pt+.9)),N.rotation.y=Math.PI/2-d.a,N.userData.beam=1,qn.add(N)}n.rails.length&&!ks&&(ks=ts(64,64,d=>{d.fillStyle="#0f3d47",d.fillRect(0,0,64,64),d.strokeStyle="#00f0ff",d.lineWidth=9,d.beginPath(),d.moveTo(16,8),d.lineTo(44,32),d.lineTo(16,56),d.stroke()}),ks.wrapS=Ui,ks.repeat.x=1);for(let d of n.rails){let S=d.filter((C,N)=>N%4===0||N===d.length-1).map(C=>({x:(C.x-ji)/jt,z:(C.y-es)/jt})),F=Fv(S,.5,.1);Wo.add(new je(F,Zn("chev",()=>new ln({map:ks,emissive:16777215,emissiveMap:ks,emissiveIntensity:.85,roughness:.4,side:Vt}))));for(let C of[-1,1]){let N=S.map((D,I)=>{let B=S[Math.max(0,I-1)],G=S[Math.min(S.length-1,I+1)],j=Math.hypot(G.x-B.x,G.z-B.z)||1,Q=D.x-(G.z-B.z)/j*.5*C,ae=D.z+(G.x-B.x)/j*.5*C;return new V(Q,Qi(Math.hypot(Q,ae))+.17,ae)});hn(new jn(new Ti(N),N.length*2,.085,6),zn(16576010,{roughness:.3}),Wo)}}n.goalOnly&&(Xs.visible=!1),Xs.visible=n.core>0,Xs.scale.set((n.core||.3)*pt,1,(n.core||.3)*pt)}var uf=420,ya,Jp=[],$p=[],Wb=new V;function Wv(n){let e=0,t=ya.geometry.attributes.position,i=ya.geometry.attributes.color;for(let s of n.particles){if(e>=uf)break;s.z3==null&&(s.f3=n.zAt?n.zAt(s.x,s.y)/jt:0,s.z3=.9,s.vz3=Yp(1,7.5),s.at3=n.time);let r=Math.min(.05,Math.max(0,n.time-s.at3));s.at3=n.time,s.vz3-=16*r,s.z3+=s.vz3*r,s.z3<.06&&(s.z3=.06,s.vz3=Math.abs(s.vz3)*.4);let a=(s.x-ji)/jt,o=(s.y-es)/jt,l=Qi(Math.min(pt,Math.hypot(a,o)))+s.f3,c=Math.min(1,s.t*2.5)*1.9,f=vr(s.color),m=s.streak?.055:.03,u=(s.vx||0)/jt,p=(s.vy||0)/jt,g=s.streak?0:.08;t.setXYZ(e*2,a,l+s.z3,o),t.setXYZ(e*2+1,a-u*m-g,l+s.z3-s.vz3*m*.6-g,o-p*m),i.setXYZ(e*2,f.r*c,f.g*c,f.b*c),i.setXYZ(e*2+1,f.r*c*.2,f.g*c*.2,f.b*c*.2),e++}ya.geometry.setDrawRange(0,e*2),t.needsUpdate=i.needsUpdate=!0,Jp.forEach((s,r)=>{let a=n.waves[r];if(s.visible=!!a,!a)return;let o=a.t/a.max,l=(8+(1-o)*a.R1)/jt,c=(a.x-ji)/jt,f=(a.y-es)/jt;s.position.set(c,Qi(Math.min(pt,Math.hypot(c,f)))+.3+(n.zAt?n.zAt(a.x,a.y)/jt:0),f),s.scale.set(l,1,l),s.material.color.copy(vr(a.col)),s.material.opacity=o*.9}),$p.forEach((s,r)=>{let a=n.decals[r];if(s.visible=!!a,!a)return;let o=(a.x-ji)/jt,l=(a.y-es)/jt;s.position.set(o,Qi(Math.min(pt,Math.hypot(o,l)))+.03+r*.001,l),s.rotation.y=-a.a,s.scale.setScalar(a.r/jt*1.1),s.material.opacity=Math.min(1,a.life/2)*.8})}function Xv(n){Xt=new ch({canvas:n,alpha:!0,antialias:!1,powerPreference:"high-performance"}),Xt.toneMapping=ur,Xt.toneMappingExposure=.98,Xt.shadowMap.enabled=!0,Xt.shadowMap.type=cr,_n=new Bi,Bn=new En(46,1,1,400),Bn.matrixAutoUpdate=!0,_i=new Qe,_n.add(_i),_n.fog=new $a(2888816,60,170);{let s=new Bi,r=(o,l,c,f,m,u,p,g)=>{let M=new je(new Rn(o,l,c),new yt({color:new ze(p).multiplyScalar(g)}));M.position.set(f,m,u),s.add(M)};s.background=new ze(789024),r(16,.5,5,0,12,0,16777215,7),r(1,10,14,-14,5,0,Ln,5),r(1,10,14,14,5,0,Yn,5),r(12,2,1,0,3,14,10479871,4),r(12,2,1,0,3,-14,16748508,4),r(30,1,30,0,-8,0,1709632,1);let a=new la(Xt);_n.environment=a.fromScene(s,.03).texture,_n.environmentIntensity=.55,a.dispose()}{let s=[];for(let c=0;c<=60;c++){let f=c/60*pt;s.push([Math.max(f,1e-4),Qi(f)])}let r=_a(s,96),a=r.attributes.position,o=r.attributes.uv;for(let c=0;c<a.count;c++)o.setXY(c,.5+a.getX(c)/pt*.5,.5-a.getZ(c)/pt*.5);r.computeVertexNormals(),Vs=new ln({color:16777215,roughness:.4,metalness:.2,envMapIntensity:.8,side:Vt,emissive:16777215,emissiveIntensity:.42}),Hp(Vs,pt/6,pt,1,.8,1);let l=new je(r,Vs);l.receiveShadow=!0,_i.add(l),_i.add(Iv=new je(new Tn(gr+.02,.05,6,96).rotateX(Math.PI/2).translate(0,.03,0),Zi(Yn,2.2))),_i.add(new je(new Tn(Ki,.026,6,96).rotateX(Math.PI/2).translate(0,-Mh+.13,0),Zi(Ln,1.5)))}qn=new Qe,Wo=new Qe,_i.add(qn,Wo);{let r=[0,.7,-.4,.5,-.7,.3,.9,-.2,.6,-.5,.2,.8,-.6,.4],a=[[pt+.35,-.12,0],[pt+1.2,-.62,.35],[pt-1.6,-1.9,1],[4.6,-3.6,1],[.01,-6.4,0]],o=[],l=(u,p)=>{let[g,M,x]=a[u],h=(p%14+u%2*.5)*mr/14,y=g+x*r[(p+u*5)%14];return[Math.cos(h)*y,M-x*.25*r[(p*3+u)%14],Math.sin(h)*y]};for(let u=0;u<4;u++)for(let p=0;p<14;p++){let g=l(u,p),M=l(u,p+1),x=l(u+1,p),h=l(u+1,p+1);u%2?o.push(...g,...h,...x,...g,...M,...h):o.push(...g,...M,...x,...M,...h,...x)}let c=new Ft;c.setAttribute("position",new lt(o,3)),c.computeVertexNormals(),_i.add(new je(c,zn(2765398,{side:Vt,metalness:.5,roughness:.4,flatShading:!0})));let f=[],m=(u,p)=>new V(...l(u,p));for(let u=0;u<14;u+=2)f.push(new jn(new ki(m(1,u),m(2,u+1)),1,.04,5));_i.add(new je(Lt(f),Zi(Yn,1.5)))}Xs=new je(new wi(.955,1,72).rotateX(-Math.PI/2),Zi(16576010,1.6)),Xs.material.transparent=!0,Xs.position.y=-Mh+.06,_i.add(Xs);{lf=Zi(Ln,1.2),cf=Zi(Yn,1.2);let s=[[14.4,-1.4,.07],[18.4,-3.4,.09],[23.4,-5.6,.11]];for(let r of[0,1])for(let a of[0,1]){let o=[];for(let[c,f,m]of s)for(let u=0;u<8;u++){let p=(u+.5)*mr/8,g=Math.abs(p-Math.PI/2)<.8?1:0,M=Math.cos(p)<0?1:0;if(!(g!==r||M!==a)){let x=.1+.05*((u*3+(c|0))%3),h=f+.5*((u*5+(c|0))%3-1),y=(T,v)=>new V(Math.cos(T)*(c+v),h,Math.sin(T)*(c+v));o.push(new jn(new ki(y(p-x,.9),y(p+x*.6,0)),1,m,5),new jn(new ki(y(p+x*.6,0),y(p+x,1.1)),1,m,5))}}let l=new je(Lt(o),a?lf:cf);_i.add(l),r&&Zp.push(l)}}An={t:{value:0},k:{value:1},c:{value:new be},tint:{value:new ze(Yn)},far:{value:72},hz:{value:0}},va=new je(new yn(190,32,20),new tn({side:Dn,fog:!1,depthWrite:!1,uniforms:An,vertexShader:"varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying vec3 v; uniform float t, k, hz;
    float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
    float stars(vec2 q, float n, float cut){ q *= n; vec2 i = floor(q), f = fract(q) - .5; float a = h1(i); vec2 o = vec2(h1(i + 7.3), h1(i + 3.1)) * .7 - .35; float w = max(fwidth(q.y), .04), d = length(f - o); return step(cut, a) * smoothstep(w * (1. + 1.6 * h1(i + 1.7)), 0., d) * (.6 + .4 * sin(t * (1. + 3. * a) + a * 90.)); }
    void main(){ vec3 d = normalize(v); float h = d.y - hz; vec3 c = mix(vec3(.10,.035,.46), vec3(.004,.003,.022), smoothstep(0., .20, h)); c += vec3(.40,.10,.56) * exp(-abs(h) * 34.) * k + vec3(.9,.5,.9) * exp(-abs(h) * 260.); vec2 q = vec2(atan(d.x, -d.z) * 1.6, h * 2.); c += vec3(1.,.9,.95) * (stars(q, 16., .72) + .65 * stars(q + 4.7, 34., .7)) * smoothstep(.0, .06, h) * 1.4; gl_FragColor = vec4(c, 1.); }`})),va.renderOrder=-2,_n.add(va),Jo=new je(new fs(72,64).rotateX(-Math.PI/2).translate(0,Sh,0),new tn({fog:!1,uniforms:An,vertexShader:"varying vec3 w; void main(){ vec4 q = modelMatrix * vec4(position,1.); w = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }",fragmentShader:`varying vec3 w; uniform float t, k, far; uniform vec2 c; uniform vec3 tint;
    float ln(float x, float wd, float f){ float d = abs(fract(x - .5) - .5); return smoothstep(wd + f, wd, d) * min(1., .5 * (wd * 2. + f) / max(f, 1e-4)); }
    void main(){ vec2 p = w.xz / vec2(6., 6.), f = fwidth(p) * 1.2; float r = length(w.xz - c), fade = 1. - pow(clamp((r - 24.) / (far - 24.), 0., 1.), 1.8);
      vec2 d = abs(fract(p - .5) - .5); float a = ln(p.x, .012, f.x), b = ln(p.y, .007, f.y), ha = exp(-d.x * 13.), hb = exp(-d.y * 17.);
      float run = pow(max(0., 1. - fract(w.z / 90. + t * .16) * 1.0), 14.); // a pulse of light runs toward the horizon
      vec3 base = mix(vec3(.006,.004,.040), vec3(.030,.020,.26), .6 * (1. - d.x * 2.) * (1. - d.y)), pk = mix(vec3(1.,.30,.78), tint, .3);
      vec3 col = base + pk * (ha * .13 + hb * .05) * (.8 + 1.1 * run) + (mix(pk, vec3(1.), .3) * a * .85 + pk * b * .5) * (.75 + 1.1 * run) * k;
      col = mix(vec3(.40,.10,.56) * k + vec3(.10,.035,.46), col, clamp(fade, 0., 1.)); gl_FragColor = vec4(col, 1.); }`})),_n.add(Jo);{let r=new Ft,a=new Float32Array(420*3),o=new Float32Array(420);for(let l=0;l<420;l++)a[l*3]=Math.random(),a[l*3+1]=Math.random(),a[l*3+2]=Math.random(),o[l]=Math.random();r.setAttribute("position",new on(a,3)),r.setAttribute("s",new on(o,1)),yh=new no(r,new tn({transparent:!0,depthWrite:!1,blending:Cn,uniforms:{...An,px:{value:900}},vertexShader:`attribute float s; uniform float t, px; uniform vec2 c; varying float o; void main(){ vec3 b = vec3(80., 6.5, 80.), q = position * b; q.y = mod(q.y + t * (.15 + .35 * s), b.y); q.xz = mod(q.xz - c, b.xz) - b.xz * .5 + c; vec4 e = viewMatrix * vec4(q.x, ${Sh.toFixed(1)} + q.y, q.z, 1.); o = (.35 + .65 * s) * sin(3.14159 * q.y / b.y) * (.65 + .35 * sin(t * (1. + 2. * s) + s * 50.)); gl_PointSize = clamp((.08 + .22 * s * s * s) * px / -e.z, 1.8, 11.); gl_Position = projectionMatrix * e; }`,fragmentShader:"varying float o; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1.,.82,.95) * o * (smoothstep(1., 0., d) + smoothstep(.45, .1, d)), 1.); }"})),yh.frustumCulled=!1,_n.add(yh)}bh=[0,1].map(s=>{let r=new Qe,a=ts(512,288,()=>{}),o=new je(new Zt(7.6,4.28),new yt({map:a}));return hn(new Rn(8.2,4.9,.5).translate(0,0,-.32),zn(2765640,{metalness:.8}),r,!1),r.add(o),r.position.set(s?5.2:-5.2,1.5,-13.4),r.lookAt(s?1:-1,24,14),_i.add(r),a.userData={G0:r},a}),Hn=new ds(16773856,2.5),Hn.position.set(-7,17,7),Hn.castShadow=!0,Object.assign(Hn.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:4,far:40}),Hn.shadow.bias=-6e-4,Hn.shadow.normalBias=.03,_n.add(Hn,Hn.target),Xo=new ni(Ln,95,30),qo=new ni(Yn,95,30),Xo.position.set(-11,6,-3),qo.position.set(11,6,-3),Bp=new Ps(11122431,3810656,.9),xa=new ni(16769162,0,16),_n.add(Xo,qo,Bp,xa);{let s=new Ft;s.setAttribute("position",new on(new Float32Array(uf*6),3)),s.setAttribute("color",new on(new Float32Array(uf*6),3)),ya=new to(s,new Qr({vertexColors:!0,transparent:!0,blending:Cn,depthWrite:!1})),ya.frustumCulled=!1,_n.add(ya)}let e=new wi(.88,1,56).rotateX(-Math.PI/2);Jp=Array.from({length:8},()=>{let s=new je(e,ns(null,16777215));return s.visible=!1,_n.add(s),s});let t=ts(128,128,s=>{let r=s.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,"rgba(6,5,10,.95)"),r.addColorStop(1,"rgba(6,5,10,0)"),s.fillStyle=r,s.fillRect(0,0,128,128),s.strokeStyle="#05060a",s.lineWidth=3;for(let a=0;a<9;a++){let o=a/9*mr,l=6;for(s.beginPath(),s.moveTo(64,64);l<56;)l+=14,o+=Yp(-.25,.25),s.lineTo(64+Math.cos(o)*l,64+Math.sin(o)*l);s.stroke()}s.strokeStyle="rgba(255,160,60,.8)",s.lineWidth=3;for(let a of[54,66,76])s.beginPath(),s.moveTo(20,a),s.lineTo(108,a+4),s.stroke()}),i=new Zt(2,2).rotateX(-Math.PI/2);$p=Array.from({length:24},()=>{let s=new je(i,new yt({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return s.visible=!1,_n.add(s),s}),xr=Op({bowl:Qi,gridFloor:Hp,scene:_n,U:jt,paint:zn,steel:hf,neon:Zi,inkMat:Eh,inkOf:ff,cvTex:ts,add:ns,glowTex:jo,colOf:vr,once:Zn,cel:_r,CYAN:Ln,PINK:Yn}),di=null}function qv(n,e,t){Ii=n,Vo=e;let i=Math.min(t,[1,1.5,2][qs]);Xt.setPixelRatio(i),Xt.setSize(n,e,!1),Bn.aspect=n/e,di&&(di.renderTarget1.dispose(),di.renderTarget2.dispose(),di.passes.forEach(r=>r.dispose&&r.dispose()));let s=[512,1024,1536][qs];Hn.shadow.mapSize.x!==s&&(Hn.shadow.mapSize.set(s,s),Hn.shadow.map&&(Hn.shadow.map.dispose(),Hn.shadow.map=null)),di=new pa(Xt,new xn(4,4,{type:Mn,samples:[0,2,4][qs]})),di.addPass(new ma(_n,Bn)),rf=new Fs(new be(n,e),.3,.35,1.05),di.addPass(rf),di.addPass(df()),Gs=new da({uniforms:{tDiffuse:{value:null},inv:{value:0},sh:{value:0},dim:{value:0},foc:{value:new be(.5,.5)},asp:{value:1}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float inv, sh, dim, asp; uniform vec2 foc; varying vec2 u; void main(){ vec3 c = vec3(texture2D(tDiffuse, u + vec2(sh,0.)).r, texture2D(tDiffuse, u).g, texture2D(tDiffuse, u - vec2(sh,0.)).b); c = mix(c, 1. - c, inv); float d = length((u - foc) * vec2(1., asp)); c *= 1. - dim * smoothstep(.16, .42, d); gl_FragColor = vec4(c, 1.); }"}),di.addPass(Gs),di.setPixelRatio(i),di.setSize(n,e),rf.setSize(n*i/2,e*i/2),Gs.uniforms.asp.value=e/n}var of="";function Yv(n){let e=n.map(t=>t.name+t.score+(t.tag||"")+t.img.src.length).join("|");e!==of&&(of=e,n.forEach((t,i)=>{if(!t.img.complete||!t.img.naturalWidth){of="";return}let s=bh[i].image.getContext("2d"),r=i?"#ff5c9a":"#35d6ff";s.setTransform(1,0,0,1,0,0),s.fillStyle="#0a0d1c",s.fillRect(0,0,512,288),s.fillStyle=r,s.globalAlpha=.3;for(let o=-200;o<512;o+=60)s.beginPath(),s.moveTo(o,288),s.lineTo(o+160,0),s.lineTo(o+190,0),s.lineTo(o+30,288),s.fill();s.globalAlpha=1,s.drawImage(t.img,i?226:10,6,276,276);let a=i?16:496;s.textAlign=i?"left":"right",s.lineJoin="round",s.strokeStyle="#05060a",s.lineWidth=12,s.font='italic 900 46px Rajdhani, "Arial Black", sans-serif',s.strokeText(t.tag||(i?"RIVAL":"YOU"),a,76),s.fillStyle=r,s.fillText(t.tag||(i?"RIVAL":"YOU"),a,76),s.lineWidth=20,s.font='italic 900 150px Rajdhani, "Arial Black", sans-serif',t.score!==""&&(s.strokeText(t.score,a,220),s.fillStyle="#fcee0a",s.fillText(t.score,a,220)),bh[i].needsUpdate=!0}))}function Zv(n){if(Ma)return;ji=n.CX,es=n.CY,(n.vw!==Ii||n.vh!==Vo)&&qv(n.vw,n.vh,n.dpr);let e=Math.min(.97,n.K),t=Math.sqrt(1-e*e),i=t/n.P/jt,s=n.zs*jt*i,r=(n.camx-ji)/jt,a=(n.camy-es)/jt,o=n.yaw||0;Bn.position.set(r+Math.sin(o)*t*i,e*i,a+Math.cos(o)*t*i),Bn.up.set(0,1,0),Bn.lookAt(r,0,a),Bn.fov=2*Math.atan(Vo/2/s)*180/Math.PI,Bn.near=Math.max(i*.25,i-33),Bn.far=i+260,Bn.updateProjectionMatrix();{let u=Bn.projectionMatrix.elements;u[8]=-(n.cx-Ii/2)/(Ii/2),u[9]=(n.cy-Vo/2)/(Vo/2),Bn.projectionMatrixInverse.copy(Bn.projectionMatrix).invert()}Nv(n),Wv(n);{let u=.9+n.cheer*1.6*(.6+.4*Math.sin(n.time*18));lf.color.set(Ln).multiplyScalar(u),cf.color.set(Yn).multiplyScalar(u)}let l=n.tr&&n.tr.road,c=l&&a>62;_i.visible=!c,c||Yv(n.board),bh.forEach(u=>{u.userData.G0.visible=!n.noScreens});{let u=l?r:0,p=l?Math.round((a-4)*4)/4:0,g=l?17:12;va.position.copy(Bn.position),An.hz.value=-Math.sin(Math.atan2(Bn.position.y-Sh,72+t*i)),Jo.position.set(r,0,a),Hn.position.set(u-7,17,p+7),Hn.target.position.set(u,0,p),Hn.target.updateMatrixWorld();let M=Hn.shadow.camera;M.right!==g&&(M.left=M.bottom=-g,M.right=M.top=g,M.updateProjectionMatrix()),An.c.value.set(r,a),An.t.value=n.time%1e3,An.k.value=1+n.cheer*.9*(.6+.4*Math.sin(n.time*18)),An.tint.value.set(zs[1]),yh.material.uniforms.px.value=s*Math.min(n.dpr,[1,1.5,2][qs]),Xo.position.set(-11,6,p-3),qo.position.set(11,6,p-3)}if(xr.frame(n),$i&&n.gate){let u=n.gate;$i.userData.y=Zo($i.userData.y||0,u.open?-2.3:0,.18),$i.position.y=$i.userData.y,$i.children.forEach((p,g)=>{p.material.emissive&&(p.material.emissiveIntensity=u.flash>0?2.2:(1-u.f)*.55*(.7+.3*Math.sin(n.time*8)),p.position.y=Math.sin(g*7+1)*(1-u.f)*.18,p.rotation.x=Math.sin(g*5)*(1-u.f)*.1)})}_n.fog.near=i+8,_n.fog.far=i+120,ks&&(ks.offset.x=-n.time*1.4);let f=.5+.5*Math.sin(n.time*4);for(let u of qn.children)u.userData.beam&&(u.material.opacity=.28+.25*f);Xs.material.color.copy(vr(n.coreCol)).multiplyScalar(n.coreOn?2.6+f:1.1),n.hit?(xa.position.set((n.hit.x-ji)/jt,2.6,(n.hit.y-es)/jt),xa.intensity=Math.max(xa.intensity,75*n.hit.k)):xa.intensity*=Math.exp(-14*n.dt);let m=Gs.uniforms.dim;m.value=Zo(m.value,n.focus?.72:0,1-Math.exp(-14*n.dt)),n.focus&&Gs.uniforms.foc.value.set(n.focus.x,1-n.focus.y),Gs.uniforms.inv.value=n.inv?1:0,Gs.uniforms.sh.value=n.rgb*.012,Gs.enabled=n.inv||n.rgb>0||m.value>.01,di.render(n.dt)}function df(){let n=new dh;return n.material.fragmentShader=n.material.fragmentShader.replace(/\}\s*$/,"gl_FragColor.a = 1.; }"),n}function Kp(n,e){n.cg.visible=n.pg.visible=!e||e==="c",n.rg.visible=!e||e==="w",n.bg.visible=e!=="w";let t=e==="c"?1.5:e==="a"?1.7:1;n.root.scale.setScalar(t)}var dn=null;function Jv(n,e){if(Ma||!n.length)return!1;let t=n.length;if(!dn){let s=new Bi;s.environment=_n.environment,s.environmentIntensity=.7;let r=new ds(16773856,2.4),a=new ni(Ln,30,20),o=new ni(Yn,30,20);r.position.set(-4,8,6),a.position.set(-5,2,1),o.position.set(5,2,1),s.add(r,a,o,new Ps(12635391,4862064,1));let l=new En(24,1,1,60);dn={sc:s,cam:l,m:new Map,w:0,h:0}}(Ii!==-3||dn.w!==t*e||dn.h!==e)&&(Ii=-3,dn.w=t*e,dn.h=e,Xt.setPixelRatio(1),Xt.setSize(dn.w,dn.h,!1));for(let s of dn.m.values())s.root.visible=!1;Xt.setRenderTarget(null),Xt.setClearColor(0,0),Xt.setScissorTest(!1),Xt.setViewport(0,0,dn.w,dn.h),Xt.clear(),Xt.setScissorTest(!0);let i=Xt.autoClear;return Xt.autoClear=!1,n.forEach((s,r)=>{let a=s.top.key+(s.mode||""),o=dn.m.get(a);if(!o){if(dn.m.size>9){let[l,c]=dn.m.entries().next().value;dn.sc.remove(c.root,c.trail),c.f.dispose(),c.trail.geometry.dispose(),dn.m.delete(l)}o=$o(s.top,dn.sc),dn.m.set(a,o),o.pool.visible=o.blur.visible=o.trail.visible=o.shield.visible=!1,Kp(o,s.mode)}o.img!==s.top.img&&s.top.img.complete&&(o.img=o.f.image=s.top.img,o.f.needsUpdate=!0),o.root.visible=!0,o.root.rotation.y=-s.ang,dn.cam.position.set(0,10.6,9.4),dn.cam.lookAt(0,s.mode==="c"?1.7:.85,0),Xt.setViewport(r*e,0,e,e),Xt.setScissor(r*e,0,e,e),Xt.clearDepth(),Xt.render(dn.sc,dn.cam),o.root.visible=!1}),Xt.autoClear=i,Xt.setScissorTest(!1),Xt.setClearColor(0,1),Xt.setViewport(0,0,dn.w,dn.h),!0}function Qp(n){let e=_a([[0,-.8],[3.15,-.8],[3.15,-.5],[2.85,-.42],[2.85,-.12],[2.75,-.02],[0,-.02]],72);hn(e,zn(3424362,{metalness:.35,roughness:.5}),n);for(let[t,i,s]of[[2.6,0,Ln],[2.9,-.27,Yn],[3.18,-.66,Ln]])n.add(new je(new Tn(t,.022,6,96).rotateX(Math.PI/2).translate(0,i,0),Zi(s,2.2)))}var Ht=null;function $v(n){if(Ma)return!1;let e=Math.min(n.dpr,2),t=Math.max(2,Math.round(n.w)),i=Math.max(2,Math.round(n.h));if(!Ht){let m=new Bi;m.environment=_n.environment,m.environmentIntensity=.6,m.background=new ze(263694),Ht={sc:m,cam:new En(30,1,.5,60),key:"",w:0,h:0};let u=new ds(16773856,2.1),p=new ni(Ln,38,20),g=new ni(Yn,38,20);u.position.set(-4,8,5),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),Object.assign(u.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20}),u.shadow.bias=-6e-4,u.shadow.normalBias=.02,p.position.set(-5,2.4,-2),g.position.set(5,2.4,-2),m.add(u,p,g,new Ps(11122431,3810656,.8)),Qp(m);let M=new je(new Zt(13,13).rotateX(-Math.PI/2).translate(0,-.82,0),ns(jo(),4865279,.5));m.add(M)}let s=n.top,r=s.key+(n.mode||"");if(Ht.key!==r){Ht.t&&(Ht.sc.remove(Ht.t.root,Ht.t.trail),Ht.t.f.dispose(),Ht.t.trail.geometry.dispose());let m=Ht.t=$o(s,Ht.sc);Ht.key=r,m.pool.visible=m.blur.visible=m.trail.visible=m.shield.visible=!1,Kp(m,n.mode)}let a=Ht.t;if(a.img!==s.img&&s.img.complete&&(a.img=a.f.image=s.img,a.f.needsUpdate=!0),Ht.w!==t||Ht.h!==i||Ht.pr!==e||Ii!==-1){Ht.w=t,Ht.h=i,Ht.pr=e,Ii=-1,Xt.setPixelRatio(e),Xt.setSize(t,i,!1),Ht.comp&&(Ht.comp.renderTarget1.dispose(),Ht.comp.renderTarget2.dispose(),Ht.comp.passes.forEach(u=>u.dispose&&u.dispose())),Ht.comp=new pa(Xt,new xn(4,4,{type:Mn,samples:4})),Ht.comp.addPass(new ma(Ht.sc,Ht.cam));let m=new Fs(new be(t,i),.3,.35,1.05);Ht.comp.addPass(m),Ht.comp.addPass(df()),Ht.comp.setPixelRatio(e),Ht.comp.setSize(t,i),m.setSize(t*e/2,i*e/2),Ht.cam.aspect=t/i}a.root.rotation.y=-n.ang,a.root.position.y=n.mode==="w"?.1+.08*Math.sin(n.time*2):0;let o=Ws(n.tilt,.12,.985),l=12.8*Math.max(1,i/t>1.25?1.12:.8*i/t+.12)/n.zoom,c=l*(t<i?Math.max(1,i/t*.82):1),f=n.mode==="c"?1.5:.55;return Ht.cam.position.set(0,f+o*c,Math.sqrt(1-o*o)*c),Ht.cam.lookAt(0,f,0),Ht.cam.updateProjectionMatrix(),Ht.comp.render(.016),!0}function Kv(){let n=new Qe,e=4.5,t=3.1,i=(y,T,v)=>{let b=new On;return[[-y+v,-T],[y-v,-T],[y,-T+v],[y,T-v],[y-v,T],[-y+v,T],[-y,T-v],[-y,-T+v]].forEach(([E,d],S)=>b[S?"lineTo":"moveTo"](E,d)),b.closePath(),b},s=(y,T,v,b,E,d)=>new Wn(i(y/2-d,T/2-d,v),{depth:b-2*d,bevelEnabled:!0,bevelSize:d,bevelThickness:d,bevelSegments:1}).rotateX(-Math.PI/2).translate(0,E+d,0),r=(y,T,v,b,E,d)=>new Rn(y,T,v).translate(b,E,d),a=zn(8884902,{metalness:.35,roughness:.5}),o=zn(2304828,{metalness:.7,roughness:.4}),l=zn(9675965,{metalness:.75,roughness:.3}),c=Zn("hzC",()=>{let y=ts(64,64,T=>{T.fillStyle="#fcee0a",T.fillRect(0,0,64,64),T.fillStyle="#0b0b0f";for(let v=-1;v<3;v++)T.beginPath(),T.moveTo(v*32,64),T.lineTo(v*32+16,64),T.lineTo(v*32+80,0),T.lineTo(v*32+64,0),T.fill()});return y.wrapS=y.wrapT=Ui,_r(new ln({map:y,metalness:.2,roughness:.45,emissive:16777215,emissiveMap:y,emissiveIntensity:.12}))}),f=new yt({color:Ln}),m=1.95;hn(s(e,t,.42,m,0,.09),a,n),n.add(new je(s(e+.02,t+.02,.42,.13,m-.03,.02),f));for(let y of[-1,1])hn(r(.62,1.35,.1,y*1.62,.95,t/2),c,n),hn(r(.1,1.3,1.5,y*e/2,.95,0),o,n),hn(new Tn(.34,.07,8,16,Math.PI).rotateZ(Math.PI).rotateY(Math.PI/2).translate(y*(e/2+.1),1.15,0),l,n);hn(r(2.2,.5,.1,0,.42,t/2),o,n),hn(new Qt(.36,.36,.1,6).rotateX(Math.PI/2).translate(0,1.02,t/2+.03),l,n);let u=new je(new Zt(e-.5,t-.5).rotateX(-Math.PI/2).translate(0,m+.11,0),f);n.add(u);let p=new Qe;p.position.set(0,m+.1,-t/2+.1),n.add(p);let g=new Qe;g.position.z=t/2-.1,p.add(g),hn(s(e,t,.42,.86,0,.2),a,g),hn(r(e-.9,.1,t-1,0,.87,0),o,g);for(let y of[-1,1])hn(r(.5,.1,t-1.1,y*1.72,.94,0),c,g);g.add(new je(Lt([r(2.5,.05,.07,0,.94,.8),r(2.5,.05,.07,0,.94,-.8),r(.07,.05,1.6,-1.25,.94,0),r(.07,.05,1.6,1.25,.94,0)]),f));let M=[-.95,0,.95].map(y=>{hn(r(.4,.42,.2,y,m-.35,t/2+.05),l,n);let T=new Qe;T.position.set(y,m-.25,t/2+.2),hn(r(.32,.92,.14,0,.4,0),l,T),hn(new Qt(.11,.11,.46,10).rotateZ(Math.PI/2),o,T),hn(r(.44,.16,.22,0,.84,0),o,T),n.add(T);let v=new je(new Zt(1.7,1.7),ns(jo(),Ln,0));return v.position.set(y,m+.05,t/2+.36),n.add(v),{g:T,f:v,k:0}}),x=new je(new Qt(4.6,1.5,9,24,1,!0).translate(0,m+4.5,0),ns(Zn("beam",()=>ts(8,64,y=>{let T=y.createLinearGradient(0,64,0,0);T.addColorStop(0,"rgba(255,255,255,.9)"),T.addColorStop(1,"rgba(255,255,255,0)"),y.fillStyle=T,y.fillRect(0,0,8,64)})),Ln,0));n.add(x);let h=new ni(Ln,0,14);return h.position.set(0,m+1.2,.3),n.add(h),{C:n,lid:p,cl:M,seam:f,beam:x,lp:h,col:new ze(Ln),a:0}}var Pe=null;function Qv(n){if(Ma)return!1;let e=Math.round(n.w),t=Math.round(n.h),i=Math.min(n.dpr,[1,1.5,2][qs]);if(!Pe){let u=new Bi;u.environment=_n.environment,u.environmentIntensity=.6,Pe={sc:u,cam:new En(30,1,1,400),key:"",w:0,h:0},Pe.sky=new je(va.geometry,va.material),Pe.sky.renderOrder=-2,Pe.gr=new je(Jo.geometry,Jo.material),u.add(Pe.sky,Pe.gr);let p=new ds(16773856,2.2),g=new ni(Ln,45,22),M=new ni(Yn,45,22);p.position.set(-4,8,7),p.castShadow=!0,p.shadow.mapSize.set(1024,1024),Object.assign(p.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:22}),p.shadow.bias=-6e-4,p.shadow.normalBias=.02,g.position.set(-5,2.6,1),M.position.set(5,2.6,1),Pe.la=g,Pe.lb=M,u.add(p,g,M,new Ps(11122431,3810656,.8)),Pe.pod=new Qe,u.add(Pe.pod),Qp(Pe.pod),Pe.cr=Kv(),Pe.pod.add(Pe.cr.C),Pe.ring=new je(new Tn(1,.03,6,72).rotateX(Math.PI/2),ns(null,16777215,0)),Pe.ring.position.y=.06,u.add(Pe.ring);let x=new Zt(5.7,5.7,24,1),h=x.attributes.position;for(let v=0;v<h.count;v++)h.setZ(v,h.getX(v)**2*.075);Pe.hm=new tn({transparent:!0,depthWrite:!1,side:Vt,uniforms:{map:{value:null},t:An.t,red:{value:0}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform sampler2D map; uniform float t, red; varying vec2 u;
      void main(){ vec2 q = abs(u - .5); float cut = max(max(q.x, q.y) - .5, (q.x + q.y - .93) * .7071), e = -cut; if (e < 0.) discard; vec3 c = texture2D(map, clamp((u - .5) * .97 + .5, 0., 1.)).rgb; float lum = dot(c, vec3(.3,.6,.1)); vec3 n = mix(vec3(.16,.62,1.), vec3(1.,.27,.74), u.x); n = mix(n, vec3(1.,.05,.12), red); c = mix(c, vec3(lum * 1.1, lum * .28, lum * .34), red * .6);
        float sw = fract(u.y * .8 - t * .12), scan = .93 + .07 * sin(u.y * 620.); c = c * scan + n * (smoothstep(.97, 1., sw) * .35 + smoothstep(.10, 0., e) * .22); float ln = smoothstep(.013, .007, e); c = mix(c, n * 2.2, ln); float a = mix(.95, 1., lum) * smoothstep(-.02, .20, u.y); gl_FragColor = vec4(c, max(a, ln * smoothstep(0., .1, u.y))); }`}),Pe.holo=new je(x,Pe.hm),Pe.holo.position.set(0,3.95,-1.9),u.add(Pe.holo);let y=Pe.gw=new je(new Zt(11,11),ns(jo(),8011007,.5));y.position.set(0,3.9,-2.6),y.renderOrder=-1,u.add(y);let T=new Ft;T.setAttribute("position",new lt([-.9,0,-1.3,.9,0,-1.3,-2.8,2.4,-1.75,2.8,2.4,-1.75],3)),T.setAttribute("color",new lt([.25,.55,1,1,.35,.8,0,0,0,0,0,0],3)),T.setIndex([0,1,2,1,3,2]),Pe.beam=new je(T,new yt({vertexColors:!0,transparent:!0,opacity:.6,depthWrite:!1,side:Vt,blending:Cn})),u.add(Pe.beam)}{let u=n.duel,p=u?u.a.key+"|"+u.b.key:"";if(Pe.pod.scale.set(u?1.62:1,1,u?1.25:1),u&&Pe.dk!==p){for(let g of Pe.d||[])Pe.sc.remove(g.root,g.trail),g.f.dispose(),g.trail.geometry.dispose();Pe.d=[u.a,u.b].map(g=>{let M=$o(g,Pe.sc);return M.trail.visible=M.shield.visible=!1,M}),Pe.dk=p}Pe.d&&Pe.d.forEach((g,M)=>{if(g.root.visible=!!u,!u)return;let x=M?u.b:u.a;g.img!==x.img&&x.img.complete&&(g.img=g.f.image=x.img,g.f.needsUpdate=!0);let h=u.t%1.6/1.6,y=E=>1-(1-E)**3,T=h<.55?(1-y(h/.55))*3.1:h<.7?0:y((h-.7)/.3)*1.5,v=M?1:-1,b=h>.53&&h<.8?1-(h-.53)/.27:0;g.root.position.set(v*(2.05+T),.12+(b?Math.sin((1-b)*Math.PI)*.35:0),M?-.25:.25),g.root.rotation.y=-v*u.t*14,g.tilt.rotation.z=-v*.1-v*b*.28,g.pool.position.y=.02-g.root.position.y,g.blur.material.opacity=.2,M&&(Pe.hitK=b)})}let s=n.top,r=n.crate,a=n.fit||{w:6.9,h:8.3,ty:2.85};if(Pe.cr.C.visible=!!r,s&&Pe.key!==s.key){Pe.t&&(Pe.sc.remove(Pe.t.root,Pe.t.trail),Pe.t.f.dispose(),Pe.t.trail.geometry.dispose());let u=Pe.t=$o(s,Pe.sc);Pe.key=s.key,u.trail.visible=u.shield.visible=!1,u.root.scale.setScalar(.86),u.root.position.z=.75}let o=Pe.t;if(o&&(o.root.visible=!!s),s&&o.img!==s.img&&s.img.complete&&(o.img=o.f.image=s.img,o.f.needsUpdate=!0),n.face&&Pe.src!==n.face&&n.face.complete&&n.face.naturalWidth){Pe.src=n.face,Pe.hm.uniforms.map.value&&Pe.hm.uniforms.map.value.dispose();let u=new vn(n.face);u.colorSpace=fn,u.anisotropy=4,u.needsUpdate=!0,Pe.hm.uniforms.map.value=u}Pe.holo.visible=Pe.gw.visible=Pe.beam.visible=!!n.face&&!!Pe.src;{let u=n.red?1:0;Pe.hm.uniforms.red.value=u,Pe.la.color.set(u?16722517:Ln),Pe.lb.color.set(u?16722517:Yn),Pe.la.intensity=Pe.lb.intensity=r?16:45}if(Pe.w!==e||Pe.h!==t||Pe.pr!==i||Ii!==-2){Pe.w=e,Pe.h=t,Pe.pr=i,Ii=-2,Xt.setPixelRatio(i),Xt.setSize(e,t,!1),Pe.comp&&(Pe.comp.renderTarget1.dispose(),Pe.comp.renderTarget2.dispose(),Pe.comp.passes.forEach(p=>p.dispose&&p.dispose())),Pe.comp=new pa(Xt,new xn(4,4,{type:Mn,samples:[0,2,4][qs]})),Pe.comp.addPass(new ma(Pe.sc,Pe.cam));let u=new Fs(new be(e,t),.3,.35,1.05);Pe.comp.addPass(u),Pe.comp.addPass(df()),Pe.comp.setPixelRatio(i),Pe.comp.setSize(e,t),u.setSize(e*i/2,t*i/2),Pe.cam.aspect=e/t}let l=17,c=a.ty,f=Math.min(n.box.w/a.w,n.box.h/a.h)*(.82+.18*n.in),m=Pe.cam;m.position.set(n.px*2.6,c+l*.22+n.py*1.4,l*.975),m.lookAt(0,c,0),m.fov=2*Math.atan(t/2/(f*l))*180/Math.PI,m.updateProjectionMatrix();{let u=m.projectionMatrix.elements;u[8]=-(n.box.x+n.box.w*(a.cx||.5)-e/2)/(e/2),u[9]=(n.box.y+n.box.h/2-t/2)/(t/2),m.projectionMatrixInverse.copy(m.projectionMatrix).invert()}if(Pe.sky.position.copy(m.position),Pe.gr.position.set(0,0,0),An.c.value.set(0,0),An.t.value=n.time%1e3,An.k.value=1+.8*(1-n.in),An.tint.value.set(n.red?16722517:Yn),An.hz.value=-Math.sin(Math.atan2(m.position.y-Sh,72+l)),Pe.pod.position.y=0,Pe.ring.material.opacity=0,Pe.ring.position.y=.06,n.duel&&Pe.hitK>0&&(Pe.ring.position.y=1.2,Pe.ring.scale.setScalar(.4+(1-Pe.hitK)*6),Pe.ring.material.color.set(16774048),Pe.ring.material.opacity=Pe.hitK,An.k.value+=Pe.hitK*.9),s){let u=n.fall?1:0,p=n.drop==null?1:Ws(n.drop/.42,0,1),g=(1-p*p)*9,M=n.drop==null?1:Ws((n.drop-.42)/.7,0,1);o.root.rotation.y=u?.5:-n.ang,o.tilt.rotation.z=u*.95,o.root.position.set(u*-.3,u?.9+g:.12+.09*Math.sin(n.time*1.8)+g,.75-.75*(n.face?0:1)),o.pool.position.y=.02-o.root.position.y,o.pool.visible=!u,o.blur.visible=!u,o.blur.material.opacity=.12,M>0&&M<1&&(Pe.ring.scale.setScalar(1.5+M*5),Pe.ring.material.color.set(n.red?16722517:16761072),Pe.ring.material.opacity=(1-M)*.9)}if(r){let u=Pe.cr,p=1-Math.exp(-14*n.dt),g=vr("rgb("+r.glow+")");u.col.lerp(g,1-Math.exp(-9*n.dt)),u.a+=(r.lid-u.a)*(r.lid<u.a?1:1-Math.exp(-11*n.dt)),u.lid.rotation.x=-u.a*1.95-(r.rattle?Math.random()*.06*r.rattle:0),u.cl.forEach((x,h)=>{let y=h<r.open?1:0;x.k=y?x.k+(y-x.k)*p:0,x.g.rotation.x=x.k*2.3,x.f.material.color.copy(u.col),x.f.material.opacity=x.k*(.65+.2*Math.sin(n.time*9+h))*(1-u.a)});let M=.5+.16*Math.sin(n.time*3)+r.open*.5+u.a*1.6;u.seam.color.copy(u.col).multiplyScalar(1+M),u.beam.material.color.copy(u.col),u.beam.material.opacity=Math.min(1,u.a*1.2)*.85,u.beam.visible=u.a>.02,u.lp.color.copy(u.col),u.lp.intensity=u.a*260+r.open*3,u.C.position.set(r.shake*(Math.random()-.5)*.5,r.y+(r.y>.01?0:.04+.04*Math.sin(n.time*2)),r.shake*(Math.random()-.5)*.3),u.C.rotation.set(r.shake*(Math.random()-.5)*.08,-.52+.1*Math.sin(n.time*.7)+r.y*.12,r.shake*(Math.random()-.5)*.08),Pe.pod.position.y=-r.sink,Pe.pod.visible=r.sink<13,An.tint.value.copy(u.col),An.k.value=1+u.a*.7+r.open*.08}else Pe.pod.visible=!0;return Pe.holo.position.y=3.95+.06*Math.sin(n.time*1.1+1),Pe.beam.material.opacity=.5+.1*Math.sin(n.time*7),Pe.comp.render(.016),!0}window.SPIN3D={init(n,e){try{Xv(n)}catch(t){return console.warn("3D off:",t.message),Ma=!0,!1}return n.addEventListener("webglcontextlost",t=>{t.preventDefault(),Ma=!0,e()}),!0},arena(n){ji=n.CX,es=n.CY,Vv(n)},view:$v,stage:Qv,minis:Jv,track(n){xr.set(n)},frame:Zv,quality(n){n!==qs&&(qs=n,Ii=0)},warm(n){for(let e of n)Yo("ring",e.w),Yo("crown",e.c)},part:Yo,dbg:()=>({trk:xr,THREE:{Scene:Bi,PerspectiveCamera:En,DirectionalLight:ds},scene:_n,cam:Bn,renderer:Xt,tops:Ji,bowl:Qi,U:jt})};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
