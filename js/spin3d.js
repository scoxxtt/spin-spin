(()=>{var Of=0,Hh=1,Bf=2;var Hs=1,zf=2,Fr=3,xs=0,Tn=1,$t=2,ji=0,Or=1,wn=2,kh=3,Gh=4,Hf=5;var ks=100,kf=101,Gf=102,Vf=103,Wf=104,Xf=200,qf=201,Yf=202,Zf=203,Vh=204,Wh=205,Jf=206,$f=207,Kf=208,Qf=209,jf=210,ed=211,td=212,nd=213,id=214,gl=0,xl=1,_l=2,xr=3,vl=4,yl=5,Ml=6,Sl=7,Xh=0,sd=1,rd=2,Ri=0,Za=1,Ja=2,$a=3,Ka=4,Qa=5,ja=6,Gs=7;var qh=300,es=301,_s=302,eo=303,to=304,qi=1e3,Mi=1001,bl=1002,dn=1003,Kl=1004;var Yh=1005;var On=1006,ad=1007;var Vs=1008;var Gn=1009,Zh=1010,Jh=1011,Br=1012,Ql=1013,gi=1014,zn=1015,Mn=1016,jl=1017,ec=1018,Ws=1020,$h=35902,Kh=35899,Qh=1021,jh=1022,xi=1023,bi=1026,Ci=1027,tc=1028,nc=1029,vs=1030,ic=1031;var sc=1033,no=33776,io=33777,so=33778,ro=33779,rc=35840,ac=35841,oc=35842,lc=35843,cc=36196,hc=37492,uc=37496,fc=37488,dc=37489,ao=37490,pc=37491,mc=37808,gc=37809,xc=37810,_c=37811,vc=37812,yc=37813,Mc=37814,Sc=37815,bc=37816,Ec=37817,Tc=37818,wc=37819,Ac=37820,Rc=37821,Cc=36492,Ic=36494,Pc=36495,Lc=36283,Dc=36284,oo=36285,Nc=36286;var ma=2300,El=2301,pl=2302,Rh=2303,Ch=2400,Ih=2401,Ph=2402;var od=3200;var Uc=0,ld=1,ts="",un="srgb",ga="srgb-linear",xa="linear",Zt="srgb";var ml=7680;var cd=519,hd=512,ud=513,fd=514,eu=515,dd=516,pd=517,tu=518,nu=519,iu=35044;var su="300 es",ii=2e3,_r=2001;function Tp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var wp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wp.Float16Array=Float16Array);function Ap(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function _a(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function md(){let n=_a("canvas");return n.style.display="block",n}var qu={},vr=null;function va(...n){let e="THREE."+n.shift();vr?vr("log",e,...n):console.log(e,...n)}function gd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ft(...n){n=gd(n);let e="THREE."+n.shift();if(vr)vr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function pt(...n){n=gd(n);let e="THREE."+n.shift();if(vr)vr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Si(...n){let e=n.join(" ");e in qu||(qu[e]=!0,ft(...n))}function xd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var _d={[gl]:gl,[_l]:Ml,[vl]:vl,[xr]:yl,[xl]:xl,[Ml]:_l,[Sl]:Sl,[yl]:xr},Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yu=1234567,ua=Math.PI/180,yr=180/Math.PI;function ns(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]).toLowerCase()}function Pt(n,e,t){return Math.max(e,Math.min(t,n))}function ru(n,e){return(n%e+e)%e}function Rp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Cp(n,e,t){return n!==e?(t-n)/(e-n):0}function fa(n,e,t){return(1-t)*n+t*e}function Ip(n,e,t,i){return fa(n,e,1-Math.exp(-t*i))}function Pp(n,e=1){return e-Math.abs(ru(n,e*2)-e)}function Lp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Dp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Np(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Up(n,e){return n+Math.random()*(e-n)}function Fp(n){return n*(.5-Math.random())}function Op(n){n!==void 0&&(Yu=n);let e=Yu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bp(n){return n*ua}function zp(n){return n*yr}function Hp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function kp(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function lo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Gp(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),m=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*p,o*h,o*c);break;default:ft("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function au(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function ou(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Oc={DEG2RAD:ua,RAD2DEG:yr,generateUUID:ns,clamp:Pt,euclideanModulo:ru,mapLinear:Rp,inverseLerp:Cp,lerp:fa,damp:Ip,pingpong:Pp,smoothstep:Lp,smootherstep:Dp,randInt:Np,randFloat:Up,randFloatSpread:Fp,seededRandom:Op,degToRad:Bp,radToDeg:zp,isPowerOfTwo:Hp,ceilPowerOfTwo:kp,floorPowerOfTwo:lo,setQuaternionFromProperEuler:Gp,normalize:ou,denormalize:au},me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],p=r[a+1],m=r[a+2],f=r[a+3];if(u!==f||l!==d||c!==p||h!==m){let x=l*d+c*p+h*m+u*f;x<0&&(d=-d,p=-p,m=-m,f=-f,x=-x);let _=1-o;if(x<.9995){let v=Math.acos(x),y=Math.sin(v);_=Math.sin(_*v)/y,o=Math.sin(o*v)/y,l=l*_+d*o,c=c*_+p*o,h=h*_+m*o,u=u*_+f*o}else{l=l*_+d*o,c=c*_+p*o,h=h*_+m*o,u=u*_+f*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*p-c*d,e[t+1]=l*m+h*d+c*u-o*p,e[t+2]=c*m+h*p+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return th.copy(this).projectOnVector(e),this.sub(th)}reflect(e){return this.sub(th.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},th=new N,Zu=new kn,St=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],f=s[0],x=s[3],_=s[6],v=s[1],y=s[4],S=s[7],A=s[2],b=s[5],g=s[8];return r[0]=a*f+o*v+l*A,r[3]=a*x+o*y+l*b,r[6]=a*_+o*S+l*g,r[1]=c*f+h*v+u*A,r[4]=c*x+h*y+u*b,r[7]=c*_+h*S+u*g,r[2]=d*f+p*v+m*A,r[5]=d*x+p*y+m*b,r[8]=d*_+p*S+m*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,m=t*u+i*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let f=1/m;return e[0]=u*f,e[1]=(s*c-h*i)*f,e[2]=(o*i-s*a)*f,e[3]=d*f,e[4]=(h*t-s*l)*f,e[5]=(s*r-o*t)*f,e[6]=p*f,e[7]=(i*l-c*t)*f,e[8]=(a*t-i*r)*f,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nh.makeScale(e,t)),this}rotate(e){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nh.makeRotation(-e)),this}translate(e,t){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nh=new St,Ju=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$u=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vp(){let n={enabled:!0,workingColorSpace:ga,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Zt&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Zt&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ga]:{primaries:e,whitePoint:i,transfer:xa,toXYZ:Ju,fromXYZ:$u,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:i,transfer:Zt,toXYZ:Ju,fromXYZ:$u,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),n}var Ft=Vp();function Xi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function gr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Qs,Tl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Qs===void 0&&(Qs=_a("canvas")),Qs.width=e.width,Qs.height=e.height;let s=Qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Qs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_a("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Xi(t[i]/255)*255):t[i]=Xi(t[i]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wp=0,Mr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ih(s[a].image)):r.push(ih(s[a]))}else r=ih(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ih(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Tl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}var Xp=0,sh=new N,_n=class n extends Ei{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Mi,s=Mi,r=On,a=Vs,o=xi,l=Gn,c=n.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=ns(),this.name="",this.source=new Mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sh).x}get height(){return this.source.getSize(sh).y}get depth(){return this.source.getSize(sh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ft(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qi:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case bl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qi:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case bl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=qh;_n.DEFAULT_ANISOTROPY=1;var en=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Pt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],f=l[2],x=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-f)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+f)<.1&&Math.abs(m+x)<.1&&Math.abs(c+p+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,S=(p+1)/2,A=(_+1)/2,b=(h+d)/4,g=(u+f)/4,E=(m+x)/4;return y>S&&y>A?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=b/i,r=g/i):S>A?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=b/s,r=E/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=g/r,s=E/r),this.set(i,s,r,t),this}let v=Math.sqrt((x-m)*(x-m)+(u-f)*(u-f)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(x-m)/v,this.y=(u-f)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wl=class extends Ei{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Mr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends wl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ya=class extends _n{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Al=class extends _n{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,h,u,d,p,m,f,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,p,m,f,x)}set(e,t,i,s,r,a,o,l,c,h,u,d,p,m,f,x){let _=this.elements;return _[0]=e,_[4]=t,_[8]=i,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=d,_[3]=p,_[7]=m,_[11]=f,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/js.setFromMatrixColumn(e,0).length(),r=1/js.setFromMatrixColumn(e,1).length(),a=1/js.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,m=o*h,f=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=d-f*c,t[9]=-o*l,t[2]=f-d*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,m=c*h,f=c*u;t[0]=d+f*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=f+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,m=c*h,f=c*u;t[0]=d-f*o,t[4]=-a*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=f-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,m=o*h,f=o*u;t[0]=l*h,t[4]=m*c-p,t[8]=d*c+f,t[1]=l*u,t[5]=f*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,m=o*l,f=o*c;t[0]=l*h,t[4]=f-d*u,t[8]=m*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+m,t[10]=d-f*u}else if(e.order==="XZY"){let d=a*l,p=a*c,m=o*l,f=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+f,t[5]=a*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=f*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qp,e,Yp)}lookAt(e,t,i){let s=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),os.crossVectors(i,Yn),os.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),os.crossVectors(i,Yn)),os.normalize(),Do.crossVectors(Yn,os),s[0]=os.x,s[4]=Do.x,s[8]=Yn.x,s[1]=os.y,s[5]=Do.y,s[9]=Yn.y,s[2]=os.z,s[6]=Do.z,s[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],f=i[6],x=i[10],_=i[14],v=i[3],y=i[7],S=i[11],A=i[15],b=s[0],g=s[4],E=s[8],D=s[12],C=s[1],B=s[5],V=s[9],H=s[13],X=s[2],J=s[6],se=s[10],K=s[14],de=s[3],ne=s[7],ue=s[11],Ne=s[15];return r[0]=a*b+o*C+l*X+c*de,r[4]=a*g+o*B+l*J+c*ne,r[8]=a*E+o*V+l*se+c*ue,r[12]=a*D+o*H+l*K+c*Ne,r[1]=h*b+u*C+d*X+p*de,r[5]=h*g+u*B+d*J+p*ne,r[9]=h*E+u*V+d*se+p*ue,r[13]=h*D+u*H+d*K+p*Ne,r[2]=m*b+f*C+x*X+_*de,r[6]=m*g+f*B+x*J+_*ne,r[10]=m*E+f*V+x*se+_*ue,r[14]=m*D+f*H+x*K+_*Ne,r[3]=v*b+y*C+S*X+A*de,r[7]=v*g+y*B+S*J+A*ne,r[11]=v*E+y*V+S*se+A*ue,r[15]=v*D+y*H+S*K+A*Ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],m=e[3],f=e[7],x=e[11],_=e[15],v=l*p-c*d,y=o*p-c*u,S=o*d-l*u,A=a*p-c*h,b=a*d-l*h,g=a*u-o*h;return t*(f*v-x*y+_*S)-i*(m*v-x*A+_*b)+s*(m*y-f*A+_*g)-r*(m*S-f*b+x*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],f=e[13],x=e[14],_=e[15],v=t*o-i*a,y=t*l-s*a,S=t*c-r*a,A=i*l-s*o,b=i*c-r*o,g=s*c-r*l,E=h*f-u*m,D=h*x-d*m,C=h*_-p*m,B=u*x-d*f,V=u*_-p*f,H=d*_-p*x,X=v*H-y*V+S*B+A*C-b*D+g*E;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/X;return e[0]=(o*H-l*V+c*B)*J,e[1]=(s*V-i*H-r*B)*J,e[2]=(f*g-x*b+_*A)*J,e[3]=(d*b-u*g-p*A)*J,e[4]=(l*C-a*H-c*D)*J,e[5]=(t*H-s*C+r*D)*J,e[6]=(x*S-m*g-_*y)*J,e[7]=(h*g-d*S+p*y)*J,e[8]=(a*V-o*C+c*E)*J,e[9]=(i*C-t*V-r*E)*J,e[10]=(m*b-f*S+_*v)*J,e[11]=(u*S-h*b-p*v)*J,e[12]=(o*D-a*B-l*E)*J,e[13]=(t*B-i*D+s*E)*J,e[14]=(f*y-m*A-x*v)*J,e[15]=(h*A-u*y+d*v)*J,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,m=r*u,f=a*h,x=a*u,_=o*u,v=l*c,y=l*h,S=l*u,A=i.x,b=i.y,g=i.z;return s[0]=(1-(f+_))*A,s[1]=(p+S)*A,s[2]=(m-y)*A,s[3]=0,s[4]=(p-S)*b,s[5]=(1-(d+_))*b,s[6]=(x+v)*b,s[7]=0,s[8]=(m+y)*g,s[9]=(x-v)*g,s[10]=(1-(d+f))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=js.set(s[0],s[1],s[2]).length(),o=js.set(s[4],s[5],s[6]).length(),l=js.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ci.copy(this);let c=1/a,h=1/o,u=1/l;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=u,ci.elements[9]*=u,ci.elements[10]*=u,t.setFromRotationMatrix(ci),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=ii,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),m,f;if(l)m=r/(a-r),f=a*r/(a-r);else if(o===ii)m=-(a+r)/(a-r),f=-2*a*r/(a-r);else if(o===_r)m=-a/(a-r),f=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ii,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s),m,f;if(l)m=1/(a-r),f=a/(a-r);else if(o===ii)m=-2/(a-r),f=-(a+r)/(a-r);else if(o===_r)m=-1/(a-r),f=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},js=new N,ci=new qt,qp=new N(0,0,0),Yp=new N(1,1,1),os=new N,Do=new N,Yn=new N,Ku=new qt,Qu=new kn,Yi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ku.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ku,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qu.setFromEuler(this),this.setFromQuaternion(Qu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yi.DEFAULT_ORDER="XYZ";var Ma=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zp=0,ju=new N,er=new kn,Hi=new qt,No=new N,ea=new N,Jp=new N,$p=new kn,ef=new N(1,0,0),tf=new N(0,1,0),nf=new N(0,0,1),sf={type:"added"},Kp={type:"removed"},tr={type:"childadded",child:null},rh={type:"childremoved",child:null},ah=!0,oh=!0,Cn=class n extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new Yi,i=new kn,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new St}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=ah,this.matrixWorldAutoUpdate=oh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.multiply(er),this}rotateOnWorldAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.premultiply(er),this}rotateX(e){return this.rotateOnAxis(ef,e)}rotateY(e){return this.rotateOnAxis(tf,e)}rotateZ(e){return this.rotateOnAxis(nf,e)}translateOnAxis(e,t){return ju.copy(e).applyQuaternion(this.quaternion),this.position.add(ju.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ef,e)}translateY(e){return this.translateOnAxis(tf,e)}translateZ(e){return this.translateOnAxis(nf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?No.copy(e):No.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(ea,No,this.up):Hi.lookAt(No,ea,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),er.setFromRotationMatrix(Hi),this.quaternion.premultiply(er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sf),tr.child=e,this.dispatchEvent(tr),tr.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kp),rh.child=e,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sf),tr.child=e,this.dispatchEvent(tr),tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,e,Jp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,$p,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ah}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ah=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oh=e}};Cn.DEFAULT_UP=new N(0,1,0);var Et=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qp={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let f of e.hand.values()){let x=t.getJointPose(f,i),_=this._getHandJoint(c,f);x!==null&&(_.matrix.fromArray(x.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=x.radius),_.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Et;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},As={h:0,s:0,l:0};function lh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ft.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ft.workingColorSpace){if(e=ru(e,1),t=Pt(t,0,1),i=Pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=lh(a,r,e+1/3),this.g=lh(a,r,e),this.b=lh(a,r,e-1/3)}return Ft.colorSpaceToWorking(this,s),this}setStyle(e,t=un){function i(r){r!==void 0&&parseFloat(r)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let i=vd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return Ft.workingToColorSpace(Nn.copy(this),e),Math.round(Pt(Nn.r*255,0,255))*65536+Math.round(Pt(Nn.g*255,0,255))*256+Math.round(Pt(Nn.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.workingToColorSpace(Nn.copy(this),t);let i=Nn.r,s=Nn.g,r=Nn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ft.workingColorSpace){return Ft.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=un){Ft.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,i=Nn.g,s=Nn.b;return e!==un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(As),hi.s===0&&(hi.h=As.h),As.s===0&&(As.h=hi.h);let i=fa(hi.h,As.h,t),s=fa(hi.s,As.s,t),r=fa(hi.l,As.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new qe;qe.NAMES=vd;var Sa=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ds=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ui=new N,ki=new N,ch=new N,Gi=new N,nr=new N,ir=new N,rf=new N,hh=new N,uh=new N,fh=new N,dh=new en,ph=new en,mh=new en,br=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ui.subVectors(e,t),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ui.subVectors(s,t),ki.subVectors(i,t),ch.subVectors(e,t);let a=ui.dot(ui),o=ui.dot(ki),l=ui.dot(ch),c=ki.dot(ki),h=ki.dot(ch),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gi.x),l.addScaledVector(a,Gi.y),l.addScaledVector(o,Gi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return dh.setScalar(0),ph.setScalar(0),mh.setScalar(0),dh.fromBufferAttribute(e,t),ph.fromBufferAttribute(e,i),mh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(dh,r.x),a.addScaledVector(ph,r.y),a.addScaledVector(mh,r.z),a}static isFrontFacing(e,t,i,s){return ui.subVectors(i,t),ki.subVectors(e,t),ui.cross(ki).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ui.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;nr.subVectors(s,i),ir.subVectors(r,i),hh.subVectors(e,i);let l=nr.dot(hh),c=ir.dot(hh);if(l<=0&&c<=0)return t.copy(i);uh.subVectors(e,s);let h=nr.dot(uh),u=ir.dot(uh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(nr,a);fh.subVectors(e,r);let p=nr.dot(fh),m=ir.dot(fh);if(m>=0&&p<=m)return t.copy(r);let f=p*c-l*m;if(f<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(ir,o);let x=h*m-p*u;if(x<=0&&u-h>=0&&p-m>=0)return rf.subVectors(r,s),o=(u-h)/(u-h+(p-m)),t.copy(s).addScaledVector(rf,o);let _=1/(x+f+d);return a=f*_,o=d*_,t.copy(i).addScaledVector(nr,a).addScaledVector(ir,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ti=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Uo.copy(i.boundingBox)),Uo.applyMatrix4(e.matrixWorld),this.union(Uo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ta),Fo.subVectors(this.max,ta),sr.subVectors(e.a,ta),rr.subVectors(e.b,ta),ar.subVectors(e.c,ta),!gh(jp,sr,rr,ar,Fo)))return!1;ls.subVectors(rr,sr),cs.subVectors(ar,rr),Rs.subVectors(sr,ar);let t=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Rs.z,Rs.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Rs.z,0,-Rs.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Rs.y,Rs.x,0];return gh(t,sr,rr,ar,Fo)?(Oo.crossVectors(ls,cs),t=[Oo.x,Oo.y,Oo.z],gh(t,sr,rr,ar,Fo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vi=[new N,new N,new N,new N,new N,new N,new N,new N],fi=new N,Uo=new Ti,sr=new N,rr=new N,ar=new N,ls=new N,cs=new N,Rs=new N,ta=new N,Fo=new N,Oo=new N,Cs=new N,jp=[1,0,0,0,1,0,0,0,1];function gh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Cs.fromArray(n,r);let o=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),l=e.dot(Cs),c=t.dot(Cs),h=i.dot(Cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var xn=new N,Bo=new me,em=0,rn=class extends Ei{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:em++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=iu,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=e!==void 0?Fc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Bo.fromBufferAttribute(this,t),Bo.applyMatrix3(e),this.setXY(t,Bo.x,Bo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix3(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):au(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ou(e,this.array)}};var Ns=class extends rn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Us=class extends rn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var _t=class extends rn{constructor(e,t,i){super(new Float32Array(e),t,i)}},tm=new Ti,na=new N,xh=new N,wi=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):tm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;na.subVectors(e,this.center);let t=na.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(na,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(na.copy(e.center).add(xh)),this.expandByPoint(na.copy(e.center).sub(xh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},nm=0,ni=new qt,_h=new Cn,or=new N,Zn=new Ti,ia=new Ti,vi=new N,zo=new N,Ho=new N,Wt=class n extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tp(e)?Us:Ns)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new St().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,i){return ni.makeTranslation(e,t,i),this.applyMatrix4(ni),this}scale(e,t,i){return ni.makeScale(e,t,i),this.applyMatrix4(ni),this}lookAt(e){return _h.lookAt(e),_h.updateMatrix(),this.applyMatrix4(_h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(zo.addVectors(this.boundingBox.min,Zn.min),Ho.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(zo),this.boundingBox.expandByPoint(Ho)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ia.setFromBufferAttribute(o),this.morphTargetsRelative?(zo.addVectors(Zn.min,ia.min),Ho.addVectors(Zn.max,ia.max),Zn.expandByPoint(zo),Zn.expandByPoint(Ho)):(Zn.expandByPoint(ia.min),Zn.expandByPoint(ia.max))}Zn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)vi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(vi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)vi.fromBufferAttribute(o,c),l&&(or.fromBufferAttribute(e,c),vi.add(or)),s=Math.max(s,i.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new rn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new N,l[D]=new N;let h=new N,u=new N,d=new N,p=new me,m=new me,f=new me,x=new N,_=new N;function v(D,C,B){c[D]=c[C]=c[B]=1,h.fromBufferAttribute(i,D),u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,B),p.fromBufferAttribute(r,D),m.fromBufferAttribute(r,C),f.fromBufferAttribute(r,B),u.sub(h),d.sub(h),m.sub(p),f.sub(p);let V=1/(m.x*f.y-f.x*m.y);isFinite(V)&&(x.copy(u).multiplyScalar(f.y).addScaledVector(d,-m.y).multiplyScalar(V),_.copy(d).multiplyScalar(m.x).addScaledVector(u,-f.x).multiplyScalar(V),o[D].add(x),o[C].add(x),o[B].add(x),l[D].add(_),l[C].add(_),l[B].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let D=0,C=y.length;D<C;++D){let B=y[D],V=B.start,H=B.count;for(let X=V,J=Math.min(e.count,V+H);X<J;X+=3)v(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let S=new N,A=new N,b=new N,g=new N;function E(D){b.fromBufferAttribute(s,D),g.copy(b);let C=o[D];S.copy(C),S.sub(b.multiplyScalar(b.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),A.crossVectors(g,C);let V=A.dot(l[D])<0?-1:1;a.setXYZW(D,S.x,S.y,S.z,V)}for(let D=0,C=i.count;D<C;++D)c[D]&&E(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),f=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,f),a.fromBufferAttribute(t,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,f),c.fromBufferAttribute(i,x),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(f,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vi.fromBufferAttribute(e,t),vi.normalize(),e.setXYZ(t,vi.x,vi.y,vi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let f=0,x=l.length;f<x;f++){o.isInterleavedBufferAttribute?p=l[f]*o.data.stride+o.offset:p=l[f]*h;for(let _=0;_<h;_++)d[m++]=c[p++]}return new rn(d,h,u)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ba=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=iu,this.updateRanges=[],this.version=0,this.uuid=ns()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=af(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=af(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function af(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ns()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Fn=new N,Er=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Fc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){va("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new rn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){va("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):au(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ou(e,this.data.array)}},vh=new N,im=new N,sm=new St,di=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=vh.subVectors(i,t).cross(im.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(vh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||sm.getNormalMatrix(e),s=this.coplanarPoint(vh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},rm=0,pi=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=Or,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vh,this.blendDst=Wh,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ml,this.stencilZFail=ml,this.stencilZPass=ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ft(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new di().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Tr=class extends pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lr,sa=new N,cr=new N,hr=new N,ur=new me,ra=new me,yd=new qt,ko=new N,aa=new N,Go=new N,of=new me,yh=new me,lf=new me,Ea=class extends Cn{constructor(e=new Tr){if(super(),this.isSprite=!0,this.type="Sprite",lr===void 0){lr=new Wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ba(t,5);lr.setIndex([0,1,2,0,2,3]),lr.setAttribute("position",new Er(i,3,0,!1)),lr.setAttribute("uv",new Er(i,2,3,!1))}this.geometry=lr,this.material=e,this.center=new me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&pt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cr.setFromMatrixScale(this.matrixWorld),yd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),hr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cr.multiplyScalar(-hr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Vo(ko.set(-.5,-.5,0),hr,a,cr,s,r),Vo(aa.set(.5,-.5,0),hr,a,cr,s,r),Vo(Go.set(.5,.5,0),hr,a,cr,s,r),of.set(0,0),yh.set(1,0),lf.set(1,1);let o=e.ray.intersectTriangle(ko,aa,Go,!1,sa);if(o===null&&(Vo(aa.set(-.5,.5,0),hr,a,cr,s,r),yh.set(0,1),o=e.ray.intersectTriangle(ko,Go,aa,!1,sa),o===null))return;let l=e.ray.origin.distanceTo(sa);l<e.near||l>e.far||t.push({distance:l,point:sa.clone(),uv:br.getInterpolation(sa,ko,aa,Go,of,yh,lf,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Vo(n,e,t,i,s,r){ur.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(ra.x=r*ur.x-s*ur.y,ra.y=s*ur.x+r*ur.y):ra.copy(ur),n.copy(e),n.x+=ra.x,n.y+=ra.y,n.applyMatrix4(yd)}var Wi=new N,Mh=new N,Wo=new N,Xo=new N,wr=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Mh.copy(e).add(t).multiplyScalar(.5),Wo.copy(t).sub(e).normalize(),Xo.copy(this.origin).sub(Mh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Wo),o=Xo.dot(this.direction),l=-Xo.dot(Wo),c=Xo.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let f=1/h;u*=f,d*=f,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Mh).addScaledVector(Wo,d),p}intersectSphere(e,t){if(e.radius<0)return null;Wi.subVectors(e.center,this.origin);let i=Wi.dot(this.direction),s=Wi.dot(Wi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,p=e.z-a.z,m=t.x-a.x,f=t.y-a.y,x=t.z-a.z,_=i.x-a.x,v=i.y-a.y,y=i.z-a.z,S=Math.abs(l),A=Math.abs(c),b=Math.abs(h),g,E,D,C,B,V,H,X,J,se,K,de;if(S>=A&&S>=b?(D=l,V=u,J=m,de=_,l>=0?(g=c,E=h,C=d,B=p,H=f,X=x,se=v,K=y):(g=h,E=c,C=p,B=d,H=x,X=f,se=y,K=v)):A>=b?(D=c,V=d,J=f,de=v,c>=0?(g=h,E=l,C=p,B=u,H=x,X=m,se=y,K=_):(g=l,E=h,C=u,B=p,H=m,X=x,se=_,K=y)):(D=h,V=p,J=x,de=y,h>=0?(g=l,E=c,C=u,B=d,H=m,X=f,se=_,K=v):(g=c,E=l,C=d,B=u,H=f,X=m,se=v,K=_)),D===0)return null;let ne=g/D,ue=E/D,Ne=1/D,Ve=C-ne*V,ut=B-ue*V,ie=H-ne*J,Ie=X-ue*J,Ge=se-ne*de,He=K-ue*de,oe=Ge*Ie-He*ie,it=Ve*He-ut*Ge,ht=ie*ut-Ie*Ve;if(s){if(oe<0||it<0||ht<0)return null}else if((oe<0||it<0||ht<0)&&(oe>0||it>0||ht>0))return null;let Se=oe+it+ht;if(Se===0)return null;let Qe=Ne*(oe*V+it*J+ht*de);return(Se>0?Qe<0:Qe>0)?null:this.at(Qe/Se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=Xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cf=new qt,Is=new wr,qo=new wi,hf=new N,Yo=new N,Zo=new N,Jo=new N,uf=new N,ff=new N,df=new N,$o=new me,Ko=new me,Qo=new me,Sh=new en,jo=new en,pf=new N,el=new N,mt=class extends Cn{constructor(e=new Wt,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){jo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Sh.fromBufferAttribute(a[c],t),o?jo.addScaledVector(Sh,u):jo.addScaledVector(Sh.sub(i),u))}i.add(jo)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qo.copy(i.boundingSphere),qo.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(qo.containsPoint(Is.origin)===!1&&(Is.intersectSphere(qo,hf)===null||Is.origin.distanceToSquared(hf)>(e.far-e.near)**2))&&(cf.copy(r).invert(),Is.copy(e.ray).applyMatrix4(cf),!(i.boundingBox!==null&&Is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,f=d.length;m<f;m++){let x=d[m],_=a[x.materialIndex],v=Math.max(x.start,p.start),y=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let S=v,A=y;S<A;S+=3){let b=o.getX(S),g=o.getX(S+1),E=o.getX(S+2);s=tl(this,_,e,i,c,h,u,b,g,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),f=Math.min(o.count,p.start+p.count);for(let x=m,_=f;x<_;x+=3){let v=o.getX(x),y=o.getX(x+1),S=o.getX(x+2);s=tl(this,a,e,i,c,h,u,v,y,S),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,f=d.length;m<f;m++){let x=d[m],_=a[x.materialIndex],v=Math.max(x.start,p.start),y=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let S=v,A=y;S<A;S+=3){let b=S,g=S+1,E=S+2;s=tl(this,_,e,i,c,h,u,b,g,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),f=Math.min(l.count,p.start+p.count);for(let x=m,_=f;x<_;x+=3){let v=x,y=x+1,S=x+2;s=tl(this,a,e,i,c,h,u,v,y,S),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function am(n,e,t,i,s,r,a,o){let l;if(e.side===Tn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===xs,o),l===null)return null;el.copy(o),el.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(el);return c<t.near||c>t.far?null:{distance:c,point:el.clone(),object:n}}function tl(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Yo),n.getVertexAttribute("position",l,Zo),n.getVertexAttribute("position",c,Jo);let h=am(n,e,t,i,Yo,Zo,Jo,pf);if(h){let u=new N;br.getBarycoord(pf,Yo,Zo,Jo,u),s&&(n.getVertexAttribute("uv",o,$o),n.getVertexAttribute("uv",l,Ko),n.getVertexAttribute("uv",c,Qo),h.uv=new me().addScaledVector($o,u.x).addScaledVector(Ko,u.y).addScaledVector(Qo,u.z)),r&&(n.getVertexAttribute("uv1",o,$o),n.getVertexAttribute("uv1",l,Ko),n.getVertexAttribute("uv1",c,Qo),h.uv1=new me().addScaledVector($o,u.x).addScaledVector(Ko,u.y).addScaledVector(Qo,u.z)),a&&(n.getVertexAttribute("normal",o,uf),n.getVertexAttribute("normal",l,ff),n.getVertexAttribute("normal",c,df),h.normal=new N().addScaledVector(uf,u.x).addScaledVector(ff,u.y).addScaledVector(df,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};br.getNormal(Yo,Zo,Jo,d.normal),h.face=d,h.barycoord=u}return h}var Ta=class extends _n{constructor(e=null,t=1,i=1,s,r,a,o,l,c=dn,h=dn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ar=class extends rn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fr=new qt,mf=new qt,nl=[],gf=new Ti,om=new qt,oa=new mt,la=new wi,wa=class extends mt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ar(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,om)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fr),gf.copy(e.boundingBox).applyMatrix4(fr),this.boundingBox.union(gf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fr),la.copy(e.boundingSphere).applyMatrix4(fr),this.boundingSphere.union(la)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(oa.geometry=this.geometry,oa.material=this.material,oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(i),e.ray.intersectsSphere(la)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fr),mf.multiplyMatrices(i,fr),oa.matrixWorld=mf,oa.raycast(e,nl);for(let a=0,o=nl.length;a<o;a++){let l=nl[a];l.instanceId=r,l.object=this,t.push(l)}nl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ta(new Float32Array(s*this.count),s,this.count,tc,zn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ps=new wi,lm=new me(.5,.5),il=new N,us=class{constructor(e=new di,t=new di,i=new di,s=new di,r=new di,a=new di){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ii,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],m=r[8],f=r[9],x=r[10],_=r[11],v=r[12],y=r[13],S=r[14],A=r[15];if(s[0].setComponents(c-a,p-h,_-m,A-v).normalize(),s[1].setComponents(c+a,p+h,_+m,A+v).normalize(),s[2].setComponents(c+o,p+u,_+f,A+y).normalize(),s[3].setComponents(c-o,p-u,_-f,A-y).normalize(),i)s[4].setComponents(l,d,x,S).normalize(),s[5].setComponents(c-l,p-d,_-x,A-S).normalize();else if(s[4].setComponents(c-l,p-d,_-x,A-S).normalize(),t===ii)s[5].setComponents(c+l,p+d,_+x,A+S).normalize();else if(t===_r)s[5].setComponents(l,d,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){Ps.center.set(0,0,0);let t=lm.distanceTo(e.center);return Ps.radius=.7071067811865476+t,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(il.x=s.normal.x>0?e.max.x:e.min.x,il.y=s.normal.y>0?e.max.y:e.min.y,il.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(il)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xf=new qt,Rl=class n{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];xf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new us),i[s].setFromProjectionMatrix(xf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new us),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Rr=class extends pi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Cl=new N,Il=new N,_f=new qt,ca=new wr,sl=new wi,bh=new N,vf=new N,Pl=class extends Cn{constructor(e=new Wt,t=new Rr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Cl.fromBufferAttribute(t,s-1),Il.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Cl.distanceTo(Il);e.setAttribute("lineDistance",new _t(i,1))}else ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sl.copy(i.boundingSphere),sl.applyMatrix4(s),sl.radius+=r,e.ray.intersectsSphere(sl)===!1)return;_f.copy(s).invert(),ca.copy(e.ray).applyMatrix4(_f);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let f=p,x=m-1;f<x;f+=c){let _=h.getX(f),v=h.getX(f+1),y=rl(this,e,ca,l,_,v,f);y&&t.push(y)}if(this.isLineLoop){let f=h.getX(m-1),x=h.getX(p),_=rl(this,e,ca,l,f,x,m-1);_&&t.push(_)}}else{let p=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let f=p,x=m-1;f<x;f+=c){let _=rl(this,e,ca,l,f,f+1,f);_&&t.push(_)}if(this.isLineLoop){let f=rl(this,e,ca,l,m-1,p,m-1);f&&t.push(f)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function rl(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Cl.fromBufferAttribute(o,s),Il.fromBufferAttribute(o,r),t.distanceSqToSegment(Cl,Il,bh,vf)>i)return;bh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(bh);if(!(c<e.near||c>e.far))return{distance:c,point:vf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var yf=new N,Mf=new N,Aa=class extends Pl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)yf.fromBufferAttribute(t,s),Mf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+yf.distanceTo(Mf);e.setAttribute("lineDistance",new _t(i,1))}else ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ll=class extends pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sf=new qt,Lh=new wr,al=new wi,ol=new N,Ra=class extends Cn{constructor(e=new Wt,t=new Ll){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),al.copy(i.boundingSphere),al.applyMatrix4(s),al.radius+=r,e.ray.intersectsSphere(al)===!1)return;Sf.copy(s).invert(),Lh.copy(e.ray).applyMatrix4(Sf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=d,f=p;m<f;m++){let x=c.getX(m);ol.fromBufferAttribute(u,x),bf(ol,x,l,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=d,f=p;m<f;m++)ol.fromBufferAttribute(u,m),bf(ol,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bf(n,e,t,i,s,r,a){let o=Lh.distanceSqToPoint(n);if(o<t){let l=new N;Lh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ca=class extends _n{constructor(e=[],t=es,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fs=class extends _n{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zi=class extends _n{constructor(e,t,i=gi,s,r,a,o=dn,l=dn,c,h=bi,u=1){if(h!==bi&&h!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ia=class extends Zi{constructor(e,t=gi,i=es,s,r,a=dn,o=dn,l,c=bi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Pa=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},In=class n extends Wt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(u,2));function m(f,x,_,v,y,S,A,b,g,E,D){let C=S/g,B=A/E,V=S/2,H=A/2,X=b/2,J=g+1,se=E+1,K=0,de=0,ne=new N;for(let ue=0;ue<se;ue++){let Ne=ue*B-H;for(let Ve=0;Ve<J;Ve++){let ut=Ve*C-V;ne[f]=ut*v,ne[x]=Ne*y,ne[_]=X,c.push(ne.x,ne.y,ne.z),ne[f]=0,ne[x]=0,ne[_]=b>0?1:-1,h.push(ne.x,ne.y,ne.z),u.push(Ve/g),u.push(1-ue/E),K+=1}}for(let ue=0;ue<E;ue++)for(let Ne=0;Ne<g;Ne++){let Ve=d+Ne+J*ue,ut=d+Ne+J*(ue+1),ie=d+(Ne+1)+J*(ue+1),Ie=d+(Ne+1)+J*ue;l.push(Ve,ut,Ie),l.push(ut,ie,Ie),de+=6}o.addGroup(p,de,D),p+=de,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ji=class n extends Wt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new N,h=new me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(o,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vn=class n extends Wt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],m=0,f=[],x=i/2,_=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(p,2));function v(){let S=new N,A=new N,b=0,g=(t-e)/i;for(let E=0;E<=r;E++){let D=[],C=E/r,B=C*(t-e)+e;for(let V=0;V<=s;V++){let H=V/s,X=H*l+o,J=Math.sin(X),se=Math.cos(X);A.x=B*J,A.y=-C*i+x,A.z=B*se,u.push(A.x,A.y,A.z),S.set(J,g,se).normalize(),d.push(S.x,S.y,S.z),p.push(H,1-C),D.push(m++)}f.push(D)}for(let E=0;E<s;E++)for(let D=0;D<r;D++){let C=f[D][E],B=f[D+1][E],V=f[D+1][E+1],H=f[D][E+1];(e>0||D!==0)&&(h.push(C,B,H),b+=3),(t>0||D!==r-1)&&(h.push(B,V,H),b+=3)}c.addGroup(_,b,0),_+=b}function y(S){let A=m,b=new me,g=new N,E=0,D=S===!0?e:t,C=S===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,x*C,0),d.push(0,C,0),p.push(.5,.5),m++;let B=m;for(let V=0;V<=s;V++){let X=V/s*l+o,J=Math.cos(X),se=Math.sin(X);g.x=D*se,g.y=x*C,g.z=D*J,u.push(g.x,g.y,g.z),d.push(0,C,0),b.x=J*.5+.5,b.y=se*.5*C+.5,p.push(b.x,b.y),m++}for(let V=0;V<s;V++){let H=A+V,X=B+V;S===!0?h.push(X,X+1,H):h.push(X+1,X,H),E+=3}c.addGroup(_,E,S===!0?1:2),_+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},La=class n extends vn{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Da=class n extends Wt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new N,S=new N,A=new N;for(let b=0;b<t.length;b+=3)p(t[b+0],y),p(t[b+1],S),p(t[b+2],A),l(y,S,A,v)}function l(v,y,S,A){let b=A+1,g=[];for(let E=0;E<=b;E++){g[E]=[];let D=v.clone().lerp(S,E/b),C=y.clone().lerp(S,E/b),B=b-E;for(let V=0;V<=B;V++)V===0&&E===b?g[E][V]=D:g[E][V]=D.clone().lerp(C,V/B)}for(let E=0;E<b;E++)for(let D=0;D<2*(b-E)-1;D++){let C=Math.floor(D/2);D%2===0?(d(g[E][C+1]),d(g[E+1][C]),d(g[E][C])):(d(g[E][C+1]),d(g[E+1][C+1]),d(g[E+1][C]))}}function c(v){let y=new N;for(let S=0;S<r.length;S+=3)y.x=r[S+0],y.y=r[S+1],y.z=r[S+2],y.normalize().multiplyScalar(v),r[S+0]=y.x,r[S+1]=y.y,r[S+2]=y.z}function h(){let v=new N;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let S=x(v)/2/Math.PI+.5,A=_(v)/Math.PI+.5;a.push(S,1-A)}m(),u()}function u(){for(let v=0;v<a.length;v+=6){let y=a[v+0],S=a[v+2],A=a[v+4],b=Math.max(y,S,A),g=Math.min(y,S,A);b>.9&&g<.1&&(y<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function p(v,y){let S=v*3;y.x=e[S+0],y.y=e[S+1],y.z=e[S+2]}function m(){let v=new N,y=new N,S=new N,A=new N,b=new me,g=new me,E=new me;for(let D=0,C=0;D<r.length;D+=9,C+=6){v.set(r[D+0],r[D+1],r[D+2]),y.set(r[D+3],r[D+4],r[D+5]),S.set(r[D+6],r[D+7],r[D+8]),b.set(a[C+0],a[C+1]),g.set(a[C+2],a[C+3]),E.set(a[C+4],a[C+5]),A.copy(v).add(y).add(S).divideScalar(3);let B=x(A);f(b,C+0,v,B),f(g,C+2,y,B),f(E,C+4,S,B)}}function f(v,y,S,A){A<0&&v.x===1&&(a[y]=v.x-1),S.x===0&&S.z===0&&(a[y]=A/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function _(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ft("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new me:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new N,s=[],r=[],a=[],o=new N,l=new qt;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Pt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Pt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Cr=class extends Jn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Dl=class extends Cr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lu(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Ef=new N,Tf=new N,Eh=new lu,Th=new lu,wh=new lu,$i=class extends Jn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new N){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Tf.subVectors(s[0],s[1]).add(s[0]),c=Tf);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ef.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ef),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(h),p);f<1e-4&&(f=1),m<1e-4&&(m=f),x<1e-4&&(x=f),Eh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,f,x),Th.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,f,x),wh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,f,x)}else this.curveType==="catmullrom"&&(Eh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Th.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),wh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Eh.calc(l),Th.calc(l),wh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function cm(n,e){let t=1-n;return t*t*e}function hm(n,e){return 2*(1-n)*n*e}function um(n,e){return n*n*e}function da(n,e,t,i){return cm(n,e)+hm(n,t)+um(n,i)}function fm(n,e){let t=1-n;return t*t*t*e}function dm(n,e){let t=1-n;return 3*t*t*n*e}function pm(n,e){return 3*(1-n)*n*n*e}function mm(n,e){return n*n*n*e}function pa(n,e,t,i,s){return fm(n,e)+dm(n,t)+pm(n,i)+mm(n,s)}var Na=class extends Jn{constructor(e=new me,t=new me,i=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new me){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(pa(e,s.x,r.x,a.x,o.x),pa(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nl=class extends Jn{constructor(e=new N,t=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(pa(e,s.x,r.x,a.x,o.x),pa(e,s.y,r.y,a.y,o.y),pa(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ua=class extends Jn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ul=class extends Jn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends Jn{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(da(e,s.x,r.x,a.x),da(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends Jn{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(da(e,s.x,r.x,a.x),da(e,s.y,r.y,a.y),da(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(wf(o,l.x,c.x,h.x,u.x),wf(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},Fl=Object.freeze({__proto__:null,ArcCurve:Dl,CatmullRomCurve3:$i,CubicBezierCurve:Na,CubicBezierCurve3:Nl,EllipseCurve:Cr,LineCurve:Ua,LineCurve3:Ul,QuadraticBezierCurve:Fa,QuadraticBezierCurve3:Oa,SplineCurve:Ba}),Ol=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Fl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fs=class extends Ol{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ua(this.currentPoint.clone(),new me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Fa(this.currentPoint.clone(),new me(e,t),new me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Na(this.currentPoint.clone(),new me(e,t),new me(i,s),new me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ba(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Cr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ai=class extends Fs{constructor(e){super(e),this.uuid=ns(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Fs().fromJSON(s))}return this}};function gm(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Md(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Mm(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,u=l;for(let d=t;d<s;d+=t){let p=n[d],m=n[d+1];p<o&&(o=p),m<l&&(l=m),p>h&&(h=p),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return za(r,a,t,o,l,c,0),a}function Md(n,e,t,i,s){let r;if(s===Lm(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Af(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Af(a/i|0,n[a],n[a+1],r);return r&&Ir(r,r.next)&&(ka(r),r=r.next),r}function Os(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ir(t,t.next)||fn(t.prev,t,t.next)===0)){if(ka(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function za(n,e,t,i,s,r,a){if(!n)return;!a&&r&&wm(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?_m(n,i,s,r):xm(n)){e.push(l.i,n.i,c.i),ka(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=vm(Os(n),e),za(n,e,t,i,s,r,2)):a===2&&ym(n,e,t,i,s,r):za(Os(n),e,t,i,s,r,1);break}}}function xm(n){let e=n.prev,t=n,i=n.next;if(fn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&ha(s,o,r,l,a,c,m.x,m.y)&&fn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function _m(n,e,t,i){let s=n.prev,r=n,a=n.next;if(fn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=Math.min(o,l,c),m=Math.min(h,u,d),f=Math.max(o,l,c),x=Math.max(h,u,d),_=Dh(p,m,e,t,i),v=Dh(f,x,e,t,i),y=n.prevZ,S=n.nextZ;for(;y&&y.z>=_&&S&&S.z<=v;){if(y.x>=p&&y.x<=f&&y.y>=m&&y.y<=x&&y!==s&&y!==a&&ha(o,h,l,u,c,d,y.x,y.y)&&fn(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=p&&S.x<=f&&S.y>=m&&S.y<=x&&S!==s&&S!==a&&ha(o,h,l,u,c,d,S.x,S.y)&&fn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=f&&y.y>=m&&y.y<=x&&y!==s&&y!==a&&ha(o,h,l,u,c,d,y.x,y.y)&&fn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=v;){if(S.x>=p&&S.x<=f&&S.y>=m&&S.y<=x&&S!==s&&S!==a&&ha(o,h,l,u,c,d,S.x,S.y)&&fn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function vm(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Ir(i,s)&&bd(i,t,t.next,s)&&Ha(i,s)&&Ha(s,i)&&(e.push(i.i,t.i,s.i),ka(t),ka(t.next),t=n=s),t=t.next}while(t!==n);return Os(t)}function ym(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Cm(a,o)){let l=Ed(a,o);a=Os(a,a.next),l=Os(l,l.next),za(a,e,t,i,s,r,0),za(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Mm(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Md(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Rm(c))}s.sort(Sm);for(let r=0;r<s.length;r++)t=bm(s[r],t);return t}function Sm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function bm(n,e){let t=Em(n,e);if(!t)return e;let i=Ed(t,n);return Os(i,i.next),Os(t,t.next)}function Em(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Ir(n,t))return t;do{if(Ir(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Sd(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);Ha(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Tm(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Tm(n,e){return fn(n.prev,n,e.prev)<0&&fn(e.next,n,n.next)<0}function wm(n,e,t,i){let s=n;do s.z===0&&(s.z=Dh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Am(s)}function Am(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Dh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Rm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Sd(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function ha(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Sd(n,e,t,i,s,r,a,o)}function Cm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Im(n,e)&&(Ha(n,e)&&Ha(e,n)&&Pm(n,e)&&(fn(n.prev,n,e.prev)||fn(n,e.prev,e))||Ir(n,e)&&fn(n.prev,n,n.next)>0&&fn(e.prev,e,e.next)>0)}function fn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ir(n,e){return n.x===e.x&&n.y===e.y}function bd(n,e,t,i){let s=cl(fn(n,e,t)),r=cl(fn(n,e,i)),a=cl(fn(t,i,n)),o=cl(fn(t,i,e));return!!(s!==r&&a!==o||s===0&&ll(n,t,e)||r===0&&ll(n,i,e)||a===0&&ll(t,n,i)||o===0&&ll(t,e,i))}function ll(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function cl(n){return n>0?1:n<0?-1:0}function Im(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&bd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ha(n,e){return fn(n.prev,n,n.next)<0?fn(n,e,n.next)>=0&&fn(n,n.prev,e)>=0:fn(n,e,n.prev)<0||fn(n,n.next,e)<0}function Pm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Ed(n,e){let t=Nh(n.i,n.x,n.y),i=Nh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Af(n,e,t,i){let s=Nh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ka(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Nh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Lm(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Uh=class{static triangulate(e,t,i=2){return gm(e,t,i)}},Ls=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Rf(e),Cf(i,e);let a=e.length;t.forEach(Rf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Cf(i,t[l]);let o=Uh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Rf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Cf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ki=class n extends Wt{constructor(e=new Ai([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,f=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Dm,y,S=!1,A,b,g,E;if(_){y=_.getSpacedPoints(h),S=!0,d=!1;let ce=_.isCatmullRomCurve3?_.closed:!1;A=_.computeFrenetFrames(h,ce),b=new N,g=new N,E=new N}d||(x=0,p=0,m=0,f=0);let D=o.extractPoints(c),C=D.shape,B=D.holes;!Ls.isClockWise(C)&&(C=C.reverse());for(let ce=0,ve=B.length;ce<ve;ce++){let be=B[ce];Ls.isClockWise(be)&&(B[ce]=be.reverse())}function H(ce){let be=10000000000000001e-36,Ye=ce[0];for(let ze=1;ze<=ce.length;ze++){let bt=ze%ce.length,at=ce[bt],Dt=at.x-Ye.x,Nt=at.y-Ye.y,kt=Dt*Dt+Nt*Nt,z=Math.max(Math.abs(at.x),Math.abs(at.y),Math.abs(Ye.x),Math.abs(Ye.y)),cn=be*z*z;if(kt<=cn){ce.splice(bt,1),ze--;continue}Ye=at}}H(C),B.forEach(H);let X=B.length,J=C;for(let ce=0;ce<X;ce++){let ve=B[ce];C=C.concat(ve)}function se(ce,ve,be){return ve||pt("ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(ve,be)}let K=C.length;function de(ce,ve,be){let Ye,ze,bt,at=ce.x-ve.x,Dt=ce.y-ve.y,Nt=be.x-ce.x,kt=be.y-ce.y,z=at*at+Dt*Dt,cn=at*kt-Dt*Nt;if(Math.abs(cn)>Number.EPSILON){let Ke=Math.sqrt(z),ot=Math.sqrt(Nt*Nt+kt*kt),ge=ve.x-Dt/Ke,Ut=ve.y+at/Ke,je=be.x-kt/ot,gt=be.y+Nt/ot,R=((je-ge)*kt-(gt-Ut)*Nt)/(at*kt-Dt*Nt);Ye=ge+at*R-ce.x,ze=Ut+Dt*R-ce.y;let w=Ye*Ye+ze*ze;if(w<=2)return new me(Ye,ze);bt=Math.sqrt(w/2)}else{let Ke=!1;at>Number.EPSILON?Nt>Number.EPSILON&&(Ke=!0):at<-Number.EPSILON?Nt<-Number.EPSILON&&(Ke=!0):Math.sign(Dt)===Math.sign(kt)&&(Ke=!0),Ke?(Ye=-Dt,ze=at,bt=Math.sqrt(z)):(Ye=at,ze=Dt,bt=Math.sqrt(z/2))}return new me(Ye/bt,ze/bt)}let ne=[];for(let ce=0,ve=J.length,be=ve-1,Ye=ce+1;ce<ve;ce++,be++,Ye++)be===ve&&(be=0),Ye===ve&&(Ye=0),ne[ce]=de(J[ce],J[be],J[Ye]);let ue=[],Ne,Ve=ne.concat();for(let ce=0,ve=X;ce<ve;ce++){let be=B[ce];Ne=[];for(let Ye=0,ze=be.length,bt=ze-1,at=Ye+1;Ye<ze;Ye++,bt++,at++)bt===ze&&(bt=0),at===ze&&(at=0),Ne[Ye]=de(be[Ye],be[bt],be[at]);ue.push(Ne),Ve=Ve.concat(Ne)}let ut;if(x===0)ut=Ls.triangulateShape(J,B);else{let ce=[],ve=[];for(let be=0;be<x;be++){let Ye=be/x,ze=p*Math.cos(Ye*Math.PI/2),bt=m*Math.sin(Ye*Math.PI/2)+f;for(let at=0,Dt=J.length;at<Dt;at++){let Nt=se(J[at],ne[at],bt);it(Nt.x,Nt.y,-ze),Ye===0&&ce.push(Nt)}for(let at=0,Dt=X;at<Dt;at++){let Nt=B[at];Ne=ue[at];let kt=[];for(let z=0,cn=Nt.length;z<cn;z++){let Ke=se(Nt[z],Ne[z],bt);it(Ke.x,Ke.y,-ze),Ye===0&&kt.push(Ke)}Ye===0&&ve.push(kt)}}ut=Ls.triangulateShape(ce,ve)}let ie=ut.length,Ie=m+f;for(let ce=0;ce<K;ce++){let ve=d?se(C[ce],Ve[ce],Ie):C[ce];S?(g.copy(A.normals[0]).multiplyScalar(ve.x),b.copy(A.binormals[0]).multiplyScalar(ve.y),E.copy(y[0]).add(g).add(b),it(E.x,E.y,E.z)):it(ve.x,ve.y,0)}for(let ce=1;ce<=h;ce++)for(let ve=0;ve<K;ve++){let be=d?se(C[ve],Ve[ve],Ie):C[ve];S?(g.copy(A.normals[ce]).multiplyScalar(be.x),b.copy(A.binormals[ce]).multiplyScalar(be.y),E.copy(y[ce]).add(g).add(b),it(E.x,E.y,E.z)):it(be.x,be.y,u/h*ce)}for(let ce=x-1;ce>=0;ce--){let ve=ce/x,be=p*Math.cos(ve*Math.PI/2),Ye=m*Math.sin(ve*Math.PI/2)+f;for(let ze=0,bt=J.length;ze<bt;ze++){let at=se(J[ze],ne[ze],Ye);it(at.x,at.y,u+be)}for(let ze=0,bt=B.length;ze<bt;ze++){let at=B[ze];Ne=ue[ze];for(let Dt=0,Nt=at.length;Dt<Nt;Dt++){let kt=se(at[Dt],Ne[Dt],Ye);S?it(kt.x,kt.y+y[h-1].y,y[h-1].x+be):it(kt.x,kt.y,u+be)}}}Ge(),He();function Ge(){let ce=s.length/3;if(d){let ve=0,be=K*ve;for(let Ye=0;Ye<ie;Ye++){let ze=ut[Ye];ht(ze[2]+be,ze[1]+be,ze[0]+be)}ve=h+x*2,be=K*ve;for(let Ye=0;Ye<ie;Ye++){let ze=ut[Ye];ht(ze[0]+be,ze[1]+be,ze[2]+be)}}else{for(let ve=0;ve<ie;ve++){let be=ut[ve];ht(be[2],be[1],be[0])}for(let ve=0;ve<ie;ve++){let be=ut[ve];ht(be[0]+K*h,be[1]+K*h,be[2]+K*h)}}i.addGroup(ce,s.length/3-ce,0)}function He(){let ce=s.length/3,ve=0;oe(J,ve),ve+=J.length;for(let be=0,Ye=B.length;be<Ye;be++){let ze=B[be];oe(ze,ve),ve+=ze.length}i.addGroup(ce,s.length/3-ce,1)}function oe(ce,ve){let be=ce.length;for(;--be>=0;){let Ye=be,ze=be-1;ze<0&&(ze=ce.length-1);for(let bt=0,at=h+x*2;bt<at;bt++){let Dt=K*bt,Nt=K*(bt+1),kt=ve+Ye+Dt,z=ve+ze+Dt,cn=ve+ze+Nt,Ke=ve+Ye+Nt;Se(kt,z,cn,Ke)}}}function it(ce,ve,be){l.push(ce),l.push(ve),l.push(be)}function ht(ce,ve,be){Qe(ce),Qe(ve),Qe(be);let Ye=s.length/3,ze=v.generateTopUV(i,s,Ye-3,Ye-2,Ye-1);vt(ze[0]),vt(ze[1]),vt(ze[2])}function Se(ce,ve,be,Ye){Qe(ce),Qe(ve),Qe(Ye),Qe(ve),Qe(be),Qe(Ye);let ze=s.length/3,bt=v.generateSideWallUV(i,s,ze-6,ze-3,ze-2,ze-1);vt(bt[0]),vt(bt[1]),vt(bt[3]),vt(bt[1]),vt(bt[2]),vt(bt[3])}function Qe(ce){s.push(l[ce*3+0]),s.push(l[ce*3+1]),s.push(l[ce*3+2])}function vt(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Nm(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Fl[s.type]().fromJSON(s)),new n(i,e.options)}},Dm={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new me(r,a),new me(o,l),new me(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],p=e[s*3+1],m=e[s*3+2],f=e[r*3],x=e[r*3+1],_=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-u),new me(d,1-m),new me(f,1-_)]:[new me(o,1-l),new me(h,1-u),new me(p,1-m),new me(x,1-_)]}};function Nm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ga=class n extends Da{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Va=class n extends Wt{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Pt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new N,d=new me,p=new N,m=new N,f=new N,x=0,_=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:x=e[v+1].x-e[v].x,_=e[v+1].y-e[v].y,p.x=_*1,p.y=-x,p.z=_*0,f.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:f.normalize(),l.push(f.x,f.y,f.z);break;default:x=e[v+1].x-e[v].x,_=e[v+1].y-e[v].y,p.x=_*1,p.y=-x,p.z=_*0,m.copy(p),p.x+=f.x,p.y+=f.y,p.z+=f.z,p.normalize(),l.push(p.x,p.y,p.z),f.copy(m)}for(let v=0;v<=t;v++){let y=i+v*h*s,S=Math.sin(y),A=Math.cos(y);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*S,u.y=e[b].y,u.z=e[b].x*A,a.push(u.x,u.y,u.z),d.x=v/t,d.y=b/(e.length-1),o.push(d.x,d.y);let g=l[3*b+0]*S,E=l[3*b+1],D=l[3*b+0]*A;c.push(g,E,D)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let S=y+v*e.length,A=S,b=S+e.length,g=S+e.length+1,E=S+1;r.push(A,b,E),r.push(g,E,b)}this.setIndex(r),this.setAttribute("position",new _t(a,3)),this.setAttribute("uv",new _t(o,2)),this.setAttribute("normal",new _t(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Bs=class n extends Da{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},tn=class n extends Wt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],m=[],f=[],x=[];for(let _=0;_<h;_++){let v=_*d-a;for(let y=0;y<c;y++){let S=y*u-r;m.push(S,-v,0),f.push(0,0,1),x.push(y/o),x.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<o;v++){let y=v+c*_,S=v+c*(_+1),A=v+1+c*(_+1),b=v+1+c*_;p.push(y,S,b),p.push(S,A,b)}this.setIndex(p),this.setAttribute("position",new _t(m,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},mi=class n extends Wt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,p=new N,m=new me;for(let f=0;f<=s;f++){for(let x=0;x<=i;x++){let _=r+x/i*a;p.x=u*Math.cos(_),p.y=u*Math.sin(_),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let f=0;f<s;f++){let x=f*(i+1);for(let _=0;_<i;_++){let v=_+x,y=v,S=v+i+1,A=v+i+2,b=v+1;o.push(y,S,b),o.push(S,A,b)}}this.setIndex(o),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Bn=class n extends Wt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,d=new N,p=[],m=[],f=[],x=[];for(let _=0;_<=i;_++){let v=[],y=_/i,S=a+y*o,A=e*Math.cos(S),b=Math.sqrt(e*e-A*A),g=0;_===0&&a===0?g=.5/t:_===i&&l===Math.PI&&(g=-.5/t);for(let E=0;E<=t;E++){let D=E/t,C=s+D*r;u.x=-b*Math.cos(C),u.y=A,u.z=b*Math.sin(C),m.push(u.x,u.y,u.z),d.copy(u).normalize(),f.push(d.x,d.y,d.z),x.push(D+g,1-y),v.push(c++)}h.push(v)}for(let _=0;_<i;_++)for(let v=0;v<t;v++){let y=h[_][v+1],S=h[_][v],A=h[_+1][v],b=h[_+1][v+1];(_!==0||a>0)&&p.push(y,S,b),(_!==i-1||l<Math.PI)&&p.push(S,A,b)}this.setIndex(p),this.setAttribute("position",new _t(m,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var si=class n extends Wt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new N,p=new N,m=new N;for(let f=0;f<=i;f++){let x=a+f/i*o;for(let _=0;_<=s;_++){let v=_/s*r;p.x=(e+t*Math.cos(x))*Math.cos(v),p.y=(e+t*Math.cos(x))*Math.sin(v),p.z=t*Math.sin(x),c.push(p.x,p.y,p.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),m.subVectors(p,d).normalize(),h.push(m.x,m.y,m.z),u.push(_/s),u.push(f/i)}}for(let f=1;f<=i;f++)for(let x=1;x<=s;x++){let _=(s+1)*f+x-1,v=(s+1)*(f-1)+x-1,y=(s+1)*(f-1)+x,S=(s+1)*f+x;l.push(_,v,S),l.push(v,y,S)}this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ds=class n extends Wt{constructor(e=new Oa(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new me,h=new N,u=[],d=[],p=[],m=[];f(),this.setIndex(m),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(p,2));function f(){for(let y=0;y<t;y++)x(y);x(r===!1?t:0),v(),_()}function x(y){h=e.getPointAt(y/t,h);let S=a.normals[y],A=a.binormals[y];for(let b=0;b<=s;b++){let g=b/s*Math.PI*2,E=Math.sin(g),D=-Math.cos(g);l.x=D*S.x+E*A.x,l.y=D*S.y+E*A.y,l.z=D*S.z+E*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function _(){for(let y=1;y<=t;y++)for(let S=1;S<=s;S++){let A=(s+1)*(y-1)+(S-1),b=(s+1)*y+(S-1),g=(s+1)*y+S,E=(s+1)*(y-1)+S;m.push(A,b,E),m.push(b,g,E)}}function v(){for(let y=0;y<=t;y++)for(let S=0;S<=s;S++)c.x=y/t,c.y=S/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Fl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Xs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(If(s))s.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(If(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Un(n){let e={};for(let t=0;t<n.length;t++){let i=Xs(n[t]);for(let s in i)e[s]=i[s]}return e}function If(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Um(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function cu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}var is={clone:Xs,merge:Un},Fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fm,this.fragmentShader=Om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=Um(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new qe().setHex(s.value);break;case"v2":this.uniforms[i].value=new me().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new en().fromArray(s.value);break;case"m3":this.uniforms[i].value=new St().fromArray(s.value);break;case"m4":this.uniforms[i].value=new qt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Pr=class extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},yn=class extends pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uc,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Bl=class extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zl=class extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function hl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ps=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hl=class extends ps{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ih:r=e,o=2*t-i;break;case Ph:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ih:a=e,l=2*i-t;break;case Ph:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(s-t),f=m*m,x=f*m,_=-d*x+2*d*f-d*m,v=(1+d)*x+(-1.5-2*d)*f+(-.5+d)*m+1,y=(-1-p)*x+(1.5+p)*f+.5*m,S=p*x-p*f;for(let A=0;A!==o;++A)r[A]=_*a[h+A]+v*a[c+A]+y*a[l+A]+S*a[u+A];return r}},kl=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Gl=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vl=class extends ps{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-t)/(s-t),f=1-m;for(let x=0;x!==o;++x)r[x]=a[c+x]*f+a[l+x]*m;return r}let d=o*2,p=e-1;for(let m=0;m!==o;++m){let f=a[c+m],x=a[l+m],_=p*d+m*2,v=u[_],y=u[_+1],S=e*d+m*2,A=h[S],b=h[S+1],g=zm(i,t,v,A,s);r[m]=Td(g,f,y,b,x)}return r}};function Td(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Bm(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function zm(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Td(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Bm(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var $n=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dr(t,this.TimeBufferType),this.values=dr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:dr(e.times,Array),values:dr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),hl(e.settings)&&(i.settings={inTangents:dr(e.settings.inTangents,Array),outTangents:dr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ma:t=this.InterpolantFactoryMethodDiscrete;break;case El:t=this.InterpolantFactoryMethodLinear;break;case pl:t=this.InterpolantFactoryMethodSmooth;break;case Rh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ft("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ma;case this.InterpolantFactoryMethodLinear:return El;case this.InterpolantFactoryMethodSmooth:return pl;case this.InterpolantFactoryMethodBezier:return Rh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;hl(this.settings)&&(Pf(this.settings.inTangents,e),Pf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;hl(this.settings)&&(Lf(this.settings.inTangents,e),Lf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(pt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){pt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){pt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Ap(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){pt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===pl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let m=0;m!==i;++m){let f=t[u+m];if(f!==t[d+m]||f!==t[p+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,hl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Lf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=El;var ms=class extends $n{constructor(e,t,i){super(e,t,i)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=ma;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends $n{constructor(e,t,i,s){super(e,t,i,s)}};Wl.prototype.ValueTypeName="color";var Xl=class extends $n{constructor(e,t,i,s){super(e,t,i,s)}};Xl.prototype.ValueTypeName="number";var ql=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Wa=class extends $n{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ql(this.times,this.values,this.getValueSize(),e)}};Wa.prototype.ValueTypeName="quaternion";Wa.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends $n{constructor(e,t,i){super(e,t,i)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=ma;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends $n{constructor(e,t,i,s){super(e,t,i,s)}};Yl.prototype.ValueTypeName="vector";var Zl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wd=new Zl,Jl=class{constructor(e){this.manager=e!==void 0?e:wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=class extends Cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Dr=class extends Lr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ah=new qt,Df=new N,Nf=new N,Xa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Df.setFromMatrixPosition(e.matrixWorld),t.position.copy(Df),Nf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ah.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ah,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===_r||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ul=new N,fl=new kn,yi=new N,qa=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ul,fl,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,fl,yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ul,fl,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,fl,yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},hs=new N,Uf=new me,Ff=new me,Rn=class extends qa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,Uf,Ff),t.subVectors(Ff,Uf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ua*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Fh=class extends Xa{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}},Qi=class extends Lr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Fh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},zs=class extends qa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Oh=class extends Xa{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nr=class extends Lr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new Oh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var pr=-90,mr=1,Ur=class extends Cn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(pr,mr,e,t);s.layers=this.layers,this.add(s);let r=new Rn(pr,mr,e,t);r.layers=this.layers,this.add(r);let a=new Rn(pr,mr,e,t);a.layers=this.layers,this.add(a);let o=new Rn(pr,mr,e,t);o.layers=this.layers,this.add(o);let l=new Rn(pr,mr,e,t);l.layers=this.layers,this.add(l);let c=new Rn(pr,mr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_r)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let f=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=f,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},$l=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ya=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Hm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Hm(){this._document.hidden===!1&&this.reset()}var hu="\\[\\]\\.:\\/",km=new RegExp("["+hu+"]","g"),uu="[^"+hu+"]",Gm="[^"+hu.replace("\\.","")+"]",Vm=/((?:WC+[\/:])*)/.source.replace("WC",uu),Wm=/(WCOD+)?/.source.replace("WCOD",Gm),Xm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uu),qm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uu),Ym=new RegExp("^"+Vm+Wm+Xm+qm+"$"),Zm=["material","materials","bones","map"],dl=["__proto__","constructor","prototype"],Bh=class{constructor(e,t,i){let s=i||sn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},sn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(km,"")}static parseTrackName(e){let t=Ym.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Zm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(dl.includes(i)||dl.includes(t.objectIndex)||dl.includes(s)||dl.includes(r)){pt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;pt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){pt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=Bh;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fy=new Float32Array(1);var zh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function fu(n,e,t,i){let s=Jm(i);switch(t){case Qh:return n*e;case tc:return n*e/s.components*s.byteLength;case nc:return n*e/s.components*s.byteLength;case vs:return n*e*2/s.components*s.byteLength;case ic:return n*e*2/s.components*s.byteLength;case jh:return n*e*3/s.components*s.byteLength;case xi:return n*e*4/s.components*s.byteLength;case sc:return n*e*4/s.components*s.byteLength;case no:case io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case so:case ro:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ac:case lc:return Math.max(n,16)*Math.max(e,8)/4;case rc:case oc:return Math.max(n,8)*Math.max(e,8)/2;case cc:case hc:case fc:case dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case uc:case ao:case pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case xc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case _c:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case vc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case yc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case bc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Cc:case Ic:case Pc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Lc:case Dc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case oo:case Nc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jm(n){switch(n){case Gn:case Zh:return{byteLength:1,components:1};case Br:case Jh:case Mn:return{byteLength:2,components:1};case jl:case ec:return{byteLength:2,components:4};case gi:case Ql:case zn:return{byteLength:4,components:1};case $h:case Kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Zd(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function e0(n){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let p=0;for(let m=1;m<d.length;m++){let f=d[p],x=d[m];x.start<=f.start+f.count+1?f.count=Math.max(f.count,x.start+x.count-f.start):(++p,d[p]=x)}d.length=p+1;for(let m=0,f=d.length;m<f;m++){let x=d[m];n.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var t0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n0=`#ifdef USE_ALPHAHASH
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
#endif`,i0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o0=`#ifdef USE_AOMAP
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
#endif`,l0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c0=`#ifdef USE_BATCHING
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
#endif`,h0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p0=`#ifdef USE_IRIDESCENCE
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
#endif`,m0=`#ifdef USE_BUMPMAP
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,E0=`#define PI 3.141592653589793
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
} // validated`,T0=`vec3 transformedNormal = objectNormal;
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
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I0="gl_FragColor = linearToOutputTexel( gl_FragColor );",P0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k0=`#ifdef USE_GRADIENTMAP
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
}`,G0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,q0=`#ifdef USE_ANISOTROPY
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
#endif`,Y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,K0=`PhysicalMaterial material;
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
#endif`,Q0=`uniform sampler2D dfgLUT;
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
}`,j0=`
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
#endif`,eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ng=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hg=`#if defined( USE_POINTS_UV )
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
#endif`,ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pg=`#if defined( USE_MORPHCOLORS )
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
#endif`,mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`#ifdef USE_MORPHTARGETS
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
#endif`,xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bg=`#ifdef USE_NORMALMAP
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
#endif`,Eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zg=`float getShadowMask() {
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
}`,Hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,Gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tx=`uniform sampler2D t2D;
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ix=`uniform float backgroundBlurriness;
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`#include <common>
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
}`,ox=`#if DEPTH_PACKING == 3200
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
}`,lx=`#define DISTANCE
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
}`,cx=`#define DISTANCE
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ux=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`uniform float scale;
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
}`,dx=`uniform vec3 diffuse;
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
}`,px=`#include <common>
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#define LAMBERT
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
}`,xx=`#define LAMBERT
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
}`,_x=`#define MATCAP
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
}`,vx=`#define MATCAP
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
}`,yx=`#define NORMAL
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
}`,Mx=`#define NORMAL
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
}`,Sx=`#define PHONG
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
}`,bx=`#define PHONG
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
}`,Ex=`#define STANDARD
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
}`,Tx=`#define STANDARD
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
}`,wx=`#define TOON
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
}`,Ax=`#define TOON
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
}`,Rx=`uniform float size;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Ix=`#include <common>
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
}`,Px=`uniform vec3 color;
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
}`,Lx=`uniform float rotation;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:t0,alphahash_pars_fragment:n0,alphamap_fragment:i0,alphamap_pars_fragment:s0,alphatest_fragment:r0,alphatest_pars_fragment:a0,aomap_fragment:o0,aomap_pars_fragment:l0,batching_pars_vertex:c0,batching_vertex:h0,begin_vertex:u0,beginnormal_vertex:f0,bsdfs:d0,iridescence_fragment:p0,bumpmap_pars_fragment:m0,clipping_planes_fragment:g0,clipping_planes_pars_fragment:x0,clipping_planes_pars_vertex:_0,clipping_planes_vertex:v0,color_fragment:y0,color_pars_fragment:M0,color_pars_vertex:S0,color_vertex:b0,common:E0,defaultnormal_vertex:T0,displacementmap_pars_vertex:w0,displacementmap_vertex:A0,emissivemap_fragment:R0,emissivemap_pars_fragment:C0,colorspace_fragment:I0,colorspace_pars_fragment:P0,envmap_fragment:L0,envmap_common_pars_fragment:D0,envmap_pars_fragment:N0,envmap_pars_vertex:U0,envmap_physical_pars_fragment:q0,envmap_vertex:F0,fog_vertex:O0,fog_pars_vertex:B0,fog_fragment:z0,fog_pars_fragment:H0,gradientmap_pars_fragment:k0,lightmap_pars_fragment:G0,lights_lambert_fragment:V0,lights_lambert_pars_fragment:W0,lights_pars_begin:X0,lights_toon_fragment:Y0,lights_toon_pars_fragment:Z0,lights_phong_fragment:J0,lights_phong_pars_fragment:$0,lights_physical_fragment:K0,lights_physical_pars_fragment:Q0,lights_fragment_begin:j0,lights_fragment_maps:eg,lights_fragment_end:tg,lightprobes_pars_fragment:ng,logdepthbuf_fragment:ig,logdepthbuf_pars_fragment:sg,logdepthbuf_pars_vertex:rg,logdepthbuf_vertex:ag,map_fragment:og,map_pars_fragment:lg,map_particle_fragment:cg,map_particle_pars_fragment:hg,metalnessmap_fragment:ug,metalnessmap_pars_fragment:fg,morphinstance_vertex:dg,morphcolor_vertex:pg,morphnormal_vertex:mg,morphtarget_pars_vertex:gg,morphtarget_vertex:xg,normal_fragment_begin:_g,normal_fragment_maps:vg,normal_pars_fragment:yg,normal_pars_vertex:Mg,normal_vertex:Sg,normalmap_pars_fragment:bg,clearcoat_normal_fragment_begin:Eg,clearcoat_normal_fragment_maps:Tg,clearcoat_pars_fragment:wg,iridescence_pars_fragment:Ag,opaque_fragment:Rg,packing:Cg,premultiplied_alpha_fragment:Ig,project_vertex:Pg,dithering_fragment:Lg,dithering_pars_fragment:Dg,roughnessmap_fragment:Ng,roughnessmap_pars_fragment:Ug,shadowmap_pars_fragment:Fg,shadowmap_pars_vertex:Og,shadowmap_vertex:Bg,shadowmask_pars_fragment:zg,skinbase_vertex:Hg,skinning_pars_vertex:kg,skinning_vertex:Gg,skinnormal_vertex:Vg,specularmap_fragment:Wg,specularmap_pars_fragment:Xg,tonemapping_fragment:qg,tonemapping_pars_fragment:Yg,transmission_fragment:Zg,transmission_pars_fragment:Jg,uv_pars_fragment:$g,uv_pars_vertex:Kg,uv_vertex:Qg,worldpos_vertex:jg,background_vert:ex,background_frag:tx,backgroundCube_vert:nx,backgroundCube_frag:ix,cube_vert:sx,cube_frag:rx,depth_vert:ax,depth_frag:ox,distance_vert:lx,distance_frag:cx,equirect_vert:hx,equirect_frag:ux,linedashed_vert:fx,linedashed_frag:dx,meshbasic_vert:px,meshbasic_frag:mx,meshlambert_vert:gx,meshlambert_frag:xx,meshmatcap_vert:_x,meshmatcap_frag:vx,meshnormal_vert:yx,meshnormal_frag:Mx,meshphong_vert:Sx,meshphong_frag:bx,meshphysical_vert:Ex,meshphysical_frag:Tx,meshtoon_vert:wx,meshtoon_frag:Ax,points_vert:Rx,points_frag:Cx,shadow_vert:Ix,shadow_frag:Px,sprite_vert:Lx,sprite_frag:Dx},uo=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ca(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new In(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:Xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:ji});r.uniforms.tEquirect.value=t;let a=new mt(s,r),o=t.minFilter;return t.minFilter===Vs&&(t.minFilter=On),new Ur(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Hc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ur(1,10,null),this._boxMesh=new mt(new In(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===es||e.mapping===_s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ad(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ad(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function kc(n,e,t){return new uo(n,{minFilter:Vs,generateMipmaps:e,type:Mn,colorSpace:ga,depthBuffer:t})}function kr(n,e,t){return new an({name:n,uniforms:e,vertexShader:Lt.cube_vert,fragmentShader:t,side:Tn,blending:ji,depthTest:!1,depthWrite:!1})}function Ad(n){return kr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rd(n){return kr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Nx=256,Cd=256,Ux=512,mu=class{constructor(e){this._cubeMapGenerator=new Hc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(lo(6/r),16),Nx),o=Math.min(2*a,Cd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=kc(a,!1,!1),i.texture.minFilter=On);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Fx());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===es||e.mapping===_s?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(lo(s),Cd),Ux);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=kc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Fx(){return kr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Xe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Pi={basic:{uniforms:Un([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:Un([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:Un([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:Un([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:Un([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new qe(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:Un([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:Un([Xe.points,Xe.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:Un([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:Un([Xe.common,Xe.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:Un([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:Un([Xe.sprite,Xe.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distance:{uniforms:Un([Xe.common,Xe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distance_vert,fragmentShader:Lt.distance_frag},shadow:{uniforms:Un([Xe.lights,Xe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};Pi.physical={uniforms:Un([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};var Bc={r:0,b:0,g:0},Ox=new qt,Jd=new St;Jd.set(-1,0,0,0,1,0,0,0,1);function Bx(n,e,t,i,s,r){let a=new qe(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,m=null;function f(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let g=b.mapping;(g===es||g===_s||g===eo||g===to)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=x(A):b=e.get(b)}return b}function x(A){let b=A.background,g=p.get(A);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(A,g));let E=A.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==E){let D=b.image;if(!(D&&(b.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new mu(n)),g.renderTarget=m.fromTexture(b,E,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=E}return g.renderTarget.texture}function _(A){let b=!1,g=f(A);g===null?y(a,o):g&&g.isColor&&(y(g,1),b=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(A,b){let g=f(b);g&&g.isCubeTexture?(c===void 0&&(c=new mt(new In(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Xs(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ox.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jd),c.material.toneMapped=Ft.getTransfer(g.colorSpace)!==Zt,(h!==g||u!==g.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new mt(new tn(2,2),new an({name:"BackgroundMaterial",uniforms:Xs(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ft.getTransfer(g.colorSpace)!==Zt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,d=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function y(A,b){A.getRGB(Bc,cu(n)),t.buffers.color.setClear(Bc.r,Bc.g,Bc.b,b,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,y(a,o)},render:_,addToRenderList:v,dispose:S}}function zx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(B,V,H,X,J){let se=!1,K=u(B,X,H,V);r!==K&&(r=K,c(r.object)),se=p(B,X,H,J),se&&m(B,X,H,J),J!==null&&e.update(J,n.ELEMENT_ARRAY_BUFFER),(se||a)&&(a=!1,S(B,V,H,X),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function h(B){return n.deleteVertexArray(B)}function u(B,V,H,X){let J=X.wireframe===!0,se=i[V.id];se===void 0&&(se={},i[V.id]=se);let K=B.isInstancedMesh===!0?B.id:0,de=se[K];de===void 0&&(de={},se[K]=de);let ne=de[H.id];ne===void 0&&(ne={},de[H.id]=ne);let ue=ne[J];return ue===void 0&&(ue=d(l()),ne[J]=ue),ue}function d(B){let V=[],H=[],X=[];for(let J=0;J<t;J++)V[J]=0,H[J]=0,X[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:H,attributeDivisors:X,object:B,attributes:{},index:null}}function p(B,V,H,X){let J=r.attributes,se=V.attributes,K=0,de=H.getAttributes();for(let ne in de)if(de[ne].location>=0){let Ne=J[ne],Ve=se[ne];if(Ve===void 0&&(ne==="instanceMatrix"&&B.instanceMatrix&&(Ve=B.instanceMatrix),ne==="instanceColor"&&B.instanceColor&&(Ve=B.instanceColor)),Ne===void 0||Ne.attribute!==Ve||Ve&&Ne.data!==Ve.data)return!0;K++}return r.attributesNum!==K||r.index!==X}function m(B,V,H,X){let J={},se=V.attributes,K=0,de=H.getAttributes();for(let ne in de)if(de[ne].location>=0){let Ne=se[ne];Ne===void 0&&(ne==="instanceMatrix"&&B.instanceMatrix&&(Ne=B.instanceMatrix),ne==="instanceColor"&&B.instanceColor&&(Ne=B.instanceColor));let Ve={};Ve.attribute=Ne,Ne&&Ne.data&&(Ve.data=Ne.data),J[ne]=Ve,K++}r.attributes=J,r.attributesNum=K,r.index=X}function f(){let B=r.newAttributes;for(let V=0,H=B.length;V<H;V++)B[V]=0}function x(B){_(B,0)}function _(B,V){let H=r.newAttributes,X=r.enabledAttributes,J=r.attributeDivisors;H[B]=1,X[B]===0&&(n.enableVertexAttribArray(B),X[B]=1),J[B]!==V&&(n.vertexAttribDivisor(B,V),J[B]=V)}function v(){let B=r.newAttributes,V=r.enabledAttributes;for(let H=0,X=V.length;H<X;H++)V[H]!==B[H]&&(n.disableVertexAttribArray(H),V[H]=0)}function y(B,V,H,X,J,se,K){K===!0?n.vertexAttribIPointer(B,V,H,J,se):n.vertexAttribPointer(B,V,H,X,J,se)}function S(B,V,H,X){f();let J=X.attributes,se=H.getAttributes(),K=V.defaultAttributeValues;for(let de in se){let ne=se[de];if(ne.location>=0){let ue=J[de];if(ue===void 0&&(de==="instanceMatrix"&&B.instanceMatrix&&(ue=B.instanceMatrix),de==="instanceColor"&&B.instanceColor&&(ue=B.instanceColor)),ue!==void 0){let Ne=ue.normalized,Ve=ue.itemSize,ut=e.get(ue);if(ut===void 0)continue;let ie=ut.buffer,Ie=ut.type,Ge=ut.bytesPerElement,He=Ie===n.INT||Ie===n.UNSIGNED_INT||ue.gpuType===Ql;if(ue.isInterleavedBufferAttribute){let oe=ue.data,it=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,ht=ue.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Se=0;Se<ne.locationSize;Se++)_(ne.location+Se,oe.meshPerAttribute);B.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Se=0;Se<ne.locationSize;Se++)x(ne.location+Se);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let Se=0;Se<ne.locationSize;Se++)y(ne.location+Se,Ve/ne.locationSize,Ie,Ne,it*Ge,(ht+Ve/ne.locationSize*Se)*Ge,He)}else{if(ue.isInstancedBufferAttribute){for(let oe=0;oe<ne.locationSize;oe++)_(ne.location+oe,ue.meshPerAttribute);B.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let oe=0;oe<ne.locationSize;oe++)x(ne.location+oe);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let oe=0;oe<ne.locationSize;oe++)y(ne.location+oe,Ve/ne.locationSize,Ie,Ne,Ve*Ge,Ve/ne.locationSize*oe*Ge,He)}}else if(K!==void 0){let Ne=K[de];if(Ne!==void 0)switch(Ne.length){case 2:n.vertexAttrib2fv(ne.location,Ne);break;case 3:n.vertexAttrib3fv(ne.location,Ne);break;case 4:n.vertexAttrib4fv(ne.location,Ne);break;default:n.vertexAttrib1fv(ne.location,Ne)}}}}v()}function A(){D();for(let B in i){let V=i[B];for(let H in V){let X=V[H];for(let J in X){let se=X[J];for(let K in se)h(se[K].object),delete se[K];delete X[J]}}delete i[B]}}function b(B){if(i[B.id]===void 0)return;let V=i[B.id];for(let H in V){let X=V[H];for(let J in X){let se=X[J];for(let K in se)h(se[K].object),delete se[K];delete X[J]}}delete i[B.id]}function g(B){for(let V in i){let H=i[V];for(let X in H){let J=H[X];if(J[B.id]===void 0)continue;let se=J[B.id];for(let K in se)h(se[K].object),delete se[K];delete J[B.id]}}}function E(B){for(let V in i){let H=i[V],X=B.isInstancedMesh===!0?B.id:0,J=H[X];if(J!==void 0){for(let se in J){let K=J[se];for(let de in K)h(K[de].object),delete K[de];delete J[se]}delete H[X],Object.keys(H).length===0&&delete i[V]}}}function D(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:g,initAttributes:f,enableAttribute:x,disableUnusedAttributes:v}}function Hx(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function kx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==xi&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let E=g===Mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Gn&&g!==zn&&!E&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ft("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:f,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:S,maxSamples:A,samples:b}}function Gx(n){let e=this,t=null,i=0,s=!1,r=!1,a=new di,o=new St,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,f=u.clipIntersection,x=u.clipShadows,_=n.get(u);if(!s||m===null||m.length===0||r&&!x)r?h(null):c();else{let v=r?0:i,y=v*4,S=_.clippingState||null;l.value=S,S=h(m,d,y,p);for(let A=0;A!==y;++A)S[A]=t[A];_.clippingState=S,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,m){let f=u!==null?u.length:0,x=null;if(f!==0){if(x=l.value,m!==!0||x===null){let _=p+f*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(x===null||x.length<_)&&(x=new Float32Array(_));for(let y=0,S=p;y!==f;++y,S+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(x,S),x[S+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,x}}var Id=256,Vx=3,Wx=20,$d=256,Kd=16,Xx=3,qx=new N,Yx=new qe,Hr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=qx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,f=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,f===null&&(e.background=l.getClearColor(Yx));let x=new Ur(i,s,h);return x.position.copy(o),x.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,e.background=f,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Id,lo(e))}_fromTexture(e,t){e.mapping===es||e.mapping===_s?this._setSize(e.image.length===0?Id:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=kc(e,!1,!1),i=Math.log2(e)-Vx;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=kc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Zx(),this._integrationMaterial=Jx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Kd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Xx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/($d*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$x());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function Zx(){return kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$d}u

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
	`)}function Jx(){return kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kd}},`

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
	`)}function $x(){return kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wx}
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
	`)}function Kx(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===eo||p===to)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let f=new uo(m.height);return f.fromEquirectangularTexture(n,d),e.set(d,f),d.addEventListener("dispose",c),o(f.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===eo||p===to,f=p===es||p===_s;if(m||f){let x=t.get(d),_=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return i===null&&(i=new Hr(n)),x=m?i.fromEquirectangular(d,x):i.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),x.texture;if(x!==void 0)return x.texture;{let v=d.image;return m&&v&&v.height>0||f&&v&&l(v)?(i===null&&(i=new Hr(n)),x=m?i.fromEquirectangular(d):i.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),d.addEventListener("dispose",h),x.texture):null}}}return d}function o(d,p){return p===eo?d.mapping=es:p===to&&(d.mapping=_s),d}function l(d){let p=0,m=6;for(let f=0;f<m;f++)d[f]!==void 0&&p++;return p===m}function c(d){let p=d.target;p.removeEventListener("dispose",c);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Qx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Si("WebGLRenderer: "+i+" extension not supported."),s}}}function jx(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let x in m.attributes)e.remove(m.attributes[x]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let f=r.get(m);f&&(e.remove(f),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,f){return s[f.id]!==void 0||(f.addEventListener("dispose",o),s[f.id]=new WeakRef(f),a.register(f,f.id,f),t.memory.geometries++),f}function h(m){let f=m.attributes;for(let x in f)e.update(f[x],n.ARRAY_BUFFER)}function u(m){let f=m.index,x=m.attributes.position,_=0;if(x===void 0)return;let v=f!==null?f.count:x.count-1,y=x.count>=65535?Us:Ns,S=new y(Math.ceil(v/3)*6,1),A=S.array;if(f!==null){let g=f.array;_=f.version;for(let E=0,D=0;E<v;E+=3){let C=g[E+0],B=g[E+1],V=g[E+2];A[D++]=C,A[D++]=B,A[D++]=B,A[D++]=V,A[D++]=V,A[D++]=C}}else{_=x.version;for(let g=0,E=0;g<v;g+=3){let D=g+0,C=g+1,B=g+2;A[E++]=D,A[E++]=C,A[E++]=C,A[E++]=B,A[E++]=B,A[E++]=D}}S.version=_;let b=r.get(m);b&&e.remove(b),r.set(m,S)}function d(m){let f=r.get(m);if(f){let x=m.index;x!==null&&f.version<x.version&&u(m)}else u(m);return r.get(m)}function p(){for(let m in s){let f=s[m].deref();f!==void 0&&l(f)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function e_(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,u*a,p),t.update(d,i,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let f=0;for(let x=0;x<p;x++)f+=d[x];t.update(f,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function t_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:pt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function n_(n,e,t){let i=new WeakMap,s=new en;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let D=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;p===!0&&(y=1),m===!0&&(y=2),f===!0&&(y=3);let S=o.attributes.position.count*y,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let b=new Float32Array(S*A*4*u),g=new ya(b,S,A,u);g.type=zn,g.needsUpdate=!0;let E=y*4;for(let C=0;C<u;C++){let B=x[C],V=_[C],H=v[C],X=S*A*4*C;for(let J=0;J<B.count;J++){let se=J*E;p===!0&&(s.fromBufferAttribute(B,J),b[X+se+0]=s.x,b[X+se+1]=s.y,b[X+se+2]=s.z,b[X+se+3]=0),m===!0&&(s.fromBufferAttribute(V,J),b[X+se+4]=s.x,b[X+se+5]=s.y,b[X+se+6]=s.z,b[X+se+7]=0),f===!0&&(s.fromBufferAttribute(H,J),b[X+se+8]=s.x,b[X+se+9]=s.y,b[X+se+10]=s.z,b[X+se+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new me(S,A)},i.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let f=0;f<c.length;f++)p+=c[f];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function i_(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var s_={[Za]:"LINEAR_TONE_MAPPING",[Ja]:"REINHARD_TONE_MAPPING",[$a]:"CINEON_TONE_MAPPING",[Ka]:"ACES_FILMIC_TONE_MAPPING",[ja]:"AGX_TONE_MAPPING",[Gs]:"NEUTRAL_TONE_MAPPING",[Qa]:"CUSTOM_TONE_MAPPING"};function r_(n,e,t,i,s,r){let a=new mn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Wt;h.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _t([0,2,0,0,2,0],2));let u=new Pr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new mt(h,u),p=new zs(-1,1,1,-1,0,1),m=null,f=null,x=!1,_,v=null,y=[],S=!1,A=performance.now();this.setSize=function(b,g){a.setSize(b,g),o!==null&&o.setSize(b,g),l!==null&&l.setSize(b,g);for(let E=0;E<y.length;E++){let D=y[E];D.setSize&&D.setSize(b,g)}},this.setEffects=function(b){y=b,S=y.length>0&&y[0].isRenderPass===!0;let g=a.width,E=a.height;y.length>0&&o===null&&(o=new mn(g,E,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(g,E,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&y.some(C=>C.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Zi(g,E),r===!0&&(c.format=Ci,c.type=Ws)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let C=0;C<y.length;C++){let B=y[C];B.setSize&&B.setSize(g,E),D&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(b,g){if(x||b.toneMapping===Ri&&y.length===0)return!1;if(v=g,g!==null){let E=g.width,D=g.height;(a.width!==E||a.height!==D)&&this.setSize(E,D)}return S===!1&&b.setRenderTarget(a),_=b.toneMapping,b.toneMapping=Ri,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=_,x=!0;let g=performance.now(),E=(g-A)/1e3;A=g;let D=a,C=o;for(let B=0;B<y.length;B++){let V=y[B];V.enabled!==!1&&(V.render(b,C,D,E),V.needsSwap!==!1&&(D=C,C=C===o?l:o))}if(m!==b.outputColorSpace||f!==b.toneMapping){m=b.outputColorSpace,f=b.toneMapping,u.defines={},Ft.getTransfer(m)===Zt&&(u.defines.SRGB_TRANSFER="");let B=s_[f];B&&(u.defines[B]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(v),b.render(d,p),v=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Qd=new _n,jd=new Zi(1,1),ep=new Ia(1),tp=new ya,np=new Al,ip=new Ca,Pd=[],Ld=[],Dd=new Float32Array(16),Nd=new Float32Array(9),Ud=new Float32Array(4);function Gr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Pd[s];if(r===void 0&&(r=new Float32Array(s),Pd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function bn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function En(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Vc(n,e){let t=Ld[e];t===void 0&&(t=new Int32Array(e),Ld[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function a_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function o_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2fv(this.addr,e),En(t,e)}}function l_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;n.uniform3fv(this.addr,e),En(t,e)}}function c_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4fv(this.addr,e),En(t,e)}}function h_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(bn(t,i))return;Ud.set(i),n.uniformMatrix2fv(this.addr,!1,Ud),En(t,i)}}function u_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(bn(t,i))return;Nd.set(i),n.uniformMatrix3fv(this.addr,!1,Nd),En(t,i)}}function f_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(bn(t,i))return;Dd.set(i),n.uniformMatrix4fv(this.addr,!1,Dd),En(t,i)}}function d_(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function p_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2iv(this.addr,e),En(t,e)}}function m_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3iv(this.addr,e),En(t,e)}}function g_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4iv(this.addr,e),En(t,e)}}function x_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function __(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2uiv(this.addr,e),En(t,e)}}function v_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3uiv(this.addr,e),En(t,e)}}function y_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4uiv(this.addr,e),En(t,e)}}function Wc(n){return n.version===0&&(n.compareFunction=nu,n.needsUpdate=!0),n}function M_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Wc(jd):r=Qd,t.setTexture2D(e||r,s)}function S_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||np,s)}function b_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Wc(ep):r=ip,t.setTextureCube(e||r,s)}function E_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||tp,s)}function T_(n){switch(n){case 5126:return a_;case 35664:return o_;case 35665:return l_;case 35666:return c_;case 35674:return h_;case 35675:return u_;case 35676:return f_;case 5124:case 35670:return d_;case 35667:case 35671:return p_;case 35668:case 35672:return m_;case 35669:case 35673:return g_;case 5125:return x_;case 36294:return __;case 36295:return v_;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return M_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return E_}}function w_(n,e){n.uniform1fv(this.addr,e)}function A_(n,e){let t=Gr(e,this.size,2);n.uniform2fv(this.addr,t)}function R_(n,e){let t=Gr(e,this.size,3);n.uniform3fv(this.addr,t)}function C_(n,e){let t=Gr(e,this.size,4);n.uniform4fv(this.addr,t)}function I_(n,e){let t=Gr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function P_(n,e){let t=Gr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function L_(n,e){let t=Gr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function D_(n,e){n.uniform1iv(this.addr,e)}function N_(n,e){n.uniform2iv(this.addr,e)}function U_(n,e){n.uniform3iv(this.addr,e)}function F_(n,e){n.uniform4iv(this.addr,e)}function O_(n,e){n.uniform1uiv(this.addr,e)}function B_(n,e){n.uniform2uiv(this.addr,e)}function z_(n,e){n.uniform3uiv(this.addr,e)}function H_(n,e){n.uniform4uiv(this.addr,e)}function k_(n,e,t){let i=this.cache,s=e.length,r=Vc(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Wc(jd):a=Qd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function G_(n,e,t){let i=this.cache,s=e.length,r=Vc(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||np,r[a])}function V_(n,e,t){let i=this.cache,s=e.length,r=Vc(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Wc(ep):a=ip;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function W_(n,e,t){let i=this.cache,s=e.length,r=Vc(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||tp,r[a])}function X_(n){switch(n){case 5126:return w_;case 35664:return A_;case 35665:return R_;case 35666:return C_;case 35674:return I_;case 35675:return P_;case 35676:return L_;case 5124:case 35670:return D_;case 35667:case 35671:return N_;case 35668:case 35672:return U_;case 35669:case 35673:return F_;case 5125:return O_;case 36294:return B_;case 36295:return z_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return k_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return W_}}var gu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=T_(t.type)}},xu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=X_(t.type)}},_u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},du=/(\w+)(\])?(\[|\.)?/g;function Fd(n,e){n.seq.push(e),n.map[e.id]=e}function q_(n,e,t){let i=n.name,s=i.length;for(du.lastIndex=0;;){let r=du.exec(i),a=du.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Fd(t,c===void 0?new gu(o,n,e):new xu(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new _u(o),Fd(t,u)),t=u}}}var zr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);q_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Od(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Y_=37297,Z_=0;function J_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Bd=new St;function $_(n){Ft._getMatrix(Bd,Ft.workingColorSpace,n);let e=`mat3( ${Bd.elements.map(t=>t.toFixed(4))} )`;switch(Ft.getTransfer(n)){case xa:return[e,"LinearTransferOETF"];case Zt:return[e,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function zd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+J_(n.getShaderSource(e),o)}else return r}function K_(n,e){let t=$_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Q_={[Za]:"Linear",[Ja]:"Reinhard",[$a]:"Cineon",[Ka]:"ACESFilmic",[ja]:"AgX",[Gs]:"Neutral",[Qa]:"Custom"};function j_(n,e){let t=Q_[e];return t===void 0?(ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zc=new N;function ev(){Ft.getLuminanceCoefficients(zc);let n=zc.x.toFixed(4),e=zc.y.toFixed(4),t=zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function nv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function iv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ho(n){return n!==""}function Hd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function kd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(n){return n.replace(sv,rv)}function rv(n,e){let t=Lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vu(t)}var av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gd(n){return n.replace(av,ov)}function ov(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var lv={[Hs]:"SHADOWMAP_TYPE_PCF",[Fr]:"SHADOWMAP_TYPE_VSM"};function cv(n){return lv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hv={[_s]:"ENVMAP_MODE_REFRACTION"};function uv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":hv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fv={[Xh]:"ENVMAP_BLENDING_MULTIPLY",[sd]:"ENVMAP_BLENDING_MIX",[rd]:"ENVMAP_BLENDING_ADD"};function dv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":fv[n.combine]||"ENVMAP_BLENDING_NONE"}function pv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=cv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=uv(t),u=dv(t),d=tv(t),p=nv(r),m=s.createProgram(),f,x,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ho).join(`
`),f.length>0&&(f+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ho).join(`
`),x.length>0&&(x+=`
`)):(f=[Vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),x=[Vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ri?"#define TONE_MAPPING":"",t.toneMapping!==Ri?Lt.tonemapping_pars_fragment:"",t.toneMapping!==Ri?j_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,K_("linearToOutputTexel",t.outputColorSpace),ev(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ho).join(`
`)),a=vu(a),a=Hd(a,t),a=kd(a,t),o=vu(o),o=Hd(o,t),o=kd(o,t),a=Gd(a),o=Gd(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,f=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,x=["#define varying in",t.glslVersion===su?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let v=_+f+a,y=_+x+o,S=Od(s,s.VERTEX_SHADER,v),A=Od(s,s.FRAGMENT_SHADER,y);s.attachShader(m,S),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(C){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(m)||"",V=s.getShaderInfoLog(S)||"",H=s.getShaderInfoLog(A)||"",X=B.trim(),J=V.trim(),se=H.trim(),K=!0,de=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,S,A);else{let ne=zd(s,S,"vertex"),ue=zd(s,A,"fragment");pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+X+`
`+ne+`
`+ue)}else X!==""?ft("WebGLProgram: Program Info Log:",X):(J===""||se==="")&&(de=!1);de&&(C.diagnostics={runnable:K,programLog:X,vertexShader:{log:J,prefix:f},fragmentShader:{log:se,prefix:x}})}s.deleteShader(S),s.deleteShader(A),g=new zr(s,m),E=iv(s,m)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,Y_)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Z_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=A,this}var mv=0,yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Mu(e),t.set(e,i)),i}},Mu=class{constructor(e){this.id=mv++,this.code=e,this.usedTimes=0}};function gv(n){return n===vs||n===ao||n===oo}function xv(n,e,t,i,s,r){let a=new Ma,o=new yu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,E,D,C,B,V){let H=C.fog,X=B.geometry,J=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,se=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,K=e.get(g.envMap||J,se),de=d[g.type],ne=i.precision;g.precision!==null&&(ne=i.getMaxPrecision(g.precision),ne!==g.precision&&ft("WebGLProgram.getParameters:",g.precision,"not supported, using",ne,"instead."));let ue=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ne=ue!==void 0?ue.length:0,Ve=0;X.morphAttributes.position!==void 0&&(Ve=1),X.morphAttributes.normal!==void 0&&(Ve=2),X.morphAttributes.color!==void 0&&(Ve=3);let ut,ie,Ie,Ge;if(de){let Ue=Pi[de];ut=Ue.vertexShader,ie=Ue.fragmentShader}else{ut=g.vertexShader,ie=g.fragmentShader;let Ue=o.getVertexShaderStage(g),wt=o.getFragmentShaderStage(g);o.update(g,Ue,wt),Ie=Ue.id,Ge=wt.id}let He=n.getRenderTarget(),oe=n.state.buffers.depth.getReversed(),it=B.isInstancedMesh===!0,ht=B.isBatchedMesh===!0,Se=!!g.map,Qe=!!g.matcap,vt=!!K,ce=vt&&K.isPMREMTexture===!0,ve=!!g.aoMap,be=!!g.lightMap,Ye=!!g.bumpMap&&g.wireframe===!1,ze=!!g.normalMap,bt=!!g.displacementMap,at=!!g.emissiveMap,Dt=!!g.metalnessMap,Nt=!!g.roughnessMap,kt=g.anisotropy>0,z=g.clearcoat>0,cn=g.diffuseRoughness>0,Ke=g.dispersion>0,ot=g.retroreflectivity>0,ge=g.iridescence>0,Ut=g.sheen>0,je=g.transmission>0,gt=kt&&!!g.anisotropyMap,R=z&&!!g.clearcoatMap,w=z&&!!g.clearcoatNormalMap,Q=z&&!!g.clearcoatRoughnessMap,xe=cn&&!!g.diffuseRoughnessMap,he=ge&&!!g.iridescenceMap,Pe=ge&&!!g.iridescenceThicknessMap,Oe=Ut&&!!g.sheenColorMap,ae=Ut&&!!g.sheenRoughnessMap,le=!!g.specularMap,Re=!!g.specularColorMap,Je=!!g.specularIntensityMap,U=je&&!!g.transmissionMap,re=je&&!!g.thicknessMap,ye=!!g.gradientMap,Ee=!!g.alphaMap,Be=g.alphaTest>0,Le=!!g.alphaHash,dt=!!g.extensions,Me=Ri;g.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(Me=n.toneMapping);let Tt=ce?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,tt={shaderID:de,shaderType:g.type,shaderName:g.name,vertexShader:ut,fragmentShader:ie,defines:g.defines,customVertexShaderID:Ie,customFragmentShaderID:Ge,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:ne,batching:ht,batchingColor:ht&&B._colorsTexture!==null,instancing:it,instancingColor:it&&B.instanceColor!==null,instancingMorph:it&&B.morphTexture!==null,outputColorSpace:He===null?n.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:Ft.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Se,matcap:Qe,envMap:vt,envMapMode:vt&&K.mapping,envMapPMREM:ce,envMapMaxLod:ce?Tt.length-1:null,envMapSize:ce?Tt[0].width:null,aoMap:ve,lightMap:be,bumpMap:Ye,normalMap:ze,displacementMap:bt,emissiveMap:at,normalMapObjectSpace:ze&&g.normalMapType===ld,normalMapTangentSpace:ze&&g.normalMapType===Uc,packedNormalMap:ze&&g.normalMapType===Uc&&gv(g.normalMap.format),metalnessMap:Dt,roughnessMap:Nt,anisotropy:kt,anisotropyMap:gt,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:Q,diffuseRoughness:cn,diffuseRoughnessMap:xe,dispersion:Ke,retroreflection:ot,iridescence:ge,iridescenceMap:he,iridescenceThicknessMap:Pe,sheen:Ut,sheenColorMap:Oe,sheenRoughnessMap:ae,specularMap:le,specularColorMap:Re,specularIntensityMap:Je,transmission:je,transmissionMap:U,thicknessMap:re,gradientMap:ye,opaque:g.transparent===!1&&g.blending===Or&&g.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Be,alphaHash:Le,combine:g.combine,mapUv:Se&&p(g.map.channel),aoMapUv:ve&&p(g.aoMap.channel),lightMapUv:be&&p(g.lightMap.channel),bumpMapUv:Ye&&p(g.bumpMap.channel),normalMapUv:ze&&p(g.normalMap.channel),displacementMapUv:bt&&p(g.displacementMap.channel),emissiveMapUv:at&&p(g.emissiveMap.channel),metalnessMapUv:Dt&&p(g.metalnessMap.channel),roughnessMapUv:Nt&&p(g.roughnessMap.channel),anisotropyMapUv:gt&&p(g.anisotropyMap.channel),clearcoatMapUv:R&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:he&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:ae&&p(g.sheenRoughnessMap.channel),specularMapUv:le&&p(g.specularMap.channel),specularColorMapUv:Re&&p(g.specularColorMap.channel),specularIntensityMapUv:Je&&p(g.specularIntensityMap.channel),transmissionMapUv:U&&p(g.transmissionMap.channel),thicknessMapUv:re&&p(g.thicknessMap.channel),alphaMapUv:Ee&&p(g.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ze||kt),vertexNormals:!!X.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!X.attributes.uv&&(Se||Ee),fog:!!H,useFog:g.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||X.attributes.normal===void 0&&ze===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:oe,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:Ve,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Me,decodeVideoTexture:Se&&g.map.isVideoTexture===!0&&Ft.getTransfer(g.map.colorSpace)===Zt,decodeVideoTextureEmissive:at&&g.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(g.emissiveMap.colorSpace)===Zt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===$t,flipSided:g.side===Tn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:dt&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&g.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return tt.vertexUv1s=l.has(1),tt.vertexUv2s=l.has(2),tt.vertexUv3s=l.has(3),l.clear(),tt}function f(g){let E=[];if(g.shaderID?E.push(g.shaderID):(E.push(g.customVertexShaderID),E.push(g.customFragmentShaderID)),g.defines!==void 0)for(let D in g.defines)E.push(D),E.push(g.defines[D]);return g.isRawShaderMaterial===!1&&(x(E,g),_(E,g)),E.push(g.customProgramCacheKey),E.join()}function x(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapPMREM),g.push(E.envMapMaxLod),g.push(E.envMapSize),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.diffuseRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.numSunLights),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numSunLightShadows),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbeGrids),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)}function _(g,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let E=d[g.type],D;if(E){let C=Pi[E];D=is.clone(C.uniforms)}else D=g.uniforms;return D}function y(g,E){let D=h.get(E);return D!==void 0?++D.usedTimes:(D=new pv(n,E,g,s),c.push(D),h.set(E,D)),D}function S(g){if(--g.usedTimes===0){let E=c.indexOf(g);c[E]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:y,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:b}}function _v(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function vv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Wd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Xd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,m,f,x,_){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:p,material:m,materialVariant:a(d),groupOrder:f,renderOrder:d.renderOrder,z:x,group:_},n[e]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=m,v.materialVariant=a(d),v.groupOrder=f,v.renderOrder=d.renderOrder,v.z=x,v.group=_),e++,v}function l(d,p,m,f,x,_,v){v.reversedDepth===!0&&(x=-x);let y=o(d,p,m,f,x,_);m.transmission>0?i.push(y):m.transparent===!0?s.push(y):t.push(y)}function c(d,p,m,f,x,_){let v=o(d,p,m,f,x,_);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,p){t.length>1&&t.sort(d||vv),i.length>1&&i.sort(p||Wd),s.length>1&&s.sort(p||Wd)}function u(){for(let d=e,p=n.length;d<p;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function yv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Xd,n.set(i,[a])):s>=r.length?(a=new Xd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Mv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new qe};break;case"SpotLight":t={position:new N,direction:new N,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function Sv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var bv=0;function Ev(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Tv(n){let e=new Mv,t=Sv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new qt,a=new qt;function o(c){let h=0,u=0,d=0,p=0,m=0,f=0,x=0,_=0,v=0,y=0,S=0,A=0,b=0,g=0,E=0,D=0;c.sort(Ev);for(let B=0,V=c.length;B<V;B++){let H=c[B],X=H.color,J=H.intensity,se=H.distance,K=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===vs?K=H.shadow.map.texture:K=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)h+=X.r*J,u+=X.g*J,d+=X.b*J;else if(H.isSunLight){let de=e.get(H);if(de.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let ne=H.shadow,ue=t.get(H);ue.shadowIntensity=ne.intensity,ue.shadowBias=ne.bias,ue.shadowNormalBias=ne.normalBias,ue.shadowRadius=ne.radius,ue.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),i.sunShadow[m]=ue,i.sunShadowMap[m]=K;let Ne=ne.getViewportCount();for(let Ve=0;Ve<Ne;Ve++)i.sunShadowMatrix[f+Ve]=ne.getMatrix(Ve),i.sunShadowCascade[f+Ve]=ne._cascadeData[Ve];f+=Ne,m++}i.sun[p]=de,p++}else if(H.isDirectionalLight){let de=e.get(H);if(de.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let ne=H.shadow,ue=t.get(H);ue.shadowIntensity=ne.intensity,ue.shadowBias=ne.bias,ue.shadowNormalBias=ne.normalBias,ue.shadowRadius=ne.radius,ue.shadowMapSize=ne.mapSize,i.directionalShadow[x]=ue,i.directionalShadowMap[x]=K,i.directionalShadowMatrix[x]=H.shadow.matrix,A++}i.directional[x]=de,x++}else if(H.isSpotLight){let de=e.get(H);de.position.setFromMatrixPosition(H.matrixWorld),de.color.copy(X).multiplyScalar(J),de.distance=se,de.coneCos=Math.cos(H.angle),de.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),de.decay=H.decay,i.spot[v]=de;let ne=H.shadow;if(H.map&&(i.spotLightMap[E]=H.map,E++,ne.updateMatrices(H),H.castShadow&&D++),i.spotLightMatrix[v]=ne.matrix,H.castShadow){let ue=t.get(H);ue.shadowIntensity=ne.intensity,ue.shadowBias=ne.bias,ue.shadowNormalBias=ne.normalBias,ue.shadowRadius=ne.radius,ue.shadowMapSize=ne.mapSize,i.spotShadow[v]=ue,i.spotShadowMap[v]=K,g++}v++}else if(H.isRectAreaLight){let de=e.get(H);de.color.copy(X).multiplyScalar(J),de.halfWidth.set(H.width*.5,0,0),de.halfHeight.set(0,H.height*.5,0),i.rectArea[y]=de,y++}else if(H.isPointLight){let de=e.get(H);if(de.color.copy(H.color).multiplyScalar(H.intensity),de.distance=H.distance,de.decay=H.decay,H.castShadow){let ne=H.shadow,ue=t.get(H);ue.shadowIntensity=ne.intensity,ue.shadowBias=ne.bias,ue.shadowNormalBias=ne.normalBias,ue.shadowRadius=ne.radius,ue.shadowMapSize=ne.mapSize,ue.shadowCameraNear=ne.camera.near,ue.shadowCameraFar=ne.camera.far,i.pointShadow[_]=ue,i.pointShadowMap[_]=K,i.pointShadowMatrix[_]=H.shadow.matrix,b++}i.point[_]=de,_++}else if(H.isHemisphereLight){let de=e.get(H);de.skyColor.copy(H.color).multiplyScalar(J),de.groundColor.copy(H.groundColor).multiplyScalar(J),i.hemi[S]=de,S++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Xe.LTC_FLOAT_1,i.rectAreaLTC2=Xe.LTC_FLOAT_2):(i.rectAreaLTC1=Xe.LTC_HALF_1,i.rectAreaLTC2=Xe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.sunLength!==p||C.directionalLength!==x||C.pointLength!==_||C.spotLength!==v||C.rectAreaLength!==y||C.hemiLength!==S||C.numSunShadows!==m||C.numDirectionalShadows!==A||C.numPointShadows!==b||C.numSpotShadows!==g||C.numSpotMaps!==E)&&(i.sun.length=p,i.directional.length=x,i.spot.length=v,i.rectArea.length=y,i.point.length=_,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=f,i.sunShadowCascade.length=f,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+E-D,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=D,C.sunLength=p,C.directionalLength=x,C.pointLength=_,C.spotLength=v,C.rectAreaLength=y,C.hemiLength=S,C.numSunShadows=m,C.numDirectionalShadows=A,C.numPointShadows=b,C.numSpotShadows=g,C.numSpotMaps=E,i.version=bv++)}function l(c,h){let u=0,d=0,p=0,m=0,f=0,x=0,_=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let S=c[v];if(S.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(_),u++}else if(S.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(_),d++}else if(S.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(_),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(_),m++}else if(S.isRectAreaLight){let A=i.rectArea[f];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(_),a.identity(),r.copy(S.matrixWorld),r.premultiply(_),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),f++}else if(S.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(_),p++}else if(S.isHemisphereLight){let A=i.hemi[x];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(_),x++}}}return{setup:o,setupView:l,state:i}}function qd(n){let e=new Tv(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function wv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new qd(n),e.set(s,[o])):r>=a.length?(o=new qd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rv=`uniform sampler2D shadow_pass;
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
}`,Cv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Iv=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Yd=new qt,co=new N,pu=new N;function Pv(n,e,t){let i=new us,s=new me,r=new me,a=new en,o=new Bl,l=new zl,c={},h=t.maxTextureSize,u={[xs]:Tn,[Tn]:xs,[$t]:$t},d=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:Av,fragmentShader:Rv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Wt;m.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let f=new mt(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hs;let _=this.type;this.render=function(b,g,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;this.type===zf&&(ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hs);let D=n.getRenderTarget(),C=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),V=n.state;V.setBlending(ji),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let H=_!==this.type;H&&g.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(J=>J.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,J=b.length;X<J;X++){let se=b[X],K=se.shadow;if(K===void 0){ft("WebGLShadowMap:",se,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let de=K.getFrameExtents();s.multiply(de),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/de.x),s.x=r.x*de.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/de.y),s.y=r.y*de.y,K.mapSize.y=r.y));let ne=n.state.buffers.depth.getReversed();if(K.camera._reversedDepth=ne,K.map===null||H===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Fr){if(se.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new mn(s.x,s.y,{format:vs,type:Mn,minFilter:On,magFilter:On,generateMipmaps:!1}),K.map.texture.name=se.name+".shadowMap",K.map.depthTexture=new Zi(s.x,s.y,zn),K.map.depthTexture.name=se.name+".shadowMapDepth",K.map.depthTexture.format=bi,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=dn,K.map.depthTexture.magFilter=dn}else se.isPointLight?(K.map=new uo(s.x),K.map.depthTexture=new Ia(s.x,gi)):(K.map=new mn(s.x,s.y),K.map.depthTexture=new Zi(s.x,s.y,gi)),K.map.depthTexture.name=se.name+".shadowMap",K.map.depthTexture.format=bi,this.type===Hs?(K.map.depthTexture.compareFunction=ne?tu:eu,K.map.depthTexture.minFilter=On,K.map.depthTexture.magFilter=On):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=dn,K.map.depthTexture.magFilter=dn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let ue=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();se.isPointLight!==!0&&K.updateMatrices(se,E);let Ne=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:E.layers;for(let Ve=0;Ve<ue;Ve++){let ut=K.getCamera(Ve);if(se.isPointLight){let ie=K.camera,Ie=K.matrix,Ge=se.distance||ie.far;Ge!==ie.far&&(ie.far=Ge,ie.updateProjectionMatrix()),co.setFromMatrixPosition(se.matrixWorld),ie.position.copy(co),pu.copy(ie.position),pu.add(Cv[Ve]),ie.up.copy(Iv[Ve]),ie.lookAt(pu),ie.updateMatrixWorld(),Ie.makeTranslation(-co.x,-co.y,-co.z),Yd.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Yd,ie.coordinateSystem,ie.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)n.setRenderTarget(K.map,Ve),n.clear();else{Ve===0&&(n.setRenderTarget(K.map),n.clear());let ie=K.getViewport(Ve);a.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),V.viewport(a)}i=K.getFrustum(Ve),S(g,E,ut,se,Ne,this.type)}K.isPointLightShadow!==!0&&this.type===Fr&&v(K,E),K.needsUpdate=!1}_=this.type,x.needsUpdate=!1,n.setRenderTarget(D,C,B)};function v(b,g){let E=e.update(f);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new mn(s.x,s.y,{format:vs,type:Mn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(g,null,E,d,f,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(g,null,E,p,f,null)}function y(b,g,E,D){let C=null,B=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(B!==void 0)C=B;else if(C=E.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let V=C.uuid,H=g.uuid,X=c[V];X===void 0&&(X={},c[V]=X);let J=X[H];J===void 0&&(J=C.clone(),X[H]=J,g.addEventListener("dispose",A)),C=J}if(C.visible=g.visible,C.wireframe=g.wireframe,D===Fr?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:u[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let V=n.properties.get(C);V.light=E}return C}function S(b,g,E,D,C,B){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&B===Fr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let X=e.update(b),J=b.material;if(Array.isArray(J)){let se=X.groups;for(let K=0,de=se.length;K<de;K++){let ne=se[K],ue=J[ne.materialIndex];if(ue&&ue.visible){let Ne=y(b,ue,D,B);b.onBeforeShadow(n,b,g,E,X,Ne,ne),n.renderBufferDirect(E,null,X,Ne,b,ne),b.onAfterShadow(n,b,g,E,X,Ne,ne)}}}else if(J.visible){let se=y(b,J,D,B);b.onBeforeShadow(n,b,g,E,X,se,null),n.renderBufferDirect(E,null,X,se,b,null),b.onAfterShadow(n,b,g,E,X,se,null)}}let H=b.children;for(let X=0,J=H.length;X<J;X++)S(H[X],g,E,D,C,B)}function A(b){b.target.removeEventListener("dispose",A);for(let E in c){let D=c[E],C=b.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function Lv(n,e){function t(){let U=!1,re=new en,ye=null,Ee=new en(0,0,0,0);return{setMask:function(Be){ye!==Be&&!U&&(n.colorMask(Be,Be,Be,Be),ye=Be)},setLocked:function(Be){U=Be},setClear:function(Be,Le,dt,Me,Tt){Tt===!0&&(Be*=Me,Le*=Me,dt*=Me),re.set(Be,Le,dt,Me),Ee.equals(re)===!1&&(n.clearColor(Be,Le,dt,Me),Ee.copy(re))},reset:function(){U=!1,ye=null,Ee.set(-1,0,0,0)}}}function i(){let U=!1,re=!1,ye=null,Ee=null,Be=null;return{setReversed:function(Le){if(re!==Le){let dt=e.get("EXT_clip_control");Le?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT),re=Le;let Me=Be;Be=null,this.setClear(Me)}},getReversed:function(){return re},setTest:function(Le){Le?oe(n.DEPTH_TEST):it(n.DEPTH_TEST)},setMask:function(Le){ye!==Le&&!U&&(n.depthMask(Le),ye=Le)},setFunc:function(Le){if(re&&(Le=_d[Le]),Ee!==Le){switch(Le){case gl:n.depthFunc(n.NEVER);break;case xl:n.depthFunc(n.ALWAYS);break;case _l:n.depthFunc(n.LESS);break;case xr:n.depthFunc(n.LEQUAL);break;case vl:n.depthFunc(n.EQUAL);break;case yl:n.depthFunc(n.GEQUAL);break;case Ml:n.depthFunc(n.GREATER);break;case Sl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ee=Le}},setLocked:function(Le){U=Le},setClear:function(Le){Be!==Le&&(Be=Le,re&&(Le=1-Le),n.clearDepth(Le))},reset:function(){U=!1,ye=null,Ee=null,Be=null,re=!1}}}function s(){let U=!1,re=null,ye=null,Ee=null,Be=null,Le=null,dt=null,Me=null,Tt=null;return{setTest:function(tt){U||(tt?oe(n.STENCIL_TEST):it(n.STENCIL_TEST))},setMask:function(tt){re!==tt&&!U&&(n.stencilMask(tt),re=tt)},setFunc:function(tt,Ue,wt){(ye!==tt||Ee!==Ue||Be!==wt)&&(n.stencilFunc(tt,Ue,wt),ye=tt,Ee=Ue,Be=wt)},setOp:function(tt,Ue,wt){(Le!==tt||dt!==Ue||Me!==wt)&&(n.stencilOp(tt,Ue,wt),Le=tt,dt=Ue,Me=wt)},setLocked:function(tt){U=tt},setClear:function(tt){Tt!==tt&&(n.clearStencil(tt),Tt=tt)},reset:function(){U=!1,re=null,ye=null,Ee=null,Be=null,Le=null,dt=null,Me=null,Tt=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,m=[],f=null,x=!1,_=null,v=null,y=null,S=null,A=null,b=null,g=null,E=new qe(0,0,0),D=0,C=!1,B=null,V=null,H=null,X=null,J=null,se=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,de=0,ne=n.getParameter(n.VERSION);ne.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(ne)[1]),K=de>=1):ne.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),K=de>=2);let ue=null,Ne={},Ve=n.getParameter(n.SCISSOR_BOX),ut=n.getParameter(n.VIEWPORT),ie=new en().fromArray(Ve),Ie=new en().fromArray(ut);function Ge(U,re,ye,Ee){let Be=new Uint8Array(4),Le=n.createTexture();n.bindTexture(U,Le),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let dt=0;dt<ye;dt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,Ee,0,n.RGBA,n.UNSIGNED_BYTE,Be):n.texImage2D(re+dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Be);return Le}let He={};He[n.TEXTURE_2D]=Ge(n.TEXTURE_2D,n.TEXTURE_2D,1),He[n.TEXTURE_CUBE_MAP]=Ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[n.TEXTURE_2D_ARRAY]=Ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),He[n.TEXTURE_3D]=Ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(n.DEPTH_TEST),a.setFunc(xr),ze(!1),bt(Hh),oe(n.CULL_FACE),be(ji);function oe(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function it(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function ht(U,re){return U===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===re&&d[n.READ_FRAMEBUFFER]===re?!1:(n.bindFramebuffer(n.FRAMEBUFFER,re),d[n.DRAW_FRAMEBUFFER]=re,d[n.READ_FRAMEBUFFER]=re,!0):d[U]===re?!1:(n.bindFramebuffer(U,re),d[U]=re,!0)}function Se(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),d[U]||null}function Qe(U,re){let ye=m,Ee=!1;if(U){ye=p.get(re),ye===void 0&&(ye=[],p.set(re,ye));let Be=U.textures;if(ye.length!==Be.length||ye[0]!==n.COLOR_ATTACHMENT0){for(let Le=0,dt=Be.length;Le<dt;Le++)ye[Le]=n.COLOR_ATTACHMENT0+Le;ye.length=Be.length,Ee=!0}}else ye[0]!==n.BACK&&(ye[0]=n.BACK,Ee=!0);Ee&&n.drawBuffers(ye)}function vt(U){return f!==U?(n.useProgram(U),f=U,!0):!1}let ce={[ks]:n.FUNC_ADD,[kf]:n.FUNC_SUBTRACT,[Gf]:n.FUNC_REVERSE_SUBTRACT};ce[Vf]=n.MIN,ce[Wf]=n.MAX;let ve={[Xf]:n.ZERO,[qf]:n.ONE,[Yf]:n.SRC_COLOR,[Vh]:n.SRC_ALPHA,[jf]:n.SRC_ALPHA_SATURATE,[Kf]:n.DST_COLOR,[Jf]:n.DST_ALPHA,[Zf]:n.ONE_MINUS_SRC_COLOR,[Wh]:n.ONE_MINUS_SRC_ALPHA,[Qf]:n.ONE_MINUS_DST_COLOR,[$f]:n.ONE_MINUS_DST_ALPHA,[ed]:n.CONSTANT_COLOR,[td]:n.ONE_MINUS_CONSTANT_COLOR,[nd]:n.CONSTANT_ALPHA,[id]:n.ONE_MINUS_CONSTANT_ALPHA};function be(U,re,ye,Ee,Be,Le,dt,Me,Tt,tt){if(U===ji){x===!0&&(it(n.BLEND),x=!1);return}if(x===!1&&(oe(n.BLEND),x=!0),U!==Hf){if(U!==_||tt!==C){if((v!==ks||A!==ks)&&(n.blendEquation(n.FUNC_ADD),v=ks,A=ks),tt)switch(U){case Or:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wn:n.blendFunc(n.ONE,n.ONE);break;case kh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:pt("WebGLState: Invalid blending: ",U);break}else switch(U){case Or:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case kh:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gh:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",U);break}y=null,S=null,b=null,g=null,E.set(0,0,0),D=0,_=U,C=tt}return}Be=Be||re,Le=Le||ye,dt=dt||Ee,(re!==v||Be!==A)&&(n.blendEquationSeparate(ce[re],ce[Be]),v=re,A=Be),(ye!==y||Ee!==S||Le!==b||dt!==g)&&(n.blendFuncSeparate(ve[ye],ve[Ee],ve[Le],ve[dt]),y=ye,S=Ee,b=Le,g=dt),(Me.equals(E)===!1||Tt!==D)&&(n.blendColor(Me.r,Me.g,Me.b,Tt),E.copy(Me),D=Tt),_=U,C=!1}function Ye(U,re){U.side===$t?it(n.CULL_FACE):oe(n.CULL_FACE);let ye=U.side===Tn;re&&(ye=!ye),ze(ye),U.blending===Or&&U.transparent===!1?be(ji):be(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Ee=U.stencilWrite;o.setTest(Ee),Ee&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Dt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?oe(n.SAMPLE_ALPHA_TO_COVERAGE):it(n.SAMPLE_ALPHA_TO_COVERAGE)}function ze(U){B!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),B=U)}function bt(U){U!==Of?(oe(n.CULL_FACE),U!==V&&(U===Hh?n.cullFace(n.BACK):U===Bf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):it(n.CULL_FACE),V=U}function at(U){U!==H&&(K&&n.lineWidth(U),H=U)}function Dt(U,re,ye){U?(oe(n.POLYGON_OFFSET_FILL),(X!==re||J!==ye)&&(X=re,J=ye,a.getReversed()&&(re=-re,ye=-ye),n.polygonOffset(re,ye))):it(n.POLYGON_OFFSET_FILL)}function Nt(U){U?oe(n.SCISSOR_TEST):it(n.SCISSOR_TEST)}function kt(U){U===void 0&&(U=n.TEXTURE0+se-1),ue!==U&&(n.activeTexture(U),ue=U)}function z(U,re,ye){ye===void 0&&(ue===null?ye=n.TEXTURE0+se-1:ye=ue);let Ee=Ne[ye];Ee===void 0&&(Ee={type:void 0,texture:void 0},Ne[ye]=Ee),(Ee.type!==U||Ee.texture!==re)&&(ue!==ye&&(n.activeTexture(ye),ue=ye),n.bindTexture(U,re||He[U]),Ee.type=U,Ee.texture=re)}function cn(){let U=Ne[ue];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ke(){try{n.compressedTexImage2D(...arguments)}catch(U){pt("WebGLState:",U)}}function ot(){try{n.compressedTexImage3D(...arguments)}catch(U){pt("WebGLState:",U)}}function ge(){try{n.texSubImage2D(...arguments)}catch(U){pt("WebGLState:",U)}}function Ut(){try{n.texSubImage3D(...arguments)}catch(U){pt("WebGLState:",U)}}function je(){try{n.compressedTexSubImage2D(...arguments)}catch(U){pt("WebGLState:",U)}}function gt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){pt("WebGLState:",U)}}function R(){try{n.texStorage2D(...arguments)}catch(U){pt("WebGLState:",U)}}function w(){try{n.texStorage3D(...arguments)}catch(U){pt("WebGLState:",U)}}function Q(){try{n.texImage2D(...arguments)}catch(U){pt("WebGLState:",U)}}function xe(){try{n.texImage3D(...arguments)}catch(U){pt("WebGLState:",U)}}function he(U){return u[U]!==void 0?u[U]:n.getParameter(U)}function Pe(U,re){u[U]!==re&&(n.pixelStorei(U,re),u[U]=re)}function Oe(U){ie.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),ie.copy(U))}function ae(U){Ie.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Ie.copy(U))}function le(U,re){let ye=c.get(re);ye===void 0&&(ye=new WeakMap,c.set(re,ye));let Ee=ye.get(U);Ee===void 0&&(Ee=n.getUniformBlockIndex(re,U.name),n.uniformBlockBinding(re,Ee,Ee),ye.set(U,Ee))}function Re(U,re,ye){let Be=c.get(re).get(U);l[Be]!==ye&&(n.bindBufferBase(n.UNIFORM_BUFFER,Be,ye),l[Be]=ye)}function Je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},ue=null,Ne={},d={},l={},p=new WeakMap,m=[],f=null,x=!1,_=null,v=null,y=null,S=null,A=null,b=null,g=null,E=new qe(0,0,0),D=0,C=!1,B=null,V=null,H=null,X=null,J=null,ie.set(0,0,n.canvas.width,n.canvas.height),Ie.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:it,bindFramebuffer:ht,getBoundFramebuffer:Se,drawBuffers:Qe,useProgram:vt,setBlending:be,setMaterial:Ye,setFlipSided:ze,setCullFace:bt,setLineWidth:at,setPolygonOffset:Dt,setScissorTest:Nt,activeTexture:kt,bindTexture:z,unbindTexture:cn,compressedTexImage2D:Ke,compressedTexImage3D:ot,texImage2D:Q,texImage3D:xe,pixelStorei:Pe,getParameter:he,updateUBOMapping:le,uniformBlockBinding:Re,texStorage2D:R,texStorage3D:w,texSubImage2D:ge,texSubImage3D:Ut,compressedTexSubImage2D:je,compressedTexSubImage3D:gt,scissor:Oe,viewport:ae,reset:Je}}function Dv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,u=new Set,d,p=new WeakMap,m=new Set,f=new FinalizationRegistry(R=>m.delete(R)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,w){return x?new OffscreenCanvas(R,w):_a("canvas")}function v(R,w,Q){let xe=1,he=gt(R);if((he.width>Q||he.height>Q)&&(xe=Q/Math.max(he.width,he.height)),xe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Pe=Math.floor(xe*he.width),Oe=Math.floor(xe*he.height);d===void 0&&(d=_(Pe,Oe));let ae=w?_(Pe,Oe):d;return ae.width=Pe,ae.height=Oe,ae.getContext("2d").drawImage(R,0,0,Pe,Oe),ft("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Pe+"x"+Oe+")."),ae}else return"data"in R&&ft("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),R;return R}function y(R){return R.type===zn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){n.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(R,w,Q,xe,he,Pe=!1){if(R!==null){if(n[R]!==void 0)return n[R];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Oe;xe&&(Oe=e.get("EXT_texture_norm16"),Oe||ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=w;if(w===n.RED&&(Q===n.FLOAT&&(ae=n.R32F),Q===n.HALF_FLOAT&&(ae=n.R16F),Q===n.UNSIGNED_BYTE&&(ae=n.R8),Q===n.UNSIGNED_SHORT&&Oe&&(ae=Oe.R16_EXT),Q===n.SHORT&&Oe&&(ae=Oe.R16_SNORM_EXT)),w===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ae=n.R8UI),Q===n.UNSIGNED_SHORT&&(ae=n.R16UI),Q===n.UNSIGNED_INT&&(ae=n.R32UI),Q===n.BYTE&&(ae=n.R8I),Q===n.SHORT&&(ae=n.R16I),Q===n.INT&&(ae=n.R32I)),w===n.RG&&(Q===n.FLOAT&&(ae=n.RG32F),Q===n.HALF_FLOAT&&(ae=n.RG16F),Q===n.UNSIGNED_BYTE&&(ae=n.RG8),Q===n.UNSIGNED_SHORT&&Oe&&(ae=Oe.RG16_EXT),Q===n.SHORT&&Oe&&(ae=Oe.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ae=n.RG8UI),Q===n.UNSIGNED_SHORT&&(ae=n.RG16UI),Q===n.UNSIGNED_INT&&(ae=n.RG32UI),Q===n.BYTE&&(ae=n.RG8I),Q===n.SHORT&&(ae=n.RG16I),Q===n.INT&&(ae=n.RG32I)),w===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),Q===n.UNSIGNED_INT&&(ae=n.RGB32UI),Q===n.BYTE&&(ae=n.RGB8I),Q===n.SHORT&&(ae=n.RGB16I),Q===n.INT&&(ae=n.RGB32I)),w===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),Q===n.UNSIGNED_INT&&(ae=n.RGBA32UI),Q===n.BYTE&&(ae=n.RGBA8I),Q===n.SHORT&&(ae=n.RGBA16I),Q===n.INT&&(ae=n.RGBA32I)),w===n.RGB&&(Q===n.UNSIGNED_SHORT&&Oe&&(ae=Oe.RGB16_EXT),Q===n.SHORT&&Oe&&(ae=Oe.RGB16_SNORM_EXT),Q===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(ae=n.R11F_G11F_B10F)),w===n.RGBA){let le=Pe?xa:Ft.getTransfer(he);Q===n.FLOAT&&(ae=n.RGBA32F),Q===n.HALF_FLOAT&&(ae=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(ae=le===Zt?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT&&Oe&&(ae=Oe.RGBA16_EXT),Q===n.SHORT&&Oe&&(ae=Oe.RGBA16_SNORM_EXT),Q===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function g(R,w){let Q;return R?w===null||w===gi||w===Ws?Q=n.DEPTH24_STENCIL8:w===zn?Q=n.DEPTH32F_STENCIL8:w===Br&&(Q=n.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===gi||w===Ws?Q=n.DEPTH_COMPONENT24:w===zn?Q=n.DEPTH_COMPONENT32F:w===Br&&(Q=n.DEPTH_COMPONENT16),Q}function E(R,w){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==dn&&R.minFilter!==On?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function D(R){let w=new WeakRef(R);i.get(R).__ref=w,m.add(w),f.register(R,w,w)}function C(R){let w=i.get(R).__ref;w!==void 0&&(m.delete(w),f.unregister(w))}function B(R){H(R.target)}function V(R){X(R.target)}function H(R){R.removeEventListener("dispose",B),C(R),se(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function X(R){R.removeEventListener("dispose",V),C(R),de(R)}function J(){for(let R of m){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?X(w):H(w))}m.clear(),u.clear()}function se(R){let w=i.get(R);if(w.__webglInit===void 0)return;let Q=R.source,xe=p.get(Q);if(xe){let he=xe[w.__cacheKey];he.usedTimes--,he.usedTimes===0&&K(R),Object.keys(xe).length===0&&p.delete(Q)}i.remove(R)}function K(R){let w=i.get(R);n.deleteTexture(w.__webglTexture);let Q=R.source,xe=p.get(Q);delete xe[w.__cacheKey],a.memory.textures--}function de(R){let w=i.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Q=R.depthTexture;if(Q&&Q.renderTarget===R&&H(Q),R.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(w.__webglFramebuffer[he]))for(let Pe=0;Pe<w.__webglFramebuffer[he].length;Pe++)n.deleteFramebuffer(w.__webglFramebuffer[he][Pe]);else n.deleteFramebuffer(w.__webglFramebuffer[he]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[he])}else{if(Array.isArray(w.__webglFramebuffer))for(let he=0;he<w.__webglFramebuffer.length;he++)n.deleteFramebuffer(w.__webglFramebuffer[he]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let he=0;he<w.__webglColorRenderbuffer.length;he++)w.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[he]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let xe=R.textures;for(let he=0,Pe=xe.length;he<Pe;he++){let Oe=i.get(xe[he]);Oe.__webglTexture&&(n.deleteTexture(Oe.__webglTexture),a.memory.textures--),i.remove(xe[he])}i.remove(R)}let ne=0;function ue(){ne=0}function Ne(){return ne}function Ve(R){ne=R}function ut(){let R=ne;return R>=s.maxTextures&&ft("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),ne+=1,R}function ie(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function Ie(R,w){let Q=i.get(R);if(R.isVideoTexture&&Ut(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&Q.__version!==R.version){let xe=R.image;if(xe===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{be(Q,R,w);return}}else R.isExternalTexture&&(Q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+w)}function Ge(R,w){let Q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Q.__version!==R.version){be(Q,R,w);return}else R.isExternalTexture&&(Q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+w)}function He(R,w){let Q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Q.__version!==R.version){be(Q,R,w);return}t.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+w)}function oe(R,w){let Q=i.get(R);if(R.version>0&&Q.__version!==R.version){Ye(Q,R,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+w)}let it={[qi]:n.REPEAT,[Mi]:n.CLAMP_TO_EDGE,[bl]:n.MIRRORED_REPEAT},ht={[dn]:n.NEAREST,[Kl]:n.NEAREST_MIPMAP_NEAREST,[Yh]:n.NEAREST_MIPMAP_LINEAR,[On]:n.LINEAR,[ad]:n.LINEAR_MIPMAP_NEAREST,[Vs]:n.LINEAR_MIPMAP_LINEAR},Se={[hd]:n.NEVER,[nu]:n.ALWAYS,[ud]:n.LESS,[eu]:n.LEQUAL,[fd]:n.EQUAL,[tu]:n.GEQUAL,[dd]:n.GREATER,[pd]:n.NOTEQUAL};function Qe(R,w){let Q=w.magFilter,xe=w.minFilter;if(w.type===zn&&w.format!==bi&&w.format!==Ci&&e.has("OES_texture_float_linear")===!1&&((Q!==dn||xe!==dn&&xe!==Kl)&&Si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=dn,xe=xe!==dn&&xe!==On&&w.mipmaps.length>0?Kl:dn),n.texParameteri(R,n.TEXTURE_WRAP_S,it[w.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,it[w.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,it[w.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ht[Q]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ht[xe]),w.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Se[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===dn||w.minFilter!==Yh&&w.minFilter!==Vs||w.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function vt(R,w){let Q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",B),D(w));let xe=w.source,he=p.get(xe);he===void 0&&(he={},p.set(xe,he));let Pe=ie(w);if(Pe!==R.__cacheKey){he[Pe]===void 0&&(he[Pe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),he[Pe].usedTimes++;let Oe=he[R.__cacheKey];Oe!==void 0&&(he[R.__cacheKey].usedTimes--,Oe.usedTimes===0&&K(w)),R.__cacheKey=Pe,R.__webglTexture=he[Pe].texture}return Q}function ce(R,w,Q){return Math.floor(Math.floor(R/Q)/w)}function ve(R,w,Q,xe){let Pe=R.updateRanges;if(Pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,Q,xe,w.data);else{Pe.sort((Je,U)=>Je.start-U.start);let Oe=0;for(let Je=1;Je<Pe.length;Je++){let U=Pe[Oe],re=Pe[Je],ye=U.start+U.count,Ee=ce(re.start,w.width,4),Be=ce(U.start,w.width,4);re.start<=ye+1&&Ee===Be&&ce(re.start+re.count-1,w.width,4)===Ee?U.count=Math.max(U.count,re.start+re.count-U.start):(++Oe,Pe[Oe]=re)}Pe.length=Oe+1;let ae=t.getParameter(n.UNPACK_ROW_LENGTH),le=t.getParameter(n.UNPACK_SKIP_PIXELS),Re=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let Je=0,U=Pe.length;Je<U;Je++){let re=Pe[Je],ye=Math.floor(re.start/4),Ee=Math.ceil(re.count/4),Be=ye%w.width,Le=Math.floor(ye/w.width),dt=Ee,Me=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Be),t.pixelStorei(n.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(n.TEXTURE_2D,0,Be,Le,dt,Me,Q,xe,w.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ae),t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re)}}function be(R,w,Q){let xe=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(xe=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(xe=n.TEXTURE_3D);let he=vt(R,w),Pe=w.source;t.bindTexture(xe,R.__webglTexture,n.TEXTURE0+Q);let Oe=i.get(Pe);if(Pe.version!==Oe.__version||he===!0){if(t.activeTexture(n.TEXTURE0+Q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Me=Ft.getPrimaries(Ft.workingColorSpace),Tt=w.colorSpace===ts?null:Ft.getPrimaries(w.colorSpace),tt=w.colorSpace===ts||Me===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let le=v(w.image,!1,s.maxTextureSize);le=je(w,le);let Re=r.convert(w.format,w.colorSpace),Je=r.convert(w.type),U=b(w.internalFormat,Re,Je,w.normalized,w.colorSpace,w.isVideoTexture);Qe(xe,w);let re,ye=w.mipmaps,Ee=w.isVideoTexture!==!0,Be=Oe.__version===void 0||he===!0,Le=Pe.dataReady,dt=E(w,le);if(w.isDepthTexture)U=g(w.format===Ci,w.type),Be&&(Ee?t.texStorage2D(n.TEXTURE_2D,1,U,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,U,le.width,le.height,0,Re,Je,null));else if(w.isDataTexture)if(ye.length>0){Ee&&Be&&t.texStorage2D(n.TEXTURE_2D,dt,U,ye[0].width,ye[0].height);for(let Me=0,Tt=ye.length;Me<Tt;Me++)re=ye[Me],Ee?Le&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,re.width,re.height,Re,Je,re.data):t.texImage2D(n.TEXTURE_2D,Me,U,re.width,re.height,0,Re,Je,re.data);w.generateMipmaps=!1}else Ee?(Be&&t.texStorage2D(n.TEXTURE_2D,dt,U,le.width,le.height),Le&&ve(w,le,Re,Je)):t.texImage2D(n.TEXTURE_2D,0,U,le.width,le.height,0,Re,Je,le.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ee&&Be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,dt,U,ye[0].width,ye[0].height,le.depth);for(let Me=0,Tt=ye.length;Me<Tt;Me++)if(re=ye[Me],w.format!==xi)if(Re!==null)if(Ee){if(Le)if(w.layerUpdates.size>0){let tt=fu(re.width,re.height,w.format,w.type);for(let Ue of w.layerUpdates){let wt=re.data.subarray(Ue*tt/re.data.BYTES_PER_ELEMENT,(Ue+1)*tt/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,Ue,re.width,re.height,1,Re,wt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,re.width,re.height,le.depth,Re,re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Me,U,re.width,re.height,le.depth,0,re.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,re.width,re.height,le.depth,Re,Je,re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Me,U,re.width,re.height,le.depth,0,Re,Je,re.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ee&&Be&&t.texStorage2D(n.TEXTURE_2D,dt,U,ye[0].width,ye[0].height);for(let Me=0,Tt=ye.length;Me<Tt;Me++)re=ye[Me],w.format!==xi?Re!==null?Ee?Le&&t.compressedTexSubImage2D(n.TEXTURE_2D,Me,0,0,re.width,re.height,Re,re.data):t.compressedTexImage2D(n.TEXTURE_2D,Me,U,re.width,re.height,0,re.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Le&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,re.width,re.height,Re,Je,re.data):t.texImage2D(n.TEXTURE_2D,Me,U,re.width,re.height,0,Re,Je,re.data)}else if(w.isDataArrayTexture)if(Ee){if(Be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,dt,U,le.width,le.height,le.depth),Le)if(w.layerUpdates.size>0){let Me=fu(le.width,le.height,w.format,w.type);for(let Tt of w.layerUpdates){let tt=le.data.subarray(Tt*Me/le.data.BYTES_PER_ELEMENT,(Tt+1)*Me/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Tt,le.width,le.height,1,Re,Je,tt)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Re,Je,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,U,le.width,le.height,le.depth,0,Re,Je,le.data);else if(w.isData3DTexture)Ee?(Be&&t.texStorage3D(n.TEXTURE_3D,dt,U,le.width,le.height,le.depth),Le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Re,Je,le.data)):t.texImage3D(n.TEXTURE_3D,0,U,le.width,le.height,le.depth,0,Re,Je,le.data);else if(w.isFramebufferTexture){if(Be)if(Ee)t.texStorage2D(n.TEXTURE_2D,dt,U,le.width,le.height);else{let Me=le.width,Tt=le.height;for(let tt=0;tt<dt;tt++)t.texImage2D(n.TEXTURE_2D,tt,U,Me,Tt,0,Re,Je,null),Me>>=1,Tt>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Me=n.canvas;if(Me.getAttribute("content")!=="drawable"&&Me.setAttribute("content","drawable"),le.hasAttribute("drawable")||le.setAttribute("drawable",""),le.parentNode!==Me){Me.appendChild(le),u.add(w),Me.onpaint=wt=>{let hn=wt.changedElements;for(let Xn of u)hn.includes(Xn.image)&&(Xn.needsUpdate=!0)},Me.requestPaint();return}let Tt;try{Tt=Me.getElementImageDefaultSize(le)}catch(wt){if(wt.name!=="InvalidStateError")throw wt;Me.requestPaint();return}let tt=Math.ceil(Tt.width),Ue=Math.ceil(Tt.height);if(tt===0||Ue===0)return;(Be||R.__width!==tt||R.__height!==Ue)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,tt,Ue,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=tt,R.__height=Ue),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,le,{width:tt,height:Ue}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ye.length>0){if(Ee&&Be){let Me=gt(ye[0]);t.texStorage2D(n.TEXTURE_2D,dt,U,Me.width,Me.height)}for(let Me=0,Tt=ye.length;Me<Tt;Me++)re=ye[Me],Ee?Le&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Re,Je,re):t.texImage2D(n.TEXTURE_2D,Me,U,Re,Je,re);w.generateMipmaps=!1}else if(Ee){if(Be){let Me=gt(le);t.texStorage2D(n.TEXTURE_2D,dt,U,Me.width,Me.height)}Le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,Je,le)}else t.texImage2D(n.TEXTURE_2D,0,U,Re,Je,le);y(w)&&w.mipmapsAutoUpdate===!0&&S(xe),Oe.__version=Pe.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Ye(R,w,Q){if(w.image.length!==6)return;let xe=vt(R,w),he=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+Q);let Pe=i.get(he);if(he.version!==Pe.__version||xe===!0){t.activeTexture(n.TEXTURE0+Q);let Oe=Ft.getPrimaries(Ft.workingColorSpace),ae=w.colorSpace===ts?null:Ft.getPrimaries(w.colorSpace),le=w.colorSpace===ts||Oe===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Re=w.isCompressedTexture||w.image[0].isCompressedTexture,Je=w.image[0]&&w.image[0].isDataTexture,U=[];for(let Ue=0;Ue<6;Ue++)!Re&&!Je?U[Ue]=v(w.image[Ue],!0,s.maxCubemapSize):U[Ue]=Je?w.image[Ue].image:w.image[Ue],U[Ue]=je(w,U[Ue]);let re=U[0],ye=r.convert(w.format,w.colorSpace),Ee=r.convert(w.type),Be=b(w.internalFormat,ye,Ee,w.normalized,w.colorSpace),Le=w.isVideoTexture!==!0,dt=Pe.__version===void 0||xe===!0,Me=he.dataReady,Tt=E(w,re);Qe(n.TEXTURE_CUBE_MAP,w);let tt;if(w.isDepthTexture){if(Be=g(w.format===Ci,w.type),dt)if(Le)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Be,re.width,re.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Be,re.width,re.height,0,ye,Ee,null)}else if(Re){Le&&dt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Be,re.width,re.height);for(let Ue=0;Ue<6;Ue++){tt=U[Ue].mipmaps;for(let wt=0;wt<tt.length;wt++){let hn=tt[wt];w.format!==xi?ye!==null?Le?Me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,wt,0,0,hn.width,hn.height,ye,hn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,wt,Be,hn.width,hn.height,0,hn.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,wt,0,0,hn.width,hn.height,ye,Ee,hn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,wt,Be,hn.width,hn.height,0,ye,Ee,hn.data)}}}else{if(tt=w.mipmaps,Le&&dt){tt.length>0&&Tt++;let Ue=gt(U[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Be,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(Je){Le?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,U[Ue].width,U[Ue].height,ye,Ee,U[Ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Be,U[Ue].width,U[Ue].height,0,ye,Ee,U[Ue].data);for(let wt=0;wt<tt.length;wt++){let Xn=tt[wt].image[Ue].image;Le?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,wt+1,0,0,Xn.width,Xn.height,ye,Ee,Xn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,wt+1,Be,Xn.width,Xn.height,0,ye,Ee,Xn.data)}}else{Le?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,ye,Ee,U[Ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Be,ye,Ee,U[Ue]);for(let wt=0;wt<tt.length;wt++){let hn=tt[wt];Le?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,wt+1,0,0,ye,Ee,hn.image[Ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,wt+1,Be,ye,Ee,hn.image[Ue])}}}y(w)&&w.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Pe.__version=he.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ze(R,w,Q,xe,he,Pe){let Oe=r.convert(Q.format,Q.colorSpace),ae=r.convert(Q.type),le=b(Q.internalFormat,Oe,ae,Q.normalized,Q.colorSpace),Re=i.get(w),Je=i.get(Q);if(Je.__renderTarget=w,!Re.__hasExternalTextures){let U=Math.max(1,w.width>>Pe),re=Math.max(1,w.height>>Pe);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,Pe,le,U,re,w.depth,0,Oe,ae,null):t.texImage2D(he,Pe,le,U,re,0,Oe,ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ge(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,he,Je.__webglTexture,0,ot(w)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,xe,he,Je.__webglTexture,Pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function bt(R,w,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,R),w.depthBuffer){let xe=w.depthTexture,he=xe&&xe.isDepthTexture?xe.type:null,Pe=g(w.stencilBuffer,he),Oe=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot(w),Pe,w.width,w.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot(w),Pe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Oe,n.RENDERBUFFER,R)}else{let xe=w.textures;for(let he=0;he<xe.length;he++){let Pe=xe[he],Oe=r.convert(Pe.format,Pe.colorSpace),ae=r.convert(Pe.type),le=b(Pe.internalFormat,Oe,ae,Pe.normalized,Pe.colorSpace);ge(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot(w),le,w.width,w.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot(w),le,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,le,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function at(R,w,Q){let xe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=i.get(w.depthTexture);he.__renderTarget=w;let Pe=xe?w.depthTexture.image[0]:w.depthTexture.image;(!he.__webglTexture||Pe.width!==w.width||Pe.height!==w.height)&&(Pe.width=w.width,Pe.height=w.height,w.depthTexture.needsUpdate=!0),xe?oe(w.depthTexture,0):Ie(w.depthTexture,0);let Oe=he.__webglTexture,ae=ot(w),le=xe?n.TEXTURE_CUBE_MAP_POSITIVE_X+Q:n.TEXTURE_2D,Re=w.depthTexture.format===Ci?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===bi)ge(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Re,le,Oe,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,Re,le,Oe,0);else if(w.depthTexture.format===Ci)ge(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Re,le,Oe,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,Re,le,Oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Dt(R){let w=i.get(R),Q=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let xe=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),xe){let he=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,xe.removeEventListener("dispose",he)};xe.addEventListener("dispose",he),w.__depthDisposeCallback=he}w.__boundDepthTexture=xe}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(Q)for(let xe=0;xe<6;xe++)at(w.__webglFramebuffer[xe],R,xe);else R.texture.mipmaps.length>0?at(w.__webglFramebuffer[0],R,0):at(w.__webglFramebuffer,R,0);else if(Q){w.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[xe]),w.__webglDepthbuffer[xe]===void 0)w.__webglDepthbuffer[xe]=n.createRenderbuffer(),bt(w.__webglDepthbuffer[xe],R,!1);else{let he=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=w.__webglDepthbuffer[xe];n.bindRenderbuffer(n.RENDERBUFFER,Pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Pe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),bt(w.__webglDepthbuffer,R,!1);else{let he=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(R,w,Q){let xe=i.get(R);w!==void 0&&ze(xe.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&Dt(R)}function kt(R){let w=R.texture,Q=i.get(R),xe=i.get(w);R.addEventListener("dispose",V),D(R);let he=R.textures,Pe=R.isWebGLCubeRenderTarget===!0,Oe=he.length>1;if(Oe||(xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture()),xe.__version=w.version,a.memory.textures++),Pe){Q.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(w.mipmaps.length>0){Q.__webglFramebuffer[ae]=[];for(let le=0;le<w.mipmaps.length;le++)Q.__webglFramebuffer[ae][le]=n.createFramebuffer()}else Q.__webglFramebuffer[ae]=n.createFramebuffer()}else{if(w.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ae=0;ae<w.mipmaps.length;ae++)Q.__webglFramebuffer[ae]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(Oe)for(let ae=0,le=he.length;ae<le;ae++){let Re=i.get(he[ae]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&ge(R)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ae=0;ae<he.length;ae++){let le=he[ae];Q.__webglColorRenderbuffer[ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[ae]);let Re=r.convert(le.format,le.colorSpace),Je=r.convert(le.type),U=b(le.internalFormat,Re,Je,le.normalized,le.colorSpace,R.isXRRenderTarget===!0),re=ot(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,U,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,Q.__webglColorRenderbuffer[ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),bt(Q.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(n.TEXTURE_CUBE_MAP,xe.__webglTexture),Qe(n.TEXTURE_CUBE_MAP,w);for(let ae=0;ae<6;ae++)if(w.mipmaps.length>0)for(let le=0;le<w.mipmaps.length;le++)ze(Q.__webglFramebuffer[ae][le],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,le);else ze(Q.__webglFramebuffer[ae],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);y(w)?S(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Oe){for(let ae=0,le=he.length;ae<le;ae++){let Re=he[ae],Je=i.get(Re),U=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(U=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(U,Je.__webglTexture),Qe(U,Re),ze(Q.__webglFramebuffer,R,Re,n.COLOR_ATTACHMENT0+ae,U,0),y(Re)&&S(U)}t.unbindTexture()}else{let ae=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ae=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,xe.__webglTexture),Qe(ae,w),w.mipmaps.length>0)for(let le=0;le<w.mipmaps.length;le++)ze(Q.__webglFramebuffer[le],R,w,n.COLOR_ATTACHMENT0,ae,le);else ze(Q.__webglFramebuffer,R,w,n.COLOR_ATTACHMENT0,ae,0);y(w)?S(ae):w.mipmaps.length>0&&n.texParameteri(ae,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Dt(R)}function z(R){let w=R.textures;for(let Q=0,xe=w.length;Q<xe;Q++){let he=w[Q];if(y(he)&&he.mipmapsAutoUpdate===!0){let Pe=A(R),Oe=i.get(he).__webglTexture;t.bindTexture(Pe,Oe),S(Pe),t.unbindTexture()}}}let cn=[];function Ke(R){if(R.samples>0){if(ge(R)===!1){let w=R.textures,Q=R.width,xe=R.height,he=n.COLOR_BUFFER_BIT,Pe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Oe=i.get(R),ae=w.length>1;if(ae)for(let Re=0;Re<w.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Re=0;Re<w.length;Re++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[Re]);let Je=i.get(w[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Je,0)}n.blitFramebuffer(0,0,Q,xe,0,0,Q,xe,he,n.NEAREST),l===!0&&(cn.length=0,cn.push(n.COLOR_ATTACHMENT0+Re),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&cn.push(Pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,cn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ae)for(let Re=0;Re<w.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[Re]);let Je=i.get(w[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,Je,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function ot(R){return Math.min(s.maxSamples,R.samples)}function ge(R){let w=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ut(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function je(R,w){let Q=R.colorSpace,xe=R.format,he=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Q!==ga&&Q!==ts&&(Ft.getTransfer(Q)===Zt?(xe!==xi||he!==Gn)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",Q)),w}function gt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=ut,this.resetTextureUnits=ue,this.getTextureUnits=Ne,this.setTextureUnits=Ve,this.setTexture2D=Ie,this.setTexture2DArray=Ge,this.setTexture3D=He,this.setTextureCube=oe,this.rebindTextures=Nt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=ge,this.dispose=J}function Nv(n,e){function t(i,s=ts){let r,a=Ft.getTransfer(s);if(i===Gn)return n.UNSIGNED_BYTE;if(i===jl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ec)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$h)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zh)return n.BYTE;if(i===Jh)return n.SHORT;if(i===Br)return n.UNSIGNED_SHORT;if(i===Ql)return n.INT;if(i===gi)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===Mn)return n.HALF_FLOAT;if(i===Qh)return n.ALPHA;if(i===jh)return n.RGB;if(i===xi)return n.RGBA;if(i===bi)return n.DEPTH_COMPONENT;if(i===Ci)return n.DEPTH_STENCIL;if(i===tc)return n.RED;if(i===nc)return n.RED_INTEGER;if(i===vs)return n.RG;if(i===ic)return n.RG_INTEGER;if(i===sc)return n.RGBA_INTEGER;if(i===no||i===io||i===so||i===ro)if(a===Zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rc||i===ac||i===oc||i===lc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cc||i===hc||i===uc||i===fc||i===dc||i===ao||i===pc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===cc||i===hc)return a===Zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===uc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===fc)return r.COMPRESSED_R11_EAC;if(i===dc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ao)return r.COMPRESSED_RG11_EAC;if(i===pc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===mc||i===gc||i===xc||i===_c||i===vc||i===yc||i===Mc||i===Sc||i===bc||i===Ec||i===Tc||i===wc||i===Ac||i===Rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===mc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_c)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ec)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ac)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cc||i===Ic||i===Pc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Cc)return a===Zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lc||i===Dc||i===oo||i===Nc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Lc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ws?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fv=`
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

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new an({vertexShader:Uv,fragmentShader:Fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new tn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends Ei{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,f=typeof XRWebGLBinding<"u",x=new Su,_={},v=t.getContextAttributes(),y=null,S=null,A=[],b=[],g=new me,E=null,D=null,C=new Rn;C.viewport=new en;let B=new Rn;B.viewport=new en;let V=[C,B],H=new $l,X=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let Ie=A[ie];return Ie===void 0&&(Ie=new Sr,A[ie]=Ie),Ie.getTargetRaySpace()},this.getControllerGrip=function(ie){let Ie=A[ie];return Ie===void 0&&(Ie=new Sr,A[ie]=Ie),Ie.getGripSpace()},this.getHand=function(ie){let Ie=A[ie];return Ie===void 0&&(Ie=new Sr,A[ie]=Ie),Ie.getHandSpace()};function se(ie){let Ie=b.indexOf(ie.inputSource);if(Ie===-1)return;let Ge=A[Ie];Ge!==void 0&&(Ge.update(ie.inputSource,ie.frame,c||a),Ge.dispatchEvent({type:ie.type,data:ie.inputSource}))}function K(){s.removeEventListener("select",se),s.removeEventListener("selectstart",se),s.removeEventListener("selectend",se),s.removeEventListener("squeeze",se),s.removeEventListener("squeezestart",se),s.removeEventListener("squeezeend",se),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",de);for(let ie=0;ie<A.length;ie++){let Ie=b[ie];Ie!==null&&(b[ie]=null,A[ie].disconnect(Ie))}X=null,J=null,x.reset();for(let ie in _)delete _[ie];if(e.setRenderTarget(y),p=null,d=null,u=null,s=null,S=null,ut.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(g.width,g.height,!1),D!==null){let ie=D.camera;ie.fov=D.fov,ie.zoom=D.zoom,ie.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,i.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,i.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ie){c=ie},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&f&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",se),s.addEventListener("selectstart",se),s.addEventListener("selectend",se),s.addEventListener("squeeze",se),s.addEventListener("squeezestart",se),s.addEventListener("squeezeend",se),s.addEventListener("end",K),s.addEventListener("inputsourceschange",de),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(g),f&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ge=null,He=null,oe=null;v.depth&&(oe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ge=v.stencil?Ci:bi,He=v.stencil?Ws:gi);let it={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(it),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new mn(d.textureWidth,d.textureHeight,{format:xi,type:Gn,depthTexture:new Zi(d.textureWidth,d.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Ge),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ge={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ge),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new mn(p.framebufferWidth,p.framebufferHeight,{format:xi,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ut.setContext(s),ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function de(ie){for(let Ie=0;Ie<ie.removed.length;Ie++){let Ge=ie.removed[Ie],He=b.indexOf(Ge);He>=0&&(b[He]=null,A[He].disconnect(Ge))}for(let Ie=0;Ie<ie.added.length;Ie++){let Ge=ie.added[Ie],He=b.indexOf(Ge);if(He===-1){for(let it=0;it<A.length;it++)if(it>=b.length){b.push(Ge),He=it;break}else if(b[it]===null){b[it]=Ge,He=it;break}if(He===-1)break}let oe=A[He];oe&&oe.connect(Ge)}}function ne(ie,Ie){Ie===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(Ie.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let Ie=ie.near,Ge=ie.far;x.texture!==null&&(x.depthNear>0&&(Ie=x.depthNear),x.depthFar>0&&(Ge=x.depthFar)),H.near=B.near=C.near=Ie,H.far=B.far=C.far=Ge,(X!==H.near||J!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),X=H.near,J=H.far),H.layers.mask=ie.layers.mask|6,C.layers.mask=H.layers.mask&-5,B.layers.mask=H.layers.mask&-3;let He=ie.parent,oe=H.cameras;ne(H,He);for(let it=0;it<oe.length;it++)ne(oe[it],He);H.projectionMatrix.copy(C.projectionMatrix),H.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&ie.isPerspectiveCamera&&(D={camera:ie,fov:ie.fov,zoom:ie.zoom}),ue(ie,H,He)};function ue(ie,Ie,Ge){Ge===null?ie.matrix.copy(Ie.matrixWorld):(ie.matrix.copy(Ge.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(Ie.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(Ie.projectionMatrix),ie.projectionMatrixInverse.copy(Ie.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=yr*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(ie){l=ie,d!==null&&(d.fixedFoveation=ie),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ie)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(H)},this.getCameraTexture=function(ie){return _[ie]};let Ne=null;function Ve(ie,Ie){if(h=Ie.getViewerPose(c||a),m=Ie,h!==null){let Ge=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let He=!1;Ge.length!==H.cameras.length&&(H.cameras.length=0,He=!0);for(let Se=0;Se<Ge.length;Se++){let Qe=Ge[Se],vt=null;if(p!==null)vt=p.getViewport(Qe);else{let ve=u.getViewSubImage(d,Qe);vt=ve.viewport,Se===0&&(e.setRenderTargetTextures(S,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(S))}let ce=V[Se];ce===void 0&&(ce=new Rn,ce.layers.enable(Se),ce.viewport=new en,V[Se]=ce),ce.matrix.fromArray(Qe.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(Qe.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(vt.x,vt.y,vt.width,vt.height),Se===0&&(H.matrix.copy(ce.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),He===!0&&H.cameras.push(ce)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){u=i.getBinding();let Se=u.getDepthInformation(Ge[0]);Se&&Se.isValid&&Se.texture&&x.init(Se,s.renderState)}if(oe&&oe.includes("camera-access")&&f){e.state.unbindTexture(),u=i.getBinding();for(let Se=0;Se<Ge.length;Se++){let Qe=Ge[Se].camera;if(Qe){let vt=_[Qe];vt||(vt=new Pa,_[Qe]=vt);let ce=u.getCameraImage(Qe);vt.sourceTexture=ce}}}}for(let Ge=0;Ge<A.length;Ge++){let He=b[Ge],oe=A[Ge];He!==null&&oe!==void 0&&oe.update(He,Ie,c||a)}Ne&&Ne(ie,Ie),Ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ie}),m=null}let ut=new Zd;ut.setAnimationLoop(Ve),this.setAnimationLoop=function(ie){Ne=ie},this.dispose=function(){}}},Ov=new qt,sp=new St;sp.set(-1,0,0,0,1,0,0,0,1);function Bv(n,e){function t(x,_){x.matrixAutoUpdate===!0&&x.updateMatrix(),_.value.copy(x.matrix)}function i(x,_){_.color.getRGB(x.fogColor.value,cu(n)),_.isFog?(x.fogNear.value=_.near,x.fogFar.value=_.far):_.isFogExp2&&(x.fogDensity.value=_.density)}function s(x,_,v,y,S){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(x,_):_.isMeshLambertMaterial?(r(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(x,_),u(x,_)):_.isMeshPhongMaterial?(r(x,_),h(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(x,_),d(x,_),_.isMeshPhysicalMaterial&&p(x,_,S)):_.isMeshMatcapMaterial?(r(x,_),m(x,_)):_.isMeshDepthMaterial?r(x,_):_.isMeshDistanceMaterial?(r(x,_),f(x,_)):_.isMeshNormalMaterial?r(x,_):_.isLineBasicMaterial?(a(x,_),_.isLineDashedMaterial&&o(x,_)):_.isPointsMaterial?l(x,_,v,y):_.isSpriteMaterial?c(x,_):_.isShadowMaterial?(x.color.value.copy(_.color),x.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(x,_){x.opacity.value=_.opacity,_.color&&x.diffuse.value.copy(_.color),_.emissive&&x.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(x.map.value=_.map,t(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,t(_.alphaMap,x.alphaMapTransform)),_.bumpMap&&(x.bumpMap.value=_.bumpMap,t(_.bumpMap,x.bumpMapTransform),x.bumpScale.value=_.bumpScale,_.side===Tn&&(x.bumpScale.value*=-1)),_.normalMap&&(x.normalMap.value=_.normalMap,t(_.normalMap,x.normalMapTransform),x.normalScale.value.copy(_.normalScale),_.side===Tn&&x.normalScale.value.negate()),_.displacementMap&&(x.displacementMap.value=_.displacementMap,t(_.displacementMap,x.displacementMapTransform),x.displacementScale.value=_.displacementScale,x.displacementBias.value=_.displacementBias),_.emissiveMap&&(x.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,x.emissiveMapTransform)),_.specularMap&&(x.specularMap.value=_.specularMap,t(_.specularMap,x.specularMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest);let v=e.get(_),y=v.envMap,S=v.envMapRotation;y&&(x.envMap.value=y,x.envMapRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(sp),x.reflectivity.value=_.reflectivity,x.ior.value=_.ior,x.refractionRatio.value=_.refractionRatio),_.lightMap&&(x.lightMap.value=_.lightMap,x.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,x.lightMapTransform)),_.aoMap&&(x.aoMap.value=_.aoMap,x.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,x.aoMapTransform))}function a(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,_.map&&(x.map.value=_.map,t(_.map,x.mapTransform))}function o(x,_){x.dashSize.value=_.dashSize,x.totalSize.value=_.dashSize+_.gapSize,x.scale.value=_.scale}function l(x,_,v,y){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.size.value=_.size*v,x.scale.value=y*.5,_.map&&(x.map.value=_.map,t(_.map,x.uvTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,t(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function c(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.rotation.value=_.rotation,_.map&&(x.map.value=_.map,t(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,t(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function h(x,_){x.specular.value.copy(_.specular),x.shininess.value=Math.max(_.shininess,1e-4)}function u(x,_){_.gradientMap&&(x.gradientMap.value=_.gradientMap)}function d(x,_){x.metalness.value=_.metalness,_.metalnessMap&&(x.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,x.metalnessMapTransform)),x.roughness.value=_.roughness,_.roughnessMap&&(x.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,x.roughnessMapTransform)),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)}function p(x,_,v){x.ior.value=_.ior,_.diffuseRoughness>0&&(x.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),_.sheen>0&&(x.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),x.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(x.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,x.sheenColorMapTransform)),_.sheenRoughnessMap&&(x.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,x.sheenRoughnessMapTransform))),_.clearcoat>0&&(x.clearcoat.value=_.clearcoat,x.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(x.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,x.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(x.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Tn&&x.clearcoatNormalScale.value.negate())),_.dispersion>0&&(x.dispersion.value=_.dispersion),_.retroreflectivity>0&&(x.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(x.iridescence.value=_.iridescence,x.iridescenceIOR.value=_.iridescenceIOR,x.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(x.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,x.iridescenceMapTransform)),_.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),_.transmission>0&&(x.transmission.value=_.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(x.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,x.transmissionMapTransform)),x.thickness.value=_.thickness,_.thicknessMap&&(x.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=_.attenuationDistance,x.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(x.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(x.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=_.specularIntensity,x.specularColor.value.copy(_.specularColor),_.specularColorMap&&(x.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,x.specularColorMapTransform)),_.specularIntensityMap&&(x.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,_){_.matcap&&(x.matcap.value=_.matcap)}function f(x,_){let v=e.get(_).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function zv(n,e,t,i){let s={},r={};function a(v,y){let S=y.program;i.uniformBlockBinding(v,S,s[v.id])}function o(v,y){let S=s[v.id];S===void 0&&(m(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",x));let A=y.program;i.updateUBOMapping(v,A);let b=e.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let y=n.createBuffer(),S=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,A),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(v){let y=s[v.id],S=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let b=0,g=S.length;b<g;b++){let E=S[b];if(Array.isArray(E))for(let D=0,C=E.length;D<C;D++)h(E[D],b,D,A);else h(E,b,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,y,S,A){if(d(v,y,S,A)===!0){let b=v.__offset,g=v.value;if(Array.isArray(g)){let E=0;for(let D=0;D<g.length;D++){let C=g[D],B=f(C,!0);u(C,v.__data,E),E+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,v.__data)}}function u(v,y,S){typeof v=="number"||typeof v=="boolean"?y[S]=v:v.isMatrix3?(y[S]=v.elements[0],y[S+1]=v.elements[1],y[S+2]=v.elements[2],y[S+3]=0,y[S+4]=v.elements[3],y[S+5]=v.elements[4],y[S+6]=v.elements[5],y[S+7]=0,y[S+8]=v.elements[6],y[S+9]=v.elements[7],y[S+10]=v.elements[8],y[S+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-S),S):v.toArray(y,S)}function d(v,y,S,A){let b=v.value,g=y+"_"+S;if(Array.isArray(b)){A[g]===void 0&&(A[g]=[]);let E=A[g],D=!1;for(let C=0;C<b.length;C++)p(b[C],E,C)===!0&&(D=!0);return D}return p(b,A,g)}function p(v,y,S){if(y[S]===void 0)return typeof v=="number"||typeof v=="boolean"?y[S]=v:ArrayBuffer.isView(v)?y[S]=v.slice():y[S]=v.clone(),!0;{let A=y[S];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return y[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function m(v){let y=v.uniforms,S=0,A=16;for(let g=0,E=y.length;g<E;g++){let D=Array.isArray(y[g])?y[g]:[y[g]];for(let C=0,B=D.length;C<B;C++){let V=D[C],H=Array.isArray(V.value)?V.value:[V.value],X=Array.isArray(y[g])||Array.isArray(V.value),J=S;for(let K=0,de=H.length;K<de;K++){let ne=H[K],ue=f(ne,X),Ne=S%A,Ve=Ne%ue.boundary,ut=Ne+Ve;S+=Ve,ut!==0&&A-ut<ue.storage&&(S+=A-ut),K===0&&(J=S),S+=ue.storage}let se=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new se((S-J)/Float32Array.BYTES_PER_ELEMENT),V.__offset=J}}let b=S%A;return b>0&&(S+=A-b),v.__size=S,v.__cache={},this}function f(v,y){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):ft("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function x(v){let y=v.target;y.removeEventListener("dispose",x),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function _(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:_}}var Hv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function kv(){return Ii===null&&(Ii=new Ta(Hv,16,16,vs,Mn),Ii.name="DFG_LUT",Ii.minFilter=On,Ii.magFilter=On,Ii.wrapS=Mi,Ii.wrapT=Mi,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var Gc=class{constructor(e={}){let{canvas:t=md(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Gn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let f=p,x=new Set([sc,ic,nc]),_=new Set([Gn,gi,Br,Ws,jl,ec]),v=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,g=[],E=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,B=!1,V=null,H=null,X=null,J=null;this._outputColorSpace=un;let se=0,K=0,de=null,ne=-1,ue=null,Ne=new en,Ve=new en,ut=null,ie=new qe(0),Ie=0,Ge=t.width,He=t.height,oe=1,it=null,ht=null,Se=new en(0,0,Ge,He),Qe=new en(0,0,Ge,He),vt=!1,ce=new us,ve=new Rl,be=!1,Ye=!1,ze=new qt,bt=new N,at=new en,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nt=!1;function kt(){return de===null?oe:1}let z=i;function cn(T,O){return t.getContext(T,O)}let Ke,ot,ge,Ut,je,gt,R,w,Q,xe,he,Pe,Oe,ae,le,Re,Je,U,re,ye,Ee,Be,Le;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Tt,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),z===null){let O="webgl2";if(z=cn(O,T),z===null)throw cn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(T){throw t.removeEventListener("webglcontextlost",Tt,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),pt("WebGLRenderer: "+T.message),T}function dt(){Ke=new Qx(z),Ke.init(),Ee=new Nv(z,Ke),ot=new kx(z,Ke,e,Ee),ge=new Lv(z,Ke),ot.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),H=z.createFramebuffer(),X=z.createFramebuffer(),J=z.createFramebuffer(),Ut=new t_(z),je=new _v,gt=new Dv(z,Ke,ge,je,ot,Ee,Ut),R=new Kx(C),w=new e0(z),Be=new zx(z,w),Q=new jx(z,w,Ut,Be),xe=new i_(z,Q,w,Be,Ut),U=new n_(z,ot,gt),le=new Gx(je),he=new xv(C,R,Ke,ot,Be,le),Pe=new Bv(C,je),Oe=new yv,ae=new wv(Ke),Je=new Bx(C,R,ge,xe,m,l),Re=new Pv(C,xe,ot),Le=new zv(z,Ut,ot,ge),re=new Hx(z,Ke,Ut),ye=new e_(z,Ke,Ut),Ut.programs=he.programs,C.capabilities=ot,C.extensions=Ke,C.properties=je,C.renderLists=Oe,C.shadowMap=Re,C.state=ge,C.info=Ut}f!==Gn&&(D=new r_(f,t.width,t.height,o,s,r));let Me=new bu(C,z);this.xr=Me,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=Ke.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ke.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(T){T===void 0||T===oe||(oe=T,this.setSize(Ge,He,!1))},this.getSize=function(T){return T.set(Ge,He)},this.setSize=function(T,O,ee=!0){if(Me.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}Ge=T,He=O,t.width=Math.floor(T*oe),t.height=Math.floor(O*oe),ee===!0&&(t.style.width=T+"px",t.style.height=O+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Ge*oe,He*oe).floor()},this.setDrawingBufferSize=function(T,O,ee){Ge=T,He=O,oe=ee,t.width=Math.floor(T*ee),t.height=Math.floor(O*ee),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(f===Gn){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Ne)},this.getViewport=function(T){return T.copy(Se)},this.setViewport=function(T,O,ee,Z){T.isVector4?Se.set(T.x,T.y,T.z,T.w):Se.set(T,O,ee,Z),ge.viewport(Ne.copy(Se).multiplyScalar(kt()).round())},this.getScissor=function(T){return T.copy(Qe)},this.setScissor=function(T,O,ee,Z){T.isVector4?Qe.set(T.x,T.y,T.z,T.w):Qe.set(T,O,ee,Z),ge.scissor(Ve.copy(Qe).multiplyScalar(kt()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(T){ge.setScissorTest(vt=T)},this.setOpaqueSort=function(T){it=T},this.setTransparentSort=function(T){ht=T},this.getClearColor=function(T){return T.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,ee=!0){let Z=0;if(T){let q=!1;if(de!==null){let Ae=de.texture.format;q=x.has(Ae)}if(q){let Ae=de.texture.type,We=_.has(Ae),Ce=Je.getClearColor(),L=Je.getClearAlpha(),W=Ce.r,Y=Ce.g,_e=Ce.b;We?(v[0]=W,v[1]=Y,v[2]=_e,v[3]=L,z.clearBufferuiv(z.COLOR,0,v)):(y[0]=W,y[1]=Y,y[2]=_e,y[3]=L,z.clearBufferiv(z.COLOR,0,y))}else Z|=z.COLOR_BUFFER_BIT}O&&(Z|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Z|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&z.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),V=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Tt,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),D!==null&&D.dispose(),Je.dispose(),Oe.dispose(),ae.dispose(),gt.dispose(),je.dispose(),R.dispose(),xe.dispose(),Q.dispose(),Be.dispose(),Le.dispose(),he.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Po),Me.removeEventListener("sessionend",Lo),M.stop()};function Tt(T){T.preventDefault(),va("WebGLRenderer: Context Lost."),B=!0}function tt(){va("WebGLRenderer: Context Restored."),B=!1;let T=Ut.autoReset,O=Re.enabled,ee=Re.autoUpdate,Z=Re.needsUpdate,q=Re.type;dt(),Ut.autoReset=T,Re.enabled=O,Re.autoUpdate=ee,Re.needsUpdate=Z,Re.type=q}function Ue(T){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function wt(T){let O=T.target;O.removeEventListener("dispose",wt),hn(O)}function hn(T){Xn(T),je.remove(T)}function Xn(T){let O=je.get(T).programs;O!==void 0&&(O.forEach(function(ee){he.releaseProgram(ee)}),(T.isShaderMaterial||T.isNodeMaterial)&&he.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,ee,Z,q,Ae){O===null&&(O=Dt);let We=q.isMesh&&q.matrixWorld.determinantAffine()<0,Ce=et(T,O,ee,Z,q);ge.setMaterial(Z,We);let L=ee.index,W=1;if(Z.wireframe===!0){if(L=Q.getWireframeAttribute(ee),L===void 0)return;W=2}let Y=ee.drawRange,_e=ee.attributes.position,pe=Y.start*W,Te=(Y.start+Y.count)*W;Ae!==null&&(pe=Math.max(pe,Ae.start*W),Te=Math.min(Te,(Ae.start+Ae.count)*W)),L!==null?(pe=Math.max(pe,0),Te=Math.min(Te,L.count)):_e!=null&&(pe=Math.max(pe,0),Te=Math.min(Te,_e.count));let $e=Te-pe;if($e<0||$e===1/0)return;Be.setup(q,Z,Ce,ee,L);let Ze,nt=re;if(L!==null&&(Ze=w.get(L),nt=ye,nt.setIndex(Ze)),q.isMesh)Z.wireframe===!0?(ge.setLineWidth(Z.wireframeLinewidth*kt()),nt.setMode(z.LINES)):nt.setMode(z.TRIANGLES);else if(q.isLine){let Gt=Z.linewidth;Gt===void 0&&(Gt=1),ge.setLineWidth(Gt*kt()),q.isLineSegments?nt.setMode(z.LINES):q.isLineLoop?nt.setMode(z.LINE_LOOP):nt.setMode(z.LINE_STRIP)}else q.isPoints?nt.setMode(z.POINTS):q.isSprite&&nt.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))nt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Gt=q._multiDrawStarts,Fe=q._multiDrawCounts,jt=q._multiDrawCount,It=L?w.get(L).bytesPerElement:1,At=je.get(Z).currentProgram.getUniforms();for(let xt=0;xt<jt;xt++)At.setValue(z,"_gl_DrawID",xt),nt.render(Gt[xt]/It,Fe[xt])}else if(q.isInstancedMesh)nt.renderInstances(pe,$e,q.count);else if(ee.isInstancedBufferGeometry){let Gt=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Fe=Math.min(ee.instanceCount,Gt);nt.renderInstances(pe,$e,Fe)}else nt.render(pe,$e)};function Co(T,O,ee,Z){V!==null&&T.isNodeMaterial&&V.setObject(Z,T),be===!0&&le.setState(T,ee,!1),T.transparent===!0&&T.side===$t&&T.forceSinglePass===!1?(T.side=Tn,T.needsUpdate=!0,te(T,O,Z),T.side=xs,T.needsUpdate=!0,te(T,O,Z),T.side=$t):te(T,O,Z)}this.compile=function(T,O,ee=null){ee===null&&(ee=T),V!==null&&V.renderStart(T,O,ee),b=ae.get(ee),b.init(O),E.push(b),ee.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),T!==ee&&T.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),b.setupLights(),V!==null&&V.updateLights(b.state.lightsArray),Ye=this.localClippingEnabled,be=le.init(this.clippingPlanes,Ye),be===!0&&le.setGlobalState(this.clippingPlanes,O),V!==null&&Re.render(b.state.shadowsArray,ee,O);let Z=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Ae=q.material;if(Ae)if(Array.isArray(Ae))for(let We=0;We<Ae.length;We++){let Ce=Ae[We];Co(Ce,ee,O,q),Z.add(Ce)}else Co(Ae,ee,O,q),Z.add(Ae)}),b=E.pop(),V!==null&&V.renderEnd(),Z},this.compileAsync=function(T,O,ee=null){let Z=this.compile(T,O,ee);return new Promise(q=>{function Ae(){if(Z.forEach(function(We){let L=je.get(We).currentProgram;(L===void 0||L.isReady())&&Z.delete(We)}),Z.size===0){q(T);return}setTimeout(Ae,10)}Ke.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Ks=null;function Io(T){Ks&&Ks(T)}function Po(){M.stop()}function Lo(){M.start()}let M=new Zd;M.setAnimationLoop(Io),typeof self<"u"&&M.setContext(self),this.setAnimationLoop=function(T){Ks=T,Me.setAnimationLoop(T),T===null?M.stop():M.start()},Me.addEventListener("sessionstart",Po),Me.addEventListener("sessionend",Lo),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;V!==null&&V.renderStart(T,O);let ee=Me.enabled===!0&&Me.isPresenting===!0,Z=D!==null&&(de===null||ee)&&D.begin(C,de);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(O),O=Me.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,O,de),b=ae.get(T,E.length),b.init(O),b.state.textureUnits=gt.getTextureUnits(),E.push(b),ze.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ve.setFromArrayCamera(O):ce.setFromProjectionMatrix(ze,ii,O.reversedDepth),Ye=this.localClippingEnabled,be=le.init(this.clippingPlanes,Ye),A=Oe.get(T,g.length),A.init(),g.push(A),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let We=C.xr.getDepthSensingMesh();We!==null&&I(We,O,-1/0,C.sortObjects)}I(T,O,0,C.sortObjects),A.finish(),V!==null&&V.updateLights(b.state.lightsArray),C.sortObjects===!0&&A.sort(it,ht),Nt=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Nt&&Je.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),be===!0&&le.beginShadows();let q=b.state.shadowsArray;if(Re.render(q,T,O),be===!0&&le.endShadows(),(Z&&D.hasRenderPass())===!1){let We=A.opaque,Ce=A.transmissive;if(b.setupLights(),O.isArrayCamera){let L=O.cameras;if(Ce.length>0)for(let W=0,Y=L.length;W<Y;W++){let _e=L[W];F(We,Ce,T,_e)}Nt&&Je.render(T);for(let W=0,Y=L.length;W<Y;W++){let _e=L[W];P(A,T,_e,_e.viewport)}}else Ce.length>0&&F(We,Ce,T,O),Nt&&Je.render(T),P(A,T,O)}de!==null&&K===0&&(gt.updateMultisampleRenderTarget(de),gt.updateRenderTargetMipmap(de)),Z&&D.end(C),T.isScene===!0&&T.onAfterRender(C,T,O),Be.resetDefaultState(),ne=-1,ue=null,E.pop(),E.length>0?(b=E[E.length-1],gt.setTextureUnits(b.state.textureUnits),be===!0&&le.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,V!==null&&V.renderEnd()};function I(T,O,ee,Z){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)ee=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let We=O.isArrayCamera?ve:ce;if(!T.frustumCulled||T.intersectsFrustum(We)){Z&&at.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ze);let Ce=xe.update(T),L=T.material;L.visible&&A.push(T,Ce,L,ee,at.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let We=O.isArrayCamera?ve:ce;if(!T.frustumCulled||T.intersectsFrustum(We)){let Ce=xe.update(T),L=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),at.copy(T.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),at.copy(Ce.boundingSphere.center)),at.applyMatrix4(T.matrixWorld).applyMatrix4(ze)),Array.isArray(L)){let W=Ce.groups;for(let Y=0,_e=W.length;Y<_e;Y++){let pe=W[Y],Te=L[pe.materialIndex];Te&&Te.visible&&A.push(T,Ce,Te,ee,at.z,pe,O)}}else L.visible&&A.push(T,Ce,L,ee,at.z,null,O)}}}let Ae=T.children;for(let We=0,Ce=Ae.length;We<Ce;We++)I(Ae[We],O,ee,Z)}function P(T,O,ee,Z){let{opaque:q,transmissive:Ae,transparent:We}=T;b.setupLightsView(ee),be===!0&&le.setGlobalState(C.clippingPlanes,ee),Z&&ge.viewport(Ne.copy(Z)),q.length>0&&$(q,O,ee),Ae.length>0&&$(Ae,O,ee),We.length>0&&$(We,O,ee),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function F(T,O,ee,Z){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Z.id]===void 0){let pe=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Z.id]=new mn(1,1,{generateMipmaps:!0,type:pe?Mn:Gn,minFilter:Vs,samples:Math.max(4,ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ft.workingColorSpace})}let Ae=b.state.transmissionRenderTarget[Z.id],We=Z.viewport||Ne;Ae.setSize(We.z*C.transmissionResolutionScale,We.w*C.transmissionResolutionScale);let Ce=C.getRenderTarget(),L=C.getActiveCubeFace(),W=C.getActiveMipmapLevel();C.setRenderTarget(Ae),C.getClearColor(ie),Ie=C.getClearAlpha(),Ie<1&&C.setClearColor(16777215,.5),C.clear(),Nt&&Je.render(ee);let Y=C.toneMapping;C.toneMapping=Ri;let _e=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),b.setupLightsView(Z),be===!0&&le.setGlobalState(C.clippingPlanes,Z),$(T,ee,Z),gt.updateMultisampleRenderTarget(Ae),gt.updateRenderTargetMipmap(Ae),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let Te=0,$e=O.length;Te<$e;Te++){let Ze=O[Te],{object:nt,geometry:Gt,material:Fe,group:jt}=Ze;if(Fe.side===$t&&nt.layers.test(Z.layers)){let It=Fe.side;Fe.side=Tn,Fe.needsUpdate=!0,G(nt,ee,Z,Gt,Fe,jt),Fe.side=It,Fe.needsUpdate=!0,pe=!0}}pe===!0&&(gt.updateMultisampleRenderTarget(Ae),gt.updateRenderTargetMipmap(Ae))}C.setRenderTarget(Ce,L,W),C.setClearColor(ie,Ie),_e!==void 0&&(Z.viewport=_e),C.toneMapping=Y}function $(T,O,ee){let Z=O.isScene===!0?O.overrideMaterial:null;for(let q=0,Ae=T.length;q<Ae;q++){let We=T[q],{object:Ce,geometry:L,group:W}=We,Y=We.material;Y.allowOverride===!0&&Z!==null&&(Y=Z),Ce.layers.test(ee.layers)&&G(Ce,O,ee,L,Y,W)}}function G(T,O,ee,Z,q,Ae){V!==null&&q.isNodeMaterial&&V.setObject(T,q),T.onBeforeRender(C,O,ee,Z,q,Ae),T.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(C,O,ee,Z,T,Ae),q.transparent===!0&&q.side===$t&&q.forceSinglePass===!1?(q.side=Tn,q.needsUpdate=!0,C.renderBufferDirect(ee,O,Z,q,T,Ae),q.side=xs,q.needsUpdate=!0,C.renderBufferDirect(ee,O,Z,q,T,Ae),q.side=$t):C.renderBufferDirect(ee,O,Z,q,T,Ae),T.onAfterRender(C,O,ee,Z,q,Ae)}function k(T){let O=0;for(let ee of T)ee.texture!==null&&O++;return O}function te(T,O,ee){O.isScene!==!0&&(O=Dt);let Z=je.get(T),q=b.state.lights,Ae=b.state.shadowsArray,We=q.state.version,Ce=he.getParameters(T,q.state,Ae,O,ee,b.state.lightProbeGridArray),L=he.getProgramCacheKey(Ce),W=Z.programs;Z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,Z.fog=O.fog;let Y=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Z.envMap=R.get(T.envMap||Z.environment,Y),Z.envMapRotation=Z.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,W===void 0&&(T.addEventListener("dispose",wt),W=new Map,Z.programs=W,Z.programVariants=new Map);let _e=W.get(L);if(_e!==void 0){if(Z.currentProgram===_e&&Z.lightsStateVersion===We)return ke(T,Ce),_e}else Ce.uniforms=he.getUniforms(T),V!==null&&T.isNodeMaterial&&V.build(T,ee,Ce),T.onBeforeCompile(Ce,C),_e=he.acquireProgram(Ce,L),W.set(L,_e),Z.uniforms=Ce.uniforms;let pe=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(pe.clippingPlanes=le.uniform),ke(T,Ce),Z.needsLights=rt(T),Z.lightsStateVersion=We,Z.needsLights&&(pe.ambientLightColor.value=q.state.ambient,pe.sunLights.value=q.state.sun,pe.sunLightShadows.value=q.state.sunShadow,pe.directionalLights.value=q.state.directional,pe.directionalLightShadows.value=q.state.directionalShadow,pe.spotLights.value=q.state.spot,pe.spotLightShadows.value=q.state.spotShadow,pe.rectAreaLights.value=q.state.rectArea,pe.ltc_1.value=q.state.rectAreaLTC1,pe.ltc_2.value=q.state.rectAreaLTC2,pe.pointLights.value=q.state.point,pe.pointLightShadows.value=q.state.pointShadow,pe.hemisphereLights.value=q.state.hemi,pe.sunShadowMatrix.value=q.state.sunShadowMatrix,pe.sunShadowCascade.value=q.state.sunShadowCascade,pe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,pe.spotLightMatrix.value=q.state.spotLightMatrix,pe.spotLightMap.value=q.state.spotLightMap,pe.pointShadowMatrix.value=q.state.pointShadowMatrix),Z.numLightProbeGrids=k(b.state.lightProbeGridArray),Z.currentProgram=_e,Z.uniformsList=null,_e}function j(T,O,ee,Z,q){let Ae=je.get(T),We=Ae.currentProgram.id+","+Z+","+q,Ce=Ae.programVariants.get(We);return Ce===void 0?(Ce=te(T,O,ee),Ae.programVariants.set(We,Ce)):(Ae.currentProgram=Ce,Ae.uniformsList=null,Ae.outputColorSpace=Z,Ae.toneMapping=q),Ce}function fe(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=zr.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function ke(T,O){let ee=je.get(T);ee.outputColorSpace=O.outputColorSpace,ee.batching=O.batching,ee.batchingColor=O.batchingColor,ee.instancing=O.instancing,ee.instancingColor=O.instancingColor,ee.instancingMorph=O.instancingMorph,ee.skinning=O.skinning,ee.morphTargets=O.morphTargets,ee.morphNormals=O.morphNormals,ee.morphColors=O.morphColors,ee.morphTargetsCount=O.morphTargetsCount,ee.numClippingPlanes=O.numClippingPlanes,ee.numIntersection=O.numClipIntersection,ee.vertexAlphas=O.vertexAlphas,ee.vertexTangents=O.vertexTangents,ee.toneMapping=O.toneMapping}function et(T,O,ee,Z,q){O.isScene!==!0&&(O=Dt),gt.resetTextureUnits();let Ae=O.fog,We=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?O.environment:null,Ce=de===null?C.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Ft.workingColorSpace,L=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,W=R.get(Z.envMap||We,L),Y=Z.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,_e=!!ee.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),pe=!!ee.morphAttributes.position,Te=!!ee.morphAttributes.normal,$e=!!ee.morphAttributes.color,Ze=Ri;Z.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Ze=C.toneMapping);let nt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Gt=nt!==void 0?nt.length:0,Fe=je.get(Z),jt=b.state.lights;if(be===!0&&(Ye===!0||T!==ue)){let Ht=T===ue&&Z.id===ne;le.setState(Z,T,Ht)}let It=!1,At=!1;Z.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==jt.state.version||q.isBatchedMesh&&Fe.batching===!1||!q.isBatchedMesh&&Fe.batching===!0||q.isBatchedMesh&&Fe.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Fe.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Fe.instancing===!1||!q.isInstancedMesh&&Fe.instancing===!0||q.isSkinnedMesh&&Fe.skinning===!1||!q.isSkinnedMesh&&Fe.skinning===!0||q.isInstancedMesh&&Fe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Fe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Fe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Fe.instancingMorph===!1&&q.morphTexture!==null||Fe.envMap!==W||Z.fog===!0&&Fe.fog!==Ae||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==le.numPlanes||Fe.numIntersection!==le.numIntersection)||Fe.vertexAlphas!==Y||Fe.vertexTangents!==_e||Fe.morphTargets!==pe||Fe.morphNormals!==Te||Fe.morphColors!==$e||Fe.morphTargetsCount!==Gt||Fe.numLightProbeGrids!==k(b.state.lightProbeGridArray)?It=!0:(Fe.outputColorSpace!==Ce||Fe.toneMapping!==Ze)&&(At=!0):(It=!0,Fe.__version=Z.version);let xt=Fe.currentProgram;(It===!0||At===!0)&&(xt=At===!0?j(Z,O,q,Ce,Ze):te(Z,O,q),V&&Z.isNodeMaterial&&V.onUpdateProgram(Z,xt,Fe));let pn=!1,Vt=!1,Rt=!1,Mt=xt.getUniforms(),Ot=Fe.uniforms;if(ge.useProgram(xt.program)&&(pn=!0,Vt=!0,Rt=!0),Z.id!==ne&&(ne=Z.id,Vt=!0),pn||ue!==T){ge.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Mt.setValue(z,"projectionMatrix",T.projectionMatrix),Mt.setValue(z,"viewMatrix",T.matrixWorldInverse);let Qt=Mt.map.cameraPosition;Qt!==void 0&&Qt.setValue(z,bt.setFromMatrixPosition(T.matrixWorld)),ot.logarithmicDepthBuffer&&Mt.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Mt.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),ue!==T&&(ue=T,Vt=!0,Rt=!0)}if(Fe.needsLights&&(jt.state.sunShadowMap.length>0&&Mt.setValue(z,"sunShadowMap",jt.state.sunShadowMap,gt),jt.state.directionalShadowMap.length>0&&Mt.setValue(z,"directionalShadowMap",jt.state.directionalShadowMap,gt),jt.state.spotShadowMap.length>0&&Mt.setValue(z,"spotShadowMap",jt.state.spotShadowMap,gt),jt.state.pointShadowMap.length>0&&Mt.setValue(z,"pointShadowMap",jt.state.pointShadowMap,gt)),q.isSkinnedMesh){Mt.setOptional(z,q,"bindMatrix"),Mt.setOptional(z,q,"bindMatrixInverse");let Ht=q.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),Mt.setValue(z,"boneTexture",Ht.boneTexture,gt))}q.isBatchedMesh&&(Mt.setOptional(z,q,"batchingTexture"),Mt.setValue(z,"batchingTexture",q._matricesTexture,gt),Mt.setOptional(z,q,"batchingIdTexture"),Mt.setValue(z,"batchingIdTexture",q._indirectTexture,gt),Mt.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&Mt.setValue(z,"batchingColorTexture",q._colorsTexture,gt));let Sn=ee.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&U.update(q,ee,xt),(Vt||Fe.receiveShadow!==q.receiveShadow)&&(Fe.receiveShadow=q.receiveShadow,Mt.setValue(z,"receiveShadow",q.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&O.environment!==null&&(Ot.envMapIntensity.value=O.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=kv()),Vt){if(Mt.setValue(z,"toneMappingExposure",C.toneMappingExposure),Fe.needsLights&&De(Ot,Rt),Ae&&Z.fog===!0&&Pe.refreshFogUniforms(Ot,Ae),Pe.refreshMaterialUniforms(Ot,Z,oe,He,b.state.transmissionRenderTarget[T.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let Ht=S,Qt=0;for(let qn of b.state.lightProbeGridArray)qn.texture!==null&&(Ht.textures[Qt]=qn.texture,Ht.min[Qt]=qn.boundingBox.min,Ht.max[Qt]=qn.boundingBox.max,Ht.resolution[Qt]=qn.resolution,Ht.intensity[Qt]=qn.intensity,Qt++);for(let qn in Ht)Ht[qn].length=Qt;Ot.probesSH.value=Ht.textures,Ot.probesMin.value=Ht.min,Ot.probesMax.value=Ht.max,Ot.probesResolution.value=Ht.resolution,Ot.probesIntensity.value=Ht.intensity}zr.upload(z,fe(Fe),Ot,gt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(zr.upload(z,fe(Fe),Ot,gt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Mt.setValue(z,"center",q.center),Mt.setValue(z,"modelViewMatrix",q.modelViewMatrix),Mt.setValue(z,"normalMatrix",q.normalMatrix),Mt.setValue(z,"modelMatrix",q.matrixWorld),Z.uniformsGroups!==void 0){let Ht=Z.uniformsGroups;for(let Qt=0,qn=Ht.length;Qt<qn;Qt++){let Xu=Ht[Qt];Le.update(Xu,xt),Le.bind(Xu,xt)}}return xt}function De(T,O){T.ambientLightColor.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function rt(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(T,O,ee){let Z=je.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),je.get(T.texture).__webglTexture=O,je.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ee,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let ee=je.get(T);ee.__webglFramebuffer=O,ee.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,ee=0){de=T,se=O,K=ee;let Z=null,q=!1,Ae=!1;if(T){let Ce=je.get(T);if(Ce.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(z.FRAMEBUFFER,Ce.__webglFramebuffer),Ne.copy(T.viewport),Ve.copy(T.scissor),ut=T.scissorTest,ge.viewport(Ne),ge.scissor(Ve),ge.setScissorTest(ut),ne=-1;return}else if(Ce.__webglFramebuffer===void 0)gt.setupRenderTarget(T);else if(Ce.__hasExternalTextures)gt.rebindTextures(T,je.get(T.texture).__webglTexture,je.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Y=T.depthTexture;if(Ce.__boundDepthTexture!==Y){if(Y!==null&&je.has(Y)&&(T.width!==Y.image.width||T.height!==Y.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(T)}}let L=T.texture;(L.isData3DTexture||L.isDataArrayTexture||L.isCompressedArrayTexture)&&(Ae=!0);let W=je.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(W[O])?Z=W[O][ee]:Z=W[O],q=!0):T.samples>0&&gt.useMultisampledRTT(T)===!1?Z=je.get(T).__webglMultisampledFramebuffer:Array.isArray(W)?Z=W[ee]:Z=W,Ne.copy(T.viewport),Ve.copy(T.scissor),ut=T.scissorTest}else Ne.copy(Se).multiplyScalar(oe).round(),Ve.copy(Qe).multiplyScalar(oe).round(),ut=vt;if(ee!==0&&(Z=H),ge.bindFramebuffer(z.FRAMEBUFFER,Z)&&ge.drawBuffers(T,Z),ge.viewport(Ne),ge.scissor(Ve),ge.setScissorTest(ut),q){let Ce=je.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ce.__webglTexture,ee)}else if(Ae){let Ce=O;for(let L=0;L<T.textures.length;L++){let W=je.get(T.textures[L]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+L,W.__webglTexture,ee,Ce)}}else if(T!==null&&ee!==0){let Ce=je.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ce.__webglTexture,ee)}ne=-1};function st(T){let O=je.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=ot.textureFormatReadable(T.format),O.__typeReadable=ot.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,ee,Z,q,Ae,We,Ce=0){if(!(T&&T.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let L=je.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&We!==void 0&&(L=L[We]),Array.isArray(L)&&(L=L[0]),L){let W=ge.getBoundFramebuffer(z.READ_FRAMEBUFFER);ge.bindFramebuffer(z.READ_FRAMEBUFFER,L);try{let Y=T.textures[Ce],_e=Y.format,pe=Y.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ce);let Te=st(Y);if(Te.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-Z&&ee>=0&&ee<=T.height-q&&z.readPixels(O,ee,Z,q,Ee.convert(_e),Ee.convert(pe),Ae)}finally{ge.bindFramebuffer(z.READ_FRAMEBUFFER,W)}}},this.readRenderTargetPixelsAsync=async function(T,O,ee,Z,q,Ae,We,Ce=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let L=je.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&We!==void 0&&(L=L[We]),Array.isArray(L)&&(L=L[0]),L)if(O>=0&&O<=T.width-Z&&ee>=0&&ee<=T.height-q){let W=ge.getBoundFramebuffer(z.READ_FRAMEBUFFER);ge.bindFramebuffer(z.READ_FRAMEBUFFER,L);let Y=T.textures[Ce],_e=Y.format,pe=Y.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ce);let Te=st(Y);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,$e),z.bufferData(z.PIXEL_PACK_BUFFER,Ae.byteLength,z.STREAM_READ),z.readPixels(O,ee,Z,q,Ee.convert(_e),Ee.convert(pe),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(z.READ_FRAMEBUFFER,W);let Ze=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await xd(z,Ze,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,$e),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ae),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer($e),z.deleteSync(Ze),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,ee=0){let Z=Math.pow(2,-ee),q=Math.floor(T.image.width*Z),Ae=Math.floor(T.image.height*Z),We=O!==null?O.x:0,Ce=O!==null?O.y:0;gt.setTexture2D(T,0),ge.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,ee,0,0,We,Ce,q,Ae),ge.unbindTexture()},this.copyTextureToTexture=function(T,O,ee=null,Z=null,q=0,Ae=0){let We,Ce,L,W,Y,_e,pe,Te,$e,Ze=T.isCompressedTexture?T.mipmaps[Ae]:T.image;if(ee!==null)We=ee.max.x-ee.min.x,Ce=ee.max.y-ee.min.y,L=ee.isBox3?ee.max.z-ee.min.z:1,W=ee.min.x,Y=ee.min.y,_e=ee.isBox3?ee.min.z:0;else{let Mt=Math.pow(2,-q);We=Math.floor(T.width*Mt),Ce=Math.floor(T.height*Mt),T.isDataArrayTexture?L=Ze.depth:T.isData3DTexture?L=Math.floor(Ze.depth*Mt):L=1,W=0,Y=0,_e=0}Z!==null?(pe=Z.x,Te=Z.y,$e=Z.z):(pe=0,Te=0,$e=0);let nt=Ee.convert(O.format),Gt=Ee.convert(O.type),Fe;O.isData3DTexture?(gt.setTexture3D(O,0),Fe=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(gt.setTexture2DArray(O,0),Fe=z.TEXTURE_2D_ARRAY):(gt.setTexture2D(O,0),Fe=z.TEXTURE_2D),ge.activeTexture(z.TEXTURE0),ge.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),ge.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ge.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let jt=ge.getParameter(z.UNPACK_ROW_LENGTH),It=ge.getParameter(z.UNPACK_IMAGE_HEIGHT),At=ge.getParameter(z.UNPACK_SKIP_PIXELS),xt=ge.getParameter(z.UNPACK_SKIP_ROWS),pn=ge.getParameter(z.UNPACK_SKIP_IMAGES);ge.pixelStorei(z.UNPACK_ROW_LENGTH,Ze.width),ge.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ze.height),ge.pixelStorei(z.UNPACK_SKIP_PIXELS,W),ge.pixelStorei(z.UNPACK_SKIP_ROWS,Y),ge.pixelStorei(z.UNPACK_SKIP_IMAGES,_e);let Vt=T.isDataArrayTexture||T.isData3DTexture,Rt=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let Mt=je.get(T),Ot=je.get(O),Sn=je.get(Mt.__renderTarget),Ht=je.get(Ot.__renderTarget);ge.bindFramebuffer(z.READ_FRAMEBUFFER,Sn.__webglFramebuffer),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Qt=0;Qt<L;Qt++)Vt&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,je.get(T).__webglTexture,q,_e+Qt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,je.get(O).__webglTexture,Ae,$e+Qt)),z.blitFramebuffer(W,Y,W+We,Y+Ce,pe,Te,pe+We,Te+Ce,z.DEPTH_BUFFER_BIT,z.NEAREST);ge.bindFramebuffer(z.READ_FRAMEBUFFER,null),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||je.has(T)){let Mt=je.get(T),Ot=je.get(O);ge.bindFramebuffer(z.READ_FRAMEBUFFER,X),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,J);for(let Sn=0;Sn<L;Sn++)Vt?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Mt.__webglTexture,q,_e+Sn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Mt.__webglTexture,q),Rt?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ot.__webglTexture,Ae,$e+Sn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ot.__webglTexture,Ae),q!==0?z.blitFramebuffer(W,Y,W+We,Y+Ce,pe,Te,pe+We,Te+Ce,z.COLOR_BUFFER_BIT,z.NEAREST):Rt?z.copyTexSubImage3D(Fe,Ae,pe,Te,$e+Sn,W,Y,We,Ce):z.copyTexSubImage2D(Fe,Ae,pe,Te,W,Y,We,Ce);ge.bindFramebuffer(z.READ_FRAMEBUFFER,null),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Rt?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Fe,Ae,pe,Te,$e,We,Ce,L,nt,Gt,Ze.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Fe,Ae,pe,Te,$e,Ze.width,Ze.height,L,nt,Ze.data):z.texSubImage3D(Fe,Ae,pe,Te,$e,We,Ce,L,nt,Gt,Ze):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ae,pe,Te,We,Ce,nt,Gt,Ze.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ae,pe,Te,Ze.width,Ze.height,nt,Ze.data):z.texSubImage2D(z.TEXTURE_2D,Ae,pe,Te,We,Ce,nt,Gt,Ze);ge.pixelStorei(z.UNPACK_ROW_LENGTH,jt),ge.pixelStorei(z.UNPACK_IMAGE_HEIGHT,It),ge.pixelStorei(z.UNPACK_SKIP_PIXELS,At),ge.pixelStorei(z.UNPACK_SKIP_ROWS,xt),ge.pixelStorei(z.UNPACK_SKIP_IMAGES,pn),Ae===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Fe),ge.unbindTexture()},this.initRenderTarget=function(T){je.get(T).__webglFramebuffer===void 0&&gt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?gt.setTextureCube(T,0):T.isData3DTexture?gt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?gt.setTexture2DArray(T,0):gt.setTexture2D(T,0),ge.unbindTexture()},this.resetState=function(){se=0,K=0,de=null,ge.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}};var Vr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Kn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Gv=new zs(-1,1,1,-1,0,1),Tu=class extends Wt{constructor(){super(),this.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new _t([0,2,0,0,2,0],2))}},Vv=new Tu,ys=class{constructor(e){this._mesh=new mt(Vv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Gv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Wr=class extends Kn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof an?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=is.clone(e.uniforms),this.material=new an({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ys(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var fo=class extends Kn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Xc=class extends Kn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var po=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new me);this._width=i.width,this._height=i.height,t=new mn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Mn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Wr(Vr),this.copyPass.material.blending=ji,this.timer=new Ya}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}fo!==void 0&&(a instanceof fo?i=!0:a instanceof Xc&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var mo=class extends Kn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new qe}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var rp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var qs=class n extends Kn{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new me(e.x,e.y):new me(256,256),this.clearColor=new qe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new mn(r,a,{type:Mn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new mn(r,a,{type:Mn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new mn(r,a,{type:Mn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=rp;this.highPassUniforms=is.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new an({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new me(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=is.clone(Vr.uniforms),this.blendMaterial=new an({uniforms:this.copyUniforms,vertexShader:Vr.vertexShader,fragmentShader:Vr.fragmentShader,premultipliedAlpha:!0,blending:wn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new qe,this._oldClearAlpha=1,this._basic=new Ct,this._fsQuad=new ys(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new me(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new an({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new me(.5,.5)},direction:{value:new me(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new an({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};qs.BlurDirectionX=new me(1,0);qs.BlurDirectionY=new me(0,1);var go={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var xo=class extends Kn{constructor(){super(),this.isOutputPass=!0,this.uniforms=is.clone(go.uniforms),this.material=new Pr({name:go.name,uniforms:this.uniforms,vertexShader:go.vertexShader,fragmentShader:go.fragmentShader}),this._fsQuad=new ys(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ft.getTransfer(this._outputColorSpace)===Zt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Za?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ja?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$a?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ka?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ja?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Gs?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Qa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function on(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Wt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=ap(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let f=0;f<a[h].length;++f)p.push(a[h][f][d]);let m=ap(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function ap(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?zn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new rn(a,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,p=h.count;d<p;d++)for(let m=0;m<t;m++){let f=h.getComponent(d,m);o.setComponent(d+u,m,f)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var cp=new Float64Array(1),op=new Int32Array(cp.buffer);function qc(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t=n.getIndex(),i=Object.values(n.attributes),s=0;for(let b of i)s+=b.itemSize;let r=i.length>0?i[0].count:0,a=t?t.count:r,o=e*.5,l=Math.pow(10,Math.log10(1/e)),c=o*l,h=new Float64Array(r*s),u=0;for(let b of i){let g=b.itemSize;for(let E=0;E<r;E++)for(let D=0;D<g;D++){let C=Math.trunc(b.getComponent(E,D)*l+c)+0;h[E*s+u+D]=C===C?C:.5}u+=g}let d=1;for(;d<r*2;)d<<=1;let p=d-1,m=new Uint32Array(d).fill(4294967295),f=new Uint32Array(r).fill(4294967295),x=new Uint32Array(r),_=new Uint32Array(a),v=0;for(let b=0;b<a;b++){let g=t?t.getX(b):b,E=f[g];if(E===4294967295){let D=g*s,C=-2128831035;for(let V=0;V<s;V++)cp[0]=h[D+V],C^=op[0]^op[1],C=Math.imul(C,2654435761),C^=C>>>16;C=Math.imul(C,2246822507),C^=C>>>13,C=Math.imul(C,3266489909),C^=C>>>16;let B=C&p;for(;;){let V=m[B];if(V===4294967295){x[v]=g,E=v++,m[B]=g;break}let H=V*s,X=!0;for(let J=0;J<s;J++)if(h[H+J]!==h[D+J]){X=!1;break}if(X){E=f[V];break}B=B+1&p}f[g]=E}_[b]=E}let y=x.subarray(0,v),S=new Map,A=n.clone();for(let b in n.attributes)A.setAttribute(b,lp(n.attributes[b],y,S));for(let b in n.morphAttributes)A.morphAttributes[b]=n.morphAttributes[b].map(g=>lp(g,y,S));return A.setIndex(v>65535?new Us(_.buffer,1):new Ns(_,1)),A}function lp(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,a=i?t.get(s):void 0;if(a===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];a=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),a.setUsage(s.usage),i&&t.set(s,a)}let o=i?new n.constructor(a,n.itemSize,n.offset,n.normalized):a;return o.name=n.name,i||(o.gpuType=n.gpuType),o}var ln="#05060a",lt=Math.PI*2,ai={melee:{c:"#ff2a55",d:"#8c1030",l:"#ff8fa6"},gun:{c:"#14c4f5",d:"#0a5b86",l:"#a6f1ff"},blast:{c:"#ffb400",d:"#a35400",l:"#ffe98a"}};function we(n,e,t,i=5,s=!0){n.beginPath(),e.forEach((r,a)=>r.length===2?n[a?"lineTo":"moveTo"](r[0],r[1]):n.quadraticCurveTo(...r)),s&&n.closePath(),t&&(n.fillStyle=t,n.fill()),i&&(n.lineWidth=i,n.strokeStyle=ln,n.lineJoin="round",n.stroke())}function ri(n,e,t,i,s,r,a,o,l=.38,c=.72){let h=n.createLinearGradient(e,t,i,s);return h.addColorStop(0,r),h.addColorStop(l,r),h.addColorStop(l+.01,a),h.addColorStop(c,a),h.addColorStop(c+.01,o),h.addColorStop(1,o),h}function Vn(n,e,t,i=0){for(let s=0;s<e;s++)n.save(),n.rotate(s/e*lt+i),(Ms[0]||Ms[1]!==1)&&(n.translate(Ms[0],0),n.scale(1-Ms[0]*.006,Ms[1])),t(s),n.restore()}function vo(n,e,t,i,s,r,a=5){n.lineCap="butt",a&&(n.beginPath(),n.arc(0,0,e,t,i),n.lineWidth=s+a*2,n.strokeStyle=ln,n.stroke()),n.beginPath(),n.arc(0,0,e,t,i),n.lineWidth=s,n.strokeStyle=r,n.stroke()}function Qn(n,e,t,i){n.save(),n.shadowColor=e,n.shadowBlur=t,i(),n.restore()}function Wv(n,e,t){vo(n,76,0,lt,25,"#2c3440",5.5),vo(n,85.5,0,lt,6,"#a9b7c6",0),vo(n,81.5,0,lt,2.5,"#5c697a",0),vo(n,66,0,lt,5,"#141922",0),Vn(n,t*6,()=>{n.beginPath(),n.moveTo(68,0),n.lineTo(80,0),n.lineWidth=2,n.strokeStyle="rgba(5,6,10,.7)",n.stroke()}),Vn(n,t,()=>{let i=lt/t*.33,s=65,r=88;n.beginPath(),n.arc(0,0,r,-i,i),n.lineTo(Math.cos(i*.8)*s,Math.sin(i*.8)*s),n.arc(0,0,s,i*.8,-i*.8,!0),n.closePath(),n.fillStyle=e.c,n.fill(),n.save(),n.clip(),n.beginPath(),n.arc(0,0,66,-i,i),n.lineWidth=11,n.strokeStyle=e.d,n.stroke(),n.fillStyle=e.d;for(let a=72;a<80;a+=3.6)for(let o=-i;o<i;o+=.052){let l=(80-a)/9*1.5;n.beginPath(),n.arc(Math.cos(o+a%2*.02)*a,Math.sin(o+a%2*.02)*a,l,0,lt),n.fill()}n.beginPath(),n.arc(0,0,87,-i,i),n.lineWidth=5,n.strokeStyle=e.l,n.stroke(),n.beginPath(),n.moveTo(64,-7),n.lineTo(76,-7),n.lineTo(80,0),n.lineTo(76,7),n.lineTo(64,7),n.lineWidth=2.6,n.strokeStyle=ln,n.stroke(),n.restore(),n.beginPath(),n.arc(0,0,r,-i,i),n.lineTo(Math.cos(i*.8)*s,Math.sin(i*.8)*s),n.arc(0,0,s,i*.8,-i*.8,!0),n.closePath(),n.lineWidth=4,n.strokeStyle=ln,n.stroke()}),Vn(n,t,()=>{n.beginPath(),n.arc(77,0,4.6,0,lt),n.fillStyle="#d5dfea",n.fill(),n.lineWidth=2.6,n.strokeStyle=ln,n.stroke()},lt/t/2)}var Xv={vibrosword(n){let e=ai.melee;Vn(n,2,()=>{let t=[[60,-62],[104,-70,118,-22],[127,12,104,58],[112,16,94,-14],[84,-34,60,-34]];Qn(n,e.c,14,()=>we(n,t,"#e9f2fb",6)),n.save(),we(n,t,null,0),n.clip(),we(n,[[60,-62],[100,-64,110,-20],[117,10,104,58],[104,14,92,-10],[82,-30,60,-34]],"#9fb0c4",0),n.restore(),we(n,t,null,6),n.beginPath(),n.moveTo(72,-58),n.quadraticCurveTo(108,-60,116,-20),n.quadraticCurveTo(122,8,108,44),n.lineWidth=4,n.strokeStyle=e.c,n.stroke()})},chainaxe(n){let e=ai.melee;Vn(n,3,()=>{let t=[];for(let i=0;i<=9;i++){let s=-.46+.92*i/9;if(t.push([Math.cos(s)*118,Math.sin(s)*118]),i<9){let r=s+.055;t.push([Math.cos(r)*127,Math.sin(r)*127])}}we(n,[[72,-16],[92,-44],...t,[92,44],[72,16]],"#d5dee8",5.5),we(n,[[74,-12],[92,-34],[108,-36],[112,0],[108,36],[92,34],[74,12]],e.c,4.5),we(n,[[78,4],[110,6],[106,32],[93,30]],e.d,0),we(n,[[90,-28],[105,-30],[107,-22],[88,-20]],e.l,0)})},plasmascythe(n){let e={c:"#b44dff",d:"#5a1a99",l:"#e6c2ff"};Vn(n,2,()=>{let t=[[58,60],[122,40,118,-26],[112,-60,78,-92],[96,-50,92,-18],[88,22,58,38]];Qn(n,"#c86bff",24,()=>we(n,t,e.c,5.5)),n.save(),we(n,t,null,0),n.clip(),we(n,[[64,62],[132,40,126,-30],[118,-64,78,-92],[106,-52,104,-20],[100,26,60,50]],"#fbe9ff",0),n.restore(),we(n,t,null,5.5)})},hydrohammer(n){let e=ai.melee;Vn(n,4,()=>{we(n,[[84,-11],[104,-11],[104,11],[84,11]],ri(n,0,-11,0,11,"#f3f8ff","#a9b7c6","#5f6c7c"),5),we(n,[[101,-29],[120,-29],[126,-22],[126,22],[120,29],[101,29]],ri(n,0,-29,0,29,e.l,e.c,e.d,.2,.68),5.5),we(n,[[107,-29],[112,-29],[112,29],[107,29]],"#fcee0a",3)})},gatling(n){let e=ai.gun;Vn(n,6,()=>{for(let t of[-9,0,9])we(n,[[88,t-4.5],[122,t-4.5],[122,t+4.5],[88,t+4.5]],ri(n,0,t-4.5,0,t+4.5,"#eef5fb","#93a2b3","#525f6e"),3.5);we(n,[[108,-16],[114,-16],[114,16],[108,16]],e.c,4),n.fillStyle="#ffd23d";for(let t of[-9,0,9])n.beginPath(),n.arc(123,t,2.6,0,lt),n.fill()})},shotgun(n){let e={c:"#ff7a1a",d:"#9c3600",l:"#ffc78f"};Vn(n,6,()=>{we(n,[[88,-14],[112,-14],[112,14],[88,14]],ri(n,0,-14,0,14,e.l,e.c,e.d,.25,.7),5),we(n,[[110,-16],[123,-16],[123,16],[110,16]],ri(n,0,-16,0,16,"#fff3a8","#f0c02a","#9a6a08"),5)})},railgun(n){let e=ai.gun;n.save(),we(n,[[-126,-20],[-104,-42],[-78,-36],[-78,36],[-104,42],[-126,20]],e.d,5.5),we(n,[[-118,-14],[-102,-30],[-92,-28],[-92,28],[-102,30],[-118,14]],e.c,4),Qn(n,"#6ff",22,()=>we(n,[[84,-7],[126,-7],[126,7],[84,7]],"#eaffff",0));for(let t of[-1,1]){n.save(),n.scale(1,t),we(n,[[76,8],[126,8],[126,20],[112,27],[76,34]],t<0?"#c4d0dd":"#7d8b9b",5.5);for(let i of[90,102,114])we(n,[[i,9],[i+5,9],[i+5,19],[i,19]],e.c,2.5);n.restore()}n.restore()},smartpistol(n){let e={c:"#2fe39a",d:"#0c7a55",l:"#b5ffdc"};Vn(n,2,()=>{we(n,[[84,30],[100,34],[110,16],[126,10],[124,-52],[104,-56],[98,-18],[84,-10]],ri(n,84,0,126,0,"#5d6b7b","#aebccb","#eef4fa",.35,.75),5.5),we(n,[[108,-52],[120,-50],[121,-4],[109,0]],e.c,4),Qn(n,e.c,14,()=>{n.fillStyle="#eafff6",n.beginPath(),n.arc(114,-58,5,0,lt),n.fill()})})},missilepod(n){let e=ai.blast;Vn(n,4,()=>{for(let t of[-17,0,17])we(n,[[104,t-7],[114,t-7],[128,t-5,128,t],[128,t+5,114,t+7],[104,t+7]],"#ff2a55",4);we(n,[[84,-30],[110,-30],[110,30],[84,30]],ri(n,0,-30,0,30,e.l,e.c,e.d,.2,.7),5.5),n.fillStyle=ln;for(let t of[-20,0,20])we(n,[[90,t-5],[104,t-9],[104,t+1],[90,t+5]],ln,0)})},grenade(n){let e={c:"#8bd943",d:"#3e7413",l:"#dcff9f"};Vn(n,6,()=>{n.beginPath(),n.arc(106,0,20,0,lt),n.fillStyle=e.c,n.fill(),n.save(),n.clip(),n.beginPath(),n.arc(98,6,20,0,lt),n.fillStyle=e.d,n.globalAlpha=.55,n.fill(),n.globalAlpha=1,n.beginPath(),n.arc(112,-8,6,0,lt),n.fillStyle=e.l,n.fill(),n.restore(),n.lineWidth=5.5,n.strokeStyle=ln,n.beginPath(),n.arc(106,0,20,0,lt),n.stroke(),we(n,[[103,-20],[108,-20],[108,20],[103,20]],"#fcee0a",3)})},flamer(n){let e={c:"#ff5a1f",d:"#94220a",l:"#ffc06b"};Vn(n,3,()=>{let t=[[98,-18],[122,-10,126,26],[128,54,104,78],[112,44,96,30],[92,10,98,-18]];Qn(n,"#ff7a1a",20,()=>we(n,t,"#ff4a1a",5.5)),we(n,[[102,-8],[116,2,118,26],[118,42,108,58],[112,34,101,24],[99,10,102,-8]],"#ffd23d",0),we(n,[[80,-34],[104,-38],[116,-18],[110,2],[80,6]],ri(n,0,-38,0,6,"#dfe8f1","#8e9cad","#4d5967",.3,.7),5.5)})},emp(n){let e={c:"#3d7bff",d:"#152f93",l:"#b8d2ff"};vo(n,112,0,lt,9,"#1b2b66",5),Qn(n,"#6fb0ff",20,()=>{n.beginPath();for(let t=0;t<=48;t++){let i=t/48*lt,s=112+(t%2?7:-7);n.lineTo(Math.cos(i)*s,Math.sin(i)*s)}n.closePath(),n.lineWidth=4,n.strokeStyle="#dff0ff",n.lineJoin="miter",n.stroke()}),Vn(n,6,()=>{we(n,[[92,-13],[122,-15],[127,0],[122,15],[92,13]],ri(n,0,-15,0,15,e.l,e.c,e.d,.25,.7),5.5),we(n,[[104,-9],[115,-9],[115,9],[104,9]],"#eaf6ff",3)})}},qv={vibrosword:[ai.melee,4],chainaxe:[ai.melee,3],plasmascythe:[{c:"#b44dff",d:"#5a1a99",l:"#e6c2ff"},4],hydrohammer:[ai.melee,4],gatling:[ai.gun,6],shotgun:[{c:"#ff7a1a",d:"#9c3600",l:"#ffc78f"},6],railgun:[ai.gun,5],smartpistol:[{c:"#2fe39a",d:"#0c7a55",l:"#b5ffdc"},4],missilepod:[ai.blast,4],grenade:[{c:"#8bd943",d:"#3e7413",l:"#dcff9f"},6],flamer:[{c:"#ff5a1f",d:"#94220a",l:"#ffc06b"},3],emp:[{c:"#3d7bff",d:"#152f93",l:"#b8d2ff"},6]},Yv={vibrosword:[-9,1.12],chainaxe:[-10,1.2],plasmascythe:[-6,1.1],hydrohammer:[-10,1.25],gatling:[-13,1.35],shotgun:[-12,1.15],railgun:[0,1.15],smartpistol:[-8,1.15],missilepod:[-10,1.25],grenade:[-7,1.25],flamer:[-6,1.12],emp:[-4,1.2]},Ms=[0,1];function Au(n,e){Ms=[0,1],Wv(n,...qv[e]),Ms=Yv[e],Xv[e](n),Ms=[0,1]}var Jt=41,ct=(n,e,t,i=0)=>{for(let s=0;s<e;s++)n.save(),n.rotate(s/e*lt+i),t(s),n.restore()};function Xt(n,e,t,i,s=5){n.beginPath(),n.arc(0,0,t,0,lt),n.arc(0,0,e,0,lt,!0),n.fillStyle=i,n.fill(),s&&(n.lineWidth=s,n.strokeStyle=ln,n.beginPath(),n.arc(0,0,t,0,lt),n.stroke(),n.beginPath(),n.arc(0,0,e,0,lt),n.stroke())}function Bt(n,e,t,i,s,r=4){n.beginPath(),n.arc(e,t,i,0,lt),s&&(n.fillStyle=s,n.fill()),r&&(n.lineWidth=r,n.strokeStyle=ln,n.stroke())}function yt(n,e,t,i,s=0){n.lineJoin=n.lineCap="round";let r=()=>{n.beginPath(),e.forEach((a,o)=>a.length===2?n[o?"lineTo":"moveTo"](a[0],a[1]):a.length===4?n.quadraticCurveTo(...a):n.bezierCurveTo(...a))};s&&(r(),n.lineWidth=t+s*2,n.strokeStyle=ln,n.stroke()),r(),n.lineWidth=t,n.strokeStyle=i,n.stroke()}function Yc(n,e,t,i,s,r,a,o=5){let l=()=>{n.beginPath(),n.arc(0,0,t,-i,i),n.arc(0,0,e,i,-i,!0),n.closePath()};l(),n.fillStyle=s,n.fill(),n.save(),n.clip();let c=t-e;n.lineWidth=c*.5,n.strokeStyle=r,n.beginPath(),n.arc(0,0,e,-i,i),n.stroke(),n.fillStyle=r;for(let h=0;h<4;h++){let u=e+c*(.32+h*.1),d=.07*80/u;for(let p=-i-d;p<i+d;p+=d)n.beginPath(),n.arc(Math.cos(p+h%2*d/2)*u,Math.sin(p+h%2*d/2)*u,c*.055*(1-h*.2),0,lt),n.fill()}n.lineWidth=c*.2,n.strokeStyle=a,n.beginPath(),n.arc(0,0,t-1,-i,i),n.stroke(),n.restore(),o&&(l(),n.lineWidth=o,n.strokeStyle=ln,n.lineJoin="round",n.stroke())}function Zv(n,e){e.forEach((t,i)=>t.length===2?n[i?"lineTo":"moveTo"](t[0],t[1]):n.quadraticCurveTo(...t)),n.closePath()}function Li(n,e,t){n.save(),n.beginPath(),Zv(n,e),n.clip(),t(),n.restore()}function _o(n,e,t,i=5,s="#d5dfea"){Bt(n,e,t,i,s,3),yt(n,[[e-i*.5,t],[e+i*.5,t]],1.8,ln)}function nn(n,e,t,i=56){Xt(n,Jt,i,"#1b222d",5),n.beginPath(),n.arc(0,0,(Jt+i)/2+1,0,lt),n.lineWidth=5,n.strokeStyle=e,n.stroke(),n.beginPath(),n.arc(0,0,(Jt+i)/2+2,0,lt),n.lineWidth=1.6,n.strokeStyle=t,n.stroke()}var wu=(n,e,t,i,s,r,a=0,o='900 %px "Arial Black", Arial')=>{n.save(),n.translate(t,i),n.rotate(a),n.font=o.replace("%",s),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.lineWidth=s*.26,n.strokeStyle=ln,n.strokeText(e,0,0),n.fillStyle=r,n.fillText(e,0,0),n.restore()},Jv={berserker(n){Xt(n,Jt,96,"#4a0d1a"),ct(n,6,()=>{let e=[[52,-26],[84,-52],[96,-42],[124,-30],[112,-12],[124,8],[98,12],[88,30],[62,22]];we(n,e,"#ff3348",0),Li(n,e,()=>{we(n,[[50,2],[92,-10],[130,0],[98,40],[50,34]],"#a30f2b",0),yt(n,[[62,-28],[86,-46],[98,-38],[122,-29]],7,"#ff9aa6")}),we(n,e,null,5.5),yt(n,[[70,-12],[84,-18],[92,-8],[106,-14]],3.5,ln)}),nn(n,"#d5dee8","#fff"),ct(n,6,()=>we(n,[[52,-7],[70,0],[52,7]],"#eef4fa",4),.52)},guardian(n){Xt(n,Jt,100,"#3c4756"),ct(n,6,()=>{Yc(n,66,108,.24,"#fcee0a","#b28a00","#fffbb0")},lt/12),ct(n,6,()=>{let e=[[58,-22],[92,-34],[118,-26],[126,0],[118,26],[92,34],[58,22]];we(n,e,"#8fa3b8",0),Li(n,e,()=>{n.fillStyle="#56677b",n.fillRect(50,4,80,40),yt(n,[[92,-31],[116,-23],[123,0]],7,"#e3edf6")}),we(n,e,null,5.5),we(n,[[80,-12],[104,-12],[110,0],[104,12],[80,12]],"#4da3ff",4)}),nn(n,"#4da3ff","#dff0ff")},assassin(n){Xt(n,Jt,86,"#191327"),ct(n,6,e=>{let t=[[46,10],[70,-44,126,-34],[104,-12,100,18],[92,46,58,42]];we(n,t,e%2?"#2b2440":"#b066ff",0),Li(n,t,()=>{we(n,[[46,14],[78,-20,128,-34],[100,0,98,22],[90,50,50,46]],e%2?"#15101f":"#6a2bb8",0),yt(n,[[56,-4],[76,-36,122,-35]],6,e%2?"#6b5a99":"#ead2ff")}),we(n,t,null,5.5)}),nn(n,"#b066ff","#f1e2ff")},mage(n){Xt(n,Jt,104,"#0c3b46"),n.save(),n.globalAlpha=1;for(let e of[74,98]){let t=[0,1,2,3,4,5].map(i=>[Math.cos(i*lt/6)*e,Math.sin(i*lt/6)*e]);Qn(n,"#29e0d0",10,()=>yt(n,[...t,t[0]],4,"#29e0d0"))}n.restore(),ct(n,6,e=>{let t=[[84,-20],[114,-24],[124,-12],[124,12],[114,24],[84,20]];we(n,t,"#1fbcae",0),Li(n,t,()=>{n.fillStyle="#0d7a75",n.fillRect(80,4,50,30),yt(n,[[90,-20],[114,-21],[121,-12]],5,"#c4fff8")}),we(n,t,null,5.5);let i=[[[95,-9],[113,0],[95,9]],[[95,0],[113,0]],[[95,-9],[113,-9],[95,9],[113,9]],[[104,-10],[104,10]],[[95,-9],[113,9]],[[113,-9],[95,0],[113,9]]][e];yt(n,i,4.5,"#eafffc",2.5)}),nn(n,"#29e0d0","#eafffc",60)},hunter(n){Xt(n,Jt,88,"#16332c"),ct(n,5,()=>{let e=[[48,26],[64,-30],[100,-50],[126,-14],[104,-18],[96,10],[112,22],[80,44]];we(n,e,"#2f7d5c",0),Li(n,e,()=>{we(n,[[48,28],[70,-8],[98,-20],[96,12],[114,24],[80,46]],"#17483a",0),yt(n,[[65,-29],[100,-47],[124,-15]],6,"#a4f5cf")}),we(n,e,null,5.5),Qn(n,"#00f0ff",10,()=>yt(n,[[66,14],[76,-14],[98,-30]],5,"#7ff8ff"))}),nn(n,"#ffa53d","#ffe2b8")},mechcat(n){for(let e of[-1,1])n.save(),n.scale(e,1),we(n,[[34,-84],[92,-126],[104,-46]],"#ff9f1a",6),we(n,[[60,-86],[85,-106],[90,-66]],"#ffd6ea",4),n.restore();Xt(n,Jt,106,"#ff9f1a",6),n.save(),n.beginPath(),n.arc(0,0,103,0,lt),n.arc(0,0,Jt,0,lt,!0),n.clip(),we(n,[[-130,10],[0,46],[130,10],[130,130],[-130,130]],"#fff6ea",5),n.fillStyle="rgba(190,90,0,.55)";for(let e=64;e<110;e+=9)for(let t=-110;t<110;t+=9)n.beginPath(),n.arc(t+e%2*4,e,(e-58)/16,0,lt),n.fill();for(let e of[-24,0,24])we(n,[[e-8,-112],[e+8,-112],[e,-66]],"#7a3d00",4);n.restore();for(let e of[-1,1])for(let t of[-6,12,30])yt(n,[[e*62,8+t*.6],[e*98,t]],4.5,ln);for(let e of[-1,1]){Bt(n,e*74,78,27,"#ffb84d",5.5),Bt(n,e*74,85,10,"#ff6fae",3);for(let t of[-1,0,1])Bt(n,e*74+t*12,67+Math.abs(t)*4,5,"#ff6fae",2.5)}nn(n,"#00f0ff","#dffcff",54)},rat(n){ct(n,12,()=>we(n,[[92,-13],[120,-9],[120,9],[92,13]],"#b8492f",5)),Xt(n,Jt,104,"#d95a3a"),Xt(n,60,82,"#5a2417",4),ct(n,6,()=>{let e=[];for(let t=0;t<6;t++)e.push([93+Math.cos(t*lt/6)*13,Math.sin(t*lt/6)*13]);we(n,e,"#d5dee8",4),Bt(n,93,0,5.5,"#5c697a",3)}),ct(n,9,()=>we(n,[[58,-8],[78,4],[58,10]],"#ffb39c",3.5)),nn(n,"#ff6b6b","#ffe0dc")},rex(n){Xt(n,Jt,92,"#3b1018"),ct(n,4,()=>{let e=[[58,-34],[92,-40],[118,-34],[126,-14],[126,16],[116,34],[90,40],[58,34]];we(n,e,"#e8364a",0),Li(n,e,()=>{n.fillStyle="#961529",n.fillRect(50,14,90,40),n.fillStyle="#ff93a0",n.fillRect(50,-44,90,10)}),we(n,e,null,6);for(let t of[-17,0,17])yt(n,[[100,t],[125,t]],4.5,ln);for(let t of[-26,-9,8,25])Bt(n,109,t,5.5,"#e8f0f8",3);we(n,[[62,-20],[80,-24],[80,24],[62,20]],"#6d7c8d",4)}),ct(n,4,()=>_o(n,78,0,9),lt/8),nn(n,"#ffd23d","#fff7c9")},octo(n){ct(n,8,e=>{let t=e%2?"#8a5cff":"#29c4ff",i=e%2?"#4a27b0":"#0f6aa8";yt(n,[[60,0],[88,-30,112,-18],[128,0,112,12],[98,20,97,4]],17,i,5),yt(n,[[60,-3],[88,-33,111,-20],[124,-4,111,8]],9,t);for(let[r,a]of[[80,-14],[93,-19],[106,-14]])Bt(n,r,a+5,3.2,"#ffd0ee",0)}),Xt(n,Jt,78,"#6b46e0"),ct(n,8,()=>Bt(n,66,0,6,"#29e0ff",3.5),lt/16),nn(n,"#ff7ad9","#ffe3f7",54)},rider(n){ct(n,2,()=>{for(let e of[-1,1]){let t=[[30,e*82],[66,e*92,92,e*64],[108,e*46,122,e*40]];yt(n,t,14,"#93a2b3",5),yt(n,t,5,"#f3f8ff"),Bt(n,121,e*40,8,"#ff7a1a",4.5)}}),ct(n,2,()=>{n.save(),n.translate(0,-82),Xt(n,16,40,"#171b23",5),n.save(),ct(n,14,()=>yt(n,[[34,0],[40,0]],4,"#5c697a")),ct(n,8,()=>yt(n,[[8,0],[25,0]],3.5,"#d5dfea")),n.restore(),n.beginPath(),n.arc(0,0,25,0,lt),n.lineWidth=5,n.strokeStyle="#ffb000",n.stroke(),Bt(n,0,0,9,"#d5dfea",4),n.restore()});for(let e of[0,lt/2]){n.save(),n.rotate(e),Yc(n,60,92,.62,"#ff7a1a","#9c3600","#ffd9b5");for(let t of[-26,0,26])we(n,[[72,t-6],[98,t-6],[98,t+6],[72,t+6]],"#93a2b3",4);n.restore()}Xt(n,Jt,70,"#ffb000"),ct(n,6,()=>we(n,[[58,-5],[70,-9],[70,9],[58,5]],ln,0)),nn(n,"#d5dfea","#fff",57)},tesla(n){Xt(n,Jt,108,"#24324a"),Xt(n,90,108,"#5b7492",4),Qn(n,"#7fdfff",16,()=>ct(n,9,()=>yt(n,[[72,-14],[84,-4],[76,2],[88,14]],4.5,"#dff8ff"))),ct(n,3,()=>{for(let[e,t]of[[64,20],[77,26],[90,30],[103,26]])we(n,[[e-5,-t],[e+6,-t],[e+6,t],[e-5,t]],ri(n,0,-t,0,t,"#ffe0b8","#e8893a","#8a4312",.28,.7),4.5);Qn(n,"#7fdfff",18,()=>Bt(n,118,0,9,"#eafaff",4))}),nn(n,"#7fdfff","#fff",58)},cactus(n){ct(n,6,()=>{let e=[[54,-20],[84,-42,112,-26],[130,0,112,26],[84,42,54,20]];we(n,e,"#3fd67f",0),Li(n,e,()=>{n.fillStyle="#1c8a4d",n.fillRect(50,10,90,40);for(let t of[-14,0,14])yt(n,[[56,t*.7],[86,t*1.6,120,t*.6]],3.5,"#0f5c33");yt(n,[[62,-25],[86,-36,110,-24]],5,"#c8ffdf")}),we(n,e,null,5.5);for(let[t,i,s]of[[118,-18,-.7],[125,0,0],[118,18,.7],[92,-34,-1.3],[92,34,1.3]])yt(n,[[t,i],[t+Math.cos(s)*9,i+Math.sin(s)*9]],3,"#fffbe0",2.2)}),ct(n,6,e=>{if(e%2)return Bt(n,88,0,6,"#1c8a4d",4);for(let t=0;t<5;t++)Bt(n,88+Math.cos(t*lt/5)*9,Math.sin(t*lt/5)*9,7,"#ff6fae",3);Bt(n,88,0,5.5,"#fcee0a",3)},lt/12),nn(n,"#59f2a1","#e4fff0",54)},erin(n){Xt(n,Jt,96,"#37424f"),ct(n,3,()=>{let e=[[52,-42],[92,-58],[118,-42],[127,0],[118,42],[92,58],[52,42]];we(n,e,"#fcee0a",0),Li(n,e,()=>{n.fillStyle="#c39a00",n.fillRect(40,18,100,50),we(n,[[86,-70],[104,-70],[104,70],[86,70]],"#3c4756",4),n.save(),n.translate(95,0),we(n,[[-9,-12],[9,-12],[9,12],[-9,12]],"#00f0ff",4),n.restore(),yt(n,[[93,-55],[116,-40],[124,0]],6,"#fffcc4")}),we(n,e,null,6);for(let t of[-34,34])_o(n,72,t,5.5);yt(n,[[104,26],[112,34],[106,40],[114,48]],3.5,ln)}),nn(n,"#8fa3b8","#f0f6fb")},jack(n){Xt(n,Jt,116,"#c96a14",6),ct(n,6,()=>{Yc(n,60,114,.17,"#ffa53d","#a8520a","#ffe3bd",4.5),Bt(n,88,0,.1,null,0)},lt/12),ct(n,6,()=>{Bt(n,88,0,21,"#2a1a10",5.5),Bt(n,88,0,14,ri(n,78,-12,98,12,"#fff2b0","#e8b52a","#8d620a"),4),Bt(n,88,0,5,"#b03018",3)});for(let e=0;e<4;e++)n.save(),n.rotate(e*lt/4+lt/24*2),we(n,[[108,-6],[127,0],[108,6]],"#ff2a55",4),n.restore();nn(n,"#ff2a55","#ffd0da",57)},dj(n){Xt(n,Jt,120,"#15121c",6);for(let t=72;t<116;t+=6)n.beginPath(),n.arc(0,0,t,0,lt),n.lineWidth=1.4,n.strokeStyle="#3a3247",n.stroke();n.save(),n.globalAlpha=.28;for(let t of[.5,.5+lt/2])n.beginPath(),n.moveTo(0,0),n.arc(0,0,118,t,t+.5),n.closePath(),n.fillStyle="#fff",n.fill();n.restore();let e=[22,34,16,44,28,38,18,30,46,20,36,26];ct(n,24,t=>{let i=e[t%12];we(n,[[66,-5],[66+i,-7],[66+i,7],[66,5]],t%2?"#ff7ad9":"#7fdfff",3.5)}),Xt(n,Jt,64,"#ff4fc4",5),n.beginPath(),n.arc(0,0,58,0,lt),n.lineWidth=4,n.strokeStyle="#ffd0f0",n.stroke(),ct(n,4,()=>Bt(n,112,0,6.5,"#fcee0a",4))},spam(n){Xt(n,Jt,104,"#e8a800"),ct(n,6,e=>{n.save(),n.translate(90,0),n.rotate(.35);let t=34,i=25;we(n,[[-i,-t],[i,-t],[i,t],[-i,t]],"#ffffff",5.5),we(n,[[i,-t],[i,t],[-4,0]],"#ffe24a",4.5),yt(n,[[-i,-t],[-6,-5]],3.5,ln),yt(n,[[-i,t],[-6,5]],3.5,ln),e%2?(Bt(n,2,0,11,"#ff2a55",4.5),wu(n,"!",2,0,15,"#fff",Math.PI/2)):Bt(n,2,0,8,"#00c8f0",4),n.restore()}),nn(n,"#fcee0a","#fffce0")},nova(n){Xt(n,Jt,118,"#0b2a55",6),Xt(n,104,118,"#1586c4",4),ct(n,8,e=>{Qn(n,"#00f0ff",6,()=>{yt(n,[[58,0],[76,0],[84,e%2?9:-9],[100,e%2?9:-9]],4.5,"#4ff5ff"),yt(n,[[62,14],[80,18]],3.5,"#1fb8dc")}),Bt(n,98,e%2?9:-9,6,"#eaffff",3.5),Bt(n,82,19,4.5,"#ff7ad9",3)}),ct(n,4,()=>{we(n,[[80,-17],[104,-17],[104,17],[80,17]],"#123d78",5),yt(n,[[86,-9],[98,9]],4.5,"#ff7ad9"),yt(n,[[98,-9],[86,9]],4.5,"#ff7ad9");for(let e of[-10,0,10])yt(n,[[106,e],[113,e]],4,"#d5dfea")},lt/16),nn(n,"#00f0ff","#eaffff",57)},raven(n){for(let[e,t,i,s,r]of[[12,1,"#4b2a80","#22113f","#c48bff"],[12,.82,"#2a2338","#120e1b","#8d79b8"],[9,.62,"#7a3fd0","#3c1a75","#e2c6ff"]])ct(n,e,()=>{n.scale(t,t);let a=[[50,14],[84,-30,128,-26],[116,-14,118,-4],[104,-4,104,8],[84,14,60,34]];we(n,a,i,0),Li(n,a,()=>{we(n,[[50,18],[90,-8,130,-26],[120,0,104,12],[84,24,58,40]],s,0),yt(n,[[58,0],[86,-24,124,-25]],4.5,r)}),we(n,a,null,5)},t*3);nn(n,"#b066ff","#f1e2ff",54)},twins(n){for(let e of[0,1]){n.save(),n.beginPath(),n.rect(e?0:-140,-140,140,280),n.clip(),Xt(n,Jt,118,e?"#f2f7fb":"#1fb3aa",6),Xt(n,98,118,e?"#aebccb":"#0c6f70",4),n.fillStyle=e?"#a9b7c6":"#0c7c7a";for(let t=10;t<100;t+=9)for(let i=-96;i<96;i+=9)Math.hypot(i,t)<96&&(n.beginPath(),n.arc(i+t%2*4,t,t/28,0,lt),n.fill());n.restore()}for(let[e,t]of[[-1,"#eafffc"],[1,"#1fb3aa"]])for(let i of[-58,58])yt(n,[[e*26,i],[e*52,i],[e*62,i*.75],[e*94,i*.75]],4.5,t,2);yt(n,[[0,-118],[0,-Jt]],7,"#fcee0a",4),yt(n,[[0,Jt],[0,118]],7,"#fcee0a",4),wu(n,"0",-77,0,46,"#eafffc"),wu(n,"1",77,0,46,"#29e0d0"),nn(n,"#fcee0a","#fff",53)},chrono(n){ct(n,16,()=>we(n,[[104,-9],[124,-7],[124,7],[104,9]],"#d99a2b",4.5)),Xt(n,Jt,112,"#f0b83c",5.5),Xt(n,56,98,"#dff6ff",5),ct(n,12,e=>yt(n,[[e%3?88:80,0],[95,0]],e%3?4:7,ln)),n.save(),n.rotate(-.95),we(n,[[50,-6],[84,-4],[92,0],[84,4],[50,6]],"#2d6fb8",3.5),n.restore(),n.save(),n.rotate(-2.45),we(n,[[50,-8],[72,-7],[80,0],[72,7],[50,8]],"#ff2a55",3.5),n.restore(),ct(n,8,()=>_o(n,105,0,4.5,"#fff3c4"),lt/16),nn(n,"#f0b83c","#fff3c4",57)},david(n){Xt(n,Jt,116,"#e3e9ef",6),Xt(n,98,116,"#b7c3cf",4),ct(n,8,()=>{we(n,[[62,-13],[96,-13],[96,13],[62,13]],ri(n,0,-13,0,13,"#ffffff","#d5dee6","#97a5b3",.3,.7),4.5);for(let e of[-5,4])yt(n,[[68,e],[90,e]],2.4,"#7d8b99")}),ct(n,16,e=>{n.save(),n.translate(108,0),n.rotate(e%2?1:.7),we(n,[[-12,0],[0,-9,13,0],[0,9,-12,0]],"#f6c343",3.5),n.restore()}),yt(n,[[70,70],[60,54],[72,44],[64,30]],3.5,"#5c697a"),yt(n,[[-88,-58],[-72,-52],[-70,-36]],3.5,"#5c697a"),nn(n,"#f6c343","#fff6d6",57)},sheep(n){ct(n,11,()=>Bt(n,100,0,27,"#c9a7ff",6)),Bt(n,0,0,104,"#c9a7ff",0),ct(n,11,()=>{n.beginPath(),n.arc(98,0,19,-1.2,1.2),n.lineWidth=7,n.strokeStyle="#f3e9ff",n.stroke()}),ct(n,9,()=>Bt(n,78,0,19,"#dcc6ff",4.5),.2),ct(n,9,()=>{n.beginPath(),n.arc(77,2,10,.2,5),n.lineWidth=4,n.strokeStyle="#8a63d8",n.stroke()},.2),ct(n,3,()=>Qn(n,"#fcee0a",8,()=>we(n,[[92,-4],[104,-20],[103,-7],[115,-8],[100,14],[102,1]],"#fcee0a",4))),Xt(n,Jt,64,"#e9dcff",5),nn(n,"#7fdfff","#fff",54)},maiden(n){ct(n,12,e=>we(n,[[92,-9],[e%2?114:127,0],[92,9]],e%2?"#d8b46a":"#c4d0dd",4.5)),Xt(n,Jt,100,"#2c2533",5.5),Xt(n,90,100,"#d8b46a",4),ct(n,12,e=>{we(n,[[56,-7],[78,-13,88,0],[78,13,56,7]],e%2?"#c22b52":"#5a3fa8",4),yt(n,[[62,-4],[76,-7]],3,e%2?"#ff9ab0":"#c0a8ff")}),ct(n,12,()=>Bt(n,84,0,4.5,"#d8b46a",3),lt/24),nn(n,"#d8b46a","#fff1cf",55)},theseus(n){let e=[["#ff9a4d","#a8501a","#ffd9b5"],["#a9b7c6","#5c697a","#f0f6fb"],["#4fb8ad","#1f6e68","#c4fff8"],["#d9c08a","#8a7038","#fff3cf"],["#c25b5b","#6e2424","#ffc4c4"],["#8fa3b8","#4a5a6c","#e3edf6"],["#ffb36b","#a8601a","#ffe6cc"]],t=[118,108,124,110,120,106,116];Xt(n,Jt,96,"#20262f"),ct(n,7,i=>{Yc(n,55,t[i],.41,...e[i],5.5),_o(n,t[i]-14,16,4.6),_o(n,t[i]-14,-16,4.6)}),ct(n,7,()=>{for(let i of[70,82,94])yt(n,[[i,-8],[i,8]],4,"#f0f6fb",2.5)},lt/14),nn(n,"#ffb36b","#fff",57)},proteus(n){let e=[[44,24],[58,-40,104,-44],[130,-40,124,-20],[118,-4,104,-14],[90,-20,88,4],[88,34,60,46]];ct(n,7,()=>{we(n,e,"#ff7ad9",6),Li(n,e,()=>{we(n,[[44,30],[70,-10,108,-20],[130,-10,100,10],[90,40,56,54]],"#c22f9b",0),yt(n,[[62,-18],[78,-36,104,-37]],7,"#ffe3f7")})}),ct(n,7,t=>Bt(n,114+t%3*3,20,5+t%2*3,t%2?"#7fdfff":"#ff7ad9",4)),nn(n,"#7fdfff","#fff",56)},host(n){n.scale(.94,.94),Xt(n,Jt,88,"#2b1145"),ct(n,8,e=>{let t=e%2?1:-1,i=[[52,10*t],[74,-34*t,98,-8*t],[112,10*t,124,-12*t]];yt(n,i,15,"#6a2bb8",5),yt(n,i.map(s=>s.map((r,a)=>a%2?r-3:r)),6,"#cf9bff")}),ct(n,4,()=>{we(n,[[70,0],[90,-24,112,0],[90,24,70,0]],"#fdf2ff",5.5),Bt(n,91,0,10,"#ff2a8a",4),we(n,[[91,-8],[94,0],[91,8],[88,0]],ln,0),Bt(n,95,-4,2.4,"#fff",0)},lt/16),nn(n,"#ff2a8a","#ffd0e6",56)},undead(n){Xt(n,Jt,92,"#16382c"),Qn(n,"#59f2a1",12,()=>ct(n,5,()=>Bt(n,76,0,6,"#8dffc4",0),lt/10)),ct(n,10,()=>{yt(n,[[54,-8],[84,-22,98,4]],9,"#8d9688",4.5),yt(n,[[56,-10],[84,-24,97,0]],4,"#f4f3df")}),ct(n,5,()=>{let e=[[94,-20],[116,-24,124,-4],[126,16,110,20],[104,20,104,13],[92,13],[84,0,94,-20]];n.save(),n.translate(105,0),n.rotate(Math.PI/2),Bt(n,0,-5,20,"#ecebd6",5.5),we(n,[[-11,8],[11,8],[9,22],[-9,22]],"#ecebd6",5),n.fillStyle="#ecebd6",n.fillRect(-9,4,18,8),Bt(n,-8,-4,5.6,"#0f2a20",0),Bt(n,8,-4,5.6,"#0f2a20",0),Bt(n,-8,-4,2.4,"#8dffc4",0),Bt(n,8,-4,2.4,"#8dffc4",0),yt(n,[[-3,14],[-3,21]],2.6,ln),yt(n,[[4,14],[4,21]],2.6,ln),n.restore()}),nn(n,"#59f2a1","#e4fff0",55)}};function Ru(n,e){Jv[e](n),n.save(),n.globalCompositeOperation="destination-out",n.beginPath(),n.arc(0,0,Jt-2.5,0,lt),n.fill(),n.restore()}var Ys=Math.PI*2,Di=272,Xr=80,Iu=n=>n&&n.stops?Iu(n.stops[n.stops.length>>1]):typeof n=="string"&&n[0]==="#"?n:null;function $v(){let n=[],e=[],t={M:[1,0,0,1,0,0],fillStyle:"#000",strokeStyle:"#000",lineWidth:1,shadowBlur:0,globalAlpha:1,clip:!1,erase:!1},i=[],s=(u,d)=>{let p=t.M;return[p[0]*u+p[2]*d+p[4],p[1]*u+p[3]*d+p[5]]},r=()=>Math.sqrt(Math.abs(t.M[0]*t.M[3]-t.M[1]*t.M[2])),a=()=>i[i.length-1],o=(u,d,p,m,f,x)=>{let[_,v,y,S,A,b]=t.M;t.M=[_*u+y*d,v*u+S*d,_*p+y*m,v*p+S*m,_*f+y*x+A,v*f+S*x+b]},l=(u,d)=>{for(let p=1;p<=u;p++)a().p.push(s(...d(p/u)))},c=()=>{let u={stops:[],addColorStop(d,p){u.stops.push(p)}};return u},h={save(){e.push({...t})},restore(){t=e.pop()||t},translate(u,d){o(1,0,0,1,u,d)},scale(u,d){o(u,0,0,d,0,0)},rotate(u){o(Math.cos(u),Math.sin(u),-Math.sin(u),Math.cos(u),0,0)},beginPath(){i=[]},closePath(){a()&&(a().closed=!0)},moveTo(u,d){i.push({p:[s(u,d)],l:[u,d]})},lineTo(u,d){if(!a())return h.moveTo(u,d);a().p.push(s(u,d)),a().l=[u,d]},quadraticCurveTo(u,d,p,m){let[f,x]=a().l;l(6,_=>{let v=1-_;return[v*v*f+2*v*_*u+_*_*p,v*v*x+2*v*_*d+_*_*m]}),a().l=[p,m]},bezierCurveTo(u,d,p,m,f,x){let[_,v]=a().l;l(8,y=>{let S=1-y;return[S*S*S*_+3*S*S*y*u+3*S*y*y*p+y*y*y*f,S*S*S*v+3*S*S*y*d+3*S*y*y*m+y*y*y*x]}),a().l=[f,x]},arc(u,d,p,m,f,x){let _=f-m;x&&_>0&&(_-=Ys),!x&&_<0&&(_+=Ys);let v=Math.abs(_)>Ys-.01,y=Math.max(4,Math.min(64,Math.ceil(Math.abs(_)*Math.sqrt(p*r())*1.15)));if(v){i.push({p:Array.from({length:y},(S,A)=>s(u+Math.cos(A/y*Ys)*p,d+Math.sin(A/y*Ys)*p)),closed:!0,r:p*r(),c:s(u,d),l:[u+p,d]});return}(!a()||a().r)&&i.push({p:[]});for(let S=0;S<=y;S++){let A=m+_*S/y;a().p.push(s(u+Math.cos(A)*p,d+Math.sin(A)*p))}a().l=[u+Math.cos(f)*p,d+Math.sin(f)*p]},rect(u,d,p,m){h.moveTo(u,d),h.lineTo(u+p,d),h.lineTo(u+p,d+m),h.lineTo(u,d+m),h.closePath()},clip(){t.clip=!0},createLinearGradient:c,createRadialGradient:c,fillRect(){},strokeRect(){},fillText(){},strokeText(){},setLineDash(){},drawImage(){},measureText:()=>({width:10}),fill(){let u=Iu(t.fillStyle),d=i.length&&i[0].r>78;if(!u||t.erase||t.globalAlpha<.6||t.clip&&!d||u==="#05060a"||!i.length||i[0].p.length<3)return;let p=i[0],m=i.slice(1).filter(f=>f.r&&p.r&&f.r<p.r);p.r&&p.r<66&&Math.hypot(...p.c)<2||n.push({p:p.p,holes:m.map(f=>f.p),c:u,neon:t.shadowBlur>0})},stroke(){let u=Iu(t.strokeStyle),d=t.lineWidth*r();if(!(!u||t.erase||t.globalAlpha<.6||t.clip||u==="#05060a"||d<(t.shadowBlur>0?2.5:4))){for(let p of i)if(p.r){if(p.r<62)continue;let m=p.p.length,f=x=>Array.from({length:m},(_,v)=>[p.c[0]+Math.cos(v/m*Ys)*x,p.c[1]+Math.sin(v/m*Ys)*x]);n.push({p:f(p.r+d/2),holes:[f(p.r-d/2)],c:u,neon:t.shadowBlur>0})}else if(p.p.length>1){let m=p.closed?[...p.p,p.p[0]]:p.p,f=[],x=[];m.forEach((_,v)=>{let y=m[Math.max(0,v-1)],S=m[Math.min(m.length-1,v+1)],A=Math.hypot(S[0]-y[0],S[1]-y[1])||1,b=-(S[1]-y[1])/A*d/2,g=(S[0]-y[0])/A*d/2;f.push([_[0]+b,_[1]+g]),x.unshift([_[0]-b,_[1]-g])}),n.push({p:[...f,...x],holes:[],c:u,neon:t.shadowBlur>0})}}}};for(let u of["fillStyle","strokeStyle","lineWidth","shadowBlur","globalAlpha"])Object.defineProperty(h,u,{get:()=>t[u],set:d=>{t[u]=d}});return Object.defineProperty(h,"globalCompositeOperation",{set:u=>{t.erase=u==="destination-out"},get:()=>"source-over"}),{g:h,out:n}}var Kv=n=>{let e=0;for(let t=0,i=n.length-1;t<n.length;i=t++)e+=n[i][0]*n[t][1]-n[t][0]*n[i][1];return Math.abs(e/2)},hp=(n,e,t)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++)n[s][1]>t!=n[r][1]>t&&e<(n[r][0]-n[s][0])*(t-n[s][1])/(n[r][1]-n[s][1])+n[s][0]&&(i=!i);return i};function Cu(n,e){let t=n.attributes.position,i=[];for(let r=0;r<t.count;r+=3)(t.getY(r)>e||t.getY(r+1)>e||t.getY(r+2)>e)&&i.push(r,r+1,r+2);let s=new Wt;for(let r of["position","normal","uv","color"]){let a=n.attributes[r];if(!a)continue;let o=new Float32Array(i.length*a.itemSize);i.forEach((l,c)=>{for(let h=0;h<a.itemSize;h++)o[c*a.itemSize+h]=a.array[l*a.itemSize+h]}),s.setAttribute(r,new rn(o,a.itemSize))}return s}function Pu(n,e,t,i,s,r){let{g:a,out:o}=$v();(n==="crown"?Ru:Au)(a,e);let l=t/128,c=new Float32Array(Xr*Xr),h=Di/Xr,u=[],d=[],p=[],m=0,f=0;for(let g of o){let E=Kv(g.p);if(E<55)continue;let D=1e9,C=-1e9,B=1e9,V=-1e9;for(let[Se,Qe]of g.p)D=Math.min(D,Se),C=Math.max(C,Se),B=Math.min(B,Qe),V=Math.max(V,Qe);let H=[],X=Se=>Math.max(0,Math.min(Xr-1,Math.floor((Se+Di/2)/h)));for(let Se=X(B);Se<=X(V);Se++)for(let Qe=X(D);Qe<=X(C);Qe++){let vt=(Qe+.5)*h-Di/2,ce=(Se+.5)*h-Di/2;hp(g.p,vt,ce)&&!g.holes.some(ve=>hp(ve,vt,ce))&&H.push(Se*Xr+Qe)}let J=H.length?H.map(Se=>c[Se]).sort((Se,Qe)=>Se-Qe):[c[X((B+V)/2)*Xr+X((D+C)/2)]],se=n==="crown"&&g.holes.length&&E>9e3,K=se?.03*f++:Math.min(s*1.7,J[Math.floor(J.length*.62)]),de=s*(E>9e3?.8:E>1300?1:E>350?.62:.4),ne=Math.min(K+de,n==="crown"?s*2.1:9);for(let Se of H)c[Se]=Math.max(c[Se],ne);let ue=Se=>Se.map(Qe=>new me(Qe[0]*l,Qe[1]*l)),Ne=new Ai(ue(g.p));for(let Se of g.holes)Ne.holes.push(new Fs(ue(Se)));let Ve=Math.min(.045,Math.sqrt(E)*l*.09),ut=8e-4*(m++%40),ie;try{ie=new Ki(Ne,{depth:Math.max(.02,ne-Ve),bevelEnabled:!0,bevelThickness:Ve,bevelSize:Ve,bevelOffset:-Ve*.5,bevelSegments:1,curveSegments:1})}catch{continue}ie=ie.index?ie.toNonIndexed():ie,ie.rotateX(Math.PI/2).translate(0,i+ne-Ve*1+ut,0);let Ie=new qe(g.c),Ge=ie.attributes.position,He=ie.attributes.uv,oe=new Float32Array(Ge.count*3);for(let Se=0;Se<Ge.count;Se++){let Qe=Ge.getX(Se),vt=Ge.getZ(Se);He.setXY(Se,.5+Qe/l/Di,.5-vt/l/Di),r&&Ge.setY(Se,Ge.getY(Se)+r*Math.max(0,1-Math.hypot(Qe,vt)/t)),oe.set([Ie.r,Ie.g,Ie.b],Se*3)}ie.setAttribute("color",new rn(oe,3));let it=ie.groups[0].count,ht=(Se,Qe)=>{let vt=new Wt;for(let ce of["position","normal","uv","color"]){let ve=ie.attributes[ce];vt.setAttribute(ce,new rn(ve.array.slice(Se*ve.itemSize,Qe*ve.itemSize),ve.itemSize))}return vt};g.neon?p.push(Cu(ht(0,Ge.count),i+.03)):(u.push(Cu(ht(0,it),i+.03)),d.push(Cu(ht(it,Ge.count),i+.03)))}let x=g=>(g=g.filter(E=>E.attributes.position.count)).length?on(g):null,_={cap:x(u),side:x(d),neon:x(p)},v=x([...u,...d,...p]);for(let g of["normal","uv","color"])v.deleteAttribute(g);let y=qc(v,.002);y.computeVertexNormals(),_.ink=y;let S=document.createElement("canvas");S.width=S.height=512;let A=S.getContext("2d");A.scale(512/Di,512/Di),A.translate(Di/2,Di/2),(n==="crown"?Ru:Au)(A,e);let b=new fs(S);return b.colorSpace=un,b.anisotropy=4,_.map=b,_}var Hn=Math.PI*2,Lu=(n,e,t)=>Math.max(e,Math.min(t,n)),yo=40,An=26;function up({scene:n,U:e,paint:t,steel:i,neon:s,inkMat:r,inkOf:a,cvTex:o,add:l,glowTex:c,colOf:h,once:u,cel:d,CYAN:p,PINK:m}){let f=M=>M/e,x=270,_=470,v=M=>(M-x)/e,y=M=>(M-_)/e,S=M=>{M=M.index?M.toNonIndexed():M;for(let I of Object.keys(M.attributes))["position","normal","uv"].includes(I)||M.deleteAttribute(I);return M.morphAttributes={},M},A=(M,I,P,F=0,$=0,G=0)=>new In(f(M),f(I),f(P)).translate(f(F),f($),f(G)),b=(M,I,P,F=20,$=0)=>new vn(f(M),f(I),f(P),F).translate(0,f($+P/2),0),g=(M,I,P=0,F=36)=>new si(f(M),f(I),8,F).rotateX(Math.PI/2).translate(0,f(P),0),E=(M,I,P=.5)=>new tn(f(M),f(I)).rotateX(-Math.PI/2).translate(0,f(P),0),D=(M,I=.5,P=40)=>new Ji(f(M),P).rotateX(-Math.PI/2).translate(0,f(I),0);function C(M,I,P,F,$=[0,0,1,0,1,1,0,1]){let G=new Wt,k=[M,I,P,M,P,F],te=[0,1,2,0,2,3];return G.setAttribute("position",new _t(k.flat(),3)),G.setAttribute("uv",new _t(te.flatMap(j=>[$[j*2],$[j*2+1]]),2)),G.computeVertexNormals(),G}function B(M,I,P){let F=new N(...M),$=new N(...I),G=F.distanceTo($),k=new vn(P,P,G,6);return k.applyQuaternion(new kn().setFromUnitVectors(new N(0,1,0),$.clone().sub(F).normalize())),k.translate((F.x+$.x)/2,(F.y+$.y)/2,(F.z+$.z)/2)}let V=M=>(M.wrapS=M.wrapT=qi,M.anisotropy=8,M),H=M=>V(Object.assign(new _n(M),{colorSpace:un,needsUpdate:!0})),X=()=>u("hazT",()=>V(o(64,64,M=>{M.fillStyle="#fcee0a",M.fillRect(0,0,64,64),M.fillStyle="#0b0b0f";for(let I of[-64,0,64])M.beginPath(),M.moveTo(I,64),M.lineTo(I+32,64),M.lineTo(I+96,0),M.lineTo(I+64,0),M.fill()}))),J=(M=16777215)=>u("hazM"+M,()=>d(new yn({map:X(),color:M,metalness:.35,roughness:.42}))),se=u("ledT",()=>V(o(128,8,M=>{M.fillStyle="#000",M.fillRect(0,0,128,8),M.fillStyle="#fff",M.fillRect(0,0,26,8)}))),K=u("chevT2",()=>V(o(64,64,M=>{let I=M.createLinearGradient(0,64,0,0);I.addColorStop(0,"#123a6a"),I.addColorStop(1,"#5a1f6e"),M.fillStyle=I,M.fillRect(0,0,64,64),M.lineWidth=11,M.lineJoin="round",M.strokeStyle="#dff8ff",M.beginPath(),M.moveTo(8,48),M.lineTo(32,20),M.lineTo(56,48),M.stroke()}))),de=u("windT",()=>V(o(128,256,M=>{M.lineCap="round";for(let I=0;I<9;I++){let P=8+I*14,F=I*97%256,$=50+I*31%60;for(let G of[0,256,-256]){let k=M.createLinearGradient(0,F+G+$,0,F+G);k.addColorStop(0,"rgba(210,255,246,0)"),k.addColorStop(1,"rgba(230,255,250,.95)"),M.strokeStyle=k,M.lineWidth=4,M.beginPath(),M.moveTo(P,F+G+$),M.lineTo(P,F+G),M.moveTo(P-6,F+G+9),M.lineTo(P,F+G),M.lineTo(P+6,F+G+9),M.stroke()}}}))),ne=u("swirlT",()=>o(256,256,M=>{M.translate(128,128);let I=M.createRadialGradient(0,0,8,0,0,126);I.addColorStop(0,"#fff"),I.addColorStop(.25,"rgba(255,255,255,.55)"),I.addColorStop(1,"rgba(255,255,255,.12)"),M.fillStyle=I,M.beginPath(),M.arc(0,0,126,0,Hn),M.fill(),M.strokeStyle="#fff",M.lineCap="round";for(let P=0;P<5;P++){M.beginPath();for(let F=0;F<=30;F++){let $=P*Hn/5+F*.12,G=14+F*3.6;M[F?"lineTo":"moveTo"](Math.cos($)*G,Math.sin($)*G)}M.lineWidth=9,M.stroke()}})),ue=u("hexT",()=>V(o(128,111,M=>{M.fillStyle="rgba(255,255,255,.22)",M.fillRect(0,0,128,111),M.strokeStyle="#fff",M.lineWidth=5;let I=(P,F)=>{M.beginPath();for(let $=0;$<6;$++)M[$?"lineTo":"moveTo"](P+Math.cos($*Hn/6)*37,F+Math.sin($*Hn/6)*37);M.closePath(),M.stroke()};for(let[P,F]of[[0,0],[128,0],[0,111],[128,111],[64,55]])I(P,F)}))),Ne=()=>u("flameT",()=>o(96,160,M=>{for(let[I,P,F]of[[44,156,"255,70,10"],[32,122,"255,140,20"],[20,84,"255,225,110"],[10,46,"255,255,240"]]){let $=M.createLinearGradient(0,160,0,160-P);$.addColorStop(0,`rgba(${F},.95)`),$.addColorStop(.6,`rgba(${F},.8)`),$.addColorStop(1,`rgba(${F},0)`),M.fillStyle=$,M.beginPath(),M.moveTo(48-I*.6,160),M.bezierCurveTo(48-I*1.3,160-P*.35,48-I*.2,160-P*.55,50,160-P),M.bezierCurveTo(48+I*.5,160-P*.6,48+I*1.25,160-P*.4,48+I*.6,160),M.fill()}})),Ve=()=>u("iceT",()=>o(512,384,M=>{let I=M.createLinearGradient(0,0,512,384);I.addColorStop(0,"#2f6f9c"),I.addColorStop(.5,"#4d9cc4"),I.addColorStop(1,"#2a5f8e"),M.fillStyle=I,M.fillRect(0,0,512,384);let P=5,F=()=>(P=P*16807%2147483647)/2147483647;for(let $=0;$<26;$++){let G=F()*512,k=F()*384,te=F()*6.3;M.fillStyle=`rgba(${$%2?"200,240,255":"20,60,110"},${.08+F()*.12})`,M.beginPath();for(let j=0;j<4;j++){let fe=te+j*1.5+F()*.6,ke=30+F()*80;M.lineTo(G+Math.cos(fe)*ke,k+Math.sin(fe)*ke)}M.fill()}M.lineCap="round";for(let $=0;$<9;$++){let G=F()*512,k=F()*384,te=F()*6.3;M.beginPath(),M.moveTo(G,k);for(let j=0;j<7;j++)te+=(F()-.5)*1.1,G+=Math.cos(te)*38,k+=Math.sin(te)*38,M.lineTo(G,k);M.strokeStyle="rgba(255,255,255,.75)",M.lineWidth=2.5,M.stroke(),M.strokeStyle="rgba(190,240,255,.25)",M.lineWidth=8,M.stroke()}M.strokeStyle="rgba(235,250,255,.5)",M.lineWidth=26,M.strokeRect(0,0,512,384)})),ut={},ie=(M,I,P=256,F=64,$="#0a0d18")=>ut[M+I+P]||(ut[M+I+P]=o(P,F,G=>{G.fillStyle=$,G.beginPath(),G.moveTo(14,2),G.lineTo(P-2,2),G.lineTo(P-14,F-2),G.lineTo(2,F-2),G.closePath(),G.fill(),G.lineWidth=5,G.strokeStyle=I,G.stroke();let k=F*.72;do G.font=`italic 900 ${k}px Rajdhani, "Noto Sans TC", "Microsoft JhengHei", sans-serif`,k-=2;while(G.measureText(M).width>P-44&&k>10);G.textAlign="center",G.textBaseline="middle",G.fillStyle=I,G.fillText(M,P/2,F/2+3)})),Ie=(M,I,P,F)=>new Ct({map:ie(M,I,P,F),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-3,color:new qe(1.15,1.15,1.15)}),Ge=(M,I=.5)=>l(null,M,I),He=t,oe=(M,I,P,F=0)=>{let $=new mt(M,I);return $.castShadow=!!(F&1),$.receiveShadow=!!(F&2),P.add($),$},it=[],ht=null,Se={},Qe=new Map,vt=0,ce=[],ve=null,be=null,Ye=null,ze=null,bt=null,at=null,Dt=[];function Nt(){ht&&(n.remove(ht),ht.traverse(M=>{M.geometry&&!M.userData.keep&&M.geometry.dispose()}),it.forEach(M=>M.dispose()),it=[],ht=null,ce=[],ve=null,be=null)}function kt(M){Nt(),Ye=M,x=M.CX,_=M.CY,Se=M.img,ht=new Et,n.add(ht);let I=M.HW,P=x-I,F=x+I,$=M.y0,G=M.len-M.fun,k=M.top,te=$-G,j=L=>$-L,fe=new qe(M.floorCol).lerp(new qe(16777215),.62).multiplyScalar(1.25),ke=(L,W,Y=.5)=>{let _e=H(L);return it.push(_e),d(new yn({map:_e,color:W,roughness:.42,metalness:.25,envMapIntensity:.7,emissive:W,emissiveMap:_e,emissiveIntensity:Y,side:$t}))},et={road:ke(Se.floor,fe),deck:ke(Se.floor,fe.clone().lerp(new qe(9425151),.6).multiplyScalar(1.45),.8),side:ke(Se.side,new qe(11187408),.12),ramp:ke(Se.top,new qe(14212848),.12),wall:He(4148592,{metalness:.6,roughness:.36}),dark:He(1514540,{metalness:.7,roughness:.5}),steel:He(6977164,{metalness:.8,roughness:.3}),yel:He(16576010,{roughness:.4}),haz:J(),nc:s(p,2.2),np:s(m,2),nr:s(16722517,2.4),ny:s(16576010,1.5),white:new Ct({color:11450584,transparent:!0,opacity:.34,depthWrite:!1}),seam:new Ct({color:329226,transparent:!0,opacity:.35,depthWrite:!1}),black:new Ct({color:197642})},De={},rt=900,st=(L,W,Y,_e=!1)=>{let pe=Math.floor(Y/rt),Te=De[pe]||(De[pe]={m:{},ink:[]});W=S(W),(Te.m[L]||(Te.m[L]=[])).push(W),_e&&Te.ink.push(W)},T=(L,W,Y,_e)=>{let pe=I*2;return[(L-P)/pe,-_e/pe,(W-P)/pe,-_e/pe,(W-P)/pe,-Y/pe,(L-P)/pe,-Y/pe]},O=(L,W,Y,_e,pe,Te=0)=>{for(let $e=_e;$e<pe-.01;){let Ze=Math.min(pe,(Math.floor($e/rt)+1)*rt);st(L,C([v(W),f(Te),y(Ze)],[v(Y),f(Te),y(Ze)],[v(Y),f(Te),y($e)],[v(W),f(Te),y($e)],T(W,Y,$e,Ze)),($e+Ze)/2),$e=Ze+1e-6}},ee=[[te,$]],Z=(L,W)=>{ee=ee.flatMap(([Y,_e])=>W<=Y||L>=_e?[[Y,_e]]:[[Y,L],[W,_e]].filter(pe=>pe[1]-pe[0]>.5))};for(let L of M.chasms)Z(j(L.y+L.l),j(L.y));let q={};for(let L of M.cells){let W=L.grp,Y=q[W]||(q[W]=[1e9,-1e9,1e9,-1e9]);Y[0]=Math.min(Y[0],L.x-L.sw/2),Y[1]=Math.max(Y[1],L.x+L.sw/2),Y[2]=Math.min(Y[2],L.y-L.sl/2),Y[3]=Math.max(Y[3],L.y+L.sl/2)}for(let L in q)Z(q[L][2],q[L][3]);for(let[L,W]of ee){O("road",P,F,L,W);for(let[Y,_e]of[[W,1],[L,-1]])Y>te+1&&Y<$-1&&(st("side",C([v(P),f(-34),y(Y)],[v(F),f(-34),y(Y)],[v(F),0,y(Y)],[v(P),0,y(Y)],[0,0,5,0,5,1,0,1]),Y),st("haz",A(I*2,5,9,0,1,0).translate(0,0,y(Y-_e*5)),Y,!1),st("nr",A(I*2,3,3,0,-5,0).translate(0,0,y(Y+_e*2)),Y))}for(let L in q){let W=q[L];O("road",P,W[0],W[2],W[3]),O("road",W[1],F,W[2],W[3])}{let L=C([v(P),0,y(te)],[v(F),0,y(te)],[v(x+M.gw),0,y(k)],[v(x-M.gw),0,y(k)],[0,0,1,0,.66,.7,.34,.7]);st("road",L,te)}for(let[L,W]of ee){for(let Y of[-1,1])for(let _e=L;_e<W;_e+=rt){let pe=Math.min(W,_e+rt);st("white",E(4,pe-_e,.9).translate(v(x+Y*(I-56)),0,y((_e+pe)/2)),(_e+pe)/2)}for(let Y=Math.ceil(L/60)*60;Y+28<W;Y+=60)st("ny",E(5,26,.9).translate(0,0,y(Y+14)),Y);for(let Y=Math.ceil(L/240)*240;Y<W;Y+=240)st("seam",E(I*2,3,.7).translate(0,0,y(Y)),Y)}for(let L=0;L<10;L++)for(let W=0;W<2;W++)st((L+W)%2?"black":"white",E(I/5,11,1.1).translate(v(P+(L+.5)*I/5),0,y(j(150)+5+W*11)),j(150));if(M.noBoss)for(let L=-4;L<4;L++)for(let W=0;W<2;W++)st(L+W&1?"black":"yel",E(M.gw/4,10,1.2).translate(v(x+(L+.5)*M.gw/4),0,y(k+14+W*10)),k);for(let L=te;L<$+24;L+=rt){let W=Math.min($+24,L+rt),Y=(L+W)/2;for(let _e of[-1,1])st("dark",A(26,42,W-L,0,-22,0).translate(v(x+_e*(I+12)),0,y(Y)),Y)}for(let L=60;L<G;L+=320)for(let W of[-1,1])st("dark",A(30,340,30,0,-190,0).translate(v(x+W*(I+4)),0,y(j(L))),j(L)),st(W<0?"nc":"np",A(3,300,3,W*17,-190,14).translate(v(x+W*(I+4)),0,y(j(L))),j(L));let Ae=L=>{let W=new Ai;return[[0,0],[0,An-6],[5,An],[21,An],[25,An-5],[25,-12],[0,-12]].forEach(([Y,_e],pe)=>W[pe?"lineTo":"moveTo"](f(Y)*L,f(_e))),W},We=[];for(let L of[-1,1]){let W=[[0,G]];for(let Te of M.gaps)Te.side===L&&(W=W.flatMap(([$e,Ze])=>Te.to<=$e||Te.from>=Ze?[[$e,Ze]]:[[$e,Te.from],[Te.to,Ze]].filter(nt=>nt[1]-nt[0]>1)));let Y=Ae(L),_e=L<0?"nc":"np",pe=v(x+L*I);for(let[Te,$e]of W){let Ze=Math.max(1,Math.round(($e-Te)/118)),nt=($e-Te)/Ze;for(let Gt=0;Gt<Ze;Gt++){let Fe=j(Te+(Gt+.5)*nt);st(Gt%6===3?"yel":"wall",new Ki(Y,{depth:f(nt-3),bevelEnabled:!1}).translate(pe,0,y(Fe)-f(nt-3)/2),Fe,!0),st(_e,A(2.5,2.5,nt).translate(pe-L*f(1),f(16),y(Fe)),Fe),st(_e,A(2,2,nt).translate(pe+L*f(24),f(An-2),y(Fe)),Fe),We.push(S(C([pe-L*f(1.5),f(6),y(Fe+nt/2)],[pe-L*f(1.5),f(6),y(Fe-nt/2)],[pe-L*f(1.5),f(9),y(Fe-nt/2)],[pe-L*f(1.5),f(9),y(Fe+nt/2)],[0,0,nt/90,0,nt/90,1,0,1])))}}{let Te=[pe,y(te)],$e=[v(x+L*M.gw),y(k)],Ze=f(An),nt=.8;for(let Gt=0;Gt<3;Gt++){let Fe=Ot=>[Te[0]+($e[0]-Te[0])*Ot,Te[1]+($e[1]-Te[1])*Ot],jt=Fe(Gt/3+.01),It=Fe((Gt+1)/3-.01),At=Ze+(nt-Ze)*Gt/3,xt=Ze+(nt-Ze)*(Gt+1)/3,pn=L*f(25),Vt=[[jt[0],0,jt[1]],[It[0],0,It[1]],[It[0],xt,It[1]],[jt[0],At,jt[1]]],Rt=Vt.map(Ot=>[Ot[0]+pn,Ot[1],Ot[2]]),Mt=(Ot,Sn,Ht,Qt)=>L<0?C(Ot,Sn,Ht,Qt):C(Sn,Ot,Qt,Ht);st("wall",on([Mt(Vt[0],Vt[1],Vt[2],Vt[3]),Mt(Rt[1],Rt[0],Rt[3],Rt[2]),Mt(Vt[3],Vt[2],Rt[2],Rt[3]),Mt(Rt[0],Vt[0],Vt[3],Rt[3]),Mt(Vt[1],Rt[1],Rt[2],Vt[2])]),te-1,!0),st(_e,B([jt[0],At,jt[1]],[It[0],xt,It[1]],.05),te-1)}}}st("dark",A(I*2+50,An+14,24,0,(An-14)/2,0).translate(0,0,y($+12)),$,!0),st("haz",C([v(P),f(4),y($)],[v(F),f(4),y($)],[v(F),f(20),y($)],[v(P),f(20),y($)],[0,0,14,0,14,1,0,1]),$);for(let L of M.gaps){let W=x+L.side*I,Y=j((L.from+L.to)/2),_e=L.to-L.from;st("nr",A(5,4,_e,0,1,0).translate(v(W),0,y(Y)),Y),st("haz",A(12,3,_e,0,.6,0).translate(v(W-L.side*8),0,y(Y)),Y);let pe=oe(new tn(f(_e),f(46)).rotateY(Math.PI/2).translate(v(W),f(20),y(Y)),new Ct({map:z(),color:16722517,transparent:!0,opacity:.4,depthWrite:!1,side:$t,blending:wn}),ht);ce.push($e=>{pe.material.opacity=.3+.2*Math.sin($e*5)});let Te=oe(E(64,20,1.6).translate(v(W-L.side*50),0,y(j(L.to)-14)),Ie("OUT","#ff2a55",192,60),ht)}for(let L of M.signs)oe(E(170,40,1.4).translate(0,0,y(j(L.y))),Ie(L.txt,L.col||"#fcee0a",256,60),ht);for(let L=500;L<G;L+=500)if(!M.chasms.some(W=>L>W.y-60&&L<W.y+W.l+60)){let W=oe(E(150,56,1).translate(0,0,y(j(L)-60)),new Ct({map:ut["n"+L]||(ut["n"+L]=o(192,72,Y=>{Y.font="italic 900 70px Rajdhani, sans-serif",Y.textAlign="center",Y.textBaseline="middle",Y.fillStyle="#fcee0a",Y.fillText(L,96,38)})),transparent:!0,opacity:.22,depthWrite:!1}),ht)}for(let L of M.chasms)for(let W of L.planks){let Y=L.l+14,_e=(Ze,nt)=>{let Gt=[],Fe=Math.round(Y/27);for(let jt=0;jt<Fe;jt++)Gt.push(A(W.w-8,7,23,0,-4,-Y/2+(jt+.5)*Y/Fe));return Gt},pe=j(L.y+L.l/2),Te=new Et;Te.position.set(v(W.x),0,y(pe)),ht.add(Te);let $e=on(_e().map(S));oe($e,W.sway?He(11041605,{metalness:.1,roughness:.7}):et.steel,Te,3),oe(a($e),r,Te);for(let Ze of[-1,1])oe(A(5,9,Y,Ze*(W.w/2-2),-1,0),et.yel,Te,1);W.sway&&ce.push(Ze=>{Te.position.x=v(W.x+Math.sin((Ze+W.ph)*1.6)*W.sway),Te.rotation.z=Math.cos((Ze+W.ph)*1.6)*.06})}let Ce=(L,W,Y,_e,pe)=>{let Te=L.cx-L.w/2,$e=L.cx+L.w/2,Ze=j(L.y),nt=j(L.y+L.l),Gt=(At,xt,pn,Vt)=>{let Rt=L.w;return[0,-Vt/Rt,1,-Vt/Rt,1,-pn/Rt,0,-pn/Rt]},Fe=_e-Y,jt=L.l;for(let At=nt;At<Ze-.01;){let xt=Math.min(Ze,(Math.floor(At/rt)+1)*rt),pn=(At+xt)/2;W("deck",C([v(Te),f(_e),y(xt)],[v($e),f(_e),y(xt)],[v($e),f(_e),y(At)],[v(Te),f(_e),y(At)],Gt(Te,$e,At,xt)),pn);for(let Vt of[-1,1]){let Rt=v(Vt<0?Te:$e),Mt=[Rt,f(Y),y(At)],Ot=[Rt,f(Y),y(xt)],Sn=[Rt,f(_e),y(xt)],Ht=[Rt,f(_e),y(At)],Qt=[0,0,(xt-At)/80,0,(xt-At)/80,1,0,1];W("side",Vt<0?C(Mt,Ot,Sn,Ht,Qt):C(Ot,Mt,Ht,Sn,Qt),pn),W("haz",A(6,5,xt-At,0,0,0).translate(Rt-Vt*f(3),f(_e-1),y(pn)),pn,!0),W(Vt<0?"nc":"np",A(2.5,2.5,xt-At).translate(Rt+Vt*f(1),f(_e-9),y(pn)),pn)}At=xt+1e-6}for(let[At,xt]of[[Ze,1],[nt,-1]]){let pn=[v(Te),f(Y),y(At)],Vt=[v($e),f(Y),y(At)],Rt=[v($e),f(_e),y(At)],Mt=[v(Te),f(_e),y(At)],Ot=[0,0,L.w/80,0,L.w/80,1,0,1];W("side",xt>0?C(pn,Vt,Rt,Mt,Ot):C(Vt,pn,Mt,Rt,Ot),At),(xt>0?!L.up:!L.down)&&W("haz",A(L.w,5,6).translate(v(L.cx),f(_e-1),y(At-xt*3)),At,!0)}let It=(At,xt,pn)=>{W(pn,pn==="ramp"?C([v(Te),f(Y),y(At)],[v($e),f(Y),y(At)],[v($e),f(_e),y(xt)],[v(Te),f(_e),y(xt)],[0,0,1,0,1,1,0,1]):C([v($e),f(Y),y(At)],[v(Te),f(Y),y(At)],[v(Te),f(_e),y(xt)],[v($e),f(_e),y(xt)],[0,0,1,0,1,1.3,0,1.3]),(At+xt)/2);for(let Vt of[-1,1]){let Rt=v(Vt<0?Te:$e),Mt=C([Rt,f(Y),y(At)],[Rt,f(Y),y(xt)],[Rt,f(_e),y(xt)],[Rt,f(_e),y(xt)],[0,0,1.6,0,1.6,1,1.6,1]);W("side",Mt,xt);let Ot=[Rt,f(Y+6),y(At)],Sn=[Rt,f(_e+12),y(xt)];W("yel",B(Ot,Sn,f(2.6)),xt,!0);for(let Ht of[0,.5,1]){let Qt=At+(xt-At)*Ht,qn=Y+Fe*Ht;W("steel",B([Rt,f(qn),y(Qt)],[Rt,f(qn+6+6*Ht),y(Qt)],f(2)),xt)}}};L.up&&It(Ze+L.up,Ze,"ramp"),L.down&&It(nt-L.down,nt,"deck")};for(let L of M.decks)if(L.lift){let W=new Et,Y={};ht.add(W),Ce(L,(pe,Te,$e,Ze)=>(Y[pe]||(Y[pe]=[])).push(S(Te)),-14,0);for(let pe in Y)oe(on(Y[pe]),et[pe],W,3);let _e=[-1,1].flatMap(pe=>[-1,1].map(Te=>oe(b(7,7,100,10,-100),et.steel,W,1).position.set(v(L.cx+pe*L.w*.36),0,y(j(L.y+L.l/2)+Te*L.l*.38))));oe(E(80,26,1).translate(v(L.cx),0,y(j(L.y)-24)),Ie("LIFT","#fcee0a",192,60),W),ce.push((pe,Te)=>{W.position.y=f(Te.lv(L.i)*yo)})}else Ce(L,st,L.b*yo,L.h*yo),oe(E(56,22,1).translate(v(L.cx),f(L.h*yo),y(j(L.y)-20)),Ie(`${L.h+1}F`,"#fcee0a",160,60),ht);for(let L=700;L<G-250;L+=900){let W=j(L),Y=134,_e=new Et,pe={},Te=[],$e=(Ze,nt,Gt,Fe)=>{nt=S(nt),(pe[Ze]||(pe[Ze]=[])).push(nt),Fe&&Te.push(nt)};ht.add(_e);for(let Ze of[-1,1]){let nt=v(x+Ze*(I+12));$e("dark",A(18,Y-An,18,0,(Y+An)/2,0).translate(nt,0,y(W)),W,!0),$e("steel",A(28,7,26,0,An+3,0).translate(nt,0,y(W)),W,!0),$e(Ze<0?"nc":"np",A(3,Y-An-14,3,-Ze*10,(Y+An)/2,0).translate(nt,0,y(W)),W)}$e("dark",A(I*2+60,18,20,0,Y+8,0).translate(0,0,y(W)),W,!0),$e("haz",C([v(P-24),f(Y+2),y(W+11)],[v(F+24),f(Y+2),y(W+11)],[v(F+24),f(Y+9),y(W+11)],[v(P-24),f(Y+9),y(W+11)],[0,0,20,0,20,.6,0,.6]),W),$e("nc",A(I*2,2.5,2.5,0,Y+14,0).translate(0,0,y(W+11)),W),$e("dark",A(164,38,6,0,Y-25,0).translate(0,0,y(W)),W,!0),oe(new tn(f(154),f(32)).translate(0,f(Y-25),y(W+4)),new Ct({map:ie(`GOAL ${Math.max(0,Math.round((G-L)/10))}M`,"#fcee0a",256,54),color:new qe(1.3,1.3,1.3)}),_e);for(let Ze in pe)oe(on(pe[Ze]),et[Ze],_e,1);oe(a(on(Te)),r,_e),ce.push((Ze,nt)=>{_e.visible=nt.py>W+30})}for(let L of[-1,1])for(let W=200+(L>0?225:0);W<G-60;W+=450){let Y=j(W);if(M.gaps.some(pe=>pe.side===L&&W>pe.from-20&&W<pe.to+20))continue;let _e=v(x+L*(I+13));st("steel",b(2.6,4,84,8,An).translate(_e,0,y(Y)),Y,!0),st("steel",B([_e,f(An+82),y(Y)],[_e-L*f(40),f(An+92),y(Y)],f(2.4)),Y),st("dark",A(26,6,12,0,An+92,0).translate(_e-L*f(44),0,y(Y)),Y,!0),st("lamp",A(20,3,9,0,An+88,0).translate(_e-L*f(44),0,y(Y)),Y),st("poolL",E(120,120,1.2).translate(v(x+L*(I-40)),0,y(Y)),Y)}et.lamp=s(16771520,2.2),et.poolL=l(c(),16767392,.16);for(let L in De){let W=De[L];for(let Y in W.m)oe(on(W.m[Y]),et[Y],ht,["road","deck","ramp","side","wall","yel","haz","steel","dark"].includes(Y)?Y==="road"?2:3:0);W.ink.length&&oe(a(on(W.ink)),r,ht)}if(We.length){let L=oe(on(We),new Ct({map:se,blending:wn,transparent:!0,depthWrite:!1,side:$t,color:new qe(1.6,1.6,1.6)}),ht)}for(let L of M.lowg)oe(new In(f(I*2),f(120),f(L.to-L.from)).translate(0,f(60),y(j((L.from+L.to)/2))),Ge(8015871,.07),ht);if(M.cells.length){let L=M.cells.length,W=new In(1,1,1);ve=new wa(W,d(new yn({color:16777215,metalness:.4,roughness:.5})),L),ve.receiveShadow=!0,ve.frustumCulled=!1,ve.userData.y=new Float32Array(L),ht.add(ve)}if(M.chase){be=new Et,ht.add(be);let L=f(1400),W=f(170);oe(new tn(L,W,60,1).translate(0,W/2,0),u("virus",()=>new an({transparent:!0,side:$t,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:"varying vec2 v; uniform float t; void main(){ v = uv; vec3 p = position; p.y += step(.5,uv.y)*(sin(p.x*7.+t*20.)*.35+sin(p.x*2.3-t*9.)*.4); gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"varying vec2 v; uniform float t; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); } void main(){ vec2 g = floor(vec2(v.x*150., v.y*18.-t*8.)); float n = h(g+floor(t*12.)); float s = step(.5, fract(v.y*9.-t*2.)); vec3 c = mix(vec3(.55,0.,.1), vec3(1.6,.16,.35), n*.7+s*.3); c += step(.955,n)*1.4 + smoothstep(.9,1.,v.y)*vec3(2.,1.4,1.6); gl_FragColor = vec4(c, .86); }"})),be),oe(E(1400,2600,3).translate(0,0,f(1300)),Ge(16715840,.5),be);for(let Y=-1;Y<2;Y+=2)oe(new tn(f(150),f(44)).translate(f(Y*100),f(92),.1),Ie("VIRUS","#ffffff",256,64),be)}}let z=()=>u("beam2",()=>o(8,64,M=>{let I=M.createLinearGradient(0,64,0,0);I.addColorStop(0,"rgba(255,255,255,.95)"),I.addColorStop(1,"rgba(255,255,255,0)"),M.fillStyle=I,M.fillRect(0,0,8,64)})),cn={},Ke=(M,I)=>cn[M]||(cn[M]=(()=>{let P=I().map(([G,k,te=1])=>({g:S(G),m:k,ink:te})),F=new Map;P.forEach(G=>F.set(G.m,(F.get(G.m)||[]).concat(G.g)));let $=P.filter(G=>G.ink).map(G=>G.g);return{parts:[...F].map(([G,k])=>[on(k),G]),ink:$.length?a(on($)):null}})()),ot=(M,I)=>{let P=new Et;for(let[F,$]of M.parts)oe(F,$,P,3);return M.ink&&oe(M.ink,r,P),I.add(P),P},ge=()=>He(2304828,{metalness:.75,roughness:.35}),Ut=()=>i(11451596,.24),je=()=>He(16576010,{roughness:.36}),gt=()=>He(14688572,{roughness:.34}),R=(M,I,P)=>{let F=oe(M,I,P);return F.userData.own=1,F},w=(M,I=.8)=>M.r?D(M.r,I):E(M.w,M.l,I),Q=(M,I,P,F=2)=>R(M.r?g(M.r,F,1.5):on([[M.w,F*2,0,M.l/2],[M.w,F*2,0,-M.l/2],[F*2,M.l,M.w/2,0],[F*2,M.l,-M.w/2,0]].map(([$,G,k,te])=>S(A($,F*2,G,k,1,te)))),I,P),xe=M=>(M=M.clone(),M.userData={cp:1},M),he=M=>(M-3)/12*Hn,Pe={boost(M,I){ot(Ke(`boost${M.w}${M.l}`,()=>[[A(M.w+10,5,M.l+10,0,1.5,0),ge()],[A(5,7,M.l+6,-M.w/2-3,3,0),je()],[A(5,7,M.l+6,M.w/2+3,3,0),je()]]),I);let P=xe(K);return P.repeat.set(1,M.l/M.w*.9),P.needsUpdate=!0,R(E(M.w,M.l,4.6),new Ct({map:P,color:new qe(1.7,1.7,1.7)}),I),I.rotation.y=-Math.atan2(M.dy,M.dx)-Math.PI/2,(F,$)=>{P.offset.y=-$.time*1.8}},bumper(M,I){let P=M.r,F=ot(Ke("bump"+P,()=>[[b(P+3,P+6,6,24),ge()],[b(P*.78,P*.86,24,24,5),Ut()],[b(P,P,9,28,27),He(16732120,{roughness:.3})],[b(P*.55,P*.95,7,24,36),ge()],[new Bn(f(P*.4),16,10).translate(0,f(43),0),je()]]),I),$=R(g(P*.86,2.6,16),s(m,2.4),I);return(G,k)=>{let te=Lu(1-(k.time-G.hitAt)/.22,0,1);I.scale.set(1+te*.28,1-te*.2,1+te*.28),$.material.color.set(te?16777215:m).multiplyScalar(2+te*3)}},barrel(M,I){let P=M.r;ot(Ke("barrel"+P,()=>[[b(P,P,38,22),gt()],[b(P+1.8,P+1.8,4,22,1),ge()],[b(P+1.8,P+1.8,4,22,33),ge()],[b(P+.8,P+.8,10,22,14),J()],[b(P*.3,P*.3,4,12,38),Ut()]]),I);let F=R(new Bn(f(4),10,8).translate(0,f(44),0),s(16752688,2),I);return($,G)=>{F.material.color.set(16752688).multiplyScalar(1+2*(Math.sin(G.time*7+$.x)>0))}},spikes(M,I){let P=M.r,F=M.skin==="fire",$=R(D(P,1.2),l(c(),F?12601864:16722517,.7),I);if(F){R(g(P,2,1.5),s(16742938,1.6),I);let fe=Array.from({length:5},(ke,et)=>{let De=et*Hn/4,rt=et?P*.5:0,st=new mt(u("flG",()=>on([0,1,2].map(T=>S(new tn(f(46),f(74)).translate(0,f(37),0).rotateY(T*Math.PI/3))))),u("flM",()=>new Ct({map:Ne(),transparent:!0,depthWrite:!1,side:$t,blending:wn,color:new qe(.42,.42,.42)})));return I.add(st),st.position.set(f(Math.cos(De)*rt),0,f(Math.sin(De)*rt)),st});return(ke,et)=>{let De=et.spikesOn(ke);$.material.opacity=De?.95:.3,fe.forEach((rt,st)=>{rt.visible=De,rt.scale.set(.85+.2*Math.sin(et.time*17+st),.75+.4*Math.abs(Math.sin(et.time*11+st*2)),.85+.2*Math.sin(et.time*17+st)),rt.rotation.y=Math.sin(et.time*5+st)*.5})}}let G=Ke("spkb"+P,()=>[[b(P,P+4,4,32,-1),ge()],[g(P-2,3,3),je()]]);ot(G,I);let k=ot(Ke("spk"+P,()=>{let fe=[];for(let ke=-P;ke<=P;ke+=19)for(let et=-P+(Math.round(ke/19)&1?9:0);et<=P;et+=19)Math.hypot(et,ke)<P-9&&fe.push([new La(f(6.4),f(30),6).translate(f(et),f(15),f(ke)),i(14673904,.18)]);return fe}),I),te=R(g(P+1,2,4),s(16722517,2),I),j=0;return(fe,ke)=>{let et=ke.spikesOn(fe),De=fe.on+fe.off,rt=!et&&fe.on&&((ke.time-(fe.t0||0))%De+De)%De>De-.7;j+=((et?1:.06)-j)*.35,k.scale.y=Math.max(.03,j),te.material.color.set(rt&&Math.sin(ke.time*30)>0?16576010:16722517).multiplyScalar(et?2.6:1.3),$.material.opacity=et?.9:.25}},laser(M,I){let P=Ke("lpost",()=>[[b(9,12,6,8),ge()],[b(6.5,6.5,30,8,5),Ut()],[b(9,7,8,8,33),ge()],[b(3,3,5,8,41),gt()]]),F=ot(P,I),$=ot(P,I),G=R(new vn(f(2.6),f(2.6),1,8).rotateZ(Math.PI/2),s(16722517,3.6),I),k=R(new vn(f(9),f(9),1,10).rotateZ(Math.PI/2),l(null,16722517,.3),I);return G.position.y=k.position.y=f(24),(te,j)=>{let fe=j.seg(te,0),ke=f(Math.hypot(fe.x2-fe.x1,fe.y2-fe.y1)),et=j.laserOn(te,j.time),De=!et&&j.laserOn(te,j.time+.5);I.rotation.y=-Math.atan2(fe.y2-fe.y1,fe.x2-fe.x1),I.position.x=v((fe.x1+fe.x2)/2),I.position.z=y((fe.y1+fe.y2)/2),F.position.x=-ke/2,$.position.x=ke/2,G.scale.x=k.scale.x=ke;let rt=et?1:.16;G.scale.y=G.scale.z=rt,k.visible=et,k.scale.y=k.scale.z=1+.15*Math.sin(j.time*40),G.material.color.set(De&&Math.sin(j.time*40)>0?16576010:16722517).multiplyScalar(et?4:1.6)}},magnet(M,I){let P=M.power>0,F=P?16732120:61695,$=()=>new si(f(17),f(7),10,20,Math.PI),G=Ke("mag"+P,()=>[[b(28,32,6,24),ge()],[$().translate(0,f(26),0),He(P?14688572:2064352,{roughness:.3})],[b(7,7,14,12,12).translate(f(17),0,0),He(P?14688572:2064352,{roughness:.3})],[b(7,7,14,12,12).translate(f(-17),0,0),He(P?14688572:2064352,{roughness:.3})],[b(7.6,7.6,7,12,6).translate(f(17),0,0),Ut()],[b(7.6,7.6,7,12,6).translate(f(-17),0,0),Ut()]]),k=ot(G,I);R(D(M.r,1),l(c(),F,.35),I),R(g(M.r,1.4,1.5,64),s(F,1.2),I);let te=[0,1,2].map(()=>R(new mi(.93,1,56).rotateX(-Math.PI/2).translate(0,f(2),0),l(null,F,.6),I));return(j,fe)=>{k.rotation.y=fe.time*.9,te.forEach((ke,et)=>{let De=(((P?-fe.time:fe.time)*.7+et/3)%1+1)%1,rt=Math.max(.02,f(j.r)*De);ke.scale.set(rt,1,rt),ke.material.opacity=.8*Math.sin(De*Math.PI)})}},mover(M,I){let P=M.len,F=M.skin==="door"||M.lock;if(M.skin==="popup"){let G=u("ad",()=>o(256,160,k=>{k.fillStyle="#f2f6fb",k.fillRect(0,0,256,160),k.fillStyle="#2b6cff",k.fillRect(0,0,256,40),k.fillStyle="#ff2a55",k.fillRect(214,5,34,30),k.fillStyle="#fff",k.font="900 30px sans-serif",k.textAlign="center",k.fillText("\xD7",231,31),k.fillStyle="#05060a",k.font="900 60px sans-serif",k.fillText("\u5EE3\u544A\uFF01",128,122)}));ot(Ke("pop"+P,()=>[[A(P,44,8,0,24,0),He(9413563)]]),I);for(let k of[1,-1]){let te=R(new tn(f(P-4),f(40)).translate(0,f(24),f(4.6)),new Ct({map:G}),I);te.rotation.y=k>0?0:Math.PI}}else if(M.hp!=null){ot(Ke("fwf"+P,()=>{let j=Math.max(1,Math.round(P/95)),fe=[[A(P+8,8,16,0,3,0),ge()],[A(P+4,5,10,0,55,0),ge()]];for(let ke=0;ke<=j;ke++)fe.push([A(9,58,14,-P/2+P*ke/j,52/2+3,0),Ut()]);return fe}),I);let k=xe(ue);k.repeat.set(P/46,1.3),k.needsUpdate=!0;let te=R(new tn(f(P),f(52)).translate(0,f(52/2+4),0),new Ct({map:k,transparent:!0,opacity:.85,side:$t,depthWrite:!1}),I);I.userData.fw=te}else if(F)ot(Ke("door"+P,()=>{let G=Math.max(1,Math.round(P/110)),k=[[A(P+14,9,20,0,58,0),ge()],[A(P,8,22,0,2,0),ge()]];for(let te=0;te<G;te++){let j=P/G,fe=-P/2+j*(te+.5),ke=new In(f(j-5),f(50),f(12)).translate(f(fe),f(30),0),et=ke.attributes.uv;for(let De=0;De<et.count;De++)et.setXY(De,et.getX(De)*j/44,et.getY(De));k.push([ke,J()],[A(j*.5,13,15,fe,30,0),ge()])}for(let te of[-1,1])k.push([A(13,66,22,te*(P/2+3),33,0),Ut()]);return k}),I);else{let G=M.skin==="sweep",k=G?34:18,te=G?30:17,j=!M.speed&&M.move==="spin";if(ot(Ke("mv"+P+G+j,()=>{let fe=new In(f(P),f(te),f(k)).translate(0,f(te/2+(j?3:8)),0),ke=fe.attributes.uv;for(let De=0;De<ke.count;De++)ke.setXY(De,ke.getX(De)*P/40,ke.getY(De));let et=[[fe,G?J(16728160):J()]];for(let De of[-1,1])et.push([A(13,te+5,k+5,De*(P/2-5),te/2+(j?3:8),0),Ut()]);return j?et.push([A(P+6,7,k+10,0,2,0),ge()]):M.move==="spin"&&et.push([b(G?24:17,G?30:21,te+13,20),ge()],[b(G?13:9,G?17:12,7,16,te+13),je()]),et}),I),!j){let fe=[-1,1].map(ke=>R(new Bn(f(4.5),10,8).translate(f(ke*(P/2-5)),f(te+13),0),s(16722517,2),I));I.userData.l=fe}}let $=new qe;return(G,k)=>{let te=k.seg(G,k.time),j=Lu(1-(k.time-G.hitAt)/.2,0,1);I.position.x=v((te.x1+te.x2)/2),I.position.z=y((te.y1+te.y2)/2),I.rotation.y=-Math.atan2(te.y2-te.y1,te.x2-te.x1),I.position.y+=j*.12,I.userData.l&&I.userData.l.forEach(ke=>ke.material.color.set(16722517).multiplyScalar(1+2.2*(.5+.5*Math.sin(k.time*9))));let fe=I.userData.fw;if(fe){let ke=Lu(G.hp/G.hp0,0,1),et=G.flash>0;et&&(G.flash-=1/60),$.set(et?16777215:ke>.5?4182271:16726634),fe.material.color.copy($).multiplyScalar(et?3:1.5+.25*Math.sin(k.time*5)),fe.material.opacity=ke<.5&&Math.sin(k.time*31)>.6?.3:.85,fe.material.map.offset.y=k.time*.12}}},ice(M,I){R(w(M,1.4),u("iceM"+!!M.r,()=>{let $=Ve();return new yn({map:$,color:10476799,emissive:7325951,emissiveMap:$,emissiveIntensity:.3,metalness:.2,roughness:.06,envMapIntensity:1.6,transparent:!0,opacity:.8})}),I).receiveShadow=!0,Q(M,s(11074559,1.3),I,1.6);let P=M.r?M.r*1.5:M.w,F=M.r?M.r*1.5:M.l;return ot(Ke(`icec${P}${F}`,()=>{let $=[],G=Math.round(P*F/9e3)+3;for(let k=0;k<G;k++){let te=5+k*7%8,j=(k*.618%1-.5)*P*.96,fe=((k*.377+.2)%1-.5)*F*.96;Math.abs(j)<P*.42&&Math.abs(fe)<F*.42||$.push([new Bs(f(te)).scale(.7,1.3,.7).translate(f(j),f(te*.4),f(fe)),He(13169407,{metalness:.1,roughness:.08})])}return $.push([new Bs(f(6)).translate(f(-P*.48),f(3),f(-F*.48)),He(13169407,{metalness:.1,roughness:.08})]),$}),I),()=>{}},wind(M,I){let P=he(M.dir),F=xe(de),$=M.r?M.r*2:M.w,G=M.r?M.r*2:M.l,k=R(w(M,6),new Ct({map:F,transparent:!0,depthWrite:!1,opacity:.9}),I);F.center.set(.5,.5);let te=Math.abs(Math.cos(P))>.7;F.repeat.set(te?G/150:$/150,te?$/260:G/260),M.r&&F.repeat.set(1.4,1.1);let j=k.geometry.attributes.uv;for(let De=0;De<j.count;De++){let rt=j.getX(De)-.5,st=j.getY(De)-.5,T=-P-Math.PI/2;j.setXY(De,.5+rt*Math.cos(T)-st*Math.sin(T),.5+rt*Math.sin(T)+st*Math.cos(T))}F.needsUpdate=!0,R(w(M,1),Ge(8388576,.08),I),Q(M,s(14221302,.8),I,1);let fe=Ke("fan",()=>[[b(22,26,9,20),ge()],[g(20,3,10),Ut()]]),ke=Ke("fanb",()=>[0,1,2,3].map(De=>[A(30,3,9).rotateX(.5).translate(f(0),f(11),0).rotateY(De*Math.PI/4),je()])),et=[-1,1].map(De=>{let rt=new Et;return I.add(rt),rt.position.set(-Math.cos(P)*f(te?$/2-26:0)+(te?0:De*f($/2-34)),0,-Math.sin(P)*f(te?0:G/2-26)+(te?De*f(G/2-34):0)),ot(fe,rt),ot(ke,rt)});return(De,rt)=>{F.offset.y=-rt.time*1.3*De.power,et.forEach(st=>{st.rotation.y=rt.time*14})}},portal(M,I){let P=!!M.dst,F=P?3520767:16735432,$=M.r;ot(Ke("port"+$+P,()=>[[g($+5,6,4),ge()],...[0,1,2,3].map(j=>[A(15,14,11,$+6,7,0).rotateY(j*Hn/4+.4),He(P?2064352:13645978)])]),I);let G=R(new tn(f($*2),f($*2)).rotateX(-Math.PI/2).translate(0,f(5),0),new Ct({map:ne,color:F,transparent:!0,depthWrite:!1}),I),k=R(new vn(f($*1.05),f($*.9),f(70),28,1,!0).translate(0,f(38),0),l(z(),F,.5),I),te=R(g($,2.4,9),s(F,2.4),I);return(j,fe)=>{let ke=fe.time-j.hitAt<.3;G.rotation.y=fe.time*(P?4:-4),G.material.color.set(F).multiplyScalar(ke?4:1.5),k.material.opacity=.4+.2*Math.sin(fe.time*5)+(ke?.5:0),te.position.y=f(4+4*Math.sin(fe.time*3))}},rail(M,I){let P=M.x2-M.x,F=M.y2-M.y,$=Math.hypot(P,F);ot(Ke("rail"+Math.round($),()=>{let k=[],te=Math.max(2,Math.round($/40));for(let j of[-10,10])k.push([B([0,f(16),f(j)],[f($),f(16),f(j)],f(3.8)),je()]);for(let j=0;j<=te;j++){k.push([A(7,5,34,$*j/te,10,0),ge()]);for(let fe of[-13,13])k.push([A(5,10,5,$*j/te,5,fe),Ut()])}for(let j of[0,$])k.push([b(18,21,15,20).translate(f(j),0,0),ge()]);return k}),I);for(let k of[0,$])R(g(11,2.6,16).translate(f(k),0,0),s(p,2.4),I);let G=[0,1,2,3].map(()=>R(new Bn(f(5),8,6).scale(2.6,.8,.8),s(15400959,2.4),I));return I.rotation.y=-Math.atan2(F,P),(k,te)=>G.forEach((j,fe)=>j.position.set(f($)*((te.time*.55+fe/4)%1),f(20),f(fe%2?10:-10)))},ramp(M,I){let P=M.w,F=M.l,$=34,G=f(P/2),k=f(F/2),te=f($);ot(Ke(`ramp${P}${F}`,()=>[[on([C([G,0,k],[G,0,-k],[G,te,-k],[G,te,-k]),C([-G,0,-k],[-G,0,k],[-G,te,-k],[-G,te,-k]),C([G,0,-k],[-G,0,-k],[-G,te,-k],[G,te,-k])]),ge()],[B([-G-.1,f(7),k],[-G-.1,te+f(12),-k],f(3)),je()],[B([G+.1,f(7),k],[G+.1,te+f(12),-k],f(3)),je()],...[-1,1].flatMap(fe=>[0,.5,1].map(ke=>[B([fe*(G+.1),te*ke,k-2*k*ke],[fe*(G+.1),te*ke+f(7+5*ke),k-2*k*ke],f(2.2)),Ut()]))]),I),R(C([-G,.03,k],[G,.03,k],[G,te+.03,-k],[-G,te+.03,-k]),Ye&&Ye.rampM||Oe(),I);let j=R(B([-G,te,-k],[G,te,-k],f(2.6)),s(m,2.6),I);return(fe,ke)=>j.material.color.set(m).multiplyScalar(1.8+Math.sin(ke.time*6))},belt(M,I){let P=he(M.dir),F=Math.abs(Math.cos(P))>.7,$=F?M.l:M.w,G=F?M.w:M.l,k=H(Se.belt);k.userData.cp=1,k.repeat.set(1,G/($*Se.belt.height/Se.belt.width)),R(E($-10,G,5),d(new yn({map:k,metalness:.3,roughness:.5,emissive:16777215,emissiveMap:k,emissiveIntensity:.25})),I).receiveShadow=!0,ot(Ke(`belt${$}|${G}`,()=>[[A(9,11,G+6,-$/2,4,0),ge()],[A(9,11,G+6,$/2,4,0),ge()],[new vn(f(7),f(7),f($),12).rotateZ(Math.PI/2).translate(0,f(1),f(G/2)),Ut()],[new vn(f(7),f(7),f($),12).rotateZ(Math.PI/2).translate(0,f(1),f(-G/2)),Ut()]]),I);for(let te of[-1,1])R(A(2.5,2.5,G,te*$/2,10.5,0),s(16576010,1.5),I);return I.rotation.y=-P-Math.PI/2,(te,j)=>{k.offset.y=-j.time*120*(te.power||1)/($*Se.belt.height/Se.belt.width)}},turn(M,I){let P=M.r;ot(Ke("turnb"+P,()=>[[b(P+7,P+10,5,48),ge()],[g(P+5,3,5,56),je()]]),I);let F=new Et;return I.add(F),ot(Ke("turn"+P,()=>[[b(P,P,8,48,1),He(3819112)],[b(15,19,9,16,8),Ut()],...[0,1,2,3,4,5].map($=>[A(P*.62,4,13,P*.6,10,0).rotateY($*Hn/6),$%2?He(3520767,{roughness:.3}):He(16735432,{roughness:.3})])]),F),R(g(P-3,2,9.5,56),s(p,1.8),F),($,G)=>{F.rotation.y=-G.time*($.speed||.5)*Hn}},switch(M,I){let P=M.r;ot(Ke("swb"+P,()=>[[b(P+7,P+11,6,28),ge()],[g(P+4,3,6),Ut()]]),I);let F=ot(Ke("swc"+P,()=>[[b(P-2,P,12,28),je()],[b(P*.5,P*.62,3,20,12),ge()]]),I),$=R(g(P+13,2,2,48),s(16576010,2),I);return(G,k)=>{F.position.y=f(G.on?-4:5),$.visible=!G.on;let te=1+.14*Math.sin(k.time*6);$.scale.set(te,1,te)}},oneway(M,I){let P=M.w||380,F=xe(K);F.repeat.set(Math.round(P/40),1),F.needsUpdate=!0,R(E(P,40,1.6),new Ct({map:F,blending:wn,transparent:!0,depthWrite:!1}),I);let $=R(new tn(f(P),f(30)).translate(0,f(15),0),new Ct({map:z(),color:p,transparent:!0,opacity:.4,side:$t,depthWrite:!1,blending:wn}),I);return R(A(P,4,5,0,2,0),s(p,2.2),I),ot(Ke("ow"+P,()=>[-1,1].map(G=>[A(12,34,14,G*(P/2-6),17,0),ge()])),I),(G,k)=>{F.offset.y=-k.time*1.2}},chip(M,I){let P=new Et;I.add(P);let F=R(new Bs(f(17)).scale(1,1.25,.6),M.had?He(4879492,{transparent:!0,opacity:.5}):d(new yn({color:55551,emissive:51455,emissiveIntensity:.7,metalness:.4,roughness:.12})),P);oe(a(F.geometry),r,P).userData.own=1;let $=R(g(24,1.8,0),s(M.had?3828346:p,M.had?.8:2.2),P);return R(D(30,1),l(c(),p,M.had?.15:.6),I),M.had||R(new vn(f(9),f(14),f(110),16,1,!0).translate(0,f(56),0),l(z(),p,.35),I),(G,k)=>{P.position.y=f(30+Math.sin(k.time*4+(G.idx||0))*5),P.rotation.y=k.time*2,$.rotation.x=Math.sin(k.time*2)*.5}},pit(M,I){return R(D(M.r,1.2),new Ct({color:131848}),I),R(g(M.r,4,1.5),s(16722517,1.8),I),ot(Ke("pit"+M.r,()=>[[g(M.r+8,5,2),J()]]),I),()=>{}},tube(M,I){let F=Array.from({length:41},(q,Ae)=>{let We=Ye.tubePt(M,Ae/40);return new N(f(We.x-M.x),f(We.z),f(We.y-M.y))}),$=new N(0,f(4),0),G=new N(f(M.ex-M.x),f(4),f(M.ey-M.y)),k=new $i([$,...F,G]),te=f(26);R(new ds(k,90,te,16),u("tubeGl",()=>new yn({color:10476799,transparent:!0,opacity:.2,roughness:.04,metalness:.2,envMapIntensity:2.6,depthWrite:!1,side:$t})),I);let j=[],fe=new N,ke=new N,et=new N(0,0,1),De=Math.max(6,Math.round(k.getLength()/2.6));for(let q=0;q<=De;q++)k.getPointAt(q/De,fe),k.getTangentAt(q/De,ke),j.push(S(new si(te*1.05,f(3.4),6,24).applyQuaternion(new kn().setFromUnitVectors(et,ke)).translate(fe.x,fe.y,fe.z)));let rt=on(j),st=R(rt,Ut(),I);st.castShadow=!0,R(a(rt),r,I);let T=[0,1,2,3].map(()=>R(new si(te*.8,f(3),6,24),s(m,2.6),I)),O=Ke("tbm"+M.r,()=>[[b(M.r+10,M.r+15,7,32),ge()],[g(M.r+6,5,8),He(16732120,{roughness:.3})]]);ot(O,I);let ee=new Et;ee.position.set(G.x,0,G.z),I.add(ee),ot(O,ee);let Z=R(new tn(f(M.r*2),f(M.r*2)).rotateX(-Math.PI/2).translate(0,f(9),0),new Ct({map:ne,color:m,transparent:!0,depthWrite:!1}),I);return(q,Ae)=>{let We=Ae.tubeOpen(q);Z.rotation.y=Ae.time*4,Z.material.color.set(We?m:3752014).multiplyScalar(We?1.6:1),T.forEach((Ce,L)=>{let W=(Ae.time*.5+L/4)%1;k.getPointAt(W,Ce.position),k.getTangentAt(W,ke),Ce.quaternion.setFromUnitVectors(et,ke),Ce.visible=We})}}},Oe=()=>u("rampM",()=>{let M=H(Se.top);return d(new yn({map:M,emissive:16777215,emissiveMap:M,emissiveIntensity:.12,metalness:.3,roughness:.4,side:$t}))});function ae(M,I){n.remove(I.G),I.G.traverse(P=>{if(P.userData.own){P.geometry.dispose();let F=P.material.map;F&&F.userData.cp&&F.dispose()}}),Qe.delete(M)}function le(M){vt++;let I=y(M.camy),P=M.tr;P.time=M.time;for(let F of P.props){if(F.dead||!Pe[F.type])continue;let $=F.type==="rail"?Math.max(F.y,F.y2):F.type==="tube"?Math.max(F.y,F.ey):F.y,G=F.type==="rail"?Math.min(F.y,F.y2):F.type==="tube"?Math.min(F.y,F.ey):F.y,k=Qe.get(F);if(!(y($)>I-78&&y(G)<I+26)){k&&(k.G.visible=!1,k.s=vt);continue}if(!k){if(F.type==="belt"&&!Se.belt||F.type==="ramp"&&!Se.top)continue;let j=new Et;n.add(j),k={G:j,up:Pe[F.type](F,j)},Qe.set(F,k)}k.s=vt,k.G.visible=!0,k.G.position.set(v(F.x),f(F.deck?P.lv(F.deck.i)*yo:0),y(F.y)),k.up(F,P)}for(let[F,$]of Qe)$.s!==vt&&ae(F,$)}let Re=[];function Je(M,I,P){M.forEach((F,$)=>{let G=Re[$];if(!G){let j=new Et;G=Re[$]={G:j,c:oe(new tn(1,1).translate(0,.5,0),new Ct({transparent:!0,alphaTest:.35,side:$t}),j),s:oe(D(34,1.5),new Ct({map:c(),color:0,transparent:!0,opacity:.6,depthWrite:!1}),j),r:oe(g(40,2,2,40),s(16722517,1.6),j)},n.add(j)}G.G.visible=!0;let k=u("mobT"+F.img.src,()=>{let j=new _n(F.img);return j.colorSpace=un,j.needsUpdate=!0,j});G.c.material.map!==k&&(G.c.material.map=k,G.c.material.needsUpdate=!0);let te=f(104)*(F.k||1);G.c.scale.set(te*F.face,te*F.img.height/F.img.width,1),G.c.position.y=f(4+Math.sin(P*7+F.x*.05)*3),G.G.position.set(v(F.x),f(F.z),y(F.y)),G.G.rotation.y=I,G.c.rotation.x=-.5,G.c.material.color.setScalar(F.flash?2.6:1.35)});for(let F=M.length;F<Re.length;F++)Re[F].G.visible=!1}let U=()=>u("rock",()=>new Ga(f(16),0)),re=[],ye=(M,I)=>re[M]||(re[M]=I()),Ee=[],Be=[],Le=null;function dt(M,I){let P=M?M.shots:[];for(let k=0;k<Math.max(P.length,re.length);k++){let te=ye(k,()=>{let j=new Et;return oe(U(),He(9081244,{metalness:.1,roughness:.8}),j,1),oe(u("rockI",()=>a(U())),r,j),n.add(j),j});te.visible=k<P.length,te.visible&&(te.position.set(v(P[k].x),f(22),y(P[k].y)),te.rotation.set(I*9,I*7,0))}let F=M?M.rings:[];for(let k=0;k<Math.max(F.length,Ee.length);k++){let te=Ee[k]||(Ee[k]=oe(new vn(1,1,f(26),64,1,!0).translate(0,f(13),0),l(z(),m,.95),n));if(te.visible=k<F.length,te.visible){te.position.set(v(F[k].x),0,y(F[k].y));let j=Math.max(.01,f(F[k].r));te.scale.set(j,1,j),te.material.color.copy(h(F[k].col||"#ff4fd8")).multiplyScalar(2)}}let $=M?M.bolts.filter(k=>k.t<=0):[];for(let k=0;k<Math.max($.length,Be.length);k++){let te=Be[k]||(Be[k]=(()=>{let j=new Et;for(let fe=0;fe<3;fe++){let ke=[0,0,0],et=[];for(let De=1;De<10;De++){let rt=[(Math.random()-.5)*1.5,De*2,(Math.random()-.5)*1.5];et.push(S(B(ke,rt,.13-fe*.03))),ke=rt}oe(on(et),s(fe?8380415:16777215,4),j)}return n.add(j),j})());te.visible=k<$.length&&$[k].fx>0,te.visible&&(te.position.set(v($[k].x),0,y($[k].y)),te.rotation.y=Math.floor(I*30)*1.7,te.children.forEach((j,fe)=>{j.visible=(Math.floor(I*30)+fe)%2===0}))}let G=M&&M.shield;if(G&&!Le){Le=new Et;let k=new vn(1,1,f(46),28,1,!0,Math.PI/2-1.13,2.26).translate(0,f(27),0);oe(k,new Ct({map:ue,color:16576010,transparent:!0,opacity:.85,side:$t,depthWrite:!1}),Le),n.add(Le)}if(Le&&(Le.visible=!!G,G)){let k=f(G.r);Le.position.set(v(G.x),0,y(G.y)),Le.scale.set(k,1,k),Le.rotation.y=-G.a;let te=Le.children[0].material;te.opacity=G.off?.2:.85,te.color.set(G.hit?16777215:16576010).multiplyScalar(G.hit?3:1.5)}}let Me=()=>u("zoneT",()=>o(256,256,M=>{let I=M.createRadialGradient(128,128,20,128,128,127);I.addColorStop(0,"rgba(255,255,255,.10)"),I.addColorStop(.7,"rgba(255,255,255,.22)"),I.addColorStop(1,"rgba(255,255,255,.6)"),M.fillStyle=I,M.beginPath(),M.arc(128,128,127,0,Hn),M.fill(),M.globalCompositeOperation="destination-out";for(let P=0;P<256;P+=14)for(let F=(P/14&1)*7;F<256;F+=14)M.beginPath(),M.arc(F,P,2.6,0,Hn),M.fill()})),Tt=()=>u("ringG",()=>new mi(.962,1,72).rotateX(-Math.PI/2)),tt=()=>u("dashG",()=>on(Array.from({length:16},(M,I)=>new mi(.95,1,4,1,I*Hn/16,Hn/16*.62).rotateX(-Math.PI/2)))),Ue=M=>new Ct({transparent:!0,depthWrite:!1,side:$t,...M}),wt={zone(){let M=new Et,I=new vn(1,1,1,64,1,!0).translate(0,.5,0);return M.userData={f:oe(new Ji(1,56).rotateX(-Math.PI/2).translate(0,.07,0),Ue({map:Me()}),M),d:oe(tt(),Ue({}),M),p:oe(Tt(),Ue({}),M),c:oe(I,l(z(),16777215,.5),M)},M.userData.d.position.y=.12,M.userData.p.position.y=.14,M},box(){let M=new Et;return M.userData={f:oe(new tn(2,2).rotateX(-Math.PI/2).translate(0,.08,0),Ue({map:ue}),M),c:oe(new vn(Math.SQRT2,Math.SQRT2,1,4,1,!0).rotateY(Math.PI/4).translate(0,.5,0),l(z(),16777215,.8),M),n:oe(on([[2,0,1],[2,0,-1]].flatMap(([I,,P])=>[new In(I,.06,.05).translate(0,.09,P),new In(.05,.06,I).translate(P,.09,0)])),s(16777215,2),M)},M},dome(){let M=new Et,I=xe(ue);return I.repeat.set(9,4),I.needsUpdate=!0,M.userData={s:oe(new Bn(1,36,14,0,Hn,0,Math.PI/2),Ue({map:I,blending:wn}),M),r:oe(Tt(),Ue({}),M),t:I},M.userData.r.position.y=.14,M},beam(){let M=new Et,I=new vn(1,1,1,8).rotateZ(Math.PI/2).translate(.5,0,0);return M.userData={a:oe(I,s(16777215,3),M),b:oe(I,l(null,16777215,.28),M)},M},cloud(){let M=new Et;for(let I=0;I<12;I++){let P=new Ea(new Tr({map:c(),transparent:!0,depthWrite:!1}));M.add(P)}return M.userData={},M},arm(){let M=new Et,I=u("armG",()=>new Bn(1,12,9)),P=u("armI",()=>a(I));for(let F=0;F<16;F++){let $=new Et;oe(I,He(12079103,{roughness:.25}),$,1),oe(P,r,$),M.add($)}return M},cross(){let M=new Et;return M.userData={m:oe(on([tt().clone(),...[0,1,2,3].map(I=>new tn(.44,.07).rotateX(-Math.PI/2).translate(1,0,0).rotateY(I*Hn/4))]),Ue({color:16722517}),M)},M}},hn={};function Xn(M,I,P){for(let F in wt){let $=hn[F]||(hn[F]=[]),G=M.filter(k=>k.k===F);for(let k=0;k<Math.max(G.length,$.length);k++){let te=$[k],j=G[k];if(!j){te.visible=!1;continue}te||(te=$[k]=wt[F](),n.add(te)),te.visible=!0;let fe=te.userData,ke=h(j.col||"#fff"),et=j.a==null?1:j.a;if(te.position.set(v(j.x),f(j.z||0)+(j.k==="zone"||j.k==="cross"||j.k==="dome",0),y(j.y)),F==="zone"){let De=Math.max(.01,f(j.r));for(let rt of[fe.f,fe.d,fe.p,fe.c])rt.material.color.copy(ke);if(fe.f.scale.set(De,1,De),fe.d.scale.set(De,1,De),fe.d.rotation.y=-I*.7,fe.c.scale.set(De,f(j.h||40),De),fe.f.material.opacity=(j.fill==null?.5:j.fill)*et*.55,fe.f.visible=j.fill!==0,fe.c.material.opacity=(j.r<14?.5:.14+.2*(j.pr||0))*et,fe.d.material.color.multiplyScalar(1.7),fe.p.visible=j.pr!=null,fe.p.visible){let rt=Math.max(.01,De*(j.inn?1-j.pr:j.pr));fe.p.scale.set(rt,1,rt),fe.p.material.color.multiplyScalar(2.2)}}else if(F==="box"){let De=f(j.r);te.scale.set(De,1,De),fe.c.scale.y=f(j.on?60:16),fe.f.material.color.copy(ke),fe.c.material.color.copy(ke),fe.n.material.color.copy(ke).multiplyScalar(j.on?2.4:1),fe.f.material.opacity=j.on?.5:.18,fe.c.material.opacity=j.on?.6+.3*Math.sin(I*18):.3}else if(F==="dome"){let De=f(j.r);fe.s.scale.set(De,De*.92,De),fe.r.scale.set(De,1,De),fe.s.material.color.copy(ke),fe.s.material.opacity=et*(.32+.12*Math.sin(I*10)),fe.r.material.color.copy(ke).multiplyScalar(2),fe.t.offset.x=I*.06}else if(F==="beam"){let De=f(j.x2-j.x),rt=f(j.y2-j.y),st=Math.max(.01,Math.hypot(De,rt)),T=f(j.w||3);te.position.y=f((j.z||0)+(j.h||24)),te.rotation.y=-Math.atan2(rt,De),fe.a.scale.set(st,T,T),fe.b.scale.set(st,T*3.2,T*3.2),fe.a.material.color.copy(ke).multiplyScalar(2.6),fe.b.material.color.copy(ke),fe.a.visible=!j.dash||Math.sin(I*30)>-.3}else if(F==="cloud"){let De=f(j.r);te.children.forEach((rt,st)=>{let T=st*2.4+I*(.25+st%3*.1),O=De*(st%4?.72:.3),ee=.5+st%3*.5+.2*Math.sin(I*2+st);rt.position.set(Math.cos(T)*O,ee,Math.sin(T)*O),rt.scale.setScalar(De*1.15),rt.material.color.set(st%2?16751334:13127640),rt.material.opacity=.42*et})}else if(F==="arm"){let De=f(j.x2-j.x),rt=f(j.y2-j.y),st=Math.hypot(De,rt)||1;te.children.forEach((T,O)=>{let ee=O/15,Z=Math.sin(I*12-ee*7)*.5*Math.sin(ee*Math.PI);T.position.set(De*ee-rt/st*Z,.8+Math.sin(ee*Math.PI)*1.7,rt*ee+De/st*Z),T.scale.setScalar(.42-ee*.17)})}else{let De=f(j.r);te.position.y+=.35,te.rotation.y=-I,te.scale.set(De,1,De),fe.m.material.color.copy(ke).multiplyScalar(2)}}}}let Co=new qt,Ks=new N,Io=new N,Po=new kn,Lo=new qe;return{set(M){M?kt(M):Nt();for(let[I,P]of Qe)ae(I,P)},frame(M){let I=M.tr,P=!!(ht&&I&&I.road);if(ht&&(ht.visible=P),le({...M,tr:I||{props:[]}}),Je(I?I.mobs:[],M.yaw||0,M.time),dt(I&&I.boss,M.time),Xn(I&&I.fx||[],M.time),!!P){se.offset.x=-M.time*3.4;for(let F of ce)F(M.time,I);if(ve){let F=ve.userData.y;Ye.cells.forEach(($,G)=>{F[G]=$.st===2?F[G]-.5*Math.min(1,M.dt*60):0;let k=$.st===1?Math.sin(M.time*70+G)*.05:0;Ks.set(v($.x)+k,f(-7)+Math.max(-26,F[G]),y($.y)),Io.set(f($.sw-4),f(14),f($.sl-4)),ve.setMatrixAt(G,Co.compose(Ks,Po,Io)),ve.setColorAt(G,Lo.set($.st===1?14696540:5924756))}),ve.instanceMatrix.needsUpdate=!0,ve.instanceColor&&(ve.instanceColor.needsUpdate=!0)}be&&(be.visible=!!I.chase,I.chase&&(be.position.z=y(I.chase.y),u("virus").uniforms.t.value=M.time))}}}}var Es=Math.PI*2,Zr=(n,e,t)=>Math.max(e,Math.min(t,n)),vp=(n,e)=>n+Math.random()*(e-n),Ao=(n,e,t)=>n+(e-n)*t,Kt=22.8,Yt=10,qr=6.2,Fu=.42,Qv=329226,Oi=3520767,_i=16735432,Ou=-8,as=n=>n<qr-.8?-Fu+.05*(n/qr)**2:n<qr?Ao(-Fu+.04,0,Oc.smoothstep(n,qr-.8,qr)):0,ei,gn,Pn,jn,Du,bs,$s=0,So=0,Bi=270,zi=470,$r=!1,Qc=!1,Zs,Wn,bo,Ts,Ln,Eo,To,Jr,fp;var Bu,zu,Jc,Hu,ss,$c,Ni,Gu,jv,Fi,yp=[],Yr=[Oi,_i],jc=[];function Ro(n){return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
  { float l = max(max(reflectedLight.directDiffuse.r, reflectedLight.directDiffuse.g), reflectedLight.directDiffuse.b); float s = l < 0.02 ? 0.0 : (floor(l * 3.0) + smoothstep(0.35, 0.65, fract(l * 3.0))) / 3.0; reflectedLight.directDiffuse *= mix(1.0, s / max(l, 0.001), 0.8); }`)},n}var dp={},li=(n,e)=>dp[n]||(dp[n]=e()),ti=(n,e={})=>li("p"+n+JSON.stringify(e),()=>Ro(new yn(Object.assign({color:n,metalness:.45,roughness:.34},e)))),eh=(n=12175060,e=.2)=>ti(n,{metalness:.95,roughness:e}),rs=(n,e=2.4)=>new Ct({color:new qe(n).multiplyScalar(e)}),Vu=li("ink",()=>{let n=new Ct({color:Qv,side:Tn});return n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normal * 0.042;")},n}),Mp=n=>{let e=n.clone();for(let t of Object.keys(e.attributes))t!=="position"&&e.deleteAttribute(t);return e=qc(e,.001),e.computeVertexNormals(),e};function oi(n,e,t,i=!0){let s=new mt(n,e);return s.castShadow=i,s.receiveShadow=!0,t.add(s),s.add(new mt(Mp(n),Vu)),s}var Js=(n,e=48)=>new Va(n.map(t=>new me(t[0],t[1])),e),pp=(n,e,t,i=24)=>new vn(n,e,t,i);function ws(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new fs(i);return s.colorSpace=un,s}var Wu=()=>li("gt",()=>ws(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)})),ey=()=>li("bt",()=>ws(256,256,n=>{n.translate(128,128);for(let e=0;e<26;e++){n.strokeStyle=`rgba(255,255,255,${.15+Math.random()*.6})`,n.lineWidth=1+Math.random()*3;let t=74+Math.random()*52,i=Math.random()*Es;n.beginPath(),n.arc(0,0,t,i,i+.5+Math.random()*1.5),n.stroke()}})),Qr=(n,e,t=1)=>new Ct({map:n,color:e,transparent:!0,opacity:t,depthWrite:!1,side:$t,blending:wn}),Nu={},jr=n=>{if(Nu[n])return Nu[n];let e=new qe(16777215);try{let t=/(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(n);t?e.setRGB(t[1]/255,t[2]/255,t[3]/255,un):e.set(n)}catch{}return Nu[n]=e},mp={};function wo(n,e){return mp[n+e]||(mp[n+e]=(()=>{let t=n==="crown"?Pu("crown",e,1.36,1.36,.2,.2):Pu("ring",e,2.2,.96,.3,0);return t.capM=Ro(new yn({map:t.map,metalness:.3,roughness:.36,envMapIntensity:.9,emissive:16777215,emissiveMap:t.map,emissiveIntensity:.1})),t.sideM=Ro(new yn({vertexColors:!0,metalness:.55,roughness:.3})),t.neonM=new Ct({vertexColors:!0,color:new qe(1.2,1.2,1.2)}),t})())}var gp=(n,e,t)=>li("boss"+n+t,()=>{let i=e.clone();return i.onBeforeCompile=e.onBeforeCompile,i.color=new qe(1,.36,.4),i.emissive=new qe(9043992),i.emissiveMap=null,i.emissiveIntensity=.55,i});function xp(n,e,t){for(let[i,s,r]of[[n.cap,t?gp(t,n.capM,0):n.capM,!0],[n.side,t?gp(t,n.sideM,1):n.sideM,!0],[n.neon,n.neonM,!1]])if(i){let a=new mt(i,s);a.castShadow=r,a.receiveShadow=r,e.add(a)}e.add(new mt(n.ink,Vu))}var ty=()=>li("base",()=>({tip:Js([[0,0],[.09,.03],[.16,.16],[.2,.42],[.42,.5],[.42,.6],[0,.6]],20),hull:Js([[.42,.56],[.95,.66],[1.16,.8],[1.16,.96],[.4,.98]],36),core:new si(1.17,.07,10,48).rotateX(Math.PI/2).translate(0,.88,0),neck:Js([[.3,.96],[1.12,.96],[1.12,1.38],[.3,1.4]],40),collar:Js([[.43,1.5],[.61,1.5],[.61,1.88],[.55,1.96],[.45,1.94],[.43,1.84]],40),pic:new Ji(.44,40).rotateX(-Math.PI/2),glass:new Bn(.47,28,10,0,Es,0,Math.PI/2).scale(1,.42,1),pool:new tn(6.8,6.8).rotateX(-Math.PI/2),blur:new mi(1.4,2.3,64,1).rotateX(-Math.PI/2),shield:new Bn(2.55,32,20)})),Ui={},Zc=0;function Sp(n,e=gn){let t=ty(),i=new Et,s=new Et,r=new Et,a=new Et,o=new Et,l=new Et,c=new Et;i.add(s),s.add(r,c),r.add(l,o,a);let h=n.side?16722517:61695;oi(t.tip,eh(14674160,.14),l),oi(t.hull,ti(2304568,{metalness:.8,roughness:.3}),l),l.add(new mt(t.core,rs(n.glow,2.4))),oi(t.neck,eh(5858679,.28),l),oi(t.collar,ti(new qe(n.color).getHex(),{metalness:.75,roughness:.2}),a),xp(wo("ring",n.w),o),xp(wo("crown",n.c),a,n.boss&&n.c);let u=new _n(n.img);u.colorSpace=un,u.needsUpdate=!0,u.anisotropy=4;let[d,p,m]=n.face;u.repeat.set(2*m/256,2*m/256),u.offset.set((d-m)/256,1-(p+m)/256);let f=new mt(t.pic,new Ct({map:u,toneMapped:!1}));f.position.y=1.9,c.add(f);let x=new mt(t.glass,li("glass",()=>new yn({color:16777215,transparent:!0,opacity:.16,roughness:.02,metalness:.2,envMapIntensity:2.4,depthWrite:!1})));x.position.y=1.92,c.add(x);let _=new mt(t.pool,Qr(Wu(),h,.42)),v=new mt(t.blur,Qr(ey(),h,.3));i.add(_),v.position.y=1.32,s.add(v);let y=new mt(t.shield,new an({transparent:!0,depthWrite:!1,side:$t,blending:wn,uniforms:{t:{value:0}},vertexShader:"varying vec3 n, v, p; void main(){ vec4 q = modelViewMatrix * vec4(position,1.); n = normalMatrix * normal; v = -q.xyz; p = position; gl_Position = projectionMatrix * q; }",fragmentShader:"uniform float t; varying vec3 n, v, p; void main(){ float f = pow(1. - abs(dot(normalize(n), normalize(v))), 2.); float h = step(.92, fract(p.y * 2.2 - t * 1.4)); gl_FragColor = vec4(vec3(.35,.72,1.) * (f * 1.1 + h * .18 + .03), 1.); }"}));y.position.y=1,y.visible=!1,i.add(y);let S=16,A=new Wt;A.setAttribute("position",new rn(new Float32Array(S*6),3)),A.setAttribute("color",new rn(new Float32Array(S*6),3));let b=[];for(let E=0;E<S-1;E++)b.push(E*2,E*2+1,E*2+2,E*2+1,E*2+3,E*2+2);A.setIndex(b);let g=new mt(A,li("tr",()=>new Ct({vertexColors:!0,transparent:!0,depthWrite:!1,side:$t,blending:wn})));return g.frustumCulled=!1,e.add(g),e.add(i),{root:i,tilt:s,spin:r,cg:a,rg:o,bg:l,pg:c,pic:f,pool:_,blur:v,shield:y,trail:g,lx:0,lz:0,img:n.img,f:u}}function ny(n){let e=Ui[n];gn.remove(e.root,e.trail),e.f.dispose(),e.trail.geometry.dispose(),delete Ui[n]}function iy(n){Zc++;let e=n.time;for(let t of n.tops){let i=Ui[t.key];if(i||(i=Ui[t.key]=Sp(t)),i.stamp=Zc,i.img!==t.img&&t.img.complete&&(i.img=i.f.image=t.img,i.f.needsUpdate=!0),i.root.visible=!t.hide,i.trail.visible=!t.hide,t.hide)continue;let s=(t.x-Bi)/Kt,r=(t.y-zi)/Kt,a=Math.hypot(s,r),o=a>Yt?0:as(a),l=o+t.h,c=t.vx/Kt,h=t.vy/Kt;i.root.position.set(s,l,r);let u=Zr(t.spin,0,1),d=t.stop?0:.02+(1-u)*.2+t.wob,p=e*(9-4*u)+t.side*2,m=1-Math.exp(-9*n.dt);i.lx=Ao(i.lx,Zr(h*.018,-.3,.3)+Math.sin(p)*d,m),i.lz=Ao(i.lz,Zr(-c*.018,-.3,.3)+Math.cos(p)*d,m),i.pic.rotation.y=n.yaw||0,i.tilt.rotation.set(i.lx+t.tumble*.8,0,i.lz+t.tumble),i.spin.rotation.y=-t.ang,i.blur.rotation.y=t.ang*.31,i.blur.material.opacity=.42*u;let f=t.h-(t.fz||0);i.pool.position.y=.06-f,i.pool.material.opacity=.42*Zr(1-f/5,0,1),i.pool.visible=a<Yt+1||!!t.road,i.root.scale.setScalar(t.s||1);{let A=t.burst||0,b=(g,E,D,C,B,V)=>{if(!A){g.userData.b&&(g.position.set(0,0,0),g.rotation.set(0,0,0),g.userData.b=0);return}g.userData.b=1,g.position.set(E*A,Math.max(-1.1,D*A-7*A*A),C*A),g.rotation.set(B*A,0,V*A)};b(i.cg,2.6,8.5,.8,5,7),b(i.pg,.4,9.5,-.6,.6,.4),b(i.rg,-3.2,5.5,1.6,4,-6),b(i.bg,.8,3,-2.4,-7,3),A?(i.blur.visible=i.pool.visible=!1,i.trail.visible=!1):i.blur.visible=!0}i.shield.visible=!!t.shield&&!t.burst,i.shield.material.uniforms.t.value=e;let x=i.trail.geometry.attributes.position,_=i.trail.geometry.attributes.color,v=t.trail,y=v.length,S=jr(t.trailCol);if(i.trail.visible=y>2,t.burst&&(i.trail.visible=!1),y>2){for(let A=0;A<16;A++){let b=Math.min(A,y-1),g=v[Math.max(0,b-1)],E=v[Math.min(y-1,b+1)],D=Math.hypot(E.x-g.x,E.y-g.y)||1,C=b/y,B=(3+17*C*C)/Kt,V=-(E.y-g.y)/D*B,H=(E.x-g.x)/D*B,X=(v[b].x-Bi)/Kt,J=(v[b].y-zi)/Kt,se=as(Math.min(Yt,Math.hypot(X,J)))+.12+(t.fz||0);x.setXYZ(A*2,X+V,se,J+H),x.setXYZ(A*2+1,X-V,se,J-H);let K=.75*C;_.setXYZ(A*2,S.r*K,S.g*K,S.b*K),_.setXYZ(A*2+1,S.r*K,S.g*K,S.b*K)}x.needsUpdate=_.needsUpdate=!0}}for(let t in Ui)Ui[t].stamp!==Zc&&(Ui[t].root.visible=Ui[t].trail.visible=!1,Zc-Ui[t].stamp>1200&&ny(t))}var _p=n=>{for(;n.children.length;)n.children.pop().traverse(t=>{t.geometry&&t.geometry.dispose()})},Mo=(n,e,t,i,s,r,a=.05)=>{let o=new Ai,l=Math.max(2,Math.ceil((i-t)/.09));for(let c=0;c<=l;c++){let h=t+(i-t)*c/l;o[c?"lineTo":"moveTo"](Math.cos(h)*e,Math.sin(h)*e)}for(let c=l;c>=0;c--){let h=t+(i-t)*c/l;o.lineTo(Math.cos(h)*n,Math.sin(h)*n)}return new Ki(o,{depth:s,bevelEnabled:a>0,bevelSize:a,bevelThickness:a,bevelSegments:1}).rotateX(Math.PI/2).translate(0,r+s,0)};function Kc(n,e,t,i,s){let r=[],a=Math.max(4,Math.ceil((i-t)/.06));for(let o=0;o<=a;o++){let l=t+(i-t)*o/a;r.push(new N(Math.cos(l)*n,e,Math.sin(l)*n))}return new ds(new $i(r),a,s,6)}function sy(n,e,t){let i=[],s=[],r=[],a=0;n.forEach((l,c)=>{let h=n[Math.max(0,c-1)],u=n[Math.min(n.length-1,c+1)],d=Math.hypot(u.x-h.x,u.z-h.z)||1,p=-(u.z-h.z)/d*e,m=(u.x-h.x)/d*e;c&&(a+=Math.hypot(l.x-n[c-1].x,l.z-n[c-1].z));let f=as(Math.hypot(l.x,l.z))+t;i.push(l.x+p,f,l.z+m,l.x-p,f,l.z-m),s.push(a,0,a,1),c&&r.push(c*2-2,c*2,c*2-1,c*2-1,c*2,c*2+1)});let o=new Wt;return o.setAttribute("position",new _t(i,3)),o.setAttribute("uv",new _t(s,2)),o.setIndex(r),o.computeVertexNormals(),o}var Ss;function ry(n){let e=Zr((n.wallH||24)/24,.45,2.2)*.8;Fi=null,Yr=n.lit||[Oi,_i],yp.forEach(o=>{o.visible=!n.road}),Eo.color.set(Yr[0]),To.color.set(Yr[1]),_p(Wn),_p(bo),Zs.map&&Zs.map.dispose();let t=new fs(n.floor);t.colorSpace=un,t.anisotropy=8,Zs.map=Zs.emissiveMap=t,Zs.needsUpdate=!0;let i=n.gates.slice().sort((o,l)=>o.a-l.a),s=[],r=[],a=i.length?i.map((o,l)=>[o.a+o.half,l+1<i.length?i[l+1].a-i[l+1].half:i[0].a-i[0].half+Es]):[[0,Es]];for(let[o,l]of a){let c=Math.max(1,Math.round((l-o)/.27));for(let h=0;h<c;h++){let u=(l-o)/c,d=.011;(h%5===2?r:s).push(Mo(Yt,Yt+1.2,o+u*h+d,o+u*(h+1)-d,e,.12))}Wn.add(new mt(Mo(Yt+.06,Yt+1.1,o,l,.4,-.2,0),ti(1053727,{}))),Wn.add(new mt(Kc(Yt-.02,e-.08,o+.02,l-.02,.05),rs(Yr[0],2.4)),new mt(Kc(Yt+1.27,e,o+.02,l-.02,.045),rs(Yr[1],2)))}oi(on(s),ti(4872830,{metalness:.6,roughness:.36}),Wn),r.length&&oi(on(r),ti(16576010,{roughness:.4}),Wn);for(let o of i){let l=jr(o.col);for(let d of[-1,1]){let p=o.a+d*(o.half+.035),m=pp(.3,.36,o.goal?2.6:1.9,8).translate(0,.95,0),f=new Et;f.position.set(Math.cos(p)*(Yt+.6),0,Math.sin(p)*(Yt+.6)),oi(m,ti(1843760,{metalness:.8}),f),oi(pp(.4,.4,.16,8).translate(0,o.goal?2.62:1.92,0),eh(13490404,.2),f);let x=new mt(new Bn(.24,14,10).translate(0,o.goal?2.84:2.12,0),new Ct({color:l.clone().multiplyScalar(2.6)}));f.add(x),Wn.add(f)}if(o.goal){Fi=new Et;let d=3;for(let p=0;p<d;p++){let m=2*o.half/d,f=Mo(Yt+.15,Yt+.75,o.a-o.half+m*p+.004,o.a-o.half+m*(p+1)-.004,2,0,.05),x=f.attributes.uv,_=f.attributes.position;for(let v=0;v<_.count;v++)x.setXY(v,(_.getX(v)+_.getY(v))*.8,0);oi(f,Ro(new yn({map:li("hzG",()=>{let v=ws(64,4,y=>{y.fillStyle="#fcee0a",y.fillRect(0,0,64,4),y.fillStyle="#0b0b0f",y.fillRect(0,0,30,4)});return v.wrapS=qi,v}),metalness:.35,roughness:.4,emissive:16719936,emissiveIntensity:0})),Fi)}Wn.add(Fi)}if((o.door||o.goal)&&(Wn.add(new mt(Mo(Yt-.1,Yt+1.3,o.a-o.half,o.a+o.half,.04,-.02,0),ti(2765648))),o.door))continue;let c=new mt(Mo(Yt,Yt+1.5,o.a-o.half,o.a+o.half,.05,-.7,0),new Ct({color:l.clone().multiplyScalar(.9)}));Wn.add(c);let h=new mt(Kc(Yt-.02,.05,o.a-o.half,o.a+o.half,.08),new Ct({color:l.clone().multiplyScalar(2.6)}));Wn.add(h);let u=new mt(new tn(o.half*Yt*2.6,3.2).translate(0,1.2,0),Qr(li("beam",()=>ws(8,64,d=>{let p=d.createLinearGradient(0,64,0,0);p.addColorStop(0,"rgba(255,255,255,.9)"),p.addColorStop(1,"rgba(255,255,255,0)"),d.fillStyle=p,d.fillRect(0,0,8,64)})),l.clone(),.4));u.position.set(Math.cos(o.a)*(Yt+.9),-.5,Math.sin(o.a)*(Yt+.9)),u.rotation.y=Math.PI/2-o.a,u.userData.beam=1,Wn.add(u)}n.rails.length&&!Ss&&(Ss=ws(64,64,o=>{o.fillStyle="#0f3d47",o.fillRect(0,0,64,64),o.strokeStyle="#00f0ff",o.lineWidth=9,o.beginPath(),o.moveTo(16,8),o.lineTo(44,32),o.lineTo(16,56),o.stroke()}),Ss.wrapS=qi,Ss.repeat.x=1);for(let o of n.rails){let l=o.filter((h,u)=>u%4===0||u===o.length-1).map(h=>({x:(h.x-Bi)/Kt,z:(h.y-zi)/Kt})),c=sy(l,.5,.1);bo.add(new mt(c,li("chev",()=>new yn({map:Ss,emissive:16777215,emissiveMap:Ss,emissiveIntensity:.85,roughness:.4,side:$t}))));for(let h of[-1,1]){let u=l.map((d,p)=>{let m=l[Math.max(0,p-1)],f=l[Math.min(l.length-1,p+1)],x=Math.hypot(f.x-m.x,f.z-m.z)||1,_=d.x-(f.z-m.z)/x*.5*h,v=d.z+(f.x-m.x)/x*.5*h;return new N(_,as(Math.hypot(_,v))+.17,v)});oi(new ds(new $i(u),u.length*2,.085,6),ti(16576010,{roughness:.3}),bo)}}n.goalOnly&&(Ts.visible=!1),Ts.visible=n.core>0,Ts.scale.set((n.core||.3)*Yt,1,(n.core||.3)*Yt)}var ku=420,Kr,bp=[],Ep=[],JS=new N;function ay(n){let e=0,t=Kr.geometry.attributes.position,i=Kr.geometry.attributes.color;for(let s of n.particles){if(e>=ku)break;s.z3==null&&(s.f3=n.zAt?n.zAt(s.x,s.y)/Kt:0,s.z3=.9,s.vz3=vp(1,7.5),s.at3=n.time);let r=Math.min(.05,Math.max(0,n.time-s.at3));s.at3=n.time,s.vz3-=16*r,s.z3+=s.vz3*r,s.z3<.06&&(s.z3=.06,s.vz3=Math.abs(s.vz3)*.4);let a=(s.x-Bi)/Kt,o=(s.y-zi)/Kt,l=as(Math.min(Yt,Math.hypot(a,o)))+s.f3,c=Math.min(1,s.t*2.5)*1.9,h=jr(s.color),u=s.streak?.055:.03,d=(s.vx||0)/Kt,p=(s.vy||0)/Kt,m=s.streak?0:.08;t.setXYZ(e*2,a,l+s.z3,o),t.setXYZ(e*2+1,a-d*u-m,l+s.z3-s.vz3*u*.6-m,o-p*u),i.setXYZ(e*2,h.r*c,h.g*c,h.b*c),i.setXYZ(e*2+1,h.r*c*.2,h.g*c*.2,h.b*c*.2),e++}Kr.geometry.setDrawRange(0,e*2),t.needsUpdate=i.needsUpdate=!0,bp.forEach((s,r)=>{let a=n.waves[r];if(s.visible=!!a,!a)return;let o=a.t/a.max,l=(8+(1-o)*a.R1)/Kt,c=(a.x-Bi)/Kt,h=(a.y-zi)/Kt;s.position.set(c,as(Math.min(Yt,Math.hypot(c,h)))+.3+(n.zAt?n.zAt(a.x,a.y)/Kt:0),h),s.scale.set(l,1,l),s.material.color.copy(jr(a.col)),s.material.opacity=o*.9}),Ep.forEach((s,r)=>{let a=n.decals[r];if(s.visible=!!a,!a)return;let o=(a.x-Bi)/Kt,l=(a.y-zi)/Kt;s.position.set(o,as(Math.min(Yt,Math.hypot(o,l)))+.03+r*.001,l),s.rotation.y=-a.a,s.scale.setScalar(a.r/Kt*1.1),s.material.opacity=Math.min(1,a.life/2)*.8})}function oy(n){ei=new Gc({canvas:n,antialias:!1,powerPreference:"high-performance"}),ei.toneMapping=Gs,ei.toneMappingExposure=.98,ei.shadowMap.enabled=!0,ei.shadowMap.type=Hs,gn=new Ds,Pn=new Rn(46,1,1,400),Pn.matrixAutoUpdate=!0,Ni=new Et,gn.add(Ni),gn.fog=new Sa(2888816,60,170);{let s=new Ds,r=(o,l,c,h,u,d,p,m)=>{let f=new mt(new In(o,l,c),new Ct({color:new qe(p).multiplyScalar(m)}));f.position.set(h,u,d),s.add(f)};s.background=new qe(789024),r(16,.5,5,0,12,0,16777215,7),r(1,10,14,-14,5,0,Oi,5),r(1,10,14,14,5,0,_i,5),r(12,2,1,0,3,14,10479871,4),r(12,2,1,0,3,-14,16748508,4),r(30,1,30,0,-8,0,1709632,1);let a=new Hr(ei);gn.environment=a.fromScene(s,.03).texture,gn.environmentIntensity=.55,a.dispose()}{let s=[];for(let c=0;c<=60;c++){let h=c/60*Yt;s.push([Math.max(h,1e-4),as(h)])}let r=Js(s,96),a=r.attributes.position,o=r.attributes.uv;for(let c=0;c<a.count;c++)o.setXY(c,.5+a.getX(c)/Yt*.5,.5-a.getZ(c)/Yt*.5);r.computeVertexNormals(),Zs=new yn({color:16777215,roughness:.4,metalness:.2,envMapIntensity:.8,side:$t,emissive:16777215,emissiveIntensity:.42});let l=new mt(r,Zs);l.receiveShadow=!0,Ni.add(l),Ni.add(jv=new mt(new si(qr+.02,.035,6,96).rotateX(Math.PI/2).translate(0,.03,0),rs(_i,2.2)))}Wn=new Et,bo=new Et,Ni.add(Wn,bo),Ni.add(new mt(Js([[Yt-.1,-.05],[Yt+1.3,-1.2],[Yt+1.8,-1.6],[Yt+.8,-4],[3,-6]],48),ti(1514284,{side:$t,metalness:.7}))),Ts=new mt(new mi(.955,1,72).rotateX(-Math.PI/2),rs(16576010,1.6)),Ts.material.transparent=!0,Ts.position.y=-Fu+.06,Ni.add(Ts);{Bu=rs(Oi,1.2),zu=rs(_i,1.2);let s=[[14.4,-1.4,.07],[18.4,-3.4,.09],[23.4,-5.6,.11]];for(let r of[0,1])for(let a of[0,1]){let o=[];for(let[c,h,u]of s)for(let d=0;d<8;d++){let p=(d+.5)*Es/8,m=Math.abs(p-Math.PI/2)<.8?1:0,f=Math.cos(p)<0?1:0;m!==r||f!==a||o.push(Kc(c,h,p-Es/16+.05,p+Es/16-.05,u))}let l=new mt(on(o),a?Bu:zu);Ni.add(l),r&&yp.push(l)}}ss={t:{value:0},k:{value:1},c:{value:new me},tint:{value:new qe(_i)},far:{value:72},hz:{value:0}},Jc=new mt(new Bn(190,32,20),new an({side:Tn,fog:!1,depthWrite:!1,uniforms:ss,vertexShader:"varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying vec3 v; uniform float t, k, hz;
    float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
    float stars(vec2 q, float n, float cut){ q *= n; vec2 i = floor(q), f = fract(q) - .5; float a = h1(i); vec2 o = vec2(h1(i + 7.3), h1(i + 3.1)) * .7 - .35; float w = max(fwidth(q.y), .04), d = length(f - o); return step(cut, a) * smoothstep(w * (1. + 1.6 * h1(i + 1.7)), 0., d) * (.6 + .4 * sin(t * (1. + 3. * a) + a * 90.)); }
    void main(){ vec3 d = normalize(v); float h = d.y - hz; vec3 c = mix(vec3(.10,.035,.46), vec3(.004,.003,.022), smoothstep(0., .20, h)); c += vec3(.40,.10,.56) * exp(-abs(h) * 34.) * k + vec3(.9,.5,.9) * exp(-abs(h) * 260.); vec2 q = vec2(atan(d.x, -d.z) * 1.6, h * 2.); c += vec3(1.,.9,.95) * (stars(q, 16., .72) + .65 * stars(q + 4.7, 34., .7)) * smoothstep(.0, .06, h) * 1.4; gl_FragColor = vec4(c, 1.); }`})),Jc.renderOrder=-2,gn.add(Jc),Hu=new mt(new Ji(72,64).rotateX(-Math.PI/2).translate(0,Ou,0),new an({fog:!1,uniforms:ss,vertexShader:"varying vec3 w; void main(){ vec4 q = modelMatrix * vec4(position,1.); w = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }",fragmentShader:`varying vec3 w; uniform float t, k, far; uniform vec2 c; uniform vec3 tint;
    float ln(float x, float wd, float f){ float d = abs(fract(x - .5) - .5); return smoothstep(wd + f, wd, d) * min(1., .5 * (wd * 2. + f) / max(f, 1e-4)); }
    void main(){ vec2 p = w.xz / vec2(6., 6.), f = fwidth(p) * 1.2; float r = length(w.xz - c), fade = 1. - pow(clamp((r - 24.) / (far - 24.), 0., 1.), 1.8);
      vec2 d = abs(fract(p - .5) - .5); float a = ln(p.x, .012, f.x), b = ln(p.y, .007, f.y), ha = exp(-d.x * 13.), hb = exp(-d.y * 17.);
      float run = pow(max(0., 1. - fract(w.z / 90. + t * .16) * 1.0), 14.); // a pulse of light runs toward the horizon
      vec3 base = mix(vec3(.006,.004,.040), vec3(.030,.020,.26), .6 * (1. - d.x * 2.) * (1. - d.y)), pk = mix(vec3(1.,.30,.78), tint, .3);
      vec3 col = base + pk * (ha * .13 + hb * .05) * (.8 + 1.1 * run) + (mix(pk, vec3(1.), .3) * a * .85 + pk * b * .5) * (.75 + 1.1 * run) * k;
      col = mix(vec3(.40,.10,.56) * k + vec3(.10,.035,.46), col, clamp(fade, 0., 1.)); gl_FragColor = vec4(col, 1.); }`})),gn.add(Hu);{let r=new Wt,a=new Float32Array(420*3),o=new Float32Array(420);for(let l=0;l<420;l++)a[l*3]=Math.random(),a[l*3+1]=Math.random(),a[l*3+2]=Math.random(),o[l]=Math.random();r.setAttribute("position",new rn(a,3)),r.setAttribute("s",new rn(o,1)),$c=new Ra(r,new an({transparent:!0,depthWrite:!1,blending:wn,uniforms:{...ss,px:{value:900}},vertexShader:`attribute float s; uniform float t, px; uniform vec2 c; varying float o; void main(){ vec3 b = vec3(80., 6.5, 80.), q = position * b; q.y = mod(q.y + t * (.15 + .35 * s), b.y); q.xz = mod(q.xz - c, b.xz) - b.xz * .5 + c; vec4 e = viewMatrix * vec4(q.x, ${Ou.toFixed(1)} + q.y, q.z, 1.); o = (.35 + .65 * s) * sin(3.14159 * q.y / b.y) * (.65 + .35 * sin(t * (1. + 2. * s) + s * 50.)); gl_PointSize = clamp((.08 + .22 * s * s * s) * px / -e.z, 1.8, 11.); gl_Position = projectionMatrix * e; }`,fragmentShader:"varying float o; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1.,.82,.95) * o * (smoothstep(1., 0., d) + smoothstep(.45, .1, d)), 1.); }"})),$c.frustumCulled=!1,gn.add($c)}jc=[0,1].map(s=>{let r=new Et,a=ws(512,288,()=>{}),o=new mt(new tn(7.6,4.28),new Ct({map:a}));return oi(new In(8.2,4.9,.5).translate(0,0,-.32),ti(2765640,{metalness:.8}),r,!1),r.add(o),r.position.set(s?5.2:-5.2,1.5,-13.4),r.lookAt(s?1:-1,24,14),Ni.add(r),a.userData={G0:r},a}),Ln=new Nr(16773856,2.5),Ln.position.set(-7,17,7),Ln.castShadow=!0,Object.assign(Ln.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:4,far:40}),Ln.shadow.bias=-6e-4,Ln.shadow.normalBias=.03,gn.add(Ln,Ln.target),Eo=new Qi(Oi,95,30),To=new Qi(_i,95,30),Eo.position.set(-11,6,-3),To.position.set(11,6,-3),fp=new Dr(11122431,3810656,.9),Jr=new Qi(16769162,0,16),gn.add(Eo,To,fp,Jr);{let s=new Wt;s.setAttribute("position",new rn(new Float32Array(ku*6),3)),s.setAttribute("color",new rn(new Float32Array(ku*6),3)),Kr=new Aa(s,new Rr({vertexColors:!0,transparent:!0,blending:wn,depthWrite:!1})),Kr.frustumCulled=!1,gn.add(Kr)}let e=new mi(.88,1,56).rotateX(-Math.PI/2);bp=Array.from({length:8},()=>{let s=new mt(e,Qr(null,16777215));return s.visible=!1,gn.add(s),s});let t=ws(128,128,s=>{let r=s.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,"rgba(6,5,10,.95)"),r.addColorStop(1,"rgba(6,5,10,0)"),s.fillStyle=r,s.fillRect(0,0,128,128),s.strokeStyle="#05060a",s.lineWidth=3;for(let a=0;a<9;a++){let o=a/9*Es,l=6;for(s.beginPath(),s.moveTo(64,64);l<56;)l+=14,o+=vp(-.25,.25),s.lineTo(64+Math.cos(o)*l,64+Math.sin(o)*l);s.stroke()}s.strokeStyle="rgba(255,160,60,.8)",s.lineWidth=3;for(let a of[54,66,76])s.beginPath(),s.moveTo(20,a),s.lineTo(108,a+4),s.stroke()}),i=new tn(2,2).rotateX(-Math.PI/2);Ep=Array.from({length:24},()=>{let s=new mt(i,new Ct({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return s.visible=!1,gn.add(s),s}),Gu=up({scene:gn,U:Kt,paint:ti,steel:eh,neon:rs,inkMat:Vu,inkOf:Mp,cvTex:ws,add:Qr,glowTex:Wu,colOf:jr,once:li,cel:Ro,CYAN:Oi,PINK:_i}),jn=null}function ly(n,e,t){$s=n,So=e;let i=Math.min(t,$r?2:1.5);ei.setPixelRatio(i),ei.setSize(n,e,!1),Pn.aspect=n/e,jn&&(jn.renderTarget1.dispose(),jn.renderTarget2.dispose(),jn.passes.forEach(r=>r.dispose&&r.dispose()));let s=$r?1536:1024;Ln.shadow.mapSize.x!==s&&(Ln.shadow.mapSize.set(s,s),Ln.shadow.map&&(Ln.shadow.map.dispose(),Ln.shadow.map=null)),jn=new po(ei,new mn(4,4,{type:Mn,samples:$r?4:2})),jn.addPass(new mo(gn,Pn)),Du=new qs(new me(n,e),.3,.35,1.05),jn.addPass(Du),jn.addPass(new xo),bs=new Wr({uniforms:{tDiffuse:{value:null},inv:{value:0},sh:{value:0},dim:{value:0},foc:{value:new me(.5,.5)},asp:{value:1}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float inv, sh, dim, asp; uniform vec2 foc; varying vec2 u; void main(){ vec3 c = vec3(texture2D(tDiffuse, u + vec2(sh,0.)).r, texture2D(tDiffuse, u).g, texture2D(tDiffuse, u - vec2(sh,0.)).b); c = mix(c, 1. - c, inv); float d = length((u - foc) * vec2(1., asp)); c *= 1. - dim * smoothstep(.16, .42, d); gl_FragColor = vec4(c, 1.); }"}),jn.addPass(bs),jn.setPixelRatio(i),jn.setSize(n,e),Du.setSize(n*i/2,e*i/2),bs.uniforms.asp.value=e/n}var Uu="";function cy(n){let e=n.map(t=>t.name+t.score+(t.tag||"")+t.img.src.length).join("|");e!==Uu&&(Uu=e,n.forEach((t,i)=>{if(!t.img.complete||!t.img.naturalWidth){Uu="";return}let s=jc[i].image.getContext("2d"),r=i?"#ff5c9a":"#35d6ff";s.setTransform(1,0,0,1,0,0),s.fillStyle="#0a0d1c",s.fillRect(0,0,512,288),s.fillStyle=r,s.globalAlpha=.3;for(let o=-200;o<512;o+=60)s.beginPath(),s.moveTo(o,288),s.lineTo(o+160,0),s.lineTo(o+190,0),s.lineTo(o+30,288),s.fill();s.globalAlpha=1,s.drawImage(t.img,i?226:10,6,276,276);let a=i?16:496;s.textAlign=i?"left":"right",s.lineJoin="round",s.strokeStyle="#05060a",s.lineWidth=12,s.font='italic 900 46px Rajdhani, "Arial Black", sans-serif',s.strokeText(t.tag||(i?"RIVAL":"YOU"),a,76),s.fillStyle=r,s.fillText(t.tag||(i?"RIVAL":"YOU"),a,76),s.lineWidth=20,s.font='italic 900 150px Rajdhani, "Arial Black", sans-serif',t.score!==""&&(s.strokeText(t.score,a,220),s.fillStyle="#fcee0a",s.fillText(t.score,a,220)),jc[i].needsUpdate=!0}))}function hy(n){if(Qc)return;Bi=n.CX,zi=n.CY,(n.vw!==$s||n.vh!==So)&&ly(n.vw,n.vh,n.dpr);let e=Math.min(.97,n.K),t=Math.sqrt(1-e*e),i=t/n.P/Kt,s=n.zs*Kt*i,r=(n.camx-Bi)/Kt,a=(n.camy-zi)/Kt,o=n.yaw||0;Pn.position.set(r+Math.sin(o)*t*i,e*i,a+Math.cos(o)*t*i),Pn.up.set(0,1,0),Pn.lookAt(r,0,a),Pn.fov=2*Math.atan(So/2/s)*180/Math.PI,Pn.near=Math.max(i*.25,i-33),Pn.far=i+260,Pn.updateProjectionMatrix();{let d=Pn.projectionMatrix.elements;d[8]=-(n.cx-$s/2)/($s/2),d[9]=(n.cy-So/2)/(So/2),Pn.projectionMatrixInverse.copy(Pn.projectionMatrix).invert()}iy(n),ay(n);{let d=.9+n.cheer*1.6*(.6+.4*Math.sin(n.time*18));Bu.color.set(Oi).multiplyScalar(d),zu.color.set(_i).multiplyScalar(d)}let l=n.tr&&n.tr.road,c=l&&a>62;Ni.visible=!c,c||cy(n.board),jc.forEach(d=>{d.userData.G0.visible=!n.noScreens});{let d=l?r:0,p=l?Math.round((a-4)*4)/4:0,m=l?17:12;Jc.position.copy(Pn.position),ss.hz.value=-Math.sin(Math.atan2(Pn.position.y-Ou,72+t*i)),Hu.position.set(r,0,a),Ln.position.set(d-7,17,p+7),Ln.target.position.set(d,0,p),Ln.target.updateMatrixWorld();let f=Ln.shadow.camera;f.right!==m&&(f.left=f.bottom=-m,f.right=f.top=m,f.updateProjectionMatrix()),ss.c.value.set(r,a),ss.t.value=n.time%1e3,ss.k.value=1+n.cheer*.9*(.6+.4*Math.sin(n.time*18)),ss.tint.value.set(Yr[1]),$c.material.uniforms.px.value=s*Math.min(n.dpr,$r?2:1.5),Eo.position.set(-11,6,p-3),To.position.set(11,6,p-3)}if(Gu.frame(n),Fi&&n.gate){let d=n.gate;Fi.userData.y=Ao(Fi.userData.y||0,d.open?-2.3:0,.18),Fi.position.y=Fi.userData.y,Fi.children.forEach((p,m)=>{p.material.emissive&&(p.material.emissiveIntensity=d.flash>0?2.2:(1-d.f)*.55*(.7+.3*Math.sin(n.time*8)),p.position.y=Math.sin(m*7+1)*(1-d.f)*.18,p.rotation.x=Math.sin(m*5)*(1-d.f)*.1)})}gn.fog.near=i+8,gn.fog.far=i+120,Ss&&(Ss.offset.x=-n.time*1.4);let h=.5+.5*Math.sin(n.time*4);for(let d of Wn.children)d.userData.beam&&(d.material.opacity=.28+.25*h);Ts.material.color.copy(jr(n.coreCol)).multiplyScalar(n.coreOn?2.6+h:1.1),n.hit?(Jr.position.set((n.hit.x-Bi)/Kt,2.6,(n.hit.y-zi)/Kt),Jr.intensity=Math.max(Jr.intensity,75*n.hit.k)):Jr.intensity*=Math.exp(-14*n.dt);let u=bs.uniforms.dim;u.value=Ao(u.value,n.focus?.72:0,1-Math.exp(-14*n.dt)),n.focus&&bs.uniforms.foc.value.set(n.focus.x,1-n.focus.y),bs.uniforms.inv.value=n.inv?1:0,bs.uniforms.sh.value=n.rgb*.012,bs.enabled=n.inv||n.rgb>0||u.value>.01,jn.render(n.dt)}var zt=null;function uy(n){if(Qc)return!1;let e=Math.min(n.dpr,2),t=Math.max(2,Math.round(n.w)),i=Math.max(2,Math.round(n.h));if(!zt){let u=new Ds;u.environment=gn.environment,u.environmentIntensity=.6,u.background=new qe(263694),zt={sc:u,cam:new Rn(30,1,.5,60),key:"",w:0,h:0};let d=new Nr(16773856,2.1),p=new Qi(Oi,38,20),m=new Qi(_i,38,20);d.position.set(-4,8,5),d.castShadow=!0,d.shadow.mapSize.set(1024,1024),Object.assign(d.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20}),d.shadow.bias=-6e-4,d.shadow.normalBias=.02,p.position.set(-5,2.4,-2),m.position.set(5,2.4,-2),u.add(d,p,m,new Dr(11122431,3810656,.8));let f=Js([[0,-.8],[3.15,-.8],[3.15,-.5],[2.85,-.42],[2.85,-.12],[2.75,-.02],[0,-.02]],72);oi(f,ti(3424362,{metalness:.35,roughness:.5}),u);for(let[_,v,y]of[[2.6,0,Oi],[2.9,-.27,_i],[3.18,-.66,Oi]])u.add(new mt(new si(_,.022,6,96).rotateX(Math.PI/2).translate(0,v,0),rs(y,2.2)));let x=new mt(new tn(13,13).rotateX(-Math.PI/2).translate(0,-.82,0),Qr(Wu(),4865279,.5));u.add(x)}let s=n.top,r=s.key+(n.mode||"");if(zt.key!==r){zt.t&&(zt.sc.remove(zt.t.root,zt.t.trail),zt.t.f.dispose(),zt.t.trail.geometry.dispose());let u=zt.t=Sp(s,zt.sc);zt.key=r,u.pool.visible=u.blur.visible=u.trail.visible=u.shield.visible=!1,u.cg.visible=u.pg.visible=!n.mode,u.rg.visible=!n.mode||n.mode==="w",u.bg.visible=!n.mode||n.mode==="a"}let a=zt.t;if(a.img!==s.img&&s.img.complete&&(a.img=a.f.image=s.img,a.f.needsUpdate=!0),zt.w!==t||zt.h!==i||zt.pr!==e||$s!==-1){zt.w=t,zt.h=i,zt.pr=e,$s=-1,ei.setPixelRatio(e),ei.setSize(t,i,!1),zt.comp&&(zt.comp.renderTarget1.dispose(),zt.comp.renderTarget2.dispose(),zt.comp.passes.forEach(d=>d.dispose&&d.dispose())),zt.comp=new po(ei,new mn(4,4,{type:Mn,samples:4})),zt.comp.addPass(new mo(zt.sc,zt.cam));let u=new qs(new me(t,i),.3,.35,1.05);zt.comp.addPass(u),zt.comp.addPass(new xo),zt.comp.setPixelRatio(e),zt.comp.setSize(t,i),u.setSize(t*e/2,i*e/2),zt.cam.aspect=t/i}a.root.rotation.y=-n.ang,a.root.position.y=n.mode==="w"?.1+.08*Math.sin(n.time*2):0;let o=Zr(n.tilt,.12,.985),l=12.8*Math.max(1,i/t>1.25?1.12:.8*i/t+.12)/n.zoom,c=l*(t<i?Math.max(1,i/t*.82):1),h=.55;return zt.cam.position.set(0,h+o*c,Math.sqrt(1-o*o)*c),zt.cam.lookAt(0,h,0),zt.cam.updateProjectionMatrix(),zt.comp.render(.016),!0}window.SPIN3D={init(n,e){try{oy(n)}catch(t){return console.warn("3D off:",t.message),Qc=!0,!1}return n.addEventListener("webglcontextlost",t=>{t.preventDefault(),Qc=!0,e()}),!0},arena(n){Bi=n.CX,zi=n.CY,ry(n)},view:uy,track(n){Gu.set(n)},frame:hy,quality(n){n!==$r&&($r=n,$s=0)},warm(n){for(let e of n)wo("ring",e.w),wo("crown",e.c)},part:wo,dbg:()=>({scene:gn,cam:Pn,renderer:ei,tops:Ui,bowl:as,U:Kt})};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
