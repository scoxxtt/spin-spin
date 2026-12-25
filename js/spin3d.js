(()=>{var Pf=0,Fh=1,Lf=2;var Hs=1,Df=2,Ur=3,xs=0,En=1,Yt=2,es=0,Fr=1,Tn=2,Oh=3,Bh=4,Nf=5;var ks=100,Uf=101,Ff=102,Of=103,Bf=104,zf=200,Hf=201,kf=202,Gf=203,zh=204,Hh=205,Vf=206,Wf=207,Xf=208,qf=209,Yf=210,Zf=211,Jf=212,$f=213,Kf=214,gl=0,_l=1,xl=2,_r=3,vl=4,yl=5,Ml=6,Sl=7,$l=0,Qf=1,jf=2,Ri=0,Za=1,Ja=2,$a=3,Ka=4,Qa=5,ja=6,Gs=7;var kh=300,ts=301,vs=302,eo=303,to=304,Yi=1e3,yi=1001,bl=1002,cn=1003,Kl=1004;var Gh=1005;var Nn=1006,ed=1007;var Vs=1008;var kn=1009,Vh=1010,Wh=1011,Or=1012,Ql=1013,mi=1014,Fn=1015,xn=1016,jl=1017,ec=1018,Ws=1020,Xh=35902,qh=35899,Yh=1021,Zh=1022,gi=1023,Si=1026,Ci=1027,tc=1028,nc=1029,ys=1030,ic=1031;var sc=1033,no=33776,io=33777,so=33778,ro=33779,rc=35840,ac=35841,oc=35842,lc=35843,cc=36196,hc=37492,uc=37496,fc=37488,dc=37489,ao=37490,pc=37491,mc=37808,gc=37809,_c=37810,xc=37811,vc=37812,yc=37813,Mc=37814,Sc=37815,bc=37816,Ec=37817,Tc=37818,wc=37819,Ac=37820,Rc=37821,Cc=36492,Ic=36494,Pc=36495,Lc=36283,Dc=36284,oo=36285,Nc=36286;var ma=2300,El=2301,pl=2302,Th=2303,wh=2400,Ah=2401,Rh=2402;var td=3200;var lo=0,nd=1,ns="",an="srgb",ga="srgb-linear",_a="linear",Vt="srgb";var ml=7680;var id=519,sd=512,rd=513,ad=514,Jh=515,od=516,ld=517,$h=518,Kh=519,Qh=35044;var jh="300 es",ti=2e3,xr=2001;function yp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Mp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Mp.Float16Array=Float16Array);function Sp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function xa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cd(){let n=xa("canvas");return n.style.display="block",n}var Gu={},vr=null;function va(...n){let e="THREE."+n.shift();vr?vr("log",e,...n):console.log(e,...n)}function hd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function dt(...n){n=hd(n);let e="THREE."+n.shift();if(vr)vr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function mt(...n){n=hd(n);let e="THREE."+n.shift();if(vr)vr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Mi(...n){let e=n.join(" ");e in Gu||(Gu[e]=!0,dt(...n))}function ud(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var fd={[gl]:gl,[xl]:Ml,[vl]:vl,[_r]:yl,[_l]:_l,[Ml]:xl,[Sl]:Sl,[yl]:_r},bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vu=1234567,ua=Math.PI/180,yr=180/Math.PI;function is(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function Pt(n,e,t){return Math.max(e,Math.min(t,n))}function eu(n,e){return(n%e+e)%e}function bp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Ep(n,e,t){return n!==e?(t-n)/(e-n):0}function fa(n,e,t){return(1-t)*n+t*e}function Tp(n,e,t,i){return fa(n,e,1-Math.exp(-t*i))}function wp(n,e=1){return e-Math.abs(eu(n,e*2)-e)}function Ap(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Rp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Cp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ip(n,e){return n+Math.random()*(e-n)}function Pp(n){return n*(.5-Math.random())}function Lp(n){n!==void 0&&(Vu=n);let e=Vu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Dp(n){return n*ua}function Np(n){return n*yr}function Up(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Fp(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function co(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Op(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),m=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*p,o*h,o*c);break;default:dt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Uc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function nu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Fc={DEG2RAD:ua,RAD2DEG:yr,generateUUID:is,clamp:Pt,euclideanModulo:eu,mapLinear:bp,inverseLerp:Ep,lerp:fa,damp:Tp,pingpong:wp,smoothstep:Ap,smootherstep:Rp,randInt:Cp,randFloat:Ip,randFloatSpread:Pp,seededRandom:Lp,degToRad:Dp,radToDeg:Np,isPowerOfTwo:Up,ceilPowerOfTwo:Fp,floorPowerOfTwo:co,setQuaternionFromProperEuler:Op,normalize:nu,denormalize:tu},pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],p=r[a+1],m=r[a+2],f=r[a+3];if(u!==f||l!==d||c!==p||h!==m){let _=l*d+c*p+h*m+u*f;_<0&&(d=-d,p=-p,m=-m,f=-f,_=-_);let x=1-o;if(_<.9995){let v=Math.acos(_),y=Math.sin(v);x=Math.sin(x*v)/y,o=Math.sin(o*v)/y,l=l*x+d*o,c=c*x+p*o,h=h*x+m*o,u=u*x+f*o}else{l=l*x+d*o,c=c*x+p*o,h=h*x+m*o,u=u*x+f*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*p-c*d,e[t+1]=l*m+h*d+c*u-o*p,e[t+2]=c*m+h*p+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Qc.copy(this).projectOnVector(e),this.sub(Qc)}reflect(e){return this.sub(Qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qc=new N,Wu=new Hn,Tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],f=s[0],_=s[3],x=s[6],v=s[1],y=s[4],b=s[7],A=s[2],E=s[5],g=s[8];return r[0]=a*f+o*v+l*A,r[3]=a*_+o*y+l*E,r[6]=a*x+o*b+l*g,r[1]=c*f+h*v+u*A,r[4]=c*_+h*y+u*E,r[7]=c*x+h*b+u*g,r[2]=d*f+p*v+m*A,r[5]=d*_+p*y+m*E,r[8]=d*x+p*b+m*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,m=t*u+i*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let f=1/m;return e[0]=u*f,e[1]=(s*c-h*i)*f,e[2]=(o*i-s*a)*f,e[3]=d*f,e[4]=(h*t-s*l)*f,e[5]=(s*r-o*t)*f,e[6]=p*f,e[7]=(i*l-c*t)*f,e[8]=(a*t-i*r)*f,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jc.makeScale(e,t)),this}rotate(e){return Mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jc.makeRotation(-e)),this}translate(e,t){return Mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jc=new Tt,Xu=new Tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qu=new Tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bp(){let n={enabled:!0,workingColorSpace:ga,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Vt&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Vt&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?_a:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ga]:{primaries:e,whitePoint:i,transfer:_a,toXYZ:Xu,fromXYZ:qu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:i,transfer:Vt,toXYZ:Xu,fromXYZ:qu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),n}var Ut=Bp();function qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function gr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Qs,Tl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Qs===void 0&&(Qs=xa("canvas")),Qs.width=e.width,Qs.height=e.height;let s=Qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Qs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(qi(t[i]/255)*255):t[i]=qi(t[i]);return{data:t,width:e.width,height:e.height}}else return dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zp=0,Mr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(eh(s[a].image)):r.push(eh(s[a]))}else r=eh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function eh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Tl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(dt("Texture: Unable to serialize Texture."),{})}var Hp=0,th=new N,mn=class n extends bi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=yi,s=yi,r=Nn,a=Vs,o=gi,l=kn,c=n.DEFAULT_ANISOTROPY,h=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=is(),this.name="",this.source=new Mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(th).x}get height(){return this.source.getSize(th).y}get depth(){return this.source.getSize(th).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){dt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){dt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yi:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case bl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yi:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case bl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=kh;mn.DEFAULT_ANISOTROPY=1;var Qt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Pt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],f=l[2],_=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-f)<.01&&Math.abs(m-_)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+f)<.1&&Math.abs(m+_)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,b=(p+1)/2,A=(x+1)/2,E=(h+d)/4,g=(u+f)/4,T=(m+_)/4;return y>b&&y>A?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=E/i,r=g/i):b>A?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=E/s,r=T/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=g/r,s=T/r),this.set(i,s,r,t),this}let v=Math.sqrt((_-m)*(_-m)+(u-f)*(u-f)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(_-m)/v,this.y=(u-f)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wl=class extends bi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Mr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends wl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ya=class extends mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Al=class extends mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Wt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,h,u,d,p,m,f,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,p,m,f,_)}set(e,t,i,s,r,a,o,l,c,h,u,d,p,m,f,_){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=p,x[7]=m,x[11]=f,x[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/js.setFromMatrixColumn(e,0).length(),r=1/js.setFromMatrixColumn(e,1).length(),a=1/js.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,m=o*h,f=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=d-f*c,t[9]=-o*l,t[2]=f-d*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,m=c*h,f=c*u;t[0]=d+f*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=f+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,m=c*h,f=c*u;t[0]=d-f*o,t[4]=-a*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=f-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,m=o*h,f=o*u;t[0]=l*h,t[4]=m*c-p,t[8]=d*c+f,t[1]=l*u,t[5]=f*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,m=o*l,f=o*c;t[0]=l*h,t[4]=f-d*u,t[8]=m*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+m,t[10]=d-f*u}else if(e.order==="XZY"){let d=a*l,p=a*c,m=o*l,f=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+f,t[5]=a*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=f*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kp,e,Gp)}lookAt(e,t,i){let s=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),cs.crossVectors(i,Wn),cs.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),cs.crossVectors(i,Wn)),cs.normalize(),Uo.crossVectors(Wn,cs),s[0]=cs.x,s[4]=Uo.x,s[8]=Wn.x,s[1]=cs.y,s[5]=Uo.y,s[9]=Wn.y,s[2]=cs.z,s[6]=Uo.z,s[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],f=i[6],_=i[10],x=i[14],v=i[3],y=i[7],b=i[11],A=i[15],E=s[0],g=s[4],T=s[8],D=s[12],R=s[1],O=s[5],X=s[9],H=s[13],Z=s[2],$=s[6],ae=s[10],Q=s[14],me=s[3],ie=s[7],de=s[11],De=s[15];return r[0]=a*E+o*R+l*Z+c*me,r[4]=a*g+o*O+l*$+c*ie,r[8]=a*T+o*X+l*ae+c*de,r[12]=a*D+o*H+l*Q+c*De,r[1]=h*E+u*R+d*Z+p*me,r[5]=h*g+u*O+d*$+p*ie,r[9]=h*T+u*X+d*ae+p*de,r[13]=h*D+u*H+d*Q+p*De,r[2]=m*E+f*R+_*Z+x*me,r[6]=m*g+f*O+_*$+x*ie,r[10]=m*T+f*X+_*ae+x*de,r[14]=m*D+f*H+_*Q+x*De,r[3]=v*E+y*R+b*Z+A*me,r[7]=v*g+y*O+b*$+A*ie,r[11]=v*T+y*X+b*ae+A*de,r[15]=v*D+y*H+b*Q+A*De,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],m=e[3],f=e[7],_=e[11],x=e[15],v=l*p-c*d,y=o*p-c*u,b=o*d-l*u,A=a*p-c*h,E=a*d-l*h,g=a*u-o*h;return t*(f*v-_*y+x*b)-i*(m*v-_*A+x*E)+s*(m*y-f*A+x*g)-r*(m*b-f*E+_*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],f=e[13],_=e[14],x=e[15],v=t*o-i*a,y=t*l-s*a,b=t*c-r*a,A=i*l-s*o,E=i*c-r*o,g=s*c-r*l,T=h*f-u*m,D=h*_-d*m,R=h*x-p*m,O=u*_-d*f,X=u*x-p*f,H=d*x-p*_,Z=v*H-y*X+b*O+A*R-E*D+g*T;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/Z;return e[0]=(o*H-l*X+c*O)*$,e[1]=(s*X-i*H-r*O)*$,e[2]=(f*g-_*E+x*A)*$,e[3]=(d*E-u*g-p*A)*$,e[4]=(l*R-a*H-c*D)*$,e[5]=(t*H-s*R+r*D)*$,e[6]=(_*b-m*g-x*y)*$,e[7]=(h*g-d*b+p*y)*$,e[8]=(a*X-o*R+c*T)*$,e[9]=(i*R-t*X-r*T)*$,e[10]=(m*E-f*b+x*v)*$,e[11]=(u*b-h*E-p*v)*$,e[12]=(o*D-a*O-l*T)*$,e[13]=(t*O-i*D+s*T)*$,e[14]=(f*y-m*A-_*v)*$,e[15]=(h*A-u*y+d*v)*$,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,m=r*u,f=a*h,_=a*u,x=o*u,v=l*c,y=l*h,b=l*u,A=i.x,E=i.y,g=i.z;return s[0]=(1-(f+x))*A,s[1]=(p+b)*A,s[2]=(m-y)*A,s[3]=0,s[4]=(p-b)*E,s[5]=(1-(d+x))*E,s[6]=(_+v)*E,s[7]=0,s[8]=(m+y)*g,s[9]=(_-v)*g,s[10]=(1-(d+f))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=js.set(s[0],s[1],s[2]).length(),o=js.set(s[4],s[5],s[6]).length(),l=js.set(s[8],s[9],s[10]).length();r<0&&(a=-a),li.copy(this);let c=1/a,h=1/o,u=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,t.setFromRotationMatrix(li),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=ti,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),m,f;if(l)m=r/(a-r),f=a*r/(a-r);else if(o===ti)m=-(a+r)/(a-r),f=-2*a*r/(a-r);else if(o===xr)m=-a/(a-r),f=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ti,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s),m,f;if(l)m=1/(a-r),f=a/(a-r);else if(o===ti)m=-2/(a-r),f=-(a+r)/(a-r);else if(o===xr)m=-1/(a-r),f=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},js=new N,li=new Wt,kp=new N(0,0,0),Gp=new N(1,1,1),cs=new N,Uo=new N,Wn=new N,Yu=new Wt,Zu=new Hn,Ei=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER="XYZ";var Ma=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vp=0,Ju=new N,er=new Hn,ki=new Wt,Fo=new N,ea=new N,Wp=new N,Xp=new Hn,$u=new N(1,0,0),Ku=new N(0,1,0),Qu=new N(0,0,1),ju={type:"added"},qp={type:"removed"},tr={type:"childadded",child:null},nh={type:"childremoved",child:null},ih=!0,sh=!0,Pn=class n extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new Ei,i=new Hn,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Tt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=ih,this.matrixWorldAutoUpdate=sh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.multiply(er),this}rotateOnWorldAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.premultiply(er),this}rotateX(e){return this.rotateOnAxis($u,e)}rotateY(e){return this.rotateOnAxis(Ku,e)}rotateZ(e){return this.rotateOnAxis(Qu,e)}translateOnAxis(e,t){return Ju.copy(e).applyQuaternion(this.quaternion),this.position.add(Ju.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($u,e)}translateY(e){return this.translateOnAxis(Ku,e)}translateZ(e){return this.translateOnAxis(Qu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fo.copy(e):Fo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(ea,Fo,this.up):ki.lookAt(Fo,ea,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),er.setFromRotationMatrix(ki),this.quaternion.premultiply(er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ju),tr.child=e,this.dispatchEvent(tr),tr.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qp),nh.child=e,this.dispatchEvent(nh),nh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ju),tr.child=e,this.dispatchEvent(tr),tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,e,Wp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,Xp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ih}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ih=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sh=e}};Pn.DEFAULT_UP=new N(0,1,0);var Et=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yp={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let f of e.hand.values()){let _=t.getJointPose(f,i),x=this._getHandJoint(c,f);_!==null&&(x.matrix.fromArray(_.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=_.radius),x.visible=_!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Et;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},ws={h:0,s:0,l:0};function rh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ut.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ut.workingColorSpace){if(e=eu(e,1),t=Pt(t,0,1),i=Pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=rh(a,r,e+1/3),this.g=rh(a,r,e),this.b=rh(a,r,e-1/3)}return Ut.colorSpaceToWorking(this,s),this}setStyle(e,t=an){function i(r){r!==void 0&&parseFloat(r)<1&&dt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:dt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);dt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){let i=dd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):dt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return Ut.workingToColorSpace(In.copy(this),e),Math.round(Pt(In.r*255,0,255))*65536+Math.round(Pt(In.g*255,0,255))*256+Math.round(Pt(In.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.workingToColorSpace(In.copy(this),t);let i=In.r,s=In.g,r=In.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ut.workingColorSpace){return Ut.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=an){Ut.workingToColorSpace(In.copy(this),e);let t=In.r,i=In.g,s=In.b;return e!==an?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(ws),ci.s===0&&(ci.h=ws.h),ws.s===0&&(ws.h=ci.h);let i=fa(ci.h,ws.h,t),s=fa(ci.s,ws.s,t),r=fa(ci.l,ws.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Ze;Ze.NAMES=dd;var Sa=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ze(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ls=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hi=new N,Gi=new N,ah=new N,Vi=new N,nr=new N,ir=new N,ef=new N,oh=new N,lh=new N,ch=new N,hh=new Qt,uh=new Qt,fh=new Qt,br=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),hi.subVectors(e,t),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){hi.subVectors(s,t),Gi.subVectors(i,t),ah.subVectors(e,t);let a=hi.dot(hi),o=hi.dot(Gi),l=hi.dot(ah),c=Gi.dot(Gi),h=Gi.dot(ah),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(a,Vi.y),l.addScaledVector(o,Vi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return hh.setScalar(0),uh.setScalar(0),fh.setScalar(0),hh.fromBufferAttribute(e,t),uh.fromBufferAttribute(e,i),fh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(hh,r.x),a.addScaledVector(uh,r.y),a.addScaledVector(fh,r.z),a}static isFrontFacing(e,t,i,s){return hi.subVectors(i,t),Gi.subVectors(e,t),hi.cross(Gi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),hi.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;nr.subVectors(s,i),ir.subVectors(r,i),oh.subVectors(e,i);let l=nr.dot(oh),c=ir.dot(oh);if(l<=0&&c<=0)return t.copy(i);lh.subVectors(e,s);let h=nr.dot(lh),u=ir.dot(lh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(nr,a);ch.subVectors(e,r);let p=nr.dot(ch),m=ir.dot(ch);if(m>=0&&p<=m)return t.copy(r);let f=p*c-l*m;if(f<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(ir,o);let _=h*m-p*u;if(_<=0&&u-h>=0&&p-m>=0)return ef.subVectors(r,s),o=(u-h)/(u-h+(p-m)),t.copy(s).addScaledVector(ef,o);let x=1/(_+f+d);return a=f*x,o=d*x,t.copy(i).addScaledVector(nr,a).addScaledVector(ir,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ti=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Oo.copy(i.boundingBox)),Oo.applyMatrix4(e.matrixWorld),this.union(Oo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ta),Bo.subVectors(this.max,ta),sr.subVectors(e.a,ta),rr.subVectors(e.b,ta),ar.subVectors(e.c,ta),!dh(Zp,sr,rr,ar,Bo)))return!1;hs.subVectors(rr,sr),us.subVectors(ar,rr),As.subVectors(sr,ar);let t=[0,-hs.z,hs.y,0,-us.z,us.y,0,-As.z,As.y,hs.z,0,-hs.x,us.z,0,-us.x,As.z,0,-As.x,-hs.y,hs.x,0,-us.y,us.x,0,-As.y,As.x,0];return dh(t,sr,rr,ar,Bo)?(zo.crossVectors(hs,us),t=[zo.x,zo.y,zo.z],dh(t,sr,rr,ar,Bo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wi=[new N,new N,new N,new N,new N,new N,new N,new N],ui=new N,Oo=new Ti,sr=new N,rr=new N,ar=new N,hs=new N,us=new N,As=new N,ta=new N,Bo=new N,zo=new N,Rs=new N,Zp=[1,0,0,0,1,0,0,0,1];function dh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Rs.fromArray(n,r);let o=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),l=e.dot(Rs),c=t.dot(Rs),h=i.dot(Rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var pn=new N,Ho=new pe,Jp=0,ln=class extends bi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Qh,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=e!==void 0?Uc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ho.fromBufferAttribute(this,t),Ho.applyMatrix3(e),this.setXY(t,Ho.x,Ho.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):nu(e,this.array)}};var Ds=class extends ln{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ns=class extends ln{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var xt=class extends ln{constructor(e,t,i){super(new Float32Array(e),t,i)}},$p=new Ti,na=new N,ph=new N,Zi=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):$p.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;na.subVectors(e,this.center);let t=na.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(na,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ph.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(na.copy(e.center).add(ph)),this.expandByPoint(na.copy(e.center).sub(ph))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kp=0,ei=new Wt,mh=new Pn,or=new N,Xn=new Ti,ia=new Ti,xi=new N,ko=new N,Go=new N,Xt=class n extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yp(e)?Ns:Ds)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,i){return ei.makeTranslation(e,t,i),this.applyMatrix4(ei),this}scale(e,t,i){return ei.makeScale(e,t,i),this.applyMatrix4(ei),this}lookAt(e){return mh.lookAt(e),mh.updateMatrix(),this.applyMatrix4(mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(ko.addVectors(this.boundingBox.min,Xn.min),Go.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(ko),this.boundingBox.expandByPoint(Go)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ia.setFromBufferAttribute(o),this.morphTargetsRelative?(ko.addVectors(Xn.min,ia.min),Go.addVectors(Xn.max,ia.max),Xn.expandByPoint(ko),Xn.expandByPoint(Go)):(Xn.expandByPoint(ia.min),Xn.expandByPoint(ia.max))}Xn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)xi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(xi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)xi.fromBufferAttribute(o,c),l&&(or.fromBufferAttribute(e,c),xi.add(or)),s=Math.max(s,i.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ln(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new N,l[D]=new N;let h=new N,u=new N,d=new N,p=new pe,m=new pe,f=new pe,_=new N,x=new N;function v(D,R,O){c[D]=c[R]=c[O]=1,h.fromBufferAttribute(i,D),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,O),p.fromBufferAttribute(r,D),m.fromBufferAttribute(r,R),f.fromBufferAttribute(r,O),u.sub(h),d.sub(h),m.sub(p),f.sub(p);let X=1/(m.x*f.y-f.x*m.y);isFinite(X)&&(_.copy(u).multiplyScalar(f.y).addScaledVector(d,-m.y).multiplyScalar(X),x.copy(d).multiplyScalar(m.x).addScaledVector(u,-f.x).multiplyScalar(X),o[D].add(_),o[R].add(_),o[O].add(_),l[D].add(x),l[R].add(x),l[O].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let D=0,R=y.length;D<R;++D){let O=y[D],X=O.start,H=O.count;for(let Z=X,$=Math.min(e.count,X+H);Z<$;Z+=3)v(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let b=new N,A=new N,E=new N,g=new N;function T(D){E.fromBufferAttribute(s,D),g.copy(E);let R=o[D];b.copy(R),b.sub(E.multiplyScalar(E.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(g.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(g,b).normalize()),A.crossVectors(g,R);let X=A.dot(l[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,X)}for(let D=0,R=i.count;D<R;++D)c[D]&&T(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),f=e.getX(d+1),_=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,f),a.fromBufferAttribute(t,_),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,f),c.fromBufferAttribute(i,_),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(f,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)xi.fromBufferAttribute(e,t),xi.normalize(),e.setXYZ(t,xi.x,xi.y,xi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let f=0,_=l.length;f<_;f++){o.isInterleavedBufferAttribute?p=l[f]*o.data.stride+o.offset:p=l[f]*h;for(let x=0;x<h;x++)d[m++]=c[p++]}return new ln(d,h,u)}if(this.index===null)return dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ba=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qh,this.updateRanges=[],this.version=0,this.uuid=is()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=tf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=tf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function tf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=is()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Dn=new N,Er=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Uc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){va("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ln(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){va("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):nu(e,this.data.array)}},gh=new N,Qp=new N,jp=new Tt,fi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=gh.subVectors(i,t).cross(Qp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(gh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||jp.getNormalMatrix(e),s=this.coplanarPoint(gh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},em=0,di=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=is(),this.name="",this.type="Material",this.blending=Fr,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zh,this.blendDst=Hh,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=id,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ml,this.stencilZFail=ml,this.stencilZPass=ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){dt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){dt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new fi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Tr=class extends di{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lr,sa=new N,cr=new N,hr=new N,ur=new pe,ra=new pe,pd=new Wt,Vo=new N,aa=new N,Wo=new N,nf=new pe,_h=new pe,sf=new pe,Ea=class extends Pn{constructor(e=new Tr){if(super(),this.isSprite=!0,this.type="Sprite",lr===void 0){lr=new Xt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ba(t,5);lr.setIndex([0,1,2,0,2,3]),lr.setAttribute("position",new Er(i,3,0,!1)),lr.setAttribute("uv",new Er(i,2,3,!1))}this.geometry=lr,this.material=e,this.center=new pe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cr.setFromMatrixScale(this.matrixWorld),pd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),hr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cr.multiplyScalar(-hr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Xo(Vo.set(-.5,-.5,0),hr,a,cr,s,r),Xo(aa.set(.5,-.5,0),hr,a,cr,s,r),Xo(Wo.set(.5,.5,0),hr,a,cr,s,r),nf.set(0,0),_h.set(1,0),sf.set(1,1);let o=e.ray.intersectTriangle(Vo,aa,Wo,!1,sa);if(o===null&&(Xo(aa.set(-.5,.5,0),hr,a,cr,s,r),_h.set(0,1),o=e.ray.intersectTriangle(Vo,Wo,aa,!1,sa),o===null))return;let l=e.ray.origin.distanceTo(sa);l<e.near||l>e.far||t.push({distance:l,point:sa.clone(),uv:br.getInterpolation(sa,Vo,aa,Wo,nf,_h,sf,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Xo(n,e,t,i,s,r){ur.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(ra.x=r*ur.x-s*ur.y,ra.y=s*ur.x+r*ur.y):ra.copy(ur),n.copy(e),n.x+=ra.x,n.y+=ra.y,n.applyMatrix4(pd)}var Xi=new N,xh=new N,qo=new N,Yo=new N,Ta=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){xh.copy(e).add(t).multiplyScalar(.5),qo.copy(t).sub(e).normalize(),Yo.copy(this.origin).sub(xh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(qo),o=Yo.dot(this.direction),l=-Yo.dot(qo),c=Yo.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let f=1/h;u*=f,d*=f,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xh).addScaledVector(qo,d),p}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);let i=Xi.dot(this.direction),s=Xi.dot(Xi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,p=e.z-a.z,m=t.x-a.x,f=t.y-a.y,_=t.z-a.z,x=i.x-a.x,v=i.y-a.y,y=i.z-a.z,b=Math.abs(l),A=Math.abs(c),E=Math.abs(h),g,T,D,R,O,X,H,Z,$,ae,Q,me;if(b>=A&&b>=E?(D=l,X=u,$=m,me=x,l>=0?(g=c,T=h,R=d,O=p,H=f,Z=_,ae=v,Q=y):(g=h,T=c,R=p,O=d,H=_,Z=f,ae=y,Q=v)):A>=E?(D=c,X=d,$=f,me=v,c>=0?(g=h,T=l,R=p,O=u,H=_,Z=m,ae=y,Q=x):(g=l,T=h,R=u,O=p,H=m,Z=_,ae=x,Q=y)):(D=h,X=p,$=_,me=y,h>=0?(g=l,T=c,R=u,O=d,H=m,Z=f,ae=x,Q=v):(g=c,T=l,R=d,O=u,H=f,Z=m,ae=v,Q=x)),D===0)return null;let ie=g/D,de=T/D,De=1/D,Xe=R-ie*X,ut=O-de*X,se=H-ie*$,Re=Z-de*$,Ge=ae-ie*me,ze=Q-de*me,oe=Ge*Re-ze*se,et=Xe*ze-ut*Ge,ct=se*ut-Re*Xe;if(s){if(oe<0||et<0||ct<0)return null}else if((oe<0||et<0||ct<0)&&(oe>0||et>0||ct>0))return null;let ve=oe+et+ct;if(ve===0)return null;let nt=De*(oe*X+et*$+ct*me);return(ve>0?nt<0:nt>0)?null:this.at(nt/ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class extends di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=$l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rf=new Wt,Cs=new Ta,Zo=new Zi,af=new N,Jo=new N,$o=new N,Ko=new N,of=new N,lf=new N,cf=new N,Qo=new pe,jo=new pe,el=new pe,vh=new Qt,tl=new Qt,hf=new N,nl=new N,ot=class extends Pn{constructor(e=new Xt,t=new wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){tl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(vh.fromBufferAttribute(a[c],t),o?tl.addScaledVector(vh,u):tl.addScaledVector(vh.sub(i),u))}i.add(tl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zo.copy(i.boundingSphere),Zo.applyMatrix4(r),Cs.copy(e.ray).recast(e.near),!(Zo.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(Zo,af)===null||Cs.origin.distanceToSquared(af)>(e.far-e.near)**2))&&(rf.copy(r).invert(),Cs.copy(e.ray).applyMatrix4(rf),!(i.boundingBox!==null&&Cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,f=d.length;m<f;m++){let _=d[m],x=a[_.materialIndex],v=Math.max(_.start,p.start),y=Math.min(o.count,Math.min(_.start+_.count,p.start+p.count));for(let b=v,A=y;b<A;b+=3){let E=o.getX(b),g=o.getX(b+1),T=o.getX(b+2);s=il(this,x,e,i,c,h,u,E,g,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),f=Math.min(o.count,p.start+p.count);for(let _=m,x=f;_<x;_+=3){let v=o.getX(_),y=o.getX(_+1),b=o.getX(_+2);s=il(this,a,e,i,c,h,u,v,y,b),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,f=d.length;m<f;m++){let _=d[m],x=a[_.materialIndex],v=Math.max(_.start,p.start),y=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let b=v,A=y;b<A;b+=3){let E=b,g=b+1,T=b+2;s=il(this,x,e,i,c,h,u,E,g,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),f=Math.min(l.count,p.start+p.count);for(let _=m,x=f;_<x;_+=3){let v=_,y=_+1,b=_+2;s=il(this,a,e,i,c,h,u,v,y,b),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}};function tm(n,e,t,i,s,r,a,o){let l;if(e.side===En?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===xs,o),l===null)return null;nl.copy(o),nl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(nl);return c<t.near||c>t.far?null:{distance:c,point:nl.clone(),object:n}}function il(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Jo),n.getVertexAttribute("position",l,$o),n.getVertexAttribute("position",c,Ko);let h=tm(n,e,t,i,Jo,$o,Ko,hf);if(h){let u=new N;br.getBarycoord(hf,Jo,$o,Ko,u),s&&(n.getVertexAttribute("uv",o,Qo),n.getVertexAttribute("uv",l,jo),n.getVertexAttribute("uv",c,el),h.uv=new pe().addScaledVector(Qo,u.x).addScaledVector(jo,u.y).addScaledVector(el,u.z)),r&&(n.getVertexAttribute("uv1",o,Qo),n.getVertexAttribute("uv1",l,jo),n.getVertexAttribute("uv1",c,el),h.uv1=new pe().addScaledVector(Qo,u.x).addScaledVector(jo,u.y).addScaledVector(el,u.z)),a&&(n.getVertexAttribute("normal",o,of),n.getVertexAttribute("normal",l,lf),n.getVertexAttribute("normal",c,cf),h.normal=new N().addScaledVector(of,u.x).addScaledVector(lf,u.y).addScaledVector(cf,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};br.getNormal(Jo,$o,Ko,d.normal),h.face=d,h.barycoord=u}return h}var wa=class extends mn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=cn,h=cn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wr=class extends ln{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fr=new Wt,uf=new Wt,sl=[],ff=new Ti,nm=new Wt,oa=new ot,la=new Zi,Aa=class extends ot{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,nm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fr),ff.copy(e.boundingBox).applyMatrix4(fr),this.boundingBox.union(ff)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fr),la.copy(e.boundingSphere).applyMatrix4(fr),this.boundingSphere.union(la)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(oa.geometry=this.geometry,oa.material=this.material,oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(i),e.ray.intersectsSphere(la)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fr),uf.multiplyMatrices(i,fr),oa.matrixWorld=uf,oa.raycast(e,sl);for(let a=0,o=sl.length;a<o;a++){let l=sl[a];l.instanceId=r,l.object=this,t.push(l)}sl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new wa(new Float32Array(s*this.count),s,this.count,tc,Fn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Is=new Zi,im=new pe(.5,.5),rl=new N,ds=class{constructor(e=new fi,t=new fi,i=new fi,s=new fi,r=new fi,a=new fi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ti,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],m=r[8],f=r[9],_=r[10],x=r[11],v=r[12],y=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-a,p-h,x-m,A-v).normalize(),s[1].setComponents(c+a,p+h,x+m,A+v).normalize(),s[2].setComponents(c+o,p+u,x+f,A+y).normalize(),s[3].setComponents(c-o,p-u,x-f,A-y).normalize(),i)s[4].setComponents(l,d,_,b).normalize(),s[5].setComponents(c-l,p-d,x-_,A-b).normalize();else if(s[4].setComponents(c-l,p-d,x-_,A-b).normalize(),t===ti)s[5].setComponents(c+l,p+d,x+_,A+b).normalize();else if(t===xr)s[5].setComponents(l,d,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(e){Is.center.set(0,0,0);let t=im.distanceTo(e.center);return Is.radius=.7071067811865476+t,Is.applyMatrix4(e.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(rl.x=s.normal.x>0?e.max.x:e.min.x,rl.y=s.normal.y>0?e.max.y:e.min.y,rl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(rl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},df=new Wt,Rl=class n{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];df.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ds),i[s].setFromProjectionMatrix(df,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ds),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ar=class extends di{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Cl=new N,Il=new N,pf=new Wt,ca=new Ta,al=new Zi,yh=new N,mf=new N,Pl=class extends Pn{constructor(e=new Xt,t=new Ar){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Cl.fromBufferAttribute(t,s-1),Il.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Cl.distanceTo(Il);e.setAttribute("lineDistance",new xt(i,1))}else dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),al.copy(i.boundingSphere),al.applyMatrix4(s),al.radius+=r,e.ray.intersectsSphere(al)===!1)return;pf.copy(s).invert(),ca.copy(e.ray).applyMatrix4(pf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let f=p,_=m-1;f<_;f+=c){let x=h.getX(f),v=h.getX(f+1),y=ol(this,e,ca,l,x,v,f);y&&t.push(y)}if(this.isLineLoop){let f=h.getX(m-1),_=h.getX(p),x=ol(this,e,ca,l,f,_,m-1);x&&t.push(x)}}else{let p=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let f=p,_=m-1;f<_;f+=c){let x=ol(this,e,ca,l,f,f+1,f);x&&t.push(x)}if(this.isLineLoop){let f=ol(this,e,ca,l,m-1,p,m-1);f&&t.push(f)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ol(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Cl.fromBufferAttribute(o,s),Il.fromBufferAttribute(o,r),t.distanceSqToSegment(Cl,Il,yh,mf)>i)return;yh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(yh);if(!(c<e.near||c>e.far))return{distance:c,point:mf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var gf=new N,_f=new N,Ra=class extends Pl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)gf.fromBufferAttribute(t,s),_f.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+gf.distanceTo(_f);e.setAttribute("lineDistance",new xt(i,1))}else dt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ca=class extends mn{constructor(e=[],t=ts,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ps=class extends mn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ji=class extends mn{constructor(e,t,i=mi,s,r,a,o=cn,l=cn,c,h=Si,u=1){if(h!==Si&&h!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ia=class extends Ji{constructor(e,t=mi,i=ts,s,r,a=cn,o=cn,l,c=Si){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Pa=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yn=class n extends Xt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2));function m(f,_,x,v,y,b,A,E,g,T,D){let R=b/g,O=A/T,X=b/2,H=A/2,Z=E/2,$=g+1,ae=T+1,Q=0,me=0,ie=new N;for(let de=0;de<ae;de++){let De=de*O-H;for(let Xe=0;Xe<$;Xe++){let ut=Xe*R-X;ie[f]=ut*v,ie[_]=De*y,ie[x]=Z,c.push(ie.x,ie.y,ie.z),ie[f]=0,ie[_]=0,ie[x]=E>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(Xe/g),u.push(1-de/T),Q+=1}}for(let de=0;de<T;de++)for(let De=0;De<g;De++){let Xe=d+De+$*de,ut=d+De+$*(de+1),se=d+(De+1)+$*(de+1),Re=d+(De+1)+$*de;l.push(Xe,ut,Re),l.push(ut,se,Re),me+=6}o.addGroup(p,me,D),p+=me,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var $i=class n extends Xt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new N,h=new pe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(o,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},gn=class n extends Xt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],m=0,f=[],_=i/2,x=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(p,2));function v(){let b=new N,A=new N,E=0,g=(t-e)/i;for(let T=0;T<=r;T++){let D=[],R=T/r,O=R*(t-e)+e;for(let X=0;X<=s;X++){let H=X/s,Z=H*l+o,$=Math.sin(Z),ae=Math.cos(Z);A.x=O*$,A.y=-R*i+_,A.z=O*ae,u.push(A.x,A.y,A.z),b.set($,g,ae).normalize(),d.push(b.x,b.y,b.z),p.push(H,1-R),D.push(m++)}f.push(D)}for(let T=0;T<s;T++)for(let D=0;D<r;D++){let R=f[D][T],O=f[D+1][T],X=f[D+1][T+1],H=f[D][T+1];(e>0||D!==0)&&(h.push(R,O,H),E+=3),(t>0||D!==r-1)&&(h.push(O,X,H),E+=3)}c.addGroup(x,E,0),x+=E}function y(b){let A=m,E=new pe,g=new N,T=0,D=b===!0?e:t,R=b===!0?1:-1;for(let X=1;X<=s;X++)u.push(0,_*R,0),d.push(0,R,0),p.push(.5,.5),m++;let O=m;for(let X=0;X<=s;X++){let Z=X/s*l+o,$=Math.cos(Z),ae=Math.sin(Z);g.x=D*ae,g.y=_*R,g.z=D*$,u.push(g.x,g.y,g.z),d.push(0,R,0),E.x=$*.5+.5,E.y=ae*.5*R+.5,p.push(E.x,E.y),m++}for(let X=0;X<s;X++){let H=A+X,Z=O+X;b===!0?h.push(Z,Z+1,H):h.push(Z+1,Z,H),T+=3}c.addGroup(x,T,b===!0?1:2),x+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},La=class n extends gn{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Da=class n extends Xt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new N,b=new N,A=new N;for(let E=0;E<t.length;E+=3)p(t[E+0],y),p(t[E+1],b),p(t[E+2],A),l(y,b,A,v)}function l(v,y,b,A){let E=A+1,g=[];for(let T=0;T<=E;T++){g[T]=[];let D=v.clone().lerp(b,T/E),R=y.clone().lerp(b,T/E),O=E-T;for(let X=0;X<=O;X++)X===0&&T===E?g[T][X]=D:g[T][X]=D.clone().lerp(R,X/O)}for(let T=0;T<E;T++)for(let D=0;D<2*(E-T)-1;D++){let R=Math.floor(D/2);D%2===0?(d(g[T][R+1]),d(g[T+1][R]),d(g[T][R])):(d(g[T][R+1]),d(g[T+1][R+1]),d(g[T+1][R]))}}function c(v){let y=new N;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(v),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function h(){let v=new N;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let b=_(v)/2/Math.PI+.5,A=x(v)/Math.PI+.5;a.push(b,1-A)}m(),u()}function u(){for(let v=0;v<a.length;v+=6){let y=a[v+0],b=a[v+2],A=a[v+4],E=Math.max(y,b,A),g=Math.min(y,b,A);E>.9&&g<.1&&(y<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function p(v,y){let b=v*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function m(){let v=new N,y=new N,b=new N,A=new N,E=new pe,g=new pe,T=new pe;for(let D=0,R=0;D<r.length;D+=9,R+=6){v.set(r[D+0],r[D+1],r[D+2]),y.set(r[D+3],r[D+4],r[D+5]),b.set(r[D+6],r[D+7],r[D+8]),E.set(a[R+0],a[R+1]),g.set(a[R+2],a[R+3]),T.set(a[R+4],a[R+5]),A.copy(v).add(y).add(b).divideScalar(3);let O=_(A);f(E,R+0,v,O),f(g,R+2,y,O),f(T,R+4,b,O)}}function f(v,y,b,A){A<0&&v.x===1&&(a[y]=v.x-1),b.x===0&&b.z===0&&(a[y]=A/2/Math.PI+.5)}function _(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){dt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new pe:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new N,s=[],r=[],a=[],o=new N,l=new Wt;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Pt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Pt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Rr=class extends qn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new pe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ll=class extends Rr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function iu(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var xf=new N,vf=new N,Mh=new iu,Sh=new iu,bh=new iu,wi=class extends qn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new N){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(vf.subVectors(s[0],s[1]).add(s[0]),c=vf);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(xf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(d),p),_=Math.pow(d.distanceToSquared(h),p);f<1e-4&&(f=1),m<1e-4&&(m=f),_<1e-4&&(_=f),Mh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,f,_),Sh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,f,_),bh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,f,_)}else this.curveType==="catmullrom"&&(Mh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Sh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),bh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Mh.calc(l),Sh.calc(l),bh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function sm(n,e){let t=1-n;return t*t*e}function rm(n,e){return 2*(1-n)*n*e}function am(n,e){return n*n*e}function da(n,e,t,i){return sm(n,e)+rm(n,t)+am(n,i)}function om(n,e){let t=1-n;return t*t*t*e}function lm(n,e){let t=1-n;return 3*t*t*n*e}function cm(n,e){return 3*(1-n)*n*n*e}function hm(n,e){return n*n*n*e}function pa(n,e,t,i,s){return om(n,e)+lm(n,t)+cm(n,i)+hm(n,s)}var Na=class extends qn{constructor(e=new pe,t=new pe,i=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new pe){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(pa(e,s.x,r.x,a.x,o.x),pa(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dl=class extends qn{constructor(e=new N,t=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(pa(e,s.x,r.x,a.x,o.x),pa(e,s.y,r.y,a.y,o.y),pa(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ua=class extends qn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nl=class extends qn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends qn{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(da(e,s.x,r.x,a.x),da(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends qn{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(da(e,s.x,r.x,a.x),da(e,s.y,r.y,a.y),da(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(yf(o,l.x,c.x,h.x,u.x),yf(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},Ul=Object.freeze({__proto__:null,ArcCurve:Ll,CatmullRomCurve3:wi,CubicBezierCurve:Na,CubicBezierCurve3:Dl,EllipseCurve:Rr,LineCurve:Ua,LineCurve3:Nl,QuadraticBezierCurve:Fa,QuadraticBezierCurve3:Oa,SplineCurve:Ba}),Fl=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ul[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ul[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Us=class extends Fl{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ua(this.currentPoint.clone(),new pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Fa(this.currentPoint.clone(),new pe(e,t),new pe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Na(this.currentPoint.clone(),new pe(e,t),new pe(i,s),new pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ba(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Rr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ai=class extends Us{constructor(e){super(e),this.uuid=is(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Us().fromJSON(s))}return this}};function um(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=md(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=gm(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,u=l;for(let d=t;d<s;d+=t){let p=n[d],m=n[d+1];p<o&&(o=p),m<l&&(l=m),p>h&&(h=p),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return za(r,a,t,o,l,c,0),a}function md(n,e,t,i,s){let r;if(s===Am(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Mf(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Mf(a/i|0,n[a],n[a+1],r);return r&&Cr(r,r.next)&&(ka(r),r=r.next),r}function Fs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Cr(t,t.next)||on(t.prev,t,t.next)===0)){if(ka(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function za(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Mm(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?dm(n,i,s,r):fm(n)){e.push(l.i,n.i,c.i),ka(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=pm(Fs(n),e),za(n,e,t,i,s,r,2)):a===2&&mm(n,e,t,i,s,r):za(Fs(n),e,t,i,s,r,1);break}}}function fm(n){let e=n.prev,t=n,i=n.next;if(on(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&ha(s,o,r,l,a,c,m.x,m.y)&&on(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function dm(n,e,t,i){let s=n.prev,r=n,a=n.next;if(on(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=Math.min(o,l,c),m=Math.min(h,u,d),f=Math.max(o,l,c),_=Math.max(h,u,d),x=Ch(p,m,e,t,i),v=Ch(f,_,e,t,i),y=n.prevZ,b=n.nextZ;for(;y&&y.z>=x&&b&&b.z<=v;){if(y.x>=p&&y.x<=f&&y.y>=m&&y.y<=_&&y!==s&&y!==a&&ha(o,h,l,u,c,d,y.x,y.y)&&on(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=f&&b.y>=m&&b.y<=_&&b!==s&&b!==a&&ha(o,h,l,u,c,d,b.x,b.y)&&on(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=x;){if(y.x>=p&&y.x<=f&&y.y>=m&&y.y<=_&&y!==s&&y!==a&&ha(o,h,l,u,c,d,y.x,y.y)&&on(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=f&&b.y>=m&&b.y<=_&&b!==s&&b!==a&&ha(o,h,l,u,c,d,b.x,b.y)&&on(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function pm(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Cr(i,s)&&_d(i,t,t.next,s)&&Ha(i,s)&&Ha(s,i)&&(e.push(i.i,t.i,s.i),ka(t),ka(t.next),t=n=s),t=t.next}while(t!==n);return Fs(t)}function mm(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Em(a,o)){let l=xd(a,o);a=Fs(a,a.next),l=Fs(l,l.next),za(a,e,t,i,s,r,0),za(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function gm(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=md(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(bm(c))}s.sort(_m);for(let r=0;r<s.length;r++)t=xm(s[r],t);return t}function _m(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function xm(n,e){let t=vm(n,e);if(!t)return e;let i=xd(t,n);return Fs(i,i.next),Fs(t,t.next)}function vm(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Cr(n,t))return t;do{if(Cr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&gd(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);Ha(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&ym(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function ym(n,e){return on(n.prev,n,e.prev)<0&&on(e.next,n,n.next)<0}function Mm(n,e,t,i){let s=n;do s.z===0&&(s.z=Ch(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Sm(s)}function Sm(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Ch(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function bm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function gd(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function ha(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&gd(n,e,t,i,s,r,a,o)}function Em(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Tm(n,e)&&(Ha(n,e)&&Ha(e,n)&&wm(n,e)&&(on(n.prev,n,e.prev)||on(n,e.prev,e))||Cr(n,e)&&on(n.prev,n,n.next)>0&&on(e.prev,e,e.next)>0)}function on(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Cr(n,e){return n.x===e.x&&n.y===e.y}function _d(n,e,t,i){let s=cl(on(n,e,t)),r=cl(on(n,e,i)),a=cl(on(t,i,n)),o=cl(on(t,i,e));return!!(s!==r&&a!==o||s===0&&ll(n,t,e)||r===0&&ll(n,i,e)||a===0&&ll(t,n,i)||o===0&&ll(t,e,i))}function ll(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function cl(n){return n>0?1:n<0?-1:0}function Tm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&_d(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ha(n,e){return on(n.prev,n,n.next)<0?on(n,e,n.next)>=0&&on(n,n.prev,e)>=0:on(n,e,n.prev)<0||on(n,n.next,e)<0}function wm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function xd(n,e){let t=Ih(n.i,n.x,n.y),i=Ih(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Mf(n,e,t,i){let s=Ih(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ka(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ih(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Am(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Ph=class{static triangulate(e,t,i=2){return um(e,t,i)}},Ps=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Sf(e),bf(i,e);let a=e.length;t.forEach(Sf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,bf(i,t[l]);let o=Ph.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Sf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function bf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ki=class n extends Xt{constructor(e=new Ai([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new xt(s,3)),this.setAttribute("uv",new xt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,f=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Rm,y,b=!1,A,E,g,T;if(x){y=x.getSpacedPoints(h),b=!0,d=!1;let he=x.isCatmullRomCurve3?x.closed:!1;A=x.computeFrenetFrames(h,he),E=new N,g=new N,T=new N}d||(_=0,p=0,m=0,f=0);let D=o.extractPoints(c),R=D.shape,O=D.holes;!Ps.isClockWise(R)&&(R=R.reverse());for(let he=0,Se=O.length;he<Se;he++){let be=O[he];Ps.isClockWise(be)&&(O[he]=be.reverse())}function H(he){let be=10000000000000001e-36,He=he[0];for(let we=1;we<=he.length;we++){let gt=we%he.length,it=he[gt],Dt=it.x-He.x,Ft=it.y-He.y,kt=Dt*Dt+Ft*Ft,k=Math.max(Math.abs(it.x),Math.abs(it.y),Math.abs(He.x),Math.abs(He.y)),un=be*k*k;if(kt<=un){he.splice(gt,1),we--;continue}He=it}}H(R),O.forEach(H);let Z=O.length,$=R;for(let he=0;he<Z;he++){let Se=O[he];R=R.concat(Se)}function ae(he,Se,be){return Se||mt("ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(Se,be)}let Q=R.length;function me(he,Se,be){let He,we,gt,it=he.x-Se.x,Dt=he.y-Se.y,Ft=be.x-he.x,kt=be.y-he.y,k=it*it+Dt*Dt,un=it*kt-Dt*Ft;if(Math.abs(un)>Number.EPSILON){let St=Math.sqrt(k),Zt=Math.sqrt(Ft*Ft+kt*kt),Ce=Se.x-Dt/St,yt=Se.y+it/St,ke=be.x-kt/Zt,qe=be.y+Ft/Zt,C=((ke-Ce)*kt-(qe-yt)*Ft)/(it*kt-Dt*Ft);He=Ce+it*C-he.x,we=yt+Dt*C-he.y;let w=He*He+we*we;if(w<=2)return new pe(He,we);gt=Math.sqrt(w/2)}else{let St=!1;it>Number.EPSILON?Ft>Number.EPSILON&&(St=!0):it<-Number.EPSILON?Ft<-Number.EPSILON&&(St=!0):Math.sign(Dt)===Math.sign(kt)&&(St=!0),St?(He=-Dt,we=it,gt=Math.sqrt(k)):(He=it,we=Dt,gt=Math.sqrt(k/2))}return new pe(He/gt,we/gt)}let ie=[];for(let he=0,Se=$.length,be=Se-1,He=he+1;he<Se;he++,be++,He++)be===Se&&(be=0),He===Se&&(He=0),ie[he]=me($[he],$[be],$[He]);let de=[],De,Xe=ie.concat();for(let he=0,Se=Z;he<Se;he++){let be=O[he];De=[];for(let He=0,we=be.length,gt=we-1,it=He+1;He<we;He++,gt++,it++)gt===we&&(gt=0),it===we&&(it=0),De[He]=me(be[He],be[gt],be[it]);de.push(De),Xe=Xe.concat(De)}let ut;if(_===0)ut=Ps.triangulateShape($,O);else{let he=[],Se=[];for(let be=0;be<_;be++){let He=be/_,we=p*Math.cos(He*Math.PI/2),gt=m*Math.sin(He*Math.PI/2)+f;for(let it=0,Dt=$.length;it<Dt;it++){let Ft=ae($[it],ie[it],gt);et(Ft.x,Ft.y,-we),He===0&&he.push(Ft)}for(let it=0,Dt=Z;it<Dt;it++){let Ft=O[it];De=de[it];let kt=[];for(let k=0,un=Ft.length;k<un;k++){let St=ae(Ft[k],De[k],gt);et(St.x,St.y,-we),He===0&&kt.push(St)}He===0&&Se.push(kt)}}ut=Ps.triangulateShape(he,Se)}let se=ut.length,Re=m+f;for(let he=0;he<Q;he++){let Se=d?ae(R[he],Xe[he],Re):R[he];b?(g.copy(A.normals[0]).multiplyScalar(Se.x),E.copy(A.binormals[0]).multiplyScalar(Se.y),T.copy(y[0]).add(g).add(E),et(T.x,T.y,T.z)):et(Se.x,Se.y,0)}for(let he=1;he<=h;he++)for(let Se=0;Se<Q;Se++){let be=d?ae(R[Se],Xe[Se],Re):R[Se];b?(g.copy(A.normals[he]).multiplyScalar(be.x),E.copy(A.binormals[he]).multiplyScalar(be.y),T.copy(y[he]).add(g).add(E),et(T.x,T.y,T.z)):et(be.x,be.y,u/h*he)}for(let he=_-1;he>=0;he--){let Se=he/_,be=p*Math.cos(Se*Math.PI/2),He=m*Math.sin(Se*Math.PI/2)+f;for(let we=0,gt=$.length;we<gt;we++){let it=ae($[we],ie[we],He);et(it.x,it.y,u+be)}for(let we=0,gt=O.length;we<gt;we++){let it=O[we];De=de[we];for(let Dt=0,Ft=it.length;Dt<Ft;Dt++){let kt=ae(it[Dt],De[Dt],He);b?et(kt.x,kt.y+y[h-1].y,y[h-1].x+be):et(kt.x,kt.y,u+be)}}}Ge(),ze();function Ge(){let he=s.length/3;if(d){let Se=0,be=Q*Se;for(let He=0;He<se;He++){let we=ut[He];ct(we[2]+be,we[1]+be,we[0]+be)}Se=h+_*2,be=Q*Se;for(let He=0;He<se;He++){let we=ut[He];ct(we[0]+be,we[1]+be,we[2]+be)}}else{for(let Se=0;Se<se;Se++){let be=ut[Se];ct(be[2],be[1],be[0])}for(let Se=0;Se<se;Se++){let be=ut[Se];ct(be[0]+Q*h,be[1]+Q*h,be[2]+Q*h)}}i.addGroup(he,s.length/3-he,0)}function ze(){let he=s.length/3,Se=0;oe($,Se),Se+=$.length;for(let be=0,He=O.length;be<He;be++){let we=O[be];oe(we,Se),Se+=we.length}i.addGroup(he,s.length/3-he,1)}function oe(he,Se){let be=he.length;for(;--be>=0;){let He=be,we=be-1;we<0&&(we=he.length-1);for(let gt=0,it=h+_*2;gt<it;gt++){let Dt=Q*gt,Ft=Q*(gt+1),kt=Se+He+Dt,k=Se+we+Dt,un=Se+we+Ft,St=Se+He+Ft;ve(kt,k,un,St)}}}function et(he,Se,be){l.push(he),l.push(Se),l.push(be)}function ct(he,Se,be){nt(he),nt(Se),nt(be);let He=s.length/3,we=v.generateTopUV(i,s,He-3,He-2,He-1);st(we[0]),st(we[1]),st(we[2])}function ve(he,Se,be,He){nt(he),nt(Se),nt(He),nt(Se),nt(be),nt(He);let we=s.length/3,gt=v.generateSideWallUV(i,s,we-6,we-3,we-2,we-1);st(gt[0]),st(gt[1]),st(gt[3]),st(gt[1]),st(gt[2]),st(gt[3])}function nt(he){s.push(l[he*3+0]),s.push(l[he*3+1]),s.push(l[he*3+2])}function st(he){r.push(he.x),r.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Cm(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ul[s.type]().fromJSON(s)),new n(i,e.options)}},Rm={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new pe(r,a),new pe(o,l),new pe(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],p=e[s*3+1],m=e[s*3+2],f=e[r*3],_=e[r*3+1],x=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new pe(a,1-l),new pe(c,1-u),new pe(d,1-m),new pe(f,1-x)]:[new pe(o,1-l),new pe(h,1-u),new pe(p,1-m),new pe(_,1-x)]}};function Cm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ga=class n extends Da{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Os=class n extends Xt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Pt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new N,d=new pe,p=new N,m=new N,f=new N,_=0,x=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:_=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,p.x=x*1,p.y=-_,p.z=x*0,f.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:f.normalize(),l.push(f.x,f.y,f.z);break;default:_=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,p.x=x*1,p.y=-_,p.z=x*0,m.copy(p),p.x+=f.x,p.y+=f.y,p.z+=f.z,p.normalize(),l.push(p.x,p.y,p.z),f.copy(m)}for(let v=0;v<=t;v++){let y=i+v*h*s,b=Math.sin(y),A=Math.cos(y);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*b,u.y=e[E].y,u.z=e[E].x*A,a.push(u.x,u.y,u.z),d.x=v/t,d.y=E/(e.length-1),o.push(d.x,d.y);let g=l[3*E+0]*b,T=l[3*E+1],D=l[3*E+0]*A;c.push(g,T,D)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let b=y+v*e.length,A=b,E=b+e.length,g=b+e.length+1,T=b+1;r.push(A,E,T),r.push(g,T,E)}this.setIndex(r),this.setAttribute("position",new xt(a,3)),this.setAttribute("uv",new xt(o,2)),this.setAttribute("normal",new xt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Bs=class n extends Da{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},jt=class n extends Xt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],m=[],f=[],_=[];for(let x=0;x<h;x++){let v=x*d-a;for(let y=0;y<c;y++){let b=y*u-r;m.push(b,-v,0),f.push(0,0,1),_.push(y/o),_.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let y=v+c*x,b=v+c*(x+1),A=v+1+c*(x+1),E=v+1+c*x;p.push(y,b,E),p.push(b,A,E)}this.setIndex(p),this.setAttribute("position",new xt(m,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},pi=class n extends Xt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,p=new N,m=new pe;for(let f=0;f<=s;f++){for(let _=0;_<=i;_++){let x=r+_/i*a;p.x=u*Math.cos(x),p.y=u*Math.sin(x),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let f=0;f<s;f++){let _=f*(i+1);for(let x=0;x<i;x++){let v=x+_,y=v,b=v+i+1,A=v+i+2,E=v+1;o.push(y,b,E),o.push(b,A,E)}}this.setIndex(o),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Un=class n extends Xt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,d=new N,p=[],m=[],f=[],_=[];for(let x=0;x<=i;x++){let v=[],y=x/i,b=a+y*o,A=e*Math.cos(b),E=Math.sqrt(e*e-A*A),g=0;x===0&&a===0?g=.5/t:x===i&&l===Math.PI&&(g=-.5/t);for(let T=0;T<=t;T++){let D=T/t,R=s+D*r;u.x=-E*Math.cos(R),u.y=A,u.z=E*Math.sin(R),m.push(u.x,u.y,u.z),d.copy(u).normalize(),f.push(d.x,d.y,d.z),_.push(D+g,1-y),v.push(c++)}h.push(v)}for(let x=0;x<i;x++)for(let v=0;v<t;v++){let y=h[x][v+1],b=h[x][v],A=h[x+1][v],E=h[x+1][v+1];(x!==0||a>0)&&p.push(y,b,E),(x!==i-1||l<Math.PI)&&p.push(b,A,E)}this.setIndex(p),this.setAttribute("position",new xt(m,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ni=class n extends Xt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new N,p=new N,m=new N;for(let f=0;f<=i;f++){let _=a+f/i*o;for(let x=0;x<=s;x++){let v=x/s*r;p.x=(e+t*Math.cos(_))*Math.cos(v),p.y=(e+t*Math.cos(_))*Math.sin(v),p.z=t*Math.sin(_),c.push(p.x,p.y,p.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),m.subVectors(p,d).normalize(),h.push(m.x,m.y,m.z),u.push(x/s),u.push(f/i)}}for(let f=1;f<=i;f++)for(let _=1;_<=s;_++){let x=(s+1)*f+_-1,v=(s+1)*(f-1)+_-1,y=(s+1)*(f-1)+_,b=(s+1)*f+_;l.push(x,v,b),l.push(v,y,b)}this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Qi=class n extends Xt{constructor(e=new Oa(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new pe,h=new N,u=[],d=[],p=[],m=[];f(),this.setIndex(m),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(p,2));function f(){for(let y=0;y<t;y++)_(y);_(r===!1?t:0),v(),x()}function _(y){h=e.getPointAt(y/t,h);let b=a.normals[y],A=a.binormals[y];for(let E=0;E<=s;E++){let g=E/s*Math.PI*2,T=Math.sin(g),D=-Math.cos(g);l.x=D*b.x+T*A.x,l.y=D*b.y+T*A.y,l.z=D*b.z+T*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function x(){for(let y=1;y<=t;y++)for(let b=1;b<=s;b++){let A=(s+1)*(y-1)+(b-1),E=(s+1)*y+(b-1),g=(s+1)*y+b,T=(s+1)*(y-1)+b;m.push(A,E,T),m.push(E,g,T)}}function v(){for(let y=0;y<=t;y++)for(let b=0;b<=s;b++)c.x=y/t,c.y=b/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ul[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Xs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Ef(s))s.isRenderTargetTexture?(dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Ef(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Ln(n){let e={};for(let t=0;t<n.length;t++){let i=Xs(n[t]);for(let s in i)e[s]=i[s]}return e}function Ef(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Im(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function su(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}var ss={clone:Xs,merge:Ln},Pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pm,this.fragmentShader=Lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=Im(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[i].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Tt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Wt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ir=class extends hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_n=class extends di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Va=class extends di{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=$l,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ol=class extends di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bl=class extends di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function hl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ms=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zl=class extends ms{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wh,endingEnd:wh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ah:r=e,o=2*t-i;break;case Rh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ah:a=e,l=2*i-t;break;case Rh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(s-t),f=m*m,_=f*m,x=-d*_+2*d*f-d*m,v=(1+d)*_+(-1.5-2*d)*f+(-.5+d)*m+1,y=(-1-p)*_+(1.5+p)*f+.5*m,b=p*_-p*f;for(let A=0;A!==o;++A)r[A]=x*a[h+A]+v*a[c+A]+y*a[l+A]+b*a[u+A];return r}},Hl=class extends ms{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},kl=class extends ms{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Gl=class extends ms{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-t)/(s-t),f=1-m;for(let _=0;_!==o;++_)r[_]=a[c+_]*f+a[l+_]*m;return r}let d=o*2,p=e-1;for(let m=0;m!==o;++m){let f=a[c+m],_=a[l+m],x=p*d+m*2,v=u[x],y=u[x+1],b=e*d+m*2,A=h[b],E=h[b+1],g=Nm(i,t,v,A,s);r[m]=vd(g,f,y,E,_)}return r}};function vd(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Dm(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Nm(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=vd(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Dm(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Yn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dr(t,this.TimeBufferType),this.values=dr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:dr(e.times,Array),values:dr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),hl(e.settings)&&(i.settings={inTangents:dr(e.settings.inTangents,Array),outTangents:dr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Gl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ma:t=this.InterpolantFactoryMethodDiscrete;break;case El:t=this.InterpolantFactoryMethodLinear;break;case pl:t=this.InterpolantFactoryMethodSmooth;break;case Th:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return dt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ma;case this.InterpolantFactoryMethodLinear:return El;case this.InterpolantFactoryMethodSmooth:return pl;case this.InterpolantFactoryMethodBezier:return Th}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;hl(this.settings)&&(Tf(this.settings.inTangents,e),Tf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;hl(this.settings)&&(wf(this.settings.inTangents,e),wf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(mt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(mt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){mt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){mt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Sp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){mt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===pl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let m=0;m!==i;++m){let f=t[u+m];if(f!==t[d+m]||f!==t[p+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,hl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Tf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function wf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=El;var gs=class extends Yn{constructor(e,t,i){super(e,t,i)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=ma;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends Yn{constructor(e,t,i,s){super(e,t,i,s)}};Vl.prototype.ValueTypeName="color";var Wl=class extends Yn{constructor(e,t,i,s){super(e,t,i,s)}};Wl.prototype.ValueTypeName="number";var Xl=class extends ms{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Wa=class extends Yn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Xl(this.times,this.values,this.getValueSize(),e)}};Wa.prototype.ValueTypeName="quaternion";Wa.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Yn{constructor(e,t,i){super(e,t,i)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=ma;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends Yn{constructor(e,t,i,s){super(e,t,i,s)}};ql.prototype.ValueTypeName="vector";var Yl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yd=new Yl,Zl=class{constructor(e){this.manager=e!==void 0?e:yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Zl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pr=class extends Pn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Lr=class extends Pr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Eh=new Wt,Af=new N,Rf=new N,Xa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Af.setFromMatrixPosition(e.matrixWorld),t.position.copy(Af),Rf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Eh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Eh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===xr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ul=new N,fl=new Hn,vi=new N,qa=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ul,fl,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,fl,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ul,fl,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,fl,vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},fs=new N,Cf=new pe,If=new pe,An=class extends qa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,Cf,If),t.subVectors(If,Cf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ua*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Lh=class extends Xa{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0}},ji=class extends Pr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Lh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},zs=class extends qa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Dh=class extends Xa{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dr=class extends Pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new Dh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var pr=-90,mr=1,Nr=class extends Pn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(pr,mr,e,t);s.layers=this.layers,this.add(s);let r=new An(pr,mr,e,t);r.layers=this.layers,this.add(r);let a=new An(pr,mr,e,t);a.layers=this.layers,this.add(a);let o=new An(pr,mr,e,t);o.layers=this.layers,this.add(o);let l=new An(pr,mr,e,t);l.layers=this.layers,this.add(l);let c=new An(pr,mr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let f=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=f,e.setRenderTarget(i,5,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Jl=class extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ya=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Um.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Um(){this._document.hidden===!1&&this.reset()}var ru="\\[\\]\\.:\\/",Fm=new RegExp("["+ru+"]","g"),au="[^"+ru+"]",Om="[^"+ru.replace("\\.","")+"]",Bm=/((?:WC+[\/:])*)/.source.replace("WC",au),zm=/(WCOD+)?/.source.replace("WCOD",Om),Hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),Gm=new RegExp("^"+Bm+zm+Hm+km+"$"),Vm=["material","materials","bones","map"],dl=["__proto__","constructor","prototype"],Nh=class{constructor(e,t,i){let s=i||nn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},nn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fm,"")}static parseTrackName(e){let t=Gm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Vm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(dl.includes(i)||dl.includes(t.objectIndex)||dl.includes(s)||dl.includes(r)){mt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){mt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){mt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){mt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){mt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){mt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;mt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){mt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=Nh;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oy=new Float32Array(1);var Uh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function ou(n,e,t,i){let s=Wm(i);switch(t){case Yh:return n*e;case tc:return n*e/s.components*s.byteLength;case nc:return n*e/s.components*s.byteLength;case ys:return n*e*2/s.components*s.byteLength;case ic:return n*e*2/s.components*s.byteLength;case Zh:return n*e*3/s.components*s.byteLength;case gi:return n*e*4/s.components*s.byteLength;case sc:return n*e*4/s.components*s.byteLength;case no:case io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case so:case ro:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ac:case lc:return Math.max(n,16)*Math.max(e,8)/4;case rc:case oc:return Math.max(n,8)*Math.max(e,8)/2;case cc:case hc:case fc:case dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case uc:case ao:case pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _c:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case xc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case vc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case yc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case bc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Cc:case Ic:case Pc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Lc:case Dc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case oo:case Nc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wm(n){switch(n){case kn:case Vh:return{byteLength:1,components:1};case Or:case Wh:case xn:return{byteLength:2,components:1};case jl:case ec:return{byteLength:2,components:4};case mi:case Ql:case Fn:return{byteLength:4,components:1};case Xh:case qh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Gd(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Jm(n){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let p=0;for(let m=1;m<d.length;m++){let f=d[p],_=d[m];_.start<=f.start+f.count+1?f.count=Math.max(f.count,_.start+_.count-f.start):(++p,d[p]=_)}d.length=p+1;for(let m=0,f=d.length;m<f;m++){let _=d[m];n.bufferSubData(h,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var $m=`#ifdef USE_ALPHAHASH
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
#endif`,e0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n0=`#ifdef USE_AOMAP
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
#endif`,i0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s0=`#ifdef USE_BATCHING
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
#endif`,r0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c0=`#ifdef USE_IRIDESCENCE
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
#endif`,h0=`#ifdef USE_BUMPMAP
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,v0=`#define PI 3.141592653589793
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
} // validated`,y0=`vec3 transformedNormal = objectNormal;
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
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T0="gl_FragColor = linearToOutputTexel( gl_FragColor );",w0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F0=`#ifdef USE_GRADIENTMAP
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
}`,O0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,B0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,k0=`#ifdef USE_ANISOTROPY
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
#endif`,G0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q0=`PhysicalMaterial material;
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
#endif`,Y0=`uniform sampler2D dfgLUT;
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
}`,Z0=`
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rg=`#if defined( USE_POINTS_UV )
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
#endif`,ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cg=`#if defined( USE_MORPHCOLORS )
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
#endif`,hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`#ifdef USE_MORPHTARGETS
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
#endif`,fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xg=`#ifdef USE_NORMALMAP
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
#endif`,vg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ag=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ng=`float getShadowMask() {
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
}`,Ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,Og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bg=`#ifdef USE_SKINNING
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
#endif`,zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$g=`uniform sampler2D t2D;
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`uniform float backgroundBlurriness;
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t_=`#include <common>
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
}`,n_=`#if DEPTH_PACKING == 3200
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
}`,i_=`#define DISTANCE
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
}`,s_=`#define DISTANCE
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
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`uniform float scale;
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
}`,l_=`uniform vec3 diffuse;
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
}`,c_=`#include <common>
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
}`,h_=`uniform vec3 diffuse;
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
}`,u_=`#define LAMBERT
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
}`,f_=`#define LAMBERT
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
}`,d_=`#define MATCAP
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
}`,p_=`#define MATCAP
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
}`,m_=`#define NORMAL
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
}`,g_=`#define NORMAL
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
}`,__=`#define PHONG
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
}`,x_=`#define PHONG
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
}`,v_=`#define STANDARD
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
}`,y_=`#define STANDARD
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
}`,M_=`#define TOON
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
}`,S_=`#define TOON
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
}`,b_=`uniform float size;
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
}`,E_=`uniform vec3 diffuse;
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
}`,T_=`#include <common>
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
}`,w_=`uniform vec3 color;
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
}`,A_=`uniform float rotation;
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
}`,R_=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:$m,alphahash_pars_fragment:Km,alphamap_fragment:Qm,alphamap_pars_fragment:jm,alphatest_fragment:e0,alphatest_pars_fragment:t0,aomap_fragment:n0,aomap_pars_fragment:i0,batching_pars_vertex:s0,batching_vertex:r0,begin_vertex:a0,beginnormal_vertex:o0,bsdfs:l0,iridescence_fragment:c0,bumpmap_pars_fragment:h0,clipping_planes_fragment:u0,clipping_planes_pars_fragment:f0,clipping_planes_pars_vertex:d0,clipping_planes_vertex:p0,color_fragment:m0,color_pars_fragment:g0,color_pars_vertex:_0,color_vertex:x0,common:v0,defaultnormal_vertex:y0,displacementmap_pars_vertex:M0,displacementmap_vertex:S0,emissivemap_fragment:b0,emissivemap_pars_fragment:E0,colorspace_fragment:T0,colorspace_pars_fragment:w0,envmap_fragment:A0,envmap_common_pars_fragment:R0,envmap_pars_fragment:C0,envmap_pars_vertex:I0,envmap_physical_pars_fragment:k0,envmap_vertex:P0,fog_vertex:L0,fog_pars_vertex:D0,fog_fragment:N0,fog_pars_fragment:U0,gradientmap_pars_fragment:F0,lightmap_pars_fragment:O0,lights_lambert_fragment:B0,lights_lambert_pars_fragment:z0,lights_pars_begin:H0,lights_toon_fragment:G0,lights_toon_pars_fragment:V0,lights_phong_fragment:W0,lights_phong_pars_fragment:X0,lights_physical_fragment:q0,lights_physical_pars_fragment:Y0,lights_fragment_begin:Z0,lights_fragment_maps:J0,lights_fragment_end:$0,lightprobes_pars_fragment:K0,logdepthbuf_fragment:Q0,logdepthbuf_pars_fragment:j0,logdepthbuf_pars_vertex:eg,logdepthbuf_vertex:tg,map_fragment:ng,map_pars_fragment:ig,map_particle_fragment:sg,map_particle_pars_fragment:rg,metalnessmap_fragment:ag,metalnessmap_pars_fragment:og,morphinstance_vertex:lg,morphcolor_vertex:cg,morphnormal_vertex:hg,morphtarget_pars_vertex:ug,morphtarget_vertex:fg,normal_fragment_begin:dg,normal_fragment_maps:pg,normal_pars_fragment:mg,normal_pars_vertex:gg,normal_vertex:_g,normalmap_pars_fragment:xg,clearcoat_normal_fragment_begin:vg,clearcoat_normal_fragment_maps:yg,clearcoat_pars_fragment:Mg,iridescence_pars_fragment:Sg,opaque_fragment:bg,packing:Eg,premultiplied_alpha_fragment:Tg,project_vertex:wg,dithering_fragment:Ag,dithering_pars_fragment:Rg,roughnessmap_fragment:Cg,roughnessmap_pars_fragment:Ig,shadowmap_pars_fragment:Pg,shadowmap_pars_vertex:Lg,shadowmap_vertex:Dg,shadowmask_pars_fragment:Ng,skinbase_vertex:Ug,skinning_pars_vertex:Fg,skinning_vertex:Og,skinnormal_vertex:Bg,specularmap_fragment:zg,specularmap_pars_fragment:Hg,tonemapping_fragment:kg,tonemapping_pars_fragment:Gg,transmission_fragment:Vg,transmission_pars_fragment:Wg,uv_pars_fragment:Xg,uv_pars_vertex:qg,uv_vertex:Yg,worldpos_vertex:Zg,background_vert:Jg,background_frag:$g,backgroundCube_vert:Kg,backgroundCube_frag:Qg,cube_vert:jg,cube_frag:e_,depth_vert:t_,depth_frag:n_,distance_vert:i_,distance_frag:s_,equirect_vert:r_,equirect_frag:a_,linedashed_vert:o_,linedashed_frag:l_,meshbasic_vert:c_,meshbasic_frag:h_,meshlambert_vert:u_,meshlambert_frag:f_,meshmatcap_vert:d_,meshmatcap_frag:p_,meshnormal_vert:m_,meshnormal_frag:g_,meshphong_vert:__,meshphong_frag:x_,meshphysical_vert:v_,meshphysical_frag:y_,meshtoon_vert:M_,meshtoon_frag:S_,points_vert:b_,points_frag:E_,shadow_vert:T_,shadow_frag:w_,sprite_vert:A_,sprite_frag:R_},fo=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ca(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yn(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:Xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:es});r.uniforms.tEquirect.value=t;let a=new ot(s,r),o=t.minFilter;return t.minFilter===Vs&&(t.minFilter=Nn),new Nr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},zc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Nr(1,10,null),this._boxMesh=new ot(new yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ts||e.mapping===vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Md(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Md(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Hc(n,e,t){return new fo(n,{minFilter:Vs,generateMipmaps:e,type:xn,colorSpace:ga,depthBuffer:t})}function Hr(n,e,t){return new hn({name:n,uniforms:e,vertexShader:Lt.cube_vert,fragmentShader:t,side:En,blending:es,depthTest:!1,depthWrite:!1})}function Md(n){return Hr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sd(n){return Hr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var C_=256,bd=256,I_=512,hu=class{constructor(e){this._cubeMapGenerator=new zc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(co(6/r),16),C_),o=Math.min(2*a,bd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Hc(a,!1,!1),i.texture.minFilter=Nn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=P_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ts||e.mapping===vs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(co(s),bd),I_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function P_(){return Hr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ye={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Tt}},envmap:{envMap:{value:null},envMapRotation:{value:new Tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Tt},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0},uvTransform:{value:new Tt}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}}},Pi={basic:{uniforms:Ln([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:Ln([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:Ln([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:Ln([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:Ln([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:Ln([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:Ln([Ye.points,Ye.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:Ln([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:Ln([Ye.common,Ye.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:Ln([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:Ln([Ye.sprite,Ye.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new Tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Tt}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distance:{uniforms:Ln([Ye.common,Ye.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distance_vert,fragmentShader:Lt.distance_frag},shadow:{uniforms:Ln([Ye.lights,Ye.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};Pi.physical={uniforms:Ln([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Tt},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Tt},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Tt},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Tt},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Tt},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Tt}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};var Oc={r:0,b:0,g:0},L_=new Wt,Vd=new Tt;Vd.set(-1,0,0,0,1,0,0,0,1);function D_(n,e,t,i,s,r){let a=new Ze(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,m=null;function f(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let g=E.mapping;(g===ts||g===vs||g===eo||g===to)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=_(A):E=e.get(E)}return E}function _(A){let E=A.background,g=p.get(A);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(A,g));let T=A.backgroundBlurriness;if(g.texture!==E||g.version!==E.pmremVersion||g.blurriness!==T){let D=E.image;if(!(D&&(E.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new hu(n)),g.renderTarget=m.fromTexture(E,T,g.renderTarget),g.texture!==E&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),E.addEventListener("dispose",g.onTextureDispose),g.texture=E),g.version=E.pmremVersion,g.blurriness=T}return g.renderTarget.texture}function x(A){let E=!1,g=f(A);g===null?y(a,o):g&&g.isColor&&(y(g,1),E=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(A,E){let g=f(E);g&&g.isCubeTexture?(c===void 0&&(c=new ot(new yn(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:Xs(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(L_.makeRotationFromEuler(E.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vd),c.material.toneMapped=Ut.getTransfer(g.colorSpace)!==Vt,(h!==g||u!==g.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ot(new jt(2,2),new hn({name:"BackgroundMaterial",uniforms:Xs(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ut.getTransfer(g.colorSpace)!==Vt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,d=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function y(A,E){A.getRGB(Oc,su(n)),t.buffers.color.setClear(Oc.r,Oc.g,Oc.b,E,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,E=1){a.set(A),o=E,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,y(a,o)},render:x,addToRenderList:v,dispose:b}}function N_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(O,X,H,Z,$){let ae=!1,Q=u(O,Z,H,X);r!==Q&&(r=Q,c(r.object)),ae=p(O,Z,H,$),ae&&m(O,Z,H,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(ae||a)&&(a=!1,b(O,X,H,Z),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function h(O){return n.deleteVertexArray(O)}function u(O,X,H,Z){let $=Z.wireframe===!0,ae=i[X.id];ae===void 0&&(ae={},i[X.id]=ae);let Q=O.isInstancedMesh===!0?O.id:0,me=ae[Q];me===void 0&&(me={},ae[Q]=me);let ie=me[H.id];ie===void 0&&(ie={},me[H.id]=ie);let de=ie[$];return de===void 0&&(de=d(l()),ie[$]=de),de}function d(O){let X=[],H=[],Z=[];for(let $=0;$<t;$++)X[$]=0,H[$]=0,Z[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:H,attributeDivisors:Z,object:O,attributes:{},index:null}}function p(O,X,H,Z){let $=r.attributes,ae=X.attributes,Q=0,me=H.getAttributes();for(let ie in me)if(me[ie].location>=0){let De=$[ie],Xe=ae[ie];if(Xe===void 0&&(ie==="instanceMatrix"&&O.instanceMatrix&&(Xe=O.instanceMatrix),ie==="instanceColor"&&O.instanceColor&&(Xe=O.instanceColor)),De===void 0||De.attribute!==Xe||Xe&&De.data!==Xe.data)return!0;Q++}return r.attributesNum!==Q||r.index!==Z}function m(O,X,H,Z){let $={},ae=X.attributes,Q=0,me=H.getAttributes();for(let ie in me)if(me[ie].location>=0){let De=ae[ie];De===void 0&&(ie==="instanceMatrix"&&O.instanceMatrix&&(De=O.instanceMatrix),ie==="instanceColor"&&O.instanceColor&&(De=O.instanceColor));let Xe={};Xe.attribute=De,De&&De.data&&(Xe.data=De.data),$[ie]=Xe,Q++}r.attributes=$,r.attributesNum=Q,r.index=Z}function f(){let O=r.newAttributes;for(let X=0,H=O.length;X<H;X++)O[X]=0}function _(O){x(O,0)}function x(O,X){let H=r.newAttributes,Z=r.enabledAttributes,$=r.attributeDivisors;H[O]=1,Z[O]===0&&(n.enableVertexAttribArray(O),Z[O]=1),$[O]!==X&&(n.vertexAttribDivisor(O,X),$[O]=X)}function v(){let O=r.newAttributes,X=r.enabledAttributes;for(let H=0,Z=X.length;H<Z;H++)X[H]!==O[H]&&(n.disableVertexAttribArray(H),X[H]=0)}function y(O,X,H,Z,$,ae,Q){Q===!0?n.vertexAttribIPointer(O,X,H,$,ae):n.vertexAttribPointer(O,X,H,Z,$,ae)}function b(O,X,H,Z){f();let $=Z.attributes,ae=H.getAttributes(),Q=X.defaultAttributeValues;for(let me in ae){let ie=ae[me];if(ie.location>=0){let de=$[me];if(de===void 0&&(me==="instanceMatrix"&&O.instanceMatrix&&(de=O.instanceMatrix),me==="instanceColor"&&O.instanceColor&&(de=O.instanceColor)),de!==void 0){let De=de.normalized,Xe=de.itemSize,ut=e.get(de);if(ut===void 0)continue;let se=ut.buffer,Re=ut.type,Ge=ut.bytesPerElement,ze=Re===n.INT||Re===n.UNSIGNED_INT||de.gpuType===Ql;if(de.isInterleavedBufferAttribute){let oe=de.data,et=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,ct=de.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let ve=0;ve<ie.locationSize;ve++)x(ie.location+ve,oe.meshPerAttribute);O.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ve=0;ve<ie.locationSize;ve++)_(ie.location+ve);n.bindBuffer(n.ARRAY_BUFFER,se);for(let ve=0;ve<ie.locationSize;ve++)y(ie.location+ve,Xe/ie.locationSize,Re,De,et*Ge,(ct+Xe/ie.locationSize*ve)*Ge,ze)}else{if(de.isInstancedBufferAttribute){for(let oe=0;oe<ie.locationSize;oe++)x(ie.location+oe,de.meshPerAttribute);O.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let oe=0;oe<ie.locationSize;oe++)_(ie.location+oe);n.bindBuffer(n.ARRAY_BUFFER,se);for(let oe=0;oe<ie.locationSize;oe++)y(ie.location+oe,Xe/ie.locationSize,Re,De,Xe*Ge,Xe/ie.locationSize*oe*Ge,ze)}}else if(Q!==void 0){let De=Q[me];if(De!==void 0)switch(De.length){case 2:n.vertexAttrib2fv(ie.location,De);break;case 3:n.vertexAttrib3fv(ie.location,De);break;case 4:n.vertexAttrib4fv(ie.location,De);break;default:n.vertexAttrib1fv(ie.location,De)}}}}v()}function A(){D();for(let O in i){let X=i[O];for(let H in X){let Z=X[H];for(let $ in Z){let ae=Z[$];for(let Q in ae)h(ae[Q].object),delete ae[Q];delete Z[$]}}delete i[O]}}function E(O){if(i[O.id]===void 0)return;let X=i[O.id];for(let H in X){let Z=X[H];for(let $ in Z){let ae=Z[$];for(let Q in ae)h(ae[Q].object),delete ae[Q];delete Z[$]}}delete i[O.id]}function g(O){for(let X in i){let H=i[X];for(let Z in H){let $=H[Z];if($[O.id]===void 0)continue;let ae=$[O.id];for(let Q in ae)h(ae[Q].object),delete ae[Q];delete $[O.id]}}}function T(O){for(let X in i){let H=i[X],Z=O.isInstancedMesh===!0?O.id:0,$=H[Z];if($!==void 0){for(let ae in $){let Q=$[ae];for(let me in Q)h(Q[me].object),delete Q[me];delete $[ae]}delete H[Z],Object.keys(H).length===0&&delete i[X]}}}function D(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:g,initAttributes:f,enableAttribute:_,disableUnusedAttributes:v}}function U_(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function F_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==gi&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let T=g===xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==kn&&g!==Fn&&!T&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:f,maxCubemapSize:_,maxAttributes:x,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:A,samples:E}}function O_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new fi,o=new Tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,f=u.clipIntersection,_=u.clipShadows,x=n.get(u);if(!s||m===null||m.length===0||r&&!_)r?h(null):c();else{let v=r?0:i,y=v*4,b=x.clippingState||null;l.value=b,b=h(m,d,y,p);for(let A=0;A!==y;++A)b[A]=t[A];x.clippingState=b,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,m){let f=u!==null?u.length:0,_=null;if(f!==0){if(_=l.value,m!==!0||_===null){let x=p+f*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(_===null||_.length<x)&&(_=new Float32Array(x));for(let y=0,b=p;y!==f;++y,b+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(_,b),_[b+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,_}}var Ed=256,B_=3,z_=20,Wd=256,Xd=16,H_=3,k_=new N,G_=new Ze,zr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=k_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,f=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,f===null&&(e.background=l.getClearColor(G_));let _=new Nr(i,s,h);return _.position.copy(o),_.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,e.background=f,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ed,co(e))}_fromTexture(e,t){e.mapping===ts||e.mapping===vs?this._setSize(e.image.length===0?Ed:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Hc(e,!1,!1),i=Math.log2(e)-B_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Hc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=V_(),this._integrationMaterial=W_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Xd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-H_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Wd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=X_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function V_(){return Hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wd}u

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
	`)}function W_(){return Hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xd}},`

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
	`)}function X_(){return Hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${z_}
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
	`)}function q_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===eo||p===to)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let f=new fo(m.height);return f.fromEquirectangularTexture(n,d),e.set(d,f),d.addEventListener("dispose",c),o(f.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===eo||p===to,f=p===ts||p===vs;if(m||f){let _=t.get(d),x=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new zr(n)),_=m?i.fromEquirectangular(d,_):i.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),_.texture;if(_!==void 0)return _.texture;{let v=d.image;return m&&v&&v.height>0||f&&v&&l(v)?(i===null&&(i=new zr(n)),_=m?i.fromEquirectangular(d):i.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),d.addEventListener("dispose",h),_.texture):null}}}return d}function o(d,p){return p===eo?d.mapping=ts:p===to&&(d.mapping=vs),d}function l(d){let p=0,m=6;for(let f=0;f<m;f++)d[f]!==void 0&&p++;return p===m}function c(d){let p=d.target;p.removeEventListener("dispose",c);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Y_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Mi("WebGLRenderer: "+i+" extension not supported."),s}}}function Z_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let _ in m.attributes)e.remove(m.attributes[_]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let f=r.get(m);f&&(e.remove(f),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,f){return s[f.id]!==void 0||(f.addEventListener("dispose",o),s[f.id]=new WeakRef(f),a.register(f,f.id,f),t.memory.geometries++),f}function h(m){let f=m.attributes;for(let _ in f)e.update(f[_],n.ARRAY_BUFFER)}function u(m){let f=m.index,_=m.attributes.position,x=0;if(_===void 0)return;let v=f!==null?f.count:_.count-1,y=_.count>=65535?Ns:Ds,b=new y(Math.ceil(v/3)*6,1),A=b.array;if(f!==null){let g=f.array;x=f.version;for(let T=0,D=0;T<v;T+=3){let R=g[T+0],O=g[T+1],X=g[T+2];A[D++]=R,A[D++]=O,A[D++]=O,A[D++]=X,A[D++]=X,A[D++]=R}}else{x=_.version;for(let g=0,T=0;g<v;g+=3){let D=g+0,R=g+1,O=g+2;A[T++]=D,A[T++]=R,A[T++]=R,A[T++]=O,A[T++]=O,A[T++]=D}}b.version=x;let E=r.get(m);E&&e.remove(E),r.set(m,b)}function d(m){let f=r.get(m);if(f){let _=m.index;_!==null&&f.version<_.version&&u(m)}else u(m);return r.get(m)}function p(){for(let m in s){let f=s[m].deref();f!==void 0&&l(f)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function J_(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,u*a,p),t.update(d,i,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let f=0;for(let _=0;_<p;_++)f+=d[_];t.update(f,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:mt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function K_(n,e,t){let i=new WeakMap,s=new Qt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let D=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;p===!0&&(y=1),m===!0&&(y=2),f===!0&&(y=3);let b=o.attributes.position.count*y,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let E=new Float32Array(b*A*4*u),g=new ya(E,b,A,u);g.type=Fn,g.needsUpdate=!0;let T=y*4;for(let R=0;R<u;R++){let O=_[R],X=x[R],H=v[R],Z=b*A*4*R;for(let $=0;$<O.count;$++){let ae=$*T;p===!0&&(s.fromBufferAttribute(O,$),E[Z+ae+0]=s.x,E[Z+ae+1]=s.y,E[Z+ae+2]=s.z,E[Z+ae+3]=0),m===!0&&(s.fromBufferAttribute(X,$),E[Z+ae+4]=s.x,E[Z+ae+5]=s.y,E[Z+ae+6]=s.z,E[Z+ae+7]=0),f===!0&&(s.fromBufferAttribute(H,$),E[Z+ae+8]=s.x,E[Z+ae+9]=s.y,E[Z+ae+10]=s.z,E[Z+ae+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new pe(b,A)},i.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let f=0;f<c.length;f++)p+=c[f];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Q_(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var j_={[Za]:"LINEAR_TONE_MAPPING",[Ja]:"REINHARD_TONE_MAPPING",[$a]:"CINEON_TONE_MAPPING",[Ka]:"ACES_FILMIC_TONE_MAPPING",[ja]:"AGX_TONE_MAPPING",[Gs]:"NEUTRAL_TONE_MAPPING",[Qa]:"CUSTOM_TONE_MAPPING"};function ex(n,e,t,i,s,r){let a=new fn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Xt;h.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xt([0,2,0,0,2,0],2));let u=new Ir({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ot(h,u),p=new zs(-1,1,1,-1,0,1),m=null,f=null,_=!1,x,v=null,y=[],b=!1,A=performance.now();this.setSize=function(E,g){a.setSize(E,g),o!==null&&o.setSize(E,g),l!==null&&l.setSize(E,g);for(let T=0;T<y.length;T++){let D=y[T];D.setSize&&D.setSize(E,g)}},this.setEffects=function(E){y=E,b=y.length>0&&y[0].isRenderPass===!0;let g=a.width,T=a.height;y.length>0&&o===null&&(o=new fn(g,T,{type:xn,depthBuffer:!1,stencilBuffer:!1}),l=new fn(g,T,{type:xn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&y.some(R=>R.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Ji(g,T),r===!0&&(c.format=Ci,c.type=Ws)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let R=0;R<y.length;R++){let O=y[R];O.setSize&&O.setSize(g,T),D&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(E,g){if(_||E.toneMapping===Ri&&y.length===0)return!1;if(v=g,g!==null){let T=g.width,D=g.height;(a.width!==T||a.height!==D)&&this.setSize(T,D)}return b===!1&&E.setRenderTarget(a),x=E.toneMapping,E.toneMapping=Ri,!0},this.hasRenderPass=function(){return b},this.end=function(E){E.toneMapping=x,_=!0;let g=performance.now(),T=(g-A)/1e3;A=g;let D=a,R=o;for(let O=0;O<y.length;O++){let X=y[O];X.enabled!==!1&&(X.render(E,R,D,T),X.needsSwap!==!1&&(D=R,R=R===o?l:o))}if(m!==E.outputColorSpace||f!==E.toneMapping){m=E.outputColorSpace,f=E.toneMapping,u.defines={},Ut.getTransfer(m)===Vt&&(u.defines.SRGB_TRANSFER="");let O=j_[f];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,E.setRenderTarget(v),E.render(d,p),v=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var qd=new mn,Yd=new Ji(1,1),Zd=new Ia(1),Jd=new ya,$d=new Al,Kd=new Ca,Td=[],wd=[],Ad=new Float32Array(16),Rd=new Float32Array(9),Cd=new Float32Array(4);function kr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Td[s];if(r===void 0&&(r=new Float32Array(s),Td[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Gc(n,e){let t=wd[e];t===void 0&&(t=new Int32Array(e),wd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function tx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function nx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2fv(this.addr,e),Sn(t,e)}}function ix(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;n.uniform3fv(this.addr,e),Sn(t,e)}}function sx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4fv(this.addr,e),Sn(t,e)}}function rx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,i))return;Cd.set(i),n.uniformMatrix2fv(this.addr,!1,Cd),Sn(t,i)}}function ax(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,i))return;Rd.set(i),n.uniformMatrix3fv(this.addr,!1,Rd),Sn(t,i)}}function ox(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,i))return;Ad.set(i),n.uniformMatrix4fv(this.addr,!1,Ad),Sn(t,i)}}function lx(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function cx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2iv(this.addr,e),Sn(t,e)}}function hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3iv(this.addr,e),Sn(t,e)}}function ux(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4iv(this.addr,e),Sn(t,e)}}function fx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function dx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2uiv(this.addr,e),Sn(t,e)}}function px(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3uiv(this.addr,e),Sn(t,e)}}function mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4uiv(this.addr,e),Sn(t,e)}}function Vc(n){return n.version===0&&(n.compareFunction=Kh,n.needsUpdate=!0),n}function gx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Vc(Yd):r=qd,t.setTexture2D(e||r,s)}function _x(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||$d,s)}function xx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Vc(Zd):r=Kd,t.setTextureCube(e||r,s)}function vx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Jd,s)}function yx(n){switch(n){case 5126:return tx;case 35664:return nx;case 35665:return ix;case 35666:return sx;case 35674:return rx;case 35675:return ax;case 35676:return ox;case 5124:case 35670:return lx;case 35667:case 35671:return cx;case 35668:case 35672:return hx;case 35669:case 35673:return ux;case 5125:return fx;case 36294:return dx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return gx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return vx}}function Mx(n,e){n.uniform1fv(this.addr,e)}function Sx(n,e){let t=kr(e,this.size,2);n.uniform2fv(this.addr,t)}function bx(n,e){let t=kr(e,this.size,3);n.uniform3fv(this.addr,t)}function Ex(n,e){let t=kr(e,this.size,4);n.uniform4fv(this.addr,t)}function Tx(n,e){let t=kr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function wx(n,e){let t=kr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ax(n,e){let t=kr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Rx(n,e){n.uniform1iv(this.addr,e)}function Cx(n,e){n.uniform2iv(this.addr,e)}function Ix(n,e){n.uniform3iv(this.addr,e)}function Px(n,e){n.uniform4iv(this.addr,e)}function Lx(n,e){n.uniform1uiv(this.addr,e)}function Dx(n,e){n.uniform2uiv(this.addr,e)}function Nx(n,e){n.uniform3uiv(this.addr,e)}function Ux(n,e){n.uniform4uiv(this.addr,e)}function Fx(n,e,t){let i=this.cache,s=e.length,r=Gc(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Vc(Yd):a=qd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ox(n,e,t){let i=this.cache,s=e.length,r=Gc(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||$d,r[a])}function Bx(n,e,t){let i=this.cache,s=e.length,r=Gc(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Vc(Zd):a=Kd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function zx(n,e,t){let i=this.cache,s=e.length,r=Gc(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Jd,r[a])}function Hx(n){switch(n){case 5126:return Mx;case 35664:return Sx;case 35665:return bx;case 35666:return Ex;case 35674:return Tx;case 35675:return wx;case 35676:return Ax;case 5124:case 35670:return Rx;case 35667:case 35671:return Cx;case 35668:case 35672:return Ix;case 35669:case 35673:return Px;case 5125:return Lx;case 36294:return Dx;case 36295:return Nx;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return zx}}var uu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=yx(t.type)}},fu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hx(t.type)}},du=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},lu=/(\w+)(\])?(\[|\.)?/g;function Id(n,e){n.seq.push(e),n.map[e.id]=e}function kx(n,e,t){let i=n.name,s=i.length;for(lu.lastIndex=0;;){let r=lu.exec(i),a=lu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Id(t,c===void 0?new uu(o,n,e):new fu(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new du(o),Id(t,u)),t=u}}}var Br=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);kx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Pd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Gx=37297,Vx=0;function Wx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Ld=new Tt;function Xx(n){Ut._getMatrix(Ld,Ut.workingColorSpace,n);let e=`mat3( ${Ld.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(n)){case _a:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return dt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Dd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Wx(n.getShaderSource(e),o)}else return r}function qx(n,e){let t=Xx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Yx={[Za]:"Linear",[Ja]:"Reinhard",[$a]:"Cineon",[Ka]:"ACESFilmic",[ja]:"AgX",[Gs]:"Neutral",[Qa]:"Custom"};function Zx(n,e){let t=Yx[e];return t===void 0?(dt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bc=new N;function Jx(){Ut.getLuminanceCoefficients(Bc);let n=Bc.x.toFixed(4),e=Bc.y.toFixed(4),t=Bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $x(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function Kx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Qx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function uo(n){return n!==""}function Nd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ud(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(n){return n.replace(jx,ev)}function ev(n,e){let t=Lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pu(t)}var tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fd(n){return n.replace(tv,nv)}function nv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Od(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var iv={[Hs]:"SHADOWMAP_TYPE_PCF",[Ur]:"SHADOWMAP_TYPE_VSM"};function sv(n){return iv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rv={[vs]:"ENVMAP_MODE_REFRACTION"};function av(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":rv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ov={[$l]:"ENVMAP_BLENDING_MULTIPLY",[Qf]:"ENVMAP_BLENDING_MIX",[jf]:"ENVMAP_BLENDING_ADD"};function lv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ov[n.combine]||"ENVMAP_BLENDING_NONE"}function cv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=sv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=av(t),u=lv(t),d=$x(t),p=Kx(r),m=s.createProgram(),f,_,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(uo).join(`
`),f.length>0&&(f+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(uo).join(`
`),_.length>0&&(_+=`
`)):(f=[Od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),_=[Od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ri?"#define TONE_MAPPING":"",t.toneMapping!==Ri?Lt.tonemapping_pars_fragment:"",t.toneMapping!==Ri?Zx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,qx("linearToOutputTexel",t.outputColorSpace),Jx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(uo).join(`
`)),a=pu(a),a=Nd(a,t),a=Ud(a,t),o=pu(o),o=Nd(o,t),o=Ud(o,t),a=Fd(a),o=Fd(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,_=["#define varying in",t.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let v=x+f+a,y=x+_+o,b=Pd(s,s.VERTEX_SHADER,v),A=Pd(s,s.FRAGMENT_SHADER,y);s.attachShader(m,b),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(R){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(m)||"",X=s.getShaderInfoLog(b)||"",H=s.getShaderInfoLog(A)||"",Z=O.trim(),$=X.trim(),ae=H.trim(),Q=!0,me=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,b,A);else{let ie=Dd(s,b,"vertex"),de=Dd(s,A,"fragment");mt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+Z+`
`+ie+`
`+de)}else Z!==""?dt("WebGLProgram: Program Info Log:",Z):($===""||ae==="")&&(me=!1);me&&(R.diagnostics={runnable:Q,programLog:Z,vertexShader:{log:$,prefix:f},fragmentShader:{log:ae,prefix:_}})}s.deleteShader(b),s.deleteShader(A),g=new Br(s,m),T=Qx(s,m)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,Gx)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vx++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=A,this}var hv=0,mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new gu(e),t.set(e,i)),i}},gu=class{constructor(e){this.id=hv++,this.code=e,this.usedTimes=0}};function uv(n){return n===ys||n===ao||n===oo}function fv(n,e,t,i,s,r){let a=new Ma,o=new mu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,T,D,R,O,X){let H=R.fog,Z=O.geometry,$=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,ae=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,Q=e.get(g.envMap||$,ae),me=d[g.type],ie=i.precision;g.precision!==null&&(ie=i.getMaxPrecision(g.precision),ie!==g.precision&&dt("WebGLProgram.getParameters:",g.precision,"not supported, using",ie,"instead."));let de=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,De=de!==void 0?de.length:0,Xe=0;Z.morphAttributes.position!==void 0&&(Xe=1),Z.morphAttributes.normal!==void 0&&(Xe=2),Z.morphAttributes.color!==void 0&&(Xe=3);let ut,se,Re,Ge;if(me){let We=Pi[me];ut=We.vertexShader,se=We.fragmentShader}else{ut=g.vertexShader,se=g.fragmentShader;let We=o.getVertexShaderStage(g),Ct=o.getFragmentShaderStage(g);o.update(g,We,Ct),Re=We.id,Ge=Ct.id}let ze=n.getRenderTarget(),oe=n.state.buffers.depth.getReversed(),et=O.isInstancedMesh===!0,ct=O.isBatchedMesh===!0,ve=!!g.map,nt=!!g.matcap,st=!!Q,he=st&&Q.isPMREMTexture===!0,Se=!!g.aoMap,be=!!g.lightMap,He=!!g.bumpMap&&g.wireframe===!1,we=!!g.normalMap,gt=!!g.displacementMap,it=!!g.emissiveMap,Dt=!!g.metalnessMap,Ft=!!g.roughnessMap,kt=g.anisotropy>0,k=g.clearcoat>0,un=g.diffuseRoughness>0,St=g.dispersion>0,Zt=g.retroreflectivity>0,Ce=g.iridescence>0,yt=g.sheen>0,ke=g.transmission>0,qe=kt&&!!g.anisotropyMap,C=k&&!!g.clearcoatMap,w=k&&!!g.clearcoatNormalMap,j=k&&!!g.clearcoatRoughnessMap,ne=un&&!!g.diffuseRoughnessMap,ue=Ce&&!!g.iridescenceMap,Ie=Ce&&!!g.iridescenceThicknessMap,Pe=yt&&!!g.sheenColorMap,le=yt&&!!g.sheenRoughnessMap,ce=!!g.specularMap,Ne=!!g.specularColorMap,Ke=!!g.specularIntensityMap,U=ke&&!!g.transmissionMap,re=ke&&!!g.thicknessMap,xe=!!g.gradientMap,Te=!!g.alphaMap,Ue=g.alphaTest>0,Ve=!!g.alphaHash,ht=!!g.extensions,ge=Ri;g.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(ge=n.toneMapping);let ft=he?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,je={shaderID:me,shaderType:g.type,shaderName:g.name,vertexShader:ut,fragmentShader:se,defines:g.defines,customVertexShaderID:Re,customFragmentShaderID:Ge,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:ie,batching:ct,batchingColor:ct&&O._colorsTexture!==null,instancing:et,instancingColor:et&&O.instanceColor!==null,instancingMorph:et&&O.morphTexture!==null,outputColorSpace:ze===null?n.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:Ut.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ve,matcap:nt,envMap:st,envMapMode:st&&Q.mapping,envMapPMREM:he,envMapMaxLod:he?ft.length-1:null,envMapSize:he?ft[0].width:null,aoMap:Se,lightMap:be,bumpMap:He,normalMap:we,displacementMap:gt,emissiveMap:it,normalMapObjectSpace:we&&g.normalMapType===nd,normalMapTangentSpace:we&&g.normalMapType===lo,packedNormalMap:we&&g.normalMapType===lo&&uv(g.normalMap.format),metalnessMap:Dt,roughnessMap:Ft,anisotropy:kt,anisotropyMap:qe,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:j,diffuseRoughness:un,diffuseRoughnessMap:ne,dispersion:St,retroreflection:Zt,iridescence:Ce,iridescenceMap:ue,iridescenceThicknessMap:Ie,sheen:yt,sheenColorMap:Pe,sheenRoughnessMap:le,specularMap:ce,specularColorMap:Ne,specularIntensityMap:Ke,transmission:ke,transmissionMap:U,thicknessMap:re,gradientMap:xe,opaque:g.transparent===!1&&g.blending===Fr&&g.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ue,alphaHash:Ve,combine:g.combine,mapUv:ve&&p(g.map.channel),aoMapUv:Se&&p(g.aoMap.channel),lightMapUv:be&&p(g.lightMap.channel),bumpMapUv:He&&p(g.bumpMap.channel),normalMapUv:we&&p(g.normalMap.channel),displacementMapUv:gt&&p(g.displacementMap.channel),emissiveMapUv:it&&p(g.emissiveMap.channel),metalnessMapUv:Dt&&p(g.metalnessMap.channel),roughnessMapUv:Ft&&p(g.roughnessMap.channel),anisotropyMapUv:qe&&p(g.anisotropyMap.channel),clearcoatMapUv:C&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:le&&p(g.sheenRoughnessMap.channel),specularMapUv:ce&&p(g.specularMap.channel),specularColorMapUv:Ne&&p(g.specularColorMap.channel),specularIntensityMapUv:Ke&&p(g.specularIntensityMap.channel),transmissionMapUv:U&&p(g.transmissionMap.channel),thicknessMapUv:re&&p(g.thicknessMap.channel),alphaMapUv:Te&&p(g.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(we||kt),vertexNormals:!!Z.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Z.attributes.uv&&(ve||Te),fog:!!H,useFog:g.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||Z.attributes.normal===void 0&&we===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:oe,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:De,morphTextureStride:Xe,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(We=>We.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ge,decodeVideoTexture:ve&&g.map.isVideoTexture===!0&&Ut.getTransfer(g.map.colorSpace)===Vt,decodeVideoTextureEmissive:it&&g.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(g.emissiveMap.colorSpace)===Vt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Yt,flipSided:g.side===En,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ht&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&g.extensions.multiDraw===!0||ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function f(g){let T=[];if(g.shaderID?T.push(g.shaderID):(T.push(g.customVertexShaderID),T.push(g.customFragmentShaderID)),g.defines!==void 0)for(let D in g.defines)T.push(D),T.push(g.defines[D]);return g.isRawShaderMaterial===!1&&(_(T,g),x(T,g)),T.push(g.customProgramCacheKey),T.join()}function _(g,T){g.push(T.precision),g.push(T.outputColorSpace),g.push(T.envMapMode),g.push(T.envMapPMREM),g.push(T.envMapMaxLod),g.push(T.envMapSize),g.push(T.mapUv),g.push(T.alphaMapUv),g.push(T.lightMapUv),g.push(T.aoMapUv),g.push(T.bumpMapUv),g.push(T.normalMapUv),g.push(T.displacementMapUv),g.push(T.emissiveMapUv),g.push(T.metalnessMapUv),g.push(T.roughnessMapUv),g.push(T.anisotropyMapUv),g.push(T.clearcoatMapUv),g.push(T.clearcoatNormalMapUv),g.push(T.clearcoatRoughnessMapUv),g.push(T.diffuseRoughnessMapUv),g.push(T.iridescenceMapUv),g.push(T.iridescenceThicknessMapUv),g.push(T.sheenColorMapUv),g.push(T.sheenRoughnessMapUv),g.push(T.specularMapUv),g.push(T.specularColorMapUv),g.push(T.specularIntensityMapUv),g.push(T.transmissionMapUv),g.push(T.thicknessMapUv),g.push(T.combine),g.push(T.fogExp2),g.push(T.sizeAttenuation),g.push(T.morphTargetsCount),g.push(T.numSunLights),g.push(T.numDirLights),g.push(T.numPointLights),g.push(T.numSpotLights),g.push(T.numSpotLightMaps),g.push(T.numHemiLights),g.push(T.numRectAreaLights),g.push(T.numSunLightShadows),g.push(T.numDirLightShadows),g.push(T.numPointLightShadows),g.push(T.numSpotLightShadows),g.push(T.numSpotLightShadowsWithMaps),g.push(T.numLightProbeGrids),g.push(T.shadowMapType),g.push(T.toneMapping),g.push(T.numClippingPlanes),g.push(T.numClipIntersection),g.push(T.depthPacking)}function x(g,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let T=d[g.type],D;if(T){let R=Pi[T];D=ss.clone(R.uniforms)}else D=g.uniforms;return D}function y(g,T){let D=h.get(T);return D!==void 0?++D.usedTimes:(D=new cv(n,T,g,s),c.push(D),h.set(T,D)),D}function b(g){if(--g.usedTimes===0){let T=c.indexOf(g);c[T]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:E}}function dv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function pv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Bd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function zd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,m,f,_,x){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:p,material:m,materialVariant:a(d),groupOrder:f,renderOrder:d.renderOrder,z:_,group:x},n[e]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=m,v.materialVariant=a(d),v.groupOrder=f,v.renderOrder=d.renderOrder,v.z=_,v.group=x),e++,v}function l(d,p,m,f,_,x,v){v.reversedDepth===!0&&(_=-_);let y=o(d,p,m,f,_,x);m.transmission>0?i.push(y):m.transparent===!0?s.push(y):t.push(y)}function c(d,p,m,f,_,x){let v=o(d,p,m,f,_,x);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,p){t.length>1&&t.sort(d||pv),i.length>1&&i.sort(p||Bd),s.length>1&&s.sort(p||Bd)}function u(){for(let d=e,p=n.length;d<p;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function mv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new zd,n.set(i,[a])):s>=r.length?(a=new zd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function gv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Ze};break;case"SpotLight":t={position:new N,direction:new N,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function _v(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var xv=0;function vv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function yv(n){let e=new gv,t=_v(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Wt,a=new Wt;function o(c){let h=0,u=0,d=0,p=0,m=0,f=0,_=0,x=0,v=0,y=0,b=0,A=0,E=0,g=0,T=0,D=0;c.sort(vv);for(let O=0,X=c.length;O<X;O++){let H=c[O],Z=H.color,$=H.intensity,ae=H.distance,Q=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===ys?Q=H.shadow.map.texture:Q=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)h+=Z.r*$,u+=Z.g*$,d+=Z.b*$;else if(H.isSunLight){let me=e.get(H);if(me.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let ie=H.shadow,de=t.get(H);de.shadowIntensity=ie.intensity,de.shadowBias=ie.bias,de.shadowNormalBias=ie.normalBias,de.shadowRadius=ie.radius,de.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),i.sunShadow[m]=de,i.sunShadowMap[m]=Q;let De=ie.getViewportCount();for(let Xe=0;Xe<De;Xe++)i.sunShadowMatrix[f+Xe]=ie.getMatrix(Xe),i.sunShadowCascade[f+Xe]=ie._cascadeData[Xe];f+=De,m++}i.sun[p]=me,p++}else if(H.isDirectionalLight){let me=e.get(H);if(me.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let ie=H.shadow,de=t.get(H);de.shadowIntensity=ie.intensity,de.shadowBias=ie.bias,de.shadowNormalBias=ie.normalBias,de.shadowRadius=ie.radius,de.shadowMapSize=ie.mapSize,i.directionalShadow[_]=de,i.directionalShadowMap[_]=Q,i.directionalShadowMatrix[_]=H.shadow.matrix,A++}i.directional[_]=me,_++}else if(H.isSpotLight){let me=e.get(H);me.position.setFromMatrixPosition(H.matrixWorld),me.color.copy(Z).multiplyScalar($),me.distance=ae,me.coneCos=Math.cos(H.angle),me.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),me.decay=H.decay,i.spot[v]=me;let ie=H.shadow;if(H.map&&(i.spotLightMap[T]=H.map,T++,ie.updateMatrices(H),H.castShadow&&D++),i.spotLightMatrix[v]=ie.matrix,H.castShadow){let de=t.get(H);de.shadowIntensity=ie.intensity,de.shadowBias=ie.bias,de.shadowNormalBias=ie.normalBias,de.shadowRadius=ie.radius,de.shadowMapSize=ie.mapSize,i.spotShadow[v]=de,i.spotShadowMap[v]=Q,g++}v++}else if(H.isRectAreaLight){let me=e.get(H);me.color.copy(Z).multiplyScalar($),me.halfWidth.set(H.width*.5,0,0),me.halfHeight.set(0,H.height*.5,0),i.rectArea[y]=me,y++}else if(H.isPointLight){let me=e.get(H);if(me.color.copy(H.color).multiplyScalar(H.intensity),me.distance=H.distance,me.decay=H.decay,H.castShadow){let ie=H.shadow,de=t.get(H);de.shadowIntensity=ie.intensity,de.shadowBias=ie.bias,de.shadowNormalBias=ie.normalBias,de.shadowRadius=ie.radius,de.shadowMapSize=ie.mapSize,de.shadowCameraNear=ie.camera.near,de.shadowCameraFar=ie.camera.far,i.pointShadow[x]=de,i.pointShadowMap[x]=Q,i.pointShadowMatrix[x]=H.shadow.matrix,E++}i.point[x]=me,x++}else if(H.isHemisphereLight){let me=e.get(H);me.skyColor.copy(H.color).multiplyScalar($),me.groundColor.copy(H.groundColor).multiplyScalar($),i.hemi[b]=me,b++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ye.LTC_FLOAT_1,i.rectAreaLTC2=Ye.LTC_FLOAT_2):(i.rectAreaLTC1=Ye.LTC_HALF_1,i.rectAreaLTC2=Ye.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==p||R.directionalLength!==_||R.pointLength!==x||R.spotLength!==v||R.rectAreaLength!==y||R.hemiLength!==b||R.numSunShadows!==m||R.numDirectionalShadows!==A||R.numPointShadows!==E||R.numSpotShadows!==g||R.numSpotMaps!==T)&&(i.sun.length=p,i.directional.length=_,i.spot.length=v,i.rectArea.length=y,i.point.length=x,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=f,i.sunShadowCascade.length=f,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+T-D,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=D,R.sunLength=p,R.directionalLength=_,R.pointLength=x,R.spotLength=v,R.rectAreaLength=y,R.hemiLength=b,R.numSunShadows=m,R.numDirectionalShadows=A,R.numPointShadows=E,R.numSpotShadows=g,R.numSpotMaps=T,i.version=xv++)}function l(c,h){let u=0,d=0,p=0,m=0,f=0,_=0,x=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let b=c[v];if(b.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(x),u++}else if(b.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),d++}else if(b.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),m++}else if(b.isRectAreaLight){let A=i.rectArea[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(x),a.identity(),r.copy(b.matrixWorld),r.premultiply(x),a.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),f++}else if(b.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(x),p++}else if(b.isHemisphereLight){let A=i.hemi[_];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(x),_++}}}return{setup:o,setupView:l,state:i}}function Hd(n){let e=new yv(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Mv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Hd(n),e.set(s,[o])):r>=a.length?(o=new Hd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bv=`uniform sampler2D shadow_pass;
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
}`,Ev=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Tv=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],kd=new Wt,ho=new N,cu=new N;function wv(n,e,t){let i=new ds,s=new pe,r=new pe,a=new Qt,o=new Ol,l=new Bl,c={},h=t.maxTextureSize,u={[xs]:En,[En]:xs,[Yt]:Yt},d=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:Sv,fragmentShader:bv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Xt;m.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let f=new ot(m,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hs;let x=this.type;this.render=function(E,g,T){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||E.length===0)return;this.type===Df&&(dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hs);let D=n.getRenderTarget(),R=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),X=n.state;X.setBlending(es),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let H=x!==this.type;H&&g.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach($=>$.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,$=E.length;Z<$;Z++){let ae=E[Z],Q=ae.shadow;if(Q===void 0){dt("WebGLShadowMap:",ae,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let me=Q.getFrameExtents();s.multiply(me),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/me.x),s.x=r.x*me.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/me.y),s.y=r.y*me.y,Q.mapSize.y=r.y));let ie=n.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=ie,Q.map===null||H===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===Ur){if(ae.isPointLight){dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new fn(s.x,s.y,{format:ys,type:xn,minFilter:Nn,magFilter:Nn,generateMipmaps:!1}),Q.map.texture.name=ae.name+".shadowMap",Q.map.depthTexture=new Ji(s.x,s.y,Fn),Q.map.depthTexture.name=ae.name+".shadowMapDepth",Q.map.depthTexture.format=Si,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=cn,Q.map.depthTexture.magFilter=cn}else ae.isPointLight?(Q.map=new fo(s.x),Q.map.depthTexture=new Ia(s.x,mi)):(Q.map=new fn(s.x,s.y),Q.map.depthTexture=new Ji(s.x,s.y,mi)),Q.map.depthTexture.name=ae.name+".shadowMap",Q.map.depthTexture.format=Si,this.type===Hs?(Q.map.depthTexture.compareFunction=ie?$h:Jh,Q.map.depthTexture.minFilter=Nn,Q.map.depthTexture.magFilter=Nn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=cn,Q.map.depthTexture.magFilter=cn);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let de=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();ae.isPointLight!==!0&&Q.updateMatrices(ae,T);let De=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:T.layers;for(let Xe=0;Xe<de;Xe++){let ut=Q.getCamera(Xe);if(ae.isPointLight){let se=Q.camera,Re=Q.matrix,Ge=ae.distance||se.far;Ge!==se.far&&(se.far=Ge,se.updateProjectionMatrix()),ho.setFromMatrixPosition(ae.matrixWorld),se.position.copy(ho),cu.copy(se.position),cu.add(Ev[Xe]),se.up.copy(Tv[Xe]),se.lookAt(cu),se.updateMatrixWorld(),Re.makeTranslation(-ho.x,-ho.y,-ho.z),kd.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(kd,se.coordinateSystem,se.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)n.setRenderTarget(Q.map,Xe),n.clear();else{Xe===0&&(n.setRenderTarget(Q.map),n.clear());let se=Q.getViewport(Xe);a.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),X.viewport(a)}i=Q.getFrustum(Xe),b(g,T,ut,ae,De,this.type)}Q.isPointLightShadow!==!0&&this.type===Ur&&v(Q,T),Q.needsUpdate=!1}x=this.type,_.needsUpdate=!1,n.setRenderTarget(D,R,O)};function v(E,g){let T=e.update(f);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new fn(s.x,s.y,{format:ys,type:xn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(g,null,T,d,f,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(g,null,T,p,f,null)}function y(E,g,T,D){let R=null,O=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(O!==void 0)R=O;else if(R=T.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let X=R.uuid,H=g.uuid,Z=c[X];Z===void 0&&(Z={},c[X]=Z);let $=Z[H];$===void 0&&($=R.clone(),Z[H]=$,g.addEventListener("dispose",A)),R=$}if(R.visible=g.visible,R.wireframe=g.wireframe,D===Ur?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:u[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let X=n.properties.get(R);X.light=T}return R}function b(E,g,T,D,R,O){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&O===Ur)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let Z=e.update(E),$=E.material;if(Array.isArray($)){let ae=Z.groups;for(let Q=0,me=ae.length;Q<me;Q++){let ie=ae[Q],de=$[ie.materialIndex];if(de&&de.visible){let De=y(E,de,D,O);E.onBeforeShadow(n,E,g,T,Z,De,ie),n.renderBufferDirect(T,null,Z,De,E,ie),E.onAfterShadow(n,E,g,T,Z,De,ie)}}}else if($.visible){let ae=y(E,$,D,O);E.onBeforeShadow(n,E,g,T,Z,ae,null),n.renderBufferDirect(T,null,Z,ae,E,null),E.onAfterShadow(n,E,g,T,Z,ae,null)}}let H=E.children;for(let Z=0,$=H.length;Z<$;Z++)b(H[Z],g,T,D,R,O)}function A(E){E.target.removeEventListener("dispose",A);for(let T in c){let D=c[T],R=E.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function Av(n,e){function t(){let U=!1,re=new Qt,xe=null,Te=new Qt(0,0,0,0);return{setMask:function(Ue){xe!==Ue&&!U&&(n.colorMask(Ue,Ue,Ue,Ue),xe=Ue)},setLocked:function(Ue){U=Ue},setClear:function(Ue,Ve,ht,ge,ft){ft===!0&&(Ue*=ge,Ve*=ge,ht*=ge),re.set(Ue,Ve,ht,ge),Te.equals(re)===!1&&(n.clearColor(Ue,Ve,ht,ge),Te.copy(re))},reset:function(){U=!1,xe=null,Te.set(-1,0,0,0)}}}function i(){let U=!1,re=!1,xe=null,Te=null,Ue=null;return{setReversed:function(Ve){if(re!==Ve){let ht=e.get("EXT_clip_control");Ve?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT),re=Ve;let ge=Ue;Ue=null,this.setClear(ge)}},getReversed:function(){return re},setTest:function(Ve){Ve?oe(n.DEPTH_TEST):et(n.DEPTH_TEST)},setMask:function(Ve){xe!==Ve&&!U&&(n.depthMask(Ve),xe=Ve)},setFunc:function(Ve){if(re&&(Ve=fd[Ve]),Te!==Ve){switch(Ve){case gl:n.depthFunc(n.NEVER);break;case _l:n.depthFunc(n.ALWAYS);break;case xl:n.depthFunc(n.LESS);break;case _r:n.depthFunc(n.LEQUAL);break;case vl:n.depthFunc(n.EQUAL);break;case yl:n.depthFunc(n.GEQUAL);break;case Ml:n.depthFunc(n.GREATER);break;case Sl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=Ve}},setLocked:function(Ve){U=Ve},setClear:function(Ve){Ue!==Ve&&(Ue=Ve,re&&(Ve=1-Ve),n.clearDepth(Ve))},reset:function(){U=!1,xe=null,Te=null,Ue=null,re=!1}}}function s(){let U=!1,re=null,xe=null,Te=null,Ue=null,Ve=null,ht=null,ge=null,ft=null;return{setTest:function(je){U||(je?oe(n.STENCIL_TEST):et(n.STENCIL_TEST))},setMask:function(je){re!==je&&!U&&(n.stencilMask(je),re=je)},setFunc:function(je,We,Ct){(xe!==je||Te!==We||Ue!==Ct)&&(n.stencilFunc(je,We,Ct),xe=je,Te=We,Ue=Ct)},setOp:function(je,We,Ct){(Ve!==je||ht!==We||ge!==Ct)&&(n.stencilOp(je,We,Ct),Ve=je,ht=We,ge=Ct)},setLocked:function(je){U=je},setClear:function(je){ft!==je&&(n.clearStencil(je),ft=je)},reset:function(){U=!1,re=null,xe=null,Te=null,Ue=null,Ve=null,ht=null,ge=null,ft=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,m=[],f=null,_=!1,x=null,v=null,y=null,b=null,A=null,E=null,g=null,T=new Ze(0,0,0),D=0,R=!1,O=null,X=null,H=null,Z=null,$=null,ae=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,me=0,ie=n.getParameter(n.VERSION);ie.indexOf("WebGL")!==-1?(me=parseFloat(/^WebGL (\d)/.exec(ie)[1]),Q=me>=1):ie.indexOf("OpenGL ES")!==-1&&(me=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),Q=me>=2);let de=null,De={},Xe=n.getParameter(n.SCISSOR_BOX),ut=n.getParameter(n.VIEWPORT),se=new Qt().fromArray(Xe),Re=new Qt().fromArray(ut);function Ge(U,re,xe,Te){let Ue=new Uint8Array(4),Ve=n.createTexture();n.bindTexture(U,Ve),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ht=0;ht<xe;ht++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,Te,0,n.RGBA,n.UNSIGNED_BYTE,Ue):n.texImage2D(re+ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ue);return Ve}let ze={};ze[n.TEXTURE_2D]=Ge(n.TEXTURE_2D,n.TEXTURE_2D,1),ze[n.TEXTURE_CUBE_MAP]=Ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[n.TEXTURE_2D_ARRAY]=Ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ze[n.TEXTURE_3D]=Ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(n.DEPTH_TEST),a.setFunc(_r),we(!1),gt(Fh),oe(n.CULL_FACE),be(es);function oe(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function et(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function ct(U,re){return U===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===re&&d[n.READ_FRAMEBUFFER]===re?!1:(n.bindFramebuffer(n.FRAMEBUFFER,re),d[n.DRAW_FRAMEBUFFER]=re,d[n.READ_FRAMEBUFFER]=re,!0):d[U]===re?!1:(n.bindFramebuffer(U,re),d[U]=re,!0)}function ve(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),d[U]||null}function nt(U,re){let xe=m,Te=!1;if(U){xe=p.get(re),xe===void 0&&(xe=[],p.set(re,xe));let Ue=U.textures;if(xe.length!==Ue.length||xe[0]!==n.COLOR_ATTACHMENT0){for(let Ve=0,ht=Ue.length;Ve<ht;Ve++)xe[Ve]=n.COLOR_ATTACHMENT0+Ve;xe.length=Ue.length,Te=!0}}else xe[0]!==n.BACK&&(xe[0]=n.BACK,Te=!0);Te&&n.drawBuffers(xe)}function st(U){return f!==U?(n.useProgram(U),f=U,!0):!1}let he={[ks]:n.FUNC_ADD,[Uf]:n.FUNC_SUBTRACT,[Ff]:n.FUNC_REVERSE_SUBTRACT};he[Of]=n.MIN,he[Bf]=n.MAX;let Se={[zf]:n.ZERO,[Hf]:n.ONE,[kf]:n.SRC_COLOR,[zh]:n.SRC_ALPHA,[Yf]:n.SRC_ALPHA_SATURATE,[Xf]:n.DST_COLOR,[Vf]:n.DST_ALPHA,[Gf]:n.ONE_MINUS_SRC_COLOR,[Hh]:n.ONE_MINUS_SRC_ALPHA,[qf]:n.ONE_MINUS_DST_COLOR,[Wf]:n.ONE_MINUS_DST_ALPHA,[Zf]:n.CONSTANT_COLOR,[Jf]:n.ONE_MINUS_CONSTANT_COLOR,[$f]:n.CONSTANT_ALPHA,[Kf]:n.ONE_MINUS_CONSTANT_ALPHA};function be(U,re,xe,Te,Ue,Ve,ht,ge,ft,je){if(U===es){_===!0&&(et(n.BLEND),_=!1);return}if(_===!1&&(oe(n.BLEND),_=!0),U!==Nf){if(U!==x||je!==R){if((v!==ks||A!==ks)&&(n.blendEquation(n.FUNC_ADD),v=ks,A=ks),je)switch(U){case Fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tn:n.blendFunc(n.ONE,n.ONE);break;case Oh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:mt("WebGLState: Invalid blending: ",U);break}else switch(U){case Fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Oh:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bh:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",U);break}y=null,b=null,E=null,g=null,T.set(0,0,0),D=0,x=U,R=je}return}Ue=Ue||re,Ve=Ve||xe,ht=ht||Te,(re!==v||Ue!==A)&&(n.blendEquationSeparate(he[re],he[Ue]),v=re,A=Ue),(xe!==y||Te!==b||Ve!==E||ht!==g)&&(n.blendFuncSeparate(Se[xe],Se[Te],Se[Ve],Se[ht]),y=xe,b=Te,E=Ve,g=ht),(ge.equals(T)===!1||ft!==D)&&(n.blendColor(ge.r,ge.g,ge.b,ft),T.copy(ge),D=ft),x=U,R=!1}function He(U,re){U.side===Yt?et(n.CULL_FACE):oe(n.CULL_FACE);let xe=U.side===En;re&&(xe=!xe),we(xe),U.blending===Fr&&U.transparent===!1?be(es):be(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Te=U.stencilWrite;o.setTest(Te),Te&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Dt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?oe(n.SAMPLE_ALPHA_TO_COVERAGE):et(n.SAMPLE_ALPHA_TO_COVERAGE)}function we(U){O!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),O=U)}function gt(U){U!==Pf?(oe(n.CULL_FACE),U!==X&&(U===Fh?n.cullFace(n.BACK):U===Lf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):et(n.CULL_FACE),X=U}function it(U){U!==H&&(Q&&n.lineWidth(U),H=U)}function Dt(U,re,xe){U?(oe(n.POLYGON_OFFSET_FILL),(Z!==re||$!==xe)&&(Z=re,$=xe,a.getReversed()&&(re=-re,xe=-xe),n.polygonOffset(re,xe))):et(n.POLYGON_OFFSET_FILL)}function Ft(U){U?oe(n.SCISSOR_TEST):et(n.SCISSOR_TEST)}function kt(U){U===void 0&&(U=n.TEXTURE0+ae-1),de!==U&&(n.activeTexture(U),de=U)}function k(U,re,xe){xe===void 0&&(de===null?xe=n.TEXTURE0+ae-1:xe=de);let Te=De[xe];Te===void 0&&(Te={type:void 0,texture:void 0},De[xe]=Te),(Te.type!==U||Te.texture!==re)&&(de!==xe&&(n.activeTexture(xe),de=xe),n.bindTexture(U,re||ze[U]),Te.type=U,Te.texture=re)}function un(){let U=De[de];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function St(){try{n.compressedTexImage2D(...arguments)}catch(U){mt("WebGLState:",U)}}function Zt(){try{n.compressedTexImage3D(...arguments)}catch(U){mt("WebGLState:",U)}}function Ce(){try{n.texSubImage2D(...arguments)}catch(U){mt("WebGLState:",U)}}function yt(){try{n.texSubImage3D(...arguments)}catch(U){mt("WebGLState:",U)}}function ke(){try{n.compressedTexSubImage2D(...arguments)}catch(U){mt("WebGLState:",U)}}function qe(){try{n.compressedTexSubImage3D(...arguments)}catch(U){mt("WebGLState:",U)}}function C(){try{n.texStorage2D(...arguments)}catch(U){mt("WebGLState:",U)}}function w(){try{n.texStorage3D(...arguments)}catch(U){mt("WebGLState:",U)}}function j(){try{n.texImage2D(...arguments)}catch(U){mt("WebGLState:",U)}}function ne(){try{n.texImage3D(...arguments)}catch(U){mt("WebGLState:",U)}}function ue(U){return u[U]!==void 0?u[U]:n.getParameter(U)}function Ie(U,re){u[U]!==re&&(n.pixelStorei(U,re),u[U]=re)}function Pe(U){se.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),se.copy(U))}function le(U){Re.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Re.copy(U))}function ce(U,re){let xe=c.get(re);xe===void 0&&(xe=new WeakMap,c.set(re,xe));let Te=xe.get(U);Te===void 0&&(Te=n.getUniformBlockIndex(re,U.name),n.uniformBlockBinding(re,Te,Te),xe.set(U,Te))}function Ne(U,re,xe){let Ue=c.get(re).get(U);l[Ue]!==xe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ue,xe),l[Ue]=xe)}function Ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},de=null,De={},d={},l={},p=new WeakMap,m=[],f=null,_=!1,x=null,v=null,y=null,b=null,A=null,E=null,g=null,T=new Ze(0,0,0),D=0,R=!1,O=null,X=null,H=null,Z=null,$=null,se.set(0,0,n.canvas.width,n.canvas.height),Re.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:et,bindFramebuffer:ct,getBoundFramebuffer:ve,drawBuffers:nt,useProgram:st,setBlending:be,setMaterial:He,setFlipSided:we,setCullFace:gt,setLineWidth:it,setPolygonOffset:Dt,setScissorTest:Ft,activeTexture:kt,bindTexture:k,unbindTexture:un,compressedTexImage2D:St,compressedTexImage3D:Zt,texImage2D:j,texImage3D:ne,pixelStorei:Ie,getParameter:ue,updateUBOMapping:ce,uniformBlockBinding:Ne,texStorage2D:C,texStorage3D:w,texSubImage2D:Ce,texSubImage3D:yt,compressedTexSubImage2D:ke,compressedTexSubImage3D:qe,scissor:Pe,viewport:le,reset:Ke}}function Rv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,u=new Set,d,p=new WeakMap,m=new Set,f=new FinalizationRegistry(C=>m.delete(C)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,w){return _?new OffscreenCanvas(C,w):xa("canvas")}function v(C,w,j){let ne=1,ue=qe(C);if((ue.width>j||ue.height>j)&&(ne=j/Math.max(ue.width,ue.height)),ne<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Ie=Math.floor(ne*ue.width),Pe=Math.floor(ne*ue.height);d===void 0&&(d=x(Ie,Pe));let le=w?x(Ie,Pe):d;return le.width=Ie,le.height=Pe,le.getContext("2d").drawImage(C,0,0,Ie,Pe),dt("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Ie+"x"+Pe+")."),le}else return"data"in C&&dt("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),C;return C}function y(C){return C.type===Fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function b(C){n.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(C,w,j,ne,ue,Ie=!1){if(C!==null){if(n[C]!==void 0)return n[C];dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Pe;ne&&(Pe=e.get("EXT_texture_norm16"),Pe||dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=w;if(w===n.RED&&(j===n.FLOAT&&(le=n.R32F),j===n.HALF_FLOAT&&(le=n.R16F),j===n.UNSIGNED_BYTE&&(le=n.R8),j===n.UNSIGNED_SHORT&&Pe&&(le=Pe.R16_EXT),j===n.SHORT&&Pe&&(le=Pe.R16_SNORM_EXT)),w===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(le=n.R8UI),j===n.UNSIGNED_SHORT&&(le=n.R16UI),j===n.UNSIGNED_INT&&(le=n.R32UI),j===n.BYTE&&(le=n.R8I),j===n.SHORT&&(le=n.R16I),j===n.INT&&(le=n.R32I)),w===n.RG&&(j===n.FLOAT&&(le=n.RG32F),j===n.HALF_FLOAT&&(le=n.RG16F),j===n.UNSIGNED_BYTE&&(le=n.RG8),j===n.UNSIGNED_SHORT&&Pe&&(le=Pe.RG16_EXT),j===n.SHORT&&Pe&&(le=Pe.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(le=n.RG8UI),j===n.UNSIGNED_SHORT&&(le=n.RG16UI),j===n.UNSIGNED_INT&&(le=n.RG32UI),j===n.BYTE&&(le=n.RG8I),j===n.SHORT&&(le=n.RG16I),j===n.INT&&(le=n.RG32I)),w===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(le=n.RGB8UI),j===n.UNSIGNED_SHORT&&(le=n.RGB16UI),j===n.UNSIGNED_INT&&(le=n.RGB32UI),j===n.BYTE&&(le=n.RGB8I),j===n.SHORT&&(le=n.RGB16I),j===n.INT&&(le=n.RGB32I)),w===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(le=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(le=n.RGBA16UI),j===n.UNSIGNED_INT&&(le=n.RGBA32UI),j===n.BYTE&&(le=n.RGBA8I),j===n.SHORT&&(le=n.RGBA16I),j===n.INT&&(le=n.RGBA32I)),w===n.RGB&&(j===n.UNSIGNED_SHORT&&Pe&&(le=Pe.RGB16_EXT),j===n.SHORT&&Pe&&(le=Pe.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(le=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(le=n.R11F_G11F_B10F)),w===n.RGBA){let ce=Ie?_a:Ut.getTransfer(ue);j===n.FLOAT&&(le=n.RGBA32F),j===n.HALF_FLOAT&&(le=n.RGBA16F),j===n.UNSIGNED_BYTE&&(le=ce===Vt?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&Pe&&(le=Pe.RGBA16_EXT),j===n.SHORT&&Pe&&(le=Pe.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(le=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(le=n.RGB5_A1)}return(le===n.R16F||le===n.R32F||le===n.RG16F||le===n.RG32F||le===n.RGBA16F||le===n.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function g(C,w){let j;return C?w===null||w===mi||w===Ws?j=n.DEPTH24_STENCIL8:w===Fn?j=n.DEPTH32F_STENCIL8:w===Or&&(j=n.DEPTH24_STENCIL8,dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===mi||w===Ws?j=n.DEPTH_COMPONENT24:w===Fn?j=n.DEPTH_COMPONENT32F:w===Or&&(j=n.DEPTH_COMPONENT16),j}function T(C,w){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==cn&&C.minFilter!==Nn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function D(C){let w=new WeakRef(C);i.get(C).__ref=w,m.add(w),f.register(C,w,w)}function R(C){let w=i.get(C).__ref;w!==void 0&&(m.delete(w),f.unregister(w))}function O(C){H(C.target)}function X(C){Z(C.target)}function H(C){C.removeEventListener("dispose",O),R(C),ae(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function Z(C){C.removeEventListener("dispose",X),R(C),me(C)}function $(){for(let C of m){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?Z(w):H(w))}m.clear(),u.clear()}function ae(C){let w=i.get(C);if(w.__webglInit===void 0)return;let j=C.source,ne=p.get(j);if(ne){let ue=ne[w.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&Q(C),Object.keys(ne).length===0&&p.delete(j)}i.remove(C)}function Q(C){let w=i.get(C);n.deleteTexture(w.__webglTexture);let j=C.source,ne=p.get(j);delete ne[w.__cacheKey],a.memory.textures--}function me(C){let w=i.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let j=C.depthTexture;if(j&&j.renderTarget===C&&H(j),C.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(w.__webglFramebuffer[ue]))for(let Ie=0;Ie<w.__webglFramebuffer[ue].length;Ie++)n.deleteFramebuffer(w.__webglFramebuffer[ue][Ie]);else n.deleteFramebuffer(w.__webglFramebuffer[ue]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ue])}else{if(Array.isArray(w.__webglFramebuffer))for(let ue=0;ue<w.__webglFramebuffer.length;ue++)n.deleteFramebuffer(w.__webglFramebuffer[ue]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ue=0;ue<w.__webglColorRenderbuffer.length;ue++)w.__webglColorRenderbuffer[ue]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ue]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ne=C.textures;for(let ue=0,Ie=ne.length;ue<Ie;ue++){let Pe=i.get(ne[ue]);Pe.__webglTexture&&(n.deleteTexture(Pe.__webglTexture),a.memory.textures--),i.remove(ne[ue])}i.remove(C)}let ie=0;function de(){ie=0}function De(){return ie}function Xe(C){ie=C}function ut(){let C=ie;return C>=s.maxTextures&&dt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),ie+=1,C}function se(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function Re(C,w){let j=i.get(C);if(C.isVideoTexture&&yt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&j.__version!==C.version){let ne=C.image;if(ne===null)dt("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)dt("WebGLRenderer: Texture marked for update but image is incomplete");else{be(j,C,w);return}}else C.isExternalTexture&&(j.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+w)}function Ge(C,w){let j=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&j.__version!==C.version){be(j,C,w);return}else C.isExternalTexture&&(j.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+w)}function ze(C,w){let j=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&j.__version!==C.version){be(j,C,w);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+w)}function oe(C,w){let j=i.get(C);if(C.version>0&&j.__version!==C.version){He(j,C,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+w)}let et={[Yi]:n.REPEAT,[yi]:n.CLAMP_TO_EDGE,[bl]:n.MIRRORED_REPEAT},ct={[cn]:n.NEAREST,[Kl]:n.NEAREST_MIPMAP_NEAREST,[Gh]:n.NEAREST_MIPMAP_LINEAR,[Nn]:n.LINEAR,[ed]:n.LINEAR_MIPMAP_NEAREST,[Vs]:n.LINEAR_MIPMAP_LINEAR},ve={[sd]:n.NEVER,[Kh]:n.ALWAYS,[rd]:n.LESS,[Jh]:n.LEQUAL,[ad]:n.EQUAL,[$h]:n.GEQUAL,[od]:n.GREATER,[ld]:n.NOTEQUAL};function nt(C,w){let j=w.magFilter,ne=w.minFilter;if(w.type===Fn&&w.format!==Si&&w.format!==Ci&&e.has("OES_texture_float_linear")===!1&&((j!==cn||ne!==cn&&ne!==Kl)&&Mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=cn,ne=ne!==cn&&ne!==Nn&&w.mipmaps.length>0?Kl:cn),n.texParameteri(C,n.TEXTURE_WRAP_S,et[w.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,et[w.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,et[w.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ct[j]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ct[ne]),w.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ve[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===cn||w.minFilter!==Gh&&w.minFilter!==Vs||w.type===Fn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let ue=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function st(C,w){let j=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",O),D(w));let ne=w.source,ue=p.get(ne);ue===void 0&&(ue={},p.set(ne,ue));let Ie=se(w);if(Ie!==C.__cacheKey){ue[Ie]===void 0&&(ue[Ie]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ue[Ie].usedTimes++;let Pe=ue[C.__cacheKey];Pe!==void 0&&(ue[C.__cacheKey].usedTimes--,Pe.usedTimes===0&&Q(w)),C.__cacheKey=Ie,C.__webglTexture=ue[Ie].texture}return j}function he(C,w,j){return Math.floor(Math.floor(C/j)/w)}function Se(C,w,j,ne){let Ie=C.updateRanges;if(Ie.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,j,ne,w.data);else{Ie.sort((Ke,U)=>Ke.start-U.start);let Pe=0;for(let Ke=1;Ke<Ie.length;Ke++){let U=Ie[Pe],re=Ie[Ke],xe=U.start+U.count,Te=he(re.start,w.width,4),Ue=he(U.start,w.width,4);re.start<=xe+1&&Te===Ue&&he(re.start+re.count-1,w.width,4)===Te?U.count=Math.max(U.count,re.start+re.count-U.start):(++Pe,Ie[Pe]=re)}Ie.length=Pe+1;let le=t.getParameter(n.UNPACK_ROW_LENGTH),ce=t.getParameter(n.UNPACK_SKIP_PIXELS),Ne=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let Ke=0,U=Ie.length;Ke<U;Ke++){let re=Ie[Ke],xe=Math.floor(re.start/4),Te=Math.ceil(re.count/4),Ue=xe%w.width,Ve=Math.floor(xe/w.width),ht=Te,ge=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(n.TEXTURE_2D,0,Ue,Ve,ht,ge,j,ne,w.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,le),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ne)}}function be(C,w,j){let ne=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ne=n.TEXTURE_3D);let ue=st(C,w),Ie=w.source;t.bindTexture(ne,C.__webglTexture,n.TEXTURE0+j);let Pe=i.get(Ie);if(Ie.version!==Pe.__version||ue===!0){if(t.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ge=Ut.getPrimaries(Ut.workingColorSpace),ft=w.colorSpace===ns?null:Ut.getPrimaries(w.colorSpace),je=w.colorSpace===ns||ge===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let ce=v(w.image,!1,s.maxTextureSize);ce=ke(w,ce);let Ne=r.convert(w.format,w.colorSpace),Ke=r.convert(w.type),U=E(w.internalFormat,Ne,Ke,w.normalized,w.colorSpace,w.isVideoTexture);nt(ne,w);let re,xe=w.mipmaps,Te=w.isVideoTexture!==!0,Ue=Pe.__version===void 0||ue===!0,Ve=Ie.dataReady,ht=T(w,ce);if(w.isDepthTexture)U=g(w.format===Ci,w.type),Ue&&(Te?t.texStorage2D(n.TEXTURE_2D,1,U,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,U,ce.width,ce.height,0,Ne,Ke,null));else if(w.isDataTexture)if(xe.length>0){Te&&Ue&&t.texStorage2D(n.TEXTURE_2D,ht,U,xe[0].width,xe[0].height);for(let ge=0,ft=xe.length;ge<ft;ge++)re=xe[ge],Te?Ve&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,re.width,re.height,Ne,Ke,re.data):t.texImage2D(n.TEXTURE_2D,ge,U,re.width,re.height,0,Ne,Ke,re.data);w.generateMipmaps=!1}else Te?(Ue&&t.texStorage2D(n.TEXTURE_2D,ht,U,ce.width,ce.height),Ve&&Se(w,ce,Ne,Ke)):t.texImage2D(n.TEXTURE_2D,0,U,ce.width,ce.height,0,Ne,Ke,ce.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Te&&Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ht,U,xe[0].width,xe[0].height,ce.depth);for(let ge=0,ft=xe.length;ge<ft;ge++)if(re=xe[ge],w.format!==gi)if(Ne!==null)if(Te){if(Ve)if(w.layerUpdates.size>0){let je=ou(re.width,re.height,w.format,w.type);for(let We of w.layerUpdates){let Ct=re.data.subarray(We*je/re.data.BYTES_PER_ELEMENT,(We+1)*je/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,We,re.width,re.height,1,Ne,Ct)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,re.width,re.height,ce.depth,Ne,re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ge,U,re.width,re.height,ce.depth,0,re.data,0,0);else dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,re.width,re.height,ce.depth,Ne,Ke,re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ge,U,re.width,re.height,ce.depth,0,Ne,Ke,re.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Te&&Ue&&t.texStorage2D(n.TEXTURE_2D,ht,U,xe[0].width,xe[0].height);for(let ge=0,ft=xe.length;ge<ft;ge++)re=xe[ge],w.format!==gi?Ne!==null?Te?Ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,ge,0,0,re.width,re.height,Ne,re.data):t.compressedTexImage2D(n.TEXTURE_2D,ge,U,re.width,re.height,0,re.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Ve&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,re.width,re.height,Ne,Ke,re.data):t.texImage2D(n.TEXTURE_2D,ge,U,re.width,re.height,0,Ne,Ke,re.data)}else if(w.isDataArrayTexture)if(Te){if(Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ht,U,ce.width,ce.height,ce.depth),Ve)if(w.layerUpdates.size>0){let ge=ou(ce.width,ce.height,w.format,w.type);for(let ft of w.layerUpdates){let je=ce.data.subarray(ft*ge/ce.data.BYTES_PER_ELEMENT,(ft+1)*ge/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ft,ce.width,ce.height,1,Ne,Ke,je)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ne,Ke,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,U,ce.width,ce.height,ce.depth,0,Ne,Ke,ce.data);else if(w.isData3DTexture)Te?(Ue&&t.texStorage3D(n.TEXTURE_3D,ht,U,ce.width,ce.height,ce.depth),Ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ne,Ke,ce.data)):t.texImage3D(n.TEXTURE_3D,0,U,ce.width,ce.height,ce.depth,0,Ne,Ke,ce.data);else if(w.isFramebufferTexture){if(Ue)if(Te)t.texStorage2D(n.TEXTURE_2D,ht,U,ce.width,ce.height);else{let ge=ce.width,ft=ce.height;for(let je=0;je<ht;je++)t.texImage2D(n.TEXTURE_2D,je,U,ge,ft,0,Ne,Ke,null),ge>>=1,ft>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ge=n.canvas;if(ge.getAttribute("content")!=="drawable"&&ge.setAttribute("content","drawable"),ce.hasAttribute("drawable")||ce.setAttribute("drawable",""),ce.parentNode!==ge){ge.appendChild(ce),u.add(w),ge.onpaint=Ct=>{let rn=Ct.changedElements;for(let vn of u)rn.includes(vn.image)&&(vn.needsUpdate=!0)},ge.requestPaint();return}let ft;try{ft=ge.getElementImageDefaultSize(ce)}catch(Ct){if(Ct.name!=="InvalidStateError")throw Ct;ge.requestPaint();return}let je=Math.ceil(ft.width),We=Math.ceil(ft.height);if(je===0||We===0)return;(Ue||C.__width!==je||C.__height!==We)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,je,We,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=je,C.__height=We),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ce,{width:je,height:We}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xe.length>0){if(Te&&Ue){let ge=qe(xe[0]);t.texStorage2D(n.TEXTURE_2D,ht,U,ge.width,ge.height)}for(let ge=0,ft=xe.length;ge<ft;ge++)re=xe[ge],Te?Ve&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,Ne,Ke,re):t.texImage2D(n.TEXTURE_2D,ge,U,Ne,Ke,re);w.generateMipmaps=!1}else if(Te){if(Ue){let ge=qe(ce);t.texStorage2D(n.TEXTURE_2D,ht,U,ge.width,ge.height)}Ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ne,Ke,ce)}else t.texImage2D(n.TEXTURE_2D,0,U,Ne,Ke,ce);y(w)&&w.mipmapsAutoUpdate===!0&&b(ne),Pe.__version=Ie.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function He(C,w,j){if(w.image.length!==6)return;let ne=st(C,w),ue=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+j);let Ie=i.get(ue);if(ue.version!==Ie.__version||ne===!0){t.activeTexture(n.TEXTURE0+j);let Pe=Ut.getPrimaries(Ut.workingColorSpace),le=w.colorSpace===ns?null:Ut.getPrimaries(w.colorSpace),ce=w.colorSpace===ns||Pe===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Ne=w.isCompressedTexture||w.image[0].isCompressedTexture,Ke=w.image[0]&&w.image[0].isDataTexture,U=[];for(let We=0;We<6;We++)!Ne&&!Ke?U[We]=v(w.image[We],!0,s.maxCubemapSize):U[We]=Ke?w.image[We].image:w.image[We],U[We]=ke(w,U[We]);let re=U[0],xe=r.convert(w.format,w.colorSpace),Te=r.convert(w.type),Ue=E(w.internalFormat,xe,Te,w.normalized,w.colorSpace),Ve=w.isVideoTexture!==!0,ht=Ie.__version===void 0||ne===!0,ge=ue.dataReady,ft=T(w,re);nt(n.TEXTURE_CUBE_MAP,w);let je;if(w.isDepthTexture){if(Ue=g(w.format===Ci,w.type),ht)if(Ve)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ue,re.width,re.height);else for(let We=0;We<6;We++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Ue,re.width,re.height,0,xe,Te,null)}else if(Ne){Ve&&ht&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ft,Ue,re.width,re.height);for(let We=0;We<6;We++){je=U[We].mipmaps;for(let Ct=0;Ct<je.length;Ct++){let rn=je[Ct];w.format!==gi?xe!==null?Ve?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+We,Ct,0,0,rn.width,rn.height,xe,rn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+We,Ct,Ue,rn.width,rn.height,0,rn.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+We,Ct,0,0,rn.width,rn.height,xe,Te,rn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+We,Ct,Ue,rn.width,rn.height,0,xe,Te,rn.data)}}}else{if(je=w.mipmaps,Ve&&ht){je.length>0&&ft++;let We=qe(U[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ft,Ue,We.width,We.height)}for(let We=0;We<6;We++)if(Ke){Ve?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,U[We].width,U[We].height,xe,Te,U[We].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Ue,U[We].width,U[We].height,0,xe,Te,U[We].data);for(let Ct=0;Ct<je.length;Ct++){let vn=je[Ct].image[We].image;Ve?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+We,Ct+1,0,0,vn.width,vn.height,xe,Te,vn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+We,Ct+1,Ue,vn.width,vn.height,0,xe,Te,vn.data)}}else{Ve?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,xe,Te,U[We]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Ue,xe,Te,U[We]);for(let Ct=0;Ct<je.length;Ct++){let rn=je[Ct];Ve?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+We,Ct+1,0,0,xe,Te,rn.image[We]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+We,Ct+1,Ue,xe,Te,rn.image[We])}}}y(w)&&w.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),Ie.__version=ue.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function we(C,w,j,ne,ue,Ie){let Pe=r.convert(j.format,j.colorSpace),le=r.convert(j.type),ce=E(j.internalFormat,Pe,le,j.normalized,j.colorSpace),Ne=i.get(w),Ke=i.get(j);if(Ke.__renderTarget=w,!Ne.__hasExternalTextures){let U=Math.max(1,w.width>>Ie),re=Math.max(1,w.height>>Ie);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,Ie,ce,U,re,w.depth,0,Pe,le,null):t.texImage2D(ue,Ie,ce,U,re,0,Pe,le,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),Ce(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,ue,Ke.__webglTexture,0,Zt(w)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,ue,Ke.__webglTexture,Ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(C,w,j){if(n.bindRenderbuffer(n.RENDERBUFFER,C),w.depthBuffer){let ne=w.depthTexture,ue=ne&&ne.isDepthTexture?ne.type:null,Ie=g(w.stencilBuffer,ue),Pe=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ce(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Zt(w),Ie,w.width,w.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt(w),Ie,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,C)}else{let ne=w.textures;for(let ue=0;ue<ne.length;ue++){let Ie=ne[ue],Pe=r.convert(Ie.format,Ie.colorSpace),le=r.convert(Ie.type),ce=E(Ie.internalFormat,Pe,le,Ie.normalized,Ie.colorSpace);Ce(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Zt(w),ce,w.width,w.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt(w),ce,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ce,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function it(C,w,j){let ne=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=i.get(w.depthTexture);ue.__renderTarget=w;let Ie=ne?w.depthTexture.image[0]:w.depthTexture.image;(!ue.__webglTexture||Ie.width!==w.width||Ie.height!==w.height)&&(Ie.width=w.width,Ie.height=w.height,w.depthTexture.needsUpdate=!0),ne?oe(w.depthTexture,0):Re(w.depthTexture,0);let Pe=ue.__webglTexture,le=Zt(w),ce=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,Ne=w.depthTexture.format===Ci?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Si)Ce(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ne,ce,Pe,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,Ne,ce,Pe,0);else if(w.depthTexture.format===Ci)Ce(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ne,ce,Pe,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,Ne,ce,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Dt(C){let w=i.get(C),j=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let ne=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ne){let ue=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ne.removeEventListener("dispose",ue)};ne.addEventListener("dispose",ue),w.__depthDisposeCallback=ue}w.__boundDepthTexture=ne}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(j)for(let ne=0;ne<6;ne++)it(w.__webglFramebuffer[ne],C,ne);else C.texture.mipmaps.length>0?it(w.__webglFramebuffer[0],C,0):it(w.__webglFramebuffer,C,0);else if(j){w.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ne]),w.__webglDepthbuffer[ne]===void 0)w.__webglDepthbuffer[ne]=n.createRenderbuffer(),gt(w.__webglDepthbuffer[ne],C,!1);else{let ue=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=w.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,Ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Ie)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),gt(w.__webglDepthbuffer,C,!1);else{let ue=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Ie)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(C,w,j){let ne=i.get(C);w!==void 0&&we(ne.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&Dt(C)}function kt(C){let w=C.texture,j=i.get(C),ne=i.get(w);C.addEventListener("dispose",X),D(C);let ue=C.textures,Ie=C.isWebGLCubeRenderTarget===!0,Pe=ue.length>1;if(Pe||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=w.version,a.memory.textures++),Ie){j.__webglFramebuffer=[];for(let le=0;le<6;le++)if(w.mipmaps.length>0){j.__webglFramebuffer[le]=[];for(let ce=0;ce<w.mipmaps.length;ce++)j.__webglFramebuffer[le][ce]=n.createFramebuffer()}else j.__webglFramebuffer[le]=n.createFramebuffer()}else{if(w.mipmaps.length>0){j.__webglFramebuffer=[];for(let le=0;le<w.mipmaps.length;le++)j.__webglFramebuffer[le]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let le=0,ce=ue.length;le<ce;le++){let Ne=i.get(ue[le]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&Ce(C)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let le=0;le<ue.length;le++){let ce=ue[le];j.__webglColorRenderbuffer[le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[le]);let Ne=r.convert(ce.format,ce.colorSpace),Ke=r.convert(ce.type),U=E(ce.internalFormat,Ne,Ke,ce.normalized,ce.colorSpace,C.isXRRenderTarget===!0),re=Zt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,U,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,j.__webglColorRenderbuffer[le])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),gt(j.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ie){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),nt(n.TEXTURE_CUBE_MAP,w);for(let le=0;le<6;le++)if(w.mipmaps.length>0)for(let ce=0;ce<w.mipmaps.length;ce++)we(j.__webglFramebuffer[le][ce],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,ce);else we(j.__webglFramebuffer[le],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);y(w)?b(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let le=0,ce=ue.length;le<ce;le++){let Ne=ue[le],Ke=i.get(Ne),U=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(U=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(U,Ke.__webglTexture),nt(U,Ne),we(j.__webglFramebuffer,C,Ne,n.COLOR_ATTACHMENT0+le,U,0),y(Ne)&&b(U)}t.unbindTexture()}else{let le=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(le=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,ne.__webglTexture),nt(le,w),w.mipmaps.length>0)for(let ce=0;ce<w.mipmaps.length;ce++)we(j.__webglFramebuffer[ce],C,w,n.COLOR_ATTACHMENT0,le,ce);else we(j.__webglFramebuffer,C,w,n.COLOR_ATTACHMENT0,le,0);y(w)?b(le):w.mipmaps.length>0&&n.texParameteri(le,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Dt(C)}function k(C){let w=C.textures;for(let j=0,ne=w.length;j<ne;j++){let ue=w[j];if(y(ue)&&ue.mipmapsAutoUpdate===!0){let Ie=A(C),Pe=i.get(ue).__webglTexture;t.bindTexture(Ie,Pe),b(Ie),t.unbindTexture()}}}let un=[];function St(C){if(C.samples>0){if(Ce(C)===!1){let w=C.textures,j=C.width,ne=C.height,ue=n.COLOR_BUFFER_BIT,Ie=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(C),le=w.length>1;if(le)for(let Ne=0;Ne<w.length;Ne++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ne=0;Ne<w.length;Ne++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ne]);let Ke=i.get(w[Ne]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ke,0)}n.blitFramebuffer(0,0,j,ne,0,0,j,ne,ue,n.NEAREST),l===!0&&(un.length=0,un.push(n.COLOR_ATTACHMENT0+Ne),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&un.push(Ie),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,un))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),le)for(let Ne=0;Ne<w.length;Ne++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ne]);let Ke=i.get(w[Ne]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,Ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Zt(C){return Math.min(s.maxSamples,C.samples)}function Ce(C){let w=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function yt(C){let w=a.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function ke(C,w){let j=C.colorSpace,ne=C.format,ue=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||j!==ga&&j!==ns&&(Ut.getTransfer(j)===Vt?(ne!==gi||ue!==kn)&&dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",j)),w}function qe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ut,this.resetTextureUnits=de,this.getTextureUnits=De,this.setTextureUnits=Xe,this.setTexture2D=Re,this.setTexture2DArray=Ge,this.setTexture3D=ze,this.setTextureCube=oe,this.rebindTextures=Ft,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Ce,this.dispose=$}function Cv(n,e){function t(i,s=ns){let r,a=Ut.getTransfer(s);if(i===kn)return n.UNSIGNED_BYTE;if(i===jl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ec)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vh)return n.BYTE;if(i===Wh)return n.SHORT;if(i===Or)return n.UNSIGNED_SHORT;if(i===Ql)return n.INT;if(i===mi)return n.UNSIGNED_INT;if(i===Fn)return n.FLOAT;if(i===xn)return n.HALF_FLOAT;if(i===Yh)return n.ALPHA;if(i===Zh)return n.RGB;if(i===gi)return n.RGBA;if(i===Si)return n.DEPTH_COMPONENT;if(i===Ci)return n.DEPTH_STENCIL;if(i===tc)return n.RED;if(i===nc)return n.RED_INTEGER;if(i===ys)return n.RG;if(i===ic)return n.RG_INTEGER;if(i===sc)return n.RGBA_INTEGER;if(i===no||i===io||i===so||i===ro)if(a===Vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rc||i===ac||i===oc||i===lc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cc||i===hc||i===uc||i===fc||i===dc||i===ao||i===pc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===cc||i===hc)return a===Vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===uc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===fc)return r.COMPRESSED_R11_EAC;if(i===dc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ao)return r.COMPRESSED_RG11_EAC;if(i===pc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===mc||i===gc||i===_c||i===xc||i===vc||i===yc||i===Mc||i===Sc||i===bc||i===Ec||i===Tc||i===wc||i===Ac||i===Rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===mc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_c)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ec)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ac)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cc||i===Ic||i===Pc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Cc)return a===Vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lc||i===Dc||i===oo||i===Nc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Lc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ws?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pv=`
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

}`,_u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new hn({vertexShader:Iv,fragmentShader:Pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new jt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xu=class extends bi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,f=typeof XRWebGLBinding<"u",_=new _u,x={},v=t.getContextAttributes(),y=null,b=null,A=[],E=[],g=new pe,T=null,D=null,R=new An;R.viewport=new Qt;let O=new An;O.viewport=new Qt;let X=[R,O],H=new Jl,Z=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let Re=A[se];return Re===void 0&&(Re=new Sr,A[se]=Re),Re.getTargetRaySpace()},this.getControllerGrip=function(se){let Re=A[se];return Re===void 0&&(Re=new Sr,A[se]=Re),Re.getGripSpace()},this.getHand=function(se){let Re=A[se];return Re===void 0&&(Re=new Sr,A[se]=Re),Re.getHandSpace()};function ae(se){let Re=E.indexOf(se.inputSource);if(Re===-1)return;let Ge=A[Re];Ge!==void 0&&(Ge.update(se.inputSource,se.frame,c||a),Ge.dispatchEvent({type:se.type,data:se.inputSource}))}function Q(){s.removeEventListener("select",ae),s.removeEventListener("selectstart",ae),s.removeEventListener("selectend",ae),s.removeEventListener("squeeze",ae),s.removeEventListener("squeezestart",ae),s.removeEventListener("squeezeend",ae),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",me);for(let se=0;se<A.length;se++){let Re=E[se];Re!==null&&(E[se]=null,A[se].disconnect(Re))}Z=null,$=null,_.reset();for(let se in x)delete x[se];if(e.setRenderTarget(y),p=null,d=null,u=null,s=null,b=null,ut.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(g.width,g.height,!1),D!==null){let se=D.camera;se.fov=D.fov,se.zoom=D.zoom,se.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,i.isPresenting===!0&&dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){o=se,i.isPresenting===!0&&dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(se){c=se},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&f&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",ae),s.addEventListener("selectstart",ae),s.addEventListener("selectend",ae),s.addEventListener("squeeze",ae),s.addEventListener("squeezestart",ae),s.addEventListener("squeezeend",ae),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",me),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(g),f&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ge=null,ze=null,oe=null;v.depth&&(oe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ge=v.stencil?Ci:Si,ze=v.stencil?Ws:mi);let et={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(et),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new fn(d.textureWidth,d.textureHeight,{format:gi,type:kn,depthTexture:new Ji(d.textureWidth,d.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Ge),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ge={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ge),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new fn(p.framebufferWidth,p.framebufferHeight,{format:gi,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ut.setContext(s),ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function me(se){for(let Re=0;Re<se.removed.length;Re++){let Ge=se.removed[Re],ze=E.indexOf(Ge);ze>=0&&(E[ze]=null,A[ze].disconnect(Ge))}for(let Re=0;Re<se.added.length;Re++){let Ge=se.added[Re],ze=E.indexOf(Ge);if(ze===-1){for(let et=0;et<A.length;et++)if(et>=E.length){E.push(Ge),ze=et;break}else if(E[et]===null){E[et]=Ge,ze=et;break}if(ze===-1)break}let oe=A[ze];oe&&oe.connect(Ge)}}function ie(se,Re){Re===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(Re.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let Re=se.near,Ge=se.far;_.texture!==null&&(_.depthNear>0&&(Re=_.depthNear),_.depthFar>0&&(Ge=_.depthFar)),H.near=O.near=R.near=Re,H.far=O.far=R.far=Ge,(Z!==H.near||$!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),Z=H.near,$=H.far),H.layers.mask=se.layers.mask|6,R.layers.mask=H.layers.mask&-5,O.layers.mask=H.layers.mask&-3;let ze=se.parent,oe=H.cameras;ie(H,ze);for(let et=0;et<oe.length;et++)ie(oe[et],ze);H.projectionMatrix.copy(R.projectionMatrix),H.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&se.isPerspectiveCamera&&(D={camera:se,fov:se.fov,zoom:se.zoom}),de(se,H,ze)};function de(se,Re,Ge){Ge===null?se.matrix.copy(Re.matrixWorld):(se.matrix.copy(Ge.matrixWorld),se.matrix.invert(),se.matrix.multiply(Re.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(Re.projectionMatrix),se.projectionMatrixInverse.copy(Re.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=yr*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(se){l=se,d!==null&&(d.fixedFoveation=se),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=se)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(H)},this.getCameraTexture=function(se){return x[se]};let De=null;function Xe(se,Re){if(h=Re.getViewerPose(c||a),m=Re,h!==null){let Ge=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let ze=!1;Ge.length!==H.cameras.length&&(H.cameras.length=0,ze=!0);for(let ve=0;ve<Ge.length;ve++){let nt=Ge[ve],st=null;if(p!==null)st=p.getViewport(nt);else{let Se=u.getViewSubImage(d,nt);st=Se.viewport,ve===0&&(e.setRenderTargetTextures(b,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(b))}let he=X[ve];he===void 0&&(he=new An,he.layers.enable(ve),he.viewport=new Qt,X[ve]=he),he.matrix.fromArray(nt.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(nt.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(st.x,st.y,st.width,st.height),ve===0&&(H.matrix.copy(he.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),ze===!0&&H.cameras.push(he)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){u=i.getBinding();let ve=u.getDepthInformation(Ge[0]);ve&&ve.isValid&&ve.texture&&_.init(ve,s.renderState)}if(oe&&oe.includes("camera-access")&&f){e.state.unbindTexture(),u=i.getBinding();for(let ve=0;ve<Ge.length;ve++){let nt=Ge[ve].camera;if(nt){let st=x[nt];st||(st=new Pa,x[nt]=st);let he=u.getCameraImage(nt);st.sourceTexture=he}}}}for(let Ge=0;Ge<A.length;Ge++){let ze=E[Ge],oe=A[Ge];ze!==null&&oe!==void 0&&oe.update(ze,Re,c||a)}De&&De(se,Re),Re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Re}),m=null}let ut=new Gd;ut.setAnimationLoop(Xe),this.setAnimationLoop=function(se){De=se},this.dispose=function(){}}},Lv=new Wt,Qd=new Tt;Qd.set(-1,0,0,0,1,0,0,0,1);function Dv(n,e){function t(_,x){_.matrixAutoUpdate===!0&&_.updateMatrix(),x.value.copy(_.matrix)}function i(_,x){x.color.getRGB(_.fogColor.value,su(n)),x.isFog?(_.fogNear.value=x.near,_.fogFar.value=x.far):x.isFogExp2&&(_.fogDensity.value=x.density)}function s(_,x,v,y,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(_,x):x.isMeshLambertMaterial?(r(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(_,x),u(_,x)):x.isMeshPhongMaterial?(r(_,x),h(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(_,x),d(_,x),x.isMeshPhysicalMaterial&&p(_,x,b)):x.isMeshMatcapMaterial?(r(_,x),m(_,x)):x.isMeshDepthMaterial?r(_,x):x.isMeshDistanceMaterial?(r(_,x),f(_,x)):x.isMeshNormalMaterial?r(_,x):x.isLineBasicMaterial?(a(_,x),x.isLineDashedMaterial&&o(_,x)):x.isPointsMaterial?l(_,x,v,y):x.isSpriteMaterial?c(_,x):x.isShadowMaterial?(_.color.value.copy(x.color),_.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(_,x){_.opacity.value=x.opacity,x.color&&_.diffuse.value.copy(x.color),x.emissive&&_.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(_.map.value=x.map,t(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,t(x.alphaMap,_.alphaMapTransform)),x.bumpMap&&(_.bumpMap.value=x.bumpMap,t(x.bumpMap,_.bumpMapTransform),_.bumpScale.value=x.bumpScale,x.side===En&&(_.bumpScale.value*=-1)),x.normalMap&&(_.normalMap.value=x.normalMap,t(x.normalMap,_.normalMapTransform),_.normalScale.value.copy(x.normalScale),x.side===En&&_.normalScale.value.negate()),x.displacementMap&&(_.displacementMap.value=x.displacementMap,t(x.displacementMap,_.displacementMapTransform),_.displacementScale.value=x.displacementScale,_.displacementBias.value=x.displacementBias),x.emissiveMap&&(_.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,_.emissiveMapTransform)),x.specularMap&&(_.specularMap.value=x.specularMap,t(x.specularMap,_.specularMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest);let v=e.get(x),y=v.envMap,b=v.envMapRotation;y&&(_.envMap.value=y,_.envMapRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Qd),_.reflectivity.value=x.reflectivity,_.ior.value=x.ior,_.refractionRatio.value=x.refractionRatio),x.lightMap&&(_.lightMap.value=x.lightMap,_.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,_.lightMapTransform)),x.aoMap&&(_.aoMap.value=x.aoMap,_.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,_.aoMapTransform))}function a(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,x.map&&(_.map.value=x.map,t(x.map,_.mapTransform))}function o(_,x){_.dashSize.value=x.dashSize,_.totalSize.value=x.dashSize+x.gapSize,_.scale.value=x.scale}function l(_,x,v,y){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.size.value=x.size*v,_.scale.value=y*.5,x.map&&(_.map.value=x.map,t(x.map,_.uvTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,t(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function c(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.rotation.value=x.rotation,x.map&&(_.map.value=x.map,t(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,t(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function h(_,x){_.specular.value.copy(x.specular),_.shininess.value=Math.max(x.shininess,1e-4)}function u(_,x){x.gradientMap&&(_.gradientMap.value=x.gradientMap)}function d(_,x){_.metalness.value=x.metalness,x.metalnessMap&&(_.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,_.metalnessMapTransform)),_.roughness.value=x.roughness,x.roughnessMap&&(_.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,_.roughnessMapTransform)),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)}function p(_,x,v){_.ior.value=x.ior,x.diffuseRoughness>0&&(_.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),x.sheen>0&&(_.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),_.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(_.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,_.sheenColorMapTransform)),x.sheenRoughnessMap&&(_.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,_.sheenRoughnessMapTransform))),x.clearcoat>0&&(_.clearcoat.value=x.clearcoat,_.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(_.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,_.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(_.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===En&&_.clearcoatNormalScale.value.negate())),x.dispersion>0&&(_.dispersion.value=x.dispersion),x.retroreflectivity>0&&(_.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(_.iridescence.value=x.iridescence,_.iridescenceIOR.value=x.iridescenceIOR,_.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(_.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,_.iridescenceMapTransform)),x.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),x.transmission>0&&(_.transmission.value=x.transmission,_.transmissionSamplerMap.value=v.texture,_.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(_.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,_.transmissionMapTransform)),_.thickness.value=x.thickness,x.thicknessMap&&(_.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=x.attenuationDistance,_.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(_.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(_.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=x.specularIntensity,_.specularColor.value.copy(x.specularColor),x.specularColorMap&&(_.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,_.specularColorMapTransform)),x.specularIntensityMap&&(_.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,_.specularIntensityMapTransform))}function m(_,x){x.matcap&&(_.matcap.value=x.matcap)}function f(_,x){let v=e.get(x).light;_.referencePosition.value.setFromMatrixPosition(v.matrixWorld),_.nearDistance.value=v.shadow.camera.near,_.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Nv(n,e,t,i){let s={},r={};function a(v,y){let b=y.program;i.uniformBlockBinding(v,b,s[v.id])}function o(v,y){let b=s[v.id];b===void 0&&(m(v),b=l(v),s[v.id]=b,v.addEventListener("dispose",_));let A=y.program;i.updateUBOMapping(v,A);let E=e.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){let y=n.createBuffer(),b=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,b,A),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(v){let y=s[v.id],b=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,g=b.length;E<g;E++){let T=b[E];if(Array.isArray(T))for(let D=0,R=T.length;D<R;D++)h(T[D],E,D,A);else h(T,E,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,y,b,A){if(d(v,y,b,A)===!0){let E=v.__offset,g=v.value;if(Array.isArray(g)){let T=0;for(let D=0;D<g.length;D++){let R=g[D],O=f(R,!0);u(R,v.__data,T),T+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,v.__data)}}function u(v,y,b){typeof v=="number"||typeof v=="boolean"?y[b]=v:v.isMatrix3?(y[b]=v.elements[0],y[b+1]=v.elements[1],y[b+2]=v.elements[2],y[b+3]=0,y[b+4]=v.elements[3],y[b+5]=v.elements[4],y[b+6]=v.elements[5],y[b+7]=0,y[b+8]=v.elements[6],y[b+9]=v.elements[7],y[b+10]=v.elements[8],y[b+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-b),b):v.toArray(y,b)}function d(v,y,b,A){let E=v.value,g=y+"_"+b;if(Array.isArray(E)){A[g]===void 0&&(A[g]=[]);let T=A[g],D=!1;for(let R=0;R<E.length;R++)p(E[R],T,R)===!0&&(D=!0);return D}return p(E,A,g)}function p(v,y,b){if(y[b]===void 0)return typeof v=="number"||typeof v=="boolean"?y[b]=v:ArrayBuffer.isView(v)?y[b]=v.slice():y[b]=v.clone(),!0;{let A=y[b];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return y[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function m(v){let y=v.uniforms,b=0,A=16;for(let g=0,T=y.length;g<T;g++){let D=Array.isArray(y[g])?y[g]:[y[g]];for(let R=0,O=D.length;R<O;R++){let X=D[R],H=Array.isArray(X.value)?X.value:[X.value],Z=Array.isArray(y[g])||Array.isArray(X.value),$=b;for(let Q=0,me=H.length;Q<me;Q++){let ie=H[Q],de=f(ie,Z),De=b%A,Xe=De%de.boundary,ut=De+Xe;b+=Xe,ut!==0&&A-ut<de.storage&&(b+=A-ut),Q===0&&($=b),b+=de.storage}let ae=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new ae((b-$)/Float32Array.BYTES_PER_ELEMENT),X.__offset=$}}let E=b%A;return E>0&&(b+=A-E),v.__size=b,v.__cache={},this}function f(v,y){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):dt("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function _(v){let y=v.target;y.removeEventListener("dispose",_),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function x(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:x}}var Uv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function Fv(){return Ii===null&&(Ii=new wa(Uv,16,16,ys,xn),Ii.name="DFG_LUT",Ii.minFilter=Nn,Ii.magFilter=Nn,Ii.wrapS=yi,Ii.wrapT=yi,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var kc=class{constructor(e={}){let{canvas:t=cd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=kn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let f=p,_=new Set([sc,ic,nc]),x=new Set([kn,mi,Or,Ws,jl,ec]),v=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,E=null,g=[],T=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,O=!1,X=null,H=null,Z=null,$=null;this._outputColorSpace=an;let ae=0,Q=0,me=null,ie=-1,de=null,De=new Qt,Xe=new Qt,ut=null,se=new Ze(0),Re=0,Ge=t.width,ze=t.height,oe=1,et=null,ct=null,ve=new Qt(0,0,Ge,ze),nt=new Qt(0,0,Ge,ze),st=!1,he=new ds,Se=new Rl,be=!1,He=!1,we=new Wt,gt=new N,it=new Qt,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ft=!1;function kt(){return me===null?oe:1}let k=i;function un(M,P){return t.getContext(M,P)}let St,Zt,Ce,yt,ke,qe,C,w,j,ne,ue,Ie,Pe,le,ce,Ne,Ke,U,re,xe,Te,Ue,Ve;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ft,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",We,!1),k===null){let P="webgl2";if(k=un(P,M),k===null)throw un(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ht()}catch(M){throw t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",We,!1),mt("WebGLRenderer: "+M.message),M}function ht(){St=new Y_(k),St.init(),Te=new Cv(k,St),Zt=new F_(k,St,e,Te),Ce=new Av(k,St),Zt.reversedDepthBuffer&&d&&Ce.buffers.depth.setReversed(!0),H=k.createFramebuffer(),Z=k.createFramebuffer(),$=k.createFramebuffer(),yt=new $_(k),ke=new dv,qe=new Rv(k,St,Ce,ke,Zt,Te,yt),C=new q_(R),w=new Jm(k),Ue=new N_(k,w),j=new Z_(k,w,yt,Ue),ne=new Q_(k,j,w,Ue,yt),U=new K_(k,Zt,qe),ce=new O_(ke),ue=new fv(R,C,St,Zt,Ue,ce),Ie=new Dv(R,ke),Pe=new mv,le=new Mv(St),Ke=new D_(R,C,Ce,ne,m,l),Ne=new wv(R,ne,Zt),Ve=new Nv(k,yt,Zt,Ce),re=new U_(k,St,yt),xe=new J_(k,St,yt),yt.programs=ue.programs,R.capabilities=Zt,R.extensions=St,R.properties=ke,R.renderLists=Pe,R.shadowMap=Ne,R.state=Ce,R.info=yt}f!==kn&&(D=new ex(f,t.width,t.height,o,s,r));let ge=new xu(R,k);this.xr=ge,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let M=St.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=St.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(M){M===void 0||M===oe||(oe=M,this.setSize(Ge,ze,!1))},this.getSize=function(M){return M.set(Ge,ze)},this.setSize=function(M,P,V=!0){if(ge.isPresenting){dt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ge=M,ze=P,t.width=Math.floor(M*oe),t.height=Math.floor(P*oe),V===!0&&(t.style.width=M+"px",t.style.height=P+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,M,P)},this.getDrawingBufferSize=function(M){return M.set(Ge*oe,ze*oe).floor()},this.setDrawingBufferSize=function(M,P,V){Ge=M,ze=P,oe=V,t.width=Math.floor(M*V),t.height=Math.floor(P*V),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,M,P)},this.setEffects=function(M){if(f===kn){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let P=0;P<M.length;P++)if(M[P].isOutputPass===!0){dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(De)},this.getViewport=function(M){return M.copy(ve)},this.setViewport=function(M,P,V,q){M.isVector4?ve.set(M.x,M.y,M.z,M.w):ve.set(M,P,V,q),Ce.viewport(De.copy(ve).multiplyScalar(kt()).round())},this.getScissor=function(M){return M.copy(nt)},this.setScissor=function(M,P,V,q){M.isVector4?nt.set(M.x,M.y,M.z,M.w):nt.set(M,P,V,q),Ce.scissor(Xe.copy(nt).multiplyScalar(kt()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(M){Ce.setScissorTest(st=M)},this.setOpaqueSort=function(M){et=M},this.setTransparentSort=function(M){ct=M},this.getClearColor=function(M){return M.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(M=!0,P=!0,V=!0){let q=0;if(M){let K=!1;if(me!==null){let ye=me.texture.format;K=_.has(ye)}if(K){let ye=me.texture.type,$e=x.has(ye),Me=Ke.getClearColor(),Oe=Ke.getClearAlpha(),Qe=Me.r,rt=Me.g,z=Me.b;$e?(v[0]=Qe,v[1]=rt,v[2]=z,v[3]=Oe,k.clearBufferuiv(k.COLOR,0,v)):(y[0]=Qe,y[1]=rt,y[2]=z,y[3]=Oe,k.clearBufferiv(k.COLOR,0,y))}else q|=k.COLOR_BUFFER_BIT}P&&(q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),X=M},this.dispose=function(){t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",We,!1),D!==null&&D.dispose(),Ke.dispose(),Pe.dispose(),le.dispose(),qe.dispose(),ke.dispose(),C.dispose(),ne.dispose(),j.dispose(),Ue.dispose(),Ve.dispose(),ue.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Do),ge.removeEventListener("sessionend",Qr),_i.stop()};function ft(M){M.preventDefault(),va("WebGLRenderer: Context Lost."),O=!0}function je(){va("WebGLRenderer: Context Restored."),O=!1;let M=yt.autoReset,P=Ne.enabled,V=Ne.autoUpdate,q=Ne.needsUpdate,K=Ne.type;ht(),yt.autoReset=M,Ne.enabled=P,Ne.autoUpdate=V,Ne.needsUpdate=q,Ne.type=K}function We(M){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ct(M){let P=M.target;P.removeEventListener("dispose",Ct),rn(P)}function rn(M){vn(M),ke.remove(M)}function vn(M){let P=ke.get(M).programs;P!==void 0&&(P.forEach(function(V){ue.releaseProgram(V)}),(M.isShaderMaterial||M.isNodeMaterial)&&ue.releaseShaderCache(M))}this.renderBufferDirect=function(M,P,V,q,K,ye){P===null&&(P=Dt);let $e=K.isMesh&&K.matrixWorld.determinantAffine()<0,Me=J(M,P,V,q,K);Ce.setMaterial(q,$e);let Oe=V.index,Qe=1;if(q.wireframe===!0){if(Oe=j.getWireframeAttribute(V),Oe===void 0)return;Qe=2}let rt=V.drawRange,z=V.attributes.position,W=rt.start*Qe,ee=(rt.start+rt.count)*Qe;ye!==null&&(W=Math.max(W,ye.start*Qe),ee=Math.min(ee,(ye.start+ye.count)*Qe)),Oe!==null?(W=Math.max(W,0),ee=Math.min(ee,Oe.count)):z!=null&&(W=Math.max(W,0),ee=Math.min(ee,z.count));let Ee=ee-W;if(Ee<0||Ee===1/0)return;Ue.setup(K,q,Me,V,Oe);let Fe,Be=re;if(Oe!==null&&(Fe=w.get(Oe),Be=xe,Be.setIndex(Fe)),K.isMesh)q.wireframe===!0?(Ce.setLineWidth(q.wireframeLinewidth*kt()),Be.setMode(k.LINES)):Be.setMode(k.TRIANGLES);else if(K.isLine){let tt=q.linewidth;tt===void 0&&(tt=1),Ce.setLineWidth(tt*kt()),K.isLineSegments?Be.setMode(k.LINES):K.isLineLoop?Be.setMode(k.LINE_LOOP):Be.setMode(k.LINE_STRIP)}else K.isPoints?Be.setMode(k.POINTS):K.isSprite&&Be.setMode(k.TRIANGLES);if(K.isBatchedMesh)if(St.get("WEBGL_multi_draw"))Be.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let tt=K._multiDrawStarts,_e=K._multiDrawCounts,_t=K._multiDrawCount,vt=Oe?w.get(Oe).bytesPerElement:1,$t=ke.get(q).currentProgram.getUniforms();for(let Kt=0;Kt<_t;Kt++)$t.setValue(k,"_gl_DrawID",Kt),Be.render(tt[Kt]/vt,_e[Kt])}else if(K.isInstancedMesh)Be.renderInstances(W,Ee,K.count);else if(V.isInstancedBufferGeometry){let tt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,_e=Math.min(V.instanceCount,tt);Be.renderInstances(W,Ee,_e)}else Be.render(W,Ee)};function Kr(M,P,V,q){X!==null&&M.isNodeMaterial&&X.setObject(q,M),be===!0&&ce.setState(M,V,!1),M.transparent===!0&&M.side===Yt&&M.forceSinglePass===!1?(M.side=En,M.needsUpdate=!0,Y(M,P,q),M.side=xs,M.needsUpdate=!0,Y(M,P,q),M.side=Yt):Y(M,P,q)}this.compile=function(M,P,V=null){V===null&&(V=M),X!==null&&X.renderStart(M,P,V),E=le.get(V),E.init(P),T.push(E),V.traverseVisible(function(K){K.isLight&&K.layers.test(P.layers)&&(E.pushLight(K),K.castShadow&&E.pushShadow(K))}),M!==V&&M.traverseVisible(function(K){K.isLight&&K.layers.test(P.layers)&&(E.pushLight(K),K.castShadow&&E.pushShadow(K))}),E.setupLights(),X!==null&&X.updateLights(E.state.lightsArray),He=this.localClippingEnabled,be=ce.init(this.clippingPlanes,He),be===!0&&ce.setGlobalState(this.clippingPlanes,P),X!==null&&Ne.render(E.state.shadowsArray,V,P);let q=new Set;return M.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let ye=K.material;if(ye)if(Array.isArray(ye))for(let $e=0;$e<ye.length;$e++){let Me=ye[$e];Kr(Me,V,P,K),q.add(Me)}else Kr(ye,V,P,K),q.add(ye)}),E=T.pop(),X!==null&&X.renderEnd(),q},this.compileAsync=function(M,P,V=null){let q=this.compile(M,P,V);return new Promise(K=>{function ye(){if(q.forEach(function($e){let Oe=ke.get($e).currentProgram;(Oe===void 0||Oe.isReady())&&q.delete($e)}),q.size===0){K(M);return}setTimeout(ye,10)}St.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Ks=null;function Kc(M){Ks&&Ks(M)}function Do(){_i.stop()}function Qr(){_i.start()}let _i=new Gd;_i.setAnimationLoop(Kc),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(M){Ks=M,ge.setAnimationLoop(M),M===null?_i.stop():_i.start()},ge.addEventListener("sessionstart",Do),ge.addEventListener("sessionend",Qr),this.render=function(M,P){if(P!==void 0&&P.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;X!==null&&X.renderStart(M,P);let V=ge.enabled===!0&&ge.isPresenting===!0,q=D!==null&&(me===null||V)&&D.begin(R,me);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(P),P=ge.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,P,me),E=le.get(M,T.length),E.init(P),E.state.textureUnits=qe.getTextureUnits(),T.push(E),we.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Se.setFromArrayCamera(P):he.setFromProjectionMatrix(we,ti,P.reversedDepth),He=this.localClippingEnabled,be=ce.init(this.clippingPlanes,He),A=Pe.get(M,g.length),A.init(),g.push(A),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){let $e=R.xr.getDepthSensingMesh();$e!==null&&jr($e,P,-1/0,R.sortObjects)}jr(M,P,0,R.sortObjects),A.finish(),X!==null&&X.updateLights(E.state.lightsArray),R.sortObjects===!0&&A.sort(et,ct),Ft=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,Ft&&Ke.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),be===!0&&ce.beginShadows();let K=E.state.shadowsArray;if(Ne.render(K,M,P),be===!0&&ce.endShadows(),(q&&D.hasRenderPass())===!1){let $e=A.opaque,Me=A.transmissive;if(E.setupLights(),P.isArrayCamera){let Oe=P.cameras;if(Me.length>0)for(let Qe=0,rt=Oe.length;Qe<rt;Qe++){let z=Oe[Qe];S($e,Me,M,z)}Ft&&Ke.render(M);for(let Qe=0,rt=Oe.length;Qe<rt;Qe++){let z=Oe[Qe];No(A,M,z,z.viewport)}}else Me.length>0&&S($e,Me,M,P),Ft&&Ke.render(M),No(A,M,P)}me!==null&&Q===0&&(qe.updateMultisampleRenderTarget(me),qe.updateRenderTargetMipmap(me)),q&&D.end(R),M.isScene===!0&&M.onAfterRender(R,M,P),Ue.resetDefaultState(),ie=-1,de=null,T.pop(),T.length>0?(E=T[T.length-1],qe.setTextureUnits(E.state.textureUnits),be===!0&&ce.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,X!==null&&X.renderEnd()};function jr(M,P,V,q){if(M.visible===!1)return;if(M.layers.test(P.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(P);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){let $e=P.isArrayCamera?Se:he;if(!M.frustumCulled||M.intersectsFrustum($e)){q&&it.setFromMatrixPosition(M.matrixWorld).applyMatrix4(we);let Me=ne.update(M),Oe=M.material;Oe.visible&&A.push(M,Me,Oe,V,it.z,null,P)}}else if(M.isMesh||M.isLine||M.isPoints){let $e=P.isArrayCamera?Se:he;if(!M.frustumCulled||M.intersectsFrustum($e)){let Me=ne.update(M),Oe=M.material;if(q&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),it.copy(M.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),it.copy(Me.boundingSphere.center)),it.applyMatrix4(M.matrixWorld).applyMatrix4(we)),Array.isArray(Oe)){let Qe=Me.groups;for(let rt=0,z=Qe.length;rt<z;rt++){let W=Qe[rt],ee=Oe[W.materialIndex];ee&&ee.visible&&A.push(M,Me,ee,V,it.z,W,P)}}else Oe.visible&&A.push(M,Me,Oe,V,it.z,null,P)}}}let ye=M.children;for(let $e=0,Me=ye.length;$e<Me;$e++)jr(ye[$e],P,V,q)}function No(M,P,V,q){let{opaque:K,transmissive:ye,transparent:$e}=M;E.setupLightsView(V),be===!0&&ce.setGlobalState(R.clippingPlanes,V),q&&Ce.viewport(De.copy(q)),K.length>0&&I(K,P,V),ye.length>0&&I(ye,P,V),$e.length>0&&I($e,P,V),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function S(M,P,V,q){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[q.id]===void 0){let W=St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[q.id]=new fn(1,1,{generateMipmaps:!0,type:W?xn:kn,minFilter:Vs,samples:Math.max(4,Zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ut.workingColorSpace})}let ye=E.state.transmissionRenderTarget[q.id],$e=q.viewport||De;ye.setSize($e.z*R.transmissionResolutionScale,$e.w*R.transmissionResolutionScale);let Me=R.getRenderTarget(),Oe=R.getActiveCubeFace(),Qe=R.getActiveMipmapLevel();R.setRenderTarget(ye),R.getClearColor(se),Re=R.getClearAlpha(),Re<1&&R.setClearColor(16777215,.5),R.clear(),Ft&&Ke.render(V);let rt=R.toneMapping;R.toneMapping=Ri;let z=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),E.setupLightsView(q),be===!0&&ce.setGlobalState(R.clippingPlanes,q),I(M,V,q),qe.updateMultisampleRenderTarget(ye),qe.updateRenderTargetMipmap(ye),St.has("WEBGL_multisampled_render_to_texture")===!1){let W=!1;for(let ee=0,Ee=P.length;ee<Ee;ee++){let Fe=P[ee],{object:Be,geometry:tt,material:_e,group:_t}=Fe;if(_e.side===Yt&&Be.layers.test(q.layers)){let vt=_e.side;_e.side=En,_e.needsUpdate=!0,L(Be,V,q,tt,_e,_t),_e.side=vt,_e.needsUpdate=!0,W=!0}}W===!0&&(qe.updateMultisampleRenderTarget(ye),qe.updateRenderTargetMipmap(ye))}R.setRenderTarget(Me,Oe,Qe),R.setClearColor(se,Re),z!==void 0&&(q.viewport=z),R.toneMapping=rt}function I(M,P,V){let q=P.isScene===!0?P.overrideMaterial:null;for(let K=0,ye=M.length;K<ye;K++){let $e=M[K],{object:Me,geometry:Oe,group:Qe}=$e,rt=$e.material;rt.allowOverride===!0&&q!==null&&(rt=q),Me.layers.test(V.layers)&&L(Me,P,V,Oe,rt,Qe)}}function L(M,P,V,q,K,ye){X!==null&&K.isNodeMaterial&&X.setObject(M,K),M.onBeforeRender(R,P,V,q,K,ye),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),K.onBeforeRender(R,P,V,q,M,ye),K.transparent===!0&&K.side===Yt&&K.forceSinglePass===!1?(K.side=En,K.needsUpdate=!0,R.renderBufferDirect(V,P,q,K,M,ye),K.side=xs,K.needsUpdate=!0,R.renderBufferDirect(V,P,q,K,M,ye),K.side=Yt):R.renderBufferDirect(V,P,q,K,M,ye),M.onAfterRender(R,P,V,q,K,ye)}function F(M){let P=0;for(let V of M)V.texture!==null&&P++;return P}function Y(M,P,V){P.isScene!==!0&&(P=Dt);let q=ke.get(M),K=E.state.lights,ye=E.state.shadowsArray,$e=K.state.version,Me=ue.getParameters(M,K.state,ye,P,V,E.state.lightProbeGridArray),Oe=ue.getProgramCacheKey(Me),Qe=q.programs;q.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?P.environment:null,q.fog=P.fog;let rt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;q.envMap=C.get(M.envMap||q.environment,rt),q.envMapRotation=q.environment!==null&&M.envMap===null?P.environmentRotation:M.envMapRotation,Qe===void 0&&(M.addEventListener("dispose",Ct),Qe=new Map,q.programs=Qe,q.programVariants=new Map);let z=Qe.get(Oe);if(z!==void 0){if(q.currentProgram===z&&q.lightsStateVersion===$e)return te(M,Me),z}else Me.uniforms=ue.getUniforms(M),X!==null&&M.isNodeMaterial&&X.build(M,V,Me),M.onBeforeCompile(Me,R),z=ue.acquireProgram(Me,Oe),Qe.set(Oe,z),q.uniforms=Me.uniforms;let W=q.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(W.clippingPlanes=ce.uniform),te(M,Me),q.needsLights=Le(M),q.lightsStateVersion=$e,q.needsLights&&(W.ambientLightColor.value=K.state.ambient,W.sunLights.value=K.state.sun,W.sunLightShadows.value=K.state.sunShadow,W.directionalLights.value=K.state.directional,W.directionalLightShadows.value=K.state.directionalShadow,W.spotLights.value=K.state.spot,W.spotLightShadows.value=K.state.spotShadow,W.rectAreaLights.value=K.state.rectArea,W.ltc_1.value=K.state.rectAreaLTC1,W.ltc_2.value=K.state.rectAreaLTC2,W.pointLights.value=K.state.point,W.pointLightShadows.value=K.state.pointShadow,W.hemisphereLights.value=K.state.hemi,W.sunShadowMatrix.value=K.state.sunShadowMatrix,W.sunShadowCascade.value=K.state.sunShadowCascade,W.directionalShadowMatrix.value=K.state.directionalShadowMatrix,W.spotLightMatrix.value=K.state.spotLightMatrix,W.spotLightMap.value=K.state.spotLightMap,W.pointShadowMatrix.value=K.state.pointShadowMatrix),q.numLightProbeGrids=F(E.state.lightProbeGridArray),q.currentProgram=z,q.uniformsList=null,z}function B(M,P,V,q,K){let ye=ke.get(M),$e=ye.currentProgram.id+","+q+","+K,Me=ye.programVariants.get($e);return Me===void 0?(Me=Y(M,P,V),ye.programVariants.set($e,Me)):(ye.currentProgram=Me,ye.uniformsList=null,ye.outputColorSpace=q,ye.toneMapping=K),Me}function G(M){if(M.uniformsList===null){let P=M.currentProgram.getUniforms();M.uniformsList=Br.seqWithValue(P.seq,M.uniforms)}return M.uniformsList}function te(M,P){let V=ke.get(M);V.outputColorSpace=P.outputColorSpace,V.batching=P.batching,V.batchingColor=P.batchingColor,V.instancing=P.instancing,V.instancingColor=P.instancingColor,V.instancingMorph=P.instancingMorph,V.skinning=P.skinning,V.morphTargets=P.morphTargets,V.morphNormals=P.morphNormals,V.morphColors=P.morphColors,V.morphTargetsCount=P.morphTargetsCount,V.numClippingPlanes=P.numClippingPlanes,V.numIntersection=P.numClipIntersection,V.vertexAlphas=P.vertexAlphas,V.vertexTangents=P.vertexTangents,V.toneMapping=P.toneMapping}function J(M,P,V,q,K){P.isScene!==!0&&(P=Dt),qe.resetTextureUnits();let ye=P.fog,$e=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?P.environment:null,Me=me===null?R.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Ut.workingColorSpace,Oe=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Qe=C.get(q.envMap||$e,Oe),rt=q.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,z=!!V.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),W=!!V.morphAttributes.position,ee=!!V.morphAttributes.normal,Ee=!!V.morphAttributes.color,Fe=Ri;q.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(Fe=R.toneMapping);let Be=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,tt=Be!==void 0?Be.length:0,_e=ke.get(q),_t=E.state.lights;if(be===!0&&(He===!0||M!==de)){let Nt=M===de&&q.id===ie;ce.setState(q,M,Nt)}let vt=!1,$t=!1;q.version===_e.__version?_e.needsLights&&_e.lightsStateVersion!==_t.state.version||K.isBatchedMesh&&_e.batching===!1||!K.isBatchedMesh&&_e.batching===!0||K.isBatchedMesh&&_e.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&_e.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&_e.instancing===!1||!K.isInstancedMesh&&_e.instancing===!0||K.isSkinnedMesh&&_e.skinning===!1||!K.isSkinnedMesh&&_e.skinning===!0||K.isInstancedMesh&&_e.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&_e.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&_e.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&_e.instancingMorph===!1&&K.morphTexture!==null||_e.envMap!==Qe||q.fog===!0&&_e.fog!==ye||_e.numClippingPlanes!==void 0&&(_e.numClippingPlanes!==ce.numPlanes||_e.numIntersection!==ce.numIntersection)||_e.vertexAlphas!==rt||_e.vertexTangents!==z||_e.morphTargets!==W||_e.morphNormals!==ee||_e.morphColors!==Ee||_e.morphTargetsCount!==tt||_e.numLightProbeGrids!==F(E.state.lightProbeGridArray)?vt=!0:(_e.outputColorSpace!==Me||_e.toneMapping!==Fe)&&($t=!0):(vt=!0,_e.__version=q.version);let Kt=_e.currentProgram;(vt===!0||$t===!0)&&(Kt=$t===!0?B(q,P,K,Me,Fe):Y(q,P,K),X&&q.isNodeMaterial&&X.onUpdateProgram(q,Kt,_e));let zn=!1,At=!1,It=!1,pt=Kt.getUniforms(),Rt=_e.uniforms;if(Ce.useProgram(Kt.program)&&(zn=!0,At=!0,It=!0),q.id!==ie&&(ie=q.id,At=!0),zn||de!==M){Ce.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),pt.setValue(k,"projectionMatrix",M.projectionMatrix),pt.setValue(k,"viewMatrix",M.matrixWorldInverse);let Ot=pt.map.cameraPosition;Ot!==void 0&&Ot.setValue(k,gt.setFromMatrixPosition(M.matrixWorld)),Zt.logarithmicDepthBuffer&&pt.setValue(k,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&pt.setValue(k,"isOrthographic",M.isOrthographicCamera===!0),de!==M&&(de=M,At=!0,It=!0)}if(_e.needsLights&&(_t.state.sunShadowMap.length>0&&pt.setValue(k,"sunShadowMap",_t.state.sunShadowMap,qe),_t.state.directionalShadowMap.length>0&&pt.setValue(k,"directionalShadowMap",_t.state.directionalShadowMap,qe),_t.state.spotShadowMap.length>0&&pt.setValue(k,"spotShadowMap",_t.state.spotShadowMap,qe),_t.state.pointShadowMap.length>0&&pt.setValue(k,"pointShadowMap",_t.state.pointShadowMap,qe)),K.isSkinnedMesh){pt.setOptional(k,K,"bindMatrix"),pt.setOptional(k,K,"bindMatrixInverse");let Nt=K.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),pt.setValue(k,"boneTexture",Nt.boneTexture,qe))}K.isBatchedMesh&&(pt.setOptional(k,K,"batchingTexture"),pt.setValue(k,"batchingTexture",K._matricesTexture,qe),pt.setOptional(k,K,"batchingIdTexture"),pt.setValue(k,"batchingIdTexture",K._indirectTexture,qe),pt.setOptional(k,K,"batchingColorTexture"),K._colorsTexture!==null&&pt.setValue(k,"batchingColorTexture",K._colorsTexture,qe));let bt=V.morphAttributes;if((bt.position!==void 0||bt.normal!==void 0||bt.color!==void 0)&&U.update(K,V,Kt),(At||_e.receiveShadow!==K.receiveShadow)&&(_e.receiveShadow=K.receiveShadow,pt.setValue(k,"receiveShadow",K.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&P.environment!==null&&(Rt.envMapIntensity.value=P.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=Fv()),At){if(pt.setValue(k,"toneMappingExposure",R.toneMappingExposure),_e.needsLights&&fe(Rt,It),ye&&q.fog===!0&&Ie.refreshFogUniforms(Rt,ye),Ie.refreshMaterialUniforms(Rt,q,oe,ze,E.state.transmissionRenderTarget[M.id]),_e.needsLights&&_e.numLightProbeGrids>0){let Nt=b,Ot=0;for(let bn of E.state.lightProbeGridArray)bn.texture!==null&&(Nt.textures[Ot]=bn.texture,Nt.min[Ot]=bn.boundingBox.min,Nt.max[Ot]=bn.boundingBox.max,Nt.resolution[Ot]=bn.resolution,Nt.intensity[Ot]=bn.intensity,Ot++);for(let bn in Nt)Nt[bn].length=Ot;Rt.probesSH.value=Nt.textures,Rt.probesMin.value=Nt.min,Rt.probesMax.value=Nt.max,Rt.probesResolution.value=Nt.resolution,Rt.probesIntensity.value=Nt.intensity}Br.upload(k,G(_e),Rt,qe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Br.upload(k,G(_e),Rt,qe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&pt.setValue(k,"center",K.center),pt.setValue(k,"modelViewMatrix",K.modelViewMatrix),pt.setValue(k,"normalMatrix",K.normalMatrix),pt.setValue(k,"modelMatrix",K.matrixWorld),q.uniformsGroups!==void 0){let Nt=q.uniformsGroups;for(let Ot=0,bn=Nt.length;Ot<bn;Ot++){let jn=Nt[Ot];Ve.update(jn,Kt),Ve.bind(jn,Kt)}}return Kt}function fe(M,P){M.ambientLightColor.needsUpdate=P,M.sunLights.needsUpdate=P,M.sunLightShadows.needsUpdate=P,M.directionalLights.needsUpdate=P,M.directionalLightShadows.needsUpdate=P,M.pointLights.needsUpdate=P,M.pointLightShadows.needsUpdate=P,M.spotLights.needsUpdate=P,M.spotLightShadows.needsUpdate=P,M.rectAreaLights.needsUpdate=P,M.hemisphereLights.needsUpdate=P}function Le(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return me},this.setRenderTargetTextures=function(M,P,V){let q=ke.get(M);q.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ke.get(M.texture).__webglTexture=P,ke.get(M.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:V,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,P){let V=ke.get(M);V.__webglFramebuffer=P,V.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(M,P=0,V=0){me=M,ae=P,Q=V;let q=null,K=!1,ye=!1;if(M){let Me=ke.get(M);if(Me.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(k.FRAMEBUFFER,Me.__webglFramebuffer),De.copy(M.viewport),Xe.copy(M.scissor),ut=M.scissorTest,Ce.viewport(De),Ce.scissor(Xe),Ce.setScissorTest(ut),ie=-1;return}else if(Me.__webglFramebuffer===void 0)qe.setupRenderTarget(M);else if(Me.__hasExternalTextures)qe.rebindTextures(M,ke.get(M.texture).__webglTexture,ke.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let rt=M.depthTexture;if(Me.__boundDepthTexture!==rt){if(rt!==null&&ke.has(rt)&&(M.width!==rt.image.width||M.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(M)}}let Oe=M.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(ye=!0);let Qe=ke.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Qe[P])?q=Qe[P][V]:q=Qe[P],K=!0):M.samples>0&&qe.useMultisampledRTT(M)===!1?q=ke.get(M).__webglMultisampledFramebuffer:Array.isArray(Qe)?q=Qe[V]:q=Qe,De.copy(M.viewport),Xe.copy(M.scissor),ut=M.scissorTest}else De.copy(ve).multiplyScalar(oe).round(),Xe.copy(nt).multiplyScalar(oe).round(),ut=st;if(V!==0&&(q=H),Ce.bindFramebuffer(k.FRAMEBUFFER,q)&&Ce.drawBuffers(M,q),Ce.viewport(De),Ce.scissor(Xe),Ce.setScissorTest(ut),K){let Me=ke.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+P,Me.__webglTexture,V)}else if(ye){let Me=P;for(let Oe=0;Oe<M.textures.length;Oe++){let Qe=ke.get(M.textures[Oe]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Oe,Qe.__webglTexture,V,Me)}}else if(M!==null&&V!==0){let Me=ke.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Me.__webglTexture,V)}ie=-1};function Je(M){let P=ke.get(M);return(P.__readFormat!==M.format||P.__readType!==M.type)&&(P.__readFormat=M.format,P.__readType=M.type,P.__formatReadable=Zt.textureFormatReadable(M.format),P.__typeReadable=Zt.textureTypeReadable(M.type)),P}this.readRenderTargetPixels=function(M,P,V,q,K,ye,$e,Me=0){if(!(M&&M.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=ke.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&$e!==void 0&&(Oe=Oe[$e]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe){let Qe=Ce.getBoundFramebuffer(k.READ_FRAMEBUFFER);Ce.bindFramebuffer(k.READ_FRAMEBUFFER,Oe);try{let rt=M.textures[Me],z=rt.format,W=rt.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Me);let ee=Je(rt);if(ee.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ee.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=M.width-q&&V>=0&&V<=M.height-K&&k.readPixels(P,V,q,K,Te.convert(z),Te.convert(W),ye)}finally{Ce.bindFramebuffer(k.READ_FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(M,P,V,q,K,ye,$e,Me=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=ke.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&$e!==void 0&&(Oe=Oe[$e]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe)if(P>=0&&P<=M.width-q&&V>=0&&V<=M.height-K){let Qe=Ce.getBoundFramebuffer(k.READ_FRAMEBUFFER);Ce.bindFramebuffer(k.READ_FRAMEBUFFER,Oe);let rt=M.textures[Me],z=rt.format,W=rt.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Me);let ee=Je(rt);if(ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ee),k.bufferData(k.PIXEL_PACK_BUFFER,ye.byteLength,k.STREAM_READ),k.readPixels(P,V,q,K,Te.convert(z),Te.convert(W),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),Ce.bindFramebuffer(k.READ_FRAMEBUFFER,Qe);let Fe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ud(k,Fe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ee),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ye),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ee),k.deleteSync(Fe),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,P=null,V=0){let q=Math.pow(2,-V),K=Math.floor(M.image.width*q),ye=Math.floor(M.image.height*q),$e=P!==null?P.x:0,Me=P!==null?P.y:0;qe.setTexture2D(M,0),Ce.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,V,0,0,$e,Me,K,ye),Ce.unbindTexture()},this.copyTextureToTexture=function(M,P,V=null,q=null,K=0,ye=0){let $e,Me,Oe,Qe,rt,z,W,ee,Ee,Fe=M.isCompressedTexture?M.mipmaps[ye]:M.image;if(V!==null)$e=V.max.x-V.min.x,Me=V.max.y-V.min.y,Oe=V.isBox3?V.max.z-V.min.z:1,Qe=V.min.x,rt=V.min.y,z=V.isBox3?V.min.z:0;else{let pt=Math.pow(2,-K);$e=Math.floor(M.width*pt),Me=Math.floor(M.height*pt),M.isDataArrayTexture?Oe=Fe.depth:M.isData3DTexture?Oe=Math.floor(Fe.depth*pt):Oe=1,Qe=0,rt=0,z=0}q!==null?(W=q.x,ee=q.y,Ee=q.z):(W=0,ee=0,Ee=0);let Be=Te.convert(P.format),tt=Te.convert(P.type),_e;P.isData3DTexture?(qe.setTexture3D(P,0),_e=k.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(qe.setTexture2DArray(P,0),_e=k.TEXTURE_2D_ARRAY):(qe.setTexture2D(P,0),_e=k.TEXTURE_2D),Ce.activeTexture(k.TEXTURE0),Ce.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,P.flipY),Ce.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),Ce.pixelStorei(k.UNPACK_ALIGNMENT,P.unpackAlignment);let _t=Ce.getParameter(k.UNPACK_ROW_LENGTH),vt=Ce.getParameter(k.UNPACK_IMAGE_HEIGHT),$t=Ce.getParameter(k.UNPACK_SKIP_PIXELS),Kt=Ce.getParameter(k.UNPACK_SKIP_ROWS),zn=Ce.getParameter(k.UNPACK_SKIP_IMAGES);Ce.pixelStorei(k.UNPACK_ROW_LENGTH,Fe.width),Ce.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Fe.height),Ce.pixelStorei(k.UNPACK_SKIP_PIXELS,Qe),Ce.pixelStorei(k.UNPACK_SKIP_ROWS,rt),Ce.pixelStorei(k.UNPACK_SKIP_IMAGES,z);let At=M.isDataArrayTexture||M.isData3DTexture,It=P.isDataArrayTexture||P.isData3DTexture;if(M.isDepthTexture){let pt=ke.get(M),Rt=ke.get(P),bt=ke.get(pt.__renderTarget),Nt=ke.get(Rt.__renderTarget);Ce.bindFramebuffer(k.READ_FRAMEBUFFER,bt.__webglFramebuffer),Ce.bindFramebuffer(k.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Ot=0;Ot<Oe;Ot++)At&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ke.get(M).__webglTexture,K,z+Ot),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ke.get(P).__webglTexture,ye,Ee+Ot)),k.blitFramebuffer(Qe,rt,Qe+$e,rt+Me,W,ee,W+$e,ee+Me,k.DEPTH_BUFFER_BIT,k.NEAREST);Ce.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(K!==0||M.isRenderTargetTexture||ke.has(M)){let pt=ke.get(M),Rt=ke.get(P);Ce.bindFramebuffer(k.READ_FRAMEBUFFER,Z),Ce.bindFramebuffer(k.DRAW_FRAMEBUFFER,$);for(let bt=0;bt<Oe;bt++)At?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,pt.__webglTexture,K,z+bt):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,pt.__webglTexture,K),It?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rt.__webglTexture,ye,Ee+bt):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Rt.__webglTexture,ye),K!==0?k.blitFramebuffer(Qe,rt,Qe+$e,rt+Me,W,ee,W+$e,ee+Me,k.COLOR_BUFFER_BIT,k.NEAREST):It?k.copyTexSubImage3D(_e,ye,W,ee,Ee+bt,Qe,rt,$e,Me):k.copyTexSubImage2D(_e,ye,W,ee,Qe,rt,$e,Me);Ce.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else It?M.isDataTexture||M.isData3DTexture?k.texSubImage3D(_e,ye,W,ee,Ee,$e,Me,Oe,Be,tt,Fe.data):P.isCompressedArrayTexture?k.compressedTexSubImage3D(_e,ye,W,ee,Ee,Fe.width,Fe.height,Oe,Be,Fe.data):k.texSubImage3D(_e,ye,W,ee,Ee,$e,Me,Oe,Be,tt,Fe):M.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ye,W,ee,$e,Me,Be,tt,Fe.data):M.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ye,W,ee,Fe.width,Fe.height,Be,Fe.data):k.texSubImage2D(k.TEXTURE_2D,ye,W,ee,$e,Me,Be,tt,Fe);Ce.pixelStorei(k.UNPACK_ROW_LENGTH,_t),Ce.pixelStorei(k.UNPACK_IMAGE_HEIGHT,vt),Ce.pixelStorei(k.UNPACK_SKIP_PIXELS,$t),Ce.pixelStorei(k.UNPACK_SKIP_ROWS,Kt),Ce.pixelStorei(k.UNPACK_SKIP_IMAGES,zn),ye===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&k.generateMipmap(_e),Ce.unbindTexture()},this.initRenderTarget=function(M){ke.get(M).__webglFramebuffer===void 0&&qe.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?qe.setTextureCube(M,0):M.isData3DTexture?qe.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?qe.setTexture2DArray(M,0):qe.setTexture2D(M,0),Ce.unbindTexture()},this.resetState=function(){ae=0,Q=0,me=null,Ce.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}};var Gr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Zn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ov=new zs(-1,1,1,-1,0,1),yu=class extends Xt{constructor(){super(),this.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new xt([0,2,0,0,2,0],2))}},Bv=new yu,Ms=class{constructor(e){this._mesh=new ot(Bv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ov)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Vr=class extends Zn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof hn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ss.clone(e.uniforms),this.material=new hn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ms(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var po=class extends Zn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Wc=class extends Zn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var mo=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new pe);this._width=i.width,this._height=i.height,t=new fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vr(Gr),this.copyPass.material.blending=es,this.timer=new Ya}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}po!==void 0&&(a instanceof po?i=!0:a instanceof Wc&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var go=class extends Zn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ze}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var jd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ze(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var qs=class n extends Zn{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new pe(e.x,e.y):new pe(256,256),this.clearColor=new Ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new fn(r,a,{type:xn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new fn(r,a,{type:xn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new fn(r,a,{type:xn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=jd;this.highPassUniforms=ss.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new hn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new pe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ss.clone(Gr.uniforms),this.blendMaterial=new hn({uniforms:this.copyUniforms,vertexShader:Gr.vertexShader,fragmentShader:Gr.fragmentShader,premultipliedAlpha:!0,blending:Tn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ze,this._oldClearAlpha=1,this._basic=new wt,this._fsQuad=new Ms(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new pe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new hn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new pe(.5,.5)},direction:{value:new pe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new hn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};qs.BlurDirectionX=new pe(1,0);qs.BlurDirectionY=new pe(0,1);var _o={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var xo=class extends Zn{constructor(){super(),this.isOutputPass=!0,this.uniforms=ss.clone(_o.uniforms),this.material=new Ir({name:_o.name,uniforms:this.uniforms,vertexShader:_o.vertexShader,fragmentShader:_o.fragmentShader}),this._fsQuad=new Ms(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ut.getTransfer(this._outputColorSpace)===Vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Za?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ja?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$a?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ka?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ja?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Gs?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Qa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function en(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Xt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=ep(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let f=0;f<a[h].length;++f)p.push(a[h][f][d]);let m=ep(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function ep(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Fn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new ln(a,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,p=h.count;d<p;d++)for(let m=0;m<t;m++){let f=h.getComponent(d,m);o.setComponent(d+u,m,f)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var ip=new Float64Array(1),tp=new Int32Array(ip.buffer);function Xc(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t=n.getIndex(),i=Object.values(n.attributes),s=0;for(let E of i)s+=E.itemSize;let r=i.length>0?i[0].count:0,a=t?t.count:r,o=e*.5,l=Math.pow(10,Math.log10(1/e)),c=o*l,h=new Float64Array(r*s),u=0;for(let E of i){let g=E.itemSize;for(let T=0;T<r;T++)for(let D=0;D<g;D++){let R=Math.trunc(E.getComponent(T,D)*l+c)+0;h[T*s+u+D]=R===R?R:.5}u+=g}let d=1;for(;d<r*2;)d<<=1;let p=d-1,m=new Uint32Array(d).fill(4294967295),f=new Uint32Array(r).fill(4294967295),_=new Uint32Array(r),x=new Uint32Array(a),v=0;for(let E=0;E<a;E++){let g=t?t.getX(E):E,T=f[g];if(T===4294967295){let D=g*s,R=-2128831035;for(let X=0;X<s;X++)ip[0]=h[D+X],R^=tp[0]^tp[1],R=Math.imul(R,2654435761),R^=R>>>16;R=Math.imul(R,2246822507),R^=R>>>13,R=Math.imul(R,3266489909),R^=R>>>16;let O=R&p;for(;;){let X=m[O];if(X===4294967295){_[v]=g,T=v++,m[O]=g;break}let H=X*s,Z=!0;for(let $=0;$<s;$++)if(h[H+$]!==h[D+$]){Z=!1;break}if(Z){T=f[X];break}O=O+1&p}f[g]=T}x[E]=T}let y=_.subarray(0,v),b=new Map,A=n.clone();for(let E in n.attributes)A.setAttribute(E,np(n.attributes[E],y,b));for(let E in n.morphAttributes)A.morphAttributes[E]=n.morphAttributes[E].map(g=>np(g,y,b));return A.setIndex(v>65535?new Ns(x.buffer,1):new Ds(x,1)),A}function np(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,a=i?t.get(s):void 0;if(a===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];a=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),a.setUsage(s.usage),i&&t.set(s,a)}let o=i?new n.constructor(a,n.itemSize,n.offset,n.normalized):a;return o.name=n.name,i||(o.gpuType=n.gpuType),o}var sn="#05060a",at=Math.PI*2,si={melee:{c:"#ff2a55",d:"#8c1030",l:"#ff8fa6"},gun:{c:"#14c4f5",d:"#0a5b86",l:"#a6f1ff"},blast:{c:"#ffb400",d:"#a35400",l:"#ffe98a"}};function Ae(n,e,t,i=5,s=!0){n.beginPath(),e.forEach((r,a)=>r.length===2?n[a?"lineTo":"moveTo"](r[0],r[1]):n.quadraticCurveTo(...r)),s&&n.closePath(),t&&(n.fillStyle=t,n.fill()),i&&(n.lineWidth=i,n.strokeStyle=sn,n.lineJoin="round",n.stroke())}function ii(n,e,t,i,s,r,a,o,l=.38,c=.72){let h=n.createLinearGradient(e,t,i,s);return h.addColorStop(0,r),h.addColorStop(l,r),h.addColorStop(l+.01,a),h.addColorStop(c,a),h.addColorStop(c+.01,o),h.addColorStop(1,o),h}function Gn(n,e,t,i=0){for(let s=0;s<e;s++)n.save(),n.rotate(s/e*at+i),(Ss[0]||Ss[1]!==1)&&(n.translate(Ss[0],0),n.scale(1-Ss[0]*.006,Ss[1])),t(s),n.restore()}function yo(n,e,t,i,s,r,a=5){n.lineCap="butt",a&&(n.beginPath(),n.arc(0,0,e,t,i),n.lineWidth=s+a*2,n.strokeStyle=sn,n.stroke()),n.beginPath(),n.arc(0,0,e,t,i),n.lineWidth=s,n.strokeStyle=r,n.stroke()}function Jn(n,e,t,i){n.save(),n.shadowColor=e,n.shadowBlur=t,i(),n.restore()}function zv(n,e,t){yo(n,76,0,at,25,"#2c3440",5.5),yo(n,85.5,0,at,6,"#a9b7c6",0),yo(n,81.5,0,at,2.5,"#5c697a",0),yo(n,66,0,at,5,"#141922",0),Gn(n,t*6,()=>{n.beginPath(),n.moveTo(68,0),n.lineTo(80,0),n.lineWidth=2,n.strokeStyle="rgba(5,6,10,.7)",n.stroke()}),Gn(n,t,()=>{let i=at/t*.33,s=65,r=88;n.beginPath(),n.arc(0,0,r,-i,i),n.lineTo(Math.cos(i*.8)*s,Math.sin(i*.8)*s),n.arc(0,0,s,i*.8,-i*.8,!0),n.closePath(),n.fillStyle=e.c,n.fill(),n.save(),n.clip(),n.beginPath(),n.arc(0,0,66,-i,i),n.lineWidth=11,n.strokeStyle=e.d,n.stroke(),n.fillStyle=e.d;for(let a=72;a<80;a+=3.6)for(let o=-i;o<i;o+=.052){let l=(80-a)/9*1.5;n.beginPath(),n.arc(Math.cos(o+a%2*.02)*a,Math.sin(o+a%2*.02)*a,l,0,at),n.fill()}n.beginPath(),n.arc(0,0,87,-i,i),n.lineWidth=5,n.strokeStyle=e.l,n.stroke(),n.beginPath(),n.moveTo(64,-7),n.lineTo(76,-7),n.lineTo(80,0),n.lineTo(76,7),n.lineTo(64,7),n.lineWidth=2.6,n.strokeStyle=sn,n.stroke(),n.restore(),n.beginPath(),n.arc(0,0,r,-i,i),n.lineTo(Math.cos(i*.8)*s,Math.sin(i*.8)*s),n.arc(0,0,s,i*.8,-i*.8,!0),n.closePath(),n.lineWidth=4,n.strokeStyle=sn,n.stroke()}),Gn(n,t,()=>{n.beginPath(),n.arc(77,0,4.6,0,at),n.fillStyle="#d5dfea",n.fill(),n.lineWidth=2.6,n.strokeStyle=sn,n.stroke()},at/t/2)}var Hv={vibrosword(n){let e=si.melee;Gn(n,2,()=>{let t=[[60,-62],[104,-70,118,-22],[127,12,104,58],[112,16,94,-14],[84,-34,60,-34]];Jn(n,e.c,14,()=>Ae(n,t,"#e9f2fb",6)),n.save(),Ae(n,t,null,0),n.clip(),Ae(n,[[60,-62],[100,-64,110,-20],[117,10,104,58],[104,14,92,-10],[82,-30,60,-34]],"#9fb0c4",0),n.restore(),Ae(n,t,null,6),n.beginPath(),n.moveTo(72,-58),n.quadraticCurveTo(108,-60,116,-20),n.quadraticCurveTo(122,8,108,44),n.lineWidth=4,n.strokeStyle=e.c,n.stroke()})},chainaxe(n){let e=si.melee;Gn(n,3,()=>{let t=[];for(let i=0;i<=9;i++){let s=-.46+.92*i/9;if(t.push([Math.cos(s)*118,Math.sin(s)*118]),i<9){let r=s+.055;t.push([Math.cos(r)*127,Math.sin(r)*127])}}Ae(n,[[72,-16],[92,-44],...t,[92,44],[72,16]],"#d5dee8",5.5),Ae(n,[[74,-12],[92,-34],[108,-36],[112,0],[108,36],[92,34],[74,12]],e.c,4.5),Ae(n,[[78,4],[110,6],[106,32],[93,30]],e.d,0),Ae(n,[[90,-28],[105,-30],[107,-22],[88,-20]],e.l,0)})},plasmascythe(n){let e={c:"#b44dff",d:"#5a1a99",l:"#e6c2ff"};Gn(n,2,()=>{let t=[[58,60],[122,40,118,-26],[112,-60,78,-92],[96,-50,92,-18],[88,22,58,38]];Jn(n,"#c86bff",24,()=>Ae(n,t,e.c,5.5)),n.save(),Ae(n,t,null,0),n.clip(),Ae(n,[[64,62],[132,40,126,-30],[118,-64,78,-92],[106,-52,104,-20],[100,26,60,50]],"#fbe9ff",0),n.restore(),Ae(n,t,null,5.5)})},hydrohammer(n){let e=si.melee;Gn(n,4,()=>{Ae(n,[[84,-11],[104,-11],[104,11],[84,11]],ii(n,0,-11,0,11,"#f3f8ff","#a9b7c6","#5f6c7c"),5),Ae(n,[[101,-29],[120,-29],[126,-22],[126,22],[120,29],[101,29]],ii(n,0,-29,0,29,e.l,e.c,e.d,.2,.68),5.5),Ae(n,[[107,-29],[112,-29],[112,29],[107,29]],"#fcee0a",3)})},gatling(n){let e=si.gun;Gn(n,6,()=>{for(let t of[-9,0,9])Ae(n,[[88,t-4.5],[122,t-4.5],[122,t+4.5],[88,t+4.5]],ii(n,0,t-4.5,0,t+4.5,"#eef5fb","#93a2b3","#525f6e"),3.5);Ae(n,[[108,-16],[114,-16],[114,16],[108,16]],e.c,4),n.fillStyle="#ffd23d";for(let t of[-9,0,9])n.beginPath(),n.arc(123,t,2.6,0,at),n.fill()})},shotgun(n){let e={c:"#ff7a1a",d:"#9c3600",l:"#ffc78f"};Gn(n,6,()=>{Ae(n,[[88,-14],[112,-14],[112,14],[88,14]],ii(n,0,-14,0,14,e.l,e.c,e.d,.25,.7),5),Ae(n,[[110,-16],[123,-16],[123,16],[110,16]],ii(n,0,-16,0,16,"#fff3a8","#f0c02a","#9a6a08"),5)})},railgun(n){let e=si.gun;n.save(),Ae(n,[[-126,-20],[-104,-42],[-78,-36],[-78,36],[-104,42],[-126,20]],e.d,5.5),Ae(n,[[-118,-14],[-102,-30],[-92,-28],[-92,28],[-102,30],[-118,14]],e.c,4),Jn(n,"#6ff",22,()=>Ae(n,[[84,-7],[126,-7],[126,7],[84,7]],"#eaffff",0));for(let t of[-1,1]){n.save(),n.scale(1,t),Ae(n,[[76,8],[126,8],[126,20],[112,27],[76,34]],t<0?"#c4d0dd":"#7d8b9b",5.5);for(let i of[90,102,114])Ae(n,[[i,9],[i+5,9],[i+5,19],[i,19]],e.c,2.5);n.restore()}n.restore()},smartpistol(n){let e={c:"#2fe39a",d:"#0c7a55",l:"#b5ffdc"};Gn(n,2,()=>{Ae(n,[[84,30],[100,34],[110,16],[126,10],[124,-52],[104,-56],[98,-18],[84,-10]],ii(n,84,0,126,0,"#5d6b7b","#aebccb","#eef4fa",.35,.75),5.5),Ae(n,[[108,-52],[120,-50],[121,-4],[109,0]],e.c,4),Jn(n,e.c,14,()=>{n.fillStyle="#eafff6",n.beginPath(),n.arc(114,-58,5,0,at),n.fill()})})},missilepod(n){let e=si.blast;Gn(n,4,()=>{for(let t of[-17,0,17])Ae(n,[[104,t-7],[114,t-7],[128,t-5,128,t],[128,t+5,114,t+7],[104,t+7]],"#ff2a55",4);Ae(n,[[84,-30],[110,-30],[110,30],[84,30]],ii(n,0,-30,0,30,e.l,e.c,e.d,.2,.7),5.5),n.fillStyle=sn;for(let t of[-20,0,20])Ae(n,[[90,t-5],[104,t-9],[104,t+1],[90,t+5]],sn,0)})},grenade(n){let e={c:"#8bd943",d:"#3e7413",l:"#dcff9f"};Gn(n,6,()=>{n.beginPath(),n.arc(106,0,20,0,at),n.fillStyle=e.c,n.fill(),n.save(),n.clip(),n.beginPath(),n.arc(98,6,20,0,at),n.fillStyle=e.d,n.globalAlpha=.55,n.fill(),n.globalAlpha=1,n.beginPath(),n.arc(112,-8,6,0,at),n.fillStyle=e.l,n.fill(),n.restore(),n.lineWidth=5.5,n.strokeStyle=sn,n.beginPath(),n.arc(106,0,20,0,at),n.stroke(),Ae(n,[[103,-20],[108,-20],[108,20],[103,20]],"#fcee0a",3)})},flamer(n){let e={c:"#ff5a1f",d:"#94220a",l:"#ffc06b"};Gn(n,3,()=>{let t=[[98,-18],[122,-10,126,26],[128,54,104,78],[112,44,96,30],[92,10,98,-18]];Jn(n,"#ff7a1a",20,()=>Ae(n,t,"#ff4a1a",5.5)),Ae(n,[[102,-8],[116,2,118,26],[118,42,108,58],[112,34,101,24],[99,10,102,-8]],"#ffd23d",0),Ae(n,[[80,-34],[104,-38],[116,-18],[110,2],[80,6]],ii(n,0,-38,0,6,"#dfe8f1","#8e9cad","#4d5967",.3,.7),5.5)})},emp(n){let e={c:"#3d7bff",d:"#152f93",l:"#b8d2ff"};yo(n,112,0,at,9,"#1b2b66",5),Jn(n,"#6fb0ff",20,()=>{n.beginPath();for(let t=0;t<=48;t++){let i=t/48*at,s=112+(t%2?7:-7);n.lineTo(Math.cos(i)*s,Math.sin(i)*s)}n.closePath(),n.lineWidth=4,n.strokeStyle="#dff0ff",n.lineJoin="miter",n.stroke()}),Gn(n,6,()=>{Ae(n,[[92,-13],[122,-15],[127,0],[122,15],[92,13]],ii(n,0,-15,0,15,e.l,e.c,e.d,.25,.7),5.5),Ae(n,[[104,-9],[115,-9],[115,9],[104,9]],"#eaf6ff",3)})}},kv={vibrosword:[si.melee,4],chainaxe:[si.melee,3],plasmascythe:[{c:"#b44dff",d:"#5a1a99",l:"#e6c2ff"},4],hydrohammer:[si.melee,4],gatling:[si.gun,6],shotgun:[{c:"#ff7a1a",d:"#9c3600",l:"#ffc78f"},6],railgun:[si.gun,5],smartpistol:[{c:"#2fe39a",d:"#0c7a55",l:"#b5ffdc"},4],missilepod:[si.blast,4],grenade:[{c:"#8bd943",d:"#3e7413",l:"#dcff9f"},6],flamer:[{c:"#ff5a1f",d:"#94220a",l:"#ffc06b"},3],emp:[{c:"#3d7bff",d:"#152f93",l:"#b8d2ff"},6]},Gv={vibrosword:[-9,1.12],chainaxe:[-10,1.2],plasmascythe:[-6,1.1],hydrohammer:[-10,1.25],gatling:[-13,1.35],shotgun:[-12,1.15],railgun:[0,1.15],smartpistol:[-8,1.15],missilepod:[-10,1.25],grenade:[-7,1.25],flamer:[-6,1.12],emp:[-4,1.2]},Ss=[0,1];function Su(n,e){Ss=[0,1],zv(n,...kv[e]),Ss=Gv[e],Hv[e](n),Ss=[0,1]}var qt=41,lt=(n,e,t,i=0)=>{for(let s=0;s<e;s++)n.save(),n.rotate(s/e*at+i),t(s),n.restore()};function Ht(n,e,t,i,s=5){n.beginPath(),n.arc(0,0,t,0,at),n.arc(0,0,e,0,at,!0),n.fillStyle=i,n.fill(),s&&(n.lineWidth=s,n.strokeStyle=sn,n.beginPath(),n.arc(0,0,t,0,at),n.stroke(),n.beginPath(),n.arc(0,0,e,0,at),n.stroke())}function Bt(n,e,t,i,s,r=4){n.beginPath(),n.arc(e,t,i,0,at),s&&(n.fillStyle=s,n.fill()),r&&(n.lineWidth=r,n.strokeStyle=sn,n.stroke())}function Mt(n,e,t,i,s=0){n.lineJoin=n.lineCap="round";let r=()=>{n.beginPath(),e.forEach((a,o)=>a.length===2?n[o?"lineTo":"moveTo"](a[0],a[1]):a.length===4?n.quadraticCurveTo(...a):n.bezierCurveTo(...a))};s&&(r(),n.lineWidth=t+s*2,n.strokeStyle=sn,n.stroke()),r(),n.lineWidth=t,n.strokeStyle=i,n.stroke()}function qc(n,e,t,i,s,r,a,o=5){let l=()=>{n.beginPath(),n.arc(0,0,t,-i,i),n.arc(0,0,e,i,-i,!0),n.closePath()};l(),n.fillStyle=s,n.fill(),n.save(),n.clip();let c=t-e;n.lineWidth=c*.5,n.strokeStyle=r,n.beginPath(),n.arc(0,0,e,-i,i),n.stroke(),n.fillStyle=r;for(let h=0;h<4;h++){let u=e+c*(.32+h*.1),d=.07*80/u;for(let p=-i-d;p<i+d;p+=d)n.beginPath(),n.arc(Math.cos(p+h%2*d/2)*u,Math.sin(p+h%2*d/2)*u,c*.055*(1-h*.2),0,at),n.fill()}n.lineWidth=c*.2,n.strokeStyle=a,n.beginPath(),n.arc(0,0,t-1,-i,i),n.stroke(),n.restore(),o&&(l(),n.lineWidth=o,n.strokeStyle=sn,n.lineJoin="round",n.stroke())}function Vv(n,e){e.forEach((t,i)=>t.length===2?n[i?"lineTo":"moveTo"](t[0],t[1]):n.quadraticCurveTo(...t)),n.closePath()}function Li(n,e,t){n.save(),n.beginPath(),Vv(n,e),n.clip(),t(),n.restore()}function vo(n,e,t,i=5,s="#d5dfea"){Bt(n,e,t,i,s,3),Mt(n,[[e-i*.5,t],[e+i*.5,t]],1.8,sn)}function tn(n,e,t,i=56){Ht(n,qt,i,"#1b222d",5),n.beginPath(),n.arc(0,0,(qt+i)/2+1,0,at),n.lineWidth=5,n.strokeStyle=e,n.stroke(),n.beginPath(),n.arc(0,0,(qt+i)/2+2,0,at),n.lineWidth=1.6,n.strokeStyle=t,n.stroke()}var Mu=(n,e,t,i,s,r,a=0,o='900 %px "Arial Black", Arial')=>{n.save(),n.translate(t,i),n.rotate(a),n.font=o.replace("%",s),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.lineWidth=s*.26,n.strokeStyle=sn,n.strokeText(e,0,0),n.fillStyle=r,n.fillText(e,0,0),n.restore()},Wv={berserker(n){Ht(n,qt,96,"#4a0d1a"),lt(n,6,()=>{let e=[[52,-26],[84,-52],[96,-42],[124,-30],[112,-12],[124,8],[98,12],[88,30],[62,22]];Ae(n,e,"#ff3348",0),Li(n,e,()=>{Ae(n,[[50,2],[92,-10],[130,0],[98,40],[50,34]],"#a30f2b",0),Mt(n,[[62,-28],[86,-46],[98,-38],[122,-29]],7,"#ff9aa6")}),Ae(n,e,null,5.5),Mt(n,[[70,-12],[84,-18],[92,-8],[106,-14]],3.5,sn)}),tn(n,"#d5dee8","#fff"),lt(n,6,()=>Ae(n,[[52,-7],[70,0],[52,7]],"#eef4fa",4),.52)},guardian(n){Ht(n,qt,100,"#3c4756"),lt(n,6,()=>{qc(n,66,108,.24,"#fcee0a","#b28a00","#fffbb0")},at/12),lt(n,6,()=>{let e=[[58,-22],[92,-34],[118,-26],[126,0],[118,26],[92,34],[58,22]];Ae(n,e,"#8fa3b8",0),Li(n,e,()=>{n.fillStyle="#56677b",n.fillRect(50,4,80,40),Mt(n,[[92,-31],[116,-23],[123,0]],7,"#e3edf6")}),Ae(n,e,null,5.5),Ae(n,[[80,-12],[104,-12],[110,0],[104,12],[80,12]],"#4da3ff",4)}),tn(n,"#4da3ff","#dff0ff")},assassin(n){Ht(n,qt,86,"#191327"),lt(n,6,e=>{let t=[[46,10],[70,-44,126,-34],[104,-12,100,18],[92,46,58,42]];Ae(n,t,e%2?"#2b2440":"#b066ff",0),Li(n,t,()=>{Ae(n,[[46,14],[78,-20,128,-34],[100,0,98,22],[90,50,50,46]],e%2?"#15101f":"#6a2bb8",0),Mt(n,[[56,-4],[76,-36,122,-35]],6,e%2?"#6b5a99":"#ead2ff")}),Ae(n,t,null,5.5)}),tn(n,"#b066ff","#f1e2ff")},mage(n){Ht(n,qt,104,"#0c3b46"),n.save(),n.globalAlpha=1;for(let e of[74,98]){let t=[0,1,2,3,4,5].map(i=>[Math.cos(i*at/6)*e,Math.sin(i*at/6)*e]);Jn(n,"#29e0d0",10,()=>Mt(n,[...t,t[0]],4,"#29e0d0"))}n.restore(),lt(n,6,e=>{let t=[[84,-20],[114,-24],[124,-12],[124,12],[114,24],[84,20]];Ae(n,t,"#1fbcae",0),Li(n,t,()=>{n.fillStyle="#0d7a75",n.fillRect(80,4,50,30),Mt(n,[[90,-20],[114,-21],[121,-12]],5,"#c4fff8")}),Ae(n,t,null,5.5);let i=[[[95,-9],[113,0],[95,9]],[[95,0],[113,0]],[[95,-9],[113,-9],[95,9],[113,9]],[[104,-10],[104,10]],[[95,-9],[113,9]],[[113,-9],[95,0],[113,9]]][e];Mt(n,i,4.5,"#eafffc",2.5)}),tn(n,"#29e0d0","#eafffc",60)},hunter(n){Ht(n,qt,88,"#16332c"),lt(n,5,()=>{let e=[[48,26],[64,-30],[100,-50],[126,-14],[104,-18],[96,10],[112,22],[80,44]];Ae(n,e,"#2f7d5c",0),Li(n,e,()=>{Ae(n,[[48,28],[70,-8],[98,-20],[96,12],[114,24],[80,46]],"#17483a",0),Mt(n,[[65,-29],[100,-47],[124,-15]],6,"#a4f5cf")}),Ae(n,e,null,5.5),Jn(n,"#00f0ff",10,()=>Mt(n,[[66,14],[76,-14],[98,-30]],5,"#7ff8ff"))}),tn(n,"#ffa53d","#ffe2b8")},mechcat(n){for(let e of[-1,1])n.save(),n.scale(e,1),Ae(n,[[34,-84],[92,-126],[104,-46]],"#ff9f1a",6),Ae(n,[[60,-86],[85,-106],[90,-66]],"#ffd6ea",4),n.restore();Ht(n,qt,106,"#ff9f1a",6),n.save(),n.beginPath(),n.arc(0,0,103,0,at),n.arc(0,0,qt,0,at,!0),n.clip(),Ae(n,[[-130,10],[0,46],[130,10],[130,130],[-130,130]],"#fff6ea",5),n.fillStyle="rgba(190,90,0,.55)";for(let e=64;e<110;e+=9)for(let t=-110;t<110;t+=9)n.beginPath(),n.arc(t+e%2*4,e,(e-58)/16,0,at),n.fill();for(let e of[-24,0,24])Ae(n,[[e-8,-112],[e+8,-112],[e,-66]],"#7a3d00",4);n.restore();for(let e of[-1,1])for(let t of[-6,12,30])Mt(n,[[e*62,8+t*.6],[e*98,t]],4.5,sn);for(let e of[-1,1]){Bt(n,e*74,78,27,"#ffb84d",5.5),Bt(n,e*74,85,10,"#ff6fae",3);for(let t of[-1,0,1])Bt(n,e*74+t*12,67+Math.abs(t)*4,5,"#ff6fae",2.5)}tn(n,"#00f0ff","#dffcff",54)},rat(n){lt(n,12,()=>Ae(n,[[92,-13],[120,-9],[120,9],[92,13]],"#b8492f",5)),Ht(n,qt,104,"#d95a3a"),Ht(n,60,82,"#5a2417",4),lt(n,6,()=>{let e=[];for(let t=0;t<6;t++)e.push([93+Math.cos(t*at/6)*13,Math.sin(t*at/6)*13]);Ae(n,e,"#d5dee8",4),Bt(n,93,0,5.5,"#5c697a",3)}),lt(n,9,()=>Ae(n,[[58,-8],[78,4],[58,10]],"#ffb39c",3.5)),tn(n,"#ff6b6b","#ffe0dc")},rex(n){Ht(n,qt,92,"#3b1018"),lt(n,4,()=>{let e=[[58,-34],[92,-40],[118,-34],[126,-14],[126,16],[116,34],[90,40],[58,34]];Ae(n,e,"#e8364a",0),Li(n,e,()=>{n.fillStyle="#961529",n.fillRect(50,14,90,40),n.fillStyle="#ff93a0",n.fillRect(50,-44,90,10)}),Ae(n,e,null,6);for(let t of[-17,0,17])Mt(n,[[100,t],[125,t]],4.5,sn);for(let t of[-26,-9,8,25])Bt(n,109,t,5.5,"#e8f0f8",3);Ae(n,[[62,-20],[80,-24],[80,24],[62,20]],"#6d7c8d",4)}),lt(n,4,()=>vo(n,78,0,9),at/8),tn(n,"#ffd23d","#fff7c9")},octo(n){lt(n,8,e=>{let t=e%2?"#8a5cff":"#29c4ff",i=e%2?"#4a27b0":"#0f6aa8";Mt(n,[[60,0],[88,-30,112,-18],[128,0,112,12],[98,20,97,4]],17,i,5),Mt(n,[[60,-3],[88,-33,111,-20],[124,-4,111,8]],9,t);for(let[r,a]of[[80,-14],[93,-19],[106,-14]])Bt(n,r,a+5,3.2,"#ffd0ee",0)}),Ht(n,qt,78,"#6b46e0"),lt(n,8,()=>Bt(n,66,0,6,"#29e0ff",3.5),at/16),tn(n,"#ff7ad9","#ffe3f7",54)},rider(n){lt(n,2,()=>{for(let e of[-1,1]){let t=[[30,e*82],[66,e*92,92,e*64],[108,e*46,122,e*40]];Mt(n,t,14,"#93a2b3",5),Mt(n,t,5,"#f3f8ff"),Bt(n,121,e*40,8,"#ff7a1a",4.5)}}),lt(n,2,()=>{n.save(),n.translate(0,-82),Ht(n,16,40,"#171b23",5),n.save(),lt(n,14,()=>Mt(n,[[34,0],[40,0]],4,"#5c697a")),lt(n,8,()=>Mt(n,[[8,0],[25,0]],3.5,"#d5dfea")),n.restore(),n.beginPath(),n.arc(0,0,25,0,at),n.lineWidth=5,n.strokeStyle="#ffb000",n.stroke(),Bt(n,0,0,9,"#d5dfea",4),n.restore()});for(let e of[0,at/2]){n.save(),n.rotate(e),qc(n,60,92,.62,"#ff7a1a","#9c3600","#ffd9b5");for(let t of[-26,0,26])Ae(n,[[72,t-6],[98,t-6],[98,t+6],[72,t+6]],"#93a2b3",4);n.restore()}Ht(n,qt,70,"#ffb000"),lt(n,6,()=>Ae(n,[[58,-5],[70,-9],[70,9],[58,5]],sn,0)),tn(n,"#d5dfea","#fff",57)},tesla(n){Ht(n,qt,108,"#24324a"),Ht(n,90,108,"#5b7492",4),Jn(n,"#7fdfff",16,()=>lt(n,9,()=>Mt(n,[[72,-14],[84,-4],[76,2],[88,14]],4.5,"#dff8ff"))),lt(n,3,()=>{for(let[e,t]of[[64,20],[77,26],[90,30],[103,26]])Ae(n,[[e-5,-t],[e+6,-t],[e+6,t],[e-5,t]],ii(n,0,-t,0,t,"#ffe0b8","#e8893a","#8a4312",.28,.7),4.5);Jn(n,"#7fdfff",18,()=>Bt(n,118,0,9,"#eafaff",4))}),tn(n,"#7fdfff","#fff",58)},cactus(n){lt(n,6,()=>{let e=[[54,-20],[84,-42,112,-26],[130,0,112,26],[84,42,54,20]];Ae(n,e,"#3fd67f",0),Li(n,e,()=>{n.fillStyle="#1c8a4d",n.fillRect(50,10,90,40);for(let t of[-14,0,14])Mt(n,[[56,t*.7],[86,t*1.6,120,t*.6]],3.5,"#0f5c33");Mt(n,[[62,-25],[86,-36,110,-24]],5,"#c8ffdf")}),Ae(n,e,null,5.5);for(let[t,i,s]of[[118,-18,-.7],[125,0,0],[118,18,.7],[92,-34,-1.3],[92,34,1.3]])Mt(n,[[t,i],[t+Math.cos(s)*9,i+Math.sin(s)*9]],3,"#fffbe0",2.2)}),lt(n,6,e=>{if(e%2)return Bt(n,88,0,6,"#1c8a4d",4);for(let t=0;t<5;t++)Bt(n,88+Math.cos(t*at/5)*9,Math.sin(t*at/5)*9,7,"#ff6fae",3);Bt(n,88,0,5.5,"#fcee0a",3)},at/12),tn(n,"#59f2a1","#e4fff0",54)},erin(n){Ht(n,qt,96,"#37424f"),lt(n,3,()=>{let e=[[52,-42],[92,-58],[118,-42],[127,0],[118,42],[92,58],[52,42]];Ae(n,e,"#fcee0a",0),Li(n,e,()=>{n.fillStyle="#c39a00",n.fillRect(40,18,100,50),Ae(n,[[86,-70],[104,-70],[104,70],[86,70]],"#3c4756",4),n.save(),n.translate(95,0),Ae(n,[[-9,-12],[9,-12],[9,12],[-9,12]],"#00f0ff",4),n.restore(),Mt(n,[[93,-55],[116,-40],[124,0]],6,"#fffcc4")}),Ae(n,e,null,6);for(let t of[-34,34])vo(n,72,t,5.5);Mt(n,[[104,26],[112,34],[106,40],[114,48]],3.5,sn)}),tn(n,"#8fa3b8","#f0f6fb")},jack(n){Ht(n,qt,116,"#c96a14",6),lt(n,6,()=>{qc(n,60,114,.17,"#ffa53d","#a8520a","#ffe3bd",4.5),Bt(n,88,0,.1,null,0)},at/12),lt(n,6,()=>{Bt(n,88,0,21,"#2a1a10",5.5),Bt(n,88,0,14,ii(n,78,-12,98,12,"#fff2b0","#e8b52a","#8d620a"),4),Bt(n,88,0,5,"#b03018",3)});for(let e=0;e<4;e++)n.save(),n.rotate(e*at/4+at/24*2),Ae(n,[[108,-6],[127,0],[108,6]],"#ff2a55",4),n.restore();tn(n,"#ff2a55","#ffd0da",57)},dj(n){Ht(n,qt,120,"#15121c",6);for(let t=72;t<116;t+=6)n.beginPath(),n.arc(0,0,t,0,at),n.lineWidth=1.4,n.strokeStyle="#3a3247",n.stroke();n.save(),n.globalAlpha=.28;for(let t of[.5,.5+at/2])n.beginPath(),n.moveTo(0,0),n.arc(0,0,118,t,t+.5),n.closePath(),n.fillStyle="#fff",n.fill();n.restore();let e=[22,34,16,44,28,38,18,30,46,20,36,26];lt(n,24,t=>{let i=e[t%12];Ae(n,[[66,-5],[66+i,-7],[66+i,7],[66,5]],t%2?"#ff7ad9":"#7fdfff",3.5)}),Ht(n,qt,64,"#ff4fc4",5),n.beginPath(),n.arc(0,0,58,0,at),n.lineWidth=4,n.strokeStyle="#ffd0f0",n.stroke(),lt(n,4,()=>Bt(n,112,0,6.5,"#fcee0a",4))},spam(n){Ht(n,qt,104,"#e8a800"),lt(n,6,e=>{n.save(),n.translate(90,0),n.rotate(.35);let t=34,i=25;Ae(n,[[-i,-t],[i,-t],[i,t],[-i,t]],"#ffffff",5.5),Ae(n,[[i,-t],[i,t],[-4,0]],"#ffe24a",4.5),Mt(n,[[-i,-t],[-6,-5]],3.5,sn),Mt(n,[[-i,t],[-6,5]],3.5,sn),e%2?(Bt(n,2,0,11,"#ff2a55",4.5),Mu(n,"!",2,0,15,"#fff",Math.PI/2)):Bt(n,2,0,8,"#00c8f0",4),n.restore()}),tn(n,"#fcee0a","#fffce0")},nova(n){Ht(n,qt,118,"#0b2a55",6),Ht(n,104,118,"#1586c4",4),lt(n,8,e=>{Jn(n,"#00f0ff",6,()=>{Mt(n,[[58,0],[76,0],[84,e%2?9:-9],[100,e%2?9:-9]],4.5,"#4ff5ff"),Mt(n,[[62,14],[80,18]],3.5,"#1fb8dc")}),Bt(n,98,e%2?9:-9,6,"#eaffff",3.5),Bt(n,82,19,4.5,"#ff7ad9",3)}),lt(n,4,()=>{Ae(n,[[80,-17],[104,-17],[104,17],[80,17]],"#123d78",5),Mt(n,[[86,-9],[98,9]],4.5,"#ff7ad9"),Mt(n,[[98,-9],[86,9]],4.5,"#ff7ad9");for(let e of[-10,0,10])Mt(n,[[106,e],[113,e]],4,"#d5dfea")},at/16),tn(n,"#00f0ff","#eaffff",57)},raven(n){for(let[e,t,i,s,r]of[[12,1,"#4b2a80","#22113f","#c48bff"],[12,.82,"#2a2338","#120e1b","#8d79b8"],[9,.62,"#7a3fd0","#3c1a75","#e2c6ff"]])lt(n,e,()=>{n.scale(t,t);let a=[[50,14],[84,-30,128,-26],[116,-14,118,-4],[104,-4,104,8],[84,14,60,34]];Ae(n,a,i,0),Li(n,a,()=>{Ae(n,[[50,18],[90,-8,130,-26],[120,0,104,12],[84,24,58,40]],s,0),Mt(n,[[58,0],[86,-24,124,-25]],4.5,r)}),Ae(n,a,null,5)},t*3);tn(n,"#b066ff","#f1e2ff",54)},twins(n){for(let e of[0,1]){n.save(),n.beginPath(),n.rect(e?0:-140,-140,140,280),n.clip(),Ht(n,qt,118,e?"#f2f7fb":"#1fb3aa",6),Ht(n,98,118,e?"#aebccb":"#0c6f70",4),n.fillStyle=e?"#a9b7c6":"#0c7c7a";for(let t=10;t<100;t+=9)for(let i=-96;i<96;i+=9)Math.hypot(i,t)<96&&(n.beginPath(),n.arc(i+t%2*4,t,t/28,0,at),n.fill());n.restore()}for(let[e,t]of[[-1,"#eafffc"],[1,"#1fb3aa"]])for(let i of[-58,58])Mt(n,[[e*26,i],[e*52,i],[e*62,i*.75],[e*94,i*.75]],4.5,t,2);Mt(n,[[0,-118],[0,-qt]],7,"#fcee0a",4),Mt(n,[[0,qt],[0,118]],7,"#fcee0a",4),Mu(n,"0",-77,0,46,"#eafffc"),Mu(n,"1",77,0,46,"#29e0d0"),tn(n,"#fcee0a","#fff",53)},chrono(n){lt(n,16,()=>Ae(n,[[104,-9],[124,-7],[124,7],[104,9]],"#d99a2b",4.5)),Ht(n,qt,112,"#f0b83c",5.5),Ht(n,56,98,"#dff6ff",5),lt(n,12,e=>Mt(n,[[e%3?88:80,0],[95,0]],e%3?4:7,sn)),n.save(),n.rotate(-.95),Ae(n,[[50,-6],[84,-4],[92,0],[84,4],[50,6]],"#2d6fb8",3.5),n.restore(),n.save(),n.rotate(-2.45),Ae(n,[[50,-8],[72,-7],[80,0],[72,7],[50,8]],"#ff2a55",3.5),n.restore(),lt(n,8,()=>vo(n,105,0,4.5,"#fff3c4"),at/16),tn(n,"#f0b83c","#fff3c4",57)},david(n){Ht(n,qt,116,"#e3e9ef",6),Ht(n,98,116,"#b7c3cf",4),lt(n,8,()=>{Ae(n,[[62,-13],[96,-13],[96,13],[62,13]],ii(n,0,-13,0,13,"#ffffff","#d5dee6","#97a5b3",.3,.7),4.5);for(let e of[-5,4])Mt(n,[[68,e],[90,e]],2.4,"#7d8b99")}),lt(n,16,e=>{n.save(),n.translate(108,0),n.rotate(e%2?1:.7),Ae(n,[[-12,0],[0,-9,13,0],[0,9,-12,0]],"#f6c343",3.5),n.restore()}),Mt(n,[[70,70],[60,54],[72,44],[64,30]],3.5,"#5c697a"),Mt(n,[[-88,-58],[-72,-52],[-70,-36]],3.5,"#5c697a"),tn(n,"#f6c343","#fff6d6",57)},sheep(n){lt(n,11,()=>Bt(n,100,0,27,"#c9a7ff",6)),Bt(n,0,0,104,"#c9a7ff",0),lt(n,11,()=>{n.beginPath(),n.arc(98,0,19,-1.2,1.2),n.lineWidth=7,n.strokeStyle="#f3e9ff",n.stroke()}),lt(n,9,()=>Bt(n,78,0,19,"#dcc6ff",4.5),.2),lt(n,9,()=>{n.beginPath(),n.arc(77,2,10,.2,5),n.lineWidth=4,n.strokeStyle="#8a63d8",n.stroke()},.2),lt(n,3,()=>Jn(n,"#fcee0a",8,()=>Ae(n,[[92,-4],[104,-20],[103,-7],[115,-8],[100,14],[102,1]],"#fcee0a",4))),Ht(n,qt,64,"#e9dcff",5),tn(n,"#7fdfff","#fff",54)},maiden(n){lt(n,12,e=>Ae(n,[[92,-9],[e%2?114:127,0],[92,9]],e%2?"#d8b46a":"#c4d0dd",4.5)),Ht(n,qt,100,"#2c2533",5.5),Ht(n,90,100,"#d8b46a",4),lt(n,12,e=>{Ae(n,[[56,-7],[78,-13,88,0],[78,13,56,7]],e%2?"#c22b52":"#5a3fa8",4),Mt(n,[[62,-4],[76,-7]],3,e%2?"#ff9ab0":"#c0a8ff")}),lt(n,12,()=>Bt(n,84,0,4.5,"#d8b46a",3),at/24),tn(n,"#d8b46a","#fff1cf",55)},theseus(n){let e=[["#ff9a4d","#a8501a","#ffd9b5"],["#a9b7c6","#5c697a","#f0f6fb"],["#4fb8ad","#1f6e68","#c4fff8"],["#d9c08a","#8a7038","#fff3cf"],["#c25b5b","#6e2424","#ffc4c4"],["#8fa3b8","#4a5a6c","#e3edf6"],["#ffb36b","#a8601a","#ffe6cc"]],t=[118,108,124,110,120,106,116];Ht(n,qt,96,"#20262f"),lt(n,7,i=>{qc(n,55,t[i],.41,...e[i],5.5),vo(n,t[i]-14,16,4.6),vo(n,t[i]-14,-16,4.6)}),lt(n,7,()=>{for(let i of[70,82,94])Mt(n,[[i,-8],[i,8]],4,"#f0f6fb",2.5)},at/14),tn(n,"#ffb36b","#fff",57)},proteus(n){let e=[[44,24],[58,-40,104,-44],[130,-40,124,-20],[118,-4,104,-14],[90,-20,88,4],[88,34,60,46]];lt(n,7,()=>{Ae(n,e,"#ff7ad9",6),Li(n,e,()=>{Ae(n,[[44,30],[70,-10,108,-20],[130,-10,100,10],[90,40,56,54]],"#c22f9b",0),Mt(n,[[62,-18],[78,-36,104,-37]],7,"#ffe3f7")})}),lt(n,7,t=>Bt(n,114+t%3*3,20,5+t%2*3,t%2?"#7fdfff":"#ff7ad9",4)),tn(n,"#7fdfff","#fff",56)},host(n){n.scale(.94,.94),Ht(n,qt,88,"#2b1145"),lt(n,8,e=>{let t=e%2?1:-1,i=[[52,10*t],[74,-34*t,98,-8*t],[112,10*t,124,-12*t]];Mt(n,i,15,"#6a2bb8",5),Mt(n,i.map(s=>s.map((r,a)=>a%2?r-3:r)),6,"#cf9bff")}),lt(n,4,()=>{Ae(n,[[70,0],[90,-24,112,0],[90,24,70,0]],"#fdf2ff",5.5),Bt(n,91,0,10,"#ff2a8a",4),Ae(n,[[91,-8],[94,0],[91,8],[88,0]],sn,0),Bt(n,95,-4,2.4,"#fff",0)},at/16),tn(n,"#ff2a8a","#ffd0e6",56)},undead(n){Ht(n,qt,92,"#16382c"),Jn(n,"#59f2a1",12,()=>lt(n,5,()=>Bt(n,76,0,6,"#8dffc4",0),at/10)),lt(n,10,()=>{Mt(n,[[54,-8],[84,-22,98,4]],9,"#8d9688",4.5),Mt(n,[[56,-10],[84,-24,97,0]],4,"#f4f3df")}),lt(n,5,()=>{let e=[[94,-20],[116,-24,124,-4],[126,16,110,20],[104,20,104,13],[92,13],[84,0,94,-20]];n.save(),n.translate(105,0),n.rotate(Math.PI/2),Bt(n,0,-5,20,"#ecebd6",5.5),Ae(n,[[-11,8],[11,8],[9,22],[-9,22]],"#ecebd6",5),n.fillStyle="#ecebd6",n.fillRect(-9,4,18,8),Bt(n,-8,-4,5.6,"#0f2a20",0),Bt(n,8,-4,5.6,"#0f2a20",0),Bt(n,-8,-4,2.4,"#8dffc4",0),Bt(n,8,-4,2.4,"#8dffc4",0),Mt(n,[[-3,14],[-3,21]],2.6,sn),Mt(n,[[4,14],[4,21]],2.6,sn),n.restore()}),tn(n,"#59f2a1","#e4fff0",55)}};function bu(n,e){Wv[e](n),n.save(),n.globalCompositeOperation="destination-out",n.beginPath(),n.arc(0,0,qt-2.5,0,at),n.fill(),n.restore()}var Ys=Math.PI*2,Di=272,Wr=80,Tu=n=>n&&n.stops?Tu(n.stops[n.stops.length>>1]):typeof n=="string"&&n[0]==="#"?n:null;function Xv(){let n=[],e=[],t={M:[1,0,0,1,0,0],fillStyle:"#000",strokeStyle:"#000",lineWidth:1,shadowBlur:0,globalAlpha:1,clip:!1,erase:!1},i=[],s=(u,d)=>{let p=t.M;return[p[0]*u+p[2]*d+p[4],p[1]*u+p[3]*d+p[5]]},r=()=>Math.sqrt(Math.abs(t.M[0]*t.M[3]-t.M[1]*t.M[2])),a=()=>i[i.length-1],o=(u,d,p,m,f,_)=>{let[x,v,y,b,A,E]=t.M;t.M=[x*u+y*d,v*u+b*d,x*p+y*m,v*p+b*m,x*f+y*_+A,v*f+b*_+E]},l=(u,d)=>{for(let p=1;p<=u;p++)a().p.push(s(...d(p/u)))},c=()=>{let u={stops:[],addColorStop(d,p){u.stops.push(p)}};return u},h={save(){e.push({...t})},restore(){t=e.pop()||t},translate(u,d){o(1,0,0,1,u,d)},scale(u,d){o(u,0,0,d,0,0)},rotate(u){o(Math.cos(u),Math.sin(u),-Math.sin(u),Math.cos(u),0,0)},beginPath(){i=[]},closePath(){a()&&(a().closed=!0)},moveTo(u,d){i.push({p:[s(u,d)],l:[u,d]})},lineTo(u,d){if(!a())return h.moveTo(u,d);a().p.push(s(u,d)),a().l=[u,d]},quadraticCurveTo(u,d,p,m){let[f,_]=a().l;l(6,x=>{let v=1-x;return[v*v*f+2*v*x*u+x*x*p,v*v*_+2*v*x*d+x*x*m]}),a().l=[p,m]},bezierCurveTo(u,d,p,m,f,_){let[x,v]=a().l;l(8,y=>{let b=1-y;return[b*b*b*x+3*b*b*y*u+3*b*y*y*p+y*y*y*f,b*b*b*v+3*b*b*y*d+3*b*y*y*m+y*y*y*_]}),a().l=[f,_]},arc(u,d,p,m,f,_){let x=f-m;_&&x>0&&(x-=Ys),!_&&x<0&&(x+=Ys);let v=Math.abs(x)>Ys-.01,y=Math.max(4,Math.min(64,Math.ceil(Math.abs(x)*Math.sqrt(p*r())*1.15)));if(v){i.push({p:Array.from({length:y},(b,A)=>s(u+Math.cos(A/y*Ys)*p,d+Math.sin(A/y*Ys)*p)),closed:!0,r:p*r(),c:s(u,d),l:[u+p,d]});return}(!a()||a().r)&&i.push({p:[]});for(let b=0;b<=y;b++){let A=m+x*b/y;a().p.push(s(u+Math.cos(A)*p,d+Math.sin(A)*p))}a().l=[u+Math.cos(f)*p,d+Math.sin(f)*p]},rect(u,d,p,m){h.moveTo(u,d),h.lineTo(u+p,d),h.lineTo(u+p,d+m),h.lineTo(u,d+m),h.closePath()},clip(){t.clip=!0},createLinearGradient:c,createRadialGradient:c,fillRect(){},strokeRect(){},fillText(){},strokeText(){},setLineDash(){},drawImage(){},measureText:()=>({width:10}),fill(){let u=Tu(t.fillStyle),d=i.length&&i[0].r>78;if(!u||t.erase||t.globalAlpha<.6||t.clip&&!d||u==="#05060a"||!i.length||i[0].p.length<3)return;let p=i[0],m=i.slice(1).filter(f=>f.r&&p.r&&f.r<p.r);p.r&&p.r<66&&Math.hypot(...p.c)<2||n.push({p:p.p,holes:m.map(f=>f.p),c:u,neon:t.shadowBlur>0})},stroke(){let u=Tu(t.strokeStyle),d=t.lineWidth*r();if(!(!u||t.erase||t.globalAlpha<.6||t.clip||u==="#05060a"||d<(t.shadowBlur>0?2.5:4))){for(let p of i)if(p.r){if(p.r<62)continue;let m=p.p.length,f=_=>Array.from({length:m},(x,v)=>[p.c[0]+Math.cos(v/m*Ys)*_,p.c[1]+Math.sin(v/m*Ys)*_]);n.push({p:f(p.r+d/2),holes:[f(p.r-d/2)],c:u,neon:t.shadowBlur>0})}else if(p.p.length>1){let m=p.closed?[...p.p,p.p[0]]:p.p,f=[],_=[];m.forEach((x,v)=>{let y=m[Math.max(0,v-1)],b=m[Math.min(m.length-1,v+1)],A=Math.hypot(b[0]-y[0],b[1]-y[1])||1,E=-(b[1]-y[1])/A*d/2,g=(b[0]-y[0])/A*d/2;f.push([x[0]+E,x[1]+g]),_.unshift([x[0]-E,x[1]-g])}),n.push({p:[...f,..._],holes:[],c:u,neon:t.shadowBlur>0})}}}};for(let u of["fillStyle","strokeStyle","lineWidth","shadowBlur","globalAlpha"])Object.defineProperty(h,u,{get:()=>t[u],set:d=>{t[u]=d}});return Object.defineProperty(h,"globalCompositeOperation",{set:u=>{t.erase=u==="destination-out"},get:()=>"source-over"}),{g:h,out:n}}var qv=n=>{let e=0;for(let t=0,i=n.length-1;t<n.length;i=t++)e+=n[i][0]*n[t][1]-n[t][0]*n[i][1];return Math.abs(e/2)},sp=(n,e,t)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++)n[s][1]>t!=n[r][1]>t&&e<(n[r][0]-n[s][0])*(t-n[s][1])/(n[r][1]-n[s][1])+n[s][0]&&(i=!i);return i};function Eu(n,e){let t=n.attributes.position,i=[];for(let r=0;r<t.count;r+=3)(t.getY(r)>e||t.getY(r+1)>e||t.getY(r+2)>e)&&i.push(r,r+1,r+2);let s=new Xt;for(let r of["position","normal","uv","color"]){let a=n.attributes[r];if(!a)continue;let o=new Float32Array(i.length*a.itemSize);i.forEach((l,c)=>{for(let h=0;h<a.itemSize;h++)o[c*a.itemSize+h]=a.array[l*a.itemSize+h]}),s.setAttribute(r,new ln(o,a.itemSize))}return s}function wu(n,e,t,i,s,r){let{g:a,out:o}=Xv();(n==="crown"?bu:Su)(a,e);let l=t/128,c=new Float32Array(Wr*Wr),h=Di/Wr,u=[],d=[],p=[],m=0,f=0;for(let g of o){let T=qv(g.p);if(T<55)continue;let D=1e9,R=-1e9,O=1e9,X=-1e9;for(let[ve,nt]of g.p)D=Math.min(D,ve),R=Math.max(R,ve),O=Math.min(O,nt),X=Math.max(X,nt);let H=[],Z=ve=>Math.max(0,Math.min(Wr-1,Math.floor((ve+Di/2)/h)));for(let ve=Z(O);ve<=Z(X);ve++)for(let nt=Z(D);nt<=Z(R);nt++){let st=(nt+.5)*h-Di/2,he=(ve+.5)*h-Di/2;sp(g.p,st,he)&&!g.holes.some(Se=>sp(Se,st,he))&&H.push(ve*Wr+nt)}let $=H.length?H.map(ve=>c[ve]).sort((ve,nt)=>ve-nt):[c[Z((O+X)/2)*Wr+Z((D+R)/2)]],ae=n==="crown"&&g.holes.length&&T>9e3,Q=ae?.03*f++:Math.min(s*1.7,$[Math.floor($.length*.62)]),me=s*(T>9e3?.8:T>1300?1:T>350?.62:.4),ie=Math.min(Q+me,n==="crown"?s*2.1:9);for(let ve of H)c[ve]=Math.max(c[ve],ie);let de=ve=>ve.map(nt=>new pe(nt[0]*l,nt[1]*l)),De=new Ai(de(g.p));for(let ve of g.holes)De.holes.push(new Us(de(ve)));let Xe=Math.min(.045,Math.sqrt(T)*l*.09),ut=8e-4*(m++%40),se;try{se=new Ki(De,{depth:Math.max(.02,ie-Xe),bevelEnabled:!0,bevelThickness:Xe,bevelSize:Xe,bevelOffset:-Xe*.5,bevelSegments:1,curveSegments:1})}catch{continue}se=se.index?se.toNonIndexed():se,se.rotateX(Math.PI/2).translate(0,i+ie-Xe*1+ut,0);let Re=new Ze(g.c),Ge=se.attributes.position,ze=se.attributes.uv,oe=new Float32Array(Ge.count*3);for(let ve=0;ve<Ge.count;ve++){let nt=Ge.getX(ve),st=Ge.getZ(ve);ze.setXY(ve,.5+nt/l/Di,.5-st/l/Di),r&&Ge.setY(ve,Ge.getY(ve)+r*Math.max(0,1-Math.hypot(nt,st)/t)),oe.set([Re.r,Re.g,Re.b],ve*3)}se.setAttribute("color",new ln(oe,3));let et=se.groups[0].count,ct=(ve,nt)=>{let st=new Xt;for(let he of["position","normal","uv","color"]){let Se=se.attributes[he];st.setAttribute(he,new ln(Se.array.slice(ve*Se.itemSize,nt*Se.itemSize),Se.itemSize))}return st};g.neon?p.push(Eu(ct(0,Ge.count),i+.03)):(u.push(Eu(ct(0,et),i+.03)),d.push(Eu(ct(et,Ge.count),i+.03)))}let _=g=>(g=g.filter(T=>T.attributes.position.count)).length?en(g):null,x={cap:_(u),side:_(d),neon:_(p)},v=_([...u,...d,...p]);for(let g of["normal","uv","color"])v.deleteAttribute(g);let y=Xc(v,.002);y.computeVertexNormals(),x.ink=y;let b=document.createElement("canvas");b.width=b.height=512;let A=b.getContext("2d");A.scale(512/Di,512/Di),A.translate(Di/2,Di/2),(n==="crown"?bu:Su)(A,e);let E=new ps(b);return E.colorSpace=an,E.anisotropy=4,x.map=E,x}var On=Math.PI*2,Au=(n,e,t)=>Math.max(e,Math.min(t,n)),Mo=40,wn=26;function rp({scene:n,U:e,paint:t,steel:i,neon:s,inkMat:r,inkOf:a,cvTex:o,add:l,glowTex:c,colOf:h,once:u,cel:d,CYAN:p,PINK:m}){let f=S=>S/e,_=270,x=470,v=S=>(S-_)/e,y=S=>(S-x)/e,b=S=>{S=S.index?S.toNonIndexed():S;for(let I of Object.keys(S.attributes))["position","normal","uv"].includes(I)||S.deleteAttribute(I);return S.morphAttributes={},S},A=(S,I,L,F=0,Y=0,B=0)=>new yn(f(S),f(I),f(L)).translate(f(F),f(Y),f(B)),E=(S,I,L,F=20,Y=0)=>new gn(f(S),f(I),f(L),F).translate(0,f(Y+L/2),0),g=(S,I,L=0,F=36)=>new ni(f(S),f(I),8,F).rotateX(Math.PI/2).translate(0,f(L),0),T=(S,I,L=.5)=>new jt(f(S),f(I)).rotateX(-Math.PI/2).translate(0,f(L),0),D=(S,I=.5,L=40)=>new $i(f(S),L).rotateX(-Math.PI/2).translate(0,f(I),0);function R(S,I,L,F,Y=[0,0,1,0,1,1,0,1]){let B=new Xt,G=[S,I,L,S,L,F],te=[0,1,2,0,2,3];return B.setAttribute("position",new xt(G.flat(),3)),B.setAttribute("uv",new xt(te.flatMap(J=>[Y[J*2],Y[J*2+1]]),2)),B.computeVertexNormals(),B}function O(S,I,L){let F=new N(...S),Y=new N(...I),B=F.distanceTo(Y),G=new gn(L,L,B,6);return G.applyQuaternion(new Hn().setFromUnitVectors(new N(0,1,0),Y.clone().sub(F).normalize())),G.translate((F.x+Y.x)/2,(F.y+Y.y)/2,(F.z+Y.z)/2)}let X=S=>(S.wrapS=S.wrapT=Yi,S.anisotropy=8,S),H=S=>X(Object.assign(new mn(S),{colorSpace:an,needsUpdate:!0})),Z=()=>u("hazT",()=>X(o(64,64,S=>{S.fillStyle="#fcee0a",S.fillRect(0,0,64,64),S.fillStyle="#0b0b0f";for(let I of[-64,0,64])S.beginPath(),S.moveTo(I,64),S.lineTo(I+32,64),S.lineTo(I+96,0),S.lineTo(I+64,0),S.fill()}))),$=(S=16777215)=>u("hazM"+S,()=>d(new _n({map:Z(),color:S,metalness:.35,roughness:.42}))),ae=u("ledT",()=>X(o(128,8,S=>{S.fillStyle="#000",S.fillRect(0,0,128,8),S.fillStyle="#fff",S.fillRect(0,0,26,8)}))),Q=u("chevT2",()=>X(o(64,64,S=>{let I=S.createLinearGradient(0,64,0,0);I.addColorStop(0,"#123a6a"),I.addColorStop(1,"#5a1f6e"),S.fillStyle=I,S.fillRect(0,0,64,64),S.lineWidth=11,S.lineJoin="round",S.strokeStyle="#dff8ff",S.beginPath(),S.moveTo(8,48),S.lineTo(32,20),S.lineTo(56,48),S.stroke()}))),me=u("windT",()=>X(o(128,256,S=>{S.lineCap="round";for(let I=0;I<9;I++){let L=8+I*14,F=I*97%256,Y=50+I*31%60;for(let B of[0,256,-256]){let G=S.createLinearGradient(0,F+B+Y,0,F+B);G.addColorStop(0,"rgba(210,255,246,0)"),G.addColorStop(1,"rgba(230,255,250,.95)"),S.strokeStyle=G,S.lineWidth=4,S.beginPath(),S.moveTo(L,F+B+Y),S.lineTo(L,F+B),S.moveTo(L-6,F+B+9),S.lineTo(L,F+B),S.lineTo(L+6,F+B+9),S.stroke()}}}))),ie=u("swirlT",()=>o(256,256,S=>{S.translate(128,128);let I=S.createRadialGradient(0,0,8,0,0,126);I.addColorStop(0,"#fff"),I.addColorStop(.25,"rgba(255,255,255,.55)"),I.addColorStop(1,"rgba(255,255,255,.12)"),S.fillStyle=I,S.beginPath(),S.arc(0,0,126,0,On),S.fill(),S.strokeStyle="#fff",S.lineCap="round";for(let L=0;L<5;L++){S.beginPath();for(let F=0;F<=30;F++){let Y=L*On/5+F*.12,B=14+F*3.6;S[F?"lineTo":"moveTo"](Math.cos(Y)*B,Math.sin(Y)*B)}S.lineWidth=9,S.stroke()}})),de=u("hexT",()=>X(o(128,111,S=>{S.fillStyle="rgba(255,255,255,.22)",S.fillRect(0,0,128,111),S.strokeStyle="#fff",S.lineWidth=5;let I=(L,F)=>{S.beginPath();for(let Y=0;Y<6;Y++)S[Y?"lineTo":"moveTo"](L+Math.cos(Y*On/6)*37,F+Math.sin(Y*On/6)*37);S.closePath(),S.stroke()};for(let[L,F]of[[0,0],[128,0],[0,111],[128,111],[64,55]])I(L,F)}))),De=()=>u("flameT",()=>o(96,160,S=>{for(let[I,L,F]of[[44,156,"255,70,10"],[32,122,"255,140,20"],[20,84,"255,225,110"],[10,46,"255,255,240"]]){let Y=S.createLinearGradient(0,160,0,160-L);Y.addColorStop(0,`rgba(${F},.95)`),Y.addColorStop(.6,`rgba(${F},.8)`),Y.addColorStop(1,`rgba(${F},0)`),S.fillStyle=Y,S.beginPath(),S.moveTo(48-I*.6,160),S.bezierCurveTo(48-I*1.3,160-L*.35,48-I*.2,160-L*.55,50,160-L),S.bezierCurveTo(48+I*.5,160-L*.6,48+I*1.25,160-L*.4,48+I*.6,160),S.fill()}})),Xe=()=>u("iceT",()=>o(512,384,S=>{let I=S.createLinearGradient(0,0,512,384);I.addColorStop(0,"#2f6f9c"),I.addColorStop(.5,"#4d9cc4"),I.addColorStop(1,"#2a5f8e"),S.fillStyle=I,S.fillRect(0,0,512,384);let L=5,F=()=>(L=L*16807%2147483647)/2147483647;for(let Y=0;Y<26;Y++){let B=F()*512,G=F()*384,te=F()*6.3;S.fillStyle=`rgba(${Y%2?"200,240,255":"20,60,110"},${.08+F()*.12})`,S.beginPath();for(let J=0;J<4;J++){let fe=te+J*1.5+F()*.6,Le=30+F()*80;S.lineTo(B+Math.cos(fe)*Le,G+Math.sin(fe)*Le)}S.fill()}S.lineCap="round";for(let Y=0;Y<9;Y++){let B=F()*512,G=F()*384,te=F()*6.3;S.beginPath(),S.moveTo(B,G);for(let J=0;J<7;J++)te+=(F()-.5)*1.1,B+=Math.cos(te)*38,G+=Math.sin(te)*38,S.lineTo(B,G);S.strokeStyle="rgba(255,255,255,.75)",S.lineWidth=2.5,S.stroke(),S.strokeStyle="rgba(190,240,255,.25)",S.lineWidth=8,S.stroke()}S.strokeStyle="rgba(235,250,255,.5)",S.lineWidth=26,S.strokeRect(0,0,512,384)})),ut={},se=(S,I,L=256,F=64,Y="#0a0d18")=>ut[S+I+L]||(ut[S+I+L]=o(L,F,B=>{B.fillStyle=Y,B.beginPath(),B.moveTo(14,2),B.lineTo(L-2,2),B.lineTo(L-14,F-2),B.lineTo(2,F-2),B.closePath(),B.fill(),B.lineWidth=5,B.strokeStyle=I,B.stroke();let G=F*.72;do B.font=`italic 900 ${G}px Rajdhani, "Noto Sans TC", "Microsoft JhengHei", sans-serif`,G-=2;while(B.measureText(S).width>L-44&&G>10);B.textAlign="center",B.textBaseline="middle",B.fillStyle=I,B.fillText(S,L/2,F/2+3)})),Re=(S,I,L,F)=>new wt({map:se(S,I,L,F),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-3,color:new Ze(1.15,1.15,1.15)}),Ge=(S,I=.5)=>l(null,S,I),ze=t,oe=(S,I,L,F=0)=>{let Y=new ot(S,I);return Y.castShadow=!!(F&1),Y.receiveShadow=!!(F&2),L.add(Y),Y},et=[],ct=null,ve=null,nt=null,st={},he=new Map,Se=0,be=[],He=null,we=null,gt=null,it=null,Dt=null,Ft=null,kt=[];function k(){ct&&(n.remove(ct),ct.traverse(S=>{S.geometry&&!S.userData.keep&&S.geometry.dispose()}),et.forEach(S=>S.dispose()),et=[],ct=null,be=[],He=null,we=null)}function un(S){k(),gt=S,_=S.CX,x=S.CY,st=S.img,ct=new Et,n.add(ct);let I=S.HW,L=_-I,F=_+I,Y=S.y0,B=S.len-S.fun,G=S.top,te=Y-B,J=z=>Y-z,fe=new Ze(S.floorCol).lerp(new Ze(16777215),.62).multiplyScalar(1.25),Le=(z,W,ee=.5)=>{let Ee=H(z);return et.push(Ee),d(new _n({map:Ee,color:W,roughness:.42,metalness:.25,envMapIntensity:.7,emissive:W,emissiveMap:Ee,emissiveIntensity:ee,side:Yt}))},Je={road:Le(st.floor,fe),deck:Le(st.floor,fe.clone().lerp(new Ze(9425151),.6).multiplyScalar(1.45),.8),side:Le(st.side,new Ze(11187408),.12),ramp:Le(st.top,new Ze(14212848),.12),wall:ze(4148592,{metalness:.6,roughness:.36}),dark:ze(1514540,{metalness:.7,roughness:.5}),steel:ze(6977164,{metalness:.8,roughness:.3}),yel:ze(16576010,{roughness:.4}),haz:$(),nc:s(p,2.2),np:s(m,2),nr:s(16722517,2.4),ny:s(16576010,1.5),white:new wt({color:11450584,transparent:!0,opacity:.34,depthWrite:!1}),seam:new wt({color:329226,transparent:!0,opacity:.35,depthWrite:!1}),black:new wt({color:197642})},M={},P=900,V=(z,W,ee,Ee=!1)=>{let Fe=Math.floor(ee/P),Be=M[Fe]||(M[Fe]={m:{},ink:[]});W=b(W),(Be.m[z]||(Be.m[z]=[])).push(W),Ee&&Be.ink.push(W)},q=(z,W,ee,Ee)=>{let Fe=I*2;return[(z-L)/Fe,-Ee/Fe,(W-L)/Fe,-Ee/Fe,(W-L)/Fe,-ee/Fe,(z-L)/Fe,-ee/Fe]},K=(z,W,ee,Ee,Fe,Be=0)=>{for(let tt=Ee;tt<Fe-.01;){let _e=Math.min(Fe,(Math.floor(tt/P)+1)*P);V(z,R([v(W),f(Be),y(_e)],[v(ee),f(Be),y(_e)],[v(ee),f(Be),y(tt)],[v(W),f(Be),y(tt)],q(W,ee,tt,_e)),(tt+_e)/2),tt=_e+1e-6}},ye=[[te,Y]],$e=(z,W)=>{ye=ye.flatMap(([ee,Ee])=>W<=ee||z>=Ee?[[ee,Ee]]:[[ee,z],[W,Ee]].filter(Fe=>Fe[1]-Fe[0]>.5))};for(let z of S.chasms)$e(J(z.y+z.l),J(z.y));let Me={};for(let z of S.cells){let W=z.grp,ee=Me[W]||(Me[W]=[1e9,-1e9,1e9,-1e9]);ee[0]=Math.min(ee[0],z.x-z.sw/2),ee[1]=Math.max(ee[1],z.x+z.sw/2),ee[2]=Math.min(ee[2],z.y-z.sl/2),ee[3]=Math.max(ee[3],z.y+z.sl/2)}for(let z in Me)$e(Me[z][2],Me[z][3]);for(let[z,W]of ye){K("road",L,F,z,W);for(let[ee,Ee]of[[W,1],[z,-1]])ee>te+1&&ee<Y-1&&(V("side",R([v(L),f(-34),y(ee)],[v(F),f(-34),y(ee)],[v(F),0,y(ee)],[v(L),0,y(ee)],[0,0,5,0,5,1,0,1]),ee),V("haz",A(I*2,5,9,0,1,0).translate(0,0,y(ee-Ee*5)),ee,!1),V("nr",A(I*2,3,3,0,-5,0).translate(0,0,y(ee+Ee*2)),ee))}for(let z in Me){let W=Me[z];K("road",L,W[0],W[2],W[3]),K("road",W[1],F,W[2],W[3])}{let z=R([v(L),0,y(te)],[v(F),0,y(te)],[v(_+S.gw),0,y(G)],[v(_-S.gw),0,y(G)],[0,0,1,0,.66,.7,.34,.7]);V("road",z,te)}for(let[z,W]of ye){for(let ee of[-1,1])for(let Ee=z;Ee<W;Ee+=P){let Fe=Math.min(W,Ee+P);V("white",T(4,Fe-Ee,.9).translate(v(_+ee*(I-56)),0,y((Ee+Fe)/2)),(Ee+Fe)/2)}for(let ee=Math.ceil(z/60)*60;ee+28<W;ee+=60)V("ny",T(5,26,.9).translate(0,0,y(ee+14)),ee);for(let ee=Math.ceil(z/240)*240;ee<W;ee+=240)V("seam",T(I*2,3,.7).translate(0,0,y(ee)),ee)}for(let z=0;z<10;z++)for(let W=0;W<2;W++)V((z+W)%2?"black":"white",T(I/5,11,1.1).translate(v(L+(z+.5)*I/5),0,y(J(150)+5+W*11)),J(150));if(S.noBoss)for(let z=-4;z<4;z++)for(let W=0;W<2;W++)V(z+W&1?"black":"yel",T(S.gw/4,10,1.2).translate(v(_+(z+.5)*S.gw/4),0,y(G+14+W*10)),G);for(let z=te;z<Y+24;z+=P){let W=Math.min(Y+24,z+P),ee=(z+W)/2;for(let Ee of[-1,1])V("dark",A(26,42,W-z,0,-22,0).translate(v(_+Ee*(I+12)),0,y(ee)),ee)}for(let z=60;z<B;z+=320)for(let W of[-1,1])V("dark",A(30,340,30,0,-190,0).translate(v(_+W*(I+4)),0,y(J(z))),J(z)),V(W<0?"nc":"np",A(3,300,3,W*17,-190,14).translate(v(_+W*(I+4)),0,y(J(z))),J(z));let Oe=z=>{let W=new Ai;return[[0,0],[0,wn-6],[5,wn],[21,wn],[25,wn-5],[25,-12],[0,-12]].forEach(([ee,Ee],Fe)=>W[Fe?"lineTo":"moveTo"](f(ee)*z,f(Ee))),W},Qe=[];for(let z of[-1,1]){let W=[[0,B]];for(let Be of S.gaps)Be.side===z&&(W=W.flatMap(([tt,_e])=>Be.to<=tt||Be.from>=_e?[[tt,_e]]:[[tt,Be.from],[Be.to,_e]].filter(_t=>_t[1]-_t[0]>1)));let ee=Oe(z),Ee=z<0?"nc":"np",Fe=v(_+z*I);for(let[Be,tt]of W){let _e=Math.max(1,Math.round((tt-Be)/118)),_t=(tt-Be)/_e;for(let vt=0;vt<_e;vt++){let $t=J(Be+(vt+.5)*_t);V(vt%6===3?"yel":"wall",new Ki(ee,{depth:f(_t-3),bevelEnabled:!1}).translate(Fe,0,y($t)-f(_t-3)/2),$t,!0),V(Ee,A(2.5,2.5,_t).translate(Fe-z*f(1),f(16),y($t)),$t),V(Ee,A(2,2,_t).translate(Fe+z*f(24),f(wn-2),y($t)),$t),Qe.push(b(R([Fe-z*f(1.5),f(6),y($t+_t/2)],[Fe-z*f(1.5),f(6),y($t-_t/2)],[Fe-z*f(1.5),f(9),y($t-_t/2)],[Fe-z*f(1.5),f(9),y($t+_t/2)],[0,0,_t/90,0,_t/90,1,0,1])))}}{let Be=[Fe,y(te)],tt=[v(_+z*S.gw),y(G)],_e=f(wn),_t=.8;for(let vt=0;vt<3;vt++){let $t=Ot=>[Be[0]+(tt[0]-Be[0])*Ot,Be[1]+(tt[1]-Be[1])*Ot],Kt=$t(vt/3+.01),zn=$t((vt+1)/3-.01),At=_e+(_t-_e)*vt/3,It=_e+(_t-_e)*(vt+1)/3,pt=z*f(25),Rt=[[Kt[0],0,Kt[1]],[zn[0],0,zn[1]],[zn[0],It,zn[1]],[Kt[0],At,Kt[1]]],bt=Rt.map(Ot=>[Ot[0]+pt,Ot[1],Ot[2]]),Nt=(Ot,bn,jn,ls)=>z<0?R(Ot,bn,jn,ls):R(bn,Ot,ls,jn);V("wall",en([Nt(Rt[0],Rt[1],Rt[2],Rt[3]),Nt(bt[1],bt[0],bt[3],bt[2]),Nt(Rt[3],Rt[2],bt[2],bt[3]),Nt(bt[0],Rt[0],Rt[3],bt[3]),Nt(Rt[1],bt[1],bt[2],Rt[2])]),te-1,!0),V(Ee,O([Kt[0],At,Kt[1]],[zn[0],It,zn[1]],.05),te-1)}}}V("dark",A(I*2+50,wn+14,24,0,(wn-14)/2,0).translate(0,0,y(Y+12)),Y,!0),V("haz",R([v(L),f(4),y(Y)],[v(F),f(4),y(Y)],[v(F),f(20),y(Y)],[v(L),f(20),y(Y)],[0,0,14,0,14,1,0,1]),Y);for(let z of S.gaps){let W=_+z.side*I,ee=J((z.from+z.to)/2),Ee=z.to-z.from;V("nr",A(5,4,Ee,0,1,0).translate(v(W),0,y(ee)),ee),V("haz",A(12,3,Ee,0,.6,0).translate(v(W-z.side*8),0,y(ee)),ee);let Fe=oe(new jt(f(Ee),f(46)).rotateY(Math.PI/2).translate(v(W),f(20),y(ee)),new wt({map:St(),color:16722517,transparent:!0,opacity:.4,depthWrite:!1,side:Yt,blending:Tn}),ct);be.push(tt=>{Fe.material.opacity=.3+.2*Math.sin(tt*5)});let Be=oe(T(64,20,1.6).translate(v(W-z.side*50),0,y(J(z.to)-14)),Re("OUT","#ff2a55",192,60),ct)}for(let z of S.signs)oe(T(170,40,1.4).translate(0,0,y(J(z.y))),Re(z.txt,z.col||"#fcee0a",256,60),ct);for(let z=500;z<B;z+=500)if(!S.chasms.some(W=>z>W.y-60&&z<W.y+W.l+60)){let W=oe(T(150,56,1).translate(0,0,y(J(z)-60)),new wt({map:ut["n"+z]||(ut["n"+z]=o(192,72,ee=>{ee.font="italic 900 70px Rajdhani, sans-serif",ee.textAlign="center",ee.textBaseline="middle",ee.fillStyle="#fcee0a",ee.fillText(z,96,38)})),transparent:!0,opacity:.22,depthWrite:!1}),ct)}for(let z of S.chasms)for(let W of z.planks){let ee=z.l+14,Ee=(_e,_t)=>{let vt=[],$t=Math.round(ee/27);for(let Kt=0;Kt<$t;Kt++)vt.push(A(W.w-8,7,23,0,-4,-ee/2+(Kt+.5)*ee/$t));return vt},Fe=J(z.y+z.l/2),Be=new Et;Be.position.set(v(W.x),0,y(Fe)),ct.add(Be);let tt=en(Ee().map(b));oe(tt,W.sway?ze(11041605,{metalness:.1,roughness:.7}):Je.steel,Be,3),oe(a(tt),r,Be);for(let _e of[-1,1])oe(A(5,9,ee,_e*(W.w/2-2),-1,0),Je.yel,Be,1);W.sway&&be.push(_e=>{Be.position.x=v(W.x+Math.sin((_e+W.ph)*1.6)*W.sway),Be.rotation.z=Math.cos((_e+W.ph)*1.6)*.06})}let rt=(z,W,ee,Ee,Fe)=>{let Be=z.cx-z.w/2,tt=z.cx+z.w/2,_e=J(z.y),_t=J(z.y+z.l),vt=(At,It,pt,Rt)=>{let bt=z.w;return[0,-Rt/bt,1,-Rt/bt,1,-pt/bt,0,-pt/bt]},$t=Ee-ee,Kt=z.l;for(let At=_t;At<_e-.01;){let It=Math.min(_e,(Math.floor(At/P)+1)*P),pt=(At+It)/2;W("deck",R([v(Be),f(Ee),y(It)],[v(tt),f(Ee),y(It)],[v(tt),f(Ee),y(At)],[v(Be),f(Ee),y(At)],vt(Be,tt,At,It)),pt);for(let Rt of[-1,1]){let bt=v(Rt<0?Be:tt),Nt=[bt,f(ee),y(At)],Ot=[bt,f(ee),y(It)],bn=[bt,f(Ee),y(It)],jn=[bt,f(Ee),y(At)],ls=[0,0,(It-At)/80,0,(It-At)/80,1,0,1];W("side",Rt<0?R(Nt,Ot,bn,jn,ls):R(Ot,Nt,jn,bn,ls),pt),W("haz",A(6,5,It-At,0,0,0).translate(bt-Rt*f(3),f(Ee-1),y(pt)),pt,!0),W(Rt<0?"nc":"np",A(2.5,2.5,It-At).translate(bt+Rt*f(1),f(Ee-9),y(pt)),pt)}At=It+1e-6}for(let[At,It]of[[_e,1],[_t,-1]]){let pt=[v(Be),f(ee),y(At)],Rt=[v(tt),f(ee),y(At)],bt=[v(tt),f(Ee),y(At)],Nt=[v(Be),f(Ee),y(At)],Ot=[0,0,z.w/80,0,z.w/80,1,0,1];W("side",It>0?R(pt,Rt,bt,Nt,Ot):R(Rt,pt,Nt,bt,Ot),At),(It>0?!z.up:!z.down)&&W("haz",A(z.w,5,6).translate(v(z.cx),f(Ee-1),y(At-It*3)),At,!0)}let zn=(At,It,pt)=>{W(pt,pt==="ramp"?R([v(Be),f(ee),y(At)],[v(tt),f(ee),y(At)],[v(tt),f(Ee),y(It)],[v(Be),f(Ee),y(It)],[0,0,1,0,1,1,0,1]):R([v(tt),f(ee),y(At)],[v(Be),f(ee),y(At)],[v(Be),f(Ee),y(It)],[v(tt),f(Ee),y(It)],[0,0,1,0,1,1.3,0,1.3]),(At+It)/2);for(let Rt of[-1,1]){let bt=v(Rt<0?Be:tt),Nt=R([bt,f(ee),y(At)],[bt,f(ee),y(It)],[bt,f(Ee),y(It)],[bt,f(Ee),y(It)],[0,0,1.6,0,1.6,1,1.6,1]);W("side",Nt,It);let Ot=[bt,f(ee+6),y(At)],bn=[bt,f(Ee+12),y(It)];W("yel",O(Ot,bn,f(2.6)),It,!0);for(let jn of[0,.5,1]){let ls=At+(It-At)*jn,ku=ee+$t*jn;W("steel",O([bt,f(ku),y(ls)],[bt,f(ku+6+6*jn),y(ls)],f(2)),It)}}};z.up&&zn(_e+z.up,_e,"ramp"),z.down&&zn(_t-z.down,_t,"deck")};for(let z of S.decks)if(z.lift){let W=new Et,ee={};ct.add(W),rt(z,(Fe,Be,tt,_e)=>(ee[Fe]||(ee[Fe]=[])).push(b(Be)),-14,0);for(let Fe in ee)oe(en(ee[Fe]),Je[Fe],W,3);let Ee=[-1,1].flatMap(Fe=>[-1,1].map(Be=>oe(E(7,7,100,10,-100),Je.steel,W,1).position.set(v(z.cx+Fe*z.w*.36),0,y(J(z.y+z.l/2)+Be*z.l*.38))));oe(T(80,26,1).translate(v(z.cx),0,y(J(z.y)-24)),Re("LIFT","#fcee0a",192,60),W),be.push((Fe,Be)=>{W.position.y=f(Be.lv(z.i)*Mo)})}else rt(z,V,z.b*Mo,z.h*Mo),oe(T(56,22,1).translate(v(z.cx),f(z.h*Mo),y(J(z.y)-20)),Re(`${z.h+1}F`,"#fcee0a",160,60),ct);for(let z=700;z<B-250;z+=900){let W=J(z),ee=134,Ee=new Et,Fe={},Be=[],tt=(_e,_t,vt,$t)=>{_t=b(_t),(Fe[_e]||(Fe[_e]=[])).push(_t),$t&&Be.push(_t)};ct.add(Ee);for(let _e of[-1,1]){let _t=v(_+_e*(I+12));tt("dark",A(18,ee-wn,18,0,(ee+wn)/2,0).translate(_t,0,y(W)),W,!0),tt("steel",A(28,7,26,0,wn+3,0).translate(_t,0,y(W)),W,!0),tt(_e<0?"nc":"np",A(3,ee-wn-14,3,-_e*10,(ee+wn)/2,0).translate(_t,0,y(W)),W)}tt("dark",A(I*2+60,18,20,0,ee+8,0).translate(0,0,y(W)),W,!0),tt("haz",R([v(L-24),f(ee+2),y(W+11)],[v(F+24),f(ee+2),y(W+11)],[v(F+24),f(ee+9),y(W+11)],[v(L-24),f(ee+9),y(W+11)],[0,0,20,0,20,.6,0,.6]),W),tt("nc",A(I*2,2.5,2.5,0,ee+14,0).translate(0,0,y(W+11)),W),tt("dark",A(164,38,6,0,ee-25,0).translate(0,0,y(W)),W,!0),oe(new jt(f(154),f(32)).translate(0,f(ee-25),y(W+4)),new wt({map:se(`GOAL ${Math.max(0,Math.round((B-z)/10))}M`,"#fcee0a",256,54),color:new Ze(1.3,1.3,1.3)}),Ee);for(let _e in Fe)oe(en(Fe[_e]),Je[_e],Ee,1);oe(a(en(Be)),r,Ee),be.push((_e,_t)=>{Ee.visible=_t.py>W+30})}for(let z of[-1,1])for(let W=200+(z>0?225:0);W<B-60;W+=450){let ee=J(W);if(S.gaps.some(Fe=>Fe.side===z&&W>Fe.from-20&&W<Fe.to+20))continue;let Ee=v(_+z*(I+13));V("steel",E(2.6,4,84,8,wn).translate(Ee,0,y(ee)),ee,!0),V("steel",O([Ee,f(wn+82),y(ee)],[Ee-z*f(40),f(wn+92),y(ee)],f(2.4)),ee),V("dark",A(26,6,12,0,wn+92,0).translate(Ee-z*f(44),0,y(ee)),ee,!0),V("lamp",A(20,3,9,0,wn+88,0).translate(Ee-z*f(44),0,y(ee)),ee),V("poolL",T(120,120,1.2).translate(v(_+z*(I-40)),0,y(ee)),ee)}Je.lamp=s(16771520,2.2),Je.poolL=l(c(),16767392,.16);for(let z in M){let W=M[z];for(let ee in W.m)oe(en(W.m[ee]),Je[ee],ct,["road","deck","ramp","side","wall","yel","haz","steel","dark"].includes(ee)?ee==="road"?2:3:0);W.ink.length&&oe(a(en(W.ink)),r,ct)}if(Qe.length){let z=oe(en(Qe),new wt({map:ae,blending:Tn,transparent:!0,depthWrite:!1,side:Yt,color:new Ze(1.6,1.6,1.6)}),ct)}for(let z of S.lowg)oe(new yn(f(I*2),f(120),f(z.to-z.from)).translate(0,f(60),y(J((z.from+z.to)/2))),Ge(8015871,.07),ct);if(S.cells.length){let z=S.cells.length,W=new yn(1,1,1);He=new Aa(W,d(new _n({color:16777215,metalness:.4,roughness:.5})),z),He.receiveShadow=!0,He.frustumCulled=!1,He.userData.y=new Float32Array(z),ct.add(He)}if(S.chase){we=new Et,ct.add(we);let z=f(1400),W=f(170);oe(new jt(z,W,60,1).translate(0,W/2,0),u("virus",()=>new hn({transparent:!0,side:Yt,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:"varying vec2 v; uniform float t; void main(){ v = uv; vec3 p = position; p.y += step(.5,uv.y)*(sin(p.x*7.+t*20.)*.35+sin(p.x*2.3-t*9.)*.4); gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"varying vec2 v; uniform float t; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); } void main(){ vec2 g = floor(vec2(v.x*150., v.y*18.-t*8.)); float n = h(g+floor(t*12.)); float s = step(.5, fract(v.y*9.-t*2.)); vec3 c = mix(vec3(.55,0.,.1), vec3(1.6,.16,.35), n*.7+s*.3); c += step(.955,n)*1.4 + smoothstep(.9,1.,v.y)*vec3(2.,1.4,1.6); gl_FragColor = vec4(c, .86); }"})),we),oe(T(1400,2600,3).translate(0,0,f(1300)),Ge(16715840,.5),we);for(let ee=-1;ee<2;ee+=2)oe(new jt(f(150),f(44)).translate(f(ee*100),f(92),.1),Re("VIRUS","#ffffff",256,64),we)}}let St=()=>u("beam2",()=>o(8,64,S=>{let I=S.createLinearGradient(0,64,0,0);I.addColorStop(0,"rgba(255,255,255,.95)"),I.addColorStop(1,"rgba(255,255,255,0)"),S.fillStyle=I,S.fillRect(0,0,8,64)}));function Zt(S){let I=[],F=11,Y=()=>(F=F*16807%2147483647)/2147483647;for(let J=0;J<74;J++){let fe=J%2?1:-1,Le=5+Y()*6,Je=Y()<.4,M=fe*(Je?17+Y()*9:27+Y()*60),P=Je?5+Y()*9:12+Y()*24;I.push(new yn(Le,P,Le).translate(M,P/2-16,Y()*160))}let B=en(I),G=new wt({map:S,color:9078464});ve=new Et;for(let J=0;J<3;J++)oe(B,G,ve);let te=[-1,1].map(J=>{let fe=X(o(16,128,Le=>{Le.fillStyle="#000",Le.fillRect(0,0,16,128);for(let Je=0;Je<5;Je++)Le.fillStyle=J<0?"#ff4f6a":"#fff0c0",Le.fillRect(3+Je*5%9,Je*25+3,4,9)}));return fe.repeat.set(1,14),oe(new jt(3,400).rotateX(-Math.PI/2).translate(J*12.6,-15.6,0),new wt({map:fe,blending:Tn,transparent:!0,depthWrite:!1}),ve),fe});ve.userData.tr=te,ve.visible=!1,n.add(ve)}let Ce={},yt=(S,I)=>Ce[S]||(Ce[S]=(()=>{let L=I().map(([B,G,te=1])=>({g:b(B),m:G,ink:te})),F=new Map;L.forEach(B=>F.set(B.m,(F.get(B.m)||[]).concat(B.g)));let Y=L.filter(B=>B.ink).map(B=>B.g);return{parts:[...F].map(([B,G])=>[en(G),B]),ink:Y.length?a(en(Y)):null}})()),ke=(S,I)=>{let L=new Et;for(let[F,Y]of S.parts)oe(F,Y,L,3);return S.ink&&oe(S.ink,r,L),I.add(L),L},qe=()=>ze(2304828,{metalness:.75,roughness:.35}),C=()=>i(11451596,.24),w=()=>ze(16576010,{roughness:.36}),j=()=>ze(14688572,{roughness:.34}),ne=(S,I,L)=>{let F=oe(S,I,L);return F.userData.own=1,F},ue=(S,I=.8)=>S.r?D(S.r,I):T(S.w,S.l,I),Ie=(S,I,L,F=2)=>ne(S.r?g(S.r,F,1.5):en([[S.w,F*2,0,S.l/2],[S.w,F*2,0,-S.l/2],[F*2,S.l,S.w/2,0],[F*2,S.l,-S.w/2,0]].map(([Y,B,G,te])=>b(A(Y,F*2,B,G,1,te)))),I,L),Pe=S=>(S=S.clone(),S.userData={cp:1},S),le=S=>(S-3)/12*On,ce={boost(S,I){ke(yt(`boost${S.w}${S.l}`,()=>[[A(S.w+10,5,S.l+10,0,1.5,0),qe()],[A(5,7,S.l+6,-S.w/2-3,3,0),w()],[A(5,7,S.l+6,S.w/2+3,3,0),w()]]),I);let L=Pe(Q);return L.repeat.set(1,S.l/S.w*.9),L.needsUpdate=!0,ne(T(S.w,S.l,4.6),new wt({map:L,color:new Ze(1.7,1.7,1.7)}),I),I.rotation.y=-Math.atan2(S.dy,S.dx)-Math.PI/2,(F,Y)=>{L.offset.y=-Y.time*1.8}},bumper(S,I){let L=S.r,F=ke(yt("bump"+L,()=>[[E(L+3,L+6,6,24),qe()],[E(L*.78,L*.86,24,24,5),C()],[E(L,L,9,28,27),ze(16732120,{roughness:.3})],[E(L*.55,L*.95,7,24,36),qe()],[new Un(f(L*.4),16,10).translate(0,f(43),0),w()]]),I),Y=ne(g(L*.86,2.6,16),s(m,2.4),I);return(B,G)=>{let te=Au(1-(G.time-B.hitAt)/.22,0,1);I.scale.set(1+te*.28,1-te*.2,1+te*.28),Y.material.color.set(te?16777215:m).multiplyScalar(2+te*3)}},barrel(S,I){let L=S.r;ke(yt("barrel"+L,()=>[[E(L,L,38,22),j()],[E(L+1.8,L+1.8,4,22,1),qe()],[E(L+1.8,L+1.8,4,22,33),qe()],[E(L+.8,L+.8,10,22,14),$()],[E(L*.3,L*.3,4,12,38),C()]]),I);let F=ne(new Un(f(4),10,8).translate(0,f(44),0),s(16752688,2),I);return(Y,B)=>{F.material.color.set(16752688).multiplyScalar(1+2*(Math.sin(B.time*7+Y.x)>0))}},spikes(S,I){let L=S.r,F=S.skin==="fire",Y=ne(D(L,1.2),l(c(),F?12601864:16722517,.7),I);if(F){ne(g(L,2,1.5),s(16742938,1.6),I);let fe=Array.from({length:5},(Le,Je)=>{let M=Je*On/4,P=Je?L*.5:0,V=new ot(u("flG",()=>en([0,1,2].map(q=>b(new jt(f(46),f(74)).translate(0,f(37),0).rotateY(q*Math.PI/3))))),u("flM",()=>new wt({map:De(),transparent:!0,depthWrite:!1,side:Yt,blending:Tn,color:new Ze(.42,.42,.42)})));return I.add(V),V.position.set(f(Math.cos(M)*P),0,f(Math.sin(M)*P)),V});return(Le,Je)=>{let M=Je.spikesOn(Le);Y.material.opacity=M?.95:.3,fe.forEach((P,V)=>{P.visible=M,P.scale.set(.85+.2*Math.sin(Je.time*17+V),.75+.4*Math.abs(Math.sin(Je.time*11+V*2)),.85+.2*Math.sin(Je.time*17+V)),P.rotation.y=Math.sin(Je.time*5+V)*.5})}}let B=yt("spkb"+L,()=>[[E(L,L+4,4,32,-1),qe()],[g(L-2,3,3),w()]]);ke(B,I);let G=ke(yt("spk"+L,()=>{let fe=[];for(let Le=-L;Le<=L;Le+=19)for(let Je=-L+(Math.round(Le/19)&1?9:0);Je<=L;Je+=19)Math.hypot(Je,Le)<L-9&&fe.push([new La(f(6.4),f(30),6).translate(f(Je),f(15),f(Le)),i(14673904,.18)]);return fe}),I),te=ne(g(L+1,2,4),s(16722517,2),I),J=0;return(fe,Le)=>{let Je=Le.spikesOn(fe),M=fe.on+fe.off,P=!Je&&fe.on&&((Le.time-(fe.t0||0))%M+M)%M>M-.7;J+=((Je?1:.06)-J)*.35,G.scale.y=Math.max(.03,J),te.material.color.set(P&&Math.sin(Le.time*30)>0?16576010:16722517).multiplyScalar(Je?2.6:1.3),Y.material.opacity=Je?.9:.25}},laser(S,I){let L=yt("lpost",()=>[[E(9,12,6,8),qe()],[E(6.5,6.5,30,8,5),C()],[E(9,7,8,8,33),qe()],[E(3,3,5,8,41),j()]]),F=ke(L,I),Y=ke(L,I),B=ne(new gn(f(2.6),f(2.6),1,8).rotateZ(Math.PI/2),s(16722517,3.6),I),G=ne(new gn(f(9),f(9),1,10).rotateZ(Math.PI/2),l(null,16722517,.3),I);return B.position.y=G.position.y=f(24),(te,J)=>{let fe=J.seg(te,0),Le=f(Math.hypot(fe.x2-fe.x1,fe.y2-fe.y1)),Je=J.laserOn(te,J.time),M=!Je&&J.laserOn(te,J.time+.5);I.rotation.y=-Math.atan2(fe.y2-fe.y1,fe.x2-fe.x1),I.position.x=v((fe.x1+fe.x2)/2),I.position.z=y((fe.y1+fe.y2)/2),F.position.x=-Le/2,Y.position.x=Le/2,B.scale.x=G.scale.x=Le;let P=Je?1:.16;B.scale.y=B.scale.z=P,G.visible=Je,G.scale.y=G.scale.z=1+.15*Math.sin(J.time*40),B.material.color.set(M&&Math.sin(J.time*40)>0?16576010:16722517).multiplyScalar(Je?4:1.6)}},magnet(S,I){let L=S.power>0,F=L?16732120:61695,Y=()=>new ni(f(17),f(7),10,20,Math.PI),B=yt("mag"+L,()=>[[E(28,32,6,24),qe()],[Y().translate(0,f(26),0),ze(L?14688572:2064352,{roughness:.3})],[E(7,7,14,12,12).translate(f(17),0,0),ze(L?14688572:2064352,{roughness:.3})],[E(7,7,14,12,12).translate(f(-17),0,0),ze(L?14688572:2064352,{roughness:.3})],[E(7.6,7.6,7,12,6).translate(f(17),0,0),C()],[E(7.6,7.6,7,12,6).translate(f(-17),0,0),C()]]),G=ke(B,I);ne(D(S.r,1),l(c(),F,.35),I),ne(g(S.r,1.4,1.5,64),s(F,1.2),I);let te=[0,1,2].map(()=>ne(new pi(.93,1,56).rotateX(-Math.PI/2).translate(0,f(2),0),l(null,F,.6),I));return(J,fe)=>{G.rotation.y=fe.time*.9,te.forEach((Le,Je)=>{let M=(((L?-fe.time:fe.time)*.7+Je/3)%1+1)%1,P=Math.max(.02,f(J.r)*M);Le.scale.set(P,1,P),Le.material.opacity=.8*Math.sin(M*Math.PI)})}},mover(S,I){let L=S.len,F=S.skin==="door"||S.lock;if(S.skin==="popup"){let B=u("ad",()=>o(256,160,G=>{G.fillStyle="#f2f6fb",G.fillRect(0,0,256,160),G.fillStyle="#2b6cff",G.fillRect(0,0,256,40),G.fillStyle="#ff2a55",G.fillRect(214,5,34,30),G.fillStyle="#fff",G.font="900 30px sans-serif",G.textAlign="center",G.fillText("\xD7",231,31),G.fillStyle="#05060a",G.font="900 60px sans-serif",G.fillText("\u5EE3\u544A\uFF01",128,122)}));ke(yt("pop"+L,()=>[[A(L,44,8,0,24,0),ze(9413563)]]),I);for(let G of[1,-1]){let te=ne(new jt(f(L-4),f(40)).translate(0,f(24),f(4.6)),new wt({map:B}),I);te.rotation.y=G>0?0:Math.PI}}else if(S.hp!=null){ke(yt("fwf"+L,()=>{let J=Math.max(1,Math.round(L/95)),fe=[[A(L+8,8,16,0,3,0),qe()],[A(L+4,5,10,0,55,0),qe()]];for(let Le=0;Le<=J;Le++)fe.push([A(9,58,14,-L/2+L*Le/J,52/2+3,0),C()]);return fe}),I);let G=Pe(de);G.repeat.set(L/46,1.3),G.needsUpdate=!0;let te=ne(new jt(f(L),f(52)).translate(0,f(52/2+4),0),new wt({map:G,transparent:!0,opacity:.85,side:Yt,depthWrite:!1}),I);I.userData.fw=te}else if(F)ke(yt("door"+L,()=>{let B=Math.max(1,Math.round(L/110)),G=[[A(L+14,9,20,0,58,0),qe()],[A(L,8,22,0,2,0),qe()]];for(let te=0;te<B;te++){let J=L/B,fe=-L/2+J*(te+.5),Le=new yn(f(J-5),f(50),f(12)).translate(f(fe),f(30),0),Je=Le.attributes.uv;for(let M=0;M<Je.count;M++)Je.setXY(M,Je.getX(M)*J/44,Je.getY(M));G.push([Le,$()],[A(J*.5,13,15,fe,30,0),qe()])}for(let te of[-1,1])G.push([A(13,66,22,te*(L/2+3),33,0),C()]);return G}),I);else{let B=S.skin==="sweep",G=B?34:18,te=B?30:17,J=!S.speed&&S.move==="spin";if(ke(yt("mv"+L+B+J,()=>{let fe=new yn(f(L),f(te),f(G)).translate(0,f(te/2+(J?3:8)),0),Le=fe.attributes.uv;for(let M=0;M<Le.count;M++)Le.setXY(M,Le.getX(M)*L/40,Le.getY(M));let Je=[[fe,B?$(16728160):$()]];for(let M of[-1,1])Je.push([A(13,te+5,G+5,M*(L/2-5),te/2+(J?3:8),0),C()]);return J?Je.push([A(L+6,7,G+10,0,2,0),qe()]):S.move==="spin"&&Je.push([E(B?24:17,B?30:21,te+13,20),qe()],[E(B?13:9,B?17:12,7,16,te+13),w()]),Je}),I),!J){let fe=[-1,1].map(Le=>ne(new Un(f(4.5),10,8).translate(f(Le*(L/2-5)),f(te+13),0),s(16722517,2),I));I.userData.l=fe}}let Y=new Ze;return(B,G)=>{let te=G.seg(B,G.time),J=Au(1-(G.time-B.hitAt)/.2,0,1);I.position.x=v((te.x1+te.x2)/2),I.position.z=y((te.y1+te.y2)/2),I.rotation.y=-Math.atan2(te.y2-te.y1,te.x2-te.x1),I.position.y+=J*.12,I.userData.l&&I.userData.l.forEach(Le=>Le.material.color.set(16722517).multiplyScalar(1+2.2*(.5+.5*Math.sin(G.time*9))));let fe=I.userData.fw;if(fe){let Le=Au(B.hp/B.hp0,0,1),Je=B.flash>0;Je&&(B.flash-=1/60),Y.set(Je?16777215:Le>.5?4182271:16726634),fe.material.color.copy(Y).multiplyScalar(Je?3:1.5+.25*Math.sin(G.time*5)),fe.material.opacity=Le<.5&&Math.sin(G.time*31)>.6?.3:.85,fe.material.map.offset.y=G.time*.12}}},ice(S,I){ne(ue(S,1.4),u("iceM"+!!S.r,()=>{let Y=Xe();return new _n({map:Y,color:10476799,emissive:7325951,emissiveMap:Y,emissiveIntensity:.3,metalness:.2,roughness:.06,envMapIntensity:1.6,transparent:!0,opacity:.8})}),I).receiveShadow=!0,Ie(S,s(11074559,1.3),I,1.6);let L=S.r?S.r*1.5:S.w,F=S.r?S.r*1.5:S.l;return ke(yt(`icec${L}${F}`,()=>{let Y=[],B=Math.round(L*F/9e3)+3;for(let G=0;G<B;G++){let te=5+G*7%8,J=(G*.618%1-.5)*L*.96,fe=((G*.377+.2)%1-.5)*F*.96;Math.abs(J)<L*.42&&Math.abs(fe)<F*.42||Y.push([new Bs(f(te)).scale(.7,1.3,.7).translate(f(J),f(te*.4),f(fe)),ze(13169407,{metalness:.1,roughness:.08})])}return Y.push([new Bs(f(6)).translate(f(-L*.48),f(3),f(-F*.48)),ze(13169407,{metalness:.1,roughness:.08})]),Y}),I),()=>{}},wind(S,I){let L=le(S.dir),F=Pe(me),Y=S.r?S.r*2:S.w,B=S.r?S.r*2:S.l,G=ne(ue(S,6),new wt({map:F,transparent:!0,depthWrite:!1,opacity:.9}),I);F.center.set(.5,.5);let te=Math.abs(Math.cos(L))>.7;F.repeat.set(te?B/150:Y/150,te?Y/260:B/260),S.r&&F.repeat.set(1.4,1.1);let J=G.geometry.attributes.uv;for(let M=0;M<J.count;M++){let P=J.getX(M)-.5,V=J.getY(M)-.5,q=-L-Math.PI/2;J.setXY(M,.5+P*Math.cos(q)-V*Math.sin(q),.5+P*Math.sin(q)+V*Math.cos(q))}F.needsUpdate=!0,ne(ue(S,1),Ge(8388576,.08),I),Ie(S,s(14221302,.8),I,1);let fe=yt("fan",()=>[[E(22,26,9,20),qe()],[g(20,3,10),C()]]),Le=yt("fanb",()=>[0,1,2,3].map(M=>[A(30,3,9).rotateX(.5).translate(f(0),f(11),0).rotateY(M*Math.PI/4),w()])),Je=[-1,1].map(M=>{let P=new Et;return I.add(P),P.position.set(-Math.cos(L)*f(te?Y/2-26:0)+(te?0:M*f(Y/2-34)),0,-Math.sin(L)*f(te?0:B/2-26)+(te?M*f(B/2-34):0)),ke(fe,P),ke(Le,P)});return(M,P)=>{F.offset.y=-P.time*1.3*M.power,Je.forEach(V=>{V.rotation.y=P.time*14})}},portal(S,I){let L=!!S.dst,F=L?3520767:16735432,Y=S.r;ke(yt("port"+Y+L,()=>[[g(Y+5,6,4),qe()],...[0,1,2,3].map(J=>[A(15,14,11,Y+6,7,0).rotateY(J*On/4+.4),ze(L?2064352:13645978)])]),I);let B=ne(new jt(f(Y*2),f(Y*2)).rotateX(-Math.PI/2).translate(0,f(5),0),new wt({map:ie,color:F,transparent:!0,depthWrite:!1}),I),G=ne(new gn(f(Y*1.05),f(Y*.9),f(70),28,1,!0).translate(0,f(38),0),l(St(),F,.5),I),te=ne(g(Y,2.4,9),s(F,2.4),I);return(J,fe)=>{let Le=fe.time-J.hitAt<.3;B.rotation.y=fe.time*(L?4:-4),B.material.color.set(F).multiplyScalar(Le?4:1.5),G.material.opacity=.4+.2*Math.sin(fe.time*5)+(Le?.5:0),te.position.y=f(4+4*Math.sin(fe.time*3))}},rail(S,I){let L=S.x2-S.x,F=S.y2-S.y,Y=Math.hypot(L,F);ke(yt("rail"+Math.round(Y),()=>{let G=[],te=Math.max(2,Math.round(Y/40));for(let J of[-10,10])G.push([O([0,f(16),f(J)],[f(Y),f(16),f(J)],f(3.8)),w()]);for(let J=0;J<=te;J++){G.push([A(7,5,34,Y*J/te,10,0),qe()]);for(let fe of[-13,13])G.push([A(5,10,5,Y*J/te,5,fe),C()])}for(let J of[0,Y])G.push([E(18,21,15,20).translate(f(J),0,0),qe()]);return G}),I);for(let G of[0,Y])ne(g(11,2.6,16).translate(f(G),0,0),s(p,2.4),I);let B=[0,1,2,3].map(()=>ne(new Un(f(5),8,6).scale(2.6,.8,.8),s(15400959,2.4),I));return I.rotation.y=-Math.atan2(F,L),(G,te)=>B.forEach((J,fe)=>J.position.set(f(Y)*((te.time*.55+fe/4)%1),f(20),f(fe%2?10:-10)))},ramp(S,I){let L=S.w,F=S.l,Y=34,B=f(L/2),G=f(F/2),te=f(Y);ke(yt(`ramp${L}${F}`,()=>[[en([R([B,0,G],[B,0,-G],[B,te,-G],[B,te,-G]),R([-B,0,-G],[-B,0,G],[-B,te,-G],[-B,te,-G]),R([B,0,-G],[-B,0,-G],[-B,te,-G],[B,te,-G])]),qe()],[O([-B-.1,f(7),G],[-B-.1,te+f(12),-G],f(3)),w()],[O([B+.1,f(7),G],[B+.1,te+f(12),-G],f(3)),w()],...[-1,1].flatMap(fe=>[0,.5,1].map(Le=>[O([fe*(B+.1),te*Le,G-2*G*Le],[fe*(B+.1),te*Le+f(7+5*Le),G-2*G*Le],f(2.2)),C()]))]),I),ne(R([-B,.03,G],[B,.03,G],[B,te+.03,-G],[-B,te+.03,-G]),gt&&gt.rampM||Ne(),I);let J=ne(O([-B,te,-G],[B,te,-G],f(2.6)),s(m,2.6),I);return(fe,Le)=>J.material.color.set(m).multiplyScalar(1.8+Math.sin(Le.time*6))},belt(S,I){let L=le(S.dir),F=Math.abs(Math.cos(L))>.7,Y=F?S.l:S.w,B=F?S.w:S.l,G=H(st.belt);G.userData.cp=1,G.repeat.set(1,B/(Y*st.belt.height/st.belt.width)),ne(T(Y-10,B,5),d(new _n({map:G,metalness:.3,roughness:.5,emissive:16777215,emissiveMap:G,emissiveIntensity:.25})),I).receiveShadow=!0,ke(yt(`belt${Y}|${B}`,()=>[[A(9,11,B+6,-Y/2,4,0),qe()],[A(9,11,B+6,Y/2,4,0),qe()],[new gn(f(7),f(7),f(Y),12).rotateZ(Math.PI/2).translate(0,f(1),f(B/2)),C()],[new gn(f(7),f(7),f(Y),12).rotateZ(Math.PI/2).translate(0,f(1),f(-B/2)),C()]]),I);for(let te of[-1,1])ne(A(2.5,2.5,B,te*Y/2,10.5,0),s(16576010,1.5),I);return I.rotation.y=-L-Math.PI/2,(te,J)=>{G.offset.y=-J.time*120*(te.power||1)/(Y*st.belt.height/st.belt.width)}},turn(S,I){let L=S.r;ke(yt("turnb"+L,()=>[[E(L+7,L+10,5,48),qe()],[g(L+5,3,5,56),w()]]),I);let F=new Et;return I.add(F),ke(yt("turn"+L,()=>[[E(L,L,8,48,1),ze(3819112)],[E(15,19,9,16,8),C()],...[0,1,2,3,4,5].map(Y=>[A(L*.62,4,13,L*.6,10,0).rotateY(Y*On/6),Y%2?ze(3520767,{roughness:.3}):ze(16735432,{roughness:.3})])]),F),ne(g(L-3,2,9.5,56),s(p,1.8),F),(Y,B)=>{F.rotation.y=-B.time*(Y.speed||.5)*On}},switch(S,I){let L=S.r;ke(yt("swb"+L,()=>[[E(L+7,L+11,6,28),qe()],[g(L+4,3,6),C()]]),I);let F=ke(yt("swc"+L,()=>[[E(L-2,L,12,28),w()],[E(L*.5,L*.62,3,20,12),qe()]]),I),Y=ne(g(L+13,2,2,48),s(16576010,2),I);return(B,G)=>{F.position.y=f(B.on?-4:5),Y.visible=!B.on;let te=1+.14*Math.sin(G.time*6);Y.scale.set(te,1,te)}},oneway(S,I){let L=S.w||380,F=Pe(Q);F.repeat.set(Math.round(L/40),1),F.needsUpdate=!0,ne(T(L,40,1.6),new wt({map:F,blending:Tn,transparent:!0,depthWrite:!1}),I);let Y=ne(new jt(f(L),f(30)).translate(0,f(15),0),new wt({map:St(),color:p,transparent:!0,opacity:.4,side:Yt,depthWrite:!1,blending:Tn}),I);return ne(A(L,4,5,0,2,0),s(p,2.2),I),ke(yt("ow"+L,()=>[-1,1].map(B=>[A(12,34,14,B*(L/2-6),17,0),qe()])),I),(B,G)=>{F.offset.y=-G.time*1.2}},chip(S,I){let L=new Et;I.add(L);let F=ne(new Bs(f(17)).scale(1,1.25,.6),S.had?ze(4879492,{transparent:!0,opacity:.5}):d(new _n({color:55551,emissive:51455,emissiveIntensity:.7,metalness:.4,roughness:.12})),L);oe(a(F.geometry),r,L).userData.own=1;let Y=ne(g(24,1.8,0),s(S.had?3828346:p,S.had?.8:2.2),L);return ne(D(30,1),l(c(),p,S.had?.15:.6),I),S.had||ne(new gn(f(9),f(14),f(110),16,1,!0).translate(0,f(56),0),l(St(),p,.35),I),(B,G)=>{L.position.y=f(30+Math.sin(G.time*4+(B.idx||0))*5),L.rotation.y=G.time*2,Y.rotation.x=Math.sin(G.time*2)*.5}},pit(S,I){return ne(D(S.r,1.2),new wt({color:131848}),I),ne(g(S.r,4,1.5),s(16722517,1.8),I),ke(yt("pit"+S.r,()=>[[g(S.r+8,5,2),$()]]),I),()=>{}},tube(S,I){let F=Array.from({length:41},(Me,Oe)=>{let Qe=gt.tubePt(S,Oe/40);return new N(f(Qe.x-S.x),f(Qe.z),f(Qe.y-S.y))}),Y=new N(0,f(4),0),B=new N(f(S.ex-S.x),f(4),f(S.ey-S.y)),G=new wi([Y,...F,B]),te=f(26);ne(new Qi(G,90,te,16),u("tubeGl",()=>new _n({color:10476799,transparent:!0,opacity:.2,roughness:.04,metalness:.2,envMapIntensity:2.6,depthWrite:!1,side:Yt})),I);let J=[],fe=new N,Le=new N,Je=new N(0,0,1),M=Math.max(6,Math.round(G.getLength()/2.6));for(let Me=0;Me<=M;Me++)G.getPointAt(Me/M,fe),G.getTangentAt(Me/M,Le),J.push(b(new ni(te*1.05,f(3.4),6,24).applyQuaternion(new Hn().setFromUnitVectors(Je,Le)).translate(fe.x,fe.y,fe.z)));let P=en(J),V=ne(P,C(),I);V.castShadow=!0,ne(a(P),r,I);let q=[0,1,2,3].map(()=>ne(new ni(te*.8,f(3),6,24),s(m,2.6),I)),K=yt("tbm"+S.r,()=>[[E(S.r+10,S.r+15,7,32),qe()],[g(S.r+6,5,8),ze(16732120,{roughness:.3})]]);ke(K,I);let ye=new Et;ye.position.set(B.x,0,B.z),I.add(ye),ke(K,ye);let $e=ne(new jt(f(S.r*2),f(S.r*2)).rotateX(-Math.PI/2).translate(0,f(9),0),new wt({map:ie,color:m,transparent:!0,depthWrite:!1}),I);return(Me,Oe)=>{let Qe=Oe.tubeOpen(Me);$e.rotation.y=Oe.time*4,$e.material.color.set(Qe?m:3752014).multiplyScalar(Qe?1.6:1),q.forEach((rt,z)=>{let W=(Oe.time*.5+z/4)%1;G.getPointAt(W,rt.position),G.getTangentAt(W,Le),rt.quaternion.setFromUnitVectors(Je,Le),rt.visible=Qe})}}},Ne=()=>u("rampM",()=>{let S=H(st.top);return d(new _n({map:S,emissive:16777215,emissiveMap:S,emissiveIntensity:.12,metalness:.3,roughness:.4,side:Yt}))});function Ke(S,I){n.remove(I.G),I.G.traverse(L=>{if(L.userData.own){L.geometry.dispose();let F=L.material.map;F&&F.userData.cp&&F.dispose()}}),he.delete(S)}function U(S){Se++;let I=y(S.camy),L=S.tr;L.time=S.time;for(let F of L.props){if(F.dead||!ce[F.type])continue;let Y=F.type==="rail"?Math.max(F.y,F.y2):F.type==="tube"?Math.max(F.y,F.ey):F.y,B=F.type==="rail"?Math.min(F.y,F.y2):F.type==="tube"?Math.min(F.y,F.ey):F.y,G=he.get(F);if(!(y(Y)>I-78&&y(B)<I+26)){G&&(G.G.visible=!1,G.s=Se);continue}if(!G){if(F.type==="belt"&&!st.belt||F.type==="ramp"&&!st.top)continue;let J=new Et;n.add(J),G={G:J,up:ce[F.type](F,J)},he.set(F,G)}G.s=Se,G.G.visible=!0,G.G.position.set(v(F.x),f(F.deck?L.lv(F.deck.i)*Mo:0),y(F.y)),G.up(F,L)}for(let[F,Y]of he)Y.s!==Se&&Ke(F,Y)}let re=[];function xe(S,I,L){S.forEach((F,Y)=>{let B=re[Y];if(!B){let J=new Et;B=re[Y]={G:J,c:oe(new jt(1,1).translate(0,.5,0),new wt({transparent:!0,alphaTest:.35,side:Yt}),J),s:oe(D(34,1.5),new wt({map:c(),color:0,transparent:!0,opacity:.6,depthWrite:!1}),J),r:oe(g(40,2,2,40),s(16722517,1.6),J)},n.add(J)}B.G.visible=!0;let G=u("mobT"+F.img.src,()=>{let J=new mn(F.img);return J.colorSpace=an,J.needsUpdate=!0,J});B.c.material.map!==G&&(B.c.material.map=G,B.c.material.needsUpdate=!0);let te=f(104)*(F.k||1);B.c.scale.set(te*F.face,te*F.img.height/F.img.width,1),B.c.position.y=f(4+Math.sin(L*7+F.x*.05)*3),B.G.position.set(v(F.x),f(F.z),y(F.y)),B.G.rotation.y=I,B.c.rotation.x=-.5,B.c.material.color.setScalar(F.flash?2.6:1.35)});for(let F=S.length;F<re.length;F++)re[F].G.visible=!1}let Te=()=>u("rock",()=>new Ga(f(16),0)),Ue=[],Ve=(S,I)=>Ue[S]||(Ue[S]=I()),ht=[],ge=[],ft=null;function je(S,I){let L=S?S.shots:[];for(let G=0;G<Math.max(L.length,Ue.length);G++){let te=Ve(G,()=>{let J=new Et;return oe(Te(),ze(9081244,{metalness:.1,roughness:.8}),J,1),oe(u("rockI",()=>a(Te())),r,J),n.add(J),J});te.visible=G<L.length,te.visible&&(te.position.set(v(L[G].x),f(22),y(L[G].y)),te.rotation.set(I*9,I*7,0))}let F=S?S.rings:[];for(let G=0;G<Math.max(F.length,ht.length);G++){let te=ht[G]||(ht[G]=oe(new gn(1,1,f(26),64,1,!0).translate(0,f(13),0),l(St(),m,.95),n));if(te.visible=G<F.length,te.visible){te.position.set(v(F[G].x),0,y(F[G].y));let J=Math.max(.01,f(F[G].r));te.scale.set(J,1,J),te.material.color.copy(h(F[G].col||"#ff4fd8")).multiplyScalar(2)}}let Y=S?S.bolts.filter(G=>G.t<=0):[];for(let G=0;G<Math.max(Y.length,ge.length);G++){let te=ge[G]||(ge[G]=(()=>{let J=new Et;for(let fe=0;fe<3;fe++){let Le=[0,0,0],Je=[];for(let M=1;M<10;M++){let P=[(Math.random()-.5)*1.5,M*2,(Math.random()-.5)*1.5];Je.push(b(O(Le,P,.13-fe*.03))),Le=P}oe(en(Je),s(fe?8380415:16777215,4),J)}return n.add(J),J})());te.visible=G<Y.length&&Y[G].fx>0,te.visible&&(te.position.set(v(Y[G].x),0,y(Y[G].y)),te.rotation.y=Math.floor(I*30)*1.7,te.children.forEach((J,fe)=>{J.visible=(Math.floor(I*30)+fe)%2===0}))}let B=S&&S.shield;if(B&&!ft){ft=new Et;let G=new gn(1,1,f(46),28,1,!0,Math.PI/2-1.13,2.26).translate(0,f(27),0);oe(G,new wt({map:de,color:16576010,transparent:!0,opacity:.85,side:Yt,depthWrite:!1}),ft),n.add(ft)}if(ft&&(ft.visible=!!B,B)){let G=f(B.r);ft.position.set(v(B.x),0,y(B.y)),ft.scale.set(G,1,G),ft.rotation.y=-B.a;let te=ft.children[0].material;te.opacity=B.off?.2:.85,te.color.set(B.hit?16777215:16576010).multiplyScalar(B.hit?3:1.5)}}let We=()=>u("zoneT",()=>o(256,256,S=>{let I=S.createRadialGradient(128,128,20,128,128,127);I.addColorStop(0,"rgba(255,255,255,.10)"),I.addColorStop(.7,"rgba(255,255,255,.22)"),I.addColorStop(1,"rgba(255,255,255,.6)"),S.fillStyle=I,S.beginPath(),S.arc(128,128,127,0,On),S.fill(),S.globalCompositeOperation="destination-out";for(let L=0;L<256;L+=14)for(let F=(L/14&1)*7;F<256;F+=14)S.beginPath(),S.arc(F,L,2.6,0,On),S.fill()})),Ct=()=>u("ringG",()=>new pi(.962,1,72).rotateX(-Math.PI/2)),rn=()=>u("dashG",()=>en(Array.from({length:16},(S,I)=>new pi(.95,1,4,1,I*On/16,On/16*.62).rotateX(-Math.PI/2)))),vn=S=>new wt({transparent:!0,depthWrite:!1,side:Yt,...S}),Kr={zone(){let S=new Et,I=new gn(1,1,1,64,1,!0).translate(0,.5,0);return S.userData={f:oe(new $i(1,56).rotateX(-Math.PI/2).translate(0,.07,0),vn({map:We()}),S),d:oe(rn(),vn({}),S),p:oe(Ct(),vn({}),S),c:oe(I,l(St(),16777215,.5),S)},S.userData.d.position.y=.12,S.userData.p.position.y=.14,S},box(){let S=new Et;return S.userData={f:oe(new jt(2,2).rotateX(-Math.PI/2).translate(0,.08,0),vn({map:de}),S),c:oe(new gn(Math.SQRT2,Math.SQRT2,1,4,1,!0).rotateY(Math.PI/4).translate(0,.5,0),l(St(),16777215,.8),S),n:oe(en([[2,0,1],[2,0,-1]].flatMap(([I,,L])=>[new yn(I,.06,.05).translate(0,.09,L),new yn(.05,.06,I).translate(L,.09,0)])),s(16777215,2),S)},S},dome(){let S=new Et,I=Pe(de);return I.repeat.set(9,4),I.needsUpdate=!0,S.userData={s:oe(new Un(1,36,14,0,On,0,Math.PI/2),vn({map:I,blending:Tn}),S),r:oe(Ct(),vn({}),S),t:I},S.userData.r.position.y=.14,S},beam(){let S=new Et,I=new gn(1,1,1,8).rotateZ(Math.PI/2).translate(.5,0,0);return S.userData={a:oe(I,s(16777215,3),S),b:oe(I,l(null,16777215,.28),S)},S},cloud(){let S=new Et;for(let I=0;I<12;I++){let L=new Ea(new Tr({map:c(),transparent:!0,depthWrite:!1}));S.add(L)}return S.userData={},S},arm(){let S=new Et,I=u("armG",()=>new Un(1,12,9)),L=u("armI",()=>a(I));for(let F=0;F<16;F++){let Y=new Et;oe(I,ze(12079103,{roughness:.25}),Y,1),oe(L,r,Y),S.add(Y)}return S},cross(){let S=new Et;return S.userData={m:oe(en([rn().clone(),...[0,1,2,3].map(I=>new jt(.44,.07).rotateX(-Math.PI/2).translate(1,0,0).rotateY(I*On/4))]),vn({color:16722517}),S)},S}},Ks={};function Kc(S,I,L){for(let F in Kr){let Y=Ks[F]||(Ks[F]=[]),B=S.filter(G=>G.k===F);for(let G=0;G<Math.max(B.length,Y.length);G++){let te=Y[G],J=B[G];if(!J){te.visible=!1;continue}te||(te=Y[G]=Kr[F](),n.add(te)),te.visible=!0;let fe=te.userData,Le=h(J.col||"#fff"),Je=J.a==null?1:J.a;if(te.position.set(v(J.x),f(J.z||0)+(J.k==="zone"||J.k==="cross"||J.k==="dome",0),y(J.y)),F==="zone"){let M=Math.max(.01,f(J.r));for(let P of[fe.f,fe.d,fe.p,fe.c])P.material.color.copy(Le);if(fe.f.scale.set(M,1,M),fe.d.scale.set(M,1,M),fe.d.rotation.y=-I*.7,fe.c.scale.set(M,f(J.h||40),M),fe.f.material.opacity=(J.fill==null?.5:J.fill)*Je*.55,fe.f.visible=J.fill!==0,fe.c.material.opacity=(J.r<14?.5:.14+.2*(J.pr||0))*Je,fe.d.material.color.multiplyScalar(1.7),fe.p.visible=J.pr!=null,fe.p.visible){let P=Math.max(.01,M*(J.inn?1-J.pr:J.pr));fe.p.scale.set(P,1,P),fe.p.material.color.multiplyScalar(2.2)}}else if(F==="box"){let M=f(J.r);te.scale.set(M,1,M),fe.c.scale.y=f(J.on?60:16),fe.f.material.color.copy(Le),fe.c.material.color.copy(Le),fe.n.material.color.copy(Le).multiplyScalar(J.on?2.4:1),fe.f.material.opacity=J.on?.5:.18,fe.c.material.opacity=J.on?.6+.3*Math.sin(I*18):.3}else if(F==="dome"){let M=f(J.r);fe.s.scale.set(M,M*.92,M),fe.r.scale.set(M,1,M),fe.s.material.color.copy(Le),fe.s.material.opacity=Je*(.32+.12*Math.sin(I*10)),fe.r.material.color.copy(Le).multiplyScalar(2),fe.t.offset.x=I*.06}else if(F==="beam"){let M=f(J.x2-J.x),P=f(J.y2-J.y),V=Math.max(.01,Math.hypot(M,P)),q=f(J.w||3);te.position.y=f((J.z||0)+(J.h||24)),te.rotation.y=-Math.atan2(P,M),fe.a.scale.set(V,q,q),fe.b.scale.set(V,q*3.2,q*3.2),fe.a.material.color.copy(Le).multiplyScalar(2.6),fe.b.material.color.copy(Le),fe.a.visible=!J.dash||Math.sin(I*30)>-.3}else if(F==="cloud"){let M=f(J.r);te.children.forEach((P,V)=>{let q=V*2.4+I*(.25+V%3*.1),K=M*(V%4?.72:.3),ye=.5+V%3*.5+.2*Math.sin(I*2+V);P.position.set(Math.cos(q)*K,ye,Math.sin(q)*K),P.scale.setScalar(M*1.15),P.material.color.set(V%2?16751334:13127640),P.material.opacity=.42*Je})}else if(F==="arm"){let M=f(J.x2-J.x),P=f(J.y2-J.y),V=Math.hypot(M,P)||1;te.children.forEach((q,K)=>{let ye=K/15,$e=Math.sin(I*12-ye*7)*.5*Math.sin(ye*Math.PI);q.position.set(M*ye-P/V*$e,.8+Math.sin(ye*Math.PI)*1.7,P*ye+M/V*$e),q.scale.setScalar(.42-ye*.17)})}else{let M=f(J.r);te.position.y+=.35,te.rotation.y=-I,te.scale.set(M,1,M),fe.m.material.color.copy(Le).multiplyScalar(2)}}}}let Do=new Wt,Qr=new N,_i=new N,jr=new Hn,No=new Ze;return{set(S,I){ve||Zt(I),S?un(S):k();for(let[L,F]of he)Ke(L,F)},frame(S){let I=S.tr,L=!!(ct&&I&&I.road);if(ct&&(ct.visible=L),ve&&(ve.visible=L,L)){let F=y(S.camy),Y=Math.floor(F/160);for(let B=0;B<3;B++)ve.children[B].position.z=(Y-1+B)*160-60;ve.children[3].position.z=ve.children[4].position.z=Math.max(212,F-60);for(let B=0;B<3;B++)ve.children[B].visible=ve.children[B].position.z>6;ve.userData.tr[0].offset.y=-S.time*.5,ve.userData.tr[1].offset.y=S.time*.5}if(U({...S,tr:I||{props:[]}}),xe(I?I.mobs:[],S.yaw||0,S.time),je(I&&I.boss,S.time),Kc(I&&I.fx||[],S.time),!!L){ae.offset.x=-S.time*3.4;for(let F of be)F(S.time,I);if(He){let F=He.userData.y;gt.cells.forEach((Y,B)=>{F[B]=Y.st===2?F[B]-.5*Math.min(1,S.dt*60):0;let G=Y.st===1?Math.sin(S.time*70+B)*.05:0;Qr.set(v(Y.x)+G,f(-7)+Math.max(-26,F[B]),y(Y.y)),_i.set(f(Y.sw-4),f(14),f(Y.sl-4)),He.setMatrixAt(B,Do.compose(Qr,jr,_i)),He.setColorAt(B,No.set(Y.st===1?14696540:5924756))}),He.instanceMatrix.needsUpdate=!0,He.instanceColor&&(He.instanceColor.needsUpdate=!0)}we&&(we.visible=!!I.chase,I.chase&&(we.position.z=y(I.chase.y),u("virus").uniforms.t.value=S.time))}}}}var Ui=Math.PI*2,qr=(n,e,t)=>Math.max(e,Math.min(t,n)),Eo=(n,e)=>n+Math.random()*(e-n),Po=(n,e,t)=>n+(e-n)*t,Jt=22.8,Gt=10,Xr=6.2,Lu=.42,Yv=329226,Bi=3520767,Oi=16735432,os=n=>n<Xr-.8?-Lu+.05*(n/Xr)**2:n<Xr?Po(-Lu+.04,0,Fc.smoothstep(n,Xr-.8,Xr)):0,Kn,dn,Bn,$n,Ru,Es,$s=0,To=0,zi=270,Hi=470,wo=!1,Zc=!1,Zs,Vn,Ao,Ts,Rn,Ro,Co,Yr,ap;var Du,Nu,Uu,dp,pp,ri,Bu,mp,Zv,Fi,Fu=[],So=[Bi,Oi],Jc=[];function Lo(n){return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
  { float l = max(max(reflectedLight.directDiffuse.r, reflectedLight.directDiffuse.g), reflectedLight.directDiffuse.b); float s = l < 0.02 ? 0.0 : (floor(l * 3.0) + smoothstep(0.35, 0.65, fract(l * 3.0))) / 3.0; reflectedLight.directDiffuse *= mix(1.0, s / max(l, 0.001), 0.8); }`)},n}var op={},oi=(n,e)=>op[n]||(op[n]=e()),Qn=(n,e={})=>oi("p"+n+JSON.stringify(e),()=>Lo(new _n(Object.assign({color:n,metalness:.45,roughness:.34},e)))),$c=(n=12175060,e=.2)=>Qn(n,{metalness:.95,roughness:e}),rs=(n,e=2.4)=>new wt({color:new Ze(n).multiplyScalar(e)}),zu=oi("ink",()=>{let n=new wt({color:Yv,side:En});return n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normal * 0.042;")},n}),gp=n=>{let e=n.clone();for(let t of Object.keys(e.attributes))t!=="position"&&e.deleteAttribute(t);return e=Xc(e,.001),e.computeVertexNormals(),e};function ai(n,e,t,i=!0){let s=new ot(n,e);return s.castShadow=i,s.receiveShadow=!0,t.add(s),s.add(new ot(gp(n),zu)),s}var Js=(n,e=48)=>new Os(n.map(t=>new pe(t[0],t[1])),e),lp=(n,e,t,i=24)=>new gn(n,e,t,i);function as(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new ps(i);return s.colorSpace=an,s}var Hu=()=>oi("gt",()=>as(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)})),Jv=()=>oi("bt",()=>as(256,256,n=>{n.translate(128,128);for(let e=0;e<26;e++){n.strokeStyle=`rgba(255,255,255,${.15+Math.random()*.6})`,n.lineWidth=1+Math.random()*3;let t=74+Math.random()*52,i=Math.random()*Ui;n.beginPath(),n.arc(0,0,t,i,i+.5+Math.random()*1.5),n.stroke()}})),Jr=(n,e,t=1)=>new wt({map:n,color:e,transparent:!0,opacity:t,depthWrite:!1,side:Yt,blending:Tn}),Cu={},$r=n=>{if(Cu[n])return Cu[n];let e=new Ze(16777215);try{let t=/(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(n);t?e.setRGB(t[1]/255,t[2]/255,t[3]/255,an):e.set(n)}catch{}return Cu[n]=e},cp={};function Io(n,e){return cp[n+e]||(cp[n+e]=(()=>{let t=n==="crown"?wu("crown",e,1.36,1.36,.2,.2):wu("ring",e,2.2,.96,.3,0);return t.capM=Lo(new _n({map:t.map,metalness:.3,roughness:.36,envMapIntensity:.9,emissive:16777215,emissiveMap:t.map,emissiveIntensity:.1})),t.sideM=Lo(new _n({vertexColors:!0,metalness:.55,roughness:.3})),t.neonM=new wt({vertexColors:!0,color:new Ze(1.2,1.2,1.2)}),t})())}var hp=(n,e,t)=>oi("boss"+n+t,()=>{let i=e.clone();return i.onBeforeCompile=e.onBeforeCompile,i.color=new Ze(1,.36,.4),i.emissive=new Ze(9043992),i.emissiveMap=null,i.emissiveIntensity=.55,i});function up(n,e,t){for(let[i,s,r]of[[n.cap,t?hp(t,n.capM,0):n.capM,!0],[n.side,t?hp(t,n.sideM,1):n.sideM,!0],[n.neon,n.neonM,!1]])if(i){let a=new ot(i,s);a.castShadow=r,a.receiveShadow=r,e.add(a)}e.add(new ot(n.ink,zu))}var $v=()=>oi("base",()=>({tip:Js([[0,0],[.09,.03],[.16,.16],[.2,.42],[.42,.5],[.42,.6],[0,.6]],20),hull:Js([[.42,.56],[.95,.66],[1.16,.8],[1.16,.96],[.4,.98]],36),core:new ni(1.17,.07,10,48).rotateX(Math.PI/2).translate(0,.88,0),neck:Js([[.3,.96],[1.12,.96],[1.12,1.38],[.3,1.4]],40),collar:Js([[.43,1.5],[.61,1.5],[.61,1.88],[.55,1.96],[.45,1.94],[.43,1.84]],40),pic:new $i(.44,40).rotateX(-Math.PI/2),glass:new Un(.47,28,10,0,Ui,0,Math.PI/2).scale(1,.42,1),pool:new jt(6.8,6.8).rotateX(-Math.PI/2),blur:new pi(1.4,2.3,64,1).rotateX(-Math.PI/2),shield:new Un(2.55,32,20)})),Ni={},Yc=0;function _p(n,e=dn){let t=$v(),i=new Et,s=new Et,r=new Et,a=new Et,o=new Et,l=new Et,c=new Et;i.add(s),s.add(r,c),r.add(l,o,a);let h=n.side?16722517:61695;ai(t.tip,$c(14674160,.14),l),ai(t.hull,Qn(2304568,{metalness:.8,roughness:.3}),l),l.add(new ot(t.core,rs(n.glow,2.4))),ai(t.neck,$c(5858679,.28),l),ai(t.collar,Qn(new Ze(n.color).getHex(),{metalness:.75,roughness:.2}),a),up(Io("ring",n.w),o),up(Io("crown",n.c),a,n.boss&&n.c);let u=new mn(n.img);u.colorSpace=an,u.needsUpdate=!0,u.anisotropy=4;let[d,p,m]=n.face;u.repeat.set(2*m/256,2*m/256),u.offset.set((d-m)/256,1-(p+m)/256);let f=new ot(t.pic,new wt({map:u,toneMapped:!1}));f.position.y=1.9,c.add(f);let _=new ot(t.glass,oi("glass",()=>new _n({color:16777215,transparent:!0,opacity:.16,roughness:.02,metalness:.2,envMapIntensity:2.4,depthWrite:!1})));_.position.y=1.92,c.add(_);let x=new ot(t.pool,Jr(Hu(),h,.42)),v=new ot(t.blur,Jr(Jv(),h,.3));i.add(x),v.position.y=1.32,s.add(v);let y=new ot(t.shield,new hn({transparent:!0,depthWrite:!1,side:Yt,blending:Tn,uniforms:{t:{value:0}},vertexShader:"varying vec3 n, v, p; void main(){ vec4 q = modelViewMatrix * vec4(position,1.); n = normalMatrix * normal; v = -q.xyz; p = position; gl_Position = projectionMatrix * q; }",fragmentShader:"uniform float t; varying vec3 n, v, p; void main(){ float f = pow(1. - abs(dot(normalize(n), normalize(v))), 2.); float h = step(.92, fract(p.y * 2.2 - t * 1.4)); gl_FragColor = vec4(vec3(.35,.72,1.) * (f * 1.1 + h * .18 + .03), 1.); }"}));y.position.y=1,y.visible=!1,i.add(y);let b=16,A=new Xt;A.setAttribute("position",new ln(new Float32Array(b*6),3)),A.setAttribute("color",new ln(new Float32Array(b*6),3));let E=[];for(let T=0;T<b-1;T++)E.push(T*2,T*2+1,T*2+2,T*2+1,T*2+3,T*2+2);A.setIndex(E);let g=new ot(A,oi("tr",()=>new wt({vertexColors:!0,transparent:!0,depthWrite:!1,side:Yt,blending:Tn})));return g.frustumCulled=!1,e.add(g),e.add(i),{root:i,tilt:s,spin:r,cg:a,rg:o,bg:l,pg:c,pic:f,pool:x,blur:v,shield:y,trail:g,lx:0,lz:0,img:n.img,f:u}}function Kv(n){let e=Ni[n];dn.remove(e.root,e.trail),e.f.dispose(),e.trail.geometry.dispose(),delete Ni[n]}function Qv(n){Yc++;let e=n.time;for(let t of n.tops){let i=Ni[t.key];if(i||(i=Ni[t.key]=_p(t)),i.stamp=Yc,i.img!==t.img&&t.img.complete&&(i.img=i.f.image=t.img,i.f.needsUpdate=!0),i.root.visible=!t.hide,i.trail.visible=!t.hide,t.hide)continue;let s=(t.x-zi)/Jt,r=(t.y-Hi)/Jt,a=Math.hypot(s,r),o=a>Gt?0:os(a),l=o+t.h,c=t.vx/Jt,h=t.vy/Jt;i.root.position.set(s,l,r);let u=qr(t.spin,0,1),d=t.stop?0:.02+(1-u)*.2+t.wob,p=e*(9-4*u)+t.side*2,m=1-Math.exp(-9*n.dt);i.lx=Po(i.lx,qr(h*.018,-.3,.3)+Math.sin(p)*d,m),i.lz=Po(i.lz,qr(-c*.018,-.3,.3)+Math.cos(p)*d,m),i.pic.rotation.y=n.yaw||0,i.tilt.rotation.set(i.lx+t.tumble*.8,0,i.lz+t.tumble),i.spin.rotation.y=-t.ang,i.blur.rotation.y=t.ang*.31,i.blur.material.opacity=.42*u;let f=t.h-(t.fz||0);i.pool.position.y=.06-f,i.pool.material.opacity=.42*qr(1-f/5,0,1),i.pool.visible=a<Gt+1||!!t.road,i.root.scale.setScalar(t.s||1);{let A=t.burst||0,E=(g,T,D,R,O,X)=>{if(!A){g.userData.b&&(g.position.set(0,0,0),g.rotation.set(0,0,0),g.userData.b=0);return}g.userData.b=1,g.position.set(T*A,Math.max(-1.1,D*A-7*A*A),R*A),g.rotation.set(O*A,0,X*A)};E(i.cg,2.6,8.5,.8,5,7),E(i.pg,.4,9.5,-.6,.6,.4),E(i.rg,-3.2,5.5,1.6,4,-6),E(i.bg,.8,3,-2.4,-7,3),A?(i.blur.visible=i.pool.visible=!1,i.trail.visible=!1):i.blur.visible=!0}i.shield.visible=!!t.shield&&!t.burst,i.shield.material.uniforms.t.value=e;let _=i.trail.geometry.attributes.position,x=i.trail.geometry.attributes.color,v=t.trail,y=v.length,b=$r(t.trailCol);if(i.trail.visible=y>2,t.burst&&(i.trail.visible=!1),y>2){for(let A=0;A<16;A++){let E=Math.min(A,y-1),g=v[Math.max(0,E-1)],T=v[Math.min(y-1,E+1)],D=Math.hypot(T.x-g.x,T.y-g.y)||1,R=E/y,O=(3+17*R*R)/Jt,X=-(T.y-g.y)/D*O,H=(T.x-g.x)/D*O,Z=(v[E].x-zi)/Jt,$=(v[E].y-Hi)/Jt,ae=os(Math.min(Gt,Math.hypot(Z,$)))+.12+(t.fz||0);_.setXYZ(A*2,Z+X,ae,$+H),_.setXYZ(A*2+1,Z-X,ae,$-H);let Q=.75*R;x.setXYZ(A*2,b.r*Q,b.g*Q,b.b*Q),x.setXYZ(A*2+1,b.r*Q,b.g*Q,b.b*Q)}_.needsUpdate=x.needsUpdate=!0}}for(let t in Ni)Ni[t].stamp!==Yc&&(Ni[t].root.visible=Ni[t].trail.visible=!1,Yc-Ni[t].stamp>1200&&Kv(t))}var fp=n=>{for(;n.children.length;)n.children.pop().traverse(t=>{t.geometry&&t.geometry.dispose()})},bo=(n,e,t,i,s,r,a=.05)=>{let o=new Ai,l=Math.max(2,Math.ceil((i-t)/.09));for(let c=0;c<=l;c++){let h=t+(i-t)*c/l;o[c?"lineTo":"moveTo"](Math.cos(h)*e,Math.sin(h)*e)}for(let c=l;c>=0;c--){let h=t+(i-t)*c/l;o.lineTo(Math.cos(h)*n,Math.sin(h)*n)}return new Ki(o,{depth:s,bevelEnabled:a>0,bevelSize:a,bevelThickness:a,bevelSegments:1}).rotateX(Math.PI/2).translate(0,r+s,0)};function Iu(n,e,t,i,s){let r=[],a=Math.max(4,Math.ceil((i-t)/.06));for(let o=0;o<=a;o++){let l=t+(i-t)*o/a;r.push(new N(Math.cos(l)*n,e,Math.sin(l)*n))}return new Qi(new wi(r),a,s,6)}function jv(n,e,t){let i=[],s=[],r=[],a=0;n.forEach((l,c)=>{let h=n[Math.max(0,c-1)],u=n[Math.min(n.length-1,c+1)],d=Math.hypot(u.x-h.x,u.z-h.z)||1,p=-(u.z-h.z)/d*e,m=(u.x-h.x)/d*e;c&&(a+=Math.hypot(l.x-n[c-1].x,l.z-n[c-1].z));let f=os(Math.hypot(l.x,l.z))+t;i.push(l.x+p,f,l.z+m,l.x-p,f,l.z-m),s.push(a,0,a,1),c&&r.push(c*2-2,c*2,c*2-1,c*2-1,c*2,c*2+1)});let o=new Xt;return o.setAttribute("position",new xt(i,3)),o.setAttribute("uv",new xt(s,2)),o.setIndex(r),o.computeVertexNormals(),o}var bs;function ey(n){let e=qr((n.wallH||24)/24,.45,2.2)*.8;Fi=null,So=n.lit||[Bi,Oi],Fu.forEach(o=>{o.visible=!n.road}),Ro.color.set(So[0]),Co.color.set(So[1]),fp(Vn),fp(Ao),Zs.map&&Zs.map.dispose();let t=new ps(n.floor);t.colorSpace=an,t.anisotropy=8,Zs.map=Zs.emissiveMap=t,Zs.needsUpdate=!0;let i=n.gates.slice().sort((o,l)=>o.a-l.a),s=[],r=[],a=i.length?i.map((o,l)=>[o.a+o.half,l+1<i.length?i[l+1].a-i[l+1].half:i[0].a-i[0].half+Ui]):[[0,Ui]];for(let[o,l]of a){let c=Math.max(1,Math.round((l-o)/.27));for(let h=0;h<c;h++){let u=(l-o)/c,d=.011;(h%5===2?r:s).push(bo(Gt,Gt+1.2,o+u*h+d,o+u*(h+1)-d,e,.12))}Vn.add(new ot(bo(Gt+.06,Gt+1.1,o,l,.4,-.2,0),Qn(1053727,{}))),Vn.add(new ot(Iu(Gt-.02,e-.08,o+.02,l-.02,.05),rs(So[0],2.4)),new ot(Iu(Gt+1.27,e,o+.02,l-.02,.045),rs(So[1],2)))}ai(en(s),Qn(4872830,{metalness:.6,roughness:.36}),Vn),r.length&&ai(en(r),Qn(16576010,{roughness:.4}),Vn);for(let o of i){let l=$r(o.col);for(let d of[-1,1]){let p=o.a+d*(o.half+.035),m=lp(.3,.36,o.goal?2.6:1.9,8).translate(0,.95,0),f=new Et;f.position.set(Math.cos(p)*(Gt+.6),0,Math.sin(p)*(Gt+.6)),ai(m,Qn(1843760,{metalness:.8}),f),ai(lp(.4,.4,.16,8).translate(0,o.goal?2.62:1.92,0),$c(13490404,.2),f);let _=new ot(new Un(.24,14,10).translate(0,o.goal?2.84:2.12,0),new wt({color:l.clone().multiplyScalar(2.6)}));f.add(_),Vn.add(f)}if(o.goal){Fi=new Et;let d=3;for(let p=0;p<d;p++){let m=2*o.half/d,f=bo(Gt+.15,Gt+.75,o.a-o.half+m*p+.004,o.a-o.half+m*(p+1)-.004,2,0,.05),_=f.attributes.uv,x=f.attributes.position;for(let v=0;v<x.count;v++)_.setXY(v,(x.getX(v)+x.getY(v))*.8,0);ai(f,Lo(new _n({map:oi("hzG",()=>{let v=as(64,4,y=>{y.fillStyle="#fcee0a",y.fillRect(0,0,64,4),y.fillStyle="#0b0b0f",y.fillRect(0,0,30,4)});return v.wrapS=Yi,v}),metalness:.35,roughness:.4,emissive:16719936,emissiveIntensity:0})),Fi)}Vn.add(Fi)}if((o.door||o.goal)&&(Vn.add(new ot(bo(Gt-.1,Gt+1.3,o.a-o.half,o.a+o.half,.04,-.02,0),Qn(2765648))),o.door))continue;let c=new ot(bo(Gt,Gt+1.5,o.a-o.half,o.a+o.half,.05,-.7,0),new wt({color:l.clone().multiplyScalar(.9)}));Vn.add(c);let h=new ot(Iu(Gt-.02,.05,o.a-o.half,o.a+o.half,.08),new wt({color:l.clone().multiplyScalar(2.6)}));Vn.add(h);let u=new ot(new jt(o.half*Gt*2.6,3.2).translate(0,1.2,0),Jr(oi("beam",()=>as(8,64,d=>{let p=d.createLinearGradient(0,64,0,0);p.addColorStop(0,"rgba(255,255,255,.9)"),p.addColorStop(1,"rgba(255,255,255,0)"),d.fillStyle=p,d.fillRect(0,0,8,64)})),l.clone(),.4));u.position.set(Math.cos(o.a)*(Gt+.9),-.5,Math.sin(o.a)*(Gt+.9)),u.rotation.y=Math.PI/2-o.a,u.userData.beam=1,Vn.add(u)}n.rails.length&&!bs&&(bs=as(64,64,o=>{o.fillStyle="#0f3d47",o.fillRect(0,0,64,64),o.strokeStyle="#00f0ff",o.lineWidth=9,o.beginPath(),o.moveTo(16,8),o.lineTo(44,32),o.lineTo(16,56),o.stroke()}),bs.wrapS=Yi,bs.repeat.x=1);for(let o of n.rails){let l=o.filter((h,u)=>u%4===0||u===o.length-1).map(h=>({x:(h.x-zi)/Jt,z:(h.y-Hi)/Jt})),c=jv(l,.5,.1);Ao.add(new ot(c,oi("chev",()=>new _n({map:bs,emissive:16777215,emissiveMap:bs,emissiveIntensity:.85,roughness:.4,side:Yt}))));for(let h of[-1,1]){let u=l.map((d,p)=>{let m=l[Math.max(0,p-1)],f=l[Math.min(l.length-1,p+1)],_=Math.hypot(f.x-m.x,f.z-m.z)||1,x=d.x-(f.z-m.z)/_*.5*h,v=d.z+(f.x-m.x)/_*.5*h;return new N(x,os(Math.hypot(x,v))+.17,v)});ai(new Qi(new wi(u),u.length*2,.085,6),Qn(16576010,{roughness:.3}),Ao)}}n.goalOnly&&(Ts.visible=!1),Ts.visible=n.core>0,Ts.scale.set((n.core||.3)*Gt,1,(n.core||.3)*Gt)}var Ou=420,Zr,xp=[],vp=[],XS=new N;function ty(n){let e=0,t=Zr.geometry.attributes.position,i=Zr.geometry.attributes.color;for(let s of n.particles){if(e>=Ou)break;s.z3==null&&(s.f3=n.zAt?n.zAt(s.x,s.y)/Jt:0,s.z3=.9,s.vz3=Eo(1,7.5),s.at3=n.time);let r=Math.min(.05,Math.max(0,n.time-s.at3));s.at3=n.time,s.vz3-=16*r,s.z3+=s.vz3*r,s.z3<.06&&(s.z3=.06,s.vz3=Math.abs(s.vz3)*.4);let a=(s.x-zi)/Jt,o=(s.y-Hi)/Jt,l=os(Math.min(Gt,Math.hypot(a,o)))+s.f3,c=Math.min(1,s.t*2.5)*1.9,h=$r(s.color),u=s.streak?.055:.03,d=(s.vx||0)/Jt,p=(s.vy||0)/Jt,m=s.streak?0:.08;t.setXYZ(e*2,a,l+s.z3,o),t.setXYZ(e*2+1,a-d*u-m,l+s.z3-s.vz3*u*.6-m,o-p*u),i.setXYZ(e*2,h.r*c,h.g*c,h.b*c),i.setXYZ(e*2+1,h.r*c*.2,h.g*c*.2,h.b*c*.2),e++}Zr.geometry.setDrawRange(0,e*2),t.needsUpdate=i.needsUpdate=!0,xp.forEach((s,r)=>{let a=n.waves[r];if(s.visible=!!a,!a)return;let o=a.t/a.max,l=(8+(1-o)*a.R1)/Jt,c=(a.x-zi)/Jt,h=(a.y-Hi)/Jt;s.position.set(c,os(Math.min(Gt,Math.hypot(c,h)))+.3+(n.zAt?n.zAt(a.x,a.y)/Jt:0),h),s.scale.set(l,1,l),s.material.color.copy($r(a.col)),s.material.opacity=o*.9}),vp.forEach((s,r)=>{let a=n.decals[r];if(s.visible=!!a,!a)return;let o=(a.x-zi)/Jt,l=(a.y-Hi)/Jt;s.position.set(o,os(Math.min(Gt,Math.hypot(o,l)))+.03+r*.001,l),s.rotation.y=-a.a,s.scale.setScalar(a.r/Jt*1.1),s.material.opacity=Math.min(1,a.life/2)*.8})}function ny(n){Kn=new kc({canvas:n,antialias:!1,powerPreference:"high-performance"}),Kn.toneMapping=Gs,Kn.toneMappingExposure=.98,Kn.shadowMap.enabled=!0,Kn.shadowMap.type=Hs,dn=new Ls,Bn=new An(46,1,1,400),Bn.matrixAutoUpdate=!0,ri=new Et,dn.add(ri),dn.fog=new Sa(2760808,60,170);{let s=new Ls,r=(o,l,c,h,u,d,p,m)=>{let f=new ot(new yn(o,l,c),new wt({color:new Ze(p).multiplyScalar(m)}));f.position.set(h,u,d),s.add(f)};s.background=new Ze(789024),r(16,.5,5,0,12,0,16777215,7),r(1,10,14,-14,5,0,Bi,5),r(1,10,14,14,5,0,Oi,5),r(12,2,1,0,3,14,10479871,4),r(12,2,1,0,3,-14,16748508,4),r(30,1,30,0,-8,0,1709632,1);let a=new zr(Kn);dn.environment=a.fromScene(s,.03).texture,dn.environmentIntensity=.55,a.dispose()}{let s=[];for(let c=0;c<=60;c++){let h=c/60*Gt;s.push([Math.max(h,1e-4),os(h)])}let r=Js(s,96),a=r.attributes.position,o=r.attributes.uv;for(let c=0;c<a.count;c++)o.setXY(c,.5+a.getX(c)/Gt*.5,.5-a.getZ(c)/Gt*.5);r.computeVertexNormals(),Zs=new _n({color:16777215,roughness:.4,metalness:.2,envMapIntensity:.8,side:Yt,emissive:16777215,emissiveIntensity:.42});let l=new ot(r,Zs);l.receiveShadow=!0,ri.add(l),ri.add(Zv=new ot(new ni(Xr+.02,.035,6,96).rotateX(Math.PI/2).translate(0,.03,0),rs(Oi,2.2)))}Vn=new Et,Ao=new Et,ri.add(Vn,Ao),ri.add(new ot(Js([[Gt-.1,-.05],[Gt+1.3,-1.2],[Gt+1.8,-1.6],[Gt+.8,-4],[3,-6]],48),Qn(1514284,{side:Yt,metalness:.7}))),Ts=new ot(new pi(.955,1,72).rotateX(-Math.PI/2),rs(16576010,1.6)),Ts.material.transparent=!0,Ts.position.y=-Lu+.06,ri.add(Ts);{let s=[];for(let r=0;r<9;r++)s.push([13.6+r*1.15,-.1+r*.75],[14.75+r*1.15,-.1+r*.75]);{let r=new Va({color:1316398,side:Yt}),a=s.map(c=>new pe(c[0],c[1])),o=.86;ri.add(new ot(new Os(a,84,o,Ui-2*o),r));let l=new ot(new Os(a,24,-o,2*o),r);ri.add(l),Fu.push(l)}Du=rs(Bi,1.2),Nu=rs(Oi,1.2);for(let r of[0,1])for(let a of[0,1]){let o=[];for(let c=0;c<9;c+=2)for(let h=0;h<8;h++){let u=(h+.5)*Ui/8,d=Math.abs(u-Math.PI/2)<.8?1:0,p=Math.cos(u)<0?1:0;if(d!==r||p!==a)continue;let m=14,f=[];for(let _=0;_<=m;_++){let x=u-Ui/16+.04+(Ui/8-.08)*_/m;f.push(new N(Math.cos(x)*(13.64+c*1.15),-.05+c*.75,Math.sin(x)*(13.64+c*1.15)))}o.push(new Qi(new wi(f),m,.05,4))}let l=new ot(en(o),a?Du:Nu);ri.add(l),r&&Fu.push(l)}}Uu=new ot(new Un(190,24,16),new hn({side:En,fog:!1,vertexShader:"varying vec3 v; void main(){ v = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"varying vec3 v; void main(){ float h = clamp(v.y*1.5+.12,0.,1.); vec3 k = mix(vec3(1.,.56,.86),vec3(.35,.31,.82),smoothstep(0.,.28,h)); k = mix(k,vec3(.07,.06,.23),smoothstep(.2,.85,h)); gl_FragColor = vec4(k * .7,1.); }"})),dn.add(Uu);{let s=mp=as(128,256,(a,o,l)=>{a.fillStyle="#10122e",a.fillRect(0,0,o,l);for(let c=6;c<l;c+=12)for(let h=6;h<o;h+=12)Math.random()<.42&&(a.fillStyle=["#fcee0a","#7fdfff","#ff9ae6","#ffd9a0"][Math.random()*4|0],a.globalAlpha=.35+Math.random()*.65,a.fillRect(h,c,6,7),a.globalAlpha=1)}),r=[];for(let a=0;a<90;a++){let o=Math.random()*Ui,l=Eo(42,110),c=Eo(10,34),h=Eo(5,11);r.push(new yn(h,c,h).rotateY(o).translate(Math.cos(o)*l,c/2-16,Math.sin(o)*l))}dn.add(pp=new ot(en(r),new wt({map:s}))),dn.add(dp=new ot(new $i(180,32).rotateX(-Math.PI/2).translate(0,-16,0),new wt({color:1051692})))}Jc=[0,1].map(s=>{let r=new Et,a=as(512,288,()=>{}),o=new ot(new jt(7.6,4.28),new wt({map:a}));return ai(new yn(8.2,4.9,.5).translate(0,0,-.32),Qn(2765640,{metalness:.8}),r,!1),r.add(o),r.position.set(s?5.2:-5.2,1.5,-13.4),r.lookAt(s?1:-1,24,14),ri.add(r),a.userData={G0:r},a}),Rn=new Dr(16773856,2.5),Rn.position.set(-7,17,7),Rn.castShadow=!0,Object.assign(Rn.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:4,far:40}),Rn.shadow.bias=-6e-4,Rn.shadow.normalBias=.03,dn.add(Rn,Rn.target),Ro=new ji(Bi,95,30),Co=new ji(Oi,95,30),Ro.position.set(-11,6,-3),Co.position.set(11,6,-3),ap=new Lr(11122431,3810656,.9),Yr=new ji(16769162,0,16),dn.add(Ro,Co,ap,Yr);{let s=new Xt;s.setAttribute("position",new ln(new Float32Array(Ou*6),3)),s.setAttribute("color",new ln(new Float32Array(Ou*6),3)),Zr=new Ra(s,new Ar({vertexColors:!0,transparent:!0,blending:Tn,depthWrite:!1})),Zr.frustumCulled=!1,dn.add(Zr)}let e=new pi(.88,1,56).rotateX(-Math.PI/2);xp=Array.from({length:8},()=>{let s=new ot(e,Jr(null,16777215));return s.visible=!1,dn.add(s),s});let t=as(128,128,s=>{let r=s.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,"rgba(6,5,10,.95)"),r.addColorStop(1,"rgba(6,5,10,0)"),s.fillStyle=r,s.fillRect(0,0,128,128),s.strokeStyle="#05060a",s.lineWidth=3;for(let a=0;a<9;a++){let o=a/9*Ui,l=6;for(s.beginPath(),s.moveTo(64,64);l<56;)l+=14,o+=Eo(-.25,.25),s.lineTo(64+Math.cos(o)*l,64+Math.sin(o)*l);s.stroke()}s.strokeStyle="rgba(255,160,60,.8)",s.lineWidth=3;for(let a of[54,66,76])s.beginPath(),s.moveTo(20,a),s.lineTo(108,a+4),s.stroke()}),i=new jt(2,2).rotateX(-Math.PI/2);vp=Array.from({length:24},()=>{let s=new ot(i,new wt({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return s.visible=!1,dn.add(s),s}),Bu=rp({scene:dn,U:Jt,paint:Qn,steel:$c,neon:rs,inkMat:zu,inkOf:gp,cvTex:as,add:Jr,glowTex:Hu,colOf:$r,once:oi,cel:Lo,CYAN:Bi,PINK:Oi}),$n=null}function iy(n,e,t){$s=n,To=e;let i=Math.min(t,wo?2:1.5);Kn.setPixelRatio(i),Kn.setSize(n,e,!1),Bn.aspect=n/e,$n&&($n.renderTarget1.dispose(),$n.renderTarget2.dispose(),$n.passes.forEach(r=>r.dispose&&r.dispose()));let s=wo?1536:1024;Rn.shadow.mapSize.x!==s&&(Rn.shadow.mapSize.set(s,s),Rn.shadow.map&&(Rn.shadow.map.dispose(),Rn.shadow.map=null)),$n=new mo(Kn,new fn(4,4,{type:xn,samples:wo?4:2})),$n.addPass(new go(dn,Bn)),Ru=new qs(new pe(n,e),.3,.35,1.05),$n.addPass(Ru),$n.addPass(new xo),Es=new Vr({uniforms:{tDiffuse:{value:null},inv:{value:0},sh:{value:0},dim:{value:0},foc:{value:new pe(.5,.5)},asp:{value:1}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float inv, sh, dim, asp; uniform vec2 foc; varying vec2 u; void main(){ vec3 c = vec3(texture2D(tDiffuse, u + vec2(sh,0.)).r, texture2D(tDiffuse, u).g, texture2D(tDiffuse, u - vec2(sh,0.)).b); c = mix(c, 1. - c, inv); float d = length((u - foc) * vec2(1., asp)); c *= 1. - dim * smoothstep(.16, .42, d); gl_FragColor = vec4(c, 1.); }"}),$n.addPass(Es),$n.setPixelRatio(i),$n.setSize(n,e),Ru.setSize(n*i/2,e*i/2),Es.uniforms.asp.value=e/n}var Pu="";function sy(n){let e=n.map(t=>t.name+t.score+(t.tag||"")+t.img.src.length).join("|");e!==Pu&&(Pu=e,n.forEach((t,i)=>{if(!t.img.complete||!t.img.naturalWidth){Pu="";return}let s=Jc[i].image.getContext("2d"),r=i?"#ff5c9a":"#35d6ff";s.setTransform(1,0,0,1,0,0),s.fillStyle="#0a0d1c",s.fillRect(0,0,512,288),s.fillStyle=r,s.globalAlpha=.3;for(let o=-200;o<512;o+=60)s.beginPath(),s.moveTo(o,288),s.lineTo(o+160,0),s.lineTo(o+190,0),s.lineTo(o+30,288),s.fill();s.globalAlpha=1,s.drawImage(t.img,i?226:10,6,276,276);let a=i?16:496;s.textAlign=i?"left":"right",s.lineJoin="round",s.strokeStyle="#05060a",s.lineWidth=12,s.font='italic 900 46px Rajdhani, "Arial Black", sans-serif',s.strokeText(t.tag||(i?"RIVAL":"YOU"),a,76),s.fillStyle=r,s.fillText(t.tag||(i?"RIVAL":"YOU"),a,76),s.lineWidth=20,s.font='italic 900 150px Rajdhani, "Arial Black", sans-serif',t.score!==""&&(s.strokeText(t.score,a,220),s.fillStyle="#fcee0a",s.fillText(t.score,a,220)),Jc[i].needsUpdate=!0}))}function ry(n){if(Zc)return;zi=n.CX,Hi=n.CY,(n.vw!==$s||n.vh!==To)&&iy(n.vw,n.vh,n.dpr);let e=Math.min(.97,n.K),t=Math.sqrt(1-e*e),i=t/n.P/Jt,s=n.zs*Jt*i,r=(n.camx-zi)/Jt,a=(n.camy-Hi)/Jt,o=n.yaw||0;Bn.position.set(r+Math.sin(o)*t*i,e*i,a+Math.cos(o)*t*i),Bn.up.set(0,1,0),Bn.lookAt(r,0,a),Bn.fov=2*Math.atan(To/2/s)*180/Math.PI,Bn.near=Math.max(i*.25,i-33),Bn.far=i+260,Bn.updateProjectionMatrix();{let d=Bn.projectionMatrix.elements;d[8]=-(n.cx-$s/2)/($s/2),d[9]=(n.cy-To/2)/(To/2),Bn.projectionMatrixInverse.copy(Bn.projectionMatrix).invert()}Qv(n),ty(n);{let d=.9+n.cheer*1.6*(.6+.4*Math.sin(n.time*18));Du.color.set(Bi).multiplyScalar(d),Nu.color.set(Oi).multiplyScalar(d)}let l=n.tr&&n.tr.road,c=l&&a>62;ri.visible=!c,pp.visible=!l,c||sy(n.board),Jc.forEach(d=>{d.userData.G0.visible=!n.noScreens});{let d=l?r:0,p=l?Math.round((a-4)*4)/4:0,m=l?17:12;Uu.position.set(d,0,p),dp.position.set(0,0,p),Rn.position.set(d-7,17,p+7),Rn.target.position.set(d,0,p),Rn.target.updateMatrixWorld();let f=Rn.shadow.camera;f.right!==m&&(f.left=f.bottom=-m,f.right=f.top=m,f.updateProjectionMatrix()),Ro.position.set(-11,6,p-3),Co.position.set(11,6,p-3)}if(Bu.frame(n),Fi&&n.gate){let d=n.gate;Fi.userData.y=Po(Fi.userData.y||0,d.open?-2.3:0,.18),Fi.position.y=Fi.userData.y,Fi.children.forEach((p,m)=>{p.material.emissive&&(p.material.emissiveIntensity=d.flash>0?2.2:(1-d.f)*.55*(.7+.3*Math.sin(n.time*8)),p.position.y=Math.sin(m*7+1)*(1-d.f)*.18,p.rotation.x=Math.sin(m*5)*(1-d.f)*.1)})}dn.fog.near=i+8,dn.fog.far=i+120,bs&&(bs.offset.x=-n.time*1.4);let h=.5+.5*Math.sin(n.time*4);for(let d of Vn.children)d.userData.beam&&(d.material.opacity=.28+.25*h);Ts.material.color.copy($r(n.coreCol)).multiplyScalar(n.coreOn?2.6+h:1.1),n.hit?(Yr.position.set((n.hit.x-zi)/Jt,2.6,(n.hit.y-Hi)/Jt),Yr.intensity=Math.max(Yr.intensity,75*n.hit.k)):Yr.intensity*=Math.exp(-14*n.dt);let u=Es.uniforms.dim;u.value=Po(u.value,n.focus?.72:0,1-Math.exp(-14*n.dt)),n.focus&&Es.uniforms.foc.value.set(n.focus.x,1-n.focus.y),Es.uniforms.inv.value=n.inv?1:0,Es.uniforms.sh.value=n.rgb*.012,Es.enabled=n.inv||n.rgb>0||u.value>.01,$n.render(n.dt)}var zt=null;function ay(n){if(Zc)return!1;let e=Math.min(n.dpr,2),t=Math.max(2,Math.round(n.w)),i=Math.max(2,Math.round(n.h));if(!zt){let u=new Ls;u.environment=dn.environment,u.environmentIntensity=.6,u.background=new Ze(263694),zt={sc:u,cam:new An(30,1,.5,60),key:"",w:0,h:0};let d=new Dr(16773856,2.1),p=new ji(Bi,38,20),m=new ji(Oi,38,20);d.position.set(-4,8,5),d.castShadow=!0,d.shadow.mapSize.set(1024,1024),Object.assign(d.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20}),d.shadow.bias=-6e-4,d.shadow.normalBias=.02,p.position.set(-5,2.4,-2),m.position.set(5,2.4,-2),u.add(d,p,m,new Lr(11122431,3810656,.8));let f=Js([[0,-.02],[2.75,-.02],[2.85,-.12],[2.85,-.42],[3.15,-.5],[3.15,-.8],[0,-.8]],72);ai(f,Qn(4609148,{metalness:.35,roughness:.5}),u);for(let[x,v,y]of[[2.6,0,Bi],[2.9,-.27,Oi],[3.18,-.66,Bi]])u.add(new ot(new ni(x,.022,6,96).rotateX(Math.PI/2).translate(0,v,0),rs(y,2.2)));let _=new ot(new jt(13,13).rotateX(-Math.PI/2).translate(0,-.82,0),Jr(Hu(),4865279,.5));u.add(_)}let s=n.top,r=s.key+(n.mode||"");if(zt.key!==r){zt.t&&(zt.sc.remove(zt.t.root,zt.t.trail),zt.t.f.dispose(),zt.t.trail.geometry.dispose());let u=zt.t=_p(s,zt.sc);zt.key=r,u.pool.visible=u.blur.visible=u.trail.visible=u.shield.visible=!1,u.cg.visible=u.pg.visible=!n.mode,u.rg.visible=!n.mode||n.mode==="w",u.bg.visible=!n.mode||n.mode==="a"}let a=zt.t;if(a.img!==s.img&&s.img.complete&&(a.img=a.f.image=s.img,a.f.needsUpdate=!0),zt.w!==t||zt.h!==i||zt.pr!==e||$s!==-1){zt.w=t,zt.h=i,zt.pr=e,$s=-1,Kn.setPixelRatio(e),Kn.setSize(t,i,!1),zt.comp&&(zt.comp.renderTarget1.dispose(),zt.comp.renderTarget2.dispose(),zt.comp.passes.forEach(d=>d.dispose&&d.dispose())),zt.comp=new mo(Kn,new fn(4,4,{type:xn,samples:4})),zt.comp.addPass(new go(zt.sc,zt.cam));let u=new qs(new pe(t,i),.3,.35,1.05);zt.comp.addPass(u),zt.comp.addPass(new xo),zt.comp.setPixelRatio(e),zt.comp.setSize(t,i),u.setSize(t*e/2,i*e/2),zt.cam.aspect=t/i}a.root.rotation.y=-n.ang,a.root.position.y=n.mode==="w"?.1+.08*Math.sin(n.time*2):0;let o=qr(n.tilt,.12,.985),l=12.8*Math.max(1,i/t>1.25?1.12:.8*i/t+.12)/n.zoom,c=l*(t<i?Math.max(1,i/t*.82):1),h=.55;return zt.cam.position.set(0,h+o*c,Math.sqrt(1-o*o)*c),zt.cam.lookAt(0,h,0),zt.cam.updateProjectionMatrix(),zt.comp.render(.016),!0}window.SPIN3D={init(n,e){try{ny(n)}catch(t){return console.warn("3D off:",t.message),Zc=!0,!1}return n.addEventListener("webglcontextlost",t=>{t.preventDefault(),Zc=!0,e()}),!0},arena(n){zi=n.CX,Hi=n.CY,ey(n)},view:ay,track(n){Bu.set(n,mp)},frame:ry,quality(n){n!==wo&&(wo=n,$s=0)},warm(n){for(let e of n)Io("ring",e.w),Io("crown",e.c)},part:Io,dbg:()=>({scene:dn,cam:Bn,renderer:Kn,tops:Ni,bowl:os,U:Jt})};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
