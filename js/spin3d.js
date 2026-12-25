(()=>{var Jf=0,tu=1,$f=2;var ir=1,Kf=2,$r=3,Rs=0,In=1,Vt=2,hs=0,Kr=1,An=2,nu=3,iu=4,Qf=5;var sr=100,jf=101,ed=102,td=103,nd=104,id=200,sd=201,rd=202,ad=203,su=204,ru=205,od=206,ld=207,cd=208,hd=209,ud=210,fd=211,dd=212,pd=213,md=214,Pl=0,Ll=1,Dl=2,Dr=3,Nl=4,Ul=5,Fl=6,Ol=7,au=0,gd=1,xd=2,Hi=0,co=1,ho=2,uo=3,fo=4,po=5,mo=6,rr=7;var ou=300,us=301,Cs=302,go=303,xo=304,Li=1e3,Ii=1001,Bl=1002,mn=1003,uc=1004;var lu=1005;var Zn=1006,_d=1007;var ar=1008;var ni=1009,cu=1010,hu=1011,Qr=1012,fc=1013,Ei=1014,Kn=1015,yn=1016,dc=1017,pc=1018,or=1020,uu=35902,fu=35899,du=1021,pu=1022,Ti=1023,Di=1026,zi=1027,mc=1028,gc=1029,Is=1030,xc=1031;var _c=1033,_o=33776,vo=33777,yo=33778,Mo=33779,vc=35840,yc=35841,Mc=35842,Sc=35843,bc=36196,Ec=37492,Tc=37496,wc=37488,Ac=37489,So=37490,Rc=37491,Cc=37808,Ic=37809,Pc=37810,Lc=37811,Dc=37812,Nc=37813,Uc=37814,Fc=37815,Oc=37816,Bc=37817,Hc=37818,zc=37819,kc=37820,Gc=37821,Vc=36492,Wc=36494,Xc=36495,qc=36283,Yc=36284,bo=36285,Zc=36286;var La=2300,Hl=2301,Cl=2302,Vh=2303,Wh=2400,Xh=2401,qh=2402;var vd=3200;var Jc=0,yd=1,fs="",un="srgb",Da="srgb-linear",Na="linear",Zt="srgb";var Il=7680;var Md=519,Sd=512,bd=513,Ed=514,mu=515,Td=516,wd=517,gu=518,xu=519,_u=35044;var vu="300 es",fi=2e3,Nr=2001;function Gp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Vp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Vp.Float16Array=Float16Array);function Wp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ua(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ad(){let n=Ua("canvas");return n.style.display="block",n}var rf={},Ur=null;function Fa(...n){let e="THREE."+n.shift();Ur?Ur("log",e,...n):console.log(e,...n)}function Rd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function gt(...n){n=Rd(n);let e="THREE."+n.shift();if(Ur)Ur("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function yt(...n){n=Rd(n);let e="THREE."+n.shift();if(Ur)Ur("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Pi(...n){let e=n.join(" ");e in rf||(rf[e]=!0,gt(...n))}function Cd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Id={[Pl]:Pl,[Dl]:Fl,[Nl]:Nl,[Dr]:Ul,[Ll]:Ll,[Fl]:Dl,[Ol]:Ol,[Ul]:Dr},Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],af=1234567,Ra=Math.PI/180,Fr=180/Math.PI;function ds(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]).toLowerCase()}function Pt(n,e,t){return Math.max(e,Math.min(t,n))}function yu(n,e){return(n%e+e)%e}function Xp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function qp(n,e,t){return n!==e?(t-n)/(e-n):0}function Ca(n,e,t){return(1-t)*n+t*e}function Yp(n,e,t,i){return Ca(n,e,1-Math.exp(-t*i))}function Zp(n,e=1){return e-Math.abs(yu(n,e*2)-e)}function Jp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function $p(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Kp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Qp(n,e){return n+Math.random()*(e-n)}function jp(n){return n*(.5-Math.random())}function em(n){n!==void 0&&(af=n);let e=af+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function tm(n){return n*Ra}function nm(n){return n*Fr}function im(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function sm(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Eo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function rm(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),f=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*f,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*f,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*f,o*c);break;case"XZX":n.set(o*f,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*f,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*f,o*c);break;default:gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $c(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=$c(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Su(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=$c(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Kc={DEG2RAD:Ra,RAD2DEG:Fr,generateUUID:ds,clamp:Pt,euclideanModulo:yu,mapLinear:Xp,inverseLerp:qp,lerp:Ca,damp:Yp,pingpong:Zp,smoothstep:Jp,smootherstep:$p,randInt:Kp,randFloat:Qp,randFloatSpread:jp,seededRandom:em,degToRad:tm,radToDeg:nm,isPowerOfTwo:im,ceilPowerOfTwo:sm,floorPowerOfTwo:Eo,setQuaternionFromProperEuler:rm,normalize:Su,denormalize:Mu},me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],g=r[a+2],S=r[a+3];if(d!==S||l!==u||c!==p||f!==g){let h=l*u+c*p+f*g+d*S;h<0&&(u=-u,p=-p,g=-g,S=-S,h=-h);let x=1-o;if(h<.9995){let v=Math.acos(h),y=Math.sin(v);x=Math.sin(x*v)/y,o=Math.sin(o*v)/y,l=l*x+u*o,c=c*x+p*o,f=f*x+g*o,d=d*x+S*o}else{l=l*x+u*o,c=c*x+p*o,f=f*x+g*o,d=d*x+S*o;let v=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=v,c*=v,f*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+f*d+l*p-c*u,e[t+1]=l*g+f*u+c*d-o*p,e[t+2]=c*g+f*p+o*u-l*d,e[t+3]=f*g-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),d=o(r/2),u=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*f*d+c*p*g,this._y=c*p*d-u*f*g,this._z=c*f*g+u*p*d,this._w=c*f*d-u*p*g;break;case"YXZ":this._x=u*f*d+c*p*g,this._y=c*p*d-u*f*g,this._z=c*f*g-u*p*d,this._w=c*f*d+u*p*g;break;case"ZXY":this._x=u*f*d-c*p*g,this._y=c*p*d+u*f*g,this._z=c*f*g+u*p*d,this._w=c*f*d-u*p*g;break;case"ZYX":this._x=u*f*d-c*p*g,this._y=c*p*d+u*f*g,this._z=c*f*g-u*p*d,this._w=c*f*d+u*p*g;break;case"YZX":this._x=u*f*d+c*p*g,this._y=c*p*d+u*f*g,this._z=c*f*g-u*p*d,this._w=c*f*d-u*p*g;break;case"XZY":this._x=u*f*d-c*p*g,this._y=c*p*d-u*f*g,this._z=c*f*g+u*p*d,this._w=c*f*d+u*p*g;break;default:gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(f-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(of.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(of.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),f=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*f,this.y=i+l*f+o*c-r*d,this.z=s+l*d+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return gh.copy(this).projectOnVector(e),this.sub(gh)}reflect(e){return this.sub(gh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gh=new H,of=new Gn,Tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],d=i[7],u=i[2],p=i[5],g=i[8],S=s[0],h=s[3],x=s[6],v=s[1],y=s[4],_=s[7],T=s[2],M=s[5],m=s[8];return r[0]=a*S+o*v+l*T,r[3]=a*h+o*y+l*M,r[6]=a*x+o*_+l*m,r[1]=c*S+f*v+d*T,r[4]=c*h+f*y+d*M,r[7]=c*x+f*_+d*m,r[2]=u*S+p*v+g*T,r[5]=u*h+p*y+g*M,r[8]=u*x+p*_+g*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=f*a-o*c,u=o*l-f*r,p=c*r-a*l,g=t*d+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return e[0]=d*S,e[1]=(s*c-f*i)*S,e[2]=(o*i-s*a)*S,e[3]=u*S,e[4]=(f*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=p*S,e[7]=(i*l-c*t)*S,e[8]=(a*t-i*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xh.makeScale(e,t)),this}rotate(e){return Pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xh.makeRotation(-e)),this}translate(e,t){return Pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xh=new Tt,lf=new Tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cf=new Tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function am(){let n={enabled:!0,workingColorSpace:Da,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Zt&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Zt&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fs?Na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Da]:{primaries:e,whitePoint:i,transfer:Na,toXYZ:lf,fromXYZ:cf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:i,transfer:Zt,toXYZ:lf,fromXYZ:cf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),n}var Nt=am();function rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Lr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var pr,zl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{pr===void 0&&(pr=Ua("canvas")),pr.width=e.width,pr.height=e.height;let s=pr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=pr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ua("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=rs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(rs(t[i]/255)*255):t[i]=rs(t[i]);return{data:t,width:e.width,height:e.height}}else return gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},om=0,Or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_h(s[a].image)):r.push(_h(s[a]))}else r=_h(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function _h(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(gt("Texture: Unable to serialize Texture."),{})}var lm=0,vh=new H,vn=class n extends Ni{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ii,s=Ii,r=Zn,a=ar,o=Ti,l=ni,c=n.DEFAULT_ANISOTROPY,f=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=ds(),this.name="",this.source=new Or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vh).x}get height(){return this.source.getSize(vh).y}get depth(){return this.source.getSize(vh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){gt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){gt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Li:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case Bl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Li:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case Bl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=ou;vn.DEFAULT_ANISOTROPY=1;var en=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Pt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],f=l[4],d=l[8],u=l[1],p=l[5],g=l[9],S=l[2],h=l[6],x=l[10];if(Math.abs(f-u)<.01&&Math.abs(d-S)<.01&&Math.abs(g-h)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+S)<.1&&Math.abs(g+h)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(p+1)/2,T=(x+1)/2,M=(f+u)/4,m=(d+S)/4,E=(g+h)/4;return y>_&&y>T?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=M/i,r=m/i):_>T?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=M/s,r=E/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=m/r,s=E/r),this.set(i,s,r,t),this}let v=Math.sqrt((h-g)*(h-g)+(d-S)*(d-S)+(u-f)*(u-f));return Math.abs(v)<.001&&(v=1),this.x=(h-g)/v,this.y=(d-S)/v,this.z=(u-f)/v,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kl=class extends Ni{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Or(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends kl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Oa=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gl=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Yt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,f,d,u,p,g,S,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,f,d,u,p,g,S,h)}set(e,t,i,s,r,a,o,l,c,f,d,u,p,g,S,h){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=f,x[10]=d,x[14]=u,x[3]=p,x[7]=g,x[11]=S,x[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/mr.setFromMatrixColumn(e,0).length(),r=1/mr.setFromMatrixColumn(e,1).length(),a=1/mr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*f,p=a*d,g=o*f,S=o*d;t[0]=l*f,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=u-S*c,t[9]=-o*l,t[2]=S-u*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*f,p=l*d,g=c*f,S=c*d;t[0]=u+S*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=p*o-g,t[6]=S+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*f,p=l*d,g=c*f,S=c*d;t[0]=u-S*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*f,t[9]=S-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*f,p=a*d,g=o*f,S=o*d;t[0]=l*f,t[4]=g*c-p,t[8]=u*c+S,t[1]=l*d,t[5]=S*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,g=o*l,S=o*c;t[0]=l*f,t[4]=S-u*d,t[8]=g*d+p,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=p*d+g,t[10]=u-S*d}else if(e.order==="XZY"){let u=a*l,p=a*c,g=o*l,S=o*c;t[0]=l*f,t[4]=-d,t[8]=c*f,t[1]=u*d+S,t[5]=a*f,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*f,t[10]=S*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cm,e,hm)}lookAt(e,t,i){let s=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),_s.crossVectors(i,si),_s.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),_s.crossVectors(i,si)),_s.normalize(),Zo.crossVectors(si,_s),s[0]=_s.x,s[4]=Zo.x,s[8]=si.x,s[1]=_s.y,s[5]=Zo.y,s[9]=si.y,s[2]=_s.z,s[6]=Zo.z,s[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],d=i[5],u=i[9],p=i[13],g=i[2],S=i[6],h=i[10],x=i[14],v=i[3],y=i[7],_=i[11],T=i[15],M=s[0],m=s[4],E=s[8],L=s[12],R=s[1],D=s[5],O=s[9],B=s[13],C=s[2],F=s[6],Z=s[10],Y=s[14],ne=s[3],G=s[7],te=s[11],ie=s[15];return r[0]=a*M+o*R+l*C+c*ne,r[4]=a*m+o*D+l*F+c*G,r[8]=a*E+o*O+l*Z+c*te,r[12]=a*L+o*B+l*Y+c*ie,r[1]=f*M+d*R+u*C+p*ne,r[5]=f*m+d*D+u*F+p*G,r[9]=f*E+d*O+u*Z+p*te,r[13]=f*L+d*B+u*Y+p*ie,r[2]=g*M+S*R+h*C+x*ne,r[6]=g*m+S*D+h*F+x*G,r[10]=g*E+S*O+h*Z+x*te,r[14]=g*L+S*B+h*Y+x*ie,r[3]=v*M+y*R+_*C+T*ne,r[7]=v*m+y*D+_*F+T*G,r[11]=v*E+y*O+_*Z+T*te,r[15]=v*L+y*B+_*Y+T*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],d=e[6],u=e[10],p=e[14],g=e[3],S=e[7],h=e[11],x=e[15],v=l*p-c*u,y=o*p-c*d,_=o*u-l*d,T=a*p-c*f,M=a*u-l*f,m=a*d-o*f;return t*(S*v-h*y+x*_)-i*(g*v-h*T+x*M)+s*(g*y-S*T+x*m)-r*(g*_-S*M+h*m)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(a*f-o*c)-i*(r*f-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=e[9],u=e[10],p=e[11],g=e[12],S=e[13],h=e[14],x=e[15],v=t*o-i*a,y=t*l-s*a,_=t*c-r*a,T=i*l-s*o,M=i*c-r*o,m=s*c-r*l,E=f*S-d*g,L=f*h-u*g,R=f*x-p*g,D=d*h-u*S,O=d*x-p*S,B=u*x-p*h,C=v*B-y*O+_*D+T*R-M*L+m*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/C;return e[0]=(o*B-l*O+c*D)*F,e[1]=(s*O-i*B-r*D)*F,e[2]=(S*m-h*M+x*T)*F,e[3]=(u*M-d*m-p*T)*F,e[4]=(l*R-a*B-c*L)*F,e[5]=(t*B-s*R+r*L)*F,e[6]=(h*_-g*m-x*y)*F,e[7]=(f*m-u*_+p*y)*F,e[8]=(a*O-o*R+c*E)*F,e[9]=(i*R-t*O-r*E)*F,e[10]=(g*M-S*_+x*v)*F,e[11]=(d*_-f*M-p*v)*F,e[12]=(o*L-a*D-l*E)*F,e[13]=(t*D-i*L+s*E)*F,e[14]=(S*y-g*T-h*v)*F,e[15]=(f*T-d*y+u*v)*F,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,f=a+a,d=o+o,u=r*c,p=r*f,g=r*d,S=a*f,h=a*d,x=o*d,v=l*c,y=l*f,_=l*d,T=i.x,M=i.y,m=i.z;return s[0]=(1-(S+x))*T,s[1]=(p+_)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(p-_)*M,s[5]=(1-(u+x))*M,s[6]=(h+v)*M,s[7]=0,s[8]=(g+y)*m,s[9]=(h-v)*m,s[10]=(1-(u+S))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=mr.set(s[0],s[1],s[2]).length(),o=mr.set(s[4],s[5],s[6]).length(),l=mr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gi.copy(this);let c=1/a,f=1/o,d=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=f,gi.elements[5]*=f,gi.elements[6]*=f,gi.elements[8]*=d,gi.elements[9]*=d,gi.elements[10]*=d,t.setFromRotationMatrix(gi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=fi,l=!1){let c=this.elements,f=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s),g,S;if(l)g=r/(a-r),S=a*r/(a-r);else if(o===fi)g=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Nr)g=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=fi,l=!1){let c=this.elements,f=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),p=-(i+s)/(i-s),g,S;if(l)g=1/(a-r),S=a/(a-r);else if(o===fi)g=-2/(a-r),S=-(a+r)/(a-r);else if(o===Nr)g=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},mr=new H,gi=new Yt,cm=new H(0,0,0),hm=new H(1,1,1),_s=new H,Zo=new H,si=new H,hf=new Yt,uf=new Gn,as=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return hf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uf.setFromEuler(this),this.setFromQuaternion(uf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};as.DEFAULT_ORDER="XYZ";var Ba=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},um=0,ff=new H,gr=new Gn,es=new Yt,Jo=new H,xa=new H,fm=new H,dm=new Gn,df=new H(1,0,0),pf=new H(0,1,0),mf=new H(0,0,1),gf={type:"added"},pm={type:"removed"},xr={type:"childadded",child:null},yh={type:"childremoved",child:null},Mh=!0,Sh=!0,Nn=class n extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new as,i=new Gn,s=new H(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Tt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=Mh,this.matrixWorldAutoUpdate=Sh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.multiply(gr),this}rotateOnWorldAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.premultiply(gr),this}rotateX(e){return this.rotateOnAxis(df,e)}rotateY(e){return this.rotateOnAxis(pf,e)}rotateZ(e){return this.rotateOnAxis(mf,e)}translateOnAxis(e,t){return ff.copy(e).applyQuaternion(this.quaternion),this.position.add(ff.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(df,e)}translateY(e){return this.translateOnAxis(pf,e)}translateZ(e){return this.translateOnAxis(mf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Jo.copy(e):Jo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(xa,Jo,this.up):es.lookAt(Jo,xa,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),gr.setFromRotationMatrix(es),this.quaternion.premultiply(gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gf),xr.child=e,this.dispatchEvent(xr),xr.child=null):yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pm),yh.child=e,this.dispatchEvent(yh),yh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),es.multiply(e.parent.matrixWorld)),e.applyMatrix4(es),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gf),xr.child=e,this.dispatchEvent(xr),xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,e,fm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,dm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sh=e}};Nn.DEFAULT_UP=new H(0,1,0);var at=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},mm={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let S of e.hand.values()){let h=t.getJointPose(S,i),x=this._getHandJoint(c,S);h!==null&&(x.matrix.fromArray(h.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=h.radius),x.visible=h!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=f.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new at;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function bh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var He=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Nt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Nt.workingColorSpace){if(e=yu(e,1),t=Pt(t,0,1),i=Pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=bh(a,r,e+1/3),this.g=bh(a,r,e),this.b=bh(a,r,e-1/3)}return Nt.colorSpaceToWorking(this,s),this}setStyle(e,t=un){function i(r){r!==void 0&&parseFloat(r)<1&&gt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:gt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);gt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let i=Pd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):gt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}copyLinearToSRGB(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return Nt.workingToColorSpace(kn.copy(this),e),Math.round(Pt(kn.r*255,0,255))*65536+Math.round(Pt(kn.g*255,0,255))*256+Math.round(Pt(kn.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(kn.copy(this),t);let i=kn.r,s=kn.g,r=kn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=f<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=un){Nt.workingToColorSpace(kn.copy(this),e);let t=kn.r,i=kn.g,s=kn.b;return e!==un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(Vs),xi.s===0&&(xi.h=Vs.h),Vs.s===0&&(Vs.h=xi.h);let i=Ca(xi.h,Vs.h,t),s=Ca(xi.s,Vs.s,t),r=Ca(xi.l,Vs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new He;He.NAMES=Pd;var Ha=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new He(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ui=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new as,this.environmentIntensity=1,this.environmentRotation=new as,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new H,ts=new H,Eh=new H,ns=new H,_r=new H,vr=new H,xf=new H,Th=new H,wh=new H,Ah=new H,Rh=new en,Ch=new en,Ih=new en,Hr=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),_i.subVectors(e,t),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){_i.subVectors(s,t),ts.subVectors(i,t),Eh.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(ts),l=_i.dot(Eh),c=ts.dot(ts),f=ts.dot(Eh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*f)*u,g=(a*f-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ns.x),l.addScaledVector(a,ns.y),l.addScaledVector(o,ns.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Rh.setScalar(0),Ch.setScalar(0),Ih.setScalar(0),Rh.fromBufferAttribute(e,t),Ch.fromBufferAttribute(e,i),Ih.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Rh,r.x),a.addScaledVector(Ch,r.y),a.addScaledVector(Ih,r.z),a}static isFrontFacing(e,t,i,s){return _i.subVectors(i,t),ts.subVectors(e,t),_i.cross(ts).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),_i.cross(ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;_r.subVectors(s,i),vr.subVectors(r,i),Th.subVectors(e,i);let l=_r.dot(Th),c=vr.dot(Th);if(l<=0&&c<=0)return t.copy(i);wh.subVectors(e,s);let f=_r.dot(wh),d=vr.dot(wh);if(f>=0&&d<=f)return t.copy(s);let u=l*d-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),t.copy(i).addScaledVector(_r,a);Ah.subVectors(e,r);let p=_r.dot(Ah),g=vr.dot(Ah);if(g>=0&&p<=g)return t.copy(r);let S=p*c-l*g;if(S<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(vr,o);let h=f*g-p*d;if(h<=0&&d-f>=0&&p-g>=0)return xf.subVectors(r,s),o=(d-f)/(d-f+(p-g)),t.copy(s).addScaledVector(xf,o);let x=1/(h+S+u);return a=S*x,o=u*x,t.copy(i).addScaledVector(_r,a).addScaledVector(vr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fi=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$o.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$o.copy(i.boundingBox)),$o.applyMatrix4(e.matrixWorld),this.union($o)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_a),Ko.subVectors(this.max,_a),yr.subVectors(e.a,_a),Mr.subVectors(e.b,_a),Sr.subVectors(e.c,_a),!Ph(gm,yr,Mr,Sr,Ko)))return!1;vs.subVectors(Mr,yr),ys.subVectors(Sr,Mr),Ws.subVectors(yr,Sr);let t=[0,-vs.z,vs.y,0,-ys.z,ys.y,0,-Ws.z,Ws.y,vs.z,0,-vs.x,ys.z,0,-ys.x,Ws.z,0,-Ws.x,-vs.y,vs.x,0,-ys.y,ys.x,0,-Ws.y,Ws.x,0];return Ph(t,yr,Mr,Sr,Ko)?(Qo.crossVectors(vs,ys),t=[Qo.x,Qo.y,Qo.z],Ph(t,yr,Mr,Sr,Ko)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(is),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},is=[new H,new H,new H,new H,new H,new H,new H,new H],vi=new H,$o=new Fi,yr=new H,Mr=new H,Sr=new H,vs=new H,ys=new H,Ws=new H,_a=new H,Ko=new H,Qo=new H,Xs=new H,gm=[1,0,0,0,1,0,0,0,1];function Ph(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Xs.fromArray(n,r);let o=s.x*Math.abs(Xs.x)+s.y*Math.abs(Xs.y)+s.z*Math.abs(Xs.z),l=e.dot(Xs),c=t.dot(Xs),f=i.dot(Xs);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var bn=new H,jo=new me,xm=0,an=class extends Ni{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_u,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?$c(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)jo.fromBufferAttribute(this,t),jo.applyMatrix3(e),this.setXY(t,jo.x,jo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix3(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Mu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Su(e,this.array)}};var Js=class extends an{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var $s=class extends an{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ct=class extends an{constructor(e,t,i){super(new Float32Array(e),t,i)}},_m=new Fi,va=new H,Lh=new H,Oi=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):_m.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;va.subVectors(e,this.center);let t=va.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(va,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(va.copy(e.center).add(Lh)),this.expandByPoint(va.copy(e.center).sub(Lh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vm=0,ui=new Yt,Dh=new Nn,br=new H,ri=new Fi,ya=new Fi,Ri=new H,el=new H,tl=new H,Ut=class n extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gp(e)?$s:Js)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,i){return ui.makeTranslation(e,t,i),this.applyMatrix4(ui),this}scale(e,t,i){return ui.makeScale(e,t,i),this.applyMatrix4(ui),this}lookAt(e){return Dh.lookAt(e),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(el.addVectors(this.boundingBox.min,ri.min),tl.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(el),this.boundingBox.expandByPoint(tl)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ya.setFromBufferAttribute(o),this.morphTargetsRelative?(el.addVectors(ri.min,ya.min),tl.addVectors(ri.max,ya.max),ri.expandByPoint(el),ri.expandByPoint(tl)):(ri.expandByPoint(ya.min),ri.expandByPoint(ya.max))}ri.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ri.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ri));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Ri.fromBufferAttribute(o,c),l&&(br.fromBufferAttribute(e,c),Ri.add(br)),s=Math.max(s,i.distanceToSquared(Ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new an(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new H,l[L]=new H;let f=new H,d=new H,u=new H,p=new me,g=new me,S=new me,h=new H,x=new H;function v(L,R,D){c[L]=c[R]=c[D]=1,f.fromBufferAttribute(i,L),d.fromBufferAttribute(i,R),u.fromBufferAttribute(i,D),p.fromBufferAttribute(r,L),g.fromBufferAttribute(r,R),S.fromBufferAttribute(r,D),d.sub(f),u.sub(f),g.sub(p),S.sub(p);let O=1/(g.x*S.y-S.x*g.y);isFinite(O)&&(h.copy(d).multiplyScalar(S.y).addScaledVector(u,-g.y).multiplyScalar(O),x.copy(u).multiplyScalar(g.x).addScaledVector(d,-S.x).multiplyScalar(O),o[L].add(h),o[R].add(h),o[D].add(h),l[L].add(x),l[R].add(x),l[D].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,R=y.length;L<R;++L){let D=y[L],O=D.start,B=D.count;for(let C=O,F=Math.min(e.count,O+B);C<F;C+=3)v(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let _=new H,T=new H,M=new H,m=new H;function E(L){M.fromBufferAttribute(s,L),m.copy(M);let R=o[L];_.copy(R),_.sub(M.multiplyScalar(M.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(m.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(m,_).normalize()),T.crossVectors(m,R);let O=T.dot(l[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,O)}for(let L=0,R=i.count;L<R;++L)c[L]&&E(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,f=new H,d=new H;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),S=e.getX(u+1),h=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,h),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,h),o.add(f),l.add(f),c.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(h,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ri.fromBufferAttribute(e,t),Ri.normalize(),e.setXYZ(t,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,d=o.normalized,u=new c.constructor(l.length*f),p=0,g=0;for(let S=0,h=l.length;S<h;S++){o.isInterleavedBufferAttribute?p=l[S]*o.data.stride+o.offset:p=l[S]*f;for(let x=0;x<f;x++)u[g++]=c[p++]}return new an(u,f,d)}if(this.index===null)return gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,d=c.length;f<d;f++){let u=c[f],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];f.push(p.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],d=r[c];for(let u=0,p=d.length;u<p;u++)f.push(d[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},za=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_u,this.updateRanges=[],this.version=0,this.uuid=ds()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_f(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_f(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function _f(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ds()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Yn=new H,zr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?$c(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Fa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new an(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Fa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Mu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Su(e,this.data.array)}},Nh=new H,ym=new H,Mm=new Tt,yi=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Nh.subVectors(i,t).cross(ym.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Nh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Mm.getNormalMatrix(e),s=this.coplanarPoint(Nh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Sm=0,Mi=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=Kr,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=su,this.blendDst=ru,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Il,this.stencilZFail=Il,this.stencilZPass=Il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){gt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){gt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new yi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},kr=class extends Mi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Er,Ma=new H,Tr=new H,wr=new H,Ar=new me,Sa=new me,Ld=new Yt,nl=new H,ba=new H,il=new H,vf=new me,Uh=new me,yf=new me,ka=class extends Nn{constructor(e=new kr){if(super(),this.isSprite=!0,this.type="Sprite",Er===void 0){Er=new Ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new za(t,5);Er.setIndex([0,1,2,0,2,3]),Er.setAttribute("position",new zr(i,3,0,!1)),Er.setAttribute("uv",new zr(i,2,3,!1))}this.geometry=Er,this.material=e,this.center=new me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&yt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Tr.setFromMatrixScale(this.matrixWorld),Ld.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),wr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Tr.multiplyScalar(-wr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;sl(nl.set(-.5,-.5,0),wr,a,Tr,s,r),sl(ba.set(.5,-.5,0),wr,a,Tr,s,r),sl(il.set(.5,.5,0),wr,a,Tr,s,r),vf.set(0,0),Uh.set(1,0),yf.set(1,1);let o=e.ray.intersectTriangle(nl,ba,il,!1,Ma);if(o===null&&(sl(ba.set(-.5,.5,0),wr,a,Tr,s,r),Uh.set(0,1),o=e.ray.intersectTriangle(nl,il,ba,!1,Ma),o===null))return;let l=e.ray.origin.distanceTo(Ma);l<e.near||l>e.far||t.push({distance:l,point:Ma.clone(),uv:Hr.getInterpolation(Ma,nl,ba,il,vf,Uh,yf,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function sl(n,e,t,i,s,r){Ar.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Sa.x=r*Ar.x-s*Ar.y,Sa.y=s*Ar.x+r*Ar.y):Sa.copy(Ar),n.copy(e),n.x+=Sa.x,n.y+=Sa.y,n.applyMatrix4(Ld)}var ss=new H,Fh=new H,rl=new H,al=new H,Gr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,t),ss.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Fh.copy(e).add(t).multiplyScalar(.5),rl.copy(t).sub(e).normalize(),al.copy(this.origin).sub(Fh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(rl),o=al.dot(this.direction),l=-al.dot(rl),c=al.lengthSq(),f=Math.abs(1-a*a),d,u,p,g;if(f>0)if(d=a*l-o,u=a*o-l,g=r*f,d>=0)if(u>=-g)if(u<=g){let S=1/f;d*=S,u*=S,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Fh).addScaledVector(rl,u),p}intersectSphere(e,t){if(e.radius<0)return null;ss.subVectors(e.center,this.origin);let i=ss.dot(this.direction),s=ss.dot(ss)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,g=t.x-a.x,S=t.y-a.y,h=t.z-a.z,x=i.x-a.x,v=i.y-a.y,y=i.z-a.z,_=Math.abs(l),T=Math.abs(c),M=Math.abs(f),m,E,L,R,D,O,B,C,F,Z,Y,ne;if(_>=T&&_>=M?(L=l,O=d,F=g,ne=x,l>=0?(m=c,E=f,R=u,D=p,B=S,C=h,Z=v,Y=y):(m=f,E=c,R=p,D=u,B=h,C=S,Z=y,Y=v)):T>=M?(L=c,O=u,F=S,ne=v,c>=0?(m=f,E=l,R=p,D=d,B=h,C=g,Z=y,Y=x):(m=l,E=f,R=d,D=p,B=g,C=h,Z=x,Y=y)):(L=f,O=p,F=h,ne=y,f>=0?(m=l,E=c,R=d,D=u,B=g,C=S,Z=x,Y=v):(m=c,E=l,R=u,D=d,B=S,C=g,Z=v,Y=x)),L===0)return null;let G=m/L,te=E/L,ie=1/L,ae=R-G*O,Ie=D-te*O,Q=B-G*F,ye=C-te*F,Pe=Z-G*ne,Ye=Y-te*ne,_e=Pe*ye-Ye*Q,Me=ae*Ye-Ie*Pe,qt=Q*Ie-ye*ae;if(s){if(_e<0||Me<0||qt<0)return null}else if((_e<0||Me<0||qt<0)&&(_e>0||Me>0||qt>0))return null;let ve=_e+Me+qt;if(ve===0)return null;let $e=ie*(_e*O+Me*F+qt*ne);return(ve>0?$e<0:$e>0)?null:this.at($e/ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class extends Mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Mf=new Yt,qs=new Gr,ol=new Oi,Sf=new H,ll=new H,cl=new H,hl=new H,bf=new H,Ef=new H,Tf=new H,ul=new me,fl=new me,dl=new me,Oh=new en,pl=new en,wf=new H,ml=new H,tt=class extends Nn{constructor(e=new Ut,t=new St){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){pl.setScalar(0);for(let c=0,f=a.length;c<f;c++){let d=l[c];d!==0&&(Oh.fromBufferAttribute(a[c],t),o?pl.addScaledVector(Oh,d):pl.addScaledVector(Oh.sub(i),d))}i.add(pl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ol.copy(i.boundingSphere),ol.applyMatrix4(r),qs.copy(e.ray).recast(e.near),!(ol.containsPoint(qs.origin)===!1&&(qs.intersectSphere(ol,Sf)===null||qs.origin.distanceToSquared(Sf)>(e.far-e.near)**2))&&(Mf.copy(r).invert(),qs.copy(e.ray).applyMatrix4(Mf),!(i.boundingBox!==null&&qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,qs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,S=u.length;g<S;g++){let h=u[g],x=a[h.materialIndex],v=Math.max(h.start,p.start),y=Math.min(o.count,Math.min(h.start+h.count,p.start+p.count));for(let _=v,T=y;_<T;_+=3){let M=o.getX(_),m=o.getX(_+1),E=o.getX(_+2);s=gl(this,x,e,i,c,f,d,M,m,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let h=g,x=S;h<x;h+=3){let v=o.getX(h),y=o.getX(h+1),_=o.getX(h+2);s=gl(this,a,e,i,c,f,d,v,y,_),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,S=u.length;g<S;g++){let h=u[g],x=a[h.materialIndex],v=Math.max(h.start,p.start),y=Math.min(l.count,Math.min(h.start+h.count,p.start+p.count));for(let _=v,T=y;_<T;_+=3){let M=_,m=_+1,E=_+2;s=gl(this,x,e,i,c,f,d,M,m,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let h=g,x=S;h<x;h+=3){let v=h,y=h+1,_=h+2;s=gl(this,a,e,i,c,f,d,v,y,_),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}}};function bm(n,e,t,i,s,r,a,o){let l;if(e.side===In?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Rs,o),l===null)return null;ml.copy(o),ml.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ml);return c<t.near||c>t.far?null:{distance:c,point:ml.clone(),object:n}}function gl(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,ll),n.getVertexAttribute("position",l,cl),n.getVertexAttribute("position",c,hl);let f=bm(n,e,t,i,ll,cl,hl,wf);if(f){let d=new H;Hr.getBarycoord(wf,ll,cl,hl,d),s&&(n.getVertexAttribute("uv",o,ul),n.getVertexAttribute("uv",l,fl),n.getVertexAttribute("uv",c,dl),f.uv=new me().addScaledVector(ul,d.x).addScaledVector(fl,d.y).addScaledVector(dl,d.z)),r&&(n.getVertexAttribute("uv1",o,ul),n.getVertexAttribute("uv1",l,fl),n.getVertexAttribute("uv1",c,dl),f.uv1=new me().addScaledVector(ul,d.x).addScaledVector(fl,d.y).addScaledVector(dl,d.z)),a&&(n.getVertexAttribute("normal",o,bf),n.getVertexAttribute("normal",l,Ef),n.getVertexAttribute("normal",c,Tf),f.normal=new H().addScaledVector(bf,d.x).addScaledVector(Ef,d.y).addScaledVector(Tf,d.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new H,materialIndex:0};Hr.getNormal(ll,cl,hl,u.normal),f.face=u,f.barycoord=d}return f}var Ga=class extends vn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=mn,f=mn,d,u){super(null,a,o,l,c,f,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vr=class extends an{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rr=new Yt,Af=new Yt,xl=[],Rf=new Fi,Em=new Yt,Ea=new tt,Ta=new Oi,Va=class extends tt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Em)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rr),Rf.copy(e.boundingBox).applyMatrix4(Rr),this.boundingBox.union(Rf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rr),Ta.copy(e.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(Ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ea.geometry=this.geometry,Ea.material=this.material,Ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ta.copy(this.boundingSphere),Ta.applyMatrix4(i),e.ray.intersectsSphere(Ta)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rr),Af.multiplyMatrices(i,Rr),Ea.matrixWorld=Af,Ea.raycast(e,xl);for(let a=0,o=xl.length;a<o;a++){let l=xl[a];l.instanceId=r,l.object=this,t.push(l)}xl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ga(new Float32Array(s*this.count),s,this.count,mc,Kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ys=new Oi,Tm=new me(.5,.5),_l=new H,Ss=class{constructor(e=new yi,t=new yi,i=new yi,s=new yi,r=new yi,a=new yi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=fi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],d=r[5],u=r[6],p=r[7],g=r[8],S=r[9],h=r[10],x=r[11],v=r[12],y=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-a,p-f,x-g,T-v).normalize(),s[1].setComponents(c+a,p+f,x+g,T+v).normalize(),s[2].setComponents(c+o,p+d,x+S,T+y).normalize(),s[3].setComponents(c-o,p-d,x-S,T-y).normalize(),i)s[4].setComponents(l,u,h,_).normalize(),s[5].setComponents(c-l,p-u,x-h,T-_).normalize();else if(s[4].setComponents(c-l,p-u,x-h,T-_).normalize(),t===fi)s[5].setComponents(c+l,p+u,x+h,T+_).normalize();else if(t===Nr)s[5].setComponents(l,u,h,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(e){Ys.center.set(0,0,0);let t=Tm.distanceTo(e.center);return Ys.radius=.7071067811865476+t,Ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(_l.x=s.normal.x>0?e.max.x:e.min.x,_l.y=s.normal.y>0?e.max.y:e.min.y,_l.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_l)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cf=new Yt,Vl=class n{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Cf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ss),i[s].setFromProjectionMatrix(Cf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ss),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Wr=class extends Mi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wl=new H,Xl=new H,If=new Yt,wa=new Gr,vl=new Oi,Bh=new H,Pf=new H,ql=class extends Nn{constructor(e=new Ut,t=new Wr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Wl.fromBufferAttribute(t,s-1),Xl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Wl.distanceTo(Xl);e.setAttribute("lineDistance",new ct(i,1))}else gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vl.copy(i.boundingSphere),vl.applyMatrix4(s),vl.radius+=r,e.ray.intersectsSphere(vl)===!1)return;If.copy(s).invert(),wa.copy(e.ray).applyMatrix4(If);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let S=p,h=g-1;S<h;S+=c){let x=f.getX(S),v=f.getX(S+1),y=yl(this,e,wa,l,x,v,S);y&&t.push(y)}if(this.isLineLoop){let S=f.getX(g-1),h=f.getX(p),x=yl(this,e,wa,l,S,h,g-1);x&&t.push(x)}}else{let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let S=p,h=g-1;S<h;S+=c){let x=yl(this,e,wa,l,S,S+1,S);x&&t.push(x)}if(this.isLineLoop){let S=yl(this,e,wa,l,g-1,p,g-1);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yl(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Wl.fromBufferAttribute(o,s),Xl.fromBufferAttribute(o,r),t.distanceSqToSegment(Wl,Xl,Bh,Pf)>i)return;Bh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Bh);if(!(c<e.near||c>e.far))return{distance:c,point:Pf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Lf=new H,Df=new H,Wa=class extends ql{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Lf.fromBufferAttribute(t,s),Df.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Lf.distanceTo(Df);e.setAttribute("lineDistance",new ct(i,1))}else gt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Yl=class extends Mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nf=new Yt,Yh=new Gr,Ml=new Oi,Sl=new H,Xa=class extends Nn{constructor(e=new Ut,t=new Yl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ml.copy(i.boundingSphere),Ml.applyMatrix4(s),Ml.radius+=r,e.ray.intersectsSphere(Ml)===!1)return;Nf.copy(s).invert(),Yh.copy(e.ray).applyMatrix4(Nf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,S=p;g<S;g++){let h=c.getX(g);Sl.fromBufferAttribute(d,h),Uf(Sl,h,l,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=u,S=p;g<S;g++)Sl.fromBufferAttribute(d,g),Uf(Sl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Uf(n,e,t,i,s,r,a){let o=Yh.distanceSqToPoint(n);if(o<t){let l=new H;Yh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var qa=class extends vn{constructor(e=[],t=us,i,s,r,a,o,l,c,f){super(e,t,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bs=class extends vn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var os=class extends vn{constructor(e,t,i=Ei,s,r,a,o=mn,l=mn,c,f=Di,d=1){if(f!==Di&&f!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ya=class extends os{constructor(e,t=Ei,i=us,s,r,a=mn,o=mn,l,c=Di){let f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Za=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wn=class n extends Ut{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],d=[],u=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(d,2));function g(S,h,x,v,y,_,T,M,m,E,L){let R=_/m,D=T/E,O=_/2,B=T/2,C=M/2,F=m+1,Z=E+1,Y=0,ne=0,G=new H;for(let te=0;te<Z;te++){let ie=te*D-B;for(let ae=0;ae<F;ae++){let Ie=ae*R-O;G[S]=Ie*v,G[h]=ie*y,G[x]=C,c.push(G.x,G.y,G.z),G[S]=0,G[h]=0,G[x]=M>0?1:-1,f.push(G.x,G.y,G.z),d.push(ae/m),d.push(1-te/E),Y+=1}}for(let te=0;te<E;te++)for(let ie=0;ie<m;ie++){let ae=u+ie+F*te,Ie=u+ie+F*(te+1),Q=u+(ie+1)+F*(te+1),ye=u+(ie+1)+F*te;l.push(ae,Ie,ye),l.push(Ie,Q,ye),ne+=6}o.addGroup(p,ne,L),p+=ne,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ls=class n extends Ut{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new H,f=new me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[u]/e+1)/2,f.y=(a[u+1]/e+1)/2,l.push(f.x,f.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},on=class n extends Ut{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],u=[],p=[],g=0,S=[],h=i/2,x=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new ct(d,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(p,2));function v(){let _=new H,T=new H,M=0,m=(t-e)/i;for(let E=0;E<=r;E++){let L=[],R=E/r,D=R*(t-e)+e;for(let O=0;O<=s;O++){let B=O/s,C=B*l+o,F=Math.sin(C),Z=Math.cos(C);T.x=D*F,T.y=-R*i+h,T.z=D*Z,d.push(T.x,T.y,T.z),_.set(F,m,Z).normalize(),u.push(_.x,_.y,_.z),p.push(B,1-R),L.push(g++)}S.push(L)}for(let E=0;E<s;E++)for(let L=0;L<r;L++){let R=S[L][E],D=S[L+1][E],O=S[L+1][E+1],B=S[L][E+1];(e>0||L!==0)&&(f.push(R,D,B),M+=3),(t>0||L!==r-1)&&(f.push(D,O,B),M+=3)}c.addGroup(x,M,0),x+=M}function y(_){let T=g,M=new me,m=new H,E=0,L=_===!0?e:t,R=_===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,h*R,0),u.push(0,R,0),p.push(.5,.5),g++;let D=g;for(let O=0;O<=s;O++){let C=O/s*l+o,F=Math.cos(C),Z=Math.sin(C);m.x=L*Z,m.y=h*R,m.z=L*F,d.push(m.x,m.y,m.z),u.push(0,R,0),M.x=F*.5+.5,M.y=Z*.5*R+.5,p.push(M.x,M.y),g++}for(let O=0;O<s;O++){let B=T+O,C=D+O;_===!0?f.push(C,C+1,B):f.push(C+1,C,B),E+=3}c.addGroup(x,E,_===!0?1:2),x+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ks=class n extends on{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ja=class n extends Ut{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),f(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new H,_=new H,T=new H;for(let M=0;M<t.length;M+=3)p(t[M+0],y),p(t[M+1],_),p(t[M+2],T),l(y,_,T,v)}function l(v,y,_,T){let M=T+1,m=[];for(let E=0;E<=M;E++){m[E]=[];let L=v.clone().lerp(_,E/M),R=y.clone().lerp(_,E/M),D=M-E;for(let O=0;O<=D;O++)O===0&&E===M?m[E][O]=L:m[E][O]=L.clone().lerp(R,O/D)}for(let E=0;E<M;E++)for(let L=0;L<2*(M-E)-1;L++){let R=Math.floor(L/2);L%2===0?(u(m[E][R+1]),u(m[E+1][R]),u(m[E][R])):(u(m[E][R+1]),u(m[E+1][R+1]),u(m[E+1][R]))}}function c(v){let y=new H;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function f(){let v=new H;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=h(v)/2/Math.PI+.5,T=x(v)/Math.PI+.5;a.push(_,1-T)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){let y=a[v+0],_=a[v+2],T=a[v+4],M=Math.max(y,_,T),m=Math.min(y,_,T);M>.9&&m<.1&&(y<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function p(v,y){let _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function g(){let v=new H,y=new H,_=new H,T=new H,M=new me,m=new me,E=new me;for(let L=0,R=0;L<r.length;L+=9,R+=6){v.set(r[L+0],r[L+1],r[L+2]),y.set(r[L+3],r[L+4],r[L+5]),_.set(r[L+6],r[L+7],r[L+8]),M.set(a[R+0],a[R+1]),m.set(a[R+2],a[R+3]),E.set(a[R+4],a[R+5]),T.copy(v).add(y).add(_).divideScalar(3);let D=h(T);S(M,R+0,v,D),S(m,R+2,y,D),S(E,R+4,_,D)}}function S(v,y,_,T){T<0&&v.x===1&&(a[y]=v.x-1),_.x===0&&_.z===0&&(a[y]=T/2/Math.PI+.5)}function h(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){gt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let f=i[s],u=i[s+1]-f,p=(a-f)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new me:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new H,s=[],r=[],a=[],o=new H,l=new Yt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Pt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Pt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Xr=class extends ai{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*f-p*d+this.aX,c=u*d+p*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zl=class extends Xr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bu(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,d){let u=(a-r)/c-(o-r)/(c+f)+(o-a)/f,p=(o-a)/f-(l-a)/(f+d)+(l-o)/d;u*=f,p*=f,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Ff=new H,Of=new H,Hh=new bu,zh=new bu,kh=new bu,Si=class extends ai{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new H){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(Of.subVectors(s[0],s[1]).add(s[0]),c=Of);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Ff.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Ff),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),S=Math.pow(d.distanceToSquared(u),p),h=Math.pow(u.distanceToSquared(f),p);S<1e-4&&(S=1),g<1e-4&&(g=S),h<1e-4&&(h=S),Hh.initNonuniformCatmullRom(c.x,d.x,u.x,f.x,g,S,h),zh.initNonuniformCatmullRom(c.y,d.y,u.y,f.y,g,S,h),kh.initNonuniformCatmullRom(c.z,d.z,u.z,f.z,g,S,h)}else this.curveType==="catmullrom"&&(Hh.initCatmullRom(c.x,d.x,u.x,f.x,this.tension),zh.initCatmullRom(c.y,d.y,u.y,f.y,this.tension),kh.initCatmullRom(c.z,d.z,u.z,f.z,this.tension));return i.set(Hh.calc(l),zh.calc(l),kh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function wm(n,e){let t=1-n;return t*t*e}function Am(n,e){return 2*(1-n)*n*e}function Rm(n,e){return n*n*e}function Ia(n,e,t,i){return wm(n,e)+Am(n,t)+Rm(n,i)}function Cm(n,e){let t=1-n;return t*t*t*e}function Im(n,e){let t=1-n;return 3*t*t*n*e}function Pm(n,e){return 3*(1-n)*n*n*e}function Lm(n,e){return n*n*n*e}function Pa(n,e,t,i,s){return Cm(n,e)+Im(n,t)+Pm(n,i)+Lm(n,s)}var $a=class extends ai{constructor(e=new me,t=new me,i=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new me){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Pa(e,s.x,r.x,a.x,o.x),Pa(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jl=class extends ai{constructor(e=new H,t=new H,i=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new H){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Pa(e,s.x,r.x,a.x,o.x),Pa(e,s.y,r.y,a.y,o.y),Pa(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ka=class extends ai{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bi=class extends ai{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qa=class extends ai{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ia(e,s.x,r.x,a.x),Ia(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends ai{constructor(e=new H,t=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new H){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ia(e,s.x,r.x,a.x),Ia(e,s.y,r.y,a.y),Ia(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Bf(o,l.x,c.x,f.x,d.x),Bf(o,l.y,c.y,f.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},$l=Object.freeze({__proto__:null,ArcCurve:Zl,CatmullRomCurve3:Si,CubicBezierCurve:$a,CubicBezierCurve3:Jl,EllipseCurve:Xr,LineCurve:Ka,LineCurve3:Bi,QuadraticBezierCurve:Qa,QuadraticBezierCurve3:ja,SplineCurve:eo}),Kl=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $l[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new $l[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Qs=class extends Kl{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ka(this.currentPoint.clone(),new me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Qa(this.currentPoint.clone(),new me(e,t),new me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new $a(this.currentPoint.clone(),new me(e,t),new me(i,s),new me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new eo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Xr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vn=class extends Qs{constructor(e){super(e),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Qs().fromJSON(s))}return this}};function Dm(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Dd(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Bm(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let f=o,d=l;for(let u=t;u<s;u+=t){let p=n[u],g=n[u+1];p<o&&(o=p),g<l&&(l=g),p>f&&(f=p),g>d&&(d=g)}c=Math.max(f-o,d-l),c=c!==0?32767/c:0}return to(r,a,t,o,l,c,0),a}function Dd(n,e,t,i,s){let r;if(s===Jm(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Hf(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Hf(a/i|0,n[a],n[a+1],r);return r&&qr(r,r.next)&&(io(r),r=r.next),r}function js(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(qr(t,t.next)||pn(t.prev,t,t.next)===0)){if(io(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function to(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Vm(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Um(n,i,s,r):Nm(n)){e.push(l.i,n.i,c.i),io(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Fm(js(n),e),to(n,e,t,i,s,r,2)):a===2&&Om(n,e,t,i,s,r):to(js(n),e,t,i,s,r,1);break}}}function Nm(n){let e=n.prev,t=n,i=n.next;if(pn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,f=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=f&&g.x<=u&&g.y>=d&&g.y<=p&&Aa(s,o,r,l,a,c,g.x,g.y)&&pn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Um(n,e,t,i){let s=n.prev,r=n,a=n.next;if(pn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,d=r.y,u=a.y,p=Math.min(o,l,c),g=Math.min(f,d,u),S=Math.max(o,l,c),h=Math.max(f,d,u),x=Zh(p,g,e,t,i),v=Zh(S,h,e,t,i),y=n.prevZ,_=n.nextZ;for(;y&&y.z>=x&&_&&_.z<=v;){if(y.x>=p&&y.x<=S&&y.y>=g&&y.y<=h&&y!==s&&y!==a&&Aa(o,f,l,d,c,u,y.x,y.y)&&pn(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=p&&_.x<=S&&_.y>=g&&_.y<=h&&_!==s&&_!==a&&Aa(o,f,l,d,c,u,_.x,_.y)&&pn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=x;){if(y.x>=p&&y.x<=S&&y.y>=g&&y.y<=h&&y!==s&&y!==a&&Aa(o,f,l,d,c,u,y.x,y.y)&&pn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=p&&_.x<=S&&_.y>=g&&_.y<=h&&_!==s&&_!==a&&Aa(o,f,l,d,c,u,_.x,_.y)&&pn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Fm(n,e){let t=n;do{let i=t.prev,s=t.next.next;!qr(i,s)&&Ud(i,t,t.next,s)&&no(i,s)&&no(s,i)&&(e.push(i.i,t.i,s.i),io(t),io(t.next),t=n=s),t=t.next}while(t!==n);return js(t)}function Om(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&qm(a,o)){let l=Fd(a,o);a=js(a,a.next),l=js(l,l.next),to(a,e,t,i,s,r,0),to(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Bm(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Dd(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Xm(c))}s.sort(Hm);for(let r=0;r<s.length;r++)t=zm(s[r],t);return t}function Hm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function zm(n,e){let t=km(n,e);if(!t)return e;let i=Fd(t,n);return js(i,i.next),js(t,t.next)}function km(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(qr(n,t))return t;do{if(qr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Nd(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);no(t,n)&&(d<f||d===f&&(t.x>a.x||t.x===a.x&&Gm(a,t)))&&(a=t,f=d)}t=t.next}while(t!==o);return a}function Gm(n,e){return pn(n.prev,n,e.prev)<0&&pn(e.next,n,n.next)<0}function Vm(n,e,t,i){let s=n;do s.z===0&&(s.z=Zh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Wm(s)}function Wm(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Zh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Xm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Nd(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Aa(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Nd(n,e,t,i,s,r,a,o)}function qm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Ym(n,e)&&(no(n,e)&&no(e,n)&&Zm(n,e)&&(pn(n.prev,n,e.prev)||pn(n,e.prev,e))||qr(n,e)&&pn(n.prev,n,n.next)>0&&pn(e.prev,e,e.next)>0)}function pn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function qr(n,e){return n.x===e.x&&n.y===e.y}function Ud(n,e,t,i){let s=El(pn(n,e,t)),r=El(pn(n,e,i)),a=El(pn(t,i,n)),o=El(pn(t,i,e));return!!(s!==r&&a!==o||s===0&&bl(n,t,e)||r===0&&bl(n,i,e)||a===0&&bl(t,n,i)||o===0&&bl(t,e,i))}function bl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function El(n){return n>0?1:n<0?-1:0}function Ym(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ud(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function no(n,e){return pn(n.prev,n,n.next)<0?pn(n,e,n.next)>=0&&pn(n,n.prev,e)>=0:pn(n,e,n.prev)<0||pn(n,n.next,e)<0}function Zm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Fd(n,e){let t=Jh(n.i,n.x,n.y),i=Jh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Hf(n,e,t,i){let s=Jh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function io(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Jh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jm(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var $h=class{static triangulate(e,t,i=2){return Dm(e,t,i)}},Zs=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];zf(e),kf(i,e);let a=e.length;t.forEach(zf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,kf(i,t[l]);let o=$h.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function zf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function kf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Jn=class n extends Ut{constructor(e=new Vn([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ct(s,3)),this.setAttribute("uv",new ct(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,h=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:$m,y,_=!1,T,M,m,E;if(x){y=x.getSpacedPoints(f),_=!0,u=!1;let de=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(f,de),M=new H,m=new H,E=new H}u||(h=0,p=0,g=0,S=0);let L=o.extractPoints(c),R=L.shape,D=L.holes;!Zs.isClockWise(R)&&(R=R.reverse());for(let de=0,Le=D.length;de<Le;de++){let Ae=D[de];Zs.isClockWise(Ae)&&(D[de]=Ae.reverse())}function B(de){let Ae=10000000000000001e-36,We=de[0];for(let Oe=1;Oe<=de.length;Oe++){let wt=Oe%de.length,ot=de[wt],Dt=ot.x-We.x,Ft=ot.y-We.y,zt=Dt*Dt+Ft*Ft,K=Math.max(Math.abs(ot.x),Math.abs(ot.y),Math.abs(We.x),Math.abs(We.y)),jt=Ae*K*K;if(zt<=jt){de.splice(wt,1),Oe--;continue}We=ot}}B(R),D.forEach(B);let C=D.length,F=R;for(let de=0;de<C;de++){let Le=D[de];R=R.concat(Le)}function Z(de,Le,Ae){return Le||yt("ExtrudeGeometry: vec does not exist"),de.clone().addScaledVector(Le,Ae)}let Y=R.length;function ne(de,Le,Ae){let We,Oe,wt,ot=de.x-Le.x,Dt=de.y-Le.y,Ft=Ae.x-de.x,zt=Ae.y-de.y,K=ot*ot+Dt*Dt,jt=ot*zt-Dt*Ft;if(Math.abs(jt)>Number.EPSILON){let It=Math.sqrt(K),dt=Math.sqrt(Ft*Ft+zt*zt),xe=Le.x-Dt/It,_t=Le.y+ot/It,et=Ae.x-zt/dt,st=Ae.y+Ft/dt,I=((et-xe)*zt-(st-_t)*Ft)/(ot*zt-Dt*Ft);We=xe+ot*I-de.x,Oe=_t+Dt*I-de.y;let w=We*We+Oe*Oe;if(w<=2)return new me(We,Oe);wt=Math.sqrt(w/2)}else{let It=!1;ot>Number.EPSILON?Ft>Number.EPSILON&&(It=!0):ot<-Number.EPSILON?Ft<-Number.EPSILON&&(It=!0):Math.sign(Dt)===Math.sign(zt)&&(It=!0),It?(We=-Dt,Oe=ot,wt=Math.sqrt(K)):(We=ot,Oe=Dt,wt=Math.sqrt(K/2))}return new me(We/wt,Oe/wt)}let G=[];for(let de=0,Le=F.length,Ae=Le-1,We=de+1;de<Le;de++,Ae++,We++)Ae===Le&&(Ae=0),We===Le&&(We=0),G[de]=ne(F[de],F[Ae],F[We]);let te=[],ie,ae=G.concat();for(let de=0,Le=C;de<Le;de++){let Ae=D[de];ie=[];for(let We=0,Oe=Ae.length,wt=Oe-1,ot=We+1;We<Oe;We++,wt++,ot++)wt===Oe&&(wt=0),ot===Oe&&(ot=0),ie[We]=ne(Ae[We],Ae[wt],Ae[ot]);te.push(ie),ae=ae.concat(ie)}let Ie;if(h===0)Ie=Zs.triangulateShape(F,D);else{let de=[],Le=[];for(let Ae=0;Ae<h;Ae++){let We=Ae/h,Oe=p*Math.cos(We*Math.PI/2),wt=g*Math.sin(We*Math.PI/2)+S;for(let ot=0,Dt=F.length;ot<Dt;ot++){let Ft=Z(F[ot],G[ot],wt);Me(Ft.x,Ft.y,-Oe),We===0&&de.push(Ft)}for(let ot=0,Dt=C;ot<Dt;ot++){let Ft=D[ot];ie=te[ot];let zt=[];for(let K=0,jt=Ft.length;K<jt;K++){let It=Z(Ft[K],ie[K],wt);Me(It.x,It.y,-Oe),We===0&&zt.push(It)}We===0&&Le.push(zt)}}Ie=Zs.triangulateShape(de,Le)}let Q=Ie.length,ye=g+S;for(let de=0;de<Y;de++){let Le=u?Z(R[de],ae[de],ye):R[de];_?(m.copy(T.normals[0]).multiplyScalar(Le.x),M.copy(T.binormals[0]).multiplyScalar(Le.y),E.copy(y[0]).add(m).add(M),Me(E.x,E.y,E.z)):Me(Le.x,Le.y,0)}for(let de=1;de<=f;de++)for(let Le=0;Le<Y;Le++){let Ae=u?Z(R[Le],ae[Le],ye):R[Le];_?(m.copy(T.normals[de]).multiplyScalar(Ae.x),M.copy(T.binormals[de]).multiplyScalar(Ae.y),E.copy(y[de]).add(m).add(M),Me(E.x,E.y,E.z)):Me(Ae.x,Ae.y,d/f*de)}for(let de=h-1;de>=0;de--){let Le=de/h,Ae=p*Math.cos(Le*Math.PI/2),We=g*Math.sin(Le*Math.PI/2)+S;for(let Oe=0,wt=F.length;Oe<wt;Oe++){let ot=Z(F[Oe],G[Oe],We);Me(ot.x,ot.y,d+Ae)}for(let Oe=0,wt=D.length;Oe<wt;Oe++){let ot=D[Oe];ie=te[Oe];for(let Dt=0,Ft=ot.length;Dt<Ft;Dt++){let zt=Z(ot[Dt],ie[Dt],We);_?Me(zt.x,zt.y+y[f-1].y,y[f-1].x+Ae):Me(zt.x,zt.y,d+Ae)}}}Pe(),Ye();function Pe(){let de=s.length/3;if(u){let Le=0,Ae=Y*Le;for(let We=0;We<Q;We++){let Oe=Ie[We];qt(Oe[2]+Ae,Oe[1]+Ae,Oe[0]+Ae)}Le=f+h*2,Ae=Y*Le;for(let We=0;We<Q;We++){let Oe=Ie[We];qt(Oe[0]+Ae,Oe[1]+Ae,Oe[2]+Ae)}}else{for(let Le=0;Le<Q;Le++){let Ae=Ie[Le];qt(Ae[2],Ae[1],Ae[0])}for(let Le=0;Le<Q;Le++){let Ae=Ie[Le];qt(Ae[0]+Y*f,Ae[1]+Y*f,Ae[2]+Y*f)}}i.addGroup(de,s.length/3-de,0)}function Ye(){let de=s.length/3,Le=0;_e(F,Le),Le+=F.length;for(let Ae=0,We=D.length;Ae<We;Ae++){let Oe=D[Ae];_e(Oe,Le),Le+=Oe.length}i.addGroup(de,s.length/3-de,1)}function _e(de,Le){let Ae=de.length;for(;--Ae>=0;){let We=Ae,Oe=Ae-1;Oe<0&&(Oe=de.length-1);for(let wt=0,ot=f+h*2;wt<ot;wt++){let Dt=Y*wt,Ft=Y*(wt+1),zt=Le+We+Dt,K=Le+Oe+Dt,jt=Le+Oe+Ft,It=Le+We+Ft;ve(zt,K,jt,It)}}}function Me(de,Le,Ae){l.push(de),l.push(Le),l.push(Ae)}function qt(de,Le,Ae){$e(de),$e(Le),$e(Ae);let We=s.length/3,Oe=v.generateTopUV(i,s,We-3,We-2,We-1);Mt(Oe[0]),Mt(Oe[1]),Mt(Oe[2])}function ve(de,Le,Ae,We){$e(de),$e(Le),$e(We),$e(Le),$e(Ae),$e(We);let Oe=s.length/3,wt=v.generateSideWallUV(i,s,Oe-6,Oe-3,Oe-2,Oe-1);Mt(wt[0]),Mt(wt[1]),Mt(wt[3]),Mt(wt[1]),Mt(wt[2]),Mt(wt[3])}function $e(de){s.push(l[de*3+0]),s.push(l[de*3+1]),s.push(l[de*3+2])}function Mt(de){r.push(de.x),r.push(de.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Km(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new $l[s.type]().fromJSON(s)),new n(i,e.options)}},$m={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],f=e[s*3+1];return[new me(r,a),new me(o,l),new me(c,f)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],f=e[i*3+1],d=e[i*3+2],u=e[s*3],p=e[s*3+1],g=e[s*3+2],S=e[r*3],h=e[r*3+1],x=e[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-d),new me(u,1-g),new me(S,1-x)]:[new me(o,1-l),new me(f,1-d),new me(p,1-g),new me(h,1-x)]}};function Km(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var so=class n extends Ja{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},er=class n extends Ut{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Pt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],f=1/t,d=new H,u=new me,p=new H,g=new H,S=new H,h=0,x=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:h=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,p.x=x*1,p.y=-h,p.z=x*0,S.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:h=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,p.x=x*1,p.y=-h,p.z=x*0,g.copy(p),p.x+=S.x,p.y+=S.y,p.z+=S.z,p.normalize(),l.push(p.x,p.y,p.z),S.copy(g)}for(let v=0;v<=t;v++){let y=i+v*f*s,_=Math.sin(y),T=Math.cos(y);for(let M=0;M<=e.length-1;M++){d.x=e[M].x*_,d.y=e[M].y,d.z=e[M].x*T,a.push(d.x,d.y,d.z),u.x=v/t,u.y=M/(e.length-1),o.push(u.x,u.y);let m=l[3*M+0]*_,E=l[3*M+1],L=l[3*M+0]*T;c.push(m,E,L)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let _=y+v*e.length,T=_,M=_+e.length,m=_+e.length+1,E=_+1;r.push(T,M,E),r.push(m,E,M)}this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("uv",new ct(o,2)),this.setAttribute("normal",new ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},tr=class n extends Ja{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},$t=class n extends Ut{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,d=e/o,u=t/l,p=[],g=[],S=[],h=[];for(let x=0;x<f;x++){let v=x*u-a;for(let y=0;y<c;y++){let _=y*d-r;g.push(_,-v,0),S.push(0,0,1),h.push(y/o),h.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let y=v+c*x,_=v+c*(x+1),T=v+1+c*(x+1),M=v+1+c*x;p.push(y,_,M),p.push(_,T,M)}this.setIndex(p),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(S,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},bi=class n extends Ut{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],f=[],d=e,u=(t-e)/s,p=new H,g=new me;for(let S=0;S<=s;S++){for(let h=0;h<=i;h++){let x=r+h/i*a;p.x=d*Math.cos(x),p.y=d*Math.sin(x),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,f.push(g.x,g.y)}d+=u}for(let S=0;S<s;S++){let h=S*(i+1);for(let x=0;x<i;x++){let v=x+h,y=v,_=v+i+1,T=v+i+2,M=v+1;o.push(y,_,M),o.push(_,T,M)}}this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Un=class n extends Ut{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,f=[],d=new H,u=new H,p=[],g=[],S=[],h=[];for(let x=0;x<=i;x++){let v=[],y=x/i,_=a+y*o,T=e*Math.cos(_),M=Math.sqrt(e*e-T*T),m=0;x===0&&a===0?m=.5/t:x===i&&l===Math.PI&&(m=-.5/t);for(let E=0;E<=t;E++){let L=E/t,R=s+L*r;d.x=-M*Math.cos(R),d.y=T,d.z=M*Math.sin(R),g.push(d.x,d.y,d.z),u.copy(d).normalize(),S.push(u.x,u.y,u.z),h.push(L+m,1-y),v.push(c++)}f.push(v)}for(let x=0;x<i;x++)for(let v=0;v<t;v++){let y=f[x][v+1],_=f[x][v],T=f[x+1][v],M=f[x+1][v+1];(x!==0||a>0)&&p.push(y,_,M),(x!==i-1||l<Math.PI)&&p.push(_,T,M)}this.setIndex(p),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(S,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Fn=class n extends Ut{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],d=[],u=new H,p=new H,g=new H;for(let S=0;S<=i;S++){let h=a+S/i*o;for(let x=0;x<=s;x++){let v=x/s*r;p.x=(e+t*Math.cos(h))*Math.cos(v),p.y=(e+t*Math.cos(h))*Math.sin(v),p.z=t*Math.sin(h),c.push(p.x,p.y,p.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),g.subVectors(p,u).normalize(),f.push(g.x,g.y,g.z),d.push(x/s),d.push(S/i)}}for(let S=1;S<=i;S++)for(let h=1;h<=s;h++){let x=(s+1)*S+h-1,v=(s+1)*(S-1)+h-1,y=(s+1)*(S-1)+h,_=(s+1)*S+h;l.push(x,v,_),l.push(v,y,_)}this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var $n=class n extends Ut{constructor(e=new ja(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,l=new H,c=new me,f=new H,d=[],u=[],p=[],g=[];S(),this.setIndex(g),this.setAttribute("position",new ct(d,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(p,2));function S(){for(let y=0;y<t;y++)h(y);h(r===!1?t:0),v(),x()}function h(y){f=e.getPointAt(y/t,f);let _=a.normals[y],T=a.binormals[y];for(let M=0;M<=s;M++){let m=M/s*Math.PI*2,E=Math.sin(m),L=-Math.cos(m);l.x=L*_.x+E*T.x,l.y=L*_.y+E*T.y,l.z=L*_.z+E*T.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=f.x+i*l.x,o.y=f.y+i*l.y,o.z=f.z+i*l.z,d.push(o.x,o.y,o.z)}}function x(){for(let y=1;y<=t;y++)for(let _=1;_<=s;_++){let T=(s+1)*(y-1)+(_-1),M=(s+1)*y+(_-1),m=(s+1)*y+_,E=(s+1)*(y-1)+_;g.push(T,M,E),g.push(M,m,E)}}function v(){for(let y=0;y<=t;y++)for(let _=0;_<=s;_++)c.x=y/t,c.y=_/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new $l[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function lr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Gf(s))s.isRenderTargetTexture?(gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Gf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Wn(n){let e={};for(let t=0;t<n.length;t++){let i=lr(n[t]);for(let s in i)e[s]=i[s]}return e}function Gf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Qm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Eu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}var ps={clone:lr,merge:Wn},jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends Mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jm,this.fragmentShader=e0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=Qm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new He().setHex(s.value);break;case"v2":this.uniforms[i].value=new me().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new en().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Tt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Yt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Yr=class extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fn=class extends Mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ql=class extends Mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jl=class extends Mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Tl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Es=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ec=class extends Es{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wh,endingEnd:Wh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xh:r=e,o=2*t-i;break;case qh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Xh:a=e,l=2*i-t;break;case qh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),S=g*g,h=S*g,x=-u*h+2*u*S-u*g,v=(1+u)*h+(-1.5-2*u)*S+(-.5+u)*g+1,y=(-1-p)*h+(1.5+p)*S+.5*g,_=p*h-p*S;for(let T=0;T!==o;++T)r[T]=x*a[f+T]+v*a[c+T]+y*a[l+T]+_*a[d+T];return r}},tc=class extends Es{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-t)/(s-t),d=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*f;return r}},nc=class extends Es{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ic=class extends Es{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let g=(i-t)/(s-t),S=1-g;for(let h=0;h!==o;++h)r[h]=a[c+h]*S+a[l+h]*g;return r}let u=o*2,p=e-1;for(let g=0;g!==o;++g){let S=a[c+g],h=a[l+g],x=p*u+g*2,v=d[x],y=d[x+1],_=e*u+g*2,T=f[_],M=f[_+1],m=n0(i,t,v,T,s);r[g]=Od(m,S,y,M,h)}return r}};function Od(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function t0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function n0(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Od(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=t0(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var oi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cr(t,this.TimeBufferType),this.values=Cr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Cr(e.times,Array),values:Cr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Tl(e.settings)&&(i.settings={inTangents:Cr(e.settings.inTangents,Array),outTangents:Cr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ic(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case La:t=this.InterpolantFactoryMethodDiscrete;break;case Hl:t=this.InterpolantFactoryMethodLinear;break;case Cl:t=this.InterpolantFactoryMethodSmooth;break;case Vh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return gt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return La;case this.InterpolantFactoryMethodLinear:return Hl;case this.InterpolantFactoryMethodSmooth:return Cl;case this.InterpolantFactoryMethodBezier:return Vh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Tl(this.settings)&&(Vf(this.settings.inTangents,e),Vf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Tl(this.settings)&&(Wf(this.settings.inTangents,e),Wf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(yt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(yt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){yt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){yt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Wp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){yt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Cl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,p=d+i;for(let g=0;g!==i;++g){let S=t[d+g];if(S!==t[u+g]||S!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Tl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Wf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Hl;var Ts=class extends oi{constructor(e,t,i){super(e,t,i)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=La;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends oi{constructor(e,t,i,s){super(e,t,i,s)}};sc.prototype.ValueTypeName="color";var rc=class extends oi{constructor(e,t,i,s){super(e,t,i,s)}};rc.prototype.ValueTypeName="number";var ac=class extends Es{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let f=c+o;c!==f;c+=4)Gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ro=class extends oi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ac(this.times,this.values,this.getValueSize(),e)}};ro.prototype.ValueTypeName="quaternion";ro.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends oi{constructor(e,t,i){super(e,t,i)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=La;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends oi{constructor(e,t,i,s){super(e,t,i,s)}};oc.prototype.ValueTypeName="vector";var lc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bd=new lc,cc=class{constructor(e){this.manager=e!==void 0?e:Bd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};cc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=class extends Nn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},As=class extends Zr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Gh=new Yt,Xf=new H,qf=new H,ao=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ss,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Xf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xf),qf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Gh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Gh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Nr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wl=new H,Al=new Gn,Ci=new H,oo=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wl,Al,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Al,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(wl,Al,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Al,Ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ms=new H,Yf=new me,Zf=new me,En=class extends oo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z)}getViewSize(e,t){return this.getViewBounds(e,Yf,Zf),t.subVectors(Zf,Yf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ra*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Kh=class extends ao{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0}},ti=class extends Zr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Kh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},nr=class extends oo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qh=class extends ao{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cs=class extends Zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new Qh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ir=-90,Pr=1,Jr=class extends Nn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(Ir,Pr,e,t);s.layers=this.layers,this.add(s);let r=new En(Ir,Pr,e,t);r.layers=this.layers,this.add(r);let a=new En(Ir,Pr,e,t);a.layers=this.layers,this.add(a);let o=new En(Ir,Pr,e,t);o.layers=this.layers,this.add(o);let l=new En(Ir,Pr,e,t);l.layers=this.layers,this.add(l);let c=new En(Ir,Pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Nr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let h=!1;e.isWebGLRenderer===!0?h=e.state.buffers.depth.getReversed():h=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},hc=class extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},lo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=i0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function i0(){this._document.hidden===!1&&this.reset()}var Tu="\\[\\]\\.:\\/",s0=new RegExp("["+Tu+"]","g"),wu="[^"+Tu+"]",r0="[^"+Tu.replace("\\.","")+"]",a0=/((?:WC+[\/:])*)/.source.replace("WC",wu),o0=/(WCOD+)?/.source.replace("WCOD",r0),l0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wu),c0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wu),h0=new RegExp("^"+a0+o0+l0+c0+"$"),u0=["material","materials","bones","map"],Rl=["__proto__","constructor","prototype"],jh=class{constructor(e,t,i){let s=i||rn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},rn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(s0,"")}static parseTrackName(e){let t=h0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);u0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Rl.includes(i)||Rl.includes(t.objectIndex)||Rl.includes(s)||Rl.includes(r)){yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;yt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=jh;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gy=new Float32Array(1);var eu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Au(n,e,t,i){let s=f0(i);switch(t){case du:return n*e;case mc:return n*e/s.components*s.byteLength;case gc:return n*e/s.components*s.byteLength;case Is:return n*e*2/s.components*s.byteLength;case xc:return n*e*2/s.components*s.byteLength;case pu:return n*e*3/s.components*s.byteLength;case Ti:return n*e*4/s.components*s.byteLength;case _c:return n*e*4/s.components*s.byteLength;case _o:case vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yo:case Mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yc:case Sc:return Math.max(n,16)*Math.max(e,8)/4;case vc:case Mc:return Math.max(n,8)*Math.max(e,8)/2;case bc:case Ec:case wc:case Ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tc:case So:case Rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case zc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case kc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Gc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Vc:case Wc:case Xc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case qc:case Yc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case bo:case Zc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function f0(n){switch(n){case ni:case cu:return{byteLength:1,components:1};case Qr:case hu:case yn:return{byteLength:2,components:1};case dc:case pc:return{byteLength:2,components:4};case Ei:case fc:case Kn:return{byteLength:4,components:1};case uu:case fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ap(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function x0(n){let e=new WeakMap;function t(l,c){let f=l.array,d=l.usage,u=f.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,f,d),l.onUploadCallback();let g;if(f instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=n.HALF_FLOAT;else if(f instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=n.SHORT;else if(f instanceof Uint32Array)g=n.UNSIGNED_INT;else if(f instanceof Int32Array)g=n.INT;else if(f instanceof Int8Array)g=n.BYTE;else if(f instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,f){let d=c.array,u=c.updateRanges;if(n.bindBuffer(f,l),u.length===0)n.bufferSubData(f,0,d);else{u.sort(s);let p=0;for(let g=1;g<u.length;g++){let S=u[p],h=u[g];h.start<=S.start+S.count+1?S.count=Math.max(S.count,h.start+h.count-S.start):(++p,u[p]=h)}u.length=p+1;for(let g=0,S=u.length;g<S;g++){let h=u[g];n.bufferSubData(f,h.start*d.BYTES_PER_ELEMENT,d,h.start,h.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var _0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v0=`#ifdef USE_ALPHAHASH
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
#endif`,y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E0=`#ifdef USE_AOMAP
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
#endif`,T0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w0=`#ifdef USE_BATCHING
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
#endif`,A0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P0=`#ifdef USE_IRIDESCENCE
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
#endif`,L0=`#ifdef USE_BUMPMAP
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,k0=`#define PI 3.141592653589793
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
} // validated`,G0=`vec3 transformedNormal = objectNormal;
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
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sg=`#ifdef USE_GRADIENTMAP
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
}`,rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cg=`#ifdef USE_ANISOTROPY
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
#endif`,hg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pg=`PhysicalMaterial material;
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
#endif`,mg=`uniform sampler2D dfgLUT;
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
}`,gg=`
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
#endif`,xg=`#if defined( RE_IndirectDiffuse )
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
#endif`,_g=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ag=`#if defined( USE_POINTS_UV )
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
#endif`,Rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zg=`#ifdef USE_NORMALMAP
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
#endif`,kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nx=`float getShadowMask() {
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
}`,ix=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sx=`#ifdef USE_SKINNING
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
#endif`,rx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,ox=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ux=`#ifdef USE_TRANSMISSION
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
#endif`,fx=`#ifdef USE_TRANSMISSION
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_x=`uniform sampler2D t2D;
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yx=`uniform float backgroundBlurriness;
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`#include <common>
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
}`,Ex=`#if DEPTH_PACKING == 3200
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
}`,Tx=`#define DISTANCE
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
}`,wx=`#define DISTANCE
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cx=`uniform float scale;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,Px=`#include <common>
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Dx=`#define LAMBERT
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
}`,Nx=`#define LAMBERT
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
}`,Ux=`#define MATCAP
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
}`,Fx=`#define MATCAP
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
}`,Ox=`#define NORMAL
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
}`,Bx=`#define NORMAL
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
}`,Hx=`#define PHONG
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
}`,zx=`#define PHONG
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
}`,kx=`#define STANDARD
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
}`,Gx=`#define STANDARD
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
}`,Vx=`#define TOON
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
}`,Wx=`#define TOON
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
}`,Xx=`uniform float size;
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
}`,qx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,Zx=`uniform vec3 color;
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
}`,Jx=`uniform float rotation;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:_0,alphahash_pars_fragment:v0,alphamap_fragment:y0,alphamap_pars_fragment:M0,alphatest_fragment:S0,alphatest_pars_fragment:b0,aomap_fragment:E0,aomap_pars_fragment:T0,batching_pars_vertex:w0,batching_vertex:A0,begin_vertex:R0,beginnormal_vertex:C0,bsdfs:I0,iridescence_fragment:P0,bumpmap_pars_fragment:L0,clipping_planes_fragment:D0,clipping_planes_pars_fragment:N0,clipping_planes_pars_vertex:U0,clipping_planes_vertex:F0,color_fragment:O0,color_pars_fragment:B0,color_pars_vertex:H0,color_vertex:z0,common:k0,defaultnormal_vertex:G0,displacementmap_pars_vertex:V0,displacementmap_vertex:W0,emissivemap_fragment:X0,emissivemap_pars_fragment:q0,colorspace_fragment:Y0,colorspace_pars_fragment:Z0,envmap_fragment:J0,envmap_common_pars_fragment:$0,envmap_pars_fragment:K0,envmap_pars_vertex:Q0,envmap_physical_pars_fragment:cg,envmap_vertex:j0,fog_vertex:eg,fog_pars_vertex:tg,fog_fragment:ng,fog_pars_fragment:ig,gradientmap_pars_fragment:sg,lightmap_pars_fragment:rg,lights_lambert_fragment:ag,lights_lambert_pars_fragment:og,lights_pars_begin:lg,lights_toon_fragment:hg,lights_toon_pars_fragment:ug,lights_phong_fragment:fg,lights_phong_pars_fragment:dg,lights_physical_fragment:pg,lights_physical_pars_fragment:mg,lights_fragment_begin:gg,lights_fragment_maps:xg,lights_fragment_end:_g,lightprobes_pars_fragment:vg,logdepthbuf_fragment:yg,logdepthbuf_pars_fragment:Mg,logdepthbuf_pars_vertex:Sg,logdepthbuf_vertex:bg,map_fragment:Eg,map_pars_fragment:Tg,map_particle_fragment:wg,map_particle_pars_fragment:Ag,metalnessmap_fragment:Rg,metalnessmap_pars_fragment:Cg,morphinstance_vertex:Ig,morphcolor_vertex:Pg,morphnormal_vertex:Lg,morphtarget_pars_vertex:Dg,morphtarget_vertex:Ng,normal_fragment_begin:Ug,normal_fragment_maps:Fg,normal_pars_fragment:Og,normal_pars_vertex:Bg,normal_vertex:Hg,normalmap_pars_fragment:zg,clearcoat_normal_fragment_begin:kg,clearcoat_normal_fragment_maps:Gg,clearcoat_pars_fragment:Vg,iridescence_pars_fragment:Wg,opaque_fragment:Xg,packing:qg,premultiplied_alpha_fragment:Yg,project_vertex:Zg,dithering_fragment:Jg,dithering_pars_fragment:$g,roughnessmap_fragment:Kg,roughnessmap_pars_fragment:Qg,shadowmap_pars_fragment:jg,shadowmap_pars_vertex:ex,shadowmap_vertex:tx,shadowmask_pars_fragment:nx,skinbase_vertex:ix,skinning_pars_vertex:sx,skinning_vertex:rx,skinnormal_vertex:ax,specularmap_fragment:ox,specularmap_pars_fragment:lx,tonemapping_fragment:cx,tonemapping_pars_fragment:hx,transmission_fragment:ux,transmission_pars_fragment:fx,uv_pars_fragment:dx,uv_pars_vertex:px,uv_vertex:mx,worldpos_vertex:gx,background_vert:xx,background_frag:_x,backgroundCube_vert:vx,backgroundCube_frag:yx,cube_vert:Mx,cube_frag:Sx,depth_vert:bx,depth_frag:Ex,distance_vert:Tx,distance_frag:wx,equirect_vert:Ax,equirect_frag:Rx,linedashed_vert:Cx,linedashed_frag:Ix,meshbasic_vert:Px,meshbasic_frag:Lx,meshlambert_vert:Dx,meshlambert_frag:Nx,meshmatcap_vert:Ux,meshmatcap_frag:Fx,meshnormal_vert:Ox,meshnormal_frag:Bx,meshphong_vert:Hx,meshphong_frag:zx,meshphysical_vert:kx,meshphysical_frag:Gx,meshtoon_vert:Vx,meshtoon_frag:Wx,points_vert:Xx,points_frag:qx,shadow_vert:Yx,shadow_frag:Zx,sprite_vert:Jx,sprite_frag:$x},Ao=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new qa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wn(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:In,blending:hs});r.uniforms.tEquirect.value=t;let a=new tt(s,r),o=t.minFilter;return t.minFilter===ar&&(t.minFilter=Zn),new Jr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},eh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Jr(1,10,null),this._boxMesh=new tt(new wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===us||e.mapping===Cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=zd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function th(n,e,t){return new Ao(n,{minFilter:ar,generateMipmaps:e,type:yn,colorSpace:Da,depthBuffer:t})}function ta(n,e,t){return new tn({name:n,uniforms:e,vertexShader:Lt.cube_vert,fragmentShader:t,side:In,blending:hs,depthTest:!1,depthWrite:!1})}function Hd(n){return ta(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zd(n){return ta(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Kx=256,kd=256,Qx=512,Iu=class{constructor(e){this._cubeMapGenerator=new eh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Eo(6/r),16),Kx),o=Math.min(2*a,kd),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=th(a,!1,!1),i.texture.minFilter=Zn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=jx());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===us||e.mapping===Cs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Eo(s),kd),Qx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=th(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function jx(){return ta("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var qe={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Tt}},envmap:{envMap:{value:null},envMapRotation:{value:new Tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Tt},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0},uvTransform:{value:new Tt}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}}},Gi={basic:{uniforms:Wn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:Wn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:Wn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:Wn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:Wn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new He(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:Wn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:Wn([qe.points,qe.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:Wn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:Wn([qe.common,qe.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:Wn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:Wn([qe.sprite,qe.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new Tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Tt}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distance:{uniforms:Wn([qe.common,qe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distance_vert,fragmentShader:Lt.distance_frag},shadow:{uniforms:Wn([qe.lights,qe.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};Gi.physical={uniforms:Wn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Tt},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Tt},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Tt},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Tt},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Tt},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Tt}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};var Qc={r:0,b:0,g:0},e_=new Yt,op=new Tt;op.set(-1,0,0,0,1,0,0,0,1);function t_(n,e,t,i,s,r){let a=new He(0),o=s===!0?0:1,l,c,f=null,d=0,u=null,p=new WeakMap,g=null;function S(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let m=M.mapping;(m===us||m===Cs||m===go||m===xo)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=h(T):M=e.get(M)}return M}function h(T){let M=T.background,m=p.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(T,m));let E=T.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==E){let L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new Iu(n)),m.renderTarget=g.fromTexture(M,E,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=E}return m.renderTarget.texture}function x(T){let M=!1,m=S(T);m===null?y(a,o):m&&m.isColor&&(y(m,1),M=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(T,M){let m=S(M);m&&m.isCubeTexture?(c===void 0&&(c=new tt(new wn(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:lr(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(e_.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(op),c.material.toneMapped=Nt.getTransfer(m.colorSpace)!==Zt,(f!==m||d!==m.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=m,d=m.version,u=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new tt(new $t(2,2),new tn({name:"BackgroundMaterial",uniforms:lr(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Nt.getTransfer(m.colorSpace)!==Zt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(f!==m||d!==m.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=m,d=m.version,u=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function y(T,M){T.getRGB(Qc,Eu(n)),t.buffers.color.setClear(Qc.r,Qc.g,Qc.b,M,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),o=M,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,y(a,o)},render:x,addToRenderList:v,dispose:_}}function n_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(D,O,B,C,F){let Z=!1,Y=d(D,C,B,O);r!==Y&&(r=Y,c(r.object)),Z=p(D,C,B,F),Z&&g(D,C,B,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,_(D,O,B,C),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function f(D){return n.deleteVertexArray(D)}function d(D,O,B,C){let F=C.wireframe===!0,Z=i[O.id];Z===void 0&&(Z={},i[O.id]=Z);let Y=D.isInstancedMesh===!0?D.id:0,ne=Z[Y];ne===void 0&&(ne={},Z[Y]=ne);let G=ne[B.id];G===void 0&&(G={},ne[B.id]=G);let te=G[F];return te===void 0&&(te=u(l()),G[F]=te),te}function u(D){let O=[],B=[],C=[];for(let F=0;F<t;F++)O[F]=0,B[F]=0,C[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:B,attributeDivisors:C,object:D,attributes:{},index:null}}function p(D,O,B,C){let F=r.attributes,Z=O.attributes,Y=0,ne=B.getAttributes();for(let G in ne)if(ne[G].location>=0){let ie=F[G],ae=Z[G];if(ae===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(ae=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(ae=D.instanceColor)),ie===void 0||ie.attribute!==ae||ae&&ie.data!==ae.data)return!0;Y++}return r.attributesNum!==Y||r.index!==C}function g(D,O,B,C){let F={},Z=O.attributes,Y=0,ne=B.getAttributes();for(let G in ne)if(ne[G].location>=0){let ie=Z[G];ie===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(ie=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(ie=D.instanceColor));let ae={};ae.attribute=ie,ie&&ie.data&&(ae.data=ie.data),F[G]=ae,Y++}r.attributes=F,r.attributesNum=Y,r.index=C}function S(){let D=r.newAttributes;for(let O=0,B=D.length;O<B;O++)D[O]=0}function h(D){x(D,0)}function x(D,O){let B=r.newAttributes,C=r.enabledAttributes,F=r.attributeDivisors;B[D]=1,C[D]===0&&(n.enableVertexAttribArray(D),C[D]=1),F[D]!==O&&(n.vertexAttribDivisor(D,O),F[D]=O)}function v(){let D=r.newAttributes,O=r.enabledAttributes;for(let B=0,C=O.length;B<C;B++)O[B]!==D[B]&&(n.disableVertexAttribArray(B),O[B]=0)}function y(D,O,B,C,F,Z,Y){Y===!0?n.vertexAttribIPointer(D,O,B,F,Z):n.vertexAttribPointer(D,O,B,C,F,Z)}function _(D,O,B,C){S();let F=C.attributes,Z=B.getAttributes(),Y=O.defaultAttributeValues;for(let ne in Z){let G=Z[ne];if(G.location>=0){let te=F[ne];if(te===void 0&&(ne==="instanceMatrix"&&D.instanceMatrix&&(te=D.instanceMatrix),ne==="instanceColor"&&D.instanceColor&&(te=D.instanceColor)),te!==void 0){let ie=te.normalized,ae=te.itemSize,Ie=e.get(te);if(Ie===void 0)continue;let Q=Ie.buffer,ye=Ie.type,Pe=Ie.bytesPerElement,Ye=ye===n.INT||ye===n.UNSIGNED_INT||te.gpuType===fc;if(te.isInterleavedBufferAttribute){let _e=te.data,Me=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,qt=te.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let ve=0;ve<G.locationSize;ve++)x(G.location+ve,_e.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let ve=0;ve<G.locationSize;ve++)h(G.location+ve);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let ve=0;ve<G.locationSize;ve++)y(G.location+ve,ae/G.locationSize,ye,ie,Me*Pe,(qt+ae/G.locationSize*ve)*Pe,Ye)}else{if(te.isInstancedBufferAttribute){for(let _e=0;_e<G.locationSize;_e++)x(G.location+_e,te.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let _e=0;_e<G.locationSize;_e++)h(G.location+_e);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let _e=0;_e<G.locationSize;_e++)y(G.location+_e,ae/G.locationSize,ye,ie,ae*Pe,ae/G.locationSize*_e*Pe,Ye)}}else if(Y!==void 0){let ie=Y[ne];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(G.location,ie);break;case 3:n.vertexAttrib3fv(G.location,ie);break;case 4:n.vertexAttrib4fv(G.location,ie);break;default:n.vertexAttrib1fv(G.location,ie)}}}}v()}function T(){L();for(let D in i){let O=i[D];for(let B in O){let C=O[B];for(let F in C){let Z=C[F];for(let Y in Z)f(Z[Y].object),delete Z[Y];delete C[F]}}delete i[D]}}function M(D){if(i[D.id]===void 0)return;let O=i[D.id];for(let B in O){let C=O[B];for(let F in C){let Z=C[F];for(let Y in Z)f(Z[Y].object),delete Z[Y];delete C[F]}}delete i[D.id]}function m(D){for(let O in i){let B=i[O];for(let C in B){let F=B[C];if(F[D.id]===void 0)continue;let Z=F[D.id];for(let Y in Z)f(Z[Y].object),delete Z[Y];delete F[D.id]}}}function E(D){for(let O in i){let B=i[O],C=D.isInstancedMesh===!0?D.id:0,F=B[C];if(F!==void 0){for(let Z in F){let Y=F[Z];for(let ne in Y)f(Y[ne].object),delete Y[ne];delete F[Z]}delete B[C],Object.keys(B).length===0&&delete i[O]}}}function L(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:m,initAttributes:S,enableAttribute:h,disableUnusedAttributes:v}}function i_(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),t.update(c,i,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let p=0;p<f;p++)u+=c[p];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function s_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Ti&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let E=m===yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==ni&&m!==Kn&&!E&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(gt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),h=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:h,maxAttributes:x,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,maxSamples:T,samples:M}}function r_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new yi,o=new Tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,S=d.clipIntersection,h=d.clipShadows,x=n.get(d);if(!s||g===null||g.length===0||r&&!h)r?f(null):c();else{let v=r?0:i,y=v*4,_=x.clippingState||null;l.value=_,_=f(g,u,y,p);for(let T=0;T!==y;++T)_[T]=t[T];x.clippingState=_,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,u,p,g){let S=d!==null?d.length:0,h=null;if(S!==0){if(h=l.value,g!==!0||h===null){let x=p+S*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(h===null||h.length<x)&&(h=new Float32Array(x));for(let y=0,_=p;y!==S;++y,_+=4)a.copy(d[y]).applyMatrix4(v,o),a.normal.toArray(h,_),h[_+3]=a.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,h}}var Gd=256,a_=3,o_=20,lp=256,cp=16,l_=3,c_=new H,h_=new He,ea=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new eh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=c_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(h_));let h=new Jr(i,s,f);return h.position.copy(o),h.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,e.background=S,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gd,Eo(e))}_fromTexture(e,t){e.mapping===us||e.mapping===Cs?this._setSize(e.image.length===0?Gd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=th(e,!1,!1),i=Math.log2(e)-a_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=th(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=u_(),this._integrationMaterial=f_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-l_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(lp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=d_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function u_(){return ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lp}u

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
	`)}function f_(){return ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cp}},`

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
	`)}function d_(){return ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${o_}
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
	`)}function p_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===go||p===xo)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let S=new Ao(g.height);return S.fromEquirectangularTexture(n,u),e.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===go||p===xo,S=p===us||p===Cs;if(g||S){let h=t.get(u),x=h!==void 0?h.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return i===null&&(i=new ea(n)),h=g?i.fromEquirectangular(u,h):i.fromCubemap(u,h),h.texture.pmremVersion=u.pmremVersion,t.set(u,h),h.texture;if(h!==void 0)return h.texture;{let v=u.image;return g&&v&&v.height>0||S&&v&&l(v)?(i===null&&(i=new ea(n)),h=g?i.fromEquirectangular(u):i.fromCubemap(u),h.texture.pmremVersion=u.pmremVersion,t.set(u,h),u.addEventListener("dispose",f),h.texture):null}}}return u}function o(u,p){return p===go?u.mapping=us:p===xo&&(u.mapping=Cs),u}function l(u){let p=0,g=6;for(let S=0;S<g;S++)u[S]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function m_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Pi("WebGLRenderer: "+i+" extension not supported."),s}}}function g_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let h in g.attributes)e.remove(g.attributes[h]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let S=r.get(g);S&&(e.remove(S),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function f(g){let S=g.attributes;for(let h in S)e.update(S[h],n.ARRAY_BUFFER)}function d(g){let S=g.index,h=g.attributes.position,x=0;if(h===void 0)return;let v=S!==null?S.count:h.count-1,y=h.count>=65535?$s:Js,_=new y(Math.ceil(v/3)*6,1),T=_.array;if(S!==null){let m=S.array;x=S.version;for(let E=0,L=0;E<v;E+=3){let R=m[E+0],D=m[E+1],O=m[E+2];T[L++]=R,T[L++]=D,T[L++]=D,T[L++]=O,T[L++]=O,T[L++]=R}}else{x=h.version;for(let m=0,E=0;m<v;m+=3){let L=m+0,R=m+1,D=m+2;T[E++]=L,T[E++]=R,T[E++]=R,T[E++]=D,T[E++]=D,T[E++]=L}}_.version=x;let M=r.get(g);M&&e.remove(M),r.set(g,_)}function u(g){let S=r.get(g);if(S){let h=g.index;h!==null&&S.version<h.version&&d(g)}else d(g);return r.get(g)}function p(){for(let g in s){let S=s[g].deref();S!==void 0&&l(S)}}return{get:c,update:f,getWireframeAttribute:u,dispose:p}}function x_(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function c(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*a,p),t.update(u,i,p))}function f(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let S=0;for(let h=0;h<p;h++)S+=u[h];t.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function __(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function v_(n,e,t){let i=new WeakMap,s=new en;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==d){let L=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),S===!0&&(y=3);let _=o.attributes.position.count*y,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*T*4*d),m=new Oa(M,_,T,d);m.type=Kn,m.needsUpdate=!0;let E=y*4;for(let R=0;R<d;R++){let D=h[R],O=x[R],B=v[R],C=_*T*4*R;for(let F=0;F<D.count;F++){let Z=F*E;p===!0&&(s.fromBufferAttribute(D,F),M[C+Z+0]=s.x,M[C+Z+1]=s.y,M[C+Z+2]=s.z,M[C+Z+3]=0),g===!0&&(s.fromBufferAttribute(O,F),M[C+Z+4]=s.x,M[C+Z+5]=s.y,M[C+Z+6]=s.z,M[C+Z+7]=0),S===!0&&(s.fromBufferAttribute(B,F),M[C+Z+8]=s.x,M[C+Z+9]=s.y,M[C+Z+10]=s.z,M[C+Z+11]=B.itemSize===4?s.w:1)}}u={count:d,texture:m,size:new me(_,T)},i.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function y_(n,e,t,i,s){let r=new WeakMap;function a(c){let f=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==f&&(e.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return u}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var M_={[co]:"LINEAR_TONE_MAPPING",[ho]:"REINHARD_TONE_MAPPING",[uo]:"CINEON_TONE_MAPPING",[fo]:"ACES_FILMIC_TONE_MAPPING",[mo]:"AGX_TONE_MAPPING",[rr]:"NEUTRAL_TONE_MAPPING",[po]:"CUSTOM_TONE_MAPPING"};function S_(n,e,t,i,s,r){let a=new gn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Ut;f.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ct([0,2,0,0,2,0],2));let d=new Yr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new tt(f,d),p=new nr(-1,1,1,-1,0,1),g=null,S=null,h=!1,x,v=null,y=[],_=!1,T=performance.now();this.setSize=function(M,m){a.setSize(M,m),o!==null&&o.setSize(M,m),l!==null&&l.setSize(M,m);for(let E=0;E<y.length;E++){let L=y[E];L.setSize&&L.setSize(M,m)}},this.setEffects=function(M){y=M,_=y.length>0&&y[0].isRenderPass===!0;let m=a.width,E=a.height;y.length>0&&o===null&&(o=new gn(m,E,{type:yn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(m,E,{type:yn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&y.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new os(m,E),r===!0&&(c.format=zi,c.type=or)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<y.length;R++){let D=y[R];D.setSize&&D.setSize(m,E),L&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(M,m){if(h||M.toneMapping===Hi&&y.length===0)return!1;if(v=m,m!==null){let E=m.width,L=m.height;(a.width!==E||a.height!==L)&&this.setSize(E,L)}return _===!1&&M.setRenderTarget(a),x=M.toneMapping,M.toneMapping=Hi,!0},this.hasRenderPass=function(){return _},this.end=function(M){M.toneMapping=x,h=!0;let m=performance.now(),E=(m-T)/1e3;T=m;let L=a,R=o;for(let D=0;D<y.length;D++){let O=y[D];O.enabled!==!1&&(O.render(M,R,L,E),O.needsSwap!==!1&&(L=R,R=R===o?l:o))}if(g!==M.outputColorSpace||S!==M.toneMapping){g=M.outputColorSpace,S=M.toneMapping,d.defines={},Nt.getTransfer(g)===Zt&&(d.defines.SRGB_TRANSFER="");let D=M_[S];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(v),M.render(u,p),v=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),d.dispose()}}var hp=new vn,up=new os(1,1),fp=new Ya(1),dp=new Oa,pp=new Gl,mp=new qa,Vd=[],Wd=[],Xd=new Float32Array(16),qd=new Float32Array(9),Yd=new Float32Array(4);function na(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Vd[s];if(r===void 0&&(r=new Float32Array(s),Vd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Rn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Cn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ih(n,e){let t=Wd[e];t===void 0&&(t=new Int32Array(e),Wd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function b_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function E_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;n.uniform2fv(this.addr,e),Cn(t,e)}}function T_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rn(t,e))return;n.uniform3fv(this.addr,e),Cn(t,e)}}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;n.uniform4fv(this.addr,e),Cn(t,e)}}function A_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Cn(t,e)}else{if(Rn(t,i))return;Yd.set(i),n.uniformMatrix2fv(this.addr,!1,Yd),Cn(t,i)}}function R_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Cn(t,e)}else{if(Rn(t,i))return;qd.set(i),n.uniformMatrix3fv(this.addr,!1,qd),Cn(t,i)}}function C_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Cn(t,e)}else{if(Rn(t,i))return;Xd.set(i),n.uniformMatrix4fv(this.addr,!1,Xd),Cn(t,i)}}function I_(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function P_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;n.uniform2iv(this.addr,e),Cn(t,e)}}function L_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rn(t,e))return;n.uniform3iv(this.addr,e),Cn(t,e)}}function D_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;n.uniform4iv(this.addr,e),Cn(t,e)}}function N_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function U_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;n.uniform2uiv(this.addr,e),Cn(t,e)}}function F_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rn(t,e))return;n.uniform3uiv(this.addr,e),Cn(t,e)}}function O_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;n.uniform4uiv(this.addr,e),Cn(t,e)}}function sh(n){return n.version===0&&(n.compareFunction=xu,n.needsUpdate=!0),n}function B_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=sh(up):r=hp,t.setTexture2D(e||r,s)}function H_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||pp,s)}function z_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=sh(fp):r=mp,t.setTextureCube(e||r,s)}function k_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||dp,s)}function G_(n){switch(n){case 5126:return b_;case 35664:return E_;case 35665:return T_;case 35666:return w_;case 35674:return A_;case 35675:return R_;case 35676:return C_;case 5124:case 35670:return I_;case 35667:case 35671:return P_;case 35668:case 35672:return L_;case 35669:case 35673:return D_;case 5125:return N_;case 36294:return U_;case 36295:return F_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return k_}}function V_(n,e){n.uniform1fv(this.addr,e)}function W_(n,e){let t=na(e,this.size,2);n.uniform2fv(this.addr,t)}function X_(n,e){let t=na(e,this.size,3);n.uniform3fv(this.addr,t)}function q_(n,e){let t=na(e,this.size,4);n.uniform4fv(this.addr,t)}function Y_(n,e){let t=na(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Z_(n,e){let t=na(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function J_(n,e){let t=na(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function $_(n,e){n.uniform1iv(this.addr,e)}function K_(n,e){n.uniform2iv(this.addr,e)}function Q_(n,e){n.uniform3iv(this.addr,e)}function j_(n,e){n.uniform4iv(this.addr,e)}function ev(n,e){n.uniform1uiv(this.addr,e)}function tv(n,e){n.uniform2uiv(this.addr,e)}function nv(n,e){n.uniform3uiv(this.addr,e)}function iv(n,e){n.uniform4uiv(this.addr,e)}function sv(n,e,t){let i=this.cache,s=e.length,r=ih(t,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=sh(up):a=hp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function rv(n,e,t){let i=this.cache,s=e.length,r=ih(t,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||pp,r[a])}function av(n,e,t){let i=this.cache,s=e.length,r=ih(t,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=sh(fp):a=mp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function ov(n,e,t){let i=this.cache,s=e.length,r=ih(t,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||dp,r[a])}function lv(n){switch(n){case 5126:return V_;case 35664:return W_;case 35665:return X_;case 35666:return q_;case 35674:return Y_;case 35675:return Z_;case 35676:return J_;case 5124:case 35670:return $_;case 35667:case 35671:return K_;case 35668:case 35672:return Q_;case 35669:case 35673:return j_;case 5125:return ev;case 36294:return tv;case 36295:return nv;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return sv;case 35679:case 36299:case 36307:return rv;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return ov}}var Pu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=G_(t.type)}},Lu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lv(t.type)}},Du=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Ru=/(\w+)(\])?(\[|\.)?/g;function Zd(n,e){n.seq.push(e),n.map[e.id]=e}function cv(n,e,t){let i=n.name,s=i.length;for(Ru.lastIndex=0;;){let r=Ru.exec(i),a=Ru.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zd(t,c===void 0?new Pu(o,n,e):new Lu(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Du(o),Zd(t,d)),t=d}}}var jr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);cv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Jd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var hv=37297,uv=0;function fv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var $d=new Tt;function dv(n){Nt._getMatrix($d,Nt.workingColorSpace,n);let e=`mat3( ${$d.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(n)){case Na:return[e,"LinearTransferOETF"];case Zt:return[e,"sRGBTransferOETF"];default:return gt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Kd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+fv(n.getShaderSource(e),o)}else return r}function pv(n,e){let t=dv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mv={[co]:"Linear",[ho]:"Reinhard",[uo]:"Cineon",[fo]:"ACESFilmic",[mo]:"AgX",[rr]:"Neutral",[po]:"Custom"};function gv(n,e){let t=mv[e];return t===void 0?(gt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jc=new H;function xv(){Nt.getLuminanceCoefficients(jc);let n=jc.x.toFixed(4),e=jc.y.toFixed(4),t=jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _v(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wo).join(`
`)}function vv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function yv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function wo(n){return n!==""}function Qd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Mv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nu(n){return n.replace(Mv,Sv)}function Sv(n,e){let t=Lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Nu(t)}var bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ep(n){return n.replace(bv,Ev)}function Ev(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Tv={[ir]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};function wv(n){return Tv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Av={[Cs]:"ENVMAP_MODE_REFRACTION"};function Rv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Av[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cv={[au]:"ENVMAP_BLENDING_MULTIPLY",[gd]:"ENVMAP_BLENDING_MIX",[xd]:"ENVMAP_BLENDING_ADD"};function Iv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Cv[n.combine]||"ENVMAP_BLENDING_NONE"}function Pv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=wv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Rv(t),d=Iv(t),u=_v(t),p=vv(r),g=s.createProgram(),S,h,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(wo).join(`
`),S.length>0&&(S+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(wo).join(`
`),h.length>0&&(h+=`
`)):(S=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wo).join(`
`),h=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?Lt.tonemapping_pars_fragment:"",t.toneMapping!==Hi?gv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,pv("linearToOutputTexel",t.outputColorSpace),xv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wo).join(`
`)),a=Nu(a),a=Qd(a,t),a=jd(a,t),o=Nu(o),o=Qd(o,t),o=jd(o,t),a=ep(a),o=ep(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,h=["#define varying in",t.glslVersion===vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let v=x+S+a,y=x+h+o,_=Jd(s,s.VERTEX_SHADER,v),T=Jd(s,s.FRAGMENT_SHADER,y);s.attachShader(g,_),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(R){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(_)||"",B=s.getShaderInfoLog(T)||"",C=D.trim(),F=O.trim(),Z=B.trim(),Y=!0,ne=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,_,T);else{let G=Kd(s,_,"vertex"),te=Kd(s,T,"fragment");yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+G+`
`+te)}else C!==""?gt("WebGLProgram: Program Info Log:",C):(F===""||Z==="")&&(ne=!1);ne&&(R.diagnostics={runnable:Y,programLog:C,vertexShader:{log:F,prefix:S},fragmentShader:{log:Z,prefix:h}})}s.deleteShader(_),s.deleteShader(T),m=new jr(s,g),E=yv(s,g)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,hv)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=uv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=T,this}var Lv=0,Uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Fu(e),t.set(e,i)),i}},Fu=class{constructor(e){this.id=Lv++,this.code=e,this.usedTimes=0}};function Dv(n){return n===Is||n===So||n===bo}function Nv(n,e,t,i,s,r){let a=new Ba,o=new Uu,l=new Set,c=[],f=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,E,L,R,D,O){let B=R.fog,C=D.geometry,F=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,Z=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,Y=e.get(m.envMap||F,Z),ne=u[m.type],G=i.precision;m.precision!==null&&(G=i.getMaxPrecision(m.precision),G!==m.precision&&gt("WebGLProgram.getParameters:",m.precision,"not supported, using",G,"instead."));let te=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,ie=te!==void 0?te.length:0,ae=0;C.morphAttributes.position!==void 0&&(ae=1),C.morphAttributes.normal!==void 0&&(ae=2),C.morphAttributes.color!==void 0&&(ae=3);let Ie,Q,ye,Pe;if(ne){let Fe=Gi[ne];Ie=Fe.vertexShader,Q=Fe.fragmentShader}else{Ie=m.vertexShader,Q=m.fragmentShader;let Fe=o.getVertexShaderStage(m),Rt=o.getFragmentShaderStage(m);o.update(m,Fe,Rt),ye=Fe.id,Pe=Rt.id}let Ye=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),Me=D.isInstancedMesh===!0,qt=D.isBatchedMesh===!0,ve=!!m.map,$e=!!m.matcap,Mt=!!Y,de=Mt&&Y.isPMREMTexture===!0,Le=!!m.aoMap,Ae=!!m.lightMap,We=!!m.bumpMap&&m.wireframe===!1,Oe=!!m.normalMap,wt=!!m.displacementMap,ot=!!m.emissiveMap,Dt=!!m.metalnessMap,Ft=!!m.roughnessMap,zt=m.anisotropy>0,K=m.clearcoat>0,jt=m.diffuseRoughness>0,It=m.dispersion>0,dt=m.retroreflectivity>0,xe=m.iridescence>0,_t=m.sheen>0,et=m.transmission>0,st=zt&&!!m.anisotropyMap,I=K&&!!m.clearcoatMap,w=K&&!!m.clearcoatNormalMap,se=K&&!!m.clearcoatRoughnessMap,Se=jt&&!!m.diffuseRoughnessMap,pe=xe&&!!m.iridescenceMap,Ue=xe&&!!m.iridescenceThicknessMap,ze=_t&&!!m.sheenColorMap,he=_t&&!!m.sheenRoughnessMap,ue=!!m.specularMap,Be=!!m.specularColorMap,Ke=!!m.specularIntensityMap,z=et&&!!m.transmissionMap,ce=et&&!!m.thicknessMap,Ee=!!m.gradientMap,De=!!m.alphaMap,Ge=m.alphaTest>0,Ve=!!m.alphaHash,pt=!!m.extensions,Te=Hi;m.toneMapped&&(Ye===null||Ye.isXRRenderTarget===!0)&&(Te=n.toneMapping);let At=de?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,it={shaderID:ne,shaderType:m.type,shaderName:m.name,vertexShader:Ie,fragmentShader:Q,defines:m.defines,customVertexShaderID:ye,customFragmentShaderID:Pe,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:G,batching:qt,batchingColor:qt&&D._colorsTexture!==null,instancing:Me,instancingColor:Me&&D.instanceColor!==null,instancingMorph:Me&&D.morphTexture!==null,outputColorSpace:Ye===null?n.outputColorSpace:Ye.isXRRenderTarget===!0?Ye.texture.colorSpace:Nt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ve,matcap:$e,envMap:Mt,envMapMode:Mt&&Y.mapping,envMapPMREM:de,envMapMaxLod:de?At.length-1:null,envMapSize:de?At[0].width:null,aoMap:Le,lightMap:Ae,bumpMap:We,normalMap:Oe,displacementMap:wt,emissiveMap:ot,normalMapObjectSpace:Oe&&m.normalMapType===yd,normalMapTangentSpace:Oe&&m.normalMapType===Jc,packedNormalMap:Oe&&m.normalMapType===Jc&&Dv(m.normalMap.format),metalnessMap:Dt,roughnessMap:Ft,anisotropy:zt,anisotropyMap:st,clearcoat:K,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:se,diffuseRoughness:jt,diffuseRoughnessMap:Se,dispersion:It,retroreflection:dt,iridescence:xe,iridescenceMap:pe,iridescenceThicknessMap:Ue,sheen:_t,sheenColorMap:ze,sheenRoughnessMap:he,specularMap:ue,specularColorMap:Be,specularIntensityMap:Ke,transmission:et,transmissionMap:z,thicknessMap:ce,gradientMap:Ee,opaque:m.transparent===!1&&m.blending===Kr&&m.alphaToCoverage===!1,alphaMap:De,alphaTest:Ge,alphaHash:Ve,combine:m.combine,mapUv:ve&&p(m.map.channel),aoMapUv:Le&&p(m.aoMap.channel),lightMapUv:Ae&&p(m.lightMap.channel),bumpMapUv:We&&p(m.bumpMap.channel),normalMapUv:Oe&&p(m.normalMap.channel),displacementMapUv:wt&&p(m.displacementMap.channel),emissiveMapUv:ot&&p(m.emissiveMap.channel),metalnessMapUv:Dt&&p(m.metalnessMap.channel),roughnessMapUv:Ft&&p(m.roughnessMap.channel),anisotropyMapUv:st&&p(m.anisotropyMap.channel),clearcoatMapUv:I&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:he&&p(m.sheenRoughnessMap.channel),specularMapUv:ue&&p(m.specularMap.channel),specularColorMapUv:Be&&p(m.specularColorMap.channel),specularIntensityMapUv:Ke&&p(m.specularIntensityMap.channel),transmissionMapUv:z&&p(m.transmissionMap.channel),thicknessMapUv:ce&&p(m.thicknessMap.channel),alphaMapUv:De&&p(m.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Oe||zt),vertexNormals:!!C.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(ve||De),fog:!!B,useFog:m.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||C.attributes.normal===void 0&&Oe===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_e,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:ae,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Te,decodeVideoTexture:ve&&m.map.isVideoTexture===!0&&Nt.getTransfer(m.map.colorSpace)===Zt,decodeVideoTextureEmissive:ot&&m.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(m.emissiveMap.colorSpace)===Zt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Vt,flipSided:m.side===In,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:pt&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&m.extensions.multiDraw===!0||qt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function S(m){let E=[];if(m.shaderID?E.push(m.shaderID):(E.push(m.customVertexShaderID),E.push(m.customFragmentShaderID)),m.defines!==void 0)for(let L in m.defines)E.push(L),E.push(m.defines[L]);return m.isRawShaderMaterial===!1&&(h(E,m),x(E,m)),E.push(m.customProgramCacheKey),E.join()}function h(m,E){m.push(E.precision),m.push(E.outputColorSpace),m.push(E.envMapMode),m.push(E.envMapPMREM),m.push(E.envMapMaxLod),m.push(E.envMapSize),m.push(E.mapUv),m.push(E.alphaMapUv),m.push(E.lightMapUv),m.push(E.aoMapUv),m.push(E.bumpMapUv),m.push(E.normalMapUv),m.push(E.displacementMapUv),m.push(E.emissiveMapUv),m.push(E.metalnessMapUv),m.push(E.roughnessMapUv),m.push(E.anisotropyMapUv),m.push(E.clearcoatMapUv),m.push(E.clearcoatNormalMapUv),m.push(E.clearcoatRoughnessMapUv),m.push(E.diffuseRoughnessMapUv),m.push(E.iridescenceMapUv),m.push(E.iridescenceThicknessMapUv),m.push(E.sheenColorMapUv),m.push(E.sheenRoughnessMapUv),m.push(E.specularMapUv),m.push(E.specularColorMapUv),m.push(E.specularIntensityMapUv),m.push(E.transmissionMapUv),m.push(E.thicknessMapUv),m.push(E.combine),m.push(E.fogExp2),m.push(E.sizeAttenuation),m.push(E.morphTargetsCount),m.push(E.numSunLights),m.push(E.numDirLights),m.push(E.numPointLights),m.push(E.numSpotLights),m.push(E.numSpotLightMaps),m.push(E.numHemiLights),m.push(E.numRectAreaLights),m.push(E.numSunLightShadows),m.push(E.numDirLightShadows),m.push(E.numPointLightShadows),m.push(E.numSpotLightShadows),m.push(E.numSpotLightShadowsWithMaps),m.push(E.numLightProbeGrids),m.push(E.shadowMapType),m.push(E.toneMapping),m.push(E.numClippingPlanes),m.push(E.numClipIntersection),m.push(E.depthPacking)}function x(m,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function v(m){let E=u[m.type],L;if(E){let R=Gi[E];L=ps.clone(R.uniforms)}else L=m.uniforms;return L}function y(m,E){let L=f.get(E);return L!==void 0?++L.usedTimes:(L=new Pv(n,E,m,s),c.push(L),f.set(E,L)),L}function _(m){if(--m.usedTimes===0){let E=c.indexOf(m);c[E]=c[c.length-1],c.pop(),f.delete(m.cacheKey),m.destroy()}}function T(m){o.remove(m)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:v,acquireProgram:y,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:M}}function Uv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Fv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function np(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ip(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,S,h,x){let v=n[e];return v===void 0?(v={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:h,group:x},n[e]=v):(v.id=u.id,v.object=u,v.geometry=p,v.material=g,v.materialVariant=a(u),v.groupOrder=S,v.renderOrder=u.renderOrder,v.z=h,v.group=x),e++,v}function l(u,p,g,S,h,x,v){v.reversedDepth===!0&&(h=-h);let y=o(u,p,g,S,h,x);g.transmission>0?i.push(y):g.transparent===!0?s.push(y):t.push(y)}function c(u,p,g,S,h,x){let v=o(u,p,g,S,h,x);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function f(u,p){t.length>1&&t.sort(u||Fv),i.length>1&&i.sort(p||np),s.length>1&&s.sort(p||np)}function d(){for(let u=e,p=n.length;u<p;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:f}}function Ov(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new ip,n.set(i,[a])):s>=r.length?(a=new ip,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Bv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new He};break;case"SpotLight":t={position:new H,direction:new H,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function Hv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var zv=0;function kv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Gv(n){let e=new Bv,t=Hv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new Yt,a=new Yt;function o(c){let f=0,d=0,u=0,p=0,g=0,S=0,h=0,x=0,v=0,y=0,_=0,T=0,M=0,m=0,E=0,L=0;c.sort(kv);for(let D=0,O=c.length;D<O;D++){let B=c[D],C=B.color,F=B.intensity,Z=B.distance,Y=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Is?Y=B.shadow.map.texture:Y=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)f+=C.r*F,d+=C.g*F,u+=C.b*F;else if(B.isSunLight){let ne=e.get(B);if(ne.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let G=B.shadow,te=t.get(B);te.shadowIntensity=G.intensity,te.shadowBias=G.bias,te.shadowNormalBias=G.normalBias,te.shadowRadius=G.radius,te.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[g]=te,i.sunShadowMap[g]=Y;let ie=G.getViewportCount();for(let ae=0;ae<ie;ae++)i.sunShadowMatrix[S+ae]=G.getMatrix(ae),i.sunShadowCascade[S+ae]=G._cascadeData[ae];S+=ie,g++}i.sun[p]=ne,p++}else if(B.isDirectionalLight){let ne=e.get(B);if(ne.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let G=B.shadow,te=t.get(B);te.shadowIntensity=G.intensity,te.shadowBias=G.bias,te.shadowNormalBias=G.normalBias,te.shadowRadius=G.radius,te.shadowMapSize=G.mapSize,i.directionalShadow[h]=te,i.directionalShadowMap[h]=Y,i.directionalShadowMatrix[h]=B.shadow.matrix,T++}i.directional[h]=ne,h++}else if(B.isSpotLight){let ne=e.get(B);ne.position.setFromMatrixPosition(B.matrixWorld),ne.color.copy(C).multiplyScalar(F),ne.distance=Z,ne.coneCos=Math.cos(B.angle),ne.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),ne.decay=B.decay,i.spot[v]=ne;let G=B.shadow;if(B.map&&(i.spotLightMap[E]=B.map,E++,G.updateMatrices(B),B.castShadow&&L++),i.spotLightMatrix[v]=G.matrix,B.castShadow){let te=t.get(B);te.shadowIntensity=G.intensity,te.shadowBias=G.bias,te.shadowNormalBias=G.normalBias,te.shadowRadius=G.radius,te.shadowMapSize=G.mapSize,i.spotShadow[v]=te,i.spotShadowMap[v]=Y,m++}v++}else if(B.isRectAreaLight){let ne=e.get(B);ne.color.copy(C).multiplyScalar(F),ne.halfWidth.set(B.width*.5,0,0),ne.halfHeight.set(0,B.height*.5,0),i.rectArea[y]=ne,y++}else if(B.isPointLight){let ne=e.get(B);if(ne.color.copy(B.color).multiplyScalar(B.intensity),ne.distance=B.distance,ne.decay=B.decay,B.castShadow){let G=B.shadow,te=t.get(B);te.shadowIntensity=G.intensity,te.shadowBias=G.bias,te.shadowNormalBias=G.normalBias,te.shadowRadius=G.radius,te.shadowMapSize=G.mapSize,te.shadowCameraNear=G.camera.near,te.shadowCameraFar=G.camera.far,i.pointShadow[x]=te,i.pointShadowMap[x]=Y,i.pointShadowMatrix[x]=B.shadow.matrix,M++}i.point[x]=ne,x++}else if(B.isHemisphereLight){let ne=e.get(B);ne.skyColor.copy(B.color).multiplyScalar(F),ne.groundColor.copy(B.groundColor).multiplyScalar(F),i.hemi[_]=ne,_++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=qe.LTC_FLOAT_1,i.rectAreaLTC2=qe.LTC_FLOAT_2):(i.rectAreaLTC1=qe.LTC_HALF_1,i.rectAreaLTC2=qe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;let R=i.hash;(R.sunLength!==p||R.directionalLength!==h||R.pointLength!==x||R.spotLength!==v||R.rectAreaLength!==y||R.hemiLength!==_||R.numSunShadows!==g||R.numDirectionalShadows!==T||R.numPointShadows!==M||R.numSpotShadows!==m||R.numSpotMaps!==E)&&(i.sun.length=p,i.directional.length=h,i.spot.length=v,i.rectArea.length=y,i.point.length=x,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+E-L,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=L,R.sunLength=p,R.directionalLength=h,R.pointLength=x,R.spotLength=v,R.rectAreaLength=y,R.hemiLength=_,R.numSunShadows=g,R.numDirectionalShadows=T,R.numPointShadows=M,R.numSpotShadows=m,R.numSpotMaps=E,i.version=zv++)}function l(c,f){let d=0,u=0,p=0,g=0,S=0,h=0,x=f.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let _=c[v];if(_.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(x),d++}else if(_.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),u++}else if(_.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),g++}else if(_.isRectAreaLight){let T=i.rectArea[S];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(x),a.identity(),r.copy(_.matrixWorld),r.premultiply(x),a.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),S++}else if(_.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(x),p++}else if(_.isHemisphereLight){let T=i.hemi[h];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(x),h++}}}return{setup:o,setupView:l,state:i}}function sp(n){let e=new Gv(n),t=[],i=[],s=[];function r(d){f.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Vv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new sp(n),e.set(s,[o])):r>=a.length?(o=new sp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xv=`uniform sampler2D shadow_pass;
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
}`,qv=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Yv=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],rp=new Yt,To=new H,Cu=new H;function Zv(n,e,t){let i=new Ss,s=new me,r=new me,a=new en,o=new Ql,l=new jl,c={},f=t.maxTextureSize,d={[Rs]:In,[In]:Rs,[Vt]:Vt},u=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:Wv,fragmentShader:Xv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ut;g.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new tt(g,u),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let x=this.type;this.render=function(M,m,E){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||M.length===0)return;this.type===Kf&&(gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);let L=n.getRenderTarget(),R=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),O=n.state;O.setBlending(hs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let B=x!==this.type;B&&m.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(F=>F.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,F=M.length;C<F;C++){let Z=M[C],Y=Z.shadow;if(Y===void 0){gt("WebGLShadowMap:",Z,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let ne=Y.getFrameExtents();s.multiply(ne),r.copy(Y.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ne.x),s.x=r.x*ne.x,Y.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ne.y),s.y=r.y*ne.y,Y.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=G,Y.map===null||B===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===$r){if(Z.isPointLight){gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new gn(s.x,s.y,{format:Is,type:yn,minFilter:Zn,magFilter:Zn,generateMipmaps:!1}),Y.map.texture.name=Z.name+".shadowMap",Y.map.depthTexture=new os(s.x,s.y,Kn),Y.map.depthTexture.name=Z.name+".shadowMapDepth",Y.map.depthTexture.format=Di,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=mn,Y.map.depthTexture.magFilter=mn}else Z.isPointLight?(Y.map=new Ao(s.x),Y.map.depthTexture=new Ya(s.x,Ei)):(Y.map=new gn(s.x,s.y),Y.map.depthTexture=new os(s.x,s.y,Ei)),Y.map.depthTexture.name=Z.name+".shadowMap",Y.map.depthTexture.format=Di,this.type===ir?(Y.map.depthTexture.compareFunction=G?gu:mu,Y.map.depthTexture.minFilter=Zn,Y.map.depthTexture.magFilter=Zn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=mn,Y.map.depthTexture.magFilter=mn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let te=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();Z.isPointLight!==!0&&Y.updateMatrices(Z,E);let ie=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:E.layers;for(let ae=0;ae<te;ae++){let Ie=Y.getCamera(ae);if(Z.isPointLight){let Q=Y.camera,ye=Y.matrix,Pe=Z.distance||Q.far;Pe!==Q.far&&(Q.far=Pe,Q.updateProjectionMatrix()),To.setFromMatrixPosition(Z.matrixWorld),Q.position.copy(To),Cu.copy(Q.position),Cu.add(qv[ae]),Q.up.copy(Yv[ae]),Q.lookAt(Cu),Q.updateMatrixWorld(),ye.makeTranslation(-To.x,-To.y,-To.z),rp.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(rp,Q.coordinateSystem,Q.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,ae),n.clear();else{ae===0&&(n.setRenderTarget(Y.map),n.clear());let Q=Y.getViewport(ae);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),O.viewport(a)}i=Y.getFrustum(ae),_(m,E,Ie,Z,ie,this.type)}Y.isPointLightShadow!==!0&&this.type===$r&&v(Y,E),Y.needsUpdate=!1}x=this.type,h.needsUpdate=!1,n.setRenderTarget(L,R,D)};function v(M,m){let E=e.update(S);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new gn(s.x,s.y,{format:Is,type:yn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(m,null,E,u,S,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(m,null,E,p,S,null)}function y(M,m,E,L){let R=null,D=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)R=D;else if(R=E.isPointLight===!0?l:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let O=R.uuid,B=m.uuid,C=c[O];C===void 0&&(C={},c[O]=C);let F=C[B];F===void 0&&(F=R.clone(),C[B]=F,m.addEventListener("dispose",T)),R=F}if(R.visible=m.visible,R.wireframe=m.wireframe,L===$r?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:d[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=n.properties.get(R);O.light=E}return R}function _(M,m,E,L,R,D){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===$r)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let C=e.update(M),F=M.material;if(Array.isArray(F)){let Z=C.groups;for(let Y=0,ne=Z.length;Y<ne;Y++){let G=Z[Y],te=F[G.materialIndex];if(te&&te.visible){let ie=y(M,te,L,D);M.onBeforeShadow(n,M,m,E,C,ie,G),n.renderBufferDirect(E,null,C,ie,M,G),M.onAfterShadow(n,M,m,E,C,ie,G)}}}else if(F.visible){let Z=y(M,F,L,D);M.onBeforeShadow(n,M,m,E,C,Z,null),n.renderBufferDirect(E,null,C,Z,M,null),M.onAfterShadow(n,M,m,E,C,Z,null)}}let B=M.children;for(let C=0,F=B.length;C<F;C++)_(B[C],m,E,L,R,D)}function T(M){M.target.removeEventListener("dispose",T);for(let E in c){let L=c[E],R=M.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function Jv(n,e){function t(){let z=!1,ce=new en,Ee=null,De=new en(0,0,0,0);return{setMask:function(Ge){Ee!==Ge&&!z&&(n.colorMask(Ge,Ge,Ge,Ge),Ee=Ge)},setLocked:function(Ge){z=Ge},setClear:function(Ge,Ve,pt,Te,At){At===!0&&(Ge*=Te,Ve*=Te,pt*=Te),ce.set(Ge,Ve,pt,Te),De.equals(ce)===!1&&(n.clearColor(Ge,Ve,pt,Te),De.copy(ce))},reset:function(){z=!1,Ee=null,De.set(-1,0,0,0)}}}function i(){let z=!1,ce=!1,Ee=null,De=null,Ge=null;return{setReversed:function(Ve){if(ce!==Ve){let pt=e.get("EXT_clip_control");Ve?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),ce=Ve;let Te=Ge;Ge=null,this.setClear(Te)}},getReversed:function(){return ce},setTest:function(Ve){Ve?_e(n.DEPTH_TEST):Me(n.DEPTH_TEST)},setMask:function(Ve){Ee!==Ve&&!z&&(n.depthMask(Ve),Ee=Ve)},setFunc:function(Ve){if(ce&&(Ve=Id[Ve]),De!==Ve){switch(Ve){case Pl:n.depthFunc(n.NEVER);break;case Ll:n.depthFunc(n.ALWAYS);break;case Dl:n.depthFunc(n.LESS);break;case Dr:n.depthFunc(n.LEQUAL);break;case Nl:n.depthFunc(n.EQUAL);break;case Ul:n.depthFunc(n.GEQUAL);break;case Fl:n.depthFunc(n.GREATER);break;case Ol:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}De=Ve}},setLocked:function(Ve){z=Ve},setClear:function(Ve){Ge!==Ve&&(Ge=Ve,ce&&(Ve=1-Ve),n.clearDepth(Ve))},reset:function(){z=!1,Ee=null,De=null,Ge=null,ce=!1}}}function s(){let z=!1,ce=null,Ee=null,De=null,Ge=null,Ve=null,pt=null,Te=null,At=null;return{setTest:function(it){z||(it?_e(n.STENCIL_TEST):Me(n.STENCIL_TEST))},setMask:function(it){ce!==it&&!z&&(n.stencilMask(it),ce=it)},setFunc:function(it,Fe,Rt){(Ee!==it||De!==Fe||Ge!==Rt)&&(n.stencilFunc(it,Fe,Rt),Ee=it,De=Fe,Ge=Rt)},setOp:function(it,Fe,Rt){(Ve!==it||pt!==Fe||Te!==Rt)&&(n.stencilOp(it,Fe,Rt),Ve=it,pt=Fe,Te=Rt)},setLocked:function(it){z=it},setClear:function(it){At!==it&&(n.clearStencil(it),At=it)},reset:function(){z=!1,ce=null,Ee=null,De=null,Ge=null,Ve=null,pt=null,Te=null,At=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,f={},d={},u={},p=new WeakMap,g=[],S=null,h=!1,x=null,v=null,y=null,_=null,T=null,M=null,m=null,E=new He(0,0,0),L=0,R=!1,D=null,O=null,B=null,C=null,F=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ne=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(G)[1]),Y=ne>=1):G.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),Y=ne>=2);let te=null,ie={},ae=n.getParameter(n.SCISSOR_BOX),Ie=n.getParameter(n.VIEWPORT),Q=new en().fromArray(ae),ye=new en().fromArray(Ie);function Pe(z,ce,Ee,De){let Ge=new Uint8Array(4),Ve=n.createTexture();n.bindTexture(z,Ve),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let pt=0;pt<Ee;pt++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,De,0,n.RGBA,n.UNSIGNED_BYTE,Ge):n.texImage2D(ce+pt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ge);return Ve}let Ye={};Ye[n.TEXTURE_2D]=Pe(n.TEXTURE_2D,n.TEXTURE_2D,1),Ye[n.TEXTURE_CUBE_MAP]=Pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ye[n.TEXTURE_2D_ARRAY]=Pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ye[n.TEXTURE_3D]=Pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(n.DEPTH_TEST),a.setFunc(Dr),Oe(!1),wt(tu),_e(n.CULL_FACE),Ae(hs);function _e(z){f[z]!==!0&&(n.enable(z),f[z]=!0)}function Me(z){f[z]!==!1&&(n.disable(z),f[z]=!1)}function qt(z,ce){return z===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===ce&&u[n.READ_FRAMEBUFFER]===ce?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ce),u[n.DRAW_FRAMEBUFFER]=ce,u[n.READ_FRAMEBUFFER]=ce,!0):u[z]===ce?!1:(n.bindFramebuffer(z,ce),u[z]=ce,!0)}function ve(z){return z===n.FRAMEBUFFER&&(z=n.DRAW_FRAMEBUFFER),u[z]||null}function $e(z,ce){let Ee=g,De=!1;if(z){Ee=p.get(ce),Ee===void 0&&(Ee=[],p.set(ce,Ee));let Ge=z.textures;if(Ee.length!==Ge.length||Ee[0]!==n.COLOR_ATTACHMENT0){for(let Ve=0,pt=Ge.length;Ve<pt;Ve++)Ee[Ve]=n.COLOR_ATTACHMENT0+Ve;Ee.length=Ge.length,De=!0}}else Ee[0]!==n.BACK&&(Ee[0]=n.BACK,De=!0);De&&n.drawBuffers(Ee)}function Mt(z){return S!==z?(n.useProgram(z),S=z,!0):!1}let de={[sr]:n.FUNC_ADD,[jf]:n.FUNC_SUBTRACT,[ed]:n.FUNC_REVERSE_SUBTRACT};de[td]=n.MIN,de[nd]=n.MAX;let Le={[id]:n.ZERO,[sd]:n.ONE,[rd]:n.SRC_COLOR,[su]:n.SRC_ALPHA,[ud]:n.SRC_ALPHA_SATURATE,[cd]:n.DST_COLOR,[od]:n.DST_ALPHA,[ad]:n.ONE_MINUS_SRC_COLOR,[ru]:n.ONE_MINUS_SRC_ALPHA,[hd]:n.ONE_MINUS_DST_COLOR,[ld]:n.ONE_MINUS_DST_ALPHA,[fd]:n.CONSTANT_COLOR,[dd]:n.ONE_MINUS_CONSTANT_COLOR,[pd]:n.CONSTANT_ALPHA,[md]:n.ONE_MINUS_CONSTANT_ALPHA};function Ae(z,ce,Ee,De,Ge,Ve,pt,Te,At,it){if(z===hs){h===!0&&(Me(n.BLEND),h=!1);return}if(h===!1&&(_e(n.BLEND),h=!0),z!==Qf){if(z!==x||it!==R){if((v!==sr||T!==sr)&&(n.blendEquation(n.FUNC_ADD),v=sr,T=sr),it)switch(z){case Kr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case An:n.blendFunc(n.ONE,n.ONE);break;case nu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case iu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:yt("WebGLState: Invalid blending: ",z);break}else switch(z){case Kr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case An:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case nu:yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case iu:yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yt("WebGLState: Invalid blending: ",z);break}y=null,_=null,M=null,m=null,E.set(0,0,0),L=0,x=z,R=it}return}Ge=Ge||ce,Ve=Ve||Ee,pt=pt||De,(ce!==v||Ge!==T)&&(n.blendEquationSeparate(de[ce],de[Ge]),v=ce,T=Ge),(Ee!==y||De!==_||Ve!==M||pt!==m)&&(n.blendFuncSeparate(Le[Ee],Le[De],Le[Ve],Le[pt]),y=Ee,_=De,M=Ve,m=pt),(Te.equals(E)===!1||At!==L)&&(n.blendColor(Te.r,Te.g,Te.b,At),E.copy(Te),L=At),x=z,R=!1}function We(z,ce){z.side===Vt?Me(n.CULL_FACE):_e(n.CULL_FACE);let Ee=z.side===In;ce&&(Ee=!Ee),Oe(Ee),z.blending===Kr&&z.transparent===!1?Ae(hs):Ae(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let De=z.stencilWrite;o.setTest(De),De&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Dt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):Me(n.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(z){D!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),D=z)}function wt(z){z!==Jf?(_e(n.CULL_FACE),z!==O&&(z===tu?n.cullFace(n.BACK):z===$f?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Me(n.CULL_FACE),O=z}function ot(z){z!==B&&(Y&&n.lineWidth(z),B=z)}function Dt(z,ce,Ee){z?(_e(n.POLYGON_OFFSET_FILL),(C!==ce||F!==Ee)&&(C=ce,F=Ee,a.getReversed()&&(ce=-ce,Ee=-Ee),n.polygonOffset(ce,Ee))):Me(n.POLYGON_OFFSET_FILL)}function Ft(z){z?_e(n.SCISSOR_TEST):Me(n.SCISSOR_TEST)}function zt(z){z===void 0&&(z=n.TEXTURE0+Z-1),te!==z&&(n.activeTexture(z),te=z)}function K(z,ce,Ee){Ee===void 0&&(te===null?Ee=n.TEXTURE0+Z-1:Ee=te);let De=ie[Ee];De===void 0&&(De={type:void 0,texture:void 0},ie[Ee]=De),(De.type!==z||De.texture!==ce)&&(te!==Ee&&(n.activeTexture(Ee),te=Ee),n.bindTexture(z,ce||Ye[z]),De.type=z,De.texture=ce)}function jt(){let z=ie[te];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function It(){try{n.compressedTexImage2D(...arguments)}catch(z){yt("WebGLState:",z)}}function dt(){try{n.compressedTexImage3D(...arguments)}catch(z){yt("WebGLState:",z)}}function xe(){try{n.texSubImage2D(...arguments)}catch(z){yt("WebGLState:",z)}}function _t(){try{n.texSubImage3D(...arguments)}catch(z){yt("WebGLState:",z)}}function et(){try{n.compressedTexSubImage2D(...arguments)}catch(z){yt("WebGLState:",z)}}function st(){try{n.compressedTexSubImage3D(...arguments)}catch(z){yt("WebGLState:",z)}}function I(){try{n.texStorage2D(...arguments)}catch(z){yt("WebGLState:",z)}}function w(){try{n.texStorage3D(...arguments)}catch(z){yt("WebGLState:",z)}}function se(){try{n.texImage2D(...arguments)}catch(z){yt("WebGLState:",z)}}function Se(){try{n.texImage3D(...arguments)}catch(z){yt("WebGLState:",z)}}function pe(z){return d[z]!==void 0?d[z]:n.getParameter(z)}function Ue(z,ce){d[z]!==ce&&(n.pixelStorei(z,ce),d[z]=ce)}function ze(z){Q.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Q.copy(z))}function he(z){ye.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),ye.copy(z))}function ue(z,ce){let Ee=c.get(ce);Ee===void 0&&(Ee=new WeakMap,c.set(ce,Ee));let De=Ee.get(z);De===void 0&&(De=n.getUniformBlockIndex(ce,z.name),n.uniformBlockBinding(ce,De,De),Ee.set(z,De))}function Be(z,ce,Ee){let Ge=c.get(ce).get(z);l[Ge]!==Ee&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ge,Ee),l[Ge]=Ee)}function Ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},d={},te=null,ie={},u={},l={},p=new WeakMap,g=[],S=null,h=!1,x=null,v=null,y=null,_=null,T=null,M=null,m=null,E=new He(0,0,0),L=0,R=!1,D=null,O=null,B=null,C=null,F=null,Q.set(0,0,n.canvas.width,n.canvas.height),ye.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:Me,bindFramebuffer:qt,getBoundFramebuffer:ve,drawBuffers:$e,useProgram:Mt,setBlending:Ae,setMaterial:We,setFlipSided:Oe,setCullFace:wt,setLineWidth:ot,setPolygonOffset:Dt,setScissorTest:Ft,activeTexture:zt,bindTexture:K,unbindTexture:jt,compressedTexImage2D:It,compressedTexImage3D:dt,texImage2D:se,texImage3D:Se,pixelStorei:Ue,getParameter:pe,updateUBOMapping:ue,uniformBlockBinding:Be,texStorage2D:I,texStorage3D:w,texSubImage2D:xe,texSubImage3D:_t,compressedTexSubImage2D:et,compressedTexSubImage3D:st,scissor:ze,viewport:he,reset:Ke}}function $v(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,f=new WeakMap,d=new Set,u,p=new WeakMap,g=new Set,S=new FinalizationRegistry(I=>g.delete(I)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,w){return h?new OffscreenCanvas(I,w):Ua("canvas")}function v(I,w,se){let Se=1,pe=st(I);if((pe.width>se||pe.height>se)&&(Se=se/Math.max(pe.width,pe.height)),Se<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Ue=Math.floor(Se*pe.width),ze=Math.floor(Se*pe.height);u===void 0&&(u=x(Ue,ze));let he=w?x(Ue,ze):u;return he.width=Ue,he.height=ze,he.getContext("2d").drawImage(I,0,0,Ue,ze),gt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Ue+"x"+ze+")."),he}else return"data"in I&&gt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),I;return I}function y(I){return I.type===Kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function _(I){n.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,w,se,Se,pe,Ue=!1){if(I!==null){if(n[I]!==void 0)return n[I];gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ze;Se&&(ze=e.get("EXT_texture_norm16"),ze||gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=w;if(w===n.RED&&(se===n.FLOAT&&(he=n.R32F),se===n.HALF_FLOAT&&(he=n.R16F),se===n.UNSIGNED_BYTE&&(he=n.R8),se===n.UNSIGNED_SHORT&&ze&&(he=ze.R16_EXT),se===n.SHORT&&ze&&(he=ze.R16_SNORM_EXT)),w===n.RED_INTEGER&&(se===n.UNSIGNED_BYTE&&(he=n.R8UI),se===n.UNSIGNED_SHORT&&(he=n.R16UI),se===n.UNSIGNED_INT&&(he=n.R32UI),se===n.BYTE&&(he=n.R8I),se===n.SHORT&&(he=n.R16I),se===n.INT&&(he=n.R32I)),w===n.RG&&(se===n.FLOAT&&(he=n.RG32F),se===n.HALF_FLOAT&&(he=n.RG16F),se===n.UNSIGNED_BYTE&&(he=n.RG8),se===n.UNSIGNED_SHORT&&ze&&(he=ze.RG16_EXT),se===n.SHORT&&ze&&(he=ze.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(se===n.UNSIGNED_BYTE&&(he=n.RG8UI),se===n.UNSIGNED_SHORT&&(he=n.RG16UI),se===n.UNSIGNED_INT&&(he=n.RG32UI),se===n.BYTE&&(he=n.RG8I),se===n.SHORT&&(he=n.RG16I),se===n.INT&&(he=n.RG32I)),w===n.RGB_INTEGER&&(se===n.UNSIGNED_BYTE&&(he=n.RGB8UI),se===n.UNSIGNED_SHORT&&(he=n.RGB16UI),se===n.UNSIGNED_INT&&(he=n.RGB32UI),se===n.BYTE&&(he=n.RGB8I),se===n.SHORT&&(he=n.RGB16I),se===n.INT&&(he=n.RGB32I)),w===n.RGBA_INTEGER&&(se===n.UNSIGNED_BYTE&&(he=n.RGBA8UI),se===n.UNSIGNED_SHORT&&(he=n.RGBA16UI),se===n.UNSIGNED_INT&&(he=n.RGBA32UI),se===n.BYTE&&(he=n.RGBA8I),se===n.SHORT&&(he=n.RGBA16I),se===n.INT&&(he=n.RGBA32I)),w===n.RGB&&(se===n.UNSIGNED_SHORT&&ze&&(he=ze.RGB16_EXT),se===n.SHORT&&ze&&(he=ze.RGB16_SNORM_EXT),se===n.UNSIGNED_INT_5_9_9_9_REV&&(he=n.RGB9_E5),se===n.UNSIGNED_INT_10F_11F_11F_REV&&(he=n.R11F_G11F_B10F)),w===n.RGBA){let ue=Ue?Na:Nt.getTransfer(pe);se===n.FLOAT&&(he=n.RGBA32F),se===n.HALF_FLOAT&&(he=n.RGBA16F),se===n.UNSIGNED_BYTE&&(he=ue===Zt?n.SRGB8_ALPHA8:n.RGBA8),se===n.UNSIGNED_SHORT&&ze&&(he=ze.RGBA16_EXT),se===n.SHORT&&ze&&(he=ze.RGBA16_SNORM_EXT),se===n.UNSIGNED_SHORT_4_4_4_4&&(he=n.RGBA4),se===n.UNSIGNED_SHORT_5_5_5_1&&(he=n.RGB5_A1)}return(he===n.R16F||he===n.R32F||he===n.RG16F||he===n.RG32F||he===n.RGBA16F||he===n.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function m(I,w){let se;return I?w===null||w===Ei||w===or?se=n.DEPTH24_STENCIL8:w===Kn?se=n.DEPTH32F_STENCIL8:w===Qr&&(se=n.DEPTH24_STENCIL8,gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ei||w===or?se=n.DEPTH_COMPONENT24:w===Kn?se=n.DEPTH_COMPONENT32F:w===Qr&&(se=n.DEPTH_COMPONENT16),se}function E(I,w){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==mn&&I.minFilter!==Zn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function L(I){let w=new WeakRef(I);i.get(I).__ref=w,g.add(w),S.register(I,w,w)}function R(I){let w=i.get(I).__ref;w!==void 0&&(g.delete(w),S.unregister(w))}function D(I){B(I.target)}function O(I){C(I.target)}function B(I){I.removeEventListener("dispose",D),R(I),Z(I),I.isVideoTexture&&f.delete(I),I.isHTMLTexture&&d.delete(I)}function C(I){I.removeEventListener("dispose",O),R(I),ne(I)}function F(){for(let I of g){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?C(w):B(w))}g.clear(),d.clear()}function Z(I){let w=i.get(I);if(w.__webglInit===void 0)return;let se=I.source,Se=p.get(se);if(Se){let pe=Se[w.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&Y(I),Object.keys(Se).length===0&&p.delete(se)}i.remove(I)}function Y(I){let w=i.get(I);n.deleteTexture(w.__webglTexture);let se=I.source,Se=p.get(se);delete Se[w.__cacheKey],a.memory.textures--}function ne(I){let w=i.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let se=I.depthTexture;if(se&&se.renderTarget===I&&B(se),I.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(w.__webglFramebuffer[pe]))for(let Ue=0;Ue<w.__webglFramebuffer[pe].length;Ue++)n.deleteFramebuffer(w.__webglFramebuffer[pe][Ue]);else n.deleteFramebuffer(w.__webglFramebuffer[pe]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[pe])}else{if(Array.isArray(w.__webglFramebuffer))for(let pe=0;pe<w.__webglFramebuffer.length;pe++)n.deleteFramebuffer(w.__webglFramebuffer[pe]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let pe=0;pe<w.__webglColorRenderbuffer.length;pe++)w.__webglColorRenderbuffer[pe]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[pe]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Se=I.textures;for(let pe=0,Ue=Se.length;pe<Ue;pe++){let ze=i.get(Se[pe]);ze.__webglTexture&&(n.deleteTexture(ze.__webglTexture),a.memory.textures--),i.remove(Se[pe])}i.remove(I)}let G=0;function te(){G=0}function ie(){return G}function ae(I){G=I}function Ie(){let I=G;return I>=s.maxTextures&&gt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,I}function Q(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function ye(I,w){let se=i.get(I);if(I.isVideoTexture&&_t(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&se.__version!==I.version){let Se=I.image;if(Se===null)gt("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)gt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(se,I,w);return}}else I.isExternalTexture&&(se.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,se.__webglTexture,n.TEXTURE0+w)}function Pe(I,w){let se=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&se.__version!==I.version){Ae(se,I,w);return}else I.isExternalTexture&&(se.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,se.__webglTexture,n.TEXTURE0+w)}function Ye(I,w){let se=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&se.__version!==I.version){Ae(se,I,w);return}t.bindTexture(n.TEXTURE_3D,se.__webglTexture,n.TEXTURE0+w)}function _e(I,w){let se=i.get(I);if(I.version>0&&se.__version!==I.version){We(se,I,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture,n.TEXTURE0+w)}let Me={[Li]:n.REPEAT,[Ii]:n.CLAMP_TO_EDGE,[Bl]:n.MIRRORED_REPEAT},qt={[mn]:n.NEAREST,[uc]:n.NEAREST_MIPMAP_NEAREST,[lu]:n.NEAREST_MIPMAP_LINEAR,[Zn]:n.LINEAR,[_d]:n.LINEAR_MIPMAP_NEAREST,[ar]:n.LINEAR_MIPMAP_LINEAR},ve={[Sd]:n.NEVER,[xu]:n.ALWAYS,[bd]:n.LESS,[mu]:n.LEQUAL,[Ed]:n.EQUAL,[gu]:n.GEQUAL,[Td]:n.GREATER,[wd]:n.NOTEQUAL};function $e(I,w){let se=w.magFilter,Se=w.minFilter;if(w.type===Kn&&w.format!==Di&&w.format!==zi&&e.has("OES_texture_float_linear")===!1&&((se!==mn||Se!==mn&&Se!==uc)&&Pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),se=mn,Se=Se!==mn&&Se!==Zn&&w.mipmaps.length>0?uc:mn),n.texParameteri(I,n.TEXTURE_WRAP_S,Me[w.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Me[w.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Me[w.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,qt[se]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,qt[Se]),w.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ve[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===mn||w.minFilter!==lu&&w.minFilter!==ar||w.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let pe=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Mt(I,w){let se=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",D),L(w));let Se=w.source,pe=p.get(Se);pe===void 0&&(pe={},p.set(Se,pe));let Ue=Q(w);if(Ue!==I.__cacheKey){pe[Ue]===void 0&&(pe[Ue]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,se=!0),pe[Ue].usedTimes++;let ze=pe[I.__cacheKey];ze!==void 0&&(pe[I.__cacheKey].usedTimes--,ze.usedTimes===0&&Y(w)),I.__cacheKey=Ue,I.__webglTexture=pe[Ue].texture}return se}function de(I,w,se){return Math.floor(Math.floor(I/se)/w)}function Le(I,w,se,Se){let Ue=I.updateRanges;if(Ue.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,se,Se,w.data);else{Ue.sort((Ke,z)=>Ke.start-z.start);let ze=0;for(let Ke=1;Ke<Ue.length;Ke++){let z=Ue[ze],ce=Ue[Ke],Ee=z.start+z.count,De=de(ce.start,w.width,4),Ge=de(z.start,w.width,4);ce.start<=Ee+1&&De===Ge&&de(ce.start+ce.count-1,w.width,4)===De?z.count=Math.max(z.count,ce.start+ce.count-z.start):(++ze,Ue[ze]=ce)}Ue.length=ze+1;let he=t.getParameter(n.UNPACK_ROW_LENGTH),ue=t.getParameter(n.UNPACK_SKIP_PIXELS),Be=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let Ke=0,z=Ue.length;Ke<z;Ke++){let ce=Ue[Ke],Ee=Math.floor(ce.start/4),De=Math.ceil(ce.count/4),Ge=Ee%w.width,Ve=Math.floor(Ee/w.width),pt=De,Te=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ge),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(n.TEXTURE_2D,0,Ge,Ve,pt,Te,se,Se,w.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,he),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,Be)}}function Ae(I,w,se){let Se=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Se=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Se=n.TEXTURE_3D);let pe=Mt(I,w),Ue=w.source;t.bindTexture(Se,I.__webglTexture,n.TEXTURE0+se);let ze=i.get(Ue);if(Ue.version!==ze.__version||pe===!0){if(t.activeTexture(n.TEXTURE0+se),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Te=Nt.getPrimaries(Nt.workingColorSpace),At=w.colorSpace===fs?null:Nt.getPrimaries(w.colorSpace),it=w.colorSpace===fs||Te===At?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let ue=v(w.image,!1,s.maxTextureSize);ue=et(w,ue);let Be=r.convert(w.format,w.colorSpace),Ke=r.convert(w.type),z=M(w.internalFormat,Be,Ke,w.normalized,w.colorSpace,w.isVideoTexture);$e(Se,w);let ce,Ee=w.mipmaps,De=w.isVideoTexture!==!0,Ge=ze.__version===void 0||pe===!0,Ve=Ue.dataReady,pt=E(w,ue);if(w.isDepthTexture)z=m(w.format===zi,w.type),Ge&&(De?t.texStorage2D(n.TEXTURE_2D,1,z,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,z,ue.width,ue.height,0,Be,Ke,null));else if(w.isDataTexture)if(Ee.length>0){De&&Ge&&t.texStorage2D(n.TEXTURE_2D,pt,z,Ee[0].width,Ee[0].height);for(let Te=0,At=Ee.length;Te<At;Te++)ce=Ee[Te],De?Ve&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,ce.width,ce.height,Be,Ke,ce.data):t.texImage2D(n.TEXTURE_2D,Te,z,ce.width,ce.height,0,Be,Ke,ce.data);w.generateMipmaps=!1}else De?(Ge&&t.texStorage2D(n.TEXTURE_2D,pt,z,ue.width,ue.height),Ve&&Le(w,ue,Be,Ke)):t.texImage2D(n.TEXTURE_2D,0,z,ue.width,ue.height,0,Be,Ke,ue.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){De&&Ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pt,z,Ee[0].width,Ee[0].height,ue.depth);for(let Te=0,At=Ee.length;Te<At;Te++)if(ce=Ee[Te],w.format!==Ti)if(Be!==null)if(De){if(Ve)if(w.layerUpdates.size>0){let it=Au(ce.width,ce.height,w.format,w.type);for(let Fe of w.layerUpdates){let Rt=ce.data.subarray(Fe*it/ce.data.BYTES_PER_ELEMENT,(Fe+1)*it/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,Fe,ce.width,ce.height,1,Be,Rt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,ce.width,ce.height,ue.depth,Be,ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Te,z,ce.width,ce.height,ue.depth,0,ce.data,0,0);else gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?Ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,ce.width,ce.height,ue.depth,Be,Ke,ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Te,z,ce.width,ce.height,ue.depth,0,Be,Ke,ce.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{De&&Ge&&t.texStorage2D(n.TEXTURE_2D,pt,z,Ee[0].width,Ee[0].height);for(let Te=0,At=Ee.length;Te<At;Te++)ce=Ee[Te],w.format!==Ti?Be!==null?De?Ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,Te,0,0,ce.width,ce.height,Be,ce.data):t.compressedTexImage2D(n.TEXTURE_2D,Te,z,ce.width,ce.height,0,ce.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?Ve&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,ce.width,ce.height,Be,Ke,ce.data):t.texImage2D(n.TEXTURE_2D,Te,z,ce.width,ce.height,0,Be,Ke,ce.data)}else if(w.isDataArrayTexture)if(De){if(Ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pt,z,ue.width,ue.height,ue.depth),Ve)if(w.layerUpdates.size>0){let Te=Au(ue.width,ue.height,w.format,w.type);for(let At of w.layerUpdates){let it=ue.data.subarray(At*Te/ue.data.BYTES_PER_ELEMENT,(At+1)*Te/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,At,ue.width,ue.height,1,Be,Ke,it)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Be,Ke,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,z,ue.width,ue.height,ue.depth,0,Be,Ke,ue.data);else if(w.isData3DTexture)De?(Ge&&t.texStorage3D(n.TEXTURE_3D,pt,z,ue.width,ue.height,ue.depth),Ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Be,Ke,ue.data)):t.texImage3D(n.TEXTURE_3D,0,z,ue.width,ue.height,ue.depth,0,Be,Ke,ue.data);else if(w.isFramebufferTexture){if(Ge)if(De)t.texStorage2D(n.TEXTURE_2D,pt,z,ue.width,ue.height);else{let Te=ue.width,At=ue.height;for(let it=0;it<pt;it++)t.texImage2D(n.TEXTURE_2D,it,z,Te,At,0,Be,Ke,null),Te>>=1,At>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Te=n.canvas;if(Te.getAttribute("content")!=="drawable"&&Te.setAttribute("content","drawable"),ue.hasAttribute("drawable")||ue.setAttribute("drawable",""),ue.parentNode!==Te){Te.appendChild(ue),d.add(w),Te.onpaint=Rt=>{let _n=Rt.changedElements;for(let ei of d)_n.includes(ei.image)&&(ei.needsUpdate=!0)},Te.requestPaint();return}let At;try{At=Te.getElementImageDefaultSize(ue)}catch(Rt){if(Rt.name!=="InvalidStateError")throw Rt;Te.requestPaint();return}let it=Math.ceil(At.width),Fe=Math.ceil(At.height);if(it===0||Fe===0)return;(Ge||I.__width!==it||I.__height!==Fe)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,it,Fe,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=it,I.__height=Fe),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ue,{width:it,height:Fe}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(De&&Ge){let Te=st(Ee[0]);t.texStorage2D(n.TEXTURE_2D,pt,z,Te.width,Te.height)}for(let Te=0,At=Ee.length;Te<At;Te++)ce=Ee[Te],De?Ve&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,Be,Ke,ce):t.texImage2D(n.TEXTURE_2D,Te,z,Be,Ke,ce);w.generateMipmaps=!1}else if(De){if(Ge){let Te=st(ue);t.texStorage2D(n.TEXTURE_2D,pt,z,Te.width,Te.height)}Ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Be,Ke,ue)}else t.texImage2D(n.TEXTURE_2D,0,z,Be,Ke,ue);y(w)&&w.mipmapsAutoUpdate===!0&&_(Se),ze.__version=Ue.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function We(I,w,se){if(w.image.length!==6)return;let Se=Mt(I,w),pe=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+se);let Ue=i.get(pe);if(pe.version!==Ue.__version||Se===!0){t.activeTexture(n.TEXTURE0+se);let ze=Nt.getPrimaries(Nt.workingColorSpace),he=w.colorSpace===fs?null:Nt.getPrimaries(w.colorSpace),ue=w.colorSpace===fs||ze===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Be=w.isCompressedTexture||w.image[0].isCompressedTexture,Ke=w.image[0]&&w.image[0].isDataTexture,z=[];for(let Fe=0;Fe<6;Fe++)!Be&&!Ke?z[Fe]=v(w.image[Fe],!0,s.maxCubemapSize):z[Fe]=Ke?w.image[Fe].image:w.image[Fe],z[Fe]=et(w,z[Fe]);let ce=z[0],Ee=r.convert(w.format,w.colorSpace),De=r.convert(w.type),Ge=M(w.internalFormat,Ee,De,w.normalized,w.colorSpace),Ve=w.isVideoTexture!==!0,pt=Ue.__version===void 0||Se===!0,Te=pe.dataReady,At=E(w,ce);$e(n.TEXTURE_CUBE_MAP,w);let it;if(w.isDepthTexture){if(Ge=m(w.format===zi,w.type),pt)if(Ve)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ge,ce.width,ce.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ge,ce.width,ce.height,0,Ee,De,null)}else if(Be){Ve&&pt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,At,Ge,ce.width,ce.height);for(let Fe=0;Fe<6;Fe++){it=z[Fe].mipmaps;for(let Rt=0;Rt<it.length;Rt++){let _n=it[Rt];w.format!==Ti?Ee!==null?Ve?Te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Rt,0,0,_n.width,_n.height,Ee,_n.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Rt,Ge,_n.width,_n.height,0,_n.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Rt,0,0,_n.width,_n.height,Ee,De,_n.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Rt,Ge,_n.width,_n.height,0,Ee,De,_n.data)}}}else{if(it=w.mipmaps,Ve&&pt){it.length>0&&At++;let Fe=st(z[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,At,Ge,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(Ke){Ve?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,z[Fe].width,z[Fe].height,Ee,De,z[Fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ge,z[Fe].width,z[Fe].height,0,Ee,De,z[Fe].data);for(let Rt=0;Rt<it.length;Rt++){let ei=it[Rt].image[Fe].image;Ve?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Rt+1,0,0,ei.width,ei.height,Ee,De,ei.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Rt+1,Ge,ei.width,ei.height,0,Ee,De,ei.data)}}else{Ve?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,Ee,De,z[Fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ge,Ee,De,z[Fe]);for(let Rt=0;Rt<it.length;Rt++){let _n=it[Rt];Ve?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Rt+1,0,0,Ee,De,_n.image[Fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Rt+1,Ge,Ee,De,_n.image[Fe])}}}y(w)&&w.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),Ue.__version=pe.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Oe(I,w,se,Se,pe,Ue){let ze=r.convert(se.format,se.colorSpace),he=r.convert(se.type),ue=M(se.internalFormat,ze,he,se.normalized,se.colorSpace),Be=i.get(w),Ke=i.get(se);if(Ke.__renderTarget=w,!Be.__hasExternalTextures){let z=Math.max(1,w.width>>Ue),ce=Math.max(1,w.height>>Ue);pe===n.TEXTURE_3D||pe===n.TEXTURE_2D_ARRAY?t.texImage3D(pe,Ue,ue,z,ce,w.depth,0,ze,he,null):t.texImage2D(pe,Ue,ue,z,ce,0,ze,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),xe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,pe,Ke.__webglTexture,0,dt(w)):(pe===n.TEXTURE_2D||pe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Se,pe,Ke.__webglTexture,Ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function wt(I,w,se){if(n.bindRenderbuffer(n.RENDERBUFFER,I),w.depthBuffer){let Se=w.depthTexture,pe=Se&&Se.isDepthTexture?Se.type:null,Ue=m(w.stencilBuffer,pe),ze=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xe(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt(w),Ue,w.width,w.height):se?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt(w),Ue,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Ue,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ze,n.RENDERBUFFER,I)}else{let Se=w.textures;for(let pe=0;pe<Se.length;pe++){let Ue=Se[pe],ze=r.convert(Ue.format,Ue.colorSpace),he=r.convert(Ue.type),ue=M(Ue.internalFormat,ze,he,Ue.normalized,Ue.colorSpace);xe(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt(w),ue,w.width,w.height):se?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt(w),ue,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ue,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ot(I,w,se){let Se=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=i.get(w.depthTexture);pe.__renderTarget=w;let Ue=Se?w.depthTexture.image[0]:w.depthTexture.image;(!pe.__webglTexture||Ue.width!==w.width||Ue.height!==w.height)&&(Ue.width=w.width,Ue.height=w.height,w.depthTexture.needsUpdate=!0),Se?_e(w.depthTexture,0):ye(w.depthTexture,0);let ze=pe.__webglTexture,he=dt(w),ue=Se?n.TEXTURE_CUBE_MAP_POSITIVE_X+se:n.TEXTURE_2D,Be=w.depthTexture.format===zi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Di)xe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Be,ue,ze,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,Be,ue,ze,0);else if(w.depthTexture.format===zi)xe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Be,ue,ze,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,Be,ue,ze,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Dt(I){let w=i.get(I),se=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let Se=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Se){let pe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Se.removeEventListener("dispose",pe)};Se.addEventListener("dispose",pe),w.__depthDisposeCallback=pe}w.__boundDepthTexture=Se}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(se)for(let Se=0;Se<6;Se++)ot(w.__webglFramebuffer[Se],I,Se);else I.texture.mipmaps.length>0?ot(w.__webglFramebuffer[0],I,0):ot(w.__webglFramebuffer,I,0);else if(se){w.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[Se]),w.__webglDepthbuffer[Se]===void 0)w.__webglDepthbuffer[Se]=n.createRenderbuffer(),wt(w.__webglDepthbuffer[Se],I,!1);else{let pe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=w.__webglDepthbuffer[Se];n.bindRenderbuffer(n.RENDERBUFFER,Ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,Ue)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),wt(w.__webglDepthbuffer,I,!1);else{let pe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,Ue)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(I,w,se){let Se=i.get(I);w!==void 0&&Oe(Se.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),se!==void 0&&Dt(I)}function zt(I){let w=I.texture,se=i.get(I),Se=i.get(w);I.addEventListener("dispose",O),L(I);let pe=I.textures,Ue=I.isWebGLCubeRenderTarget===!0,ze=pe.length>1;if(ze||(Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture()),Se.__version=w.version,a.memory.textures++),Ue){se.__webglFramebuffer=[];for(let he=0;he<6;he++)if(w.mipmaps.length>0){se.__webglFramebuffer[he]=[];for(let ue=0;ue<w.mipmaps.length;ue++)se.__webglFramebuffer[he][ue]=n.createFramebuffer()}else se.__webglFramebuffer[he]=n.createFramebuffer()}else{if(w.mipmaps.length>0){se.__webglFramebuffer=[];for(let he=0;he<w.mipmaps.length;he++)se.__webglFramebuffer[he]=n.createFramebuffer()}else se.__webglFramebuffer=n.createFramebuffer();if(ze)for(let he=0,ue=pe.length;he<ue;he++){let Be=i.get(pe[he]);Be.__webglTexture===void 0&&(Be.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&xe(I)===!1){se.__webglMultisampledFramebuffer=n.createFramebuffer(),se.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let he=0;he<pe.length;he++){let ue=pe[he];se.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,se.__webglColorRenderbuffer[he]);let Be=r.convert(ue.format,ue.colorSpace),Ke=r.convert(ue.type),z=M(ue.internalFormat,Be,Ke,ue.normalized,ue.colorSpace,I.isXRRenderTarget===!0),ce=dt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,z,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,se.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(se.__webglDepthRenderbuffer=n.createRenderbuffer(),wt(se.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ue){t.bindTexture(n.TEXTURE_CUBE_MAP,Se.__webglTexture),$e(n.TEXTURE_CUBE_MAP,w);for(let he=0;he<6;he++)if(w.mipmaps.length>0)for(let ue=0;ue<w.mipmaps.length;ue++)Oe(se.__webglFramebuffer[he][ue],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ue);else Oe(se.__webglFramebuffer[he],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);y(w)?_(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ze){for(let he=0,ue=pe.length;he<ue;he++){let Be=pe[he],Ke=i.get(Be),z=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(z=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(z,Ke.__webglTexture),$e(z,Be),Oe(se.__webglFramebuffer,I,Be,n.COLOR_ATTACHMENT0+he,z,0),y(Be)&&_(z)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(he=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,Se.__webglTexture),$e(he,w),w.mipmaps.length>0)for(let ue=0;ue<w.mipmaps.length;ue++)Oe(se.__webglFramebuffer[ue],I,w,n.COLOR_ATTACHMENT0,he,ue);else Oe(se.__webglFramebuffer,I,w,n.COLOR_ATTACHMENT0,he,0);y(w)?_(he):w.mipmaps.length>0&&n.texParameteri(he,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Dt(I)}function K(I){let w=I.textures;for(let se=0,Se=w.length;se<Se;se++){let pe=w[se];if(y(pe)&&pe.mipmapsAutoUpdate===!0){let Ue=T(I),ze=i.get(pe).__webglTexture;t.bindTexture(Ue,ze),_(Ue),t.unbindTexture()}}}let jt=[];function It(I){if(I.samples>0){if(xe(I)===!1){let w=I.textures,se=I.width,Se=I.height,pe=n.COLOR_BUFFER_BIT,Ue=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ze=i.get(I),he=w.length>1;if(he)for(let Be=0;Be<w.length;Be++)t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Be=0;Be<w.length;Be++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(pe|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(pe|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ze.__webglColorRenderbuffer[Be]);let Ke=i.get(w[Be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ke,0)}n.blitFramebuffer(0,0,se,Se,0,0,se,Se,pe,n.NEAREST),l===!0&&(jt.length=0,jt.push(n.COLOR_ATTACHMENT0+Be),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&jt.push(Ue),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,jt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let Be=0;Be<w.length;Be++){t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,ze.__webglColorRenderbuffer[Be]);let Ke=i.get(w[Be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,Ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function dt(I){return Math.min(s.maxSamples,I.samples)}function xe(I){let w=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function _t(I){let w=a.render.frame;f.get(I)!==w&&(f.set(I,w),I.update())}function et(I,w){let se=I.colorSpace,Se=I.format,pe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||se!==Da&&se!==fs&&(Nt.getTransfer(se)===Zt?(Se!==Ti||pe!==ni)&&gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yt("WebGLTextures: Unsupported texture color space:",se)),w}function st(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Ie,this.resetTextureUnits=te,this.getTextureUnits=ie,this.setTextureUnits=ae,this.setTexture2D=ye,this.setTexture2DArray=Pe,this.setTexture3D=Ye,this.setTextureCube=_e,this.rebindTextures=Ft,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=xe,this.dispose=F}function Kv(n,e){function t(i,s=fs){let r,a=Nt.getTransfer(s);if(i===ni)return n.UNSIGNED_BYTE;if(i===dc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===uu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===cu)return n.BYTE;if(i===hu)return n.SHORT;if(i===Qr)return n.UNSIGNED_SHORT;if(i===fc)return n.INT;if(i===Ei)return n.UNSIGNED_INT;if(i===Kn)return n.FLOAT;if(i===yn)return n.HALF_FLOAT;if(i===du)return n.ALPHA;if(i===pu)return n.RGB;if(i===Ti)return n.RGBA;if(i===Di)return n.DEPTH_COMPONENT;if(i===zi)return n.DEPTH_STENCIL;if(i===mc)return n.RED;if(i===gc)return n.RED_INTEGER;if(i===Is)return n.RG;if(i===xc)return n.RG_INTEGER;if(i===_c)return n.RGBA_INTEGER;if(i===_o||i===vo||i===yo||i===Mo)if(a===Zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===_o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===_o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vc||i===yc||i===Mc||i===Sc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bc||i===Ec||i===Tc||i===wc||i===Ac||i===So||i===Rc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bc||i===Ec)return a===Zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Tc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===wc)return r.COMPRESSED_R11_EAC;if(i===Ac)return r.COMPRESSED_SIGNED_R11_EAC;if(i===So)return r.COMPRESSED_RG11_EAC;if(i===Rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cc||i===Ic||i===Pc||i===Lc||i===Dc||i===Nc||i===Uc||i===Fc||i===Oc||i===Bc||i===Hc||i===zc||i===kc||i===Gc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Cc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ic)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vc||i===Wc||i===Xc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Vc)return a===Zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qc||i===Yc||i===bo||i===Zc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===qc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Qv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jv=`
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

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Za(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new tn({vertexShader:Qv,fragmentShader:jv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new $t(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bu=class extends Ni{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,d=null,u=null,p=null,g=null,S=typeof XRWebGLBinding<"u",h=new Ou,x={},v=t.getContextAttributes(),y=null,_=null,T=[],M=[],m=new me,E=null,L=null,R=new En;R.viewport=new en;let D=new En;D.viewport=new en;let O=[R,D],B=new hc,C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ye=T[Q];return ye===void 0&&(ye=new Br,T[Q]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(Q){let ye=T[Q];return ye===void 0&&(ye=new Br,T[Q]=ye),ye.getGripSpace()},this.getHand=function(Q){let ye=T[Q];return ye===void 0&&(ye=new Br,T[Q]=ye),ye.getHandSpace()};function Z(Q){let ye=M.indexOf(Q.inputSource);if(ye===-1)return;let Pe=T[ye];Pe!==void 0&&(Pe.update(Q.inputSource,Q.frame,c||a),Pe.dispatchEvent({type:Q.type,data:Q.inputSource}))}function Y(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",ne);for(let Q=0;Q<T.length;Q++){let ye=M[Q];ye!==null&&(M[Q]=null,T[Q].disconnect(ye))}C=null,F=null,h.reset();for(let Q in x)delete x[Q];if(e.setRenderTarget(y),p=null,u=null,d=null,s=null,_=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(m.width,m.height,!1),L!==null){let Q=L.camera;Q.fov=L.fov,Q.zoom=L.zoom,Q.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",ne),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(m),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,Ye=null,_e=null;v.depth&&(_e=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=v.stencil?zi:Di,Ye=v.stencil?or:Ei);let Me={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Me),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new gn(u.textureWidth,u.textureHeight,{format:Ti,type:ni,depthTexture:new os(u.textureWidth,u.textureHeight,Ye,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Pe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Pe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new gn(p.framebufferWidth,p.framebufferHeight,{format:Ti,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ne(Q){for(let ye=0;ye<Q.removed.length;ye++){let Pe=Q.removed[ye],Ye=M.indexOf(Pe);Ye>=0&&(M[Ye]=null,T[Ye].disconnect(Pe))}for(let ye=0;ye<Q.added.length;ye++){let Pe=Q.added[ye],Ye=M.indexOf(Pe);if(Ye===-1){for(let Me=0;Me<T.length;Me++)if(Me>=M.length){M.push(Pe),Ye=Me;break}else if(M[Me]===null){M[Me]=Pe,Ye=Me;break}if(Ye===-1)break}let _e=T[Ye];_e&&_e.connect(Pe)}}function G(Q,ye){ye===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ye.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ye=Q.near,Pe=Q.far;h.texture!==null&&(h.depthNear>0&&(ye=h.depthNear),h.depthFar>0&&(Pe=h.depthFar)),B.near=D.near=R.near=ye,B.far=D.far=R.far=Pe,(C!==B.near||F!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),C=B.near,F=B.far),B.layers.mask=Q.layers.mask|6,R.layers.mask=B.layers.mask&-5,D.layers.mask=B.layers.mask&-3;let Ye=Q.parent,_e=B.cameras;G(B,Ye);for(let Me=0;Me<_e.length;Me++)G(_e[Me],Ye);B.projectionMatrix.copy(R.projectionMatrix),B.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&Q.isPerspectiveCamera&&(L={camera:Q,fov:Q.fov,zoom:Q.zoom}),te(Q,B,Ye)};function te(Q,ye,Pe){Pe===null?Q.matrix.copy(ye.matrixWorld):(Q.matrix.copy(Pe.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ye.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ye.projectionMatrix),Q.projectionMatrixInverse.copy(ye.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Fr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(B)},this.getCameraTexture=function(Q){return x[Q]};let ie=null;function ae(Q,ye){if(f=ye.getViewerPose(c||a),g=ye,f!==null){let Pe=f.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Ye=!1;Pe.length!==B.cameras.length&&(B.cameras.length=0,Ye=!0);for(let ve=0;ve<Pe.length;ve++){let $e=Pe[ve],Mt=null;if(p!==null)Mt=p.getViewport($e);else{let Le=d.getViewSubImage(u,$e);Mt=Le.viewport,ve===0&&(e.setRenderTargetTextures(_,Le.colorTexture,Le.depthStencilTexture),e.setRenderTarget(_))}let de=O[ve];de===void 0&&(de=new En,de.layers.enable(ve),de.viewport=new en,O[ve]=de),de.matrix.fromArray($e.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray($e.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),ve===0&&(B.matrix.copy(de.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ye===!0&&B.cameras.push(de)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=i.getBinding();let ve=d.getDepthInformation(Pe[0]);ve&&ve.isValid&&ve.texture&&h.init(ve,s.renderState)}if(_e&&_e.includes("camera-access")&&S){e.state.unbindTexture(),d=i.getBinding();for(let ve=0;ve<Pe.length;ve++){let $e=Pe[ve].camera;if($e){let Mt=x[$e];Mt||(Mt=new Za,x[$e]=Mt);let de=d.getCameraImage($e);Mt.sourceTexture=de}}}}for(let Pe=0;Pe<T.length;Pe++){let Ye=M[Pe],_e=T[Pe];Ye!==null&&_e!==void 0&&_e.update(Ye,ye,c||a)}ie&&ie(Q,ye),ye.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ye}),g=null}let Ie=new ap;Ie.setAnimationLoop(ae),this.setAnimationLoop=function(Q){ie=Q},this.dispose=function(){}}},ey=new Yt,gp=new Tt;gp.set(-1,0,0,0,1,0,0,0,1);function ty(n,e){function t(h,x){h.matrixAutoUpdate===!0&&h.updateMatrix(),x.value.copy(h.matrix)}function i(h,x){x.color.getRGB(h.fogColor.value,Eu(n)),x.isFog?(h.fogNear.value=x.near,h.fogFar.value=x.far):x.isFogExp2&&(h.fogDensity.value=x.density)}function s(h,x,v,y,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(h,x):x.isMeshLambertMaterial?(r(h,x),x.envMap&&(h.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(h,x),d(h,x)):x.isMeshPhongMaterial?(r(h,x),f(h,x),x.envMap&&(h.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(h,x),u(h,x),x.isMeshPhysicalMaterial&&p(h,x,_)):x.isMeshMatcapMaterial?(r(h,x),g(h,x)):x.isMeshDepthMaterial?r(h,x):x.isMeshDistanceMaterial?(r(h,x),S(h,x)):x.isMeshNormalMaterial?r(h,x):x.isLineBasicMaterial?(a(h,x),x.isLineDashedMaterial&&o(h,x)):x.isPointsMaterial?l(h,x,v,y):x.isSpriteMaterial?c(h,x):x.isShadowMaterial?(h.color.value.copy(x.color),h.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(h,x){h.opacity.value=x.opacity,x.color&&h.diffuse.value.copy(x.color),x.emissive&&h.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(h.map.value=x.map,t(x.map,h.mapTransform)),x.alphaMap&&(h.alphaMap.value=x.alphaMap,t(x.alphaMap,h.alphaMapTransform)),x.bumpMap&&(h.bumpMap.value=x.bumpMap,t(x.bumpMap,h.bumpMapTransform),h.bumpScale.value=x.bumpScale,x.side===In&&(h.bumpScale.value*=-1)),x.normalMap&&(h.normalMap.value=x.normalMap,t(x.normalMap,h.normalMapTransform),h.normalScale.value.copy(x.normalScale),x.side===In&&h.normalScale.value.negate()),x.displacementMap&&(h.displacementMap.value=x.displacementMap,t(x.displacementMap,h.displacementMapTransform),h.displacementScale.value=x.displacementScale,h.displacementBias.value=x.displacementBias),x.emissiveMap&&(h.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,h.emissiveMapTransform)),x.specularMap&&(h.specularMap.value=x.specularMap,t(x.specularMap,h.specularMapTransform)),x.alphaTest>0&&(h.alphaTest.value=x.alphaTest);let v=e.get(x),y=v.envMap,_=v.envMapRotation;y&&(h.envMap.value=y,h.envMapRotation.value.setFromMatrix4(ey.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(gp),h.reflectivity.value=x.reflectivity,h.ior.value=x.ior,h.refractionRatio.value=x.refractionRatio),x.lightMap&&(h.lightMap.value=x.lightMap,h.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,h.lightMapTransform)),x.aoMap&&(h.aoMap.value=x.aoMap,h.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,h.aoMapTransform))}function a(h,x){h.diffuse.value.copy(x.color),h.opacity.value=x.opacity,x.map&&(h.map.value=x.map,t(x.map,h.mapTransform))}function o(h,x){h.dashSize.value=x.dashSize,h.totalSize.value=x.dashSize+x.gapSize,h.scale.value=x.scale}function l(h,x,v,y){h.diffuse.value.copy(x.color),h.opacity.value=x.opacity,h.size.value=x.size*v,h.scale.value=y*.5,x.map&&(h.map.value=x.map,t(x.map,h.uvTransform)),x.alphaMap&&(h.alphaMap.value=x.alphaMap,t(x.alphaMap,h.alphaMapTransform)),x.alphaTest>0&&(h.alphaTest.value=x.alphaTest)}function c(h,x){h.diffuse.value.copy(x.color),h.opacity.value=x.opacity,h.rotation.value=x.rotation,x.map&&(h.map.value=x.map,t(x.map,h.mapTransform)),x.alphaMap&&(h.alphaMap.value=x.alphaMap,t(x.alphaMap,h.alphaMapTransform)),x.alphaTest>0&&(h.alphaTest.value=x.alphaTest)}function f(h,x){h.specular.value.copy(x.specular),h.shininess.value=Math.max(x.shininess,1e-4)}function d(h,x){x.gradientMap&&(h.gradientMap.value=x.gradientMap)}function u(h,x){h.metalness.value=x.metalness,x.metalnessMap&&(h.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,h.metalnessMapTransform)),h.roughness.value=x.roughness,x.roughnessMap&&(h.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,h.roughnessMapTransform)),x.envMap&&(h.envMapIntensity.value=x.envMapIntensity)}function p(h,x,v){h.ior.value=x.ior,x.diffuseRoughness>0&&(h.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),x.sheen>0&&(h.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),h.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(h.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,h.sheenColorMapTransform)),x.sheenRoughnessMap&&(h.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,h.sheenRoughnessMapTransform))),x.clearcoat>0&&(h.clearcoat.value=x.clearcoat,h.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(h.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,h.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(h.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===In&&h.clearcoatNormalScale.value.negate())),x.dispersion>0&&(h.dispersion.value=x.dispersion),x.retroreflectivity>0&&(h.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(h.iridescence.value=x.iridescence,h.iridescenceIOR.value=x.iridescenceIOR,h.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(h.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,h.iridescenceMapTransform)),x.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),x.transmission>0&&(h.transmission.value=x.transmission,h.transmissionSamplerMap.value=v.texture,h.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(h.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,h.transmissionMapTransform)),h.thickness.value=x.thickness,x.thicknessMap&&(h.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=x.attenuationDistance,h.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(h.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(h.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=x.specularIntensity,h.specularColor.value.copy(x.specularColor),x.specularColorMap&&(h.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,h.specularColorMapTransform)),x.specularIntensityMap&&(h.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,h.specularIntensityMapTransform))}function g(h,x){x.matcap&&(h.matcap.value=x.matcap)}function S(h,x){let v=e.get(x).light;h.referencePosition.value.setFromMatrixPosition(v.matrixWorld),h.nearDistance.value=v.shadow.camera.near,h.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ny(n,e,t,i){let s={},r={};function a(v,y){let _=y.program;i.uniformBlockBinding(v,_,s[v.id])}function o(v,y){let _=s[v.id];_===void 0&&(g(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",h));let T=y.program;i.updateUBOMapping(v,T);let M=e.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let y=n.createBuffer(),_=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,_,T),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(v){let y=s[v.id],_=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,m=_.length;M<m;M++){let E=_[M];if(Array.isArray(E))for(let L=0,R=E.length;L<R;L++)f(E[L],M,L,T);else f(E,M,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,y,_,T){if(u(v,y,_,T)===!0){let M=v.__offset,m=v.value;if(Array.isArray(m)){let E=0;for(let L=0;L<m.length;L++){let R=m[L],D=S(R,!0);d(R,v.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function d(v,y,_){typeof v=="number"||typeof v=="boolean"?y[_]=v:v.isMatrix3?(y[_]=v.elements[0],y[_+1]=v.elements[1],y[_+2]=v.elements[2],y[_+3]=0,y[_+4]=v.elements[3],y[_+5]=v.elements[4],y[_+6]=v.elements[5],y[_+7]=0,y[_+8]=v.elements[6],y[_+9]=v.elements[7],y[_+10]=v.elements[8],y[_+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-_),_):v.toArray(y,_)}function u(v,y,_,T){let M=v.value,m=y+"_"+_;if(Array.isArray(M)){T[m]===void 0&&(T[m]=[]);let E=T[m],L=!1;for(let R=0;R<M.length;R++)p(M[R],E,R)===!0&&(L=!0);return L}return p(M,T,m)}function p(v,y,_){if(y[_]===void 0)return typeof v=="number"||typeof v=="boolean"?y[_]=v:ArrayBuffer.isView(v)?y[_]=v.slice():y[_]=v.clone(),!0;{let T=y[_];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return y[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function g(v){let y=v.uniforms,_=0,T=16;for(let m=0,E=y.length;m<E;m++){let L=Array.isArray(y[m])?y[m]:[y[m]];for(let R=0,D=L.length;R<D;R++){let O=L[R],B=Array.isArray(O.value)?O.value:[O.value],C=Array.isArray(y[m])||Array.isArray(O.value),F=_;for(let Y=0,ne=B.length;Y<ne;Y++){let G=B[Y],te=S(G,C),ie=_%T,ae=ie%te.boundary,Ie=ie+ae;_+=ae,Ie!==0&&T-Ie<te.storage&&(_+=T-Ie),Y===0&&(F=_),_+=te.storage}let Z=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Z((_-F)/Float32Array.BYTES_PER_ELEMENT),O.__offset=F}}let M=_%T;return M>0&&(_+=T-M),v.__size=_,v.__cache={},this}function S(v,y){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):gt("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function h(v){let y=v.target;y.removeEventListener("dispose",h),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function x(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:x}}var iy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function sy(){return ki===null&&(ki=new Ga(iy,16,16,Is,yn),ki.name="DFG_LUT",ki.minFilter=Zn,ki.magFilter=Zn,ki.wrapS=Ii,ki.wrapT=Ii,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var nh=class{constructor(e={}){let{canvas:t=Ad(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=ni}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let S=p,h=new Set([_c,xc,gc]),x=new Set([ni,Ei,Qr,or,dc,pc]),v=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,m=[],E=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,O=null,B=null,C=null,F=null;this._outputColorSpace=un;let Z=0,Y=0,ne=null,G=-1,te=null,ie=new en,ae=new en,Ie=null,Q=new He(0),ye=0,Pe=t.width,Ye=t.height,_e=1,Me=null,qt=null,ve=new en(0,0,Pe,Ye),$e=new en(0,0,Pe,Ye),Mt=!1,de=new Ss,Le=new Vl,Ae=!1,We=!1,Oe=new Yt,wt=new H,ot=new en,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ft=!1;function zt(){return ne===null?_e:1}let K=i;function jt(b,N){return t.getContext(b,N)}let It,dt,xe,_t,et,st,I,w,se,Se,pe,Ue,ze,he,ue,Be,Ke,z,ce,Ee,De,Ge,Ve;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",At,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),K===null){let N="webgl2";if(K=jt(N,b),K===null)throw jt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pt()}catch(b){throw t.removeEventListener("webglcontextlost",At,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),yt("WebGLRenderer: "+b.message),b}function pt(){It=new m_(K),It.init(),De=new Kv(K,It),dt=new s_(K,It,e,De),xe=new Jv(K,It),dt.reversedDepthBuffer&&u&&xe.buffers.depth.setReversed(!0),B=K.createFramebuffer(),C=K.createFramebuffer(),F=K.createFramebuffer(),_t=new __(K),et=new Uv,st=new $v(K,It,xe,et,dt,De,_t),I=new p_(R),w=new x0(K),Ge=new n_(K,w),se=new g_(K,w,_t,Ge),Se=new y_(K,se,w,Ge,_t),z=new v_(K,dt,st),ue=new r_(et),pe=new Nv(R,I,It,dt,Ge,ue),Ue=new ty(R,et),ze=new Ov,he=new Vv(It),Ke=new t_(R,I,xe,Se,g,l),Be=new Zv(R,Se,dt),Ve=new ny(K,_t,dt,xe),ce=new i_(K,It,_t),Ee=new x_(K,It,_t),_t.programs=pe.programs,R.capabilities=dt,R.extensions=It,R.properties=et,R.renderLists=ze,R.shadowMap=Be,R.state=xe,R.info=_t}S!==ni&&(L=new S_(S,t.width,t.height,o,s,r));let Te=new Bu(R,K);this.xr=Te,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let b=It.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=It.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(b){b===void 0||b===_e||(_e=b,this.setSize(Pe,Ye,!1))},this.getSize=function(b){return b.set(Pe,Ye)},this.setSize=function(b,N,k=!0){if(Te.isPresenting){gt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=b,Ye=N,t.width=Math.floor(b*_e),t.height=Math.floor(N*_e),k===!0&&(t.style.width=b+"px",t.style.height=N+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(Pe*_e,Ye*_e).floor()},this.setDrawingBufferSize=function(b,N,k){Pe=b,Ye=N,_e=k,t.width=Math.floor(b*k),t.height=Math.floor(N*k),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(S===ni){yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ie)},this.getViewport=function(b){return b.copy(ve)},this.setViewport=function(b,N,k,q){b.isVector4?ve.set(b.x,b.y,b.z,b.w):ve.set(b,N,k,q),xe.viewport(ie.copy(ve).multiplyScalar(zt()).round())},this.getScissor=function(b){return b.copy($e)},this.setScissor=function(b,N,k,q){b.isVector4?$e.set(b.x,b.y,b.z,b.w):$e.set(b,N,k,q),xe.scissor(ae.copy($e).multiplyScalar(zt()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(b){xe.setScissorTest(Mt=b)},this.setOpaqueSort=function(b){Me=b},this.setTransparentSort=function(b){qt=b},this.getClearColor=function(b){return b.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,k=!0){let q=0;if(b){let J=!1;if(ne!==null){let we=ne.texture.format;J=h.has(we)}if(J){let we=ne.texture.type,Xe=x.has(we),Re=Ke.getClearColor(),ke=Ke.getClearAlpha(),Qe=Re.r,lt=Re.g,bt=Re.b;Xe?(v[0]=Qe,v[1]=lt,v[2]=bt,v[3]=ke,K.clearBufferuiv(K.COLOR,0,v)):(y[0]=Qe,y[1]=lt,y[2]=bt,y[3]=ke,K.clearBufferiv(K.COLOR,0,y))}else q|=K.COLOR_BUFFER_BIT}N&&(q|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(q|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&K.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),O=b},this.dispose=function(){t.removeEventListener("webglcontextlost",At,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),L!==null&&L.dispose(),Ke.dispose(),ze.dispose(),he.dispose(),st.dispose(),et.dispose(),I.dispose(),Se.dispose(),se.dispose(),Ge.dispose(),Ve.dispose(),pe.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",ma),Te.removeEventListener("sessionend",qo),Qi.stop()};function At(b){b.preventDefault(),Fa("WebGLRenderer: Context Lost."),D=!0}function it(){Fa("WebGLRenderer: Context Restored."),D=!1;let b=_t.autoReset,N=Be.enabled,k=Be.autoUpdate,q=Be.needsUpdate,J=Be.type;pt(),_t.autoReset=b,Be.enabled=N,Be.autoUpdate=k,Be.needsUpdate=q,Be.type=J}function Fe(b){yt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Rt(b){let N=b.target;N.removeEventListener("dispose",Rt),_n(N)}function _n(b){ei(b),et.remove(b)}function ei(b){let N=et.get(b).programs;N!==void 0&&(N.forEach(function(k){pe.releaseProgram(k)}),(b.isShaderMaterial||b.isNodeMaterial)&&pe.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,k,q,J,we){N===null&&(N=Dt);let Xe=J.isMesh&&J.matrixWorld.determinantAffine()<0,Re=X(b,N,k,q,J);xe.setMaterial(q,Xe);let ke=k.index,Qe=1;if(q.wireframe===!0){if(ke=se.getWireframeAttribute(k),ke===void 0)return;Qe=2}let lt=k.drawRange,bt=k.attributes.position,nt=lt.start*Qe,$=(lt.start+lt.count)*Qe;we!==null&&(nt=Math.max(nt,we.start*Qe),$=Math.min($,(we.start+we.count)*Qe)),ke!==null?(nt=Math.max(nt,0),$=Math.min($,ke.count)):bt!=null&&(nt=Math.max(nt,0),$=Math.min($,bt.count));let re=$-nt;if(re<0||re===1/0)return;Ge.setup(J,q,Re,k,ke);let le,Ce=ce;if(ke!==null&&(le=w.get(ke),Ce=Ee,Ce.setIndex(le)),J.isMesh)q.wireframe===!0?(xe.setLineWidth(q.wireframeLinewidth*zt()),Ce.setMode(K.LINES)):Ce.setMode(K.TRIANGLES);else if(J.isLine){let Ze=q.linewidth;Ze===void 0&&(Ze=1),xe.setLineWidth(Ze*zt()),J.isLineSegments?Ce.setMode(K.LINES):J.isLineLoop?Ce.setMode(K.LINE_LOOP):Ce.setMode(K.LINE_STRIP)}else J.isPoints?Ce.setMode(K.POINTS):J.isSprite&&Ce.setMode(K.TRIANGLES);if(J.isBatchedMesh)if(It.get("WEBGL_multi_draw"))Ce.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ze=J._multiDrawStarts,ge=J._multiDrawCounts,rt=J._multiDrawCount,Je=ke?w.get(ke).bytesPerElement:1,Ct=et.get(q).currentProgram.getUniforms();for(let Gt=0;Gt<rt;Gt++)Ct.setValue(K,"_gl_DrawID",Gt),Ce.render(Ze[Gt]/Je,ge[Gt])}else if(J.isInstancedMesh)Ce.renderInstances(nt,re,J.count);else if(k.isInstancedBufferGeometry){let Ze=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,ge=Math.min(k.instanceCount,Ze);Ce.renderInstances(nt,re,ge)}else Ce.render(nt,re)};function pa(b,N,k,q){O!==null&&b.isNodeMaterial&&O.setObject(q,b),Ae===!0&&ue.setState(b,k,!1),b.transparent===!0&&b.side===Vt&&b.forceSinglePass===!1?(b.side=In,b.needsUpdate=!0,U(b,N,q),b.side=Rs,b.needsUpdate=!0,U(b,N,q),b.side=Vt):U(b,N,q)}this.compile=function(b,N,k=null){k===null&&(k=b),O!==null&&O.renderStart(b,N,k),M=he.get(k),M.init(N),E.push(M),k.traverseVisible(function(J){J.isLight&&J.layers.test(N.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),b!==k&&b.traverseVisible(function(J){J.isLight&&J.layers.test(N.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),We=this.localClippingEnabled,Ae=ue.init(this.clippingPlanes,We),Ae===!0&&ue.setGlobalState(this.clippingPlanes,N),O!==null&&Be.render(M.state.shadowsArray,k,N);let q=new Set;return b.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let we=J.material;if(we)if(Array.isArray(we))for(let Xe=0;Xe<we.length;Xe++){let Re=we[Xe];pa(Re,k,N,J),q.add(Re)}else pa(we,k,N,J),q.add(we)}),M=E.pop(),O!==null&&O.renderEnd(),q},this.compileAsync=function(b,N,k=null){let q=this.compile(b,N,k);return new Promise(J=>{function we(){if(q.forEach(function(Xe){let ke=et.get(Xe).currentProgram;(ke===void 0||ke.isReady())&&q.delete(Xe)}),q.size===0){J(b);return}setTimeout(we,10)}It.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let mi=null;function Xo(b){mi&&mi(b)}function ma(){Qi.stop()}function qo(){Qi.start()}let Qi=new ap;Qi.setAnimationLoop(Xo),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(b){mi=b,Te.setAnimationLoop(b),b===null?Qi.stop():Qi.start()},Te.addEventListener("sessionstart",ma),Te.addEventListener("sessionend",qo),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(b,N);let k=Te.enabled===!0&&Te.isPresenting===!0,q=L!==null&&(ne===null||k)&&L.begin(R,ne);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(N),N=Te.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,N,ne),M=he.get(b,E.length),M.init(N),M.state.textureUnits=st.getTextureUnits(),E.push(M),Oe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Le.setFromArrayCamera(N):de.setFromProjectionMatrix(Oe,fi,N.reversedDepth),We=this.localClippingEnabled,Ae=ue.init(this.clippingPlanes,We),T=ze.get(b,m.length),T.init(),m.push(T),this.info.render.frame++,Te.enabled===!0&&Te.isPresenting===!0){let Xe=R.xr.getDepthSensingMesh();Xe!==null&&fr(Xe,N,-1/0,R.sortObjects)}fr(b,N,0,R.sortObjects),T.finish(),O!==null&&O.updateLights(M.state.lightsArray),R.sortObjects===!0&&T.sort(Me,qt),Ft=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,Ft&&Ke.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&ue.beginShadows();let J=M.state.shadowsArray;if(Be.render(J,b,N),Ae===!0&&ue.endShadows(),(q&&L.hasRenderPass())===!1){let Xe=T.opaque,Re=T.transmissive;if(M.setupLights(),N.isArrayCamera){let ke=N.cameras;if(Re.length>0)for(let Qe=0,lt=ke.length;Qe<lt;Qe++){let bt=ke[Qe];Yo(Xe,Re,b,bt)}Ft&&Ke.render(b);for(let Qe=0,lt=ke.length;Qe<lt;Qe++){let bt=ke[Qe];ga(T,b,bt,bt.viewport)}}else Re.length>0&&Yo(Xe,Re,b,N),Ft&&Ke.render(b),ga(T,b,N)}ne!==null&&Y===0&&(st.updateMultisampleRenderTarget(ne),st.updateRenderTargetMipmap(ne)),q&&L.end(R),b.isScene===!0&&b.onAfterRender(R,b,N),Ge.resetDefaultState(),G=-1,te=null,E.pop(),E.length>0?(M=E[E.length-1],st.setTextureUnits(M.state.textureUnits),Ae===!0&&ue.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,O!==null&&O.renderEnd()};function fr(b,N,k,q){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)k=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)M.pushLight(b),b.castShadow&&M.pushShadow(b);else if(b.isSprite){let Xe=N.isArrayCamera?Le:de;if(!b.frustumCulled||b.intersectsFrustum(Xe)){q&&ot.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Oe);let Re=Se.update(b),ke=b.material;ke.visible&&T.push(b,Re,ke,k,ot.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){let Xe=N.isArrayCamera?Le:de;if(!b.frustumCulled||b.intersectsFrustum(Xe)){let Re=Se.update(b),ke=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ot.copy(b.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),ot.copy(Re.boundingSphere.center)),ot.applyMatrix4(b.matrixWorld).applyMatrix4(Oe)),Array.isArray(ke)){let Qe=Re.groups;for(let lt=0,bt=Qe.length;lt<bt;lt++){let nt=Qe[lt],$=ke[nt.materialIndex];$&&$.visible&&T.push(b,Re,$,k,ot.z,nt,N)}}else ke.visible&&T.push(b,Re,ke,k,ot.z,null,N)}}}let we=b.children;for(let Xe=0,Re=we.length;Xe<Re;Xe++)fr(we[Xe],N,k,q)}function ga(b,N,k,q){let{opaque:J,transmissive:we,transparent:Xe}=b;M.setupLightsView(k),Ae===!0&&ue.setGlobalState(R.clippingPlanes,k),q&&xe.viewport(ie.copy(q)),J.length>0&&dr(J,N,k),we.length>0&&dr(we,N,k),Xe.length>0&&dr(Xe,N,k),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Yo(b,N,k,q){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[q.id]===void 0){let nt=It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[q.id]=new gn(1,1,{generateMipmaps:!0,type:nt?yn:ni,minFilter:ar,samples:Math.max(4,dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Nt.workingColorSpace})}let we=M.state.transmissionRenderTarget[q.id],Xe=q.viewport||ie;we.setSize(Xe.z*R.transmissionResolutionScale,Xe.w*R.transmissionResolutionScale);let Re=R.getRenderTarget(),ke=R.getActiveCubeFace(),Qe=R.getActiveMipmapLevel();R.setRenderTarget(we),R.getClearColor(Q),ye=R.getClearAlpha(),ye<1&&R.setClearColor(16777215,.5),R.clear(),Ft&&Ke.render(k);let lt=R.toneMapping;R.toneMapping=Hi;let bt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),M.setupLightsView(q),Ae===!0&&ue.setGlobalState(R.clippingPlanes,q),dr(b,k,q),st.updateMultisampleRenderTarget(we),st.updateRenderTargetMipmap(we),It.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let $=0,re=N.length;$<re;$++){let le=N[$],{object:Ce,geometry:Ze,material:ge,group:rt}=le;if(ge.side===Vt&&Ce.layers.test(q.layers)){let Je=ge.side;ge.side=In,ge.needsUpdate=!0,A(Ce,k,q,Ze,ge,rt),ge.side=Je,ge.needsUpdate=!0,nt=!0}}nt===!0&&(st.updateMultisampleRenderTarget(we),st.updateRenderTargetMipmap(we))}R.setRenderTarget(Re,ke,Qe),R.setClearColor(Q,ye),bt!==void 0&&(q.viewport=bt),R.toneMapping=lt}function dr(b,N,k){let q=N.isScene===!0?N.overrideMaterial:null;for(let J=0,we=b.length;J<we;J++){let Xe=b[J],{object:Re,geometry:ke,group:Qe}=Xe,lt=Xe.material;lt.allowOverride===!0&&q!==null&&(lt=q),Re.layers.test(k.layers)&&A(Re,N,k,ke,lt,Qe)}}function A(b,N,k,q,J,we){O!==null&&J.isNodeMaterial&&O.setObject(b,J),b.onBeforeRender(R,N,k,q,J,we),b.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),J.onBeforeRender(R,N,k,q,b,we),J.transparent===!0&&J.side===Vt&&J.forceSinglePass===!1?(J.side=In,J.needsUpdate=!0,R.renderBufferDirect(k,N,q,J,b,we),J.side=Rs,J.needsUpdate=!0,R.renderBufferDirect(k,N,q,J,b,we),J.side=Vt):R.renderBufferDirect(k,N,q,J,b,we),b.onAfterRender(R,N,k,q,J,we)}function P(b){let N=0;for(let k of b)k.texture!==null&&N++;return N}function U(b,N,k){N.isScene!==!0&&(N=Dt);let q=et.get(b),J=M.state.lights,we=M.state.shadowsArray,Xe=J.state.version,Re=pe.getParameters(b,J.state,we,N,k,M.state.lightProbeGridArray),ke=pe.getProgramCacheKey(Re),Qe=q.programs;q.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,q.fog=N.fog;let lt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;q.envMap=I.get(b.envMap||q.environment,lt),q.envMapRotation=q.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Qe===void 0&&(b.addEventListener("dispose",Rt),Qe=new Map,q.programs=Qe,q.programVariants=new Map);let bt=Qe.get(ke);if(bt!==void 0){if(q.currentProgram===bt&&q.lightsStateVersion===Xe)return W(b,Re),bt}else Re.uniforms=pe.getUniforms(b),O!==null&&b.isNodeMaterial&&O.build(b,k,Re),b.onBeforeCompile(Re,R),bt=pe.acquireProgram(Re,ke),Qe.set(ke,bt),q.uniforms=Re.uniforms;let nt=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(nt.clippingPlanes=ue.uniform),W(b,Re),q.needsLights=j(b),q.lightsStateVersion=Xe,q.needsLights&&(nt.ambientLightColor.value=J.state.ambient,nt.sunLights.value=J.state.sun,nt.sunLightShadows.value=J.state.sunShadow,nt.directionalLights.value=J.state.directional,nt.directionalLightShadows.value=J.state.directionalShadow,nt.spotLights.value=J.state.spot,nt.spotLightShadows.value=J.state.spotShadow,nt.rectAreaLights.value=J.state.rectArea,nt.ltc_1.value=J.state.rectAreaLTC1,nt.ltc_2.value=J.state.rectAreaLTC2,nt.pointLights.value=J.state.point,nt.pointLightShadows.value=J.state.pointShadow,nt.hemisphereLights.value=J.state.hemi,nt.sunShadowMatrix.value=J.state.sunShadowMatrix,nt.sunShadowCascade.value=J.state.sunShadowCascade,nt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,nt.spotLightMatrix.value=J.state.spotLightMatrix,nt.spotLightMap.value=J.state.spotLightMap,nt.pointShadowMatrix.value=J.state.pointShadowMatrix),q.numLightProbeGrids=P(M.state.lightProbeGridArray),q.currentProgram=bt,q.uniformsList=null,bt}function V(b,N,k,q,J){let we=et.get(b),Xe=we.currentProgram.id+","+q+","+J,Re=we.programVariants.get(Xe);return Re===void 0?(Re=U(b,N,k),we.programVariants.set(Xe,Re)):(we.currentProgram=Re,we.uniformsList=null,we.outputColorSpace=q,we.toneMapping=J),Re}function ee(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=jr.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function W(b,N){let k=et.get(b);k.outputColorSpace=N.outputColorSpace,k.batching=N.batching,k.batchingColor=N.batchingColor,k.instancing=N.instancing,k.instancingColor=N.instancingColor,k.instancingMorph=N.instancingMorph,k.skinning=N.skinning,k.morphTargets=N.morphTargets,k.morphNormals=N.morphNormals,k.morphColors=N.morphColors,k.morphTargetsCount=N.morphTargetsCount,k.numClippingPlanes=N.numClippingPlanes,k.numIntersection=N.numClipIntersection,k.vertexAlphas=N.vertexAlphas,k.vertexTangents=N.vertexTangents,k.toneMapping=N.toneMapping}function X(b,N,k,q,J){N.isScene!==!0&&(N=Dt),st.resetTextureUnits();let we=N.fog,Xe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?N.environment:null,Re=ne===null?R.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Nt.workingColorSpace,ke=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Qe=I.get(q.envMap||Xe,ke),lt=q.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,bt=!!k.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),nt=!!k.morphAttributes.position,$=!!k.morphAttributes.normal,re=!!k.morphAttributes.color,le=Hi;q.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(le=R.toneMapping);let Ce=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ze=Ce!==void 0?Ce.length:0,ge=et.get(q),rt=M.state.lights;if(Ae===!0&&(We===!0||b!==te)){let vt=b===te&&q.id===G;ue.setState(q,b,vt)}let Je=!1,Ct=!1;q.version===ge.__version?ge.needsLights&&ge.lightsStateVersion!==rt.state.version||J.isBatchedMesh&&ge.batching===!1||!J.isBatchedMesh&&ge.batching===!0||J.isBatchedMesh&&ge.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&ge.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&ge.instancing===!1||!J.isInstancedMesh&&ge.instancing===!0||J.isSkinnedMesh&&ge.skinning===!1||!J.isSkinnedMesh&&ge.skinning===!0||J.isInstancedMesh&&ge.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ge.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ge.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ge.instancingMorph===!1&&J.morphTexture!==null||ge.envMap!==Qe||q.fog===!0&&ge.fog!==we||ge.numClippingPlanes!==void 0&&(ge.numClippingPlanes!==ue.numPlanes||ge.numIntersection!==ue.numIntersection)||ge.vertexAlphas!==lt||ge.vertexTangents!==bt||ge.morphTargets!==nt||ge.morphNormals!==$||ge.morphColors!==re||ge.morphTargetsCount!==Ze||ge.numLightProbeGrids!==P(M.state.lightProbeGridArray)?Je=!0:(ge.outputColorSpace!==Re||ge.toneMapping!==le)&&(Ct=!0):(Je=!0,ge.__version=q.version);let Gt=ge.currentProgram;(Je===!0||Ct===!0)&&(Gt=Ct===!0?V(q,N,J,Re,le):U(q,N,J),O&&q.isNodeMaterial&&O.onUpdateProgram(q,Gt,ge));let sn=!1,Mn=!1,Dn=!1,je=Gt.getUniforms(),mt=ge.uniforms;if(xe.useProgram(Gt.program)&&(sn=!0,Mn=!0,Dn=!0),q.id!==G&&(G=q.id,Mn=!0),sn||te!==b){xe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),je.setValue(K,"projectionMatrix",b.projectionMatrix),je.setValue(K,"viewMatrix",b.matrixWorldInverse);let ut=je.map.cameraPosition;ut!==void 0&&ut.setValue(K,wt.setFromMatrixPosition(b.matrixWorld)),dt.logarithmicDepthBuffer&&je.setValue(K,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&je.setValue(K,"isOrthographic",b.isOrthographicCamera===!0),te!==b&&(te=b,Mn=!0,Dn=!0)}if(ge.needsLights&&(rt.state.sunShadowMap.length>0&&je.setValue(K,"sunShadowMap",rt.state.sunShadowMap,st),rt.state.directionalShadowMap.length>0&&je.setValue(K,"directionalShadowMap",rt.state.directionalShadowMap,st),rt.state.spotShadowMap.length>0&&je.setValue(K,"spotShadowMap",rt.state.spotShadowMap,st),rt.state.pointShadowMap.length>0&&je.setValue(K,"pointShadowMap",rt.state.pointShadowMap,st)),J.isSkinnedMesh){je.setOptional(K,J,"bindMatrix"),je.setOptional(K,J,"bindMatrixInverse");let vt=J.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),je.setValue(K,"boneTexture",vt.boneTexture,st))}J.isBatchedMesh&&(je.setOptional(K,J,"batchingTexture"),je.setValue(K,"batchingTexture",J._matricesTexture,st),je.setOptional(K,J,"batchingIdTexture"),je.setValue(K,"batchingIdTexture",J._indirectTexture,st),je.setOptional(K,J,"batchingColorTexture"),J._colorsTexture!==null&&je.setValue(K,"batchingColorTexture",J._colorsTexture,st));let Kt=k.morphAttributes;if((Kt.position!==void 0||Kt.normal!==void 0||Kt.color!==void 0)&&z.update(J,k,Gt),(Mn||ge.receiveShadow!==J.receiveShadow)&&(ge.receiveShadow=J.receiveShadow,je.setValue(K,"receiveShadow",J.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&N.environment!==null&&(mt.envMapIntensity.value=N.environmentIntensity),mt.dfgLUT!==void 0&&(mt.dfgLUT.value=sy()),Mn){if(je.setValue(K,"toneMappingExposure",R.toneMappingExposure),ge.needsLights&&oe(mt,Dn),we&&q.fog===!0&&Ue.refreshFogUniforms(mt,we),Ue.refreshMaterialUniforms(mt,q,_e,Ye,M.state.transmissionRenderTarget[b.id]),ge.needsLights&&ge.numLightProbeGrids>0){let vt=_,ut=0;for(let hn of M.state.lightProbeGridArray)hn.texture!==null&&(vt.textures[ut]=hn.texture,vt.min[ut]=hn.boundingBox.min,vt.max[ut]=hn.boundingBox.max,vt.resolution[ut]=hn.resolution,vt.intensity[ut]=hn.intensity,ut++);for(let hn in vt)vt[hn].length=ut;mt.probesSH.value=vt.textures,mt.probesMin.value=vt.min,mt.probesMax.value=vt.max,mt.probesResolution.value=vt.resolution,mt.probesIntensity.value=vt.intensity}jr.upload(K,ee(ge),mt,st)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(jr.upload(K,ee(ge),mt,st),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&je.setValue(K,"center",J.center),je.setValue(K,"modelViewMatrix",J.modelViewMatrix),je.setValue(K,"normalMatrix",J.normalMatrix),je.setValue(K,"modelMatrix",J.matrixWorld),q.uniformsGroups!==void 0){let vt=q.uniformsGroups;for(let ut=0,hn=vt.length;ut<hn;ut++){let Sn=vt[ut];Ve.update(Sn,Gt),Ve.bind(Sn,Gt)}}return Gt}function oe(b,N){b.ambientLightColor.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function j(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(b,N,k){let q=et.get(b);q.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),et.get(b.texture).__webglTexture=N,et.get(b.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:k,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){let k=et.get(b);k.__webglFramebuffer=N,k.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,k=0){ne=b,Z=N,Y=k;let q=null,J=!1,we=!1;if(b){let Re=et.get(b);if(Re.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(K.FRAMEBUFFER,Re.__webglFramebuffer),ie.copy(b.viewport),ae.copy(b.scissor),Ie=b.scissorTest,xe.viewport(ie),xe.scissor(ae),xe.setScissorTest(Ie),G=-1;return}else if(Re.__webglFramebuffer===void 0)st.setupRenderTarget(b);else if(Re.__hasExternalTextures)st.rebindTextures(b,et.get(b.texture).__webglTexture,et.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let lt=b.depthTexture;if(Re.__boundDepthTexture!==lt){if(lt!==null&&et.has(lt)&&(b.width!==lt.image.width||b.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(b)}}let ke=b.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(we=!0);let Qe=et.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Qe[N])?q=Qe[N][k]:q=Qe[N],J=!0):b.samples>0&&st.useMultisampledRTT(b)===!1?q=et.get(b).__webglMultisampledFramebuffer:Array.isArray(Qe)?q=Qe[k]:q=Qe,ie.copy(b.viewport),ae.copy(b.scissor),Ie=b.scissorTest}else ie.copy(ve).multiplyScalar(_e).round(),ae.copy($e).multiplyScalar(_e).round(),Ie=Mt;if(k!==0&&(q=B),xe.bindFramebuffer(K.FRAMEBUFFER,q)&&xe.drawBuffers(b,q),xe.viewport(ie),xe.scissor(ae),xe.setScissorTest(Ie),J){let Re=et.get(b.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+N,Re.__webglTexture,k)}else if(we){let Re=N;for(let ke=0;ke<b.textures.length;ke++){let Qe=et.get(b.textures[ke]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+ke,Qe.__webglTexture,k,Re)}}else if(b!==null&&k!==0){let Re=et.get(b.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Re.__webglTexture,k)}G=-1};function fe(b){let N=et.get(b);return(N.__readFormat!==b.format||N.__readType!==b.type)&&(N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=dt.textureFormatReadable(b.format),N.__typeReadable=dt.textureTypeReadable(b.type)),N}this.readRenderTargetPixels=function(b,N,k,q,J,we,Xe,Re=0){if(!(b&&b.isWebGLRenderTarget)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=et.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Xe!==void 0&&(ke=ke[Xe]),Array.isArray(ke)&&(ke=ke[0]),ke){let Qe=xe.getBoundFramebuffer(K.READ_FRAMEBUFFER);xe.bindFramebuffer(K.READ_FRAMEBUFFER,ke);try{let lt=b.textures[Re],bt=lt.format,nt=lt.type;b.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Re);let $=fe(lt);if($.__formatReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($.__typeReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-q&&k>=0&&k<=b.height-J&&K.readPixels(N,k,q,J,De.convert(bt),De.convert(nt),we)}finally{xe.bindFramebuffer(K.READ_FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(b,N,k,q,J,we,Xe,Re=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=et.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Xe!==void 0&&(ke=ke[Xe]),Array.isArray(ke)&&(ke=ke[0]),ke)if(N>=0&&N<=b.width-q&&k>=0&&k<=b.height-J){let Qe=xe.getBoundFramebuffer(K.READ_FRAMEBUFFER);xe.bindFramebuffer(K.READ_FRAMEBUFFER,ke);let lt=b.textures[Re],bt=lt.format,nt=lt.type;b.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Re);let $=fe(lt);if($.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,re),K.bufferData(K.PIXEL_PACK_BUFFER,we.byteLength,K.STREAM_READ),K.readPixels(N,k,q,J,De.convert(bt),De.convert(nt),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(K.READ_FRAMEBUFFER,Qe);let le=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await Cd(K,le,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,re),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,we),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(re),K.deleteSync(le),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,k=0){let q=Math.pow(2,-k),J=Math.floor(b.image.width*q),we=Math.floor(b.image.height*q),Xe=N!==null?N.x:0,Re=N!==null?N.y:0;st.setTexture2D(b,0),xe.activeTexture(K.TEXTURE0),K.copyTexSubImage2D(K.TEXTURE_2D,k,0,0,Xe,Re,J,we),xe.unbindTexture()},this.copyTextureToTexture=function(b,N,k=null,q=null,J=0,we=0){let Xe,Re,ke,Qe,lt,bt,nt,$,re,le=b.isCompressedTexture?b.mipmaps[we]:b.image;if(k!==null)Xe=k.max.x-k.min.x,Re=k.max.y-k.min.y,ke=k.isBox3?k.max.z-k.min.z:1,Qe=k.min.x,lt=k.min.y,bt=k.isBox3?k.min.z:0;else{let je=Math.pow(2,-J);Xe=Math.floor(b.width*je),Re=Math.floor(b.height*je),b.isDataArrayTexture?ke=le.depth:b.isData3DTexture?ke=Math.floor(le.depth*je):ke=1,Qe=0,lt=0,bt=0}q!==null?(nt=q.x,$=q.y,re=q.z):(nt=0,$=0,re=0);let Ce=De.convert(N.format),Ze=De.convert(N.type),ge;N.isData3DTexture?(st.setTexture3D(N,0),ge=K.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(st.setTexture2DArray(N,0),ge=K.TEXTURE_2D_ARRAY):(st.setTexture2D(N,0),ge=K.TEXTURE_2D),xe.activeTexture(K.TEXTURE0),xe.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,N.flipY),xe.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),xe.pixelStorei(K.UNPACK_ALIGNMENT,N.unpackAlignment);let rt=xe.getParameter(K.UNPACK_ROW_LENGTH),Je=xe.getParameter(K.UNPACK_IMAGE_HEIGHT),Ct=xe.getParameter(K.UNPACK_SKIP_PIXELS),Gt=xe.getParameter(K.UNPACK_SKIP_ROWS),sn=xe.getParameter(K.UNPACK_SKIP_IMAGES);xe.pixelStorei(K.UNPACK_ROW_LENGTH,le.width),xe.pixelStorei(K.UNPACK_IMAGE_HEIGHT,le.height),xe.pixelStorei(K.UNPACK_SKIP_PIXELS,Qe),xe.pixelStorei(K.UNPACK_SKIP_ROWS,lt),xe.pixelStorei(K.UNPACK_SKIP_IMAGES,bt);let Mn=b.isDataArrayTexture||b.isData3DTexture,Dn=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){let je=et.get(b),mt=et.get(N),Kt=et.get(je.__renderTarget),vt=et.get(mt.__renderTarget);xe.bindFramebuffer(K.READ_FRAMEBUFFER,Kt.__webglFramebuffer),xe.bindFramebuffer(K.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let ut=0;ut<ke;ut++)Mn&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,et.get(b).__webglTexture,J,bt+ut),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,et.get(N).__webglTexture,we,re+ut)),K.blitFramebuffer(Qe,lt,Qe+Xe,lt+Re,nt,$,nt+Xe,$+Re,K.DEPTH_BUFFER_BIT,K.NEAREST);xe.bindFramebuffer(K.READ_FRAMEBUFFER,null),xe.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(J!==0||b.isRenderTargetTexture||et.has(b)){let je=et.get(b),mt=et.get(N);xe.bindFramebuffer(K.READ_FRAMEBUFFER,C),xe.bindFramebuffer(K.DRAW_FRAMEBUFFER,F);for(let Kt=0;Kt<ke;Kt++)Mn?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,je.__webglTexture,J,bt+Kt):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,je.__webglTexture,J),Dn?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,mt.__webglTexture,we,re+Kt):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,mt.__webglTexture,we),J!==0?K.blitFramebuffer(Qe,lt,Qe+Xe,lt+Re,nt,$,nt+Xe,$+Re,K.COLOR_BUFFER_BIT,K.NEAREST):Dn?K.copyTexSubImage3D(ge,we,nt,$,re+Kt,Qe,lt,Xe,Re):K.copyTexSubImage2D(ge,we,nt,$,Qe,lt,Xe,Re);xe.bindFramebuffer(K.READ_FRAMEBUFFER,null),xe.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Dn?b.isDataTexture||b.isData3DTexture?K.texSubImage3D(ge,we,nt,$,re,Xe,Re,ke,Ce,Ze,le.data):N.isCompressedArrayTexture?K.compressedTexSubImage3D(ge,we,nt,$,re,le.width,le.height,ke,Ce,le.data):K.texSubImage3D(ge,we,nt,$,re,Xe,Re,ke,Ce,Ze,le):b.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,we,nt,$,Xe,Re,Ce,Ze,le.data):b.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,we,nt,$,le.width,le.height,Ce,le.data):K.texSubImage2D(K.TEXTURE_2D,we,nt,$,Xe,Re,Ce,Ze,le);xe.pixelStorei(K.UNPACK_ROW_LENGTH,rt),xe.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Je),xe.pixelStorei(K.UNPACK_SKIP_PIXELS,Ct),xe.pixelStorei(K.UNPACK_SKIP_ROWS,Gt),xe.pixelStorei(K.UNPACK_SKIP_IMAGES,sn),we===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&K.generateMipmap(ge),xe.unbindTexture()},this.initRenderTarget=function(b){et.get(b).__webglFramebuffer===void 0&&st.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?st.setTextureCube(b,0):b.isData3DTexture?st.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?st.setTexture2DArray(b,0):st.setTexture2D(b,0),xe.unbindTexture()},this.resetState=function(){Z=0,Y=0,ne=null,xe.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}};var ia={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var li=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ry=new nr(-1,1,1,-1,0,1),Hu=class extends Ut{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}},ay=new Hu,Ps=class{constructor(e){this._mesh=new tt(ay,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ry)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var sa=class extends li{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof tn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ps.clone(e.uniforms),this.material=new tn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ps(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Co=class extends li{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},rh=class extends li{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ra=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new me);this._width=i.width,this._height=i.height,t=new gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new sa(ia),this.copyPass.material.blending=hs,this.timer=new lo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Co!==void 0&&(a instanceof Co?i=!0:a instanceof rh&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var aa=class extends li{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new He}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var xp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new He(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ls=class n extends li{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new me(e.x,e.y):new me(256,256),this.clearColor=new He(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new gn(r,a,{type:yn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let d=new gn(r,a,{type:yn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new gn(r,a,{type:yn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=xp;this.highPassUniforms=ps.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new me(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ps.clone(ia.uniforms),this.blendMaterial=new tn({uniforms:this.copyUniforms,vertexShader:ia.vertexShader,fragmentShader:ia.fragmentShader,premultipliedAlpha:!0,blending:An,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new He,this._oldClearAlpha=1,this._basic=new St,this._fsQuad=new Ps(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new me(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new tn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new me(.5,.5)},direction:{value:new me(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};Ls.BlurDirectionX=new me(1,0);Ls.BlurDirectionY=new me(0,1);var Io={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ah=class extends li{constructor(){super(),this.isOutputPass=!0,this.uniforms=ps.clone(Io.uniforms),this.material=new Yr({name:Io.name,uniforms:this.uniforms,vertexShader:Io.vertexShader,fragmentShader:Io.fragmentShader}),this._fsQuad=new Ps(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Nt.getTransfer(this._outputColorSpace)===Zt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===co?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ho?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===uo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===fo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===mo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===rr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===po&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function kt(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ut;l.morphTargetsRelative=o;let c=0;for(let f=0;f<n.length;++f){let d=n[f],u=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,f),c+=g}}if(t){let f=0,d=[];for(let u=0;u<n.length;++u){let p=n[u].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+f);f+=n[u].attributes.position.count}l.setIndex(d)}for(let f in r){let d=_p(r[f]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,d)}for(let f in a){let d=a[f][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<d;++u){let p=[];for(let S=0;S<a[f].length;++S)p.push(a[f][S][u]);let g=_p(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}}return l}function _p(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let f=n[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=f.isInterleavedBufferAttribute?Kn:f.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}let a=new e(r),o=new an(a,t,i),l=0;for(let c=0;c<n.length;++c){let f=n[c];if(f.isInterleavedBufferAttribute){let d=l/t;for(let u=0,p=f.count;u<p;u++)for(let g=0;g<t;g++){let S=f.getComponent(u,g);o.setComponent(u+d,g,S)}}else a.set(f.array,l);l+=f.count*t}return s!==void 0&&(o.gpuType=s),o}var Mp=new Float64Array(1),vp=new Int32Array(Mp.buffer);function oh(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t=n.getIndex(),i=Object.values(n.attributes),s=0;for(let M of i)s+=M.itemSize;let r=i.length>0?i[0].count:0,a=t?t.count:r,o=e*.5,l=Math.pow(10,Math.log10(1/e)),c=o*l,f=new Float64Array(r*s),d=0;for(let M of i){let m=M.itemSize;for(let E=0;E<r;E++)for(let L=0;L<m;L++){let R=Math.trunc(M.getComponent(E,L)*l+c)+0;f[E*s+d+L]=R===R?R:.5}d+=m}let u=1;for(;u<r*2;)u<<=1;let p=u-1,g=new Uint32Array(u).fill(4294967295),S=new Uint32Array(r).fill(4294967295),h=new Uint32Array(r),x=new Uint32Array(a),v=0;for(let M=0;M<a;M++){let m=t?t.getX(M):M,E=S[m];if(E===4294967295){let L=m*s,R=-2128831035;for(let O=0;O<s;O++)Mp[0]=f[L+O],R^=vp[0]^vp[1],R=Math.imul(R,2654435761),R^=R>>>16;R=Math.imul(R,2246822507),R^=R>>>13,R=Math.imul(R,3266489909),R^=R>>>16;let D=R&p;for(;;){let O=g[D];if(O===4294967295){h[v]=m,E=v++,g[D]=m;break}let B=O*s,C=!0;for(let F=0;F<s;F++)if(f[B+F]!==f[L+F]){C=!1;break}if(C){E=S[O];break}D=D+1&p}S[m]=E}x[M]=E}let y=h.subarray(0,v),_=new Map,T=n.clone();for(let M in n.attributes)T.setAttribute(M,yp(n.attributes[M],y,_));for(let M in n.morphAttributes)T.morphAttributes[M]=n.morphAttributes[M].map(m=>yp(m,y,_));return T.setIndex(v>65535?new $s(x.buffer,1):new Js(x,1)),T}function yp(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,a=i?t.get(s):void 0;if(a===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let f=0;f<r;f++)l[c*r+f]=s.array[e[c]*r+f];a=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),a.setUsage(s.usage),i&&t.set(s,a)}let o=i?new n.constructor(a,n.itemSize,n.offset,n.normalized):a;return o.name=n.name,i||(o.gpuType=n.gpuType),o}var ln="#05060a",ht=Math.PI*2,pi={melee:{c:"#ff2a55",d:"#8c1030",l:"#ff8fa6"},gun:{c:"#14c4f5",d:"#0a5b86",l:"#a6f1ff"},blast:{c:"#ffb400",d:"#a35400",l:"#ffe98a"}};function Ne(n,e,t,i=5,s=!0){n.beginPath(),e.forEach((r,a)=>r.length===2?n[a?"lineTo":"moveTo"](r[0],r[1]):n.quadraticCurveTo(...r)),s&&n.closePath(),t&&(n.fillStyle=t,n.fill()),i&&(n.lineWidth=i,n.strokeStyle=ln,n.lineJoin="round",n.stroke())}function di(n,e,t,i,s,r,a,o,l=.38,c=.72){let f=n.createLinearGradient(e,t,i,s);return f.addColorStop(0,r),f.addColorStop(l,r),f.addColorStop(l+.01,a),f.addColorStop(c,a),f.addColorStop(c+.01,o),f.addColorStop(1,o),f}function ii(n,e,t,i=0){for(let s=0;s<e;s++)n.save(),n.rotate(s/e*ht+i),(Ds[0]||Ds[1]!==1)&&(n.translate(Ds[0],0),n.scale(1-Ds[0]*.006,Ds[1])),t(s),n.restore()}function Lo(n,e,t,i,s,r,a=5){n.lineCap="butt",a&&(n.beginPath(),n.arc(0,0,e,t,i),n.lineWidth=s+a*2,n.strokeStyle=ln,n.stroke()),n.beginPath(),n.arc(0,0,e,t,i),n.lineWidth=s,n.strokeStyle=r,n.stroke()}function ci(n,e,t,i){n.save(),n.shadowColor=e,n.shadowBlur=t,i(),n.restore()}function oy(n,e,t){Lo(n,76,0,ht,25,"#2c3440",5.5),Lo(n,85.5,0,ht,6,"#a9b7c6",0),Lo(n,81.5,0,ht,2.5,"#5c697a",0),Lo(n,66,0,ht,5,"#141922",0),ii(n,t*6,()=>{n.beginPath(),n.moveTo(68,0),n.lineTo(80,0),n.lineWidth=2,n.strokeStyle="rgba(5,6,10,.7)",n.stroke()}),ii(n,t,()=>{let i=ht/t*.33,s=65,r=88;n.beginPath(),n.arc(0,0,r,-i,i),n.lineTo(Math.cos(i*.8)*s,Math.sin(i*.8)*s),n.arc(0,0,s,i*.8,-i*.8,!0),n.closePath(),n.fillStyle=e.c,n.fill(),n.save(),n.clip(),n.beginPath(),n.arc(0,0,66,-i,i),n.lineWidth=11,n.strokeStyle=e.d,n.stroke(),n.fillStyle=e.d;for(let a=72;a<80;a+=3.6)for(let o=-i;o<i;o+=.052){let l=(80-a)/9*1.5;n.beginPath(),n.arc(Math.cos(o+a%2*.02)*a,Math.sin(o+a%2*.02)*a,l,0,ht),n.fill()}n.beginPath(),n.arc(0,0,87,-i,i),n.lineWidth=5,n.strokeStyle=e.l,n.stroke(),n.beginPath(),n.moveTo(64,-7),n.lineTo(76,-7),n.lineTo(80,0),n.lineTo(76,7),n.lineTo(64,7),n.lineWidth=2.6,n.strokeStyle=ln,n.stroke(),n.restore(),n.beginPath(),n.arc(0,0,r,-i,i),n.lineTo(Math.cos(i*.8)*s,Math.sin(i*.8)*s),n.arc(0,0,s,i*.8,-i*.8,!0),n.closePath(),n.lineWidth=4,n.strokeStyle=ln,n.stroke()}),ii(n,t,()=>{n.beginPath(),n.arc(77,0,4.6,0,ht),n.fillStyle="#d5dfea",n.fill(),n.lineWidth=2.6,n.strokeStyle=ln,n.stroke()},ht/t/2)}var ly={vibrosword(n){let e=pi.melee;ii(n,2,()=>{let t=[[60,-62],[104,-70,118,-22],[127,12,104,58],[112,16,94,-14],[84,-34,60,-34]];ci(n,e.c,14,()=>Ne(n,t,"#e9f2fb",6)),n.save(),Ne(n,t,null,0),n.clip(),Ne(n,[[60,-62],[100,-64,110,-20],[117,10,104,58],[104,14,92,-10],[82,-30,60,-34]],"#9fb0c4",0),n.restore(),Ne(n,t,null,6),n.beginPath(),n.moveTo(72,-58),n.quadraticCurveTo(108,-60,116,-20),n.quadraticCurveTo(122,8,108,44),n.lineWidth=4,n.strokeStyle=e.c,n.stroke()})},chainaxe(n){let e=pi.melee;ii(n,3,()=>{let t=[];for(let i=0;i<=9;i++){let s=-.46+.92*i/9;if(t.push([Math.cos(s)*118,Math.sin(s)*118]),i<9){let r=s+.055;t.push([Math.cos(r)*127,Math.sin(r)*127])}}Ne(n,[[72,-16],[92,-44],...t,[92,44],[72,16]],"#d5dee8",5.5),Ne(n,[[74,-12],[92,-34],[108,-36],[112,0],[108,36],[92,34],[74,12]],e.c,4.5),Ne(n,[[78,4],[110,6],[106,32],[93,30]],e.d,0),Ne(n,[[90,-28],[105,-30],[107,-22],[88,-20]],e.l,0)})},plasmascythe(n){let e={c:"#b44dff",d:"#5a1a99",l:"#e6c2ff"};ii(n,2,()=>{let t=[[58,60],[122,40,118,-26],[112,-60,78,-92],[96,-50,92,-18],[88,22,58,38]];ci(n,"#c86bff",24,()=>Ne(n,t,e.c,5.5)),n.save(),Ne(n,t,null,0),n.clip(),Ne(n,[[64,62],[132,40,126,-30],[118,-64,78,-92],[106,-52,104,-20],[100,26,60,50]],"#fbe9ff",0),n.restore(),Ne(n,t,null,5.5)})},hydrohammer(n){let e=pi.melee;ii(n,4,()=>{Ne(n,[[84,-11],[104,-11],[104,11],[84,11]],di(n,0,-11,0,11,"#f3f8ff","#a9b7c6","#5f6c7c"),5),Ne(n,[[101,-29],[120,-29],[126,-22],[126,22],[120,29],[101,29]],di(n,0,-29,0,29,e.l,e.c,e.d,.2,.68),5.5),Ne(n,[[107,-29],[112,-29],[112,29],[107,29]],"#fcee0a",3)})},gatling(n){let e=pi.gun;ii(n,6,()=>{for(let t of[-9,0,9])Ne(n,[[88,t-4.5],[122,t-4.5],[122,t+4.5],[88,t+4.5]],di(n,0,t-4.5,0,t+4.5,"#eef5fb","#93a2b3","#525f6e"),3.5);Ne(n,[[108,-16],[114,-16],[114,16],[108,16]],e.c,4),n.fillStyle="#ffd23d";for(let t of[-9,0,9])n.beginPath(),n.arc(123,t,2.6,0,ht),n.fill()})},shotgun(n){let e={c:"#ff7a1a",d:"#9c3600",l:"#ffc78f"};ii(n,6,()=>{Ne(n,[[88,-14],[112,-14],[112,14],[88,14]],di(n,0,-14,0,14,e.l,e.c,e.d,.25,.7),5),Ne(n,[[110,-16],[123,-16],[123,16],[110,16]],di(n,0,-16,0,16,"#fff3a8","#f0c02a","#9a6a08"),5)})},railgun(n){let e=pi.gun;n.save(),Ne(n,[[-126,-20],[-104,-42],[-78,-36],[-78,36],[-104,42],[-126,20]],e.d,5.5),Ne(n,[[-118,-14],[-102,-30],[-92,-28],[-92,28],[-102,30],[-118,14]],e.c,4),ci(n,"#6ff",22,()=>Ne(n,[[84,-7],[126,-7],[126,7],[84,7]],"#eaffff",0));for(let t of[-1,1]){n.save(),n.scale(1,t),Ne(n,[[76,8],[126,8],[126,20],[112,27],[76,34]],t<0?"#c4d0dd":"#7d8b9b",5.5);for(let i of[90,102,114])Ne(n,[[i,9],[i+5,9],[i+5,19],[i,19]],e.c,2.5);n.restore()}n.restore()},smartpistol(n){let e={c:"#2fe39a",d:"#0c7a55",l:"#b5ffdc"};ii(n,2,()=>{Ne(n,[[84,30],[100,34],[110,16],[126,10],[124,-52],[104,-56],[98,-18],[84,-10]],di(n,84,0,126,0,"#5d6b7b","#aebccb","#eef4fa",.35,.75),5.5),Ne(n,[[108,-52],[120,-50],[121,-4],[109,0]],e.c,4),ci(n,e.c,14,()=>{n.fillStyle="#eafff6",n.beginPath(),n.arc(114,-58,5,0,ht),n.fill()})})},missilepod(n){let e=pi.blast;ii(n,4,()=>{for(let t of[-17,0,17])Ne(n,[[104,t-7],[114,t-7],[128,t-5,128,t],[128,t+5,114,t+7],[104,t+7]],"#ff2a55",4);Ne(n,[[84,-30],[110,-30],[110,30],[84,30]],di(n,0,-30,0,30,e.l,e.c,e.d,.2,.7),5.5),n.fillStyle=ln;for(let t of[-20,0,20])Ne(n,[[90,t-5],[104,t-9],[104,t+1],[90,t+5]],ln,0)})},grenade(n){let e={c:"#8bd943",d:"#3e7413",l:"#dcff9f"};ii(n,6,()=>{n.beginPath(),n.arc(106,0,20,0,ht),n.fillStyle=e.c,n.fill(),n.save(),n.clip(),n.beginPath(),n.arc(98,6,20,0,ht),n.fillStyle=e.d,n.globalAlpha=.55,n.fill(),n.globalAlpha=1,n.beginPath(),n.arc(112,-8,6,0,ht),n.fillStyle=e.l,n.fill(),n.restore(),n.lineWidth=5.5,n.strokeStyle=ln,n.beginPath(),n.arc(106,0,20,0,ht),n.stroke(),Ne(n,[[103,-20],[108,-20],[108,20],[103,20]],"#fcee0a",3)})},flamer(n){let e={c:"#ff5a1f",d:"#94220a",l:"#ffc06b"};ii(n,3,()=>{let t=[[98,-18],[122,-10,126,26],[128,54,104,78],[112,44,96,30],[92,10,98,-18]];ci(n,"#ff7a1a",20,()=>Ne(n,t,"#ff4a1a",5.5)),Ne(n,[[102,-8],[116,2,118,26],[118,42,108,58],[112,34,101,24],[99,10,102,-8]],"#ffd23d",0),Ne(n,[[80,-34],[104,-38],[116,-18],[110,2],[80,6]],di(n,0,-38,0,6,"#dfe8f1","#8e9cad","#4d5967",.3,.7),5.5)})},emp(n){let e={c:"#3d7bff",d:"#152f93",l:"#b8d2ff"};Lo(n,112,0,ht,9,"#1b2b66",5),ci(n,"#6fb0ff",20,()=>{n.beginPath();for(let t=0;t<=48;t++){let i=t/48*ht,s=112+(t%2?7:-7);n.lineTo(Math.cos(i)*s,Math.sin(i)*s)}n.closePath(),n.lineWidth=4,n.strokeStyle="#dff0ff",n.lineJoin="miter",n.stroke()}),ii(n,6,()=>{Ne(n,[[92,-13],[122,-15],[127,0],[122,15],[92,13]],di(n,0,-15,0,15,e.l,e.c,e.d,.25,.7),5.5),Ne(n,[[104,-9],[115,-9],[115,9],[104,9]],"#eaf6ff",3)})}},cy={vibrosword:[pi.melee,4],chainaxe:[pi.melee,3],plasmascythe:[{c:"#b44dff",d:"#5a1a99",l:"#e6c2ff"},4],hydrohammer:[pi.melee,4],gatling:[pi.gun,6],shotgun:[{c:"#ff7a1a",d:"#9c3600",l:"#ffc78f"},6],railgun:[pi.gun,5],smartpistol:[{c:"#2fe39a",d:"#0c7a55",l:"#b5ffdc"},4],missilepod:[pi.blast,4],grenade:[{c:"#8bd943",d:"#3e7413",l:"#dcff9f"},6],flamer:[{c:"#ff5a1f",d:"#94220a",l:"#ffc06b"},3],emp:[{c:"#3d7bff",d:"#152f93",l:"#b8d2ff"},6]},hy={vibrosword:[-9,1.12],chainaxe:[-10,1.2],plasmascythe:[-6,1.1],hydrohammer:[-10,1.25],gatling:[-13,1.35],shotgun:[-12,1.15],railgun:[0,1.15],smartpistol:[-8,1.15],missilepod:[-10,1.25],grenade:[-7,1.25],flamer:[-6,1.12],emp:[-4,1.2]},Ds=[0,1];function ku(n,e){Ds=[0,1],oy(n,...cy[e]),Ds=hy[e],ly[e](n),Ds=[0,1]}var Jt=41,ft=(n,e,t,i=0)=>{for(let s=0;s<e;s++)n.save(),n.rotate(s/e*ht+i),t(s),n.restore()};function Wt(n,e,t,i,s=5){n.beginPath(),n.arc(0,0,t,0,ht),n.arc(0,0,e,0,ht,!0),n.fillStyle=i,n.fill(),s&&(n.lineWidth=s,n.strokeStyle=ln,n.beginPath(),n.arc(0,0,t,0,ht),n.stroke(),n.beginPath(),n.arc(0,0,e,0,ht),n.stroke())}function Bt(n,e,t,i,s,r=4){n.beginPath(),n.arc(e,t,i,0,ht),s&&(n.fillStyle=s,n.fill()),r&&(n.lineWidth=r,n.strokeStyle=ln,n.stroke())}function Et(n,e,t,i,s=0){n.lineJoin=n.lineCap="round";let r=()=>{n.beginPath(),e.forEach((a,o)=>a.length===2?n[o?"lineTo":"moveTo"](a[0],a[1]):a.length===4?n.quadraticCurveTo(...a):n.bezierCurveTo(...a))};s&&(r(),n.lineWidth=t+s*2,n.strokeStyle=ln,n.stroke()),r(),n.lineWidth=t,n.strokeStyle=i,n.stroke()}function lh(n,e,t,i,s,r,a,o=5){let l=()=>{n.beginPath(),n.arc(0,0,t,-i,i),n.arc(0,0,e,i,-i,!0),n.closePath()};l(),n.fillStyle=s,n.fill(),n.save(),n.clip();let c=t-e;n.lineWidth=c*.5,n.strokeStyle=r,n.beginPath(),n.arc(0,0,e,-i,i),n.stroke(),n.fillStyle=r;for(let f=0;f<4;f++){let d=e+c*(.32+f*.1),u=.07*80/d;for(let p=-i-u;p<i+u;p+=u)n.beginPath(),n.arc(Math.cos(p+f%2*u/2)*d,Math.sin(p+f%2*u/2)*d,c*.055*(1-f*.2),0,ht),n.fill()}n.lineWidth=c*.2,n.strokeStyle=a,n.beginPath(),n.arc(0,0,t-1,-i,i),n.stroke(),n.restore(),o&&(l(),n.lineWidth=o,n.strokeStyle=ln,n.lineJoin="round",n.stroke())}function uy(n,e){e.forEach((t,i)=>t.length===2?n[i?"lineTo":"moveTo"](t[0],t[1]):n.quadraticCurveTo(...t)),n.closePath()}function Vi(n,e,t){n.save(),n.beginPath(),uy(n,e),n.clip(),t(),n.restore()}function Po(n,e,t,i=5,s="#d5dfea"){Bt(n,e,t,i,s,3),Et(n,[[e-i*.5,t],[e+i*.5,t]],1.8,ln)}function nn(n,e,t,i=56){Wt(n,Jt,i,"#1b222d",5),n.beginPath(),n.arc(0,0,(Jt+i)/2+1,0,ht),n.lineWidth=5,n.strokeStyle=e,n.stroke(),n.beginPath(),n.arc(0,0,(Jt+i)/2+2,0,ht),n.lineWidth=1.6,n.strokeStyle=t,n.stroke()}var zu=(n,e,t,i,s,r,a=0,o='900 %px "Arial Black", Arial')=>{n.save(),n.translate(t,i),n.rotate(a),n.font=o.replace("%",s),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.lineWidth=s*.26,n.strokeStyle=ln,n.strokeText(e,0,0),n.fillStyle=r,n.fillText(e,0,0),n.restore()},fy={berserker(n){Wt(n,Jt,96,"#4a0d1a"),ft(n,6,()=>{let e=[[52,-26],[84,-52],[96,-42],[124,-30],[112,-12],[124,8],[98,12],[88,30],[62,22]];Ne(n,e,"#ff3348",0),Vi(n,e,()=>{Ne(n,[[50,2],[92,-10],[130,0],[98,40],[50,34]],"#a30f2b",0),Et(n,[[62,-28],[86,-46],[98,-38],[122,-29]],7,"#ff9aa6")}),Ne(n,e,null,5.5),Et(n,[[70,-12],[84,-18],[92,-8],[106,-14]],3.5,ln)}),nn(n,"#d5dee8","#fff"),ft(n,6,()=>Ne(n,[[52,-7],[70,0],[52,7]],"#eef4fa",4),.52)},guardian(n){Wt(n,Jt,100,"#3c4756"),ft(n,6,()=>{lh(n,66,108,.24,"#fcee0a","#b28a00","#fffbb0")},ht/12),ft(n,6,()=>{let e=[[58,-22],[92,-34],[118,-26],[126,0],[118,26],[92,34],[58,22]];Ne(n,e,"#8fa3b8",0),Vi(n,e,()=>{n.fillStyle="#56677b",n.fillRect(50,4,80,40),Et(n,[[92,-31],[116,-23],[123,0]],7,"#e3edf6")}),Ne(n,e,null,5.5),Ne(n,[[80,-12],[104,-12],[110,0],[104,12],[80,12]],"#4da3ff",4)}),nn(n,"#4da3ff","#dff0ff")},assassin(n){Wt(n,Jt,86,"#191327"),ft(n,6,e=>{let t=[[46,10],[70,-44,126,-34],[104,-12,100,18],[92,46,58,42]];Ne(n,t,e%2?"#2b2440":"#b066ff",0),Vi(n,t,()=>{Ne(n,[[46,14],[78,-20,128,-34],[100,0,98,22],[90,50,50,46]],e%2?"#15101f":"#6a2bb8",0),Et(n,[[56,-4],[76,-36,122,-35]],6,e%2?"#6b5a99":"#ead2ff")}),Ne(n,t,null,5.5)}),nn(n,"#b066ff","#f1e2ff")},mage(n){Wt(n,Jt,104,"#0c3b46"),n.save(),n.globalAlpha=1;for(let e of[74,98]){let t=[0,1,2,3,4,5].map(i=>[Math.cos(i*ht/6)*e,Math.sin(i*ht/6)*e]);ci(n,"#29e0d0",10,()=>Et(n,[...t,t[0]],4,"#29e0d0"))}n.restore(),ft(n,6,e=>{let t=[[84,-20],[114,-24],[124,-12],[124,12],[114,24],[84,20]];Ne(n,t,"#1fbcae",0),Vi(n,t,()=>{n.fillStyle="#0d7a75",n.fillRect(80,4,50,30),Et(n,[[90,-20],[114,-21],[121,-12]],5,"#c4fff8")}),Ne(n,t,null,5.5);let i=[[[95,-9],[113,0],[95,9]],[[95,0],[113,0]],[[95,-9],[113,-9],[95,9],[113,9]],[[104,-10],[104,10]],[[95,-9],[113,9]],[[113,-9],[95,0],[113,9]]][e];Et(n,i,4.5,"#eafffc",2.5)}),nn(n,"#29e0d0","#eafffc",60)},hunter(n){Wt(n,Jt,88,"#16332c"),ft(n,5,()=>{let e=[[48,26],[64,-30],[100,-50],[126,-14],[104,-18],[96,10],[112,22],[80,44]];Ne(n,e,"#2f7d5c",0),Vi(n,e,()=>{Ne(n,[[48,28],[70,-8],[98,-20],[96,12],[114,24],[80,46]],"#17483a",0),Et(n,[[65,-29],[100,-47],[124,-15]],6,"#a4f5cf")}),Ne(n,e,null,5.5),ci(n,"#00f0ff",10,()=>Et(n,[[66,14],[76,-14],[98,-30]],5,"#7ff8ff"))}),nn(n,"#ffa53d","#ffe2b8")},mechcat(n){for(let e of[-1,1])n.save(),n.scale(e,1),Ne(n,[[34,-84],[92,-126],[104,-46]],"#ff9f1a",6),Ne(n,[[60,-86],[85,-106],[90,-66]],"#ffd6ea",4),n.restore();Wt(n,Jt,106,"#ff9f1a",6),n.save(),n.beginPath(),n.arc(0,0,103,0,ht),n.arc(0,0,Jt,0,ht,!0),n.clip(),Ne(n,[[-130,10],[0,46],[130,10],[130,130],[-130,130]],"#fff6ea",5),n.fillStyle="rgba(190,90,0,.55)";for(let e=64;e<110;e+=9)for(let t=-110;t<110;t+=9)n.beginPath(),n.arc(t+e%2*4,e,(e-58)/16,0,ht),n.fill();for(let e of[-24,0,24])Ne(n,[[e-8,-112],[e+8,-112],[e,-66]],"#7a3d00",4);n.restore();for(let e of[-1,1])for(let t of[-6,12,30])Et(n,[[e*62,8+t*.6],[e*98,t]],4.5,ln);for(let e of[-1,1]){Bt(n,e*74,78,27,"#ffb84d",5.5),Bt(n,e*74,85,10,"#ff6fae",3);for(let t of[-1,0,1])Bt(n,e*74+t*12,67+Math.abs(t)*4,5,"#ff6fae",2.5)}nn(n,"#00f0ff","#dffcff",54)},rat(n){ft(n,12,()=>Ne(n,[[92,-13],[120,-9],[120,9],[92,13]],"#b8492f",5)),Wt(n,Jt,104,"#d95a3a"),Wt(n,60,82,"#5a2417",4),ft(n,6,()=>{let e=[];for(let t=0;t<6;t++)e.push([93+Math.cos(t*ht/6)*13,Math.sin(t*ht/6)*13]);Ne(n,e,"#d5dee8",4),Bt(n,93,0,5.5,"#5c697a",3)}),ft(n,9,()=>Ne(n,[[58,-8],[78,4],[58,10]],"#ffb39c",3.5)),nn(n,"#ff6b6b","#ffe0dc")},rex(n){Wt(n,Jt,92,"#3b1018"),ft(n,4,()=>{let e=[[58,-34],[92,-40],[118,-34],[126,-14],[126,16],[116,34],[90,40],[58,34]];Ne(n,e,"#e8364a",0),Vi(n,e,()=>{n.fillStyle="#961529",n.fillRect(50,14,90,40),n.fillStyle="#ff93a0",n.fillRect(50,-44,90,10)}),Ne(n,e,null,6);for(let t of[-17,0,17])Et(n,[[100,t],[125,t]],4.5,ln);for(let t of[-26,-9,8,25])Bt(n,109,t,5.5,"#e8f0f8",3);Ne(n,[[62,-20],[80,-24],[80,24],[62,20]],"#6d7c8d",4)}),ft(n,4,()=>Po(n,78,0,9),ht/8),nn(n,"#ffd23d","#fff7c9")},octo(n){ft(n,8,e=>{let t=e%2?"#8a5cff":"#29c4ff",i=e%2?"#4a27b0":"#0f6aa8";Et(n,[[60,0],[88,-30,112,-18],[128,0,112,12],[98,20,97,4]],17,i,5),Et(n,[[60,-3],[88,-33,111,-20],[124,-4,111,8]],9,t);for(let[r,a]of[[80,-14],[93,-19],[106,-14]])Bt(n,r,a+5,3.2,"#ffd0ee",0)}),Wt(n,Jt,78,"#6b46e0"),ft(n,8,()=>Bt(n,66,0,6,"#29e0ff",3.5),ht/16),nn(n,"#ff7ad9","#ffe3f7",54)},rider(n){ft(n,2,()=>{for(let e of[-1,1]){let t=[[30,e*82],[66,e*92,92,e*64],[108,e*46,122,e*40]];Et(n,t,14,"#93a2b3",5),Et(n,t,5,"#f3f8ff"),Bt(n,121,e*40,8,"#ff7a1a",4.5)}}),ft(n,2,()=>{n.save(),n.translate(0,-82),Wt(n,16,40,"#171b23",5),n.save(),ft(n,14,()=>Et(n,[[34,0],[40,0]],4,"#5c697a")),ft(n,8,()=>Et(n,[[8,0],[25,0]],3.5,"#d5dfea")),n.restore(),n.beginPath(),n.arc(0,0,25,0,ht),n.lineWidth=5,n.strokeStyle="#ffb000",n.stroke(),Bt(n,0,0,9,"#d5dfea",4),n.restore()});for(let e of[0,ht/2]){n.save(),n.rotate(e),lh(n,60,92,.62,"#ff7a1a","#9c3600","#ffd9b5");for(let t of[-26,0,26])Ne(n,[[72,t-6],[98,t-6],[98,t+6],[72,t+6]],"#93a2b3",4);n.restore()}Wt(n,Jt,70,"#ffb000"),ft(n,6,()=>Ne(n,[[58,-5],[70,-9],[70,9],[58,5]],ln,0)),nn(n,"#d5dfea","#fff",57)},tesla(n){Wt(n,Jt,108,"#24324a"),Wt(n,90,108,"#5b7492",4),ci(n,"#7fdfff",16,()=>ft(n,9,()=>Et(n,[[72,-14],[84,-4],[76,2],[88,14]],4.5,"#dff8ff"))),ft(n,3,()=>{for(let[e,t]of[[64,20],[77,26],[90,30],[103,26]])Ne(n,[[e-5,-t],[e+6,-t],[e+6,t],[e-5,t]],di(n,0,-t,0,t,"#ffe0b8","#e8893a","#8a4312",.28,.7),4.5);ci(n,"#7fdfff",18,()=>Bt(n,118,0,9,"#eafaff",4))}),nn(n,"#7fdfff","#fff",58)},cactus(n){ft(n,6,()=>{let e=[[54,-20],[84,-42,112,-26],[130,0,112,26],[84,42,54,20]];Ne(n,e,"#3fd67f",0),Vi(n,e,()=>{n.fillStyle="#1c8a4d",n.fillRect(50,10,90,40);for(let t of[-14,0,14])Et(n,[[56,t*.7],[86,t*1.6,120,t*.6]],3.5,"#0f5c33");Et(n,[[62,-25],[86,-36,110,-24]],5,"#c8ffdf")}),Ne(n,e,null,5.5);for(let[t,i,s]of[[118,-18,-.7],[125,0,0],[118,18,.7],[92,-34,-1.3],[92,34,1.3]])Et(n,[[t,i],[t+Math.cos(s)*9,i+Math.sin(s)*9]],3,"#fffbe0",2.2)}),ft(n,6,e=>{if(e%2)return Bt(n,88,0,6,"#1c8a4d",4);for(let t=0;t<5;t++)Bt(n,88+Math.cos(t*ht/5)*9,Math.sin(t*ht/5)*9,7,"#ff6fae",3);Bt(n,88,0,5.5,"#fcee0a",3)},ht/12),nn(n,"#59f2a1","#e4fff0",54)},erin(n){Wt(n,Jt,96,"#37424f"),ft(n,3,()=>{let e=[[52,-42],[92,-58],[118,-42],[127,0],[118,42],[92,58],[52,42]];Ne(n,e,"#fcee0a",0),Vi(n,e,()=>{n.fillStyle="#c39a00",n.fillRect(40,18,100,50),Ne(n,[[86,-70],[104,-70],[104,70],[86,70]],"#3c4756",4),n.save(),n.translate(95,0),Ne(n,[[-9,-12],[9,-12],[9,12],[-9,12]],"#00f0ff",4),n.restore(),Et(n,[[93,-55],[116,-40],[124,0]],6,"#fffcc4")}),Ne(n,e,null,6);for(let t of[-34,34])Po(n,72,t,5.5);Et(n,[[104,26],[112,34],[106,40],[114,48]],3.5,ln)}),nn(n,"#8fa3b8","#f0f6fb")},jack(n){Wt(n,Jt,116,"#c96a14",6),ft(n,6,()=>{lh(n,60,114,.17,"#ffa53d","#a8520a","#ffe3bd",4.5),Bt(n,88,0,.1,null,0)},ht/12),ft(n,6,()=>{Bt(n,88,0,21,"#2a1a10",5.5),Bt(n,88,0,14,di(n,78,-12,98,12,"#fff2b0","#e8b52a","#8d620a"),4),Bt(n,88,0,5,"#b03018",3)});for(let e=0;e<4;e++)n.save(),n.rotate(e*ht/4+ht/24*2),Ne(n,[[108,-6],[127,0],[108,6]],"#ff2a55",4),n.restore();nn(n,"#ff2a55","#ffd0da",57)},dj(n){Wt(n,Jt,120,"#15121c",6);for(let t=72;t<116;t+=6)n.beginPath(),n.arc(0,0,t,0,ht),n.lineWidth=1.4,n.strokeStyle="#3a3247",n.stroke();n.save(),n.globalAlpha=.28;for(let t of[.5,.5+ht/2])n.beginPath(),n.moveTo(0,0),n.arc(0,0,118,t,t+.5),n.closePath(),n.fillStyle="#fff",n.fill();n.restore();let e=[22,34,16,44,28,38,18,30,46,20,36,26];ft(n,24,t=>{let i=e[t%12];Ne(n,[[66,-5],[66+i,-7],[66+i,7],[66,5]],t%2?"#ff7ad9":"#7fdfff",3.5)}),Wt(n,Jt,64,"#ff4fc4",5),n.beginPath(),n.arc(0,0,58,0,ht),n.lineWidth=4,n.strokeStyle="#ffd0f0",n.stroke(),ft(n,4,()=>Bt(n,112,0,6.5,"#fcee0a",4))},spam(n){Wt(n,Jt,104,"#e8a800"),ft(n,6,e=>{n.save(),n.translate(90,0),n.rotate(.35);let t=34,i=25;Ne(n,[[-i,-t],[i,-t],[i,t],[-i,t]],"#ffffff",5.5),Ne(n,[[i,-t],[i,t],[-4,0]],"#ffe24a",4.5),Et(n,[[-i,-t],[-6,-5]],3.5,ln),Et(n,[[-i,t],[-6,5]],3.5,ln),e%2?(Bt(n,2,0,11,"#ff2a55",4.5),zu(n,"!",2,0,15,"#fff",Math.PI/2)):Bt(n,2,0,8,"#00c8f0",4),n.restore()}),nn(n,"#fcee0a","#fffce0")},nova(n){Wt(n,Jt,118,"#0b2a55",6),Wt(n,104,118,"#1586c4",4),ft(n,8,e=>{ci(n,"#00f0ff",6,()=>{Et(n,[[58,0],[76,0],[84,e%2?9:-9],[100,e%2?9:-9]],4.5,"#4ff5ff"),Et(n,[[62,14],[80,18]],3.5,"#1fb8dc")}),Bt(n,98,e%2?9:-9,6,"#eaffff",3.5),Bt(n,82,19,4.5,"#ff7ad9",3)}),ft(n,4,()=>{Ne(n,[[80,-17],[104,-17],[104,17],[80,17]],"#123d78",5),Et(n,[[86,-9],[98,9]],4.5,"#ff7ad9"),Et(n,[[98,-9],[86,9]],4.5,"#ff7ad9");for(let e of[-10,0,10])Et(n,[[106,e],[113,e]],4,"#d5dfea")},ht/16),nn(n,"#00f0ff","#eaffff",57)},raven(n){for(let[e,t,i,s,r]of[[12,1,"#4b2a80","#22113f","#c48bff"],[12,.82,"#2a2338","#120e1b","#8d79b8"],[9,.62,"#7a3fd0","#3c1a75","#e2c6ff"]])ft(n,e,()=>{n.scale(t,t);let a=[[50,14],[84,-30,128,-26],[116,-14,118,-4],[104,-4,104,8],[84,14,60,34]];Ne(n,a,i,0),Vi(n,a,()=>{Ne(n,[[50,18],[90,-8,130,-26],[120,0,104,12],[84,24,58,40]],s,0),Et(n,[[58,0],[86,-24,124,-25]],4.5,r)}),Ne(n,a,null,5)},t*3);nn(n,"#b066ff","#f1e2ff",54)},twins(n){for(let e of[0,1]){n.save(),n.beginPath(),n.rect(e?0:-140,-140,140,280),n.clip(),Wt(n,Jt,118,e?"#f2f7fb":"#1fb3aa",6),Wt(n,98,118,e?"#aebccb":"#0c6f70",4),n.fillStyle=e?"#a9b7c6":"#0c7c7a";for(let t=10;t<100;t+=9)for(let i=-96;i<96;i+=9)Math.hypot(i,t)<96&&(n.beginPath(),n.arc(i+t%2*4,t,t/28,0,ht),n.fill());n.restore()}for(let[e,t]of[[-1,"#eafffc"],[1,"#1fb3aa"]])for(let i of[-58,58])Et(n,[[e*26,i],[e*52,i],[e*62,i*.75],[e*94,i*.75]],4.5,t,2);Et(n,[[0,-118],[0,-Jt]],7,"#fcee0a",4),Et(n,[[0,Jt],[0,118]],7,"#fcee0a",4),zu(n,"0",-77,0,46,"#eafffc"),zu(n,"1",77,0,46,"#29e0d0"),nn(n,"#fcee0a","#fff",53)},chrono(n){ft(n,16,()=>Ne(n,[[104,-9],[124,-7],[124,7],[104,9]],"#d99a2b",4.5)),Wt(n,Jt,112,"#f0b83c",5.5),Wt(n,56,98,"#dff6ff",5),ft(n,12,e=>Et(n,[[e%3?88:80,0],[95,0]],e%3?4:7,ln)),n.save(),n.rotate(-.95),Ne(n,[[50,-6],[84,-4],[92,0],[84,4],[50,6]],"#2d6fb8",3.5),n.restore(),n.save(),n.rotate(-2.45),Ne(n,[[50,-8],[72,-7],[80,0],[72,7],[50,8]],"#ff2a55",3.5),n.restore(),ft(n,8,()=>Po(n,105,0,4.5,"#fff3c4"),ht/16),nn(n,"#f0b83c","#fff3c4",57)},david(n){Wt(n,Jt,116,"#e3e9ef",6),Wt(n,98,116,"#b7c3cf",4),ft(n,8,()=>{Ne(n,[[62,-13],[96,-13],[96,13],[62,13]],di(n,0,-13,0,13,"#ffffff","#d5dee6","#97a5b3",.3,.7),4.5);for(let e of[-5,4])Et(n,[[68,e],[90,e]],2.4,"#7d8b99")}),ft(n,16,e=>{n.save(),n.translate(108,0),n.rotate(e%2?1:.7),Ne(n,[[-12,0],[0,-9,13,0],[0,9,-12,0]],"#f6c343",3.5),n.restore()}),Et(n,[[70,70],[60,54],[72,44],[64,30]],3.5,"#5c697a"),Et(n,[[-88,-58],[-72,-52],[-70,-36]],3.5,"#5c697a"),nn(n,"#f6c343","#fff6d6",57)},sheep(n){ft(n,11,()=>Bt(n,100,0,27,"#c9a7ff",6)),Bt(n,0,0,104,"#c9a7ff",0),ft(n,11,()=>{n.beginPath(),n.arc(98,0,19,-1.2,1.2),n.lineWidth=7,n.strokeStyle="#f3e9ff",n.stroke()}),ft(n,9,()=>Bt(n,78,0,19,"#dcc6ff",4.5),.2),ft(n,9,()=>{n.beginPath(),n.arc(77,2,10,.2,5),n.lineWidth=4,n.strokeStyle="#8a63d8",n.stroke()},.2),ft(n,3,()=>ci(n,"#fcee0a",8,()=>Ne(n,[[92,-4],[104,-20],[103,-7],[115,-8],[100,14],[102,1]],"#fcee0a",4))),Wt(n,Jt,64,"#e9dcff",5),nn(n,"#7fdfff","#fff",54)},maiden(n){ft(n,12,e=>Ne(n,[[92,-9],[e%2?114:127,0],[92,9]],e%2?"#d8b46a":"#c4d0dd",4.5)),Wt(n,Jt,100,"#2c2533",5.5),Wt(n,90,100,"#d8b46a",4),ft(n,12,e=>{Ne(n,[[56,-7],[78,-13,88,0],[78,13,56,7]],e%2?"#c22b52":"#5a3fa8",4),Et(n,[[62,-4],[76,-7]],3,e%2?"#ff9ab0":"#c0a8ff")}),ft(n,12,()=>Bt(n,84,0,4.5,"#d8b46a",3),ht/24),nn(n,"#d8b46a","#fff1cf",55)},theseus(n){let e=[["#ff9a4d","#a8501a","#ffd9b5"],["#a9b7c6","#5c697a","#f0f6fb"],["#4fb8ad","#1f6e68","#c4fff8"],["#d9c08a","#8a7038","#fff3cf"],["#c25b5b","#6e2424","#ffc4c4"],["#8fa3b8","#4a5a6c","#e3edf6"],["#ffb36b","#a8601a","#ffe6cc"]],t=[118,108,124,110,120,106,116];Wt(n,Jt,96,"#20262f"),ft(n,7,i=>{lh(n,55,t[i],.41,...e[i],5.5),Po(n,t[i]-14,16,4.6),Po(n,t[i]-14,-16,4.6)}),ft(n,7,()=>{for(let i of[70,82,94])Et(n,[[i,-8],[i,8]],4,"#f0f6fb",2.5)},ht/14),nn(n,"#ffb36b","#fff",57)},proteus(n){let e=[[44,24],[58,-40,104,-44],[130,-40,124,-20],[118,-4,104,-14],[90,-20,88,4],[88,34,60,46]];ft(n,7,()=>{Ne(n,e,"#ff7ad9",6),Vi(n,e,()=>{Ne(n,[[44,30],[70,-10,108,-20],[130,-10,100,10],[90,40,56,54]],"#c22f9b",0),Et(n,[[62,-18],[78,-36,104,-37]],7,"#ffe3f7")})}),ft(n,7,t=>Bt(n,114+t%3*3,20,5+t%2*3,t%2?"#7fdfff":"#ff7ad9",4)),nn(n,"#7fdfff","#fff",56)},host(n){n.scale(.94,.94),Wt(n,Jt,88,"#2b1145"),ft(n,8,e=>{let t=e%2?1:-1,i=[[52,10*t],[74,-34*t,98,-8*t],[112,10*t,124,-12*t]];Et(n,i,15,"#6a2bb8",5),Et(n,i.map(s=>s.map((r,a)=>a%2?r-3:r)),6,"#cf9bff")}),ft(n,4,()=>{Ne(n,[[70,0],[90,-24,112,0],[90,24,70,0]],"#fdf2ff",5.5),Bt(n,91,0,10,"#ff2a8a",4),Ne(n,[[91,-8],[94,0],[91,8],[88,0]],ln,0),Bt(n,95,-4,2.4,"#fff",0)},ht/16),nn(n,"#ff2a8a","#ffd0e6",56)},undead(n){Wt(n,Jt,92,"#16382c"),ci(n,"#59f2a1",12,()=>ft(n,5,()=>Bt(n,76,0,6,"#8dffc4",0),ht/10)),ft(n,10,()=>{Et(n,[[54,-8],[84,-22,98,4]],9,"#8d9688",4.5),Et(n,[[56,-10],[84,-24,97,0]],4,"#f4f3df")}),ft(n,5,()=>{let e=[[94,-20],[116,-24,124,-4],[126,16,110,20],[104,20,104,13],[92,13],[84,0,94,-20]];n.save(),n.translate(105,0),n.rotate(Math.PI/2),Bt(n,0,-5,20,"#ecebd6",5.5),Ne(n,[[-11,8],[11,8],[9,22],[-9,22]],"#ecebd6",5),n.fillStyle="#ecebd6",n.fillRect(-9,4,18,8),Bt(n,-8,-4,5.6,"#0f2a20",0),Bt(n,8,-4,5.6,"#0f2a20",0),Bt(n,-8,-4,2.4,"#8dffc4",0),Bt(n,8,-4,2.4,"#8dffc4",0),Et(n,[[-3,14],[-3,21]],2.6,ln),Et(n,[[4,14],[4,21]],2.6,ln),n.restore()}),nn(n,"#59f2a1","#e4fff0",55)}};function Gu(n,e){fy[e](n),n.save(),n.globalCompositeOperation="destination-out",n.beginPath(),n.arc(0,0,Jt-2.5,0,ht),n.fill(),n.restore()}var Ns=Math.PI*2,Wi=272,oa=80,Wu=n=>n&&n.stops?Wu(n.stops[n.stops.length>>1]):typeof n=="string"&&n[0]==="#"?n:null;function dy(){let n=[],e=[],t={M:[1,0,0,1,0,0],fillStyle:"#000",strokeStyle:"#000",lineWidth:1,shadowBlur:0,globalAlpha:1,clip:!1,erase:!1},i=[],s=(d,u)=>{let p=t.M;return[p[0]*d+p[2]*u+p[4],p[1]*d+p[3]*u+p[5]]},r=()=>Math.sqrt(Math.abs(t.M[0]*t.M[3]-t.M[1]*t.M[2])),a=()=>i[i.length-1],o=(d,u,p,g,S,h)=>{let[x,v,y,_,T,M]=t.M;t.M=[x*d+y*u,v*d+_*u,x*p+y*g,v*p+_*g,x*S+y*h+T,v*S+_*h+M]},l=(d,u)=>{for(let p=1;p<=d;p++)a().p.push(s(...u(p/d)))},c=()=>{let d={stops:[],addColorStop(u,p){d.stops.push(p)}};return d},f={save(){e.push({...t})},restore(){t=e.pop()||t},translate(d,u){o(1,0,0,1,d,u)},scale(d,u){o(d,0,0,u,0,0)},rotate(d){o(Math.cos(d),Math.sin(d),-Math.sin(d),Math.cos(d),0,0)},beginPath(){i=[]},closePath(){a()&&(a().closed=!0)},moveTo(d,u){i.push({p:[s(d,u)],l:[d,u]})},lineTo(d,u){if(!a())return f.moveTo(d,u);a().p.push(s(d,u)),a().l=[d,u]},quadraticCurveTo(d,u,p,g){let[S,h]=a().l;l(6,x=>{let v=1-x;return[v*v*S+2*v*x*d+x*x*p,v*v*h+2*v*x*u+x*x*g]}),a().l=[p,g]},bezierCurveTo(d,u,p,g,S,h){let[x,v]=a().l;l(8,y=>{let _=1-y;return[_*_*_*x+3*_*_*y*d+3*_*y*y*p+y*y*y*S,_*_*_*v+3*_*_*y*u+3*_*y*y*g+y*y*y*h]}),a().l=[S,h]},arc(d,u,p,g,S,h){let x=S-g;h&&x>0&&(x-=Ns),!h&&x<0&&(x+=Ns);let v=Math.abs(x)>Ns-.01,y=Math.max(4,Math.min(64,Math.ceil(Math.abs(x)*Math.sqrt(p*r())*1.15)));if(v){i.push({p:Array.from({length:y},(_,T)=>s(d+Math.cos(T/y*Ns)*p,u+Math.sin(T/y*Ns)*p)),closed:!0,r:p*r(),c:s(d,u),l:[d+p,u]});return}(!a()||a().r)&&i.push({p:[]});for(let _=0;_<=y;_++){let T=g+x*_/y;a().p.push(s(d+Math.cos(T)*p,u+Math.sin(T)*p))}a().l=[d+Math.cos(S)*p,u+Math.sin(S)*p]},rect(d,u,p,g){f.moveTo(d,u),f.lineTo(d+p,u),f.lineTo(d+p,u+g),f.lineTo(d,u+g),f.closePath()},clip(){t.clip=!0},createLinearGradient:c,createRadialGradient:c,fillRect(){},strokeRect(){},fillText(){},strokeText(){},setLineDash(){},drawImage(){},measureText:()=>({width:10}),fill(){let d=Wu(t.fillStyle),u=i.length&&i[0].r>78;if(!d||t.erase||t.globalAlpha<.6||t.clip&&!u||d==="#05060a"||!i.length||i[0].p.length<3)return;let p=i[0],g=i.slice(1).filter(S=>S.r&&p.r&&S.r<p.r);p.r&&p.r<66&&Math.hypot(...p.c)<2||n.push({p:p.p,holes:g.map(S=>S.p),c:d,neon:t.shadowBlur>0})},stroke(){let d=Wu(t.strokeStyle),u=t.lineWidth*r();if(!(!d||t.erase||t.globalAlpha<.6||t.clip||d==="#05060a"||u<(t.shadowBlur>0?2.5:4))){for(let p of i)if(p.r){if(p.r<62)continue;let g=p.p.length,S=h=>Array.from({length:g},(x,v)=>[p.c[0]+Math.cos(v/g*Ns)*h,p.c[1]+Math.sin(v/g*Ns)*h]);n.push({p:S(p.r+u/2),holes:[S(p.r-u/2)],c:d,neon:t.shadowBlur>0})}else if(p.p.length>1){let g=p.closed?[...p.p,p.p[0]]:p.p,S=[],h=[];g.forEach((x,v)=>{let y=g[Math.max(0,v-1)],_=g[Math.min(g.length-1,v+1)],T=Math.hypot(_[0]-y[0],_[1]-y[1])||1,M=-(_[1]-y[1])/T*u/2,m=(_[0]-y[0])/T*u/2;S.push([x[0]+M,x[1]+m]),h.unshift([x[0]-M,x[1]-m])}),n.push({p:[...S,...h],holes:[],c:d,neon:t.shadowBlur>0})}}}};for(let d of["fillStyle","strokeStyle","lineWidth","shadowBlur","globalAlpha"])Object.defineProperty(f,d,{get:()=>t[d],set:u=>{t[d]=u}});return Object.defineProperty(f,"globalCompositeOperation",{set:d=>{t.erase=d==="destination-out"},get:()=>"source-over"}),{g:f,out:n}}var py=n=>{let e=0;for(let t=0,i=n.length-1;t<n.length;i=t++)e+=n[i][0]*n[t][1]-n[t][0]*n[i][1];return Math.abs(e/2)},Sp=(n,e,t)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++)n[s][1]>t!=n[r][1]>t&&e<(n[r][0]-n[s][0])*(t-n[s][1])/(n[r][1]-n[s][1])+n[s][0]&&(i=!i);return i};function Vu(n,e){let t=n.attributes.position,i=[];for(let r=0;r<t.count;r+=3)(t.getY(r)>e||t.getY(r+1)>e||t.getY(r+2)>e)&&i.push(r,r+1,r+2);let s=new Ut;for(let r of["position","normal","uv","color"]){let a=n.attributes[r];if(!a)continue;let o=new Float32Array(i.length*a.itemSize);i.forEach((l,c)=>{for(let f=0;f<a.itemSize;f++)o[c*a.itemSize+f]=a.array[l*a.itemSize+f]}),s.setAttribute(r,new an(o,a.itemSize))}return s}function Xu(n,e,t,i,s,r){let{g:a,out:o}=dy();(n==="crown"?Gu:ku)(a,e);let l=t/128,c=new Float32Array(oa*oa),f=Wi/oa,d=[],u=[],p=[],g=0,S=0;if(n==="crown"){let m=7;for(let L of e)m=(m*31+L.charCodeAt(0))%9973;let E=5+m%3;for(let L of o){let R=Math.max(...L.p.map(([O,B])=>Math.hypot(O,B))),D=Math.min(...L.p.map(([O,B])=>Math.hypot(O,B)));R>78&&D>R*.97&&(L.p=L.p.map(([O,B])=>{let C=(Math.atan2(B,O)/Ns+1)%1*E,F=Math.floor(C),Z=C-F,Y=1-(.1+.14*(m*(F+3)*7%10)/10)*(Z<.82?1-Z/.82:(Z-.82)/.18);return[O*Y,B*Y]}))}}for(let m of o){let E=py(m.p);if(E<55)continue;let L=1e9,R=-1e9,D=1e9,O=-1e9;for(let[ve,$e]of m.p)L=Math.min(L,ve),R=Math.max(R,ve),D=Math.min(D,$e),O=Math.max(O,$e);let B=[],C=ve=>Math.max(0,Math.min(oa-1,Math.floor((ve+Wi/2)/f)));for(let ve=C(D);ve<=C(O);ve++)for(let $e=C(L);$e<=C(R);$e++){let Mt=($e+.5)*f-Wi/2,de=(ve+.5)*f-Wi/2;Sp(m.p,Mt,de)&&!m.holes.some(Le=>Sp(Le,Mt,de))&&B.push(ve*oa+$e)}let F=B.length?B.map(ve=>c[ve]).sort((ve,$e)=>ve-$e):[c[C((D+O)/2)*oa+C((L+R)/2)]],Z=n==="crown"&&m.holes.length&&E>9e3,Y=Z?.03*S++:Math.min(s*1.7,F[Math.floor(F.length*.62)]),ne=s*(E>9e3?.8:E>1300?1:E>350?.62:.4),G=Math.min(Y+ne,n==="crown"?s*2.1:9);for(let ve of B)c[ve]=Math.max(c[ve],G);let te=ve=>ve.map($e=>new me($e[0]*l,$e[1]*l)),ie=new Vn(te(m.p));for(let ve of m.holes)ie.holes.push(new Qs(te(ve)));let ae=Math.min(.045,Math.sqrt(E)*l*.09),Ie=8e-4*(g++%40),Q;try{Q=new Jn(ie,{depth:Math.max(.02,G-ae),bevelEnabled:!0,bevelThickness:ae,bevelSize:ae,bevelOffset:-ae*.5,bevelSegments:1,curveSegments:1})}catch{continue}Q=Q.index?Q.toNonIndexed():Q,Q.rotateX(Math.PI/2).translate(0,i+G-ae*1+Ie,0);let ye=new He(m.c),Pe=Q.attributes.position,Ye=Q.attributes.uv,_e=new Float32Array(Pe.count*3);for(let ve=0;ve<Pe.count;ve++){let $e=Pe.getX(ve),Mt=Pe.getZ(ve);Ye.setXY(ve,.5+$e/l/Wi,.5-Mt/l/Wi),r&&Pe.setY(ve,Pe.getY(ve)+r*Math.max(0,1-Math.hypot($e,Mt)/t)),_e.set([ye.r,ye.g,ye.b],ve*3)}Q.setAttribute("color",new an(_e,3));let Me=Q.groups[0].count,qt=(ve,$e)=>{let Mt=new Ut;for(let de of["position","normal","uv","color"]){let Le=Q.attributes[de];Mt.setAttribute(de,new an(Le.array.slice(ve*Le.itemSize,$e*Le.itemSize),Le.itemSize))}return Mt};m.neon?p.push(Vu(qt(0,Pe.count),i+.03)):(d.push(Vu(qt(0,Me),i+.03)),u.push(Vu(qt(Me,Pe.count),i+.03)))}let h=m=>(m=m.filter(E=>E.attributes.position.count)).length?kt(m):null,x={cap:h(d),side:h(u),neon:h(p)},v=h([...d,...u,...p]);for(let m of["normal","uv","color"])v.deleteAttribute(m);let y=oh(v,.002);y.computeVertexNormals(),x.ink=y;let _=document.createElement("canvas");_.width=_.height=512;let T=_.getContext("2d");T.scale(512/Wi,512/Wi),T.translate(Wi/2,Wi/2),(n==="crown"?Gu:ku)(T,e);let M=new bs(_);return M.colorSpace=un,M.anisotropy=4,x.map=M,x}var my=Math.PI*2,gy={sweep:[[0,0],[.25,.3],[.55,.62],[.86,1],[.9,.62],[1,0]],axe:[[0,.05],[.12,.78],[.24,.66],[.36,.96],[.48,.82],[.62,1],[.74,.8],[.88,.86],[1,.02]],moon:[[0,0],[.18,.55],[.4,.82],[.66,.8],[.94,1],[1,.3]],ram:[[0,.1],[.1,.84],[.45,1],[.7,.88],[.8,.45],[1,.12]],claw:[[0,0],[.4,.34],[.8,1],[1,.05]],step:[[0,.08],[.2,.46],[.34,.4],[.52,.76],[.64,.66],[.84,1],[1,.08]],flame:[[0,0],[.16,.5],[.26,.26],[.48,.8],[.58,.5],[.84,1],[1,0]],bolt:[[0,0],[.3,.8],[.44,.42],[.72,1],[1,0]]},bp={vibrosword:["#ff2a55",[["sweep",0,.43,1],["sweep",.47,.34,.8],["claw",.85,.12,.5]]],chainaxe:["#ff2a55",[["axe",0,.27,1],["axe",.34,.22,.82],["axe",.64,.25,.93],["claw",.91,.08,.45]]],plasmascythe:["#b44dff",[["moon",0,.4,1],["moon",.46,.3,.86],["claw",.8,.16,.7]]],hydrohammer:["#ff2a55",[["ram",0,.26,1],["ram",.3,.16,.72],["ram",.5,.24,.94],["ram",.79,.16,.66]]],gatling:["#14c4f5",[["step",0,.27,1],["claw",.3,.12,.7],["step",.45,.22,.86],["claw",.7,.1,.62],["claw",.83,.13,.8]]],shotgun:["#ff7a1a",[["ram",0,.2,1],["claw",.22,.1,.6],["ram",.35,.18,.84],["claw",.56,.1,.7],["ram",.69,.19,.93],["claw",.9,.08,.5]]],railgun:["#14c4f5",[["sweep",.02,.5,1],["step",.56,.24,.78],["claw",.84,.13,.6]]],smartpistol:["#2fe39a",[["step",0,.3,1],["claw",.34,.12,.62],["step",.5,.27,.88],["claw",.82,.14,.7]]],missilepod:["#ffb400",[["step",0,.2,.92],["sweep",.24,.24,1],["step",.52,.18,.76],["sweep",.73,.23,.9]]],grenade:["#8bd943",[["claw",0,.18,1],["claw",.2,.13,.72],["claw",.36,.17,.92],["claw",.55,.12,.66],["claw",.69,.16,.97],["claw",.87,.11,.6]]],flamer:["#ff5a1f",[["flame",0,.36,1],["flame",.39,.26,.8],["flame",.68,.29,.92]]],emp:["#3d7bff",[["bolt",0,.21,1],["bolt",.23,.14,.7],["bolt",.39,.19,.9],["bolt",.6,.13,.64],["bolt",.75,.2,.96]]]};function Ep(n,e=1.2,t=1.42,i=2.62){let[s,r]=bp[n]||bp.vibrosword,a=new He(s),o=new He("#2b3650"),l=new He("#46556f"),c=new He("#e8f1fa"),f=new He("#93a5bb"),d=new He("#141a26"),u=[],p=[],g=[],S=(v,y,_,T,M=u)=>{if(M.push(...v,...y,..._),T)for(let m=0;m<3;m++)p.push(T.r,T.g,T.b)},h=(v,y,_,T,M,m)=>{S(v,y,_,M,m),S(v,_,T,M,m)};r.forEach(([v,y,_,T])=>{let M=gy[v],m=M.map(([R,D])=>{let O=t+(i-t)*D*T,B=ne=>-(y+R*_)*my-.42*Math.max(0,ne-t)/(i-t),C=1+.1*D*T,F=(ne,G)=>{let te=B(ne);return[Math.cos(te)*ne,G,Math.sin(te)*ne]},Z=e+(O-e)*.5,Y=e+(O-e)*.8;return[F(e,C+.16),F(Z,C+.2+.12*D),F(Y,C+.13),F(O,C-.03),F(Y,C-.15),F(e,C-.2)]});for(let R=0;R+1<m.length;R++){let D=m[R],O=m[R+1],B=R===m.length-2;h(D[0],D[1],O[1],O[0],B?o:a),h(D[1],D[2],O[2],O[1],B?o:R%2?l:o),h(D[2],D[3],O[3],O[2],B?f:c),h(D[3],D[4],O[4],O[3],d),h(D[4],D[5],O[5],O[4],d),h(D[5],D[0],O[0],O[5],d);let C=(F,Z)=>[F[0],F[1]+Z,F[2]];B||h(C(D[1],.012),C(D[1].map((F,Z)=>F+(D[2][Z]-F)*.16),.014),C(O[1].map((F,Z)=>F+(O[2][Z]-F)*.16),.014),C(O[1],.012),null,g)}let E=m[0],L=m[m.length-1];for(let R=1;R<5;R++)S(E[0],E[R+1],E[R],f),S(L[0],L[R],L[R+1],f)});let x=(v,y)=>{let _=0;for(let M=0;M<v.length;M+=9)_+=v[M]*(v[M+4]*v[M+8]-v[M+5]*v[M+7])-v[M+1]*(v[M+3]*v[M+8]-v[M+5]*v[M+6])+v[M+2]*(v[M+3]*v[M+7]-v[M+4]*v[M+6]);if(y&&_<0)for(let M=0;M<v.length;M+=9)for(let m=0;m<3;m++)[v[M+3+m],v[M+6+m]]=[v[M+6+m],v[M+3+m]];let T=new Ut;return T.setAttribute("position",new ct(v,3)),y&&T.setAttribute("color",new ct(y,3)),T.computeVertexNormals(),T};return{body:x(u,p),edge:x(g),col:s}}var Xi=Math.PI*2,Ot=(n,e,t)=>new H(n,e,t);function Tp({paint:n,neon:e,inkMat:t,inkOf:i,cvTex:s,once:r,cel:a}){let o=C=>{C=C.index?C.toNonIndexed():C;for(let F of Object.keys(C.attributes))["position","normal","uv"].includes(F)||C.deleteAttribute(F);return C.computeVertexNormals(),C},l=C=>(C=C.index?C.toNonIndexed():C,C),c=(C,F,Z,Y=0,ne=0,G=0,te=.07)=>{let ie=new Vn,ae=C/2-te,Ie=F/2-te,Q=Math.min(ae,Ie)*.35;return[[-ae+Q,-Ie],[ae-Q,-Ie],[ae,-Ie+Q],[ae,Ie-Q],[ae-Q,Ie],[-ae+Q,Ie],[-ae,Ie-Q],[-ae,-Ie+Q]].forEach((ye,Pe)=>ie[Pe?"lineTo":"moveTo"](...ye)),ie.closePath(),o(new Jn(ie,{depth:Z-2*te,bevelEnabled:!0,bevelSize:te,bevelThickness:te,bevelSegments:1}).translate(Y,ne,G-Z/2+te))},f=(C,F,Z,Y,ne=16)=>l(new Un(C,ne,ne>>1).translate(F,Z,Y)),d=(C,F)=>new er(C.map(Z=>new me(...Z)),F),u=(C,F,Z)=>C.applyQuaternion(new Gn().setFromUnitVectors(Ot(0,1,0),F.clone().normalize())).translate(Z.x,Z.y,Z.z),p=(C,F,Z,Y=Z,ne=8)=>{let G=F.clone().sub(C);return o(u(new on(Y,Z,G.length(),ne),G,C.clone().add(F).multiplyScalar(.5)))},g=(C,F,Z,Y,ne=14)=>o(u(new on(C*.86,C,F,ne),Z,Y));function S(C,F,Z,Y=10,ne=7,G=1){let te=new Si(C),ie=l(new $n(te,Y,1,ne)),ae=ie.attributes.position,Ie=ie.attributes.uv,Q=Ot(0,0,0);for(let ye=0;ye<ae.count;ye++){let Pe=Ie.getX(ye),Ye=F+(Z-F)*Pe;te.getPointAt(Pe,Q),ae.setXYZ(ye,Q.x+(ae.getX(ye)-Q.x)*Ye*G,Q.y+(ae.getY(ye)-Q.y)*Ye,Q.z+(ae.getZ(ye)-Q.z)*Ye)}return o(ie)}let h=()=>n(8558260,{metalness:.32,roughness:.34}),x=()=>n(12899044,{metalness:.5,roughness:.26}),v=()=>n(2898e3,{metalness:.5,roughness:.4}),y=()=>n(16569866,{metalness:.2,roughness:.4}),_=()=>r("mR",()=>e(16719685,1.35)),T=()=>r("mC",()=>e(3528959,1.7)),M=()=>r("mH",()=>new St({color:new He(3,3,3)})),m=(C,F)=>r("mb"+C,()=>{let Z=new Map,Y=[];for(let[G,te,ie]of F())Z.has(te)||Z.set(te,[]),Z.get(te).push(G),ie||Y.push(G);let ne=[...Z].map(([G,te])=>({g:kt(te),m:G}));return ne.ink=Y.length?i(kt(Y)):null,ne});function E(C,F,Z=0,Y=0,ne=0){let G=new at;G.position.set(Z,Y,ne);for(let te of C){let ie=new tt(te.g,te.m);ie.castShadow=!te.m.isMeshBasicMaterial,ie.receiveShadow=ie.castShadow,ie.userData.m=te.m,G.add(ie)}return C.ink&&G.add(new tt(C.ink,t)),F.add(G),G}let L={};L[0]=()=>{let C=new at,F=new at;C.add(F);let Z=(G,te,ie,ae)=>{let Ie=new Un(1,9,7,0,Xi,0,Math.PI*.5);return Ie.scale(1.5*ie,.98*ie,1.3*ie).translate(0,ae,0),Ie};E(m("crab",()=>{let G=[],te=(ie,ae,Ie,Q)=>{let ye=o(Z(0,0,ie,ae)),Pe=ye.attributes.position;for(let Ye=0;Ye<Pe.count;Ye++)Pe.setX(Ye,Math.max(Ie,Math.min(Q,Pe.getX(Ye))));return o(ye)};G.push([te(.95,1.32,-9,9),v()],[te(1.03,1.32,-.36,.36),h()],[te(1,1.32,.46,9),h()],[te(1,1.32,-9,-.46),h()]),G.push([o(d([[0,.78],[.75,.8],[1.26,1.08],[1.32,1.3],[0,1.34]],12).scale(1.12,1,1)),v()]),G.push([c(.62,.16,.5,0,2.3,.1),x()],[c(.4,.06,.12,0,2.4,.2,.02),T(),1],[c(.4,.06,.12,0,2.4,-.02,.02),T(),1]);for(let ie of[-1,1])G.push([c(.66,.78,1.1,ie*1.5,1.62,.1,.12),h()],[c(.2,.5,.72,ie*1.86,1.62,.12,.06),x()],[f(.17,ie*1.5,1.66,.68),_(),1],[g(.25,.1,Ot(0,0,1),Ot(ie*1.5,1.66,.65)),v()],[c(.34,.07,.5,ie*.92,2.13,.05,.02).rotateZ(0),y()]);for(let[ie,ae,Ie]of[[0,1.66,.19],[-.4,1.4,.23],[.4,1.4,.23]])G.push([g(Ie+.09,.2,Ot(ie*.35,.25,1),Ot(ie,ae,1.18-(ae-1.4)*.5)),v()],[f(Ie,ie*1.03,ae+.02,1.25-(ae-1.4)*.5),_(),1]);for(let ie of[-1,1])G.push([S([Ot(ie*.26,1.06,1.12),Ot(ie*.36,.84,1.42),Ot(ie*.1,.6,1.5)],.13,.03,6,6),x()]);return G}),F);let Y=[];for(let G of[-1,1])for(let te of[0,1,2]){let ie=[.55,-.15,-.8][te],ae=E(m("leg"+G+te,()=>{let Ie=Ot(0,0,0),Q=Ot(G*.82,.42,[.32,0,-.35][te]),ye=Ot(G*1.24,-1.12,[.55,0,-.6][te]),Pe=[[p(Ie,Q,.2,.17),v()],[f(.25,Q.x,Q.y,Q.z,10),x()]];return Pe.push([S([Q,Q.clone().lerp(ye,.42).add(Ot(G*.26,.1,0)),ye],.3,.03,8,6,.8),h()],[c(.1,.42,.14,Q.x+G*.32,Q.y-.42,Q.z,.03),y()]),Pe}),C,G*1.18,1.14,ie);ae.userData.s=G,ae.userData.p=(te+(G>0?1:0))%2,Y.push(ae)}let ne=[-1,1].map(G=>{let te=E(m("arm"+G,()=>[[p(Ot(0,0,0),Ot(G*.34,.05,.62),.19,.17),v()],[f(.24,G*.34,.05,.62,10),x()],[S([Ot(G*.34,.05,.6),Ot(G*.42,.02,1),Ot(G*.16,0,1.3)],.34,.24,6,7),h()],[S([Ot(G*.3,0,1.2),Ot(G*.38,0,1.62),Ot(G*-.1,0,2.02)],.26,.03,8,6),x()]]),C,G*.86,.98,.75),ie=E(m("jaw"+G,()=>[[S([Ot(0,0,0),Ot(G*-.34,0,.34),Ot(G*-.22,0,.82)],.2,.03,8,6),x()]]),te,G*.12,0,1.18);return{A:te,J:ie,s:G}});return{root:C,step(G,te){let ie=Math.min(1,te.v/60),ae=G*(6+ie*9);F.position.y=.05*Math.sin(ae*2)*(.4+ie),F.rotation.z=.05*Math.sin(ae)*ie,Y.forEach(Ie=>{let Q=Math.sin(ae+Ie.userData.p*Math.PI);Ie.rotation.z=Ie.userData.s*Math.max(0,Q)*.3*(.18+ie),Ie.rotation.y=Math.cos(ae+Ie.userData.p*Math.PI)*.26*ie});for(let Ie of ne){let Q=Math.pow(Math.max(0,Math.sin(G*3.2+Ie.s)),6);Ie.J.rotation.y=Ie.s*(-.34+.42*Q),Ie.A.rotation.y=Ie.s*.12*Math.sin(G*1.6),Ie.A.rotation.x=-.12-.1*Math.sin(G*2.1+Ie.s)}}}},L[2]=()=>{let C=new at,F=new at;C.add(F);let Z=1.62,Y=Z+.34,ne=ie=>ie.rotateZ(-Math.PI/2),G=E(m("wheel",()=>{let ie=[];ie.push([o(ne(d([[1.1,-.62],[1.42,-.62],[Z,-.42],[Z,.42],[1.42,.62],[1.1,.62],[1.1,-.62]].reverse(),22))),v()]);for(let ae=0;ae<22;ae++)ie.push([c(1.02,.12,.26,0,Z+.02,0,.03).rotateX(ae/22*Xi),h()]);for(let ae of[-1,1]){let Ie=[[0,ae*.5],[.55,ae*.62],[.98,ae*.5],[1.14,ae*.46],[1.14,ae*.3],[0,ae*.3]];ie.push([o(ne(d(ae>0?Ie.reverse():Ie,18))),h()]),ie.push([ne(new Fn(1.2,.085,6,30).rotateX(Math.PI/2).translate(0,ae*.58,0)).toNonIndexed(),x()]);for(let Q=0;Q<6;Q++)ie.push([c(.08,.34,.2,ae*.6,.8,0,.02).rotateX(Q/6*Xi),Q%2?_():y(),Q%2]),ie.push([g(.07,.1,Ot(ae,0,0),Ot(ae*.6,.86,0),6).rotateX((Q+.5)/6*Xi),x()])}for(let[ae,Ie,Q]of[[-.36,0,11],[0,.5,11],[.36,0,11]])for(let ye=0;ye<Q;ye++)ie.push([o(new Ks(.17,.46,7).translate(ae,Z+.26,0).rotateX((ye+Ie)/Q*Xi)),x()]);return ie}),F,0,Y,0);E(m("pods",()=>{let ie=[[p(Ot(-1.05,0,0),Ot(1.05,0,0),.2,.2,10),v()]];for(let ae of[-1,1])ie.push([c(.5,.56,1.1,ae*1.18,0,.1,.1),h()],[c(.08,.26,.5,ae*1.45,.04,0,.02),_(),1],[c(.3,.08,.6,ae*1.18,.3,.1,.03),y()]),ie.push([p(Ot(ae*1.18,0,.6),Ot(ae*1.18,0,1.16),.2,.2,8),x()],[g(.13,.03,Ot(0,0,1),Ot(ae*1.18,0,1.18),8),_(),1]);return ie}),F,0,Y,0);let te=0;return{root:C,step(ie,ae,Ie){te+=Ie*(ae.v>25?ae.v/22.8/Z:2.2),G.rotation.x=te;let Q=ae.v>60?0:1;F.rotation.z=.07*Math.sin(ie*2.3)*Q,F.position.y=Math.abs(Math.sin(ie*17))*.05}}};let R=()=>r("veins",()=>s(512,256,C=>{let F=C.createLinearGradient(0,0,0,256);F.addColorStop(0,"#2a6fd0"),F.addColorStop(.3,"#2b2f8c"),F.addColorStop(1,"#3a1f78"),C.fillStyle=F,C.fillRect(0,0,512,256),C.lineCap=C.lineJoin="round";for(let[Z,Y]of[[24,"rgba(53,216,255,.28)"],[12,"#35d8ff"],[4,"#eaffff"]]){C.lineWidth=Z,C.strokeStyle=Y;for(let ne=0;ne<8;ne++){let G=ne*64+32;C.beginPath(),C.moveTo(G,70),C.bezierCurveTo(G+26,96,G-24,118,G+6,150),C.stroke(),C.beginPath(),C.moveTo(G+32,118),C.lineTo(G+32+(ne%2?9:-9),146),C.stroke()}C.beginPath();for(let ne=0;ne<=32;ne++)C[ne?"lineTo":"moveTo"](ne*16,200+(ne%2?10:-10));C.stroke()}})),D={value:0},O=C=>{let F=C.clone(),Z=C.onBeforeCompile;return F.onBeforeCompile=Y=>{Z&&Z(Y),Y.uniforms.sw=D,Y.vertexShader=`uniform float sw;
`+Y.vertexShader.replace(/#include <begin_vertex>|vec3 transformed = position \+ normal \* 0.042;/,ne=>ne+`
{ float k = max(0., -position.y), a = atan(position.z, position.x); transformed.x += sin(sw * 3.2 + position.y * 2.1 + a * 2.) * k * .16; transformed.z += cos(sw * 2.7 + position.y * 2.4 + a * 3.) * k * .16; }`)},F.customProgramCacheKey=()=>"sway"+(C===t),F};L[5]=()=>{let C=new at,F=new at;C.add(F);let Z=E(r("mbbell",()=>{let G=d([[1.42,-.06],[1.62,.02],[1.66,.2],[1.55,.62],[1.24,1.06],[.78,1.36],[.36,1.48],[0,1.5]],32),te=r("bellM",()=>a(new fn({map:R(),emissive:16777215,emissiveMap:R(),emissiveIntensity:.55,metalness:.25,roughness:.16,envMapIntensity:1.5}))),ie=[{g:G,m:te}];return ie.ink=i(G),ie}),F);E(m("jelly",()=>{let G=[[o(d([[0,-.34],[.8,-.34],[1.3,-.2],[1.5,.02],[0,.04]],18)),v()],[f(.42,0,1.44,0).scale(1,1,1),T(),1],[new Fn(.48,.09,8,24).rotateX(Math.PI/2).translate(0,1.47,0).toNonIndexed(),x()]];for(let te=0;te<6;te++){let ie=te/6*Xi+Math.PI/2,ae=Ot(Math.cos(ie),-.12,Math.sin(ie));G.push([g(.33,.36,ae,ae.clone().multiplyScalar(1.56),12),h()],[f(.22,ae.x*1.72,ae.y*1.7,ae.z*1.72),_(),1])}return G}),F);let Y=r("mbcables",()=>{let G=[[],[],[]],te=[];for(let ae=0;ae<9;ae++){let Ie=ae/9*Xi+.2,Q=ae%3?.95:.5,ye=1.5+ae*7%4*.22,Pe=Math.cos(Ie),Ye=Math.sin(Ie),_e=Ot(Pe*Q*1.55,-ye,Ye*Q*1.55);G[ae%3].push(S([Ot(Pe*Q,-.25,Ye*Q),Ot(Pe*Q*1.05,-ye*.5,Ye*Q*1.05),_e],.12,.06,9,6)),te.push(S([_e,_e.clone().add(Ot(Pe*.05,-.36,Ye*.05))],.15,.02,3,6))}let ie=[[G[0],O(x())],[G[1],O(y())],[G[2],O(h())],[te,O(_())]].map(([ae,Ie])=>({g:kt(ae),m:Ie}));return ie.ink=i(kt([...G.flat(),...te])),ie.inkM=O(t),ie}),ne=E(Y,F);return ne.children[ne.children.length-1].material=Y.inkM,{root:C,step(G,te){D.value=G;let ie=Math.sin(G*3.4);F.position.y=2.45+.16*Math.sin(G*1.9),Z.scale.set(1-.05*ie,1+.07*ie,1-.05*ie),F.rotation.x=Math.min(.35,te.v/900),F.rotation.z=.06*Math.sin(G*1.3)}}};let B={};return{has:C=>!!L[C],take(C){let F=(B[C]||(B[C]=[])).pop()||L[C]();return F.all||(F.all=[],F.root.traverse(Z=>{Z.isMesh&&Z.userData.m&&(Z.userData.m=Z.material,F.all.push(Z))})),F.yaw=null,F},give(C,F){B[C].push(F)},step(C,F,Z,Y){C.yaw==null&&(C.yaw=Y.dir||0);let ne=(Y.dir==null?0:Y.dir-C.yaw)%Xi;if(ne>Math.PI&&(ne-=Xi),ne<-Math.PI&&(ne+=Xi),C.yaw+=ne*(1-Math.exp(-Z*9)),C.root.rotation.y=C.yaw,C.step(F+(C.ph||(C.ph=Math.random()*9)),Y,Z),C.hot!==Y.flash){C.hot=Y.flash;for(let G of C.all)G.material=Y.flash?M():G.userData.m}}}}var Qn=Math.PI*2,qu=(n,e,t)=>Math.max(e,Math.min(t,n)),Do=40,Pn=26;function wp({gridFloor:n,scene:e,U:t,paint:i,steel:s,neon:r,inkMat:a,inkOf:o,cvTex:l,add:c,glowTex:f,colOf:d,once:u,cel:p,CYAN:g,PINK:S}){let h=A=>A/t,x=270,v=470,y=A=>(A-x)/t,_=A=>(A-v)/t,T=A=>{A=A.index?A.toNonIndexed():A;for(let P of Object.keys(A.attributes))["position","normal","uv"].includes(P)||A.deleteAttribute(P);return A.morphAttributes={},A},M=(A,P,U,V=0,ee=0,W=0)=>new wn(h(A),h(P),h(U)).translate(h(V),h(ee),h(W)),m=(A,P,U,V=20,ee=0)=>new on(h(A),h(P),h(U),V).translate(0,h(ee+U/2),0),E=(A,P,U=0,V=36)=>new Fn(h(A),h(P),8,V).rotateX(Math.PI/2).translate(0,h(U),0),L=(A,P,U=.5)=>new $t(h(A),h(P)).rotateX(-Math.PI/2).translate(0,h(U),0),R=(A,P=.5,U=40)=>new ls(h(A),U).rotateX(-Math.PI/2).translate(0,h(P),0);function D(A,P,U,V,ee=[0,0,1,0,1,1,0,1]){let W=new Ut,X=[A,P,U,A,U,V],oe=[0,1,2,0,2,3];return W.setAttribute("position",new ct(X.flat(),3)),W.setAttribute("uv",new ct(oe.flatMap(j=>[ee[j*2],ee[j*2+1]]),2)),W.computeVertexNormals(),W}function O(A,P,U){let V=new H(...A),ee=new H(...P),W=V.distanceTo(ee),X=new on(U,U,W,6);return X.applyQuaternion(new Gn().setFromUnitVectors(new H(0,1,0),ee.clone().sub(V).normalize())),X.translate((V.x+ee.x)/2,(V.y+ee.y)/2,(V.z+ee.z)/2)}let B=A=>(A.wrapS=A.wrapT=Li,A.anisotropy=8,A),C=A=>B(Object.assign(new vn(A),{colorSpace:un,needsUpdate:!0})),F=()=>u("hazT",()=>B(l(64,64,A=>{A.fillStyle="#fcee0a",A.fillRect(0,0,64,64),A.fillStyle="#0b0b0f";for(let P of[-64,0,64])A.beginPath(),A.moveTo(P,64),A.lineTo(P+32,64),A.lineTo(P+96,0),A.lineTo(P+64,0),A.fill()}))),Z=(A=16777215)=>u("hazM"+A,()=>p(new fn({map:F(),color:A,metalness:.35,roughness:.42}))),Y=u("ledT",()=>B(l(128,8,A=>{A.fillStyle="#000",A.fillRect(0,0,128,8),A.fillStyle="#fff",A.fillRect(0,0,26,8)}))),ne=u("chevT2",()=>B(l(64,64,A=>{let P=A.createLinearGradient(0,64,0,0);P.addColorStop(0,"#123a6a"),P.addColorStop(1,"#5a1f6e"),A.fillStyle=P,A.fillRect(0,0,64,64),A.lineWidth=11,A.lineJoin="round",A.strokeStyle="#dff8ff",A.beginPath(),A.moveTo(8,48),A.lineTo(32,20),A.lineTo(56,48),A.stroke()}))),G=u("windT",()=>B(l(128,256,A=>{A.lineCap="round";for(let P=0;P<9;P++){let U=8+P*14,V=P*97%256,ee=50+P*31%60;for(let W of[0,256,-256]){let X=A.createLinearGradient(0,V+W+ee,0,V+W);X.addColorStop(0,"rgba(210,255,246,0)"),X.addColorStop(1,"rgba(230,255,250,.95)"),A.strokeStyle=X,A.lineWidth=4,A.beginPath(),A.moveTo(U,V+W+ee),A.lineTo(U,V+W),A.moveTo(U-6,V+W+9),A.lineTo(U,V+W),A.lineTo(U+6,V+W+9),A.stroke()}}}))),te=u("swirlT",()=>l(256,256,A=>{A.translate(128,128);let P=A.createRadialGradient(0,0,8,0,0,126);P.addColorStop(0,"#fff"),P.addColorStop(.25,"rgba(255,255,255,.55)"),P.addColorStop(1,"rgba(255,255,255,.12)"),A.fillStyle=P,A.beginPath(),A.arc(0,0,126,0,Qn),A.fill(),A.strokeStyle="#fff",A.lineCap="round";for(let U=0;U<5;U++){A.beginPath();for(let V=0;V<=30;V++){let ee=U*Qn/5+V*.12,W=14+V*3.6;A[V?"lineTo":"moveTo"](Math.cos(ee)*W,Math.sin(ee)*W)}A.lineWidth=9,A.stroke()}})),ie=u("hexT",()=>B(l(128,111,A=>{A.fillStyle="rgba(255,255,255,.22)",A.fillRect(0,0,128,111),A.strokeStyle="#fff",A.lineWidth=5;let P=(U,V)=>{A.beginPath();for(let ee=0;ee<6;ee++)A[ee?"lineTo":"moveTo"](U+Math.cos(ee*Qn/6)*37,V+Math.sin(ee*Qn/6)*37);A.closePath(),A.stroke()};for(let[U,V]of[[0,0],[128,0],[0,111],[128,111],[64,55]])P(U,V)}))),ae=()=>u("flameT",()=>l(96,160,A=>{for(let[P,U,V]of[[44,156,"255,70,10"],[32,122,"255,140,20"],[20,84,"255,225,110"],[10,46,"255,255,240"]]){let ee=A.createLinearGradient(0,160,0,160-U);ee.addColorStop(0,`rgba(${V},.95)`),ee.addColorStop(.6,`rgba(${V},.8)`),ee.addColorStop(1,`rgba(${V},0)`),A.fillStyle=ee,A.beginPath(),A.moveTo(48-P*.6,160),A.bezierCurveTo(48-P*1.3,160-U*.35,48-P*.2,160-U*.55,50,160-U),A.bezierCurveTo(48+P*.5,160-U*.6,48+P*1.25,160-U*.4,48+P*.6,160),A.fill()}})),Ie=()=>u("iceT",()=>l(512,384,A=>{let P=A.createLinearGradient(0,0,512,384);P.addColorStop(0,"#2f6f9c"),P.addColorStop(.5,"#4d9cc4"),P.addColorStop(1,"#2a5f8e"),A.fillStyle=P,A.fillRect(0,0,512,384);let U=5,V=()=>(U=U*16807%2147483647)/2147483647;for(let ee=0;ee<26;ee++){let W=V()*512,X=V()*384,oe=V()*6.3;A.fillStyle=`rgba(${ee%2?"200,240,255":"20,60,110"},${.08+V()*.12})`,A.beginPath();for(let j=0;j<4;j++){let fe=oe+j*1.5+V()*.6,b=30+V()*80;A.lineTo(W+Math.cos(fe)*b,X+Math.sin(fe)*b)}A.fill()}A.lineCap="round";for(let ee=0;ee<9;ee++){let W=V()*512,X=V()*384,oe=V()*6.3;A.beginPath(),A.moveTo(W,X);for(let j=0;j<7;j++)oe+=(V()-.5)*1.1,W+=Math.cos(oe)*38,X+=Math.sin(oe)*38,A.lineTo(W,X);A.strokeStyle="rgba(255,255,255,.75)",A.lineWidth=2.5,A.stroke(),A.strokeStyle="rgba(190,240,255,.25)",A.lineWidth=8,A.stroke()}A.strokeStyle="rgba(235,250,255,.5)",A.lineWidth=26,A.strokeRect(0,0,512,384)})),Q={},ye=(A,P,U=256,V=64,ee="#0a0d18")=>Q[A+P+U]||(Q[A+P+U]=l(U,V,W=>{W.fillStyle=ee,W.beginPath(),W.moveTo(14,2),W.lineTo(U-2,2),W.lineTo(U-14,V-2),W.lineTo(2,V-2),W.closePath(),W.fill(),W.lineWidth=5,W.strokeStyle=P,W.stroke();let X=V*.72;do W.font=`italic 900 ${X}px Rajdhani, "Noto Sans TC", "Microsoft JhengHei", sans-serif`,X-=2;while(W.measureText(A).width>U-44&&X>10);W.textAlign="center",W.textBaseline="middle",W.fillStyle=P,W.fillText(A,U/2,V/2+3)})),Pe=(A,P,U,V)=>new St({map:ye(A,P,U,V),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-3,color:new He(1.15,1.15,1.15)}),Ye=(A,P=.5)=>c(null,A,P),_e=i,Me=(A,P,U,V=0)=>{let ee=new tt(A,P);return ee.castShadow=!!(V&1),ee.receiveShadow=!!(V&2),U.add(ee),ee},qt=[],ve=null,$e={},Mt=new Map,de=0,Le=[],Ae=null,We=null,Oe=null,wt=null,ot=null,Dt=null,Ft=[];function zt(){ve&&(e.remove(ve),ve.traverse(A=>{A.geometry&&!A.userData.keep&&A.geometry.dispose()}),qt.forEach(A=>A.dispose()),qt=[],ve=null,Le=[],Ae=null,We=null)}function K(A){zt(),Oe=A,x=A.CX,v=A.CY,$e=A.img,ve=new at,e.add(ve);let P=A.HW,U=x-P,V=x+P,ee=A.y0,W=A.len-A.fun,X=A.top,oe=ee-W,j=$=>ee-$,fe=new He(A.floorCol).lerp(new He(16777215),.62).multiplyScalar(1.25),b=($,re,le=.5)=>{let Ce=C($);return qt.push(Ce),p(new fn({map:Ce,color:re,roughness:.42,metalness:.25,envMapIntensity:.7,emissive:re,emissiveMap:Ce,emissiveIntensity:le,side:Vt}))},N={road:n(b($e.floor,fe),h(P*2)/8,h(P),.6,1),deck:n(b($e.floor,fe.clone().lerp(new He(9425151),.6).multiplyScalar(1.45),.8),h(P*2)/8,h(P),.6,1.5),side:b($e.side,new He(11187408),.12),ramp:b($e.top,new He(14212848),.12),wall:_e(4148592,{metalness:.6,roughness:.36}),dark:_e(1514540,{metalness:.7,roughness:.5}),steel:_e(6977164,{metalness:.8,roughness:.3}),yel:_e(16576010,{roughness:.4}),haz:Z(),nc:r(g,2.2),np:r(S,2),nr:r(16722517,2.4),ny:r(16576010,1.5),white:new St({color:11450584,transparent:!0,opacity:.34,depthWrite:!1}),seam:new St({color:329226,transparent:!0,opacity:.35,depthWrite:!1}),black:new St({color:197642})},k={},q=900,J=($,re,le,Ce=!1)=>{let Ze=Math.floor(le/q),ge=k[Ze]||(k[Ze]={m:{},ink:[]});re=T(re),(ge.m[$]||(ge.m[$]=[])).push(re),Ce&&ge.ink.push(re)},we=($,re,le,Ce)=>{let Ze=P*2;return[($-U)/Ze,-Ce/Ze,(re-U)/Ze,-Ce/Ze,(re-U)/Ze,-le/Ze,($-U)/Ze,-le/Ze]},Xe=($,re,le,Ce,Ze,ge=0)=>{for(let rt=Ce;rt<Ze-.01;){let Je=Math.min(Ze,(Math.floor(rt/q)+1)*q);J($,D([y(re),h(ge),_(Je)],[y(le),h(ge),_(Je)],[y(le),h(ge),_(rt)],[y(re),h(ge),_(rt)],we(re,le,rt,Je)),(rt+Je)/2),rt=Je+1e-6}},Re=[[oe,ee]],ke=($,re)=>{Re=Re.flatMap(([le,Ce])=>re<=le||$>=Ce?[[le,Ce]]:[[le,$],[re,Ce]].filter(Ze=>Ze[1]-Ze[0]>.5))};for(let $ of A.chasms)ke(j($.y+$.l),j($.y));let Qe={};for(let $ of A.cells){let re=$.grp,le=Qe[re]||(Qe[re]=[1e9,-1e9,1e9,-1e9]);le[0]=Math.min(le[0],$.x-$.sw/2),le[1]=Math.max(le[1],$.x+$.sw/2),le[2]=Math.min(le[2],$.y-$.sl/2),le[3]=Math.max(le[3],$.y+$.sl/2)}for(let $ in Qe)ke(Qe[$][2],Qe[$][3]);for(let[$,re]of Re){Xe("road",U,V,$,re);for(let[le,Ce]of[[re,1],[$,-1]])le>oe+1&&le<ee-1&&(J("side",D([y(U),h(-34),_(le)],[y(V),h(-34),_(le)],[y(V),0,_(le)],[y(U),0,_(le)],[0,0,5,0,5,1,0,1]),le),J("haz",M(P*2,5,9,0,1,0).translate(0,0,_(le-Ce*5)),le,!1),J("nr",M(P*2,3,3,0,-5,0).translate(0,0,_(le+Ce*2)),le))}for(let $ in Qe){let re=Qe[$];Xe("road",U,re[0],re[2],re[3]),Xe("road",re[1],V,re[2],re[3])}{let $=D([y(U),0,_(oe)],[y(V),0,_(oe)],[y(x+A.gw),0,_(X)],[y(x-A.gw),0,_(X)],[0,0,1,0,.66,.7,.34,.7]);J("road",$,oe)}for(let[$,re]of Re){for(let le of[-1,1])for(let Ce=$;Ce<re;Ce+=q){let Ze=Math.min(re,Ce+q);J("white",L(4,Ze-Ce,.9).translate(y(x+le*(P-56)),0,_((Ce+Ze)/2)),(Ce+Ze)/2)}for(let le=Math.ceil($/60)*60;le+28<re;le+=60)J("ny",L(5,26,.9).translate(0,0,_(le+14)),le);for(let le=Math.ceil($/240)*240;le<re;le+=240)J("seam",L(P*2,3,.7).translate(0,0,_(le)),le)}for(let $=0;$<10;$++)for(let re=0;re<2;re++)J(($+re)%2?"black":"white",L(P/5,11,1.1).translate(y(U+($+.5)*P/5),0,_(j(150)+5+re*11)),j(150));if(A.noBoss)for(let $=-4;$<4;$++)for(let re=0;re<2;re++)J($+re&1?"black":"yel",L(A.gw/4,10,1.2).translate(y(x+($+.5)*A.gw/4),0,_(X+14+re*10)),X);for(let $=oe;$<ee+24;$+=q){let re=Math.min(ee+24,$+q),le=($+re)/2;for(let Ce of[-1,1])J("dark",M(26,42,re-$,0,-22,0).translate(y(x+Ce*(P+12)),0,_(le)),le)}for(let $=60;$<W;$+=320)for(let re of[-1,1])J("dark",M(30,340,30,0,-190,0).translate(y(x+re*(P+4)),0,_(j($))),j($)),J(re<0?"nc":"np",M(3,300,3,re*17,-190,14).translate(y(x+re*(P+4)),0,_(j($))),j($));let lt=$=>{let re=new Vn;return[[0,0],[0,Pn-6],[5,Pn],[21,Pn],[25,Pn-5],[25,-12],[0,-12]].forEach(([le,Ce],Ze)=>re[Ze?"lineTo":"moveTo"](h(le)*$,h(Ce))),re},bt=[];for(let $ of[-1,1]){let re=[[0,W]];for(let ge of A.gaps)ge.side===$&&(re=re.flatMap(([rt,Je])=>ge.to<=rt||ge.from>=Je?[[rt,Je]]:[[rt,ge.from],[ge.to,Je]].filter(Ct=>Ct[1]-Ct[0]>1)));let le=lt($),Ce=$<0?"nc":"np",Ze=y(x+$*P);for(let[ge,rt]of re){let Je=Math.max(1,Math.round((rt-ge)/118)),Ct=(rt-ge)/Je;for(let Gt=0;Gt<Je;Gt++){let sn=j(ge+(Gt+.5)*Ct);J(Gt%6===3?"yel":"wall",new Jn(le,{depth:h(Ct-3),bevelEnabled:!1}).translate(Ze,0,_(sn)-h(Ct-3)/2),sn,!0),J(Ce,M(2.5,2.5,Ct).translate(Ze-$*h(1),h(16),_(sn)),sn),J(Ce,M(2,2,Ct).translate(Ze+$*h(24),h(Pn-2),_(sn)),sn),bt.push(T(D([Ze-$*h(1.5),h(6),_(sn+Ct/2)],[Ze-$*h(1.5),h(6),_(sn-Ct/2)],[Ze-$*h(1.5),h(9),_(sn-Ct/2)],[Ze-$*h(1.5),h(9),_(sn+Ct/2)],[0,0,Ct/90,0,Ct/90,1,0,1])))}}{let ge=[Ze,_(oe)],rt=[y(x+$*A.gw),_(X)],Je=h(Pn),Ct=.8;for(let Gt=0;Gt<3;Gt++){let sn=Sn=>[ge[0]+(rt[0]-ge[0])*Sn,ge[1]+(rt[1]-ge[1])*Sn],Mn=sn(Gt/3+.01),Dn=sn((Gt+1)/3-.01),je=Je+(Ct-Je)*Gt/3,mt=Je+(Ct-Je)*(Gt+1)/3,Kt=$*h(25),vt=[[Mn[0],0,Mn[1]],[Dn[0],0,Dn[1]],[Dn[0],mt,Dn[1]],[Mn[0],je,Mn[1]]],ut=vt.map(Sn=>[Sn[0]+Kt,Sn[1],Sn[2]]),hn=(Sn,Gs,ji,xs)=>$<0?D(Sn,Gs,ji,xs):D(Gs,Sn,xs,ji);J("wall",kt([hn(vt[0],vt[1],vt[2],vt[3]),hn(ut[1],ut[0],ut[3],ut[2]),hn(vt[3],vt[2],ut[2],ut[3]),hn(ut[0],vt[0],vt[3],ut[3]),hn(vt[1],ut[1],ut[2],vt[2])]),oe-1,!0),J(Ce,O([Mn[0],je,Mn[1]],[Dn[0],mt,Dn[1]],.05),oe-1)}}}J("dark",M(P*2+50,Pn+14,24,0,(Pn-14)/2,0).translate(0,0,_(ee+12)),ee,!0),J("haz",D([y(U),h(4),_(ee)],[y(V),h(4),_(ee)],[y(V),h(20),_(ee)],[y(U),h(20),_(ee)],[0,0,14,0,14,1,0,1]),ee);for(let $ of A.gaps){let re=x+$.side*P,le=j(($.from+$.to)/2),Ce=$.to-$.from;J("nr",M(5,4,Ce,0,1,0).translate(y(re),0,_(le)),le),J("haz",M(12,3,Ce,0,.6,0).translate(y(re-$.side*8),0,_(le)),le);let Ze=Me(new $t(h(Ce),h(46)).rotateY(Math.PI/2).translate(y(re),h(20),_(le)),new St({map:jt(),color:16722517,transparent:!0,opacity:.4,depthWrite:!1,side:Vt,blending:An}),ve);Le.push(rt=>{Ze.material.opacity=.3+.2*Math.sin(rt*5)});let ge=Me(L(64,20,1.6).translate(y(re-$.side*50),0,_(j($.to)-14)),Pe("OUT","#ff2a55",192,60),ve)}for(let $ of A.signs)Me(L(170,40,1.4).translate(0,0,_(j($.y))),Pe($.txt,$.col||"#fcee0a",256,60),ve);for(let $=500;$<W;$+=500)if(!A.chasms.some(re=>$>re.y-60&&$<re.y+re.l+60)){let re=Me(L(150,56,1).translate(0,0,_(j($)-60)),new St({map:Q["n"+$]||(Q["n"+$]=l(192,72,le=>{le.font="italic 900 70px Rajdhani, sans-serif",le.textAlign="center",le.textBaseline="middle",le.fillStyle="#fcee0a",le.fillText($,96,38)})),transparent:!0,opacity:.22,depthWrite:!1}),ve)}for(let $ of A.chasms)for(let re of $.planks){let le=$.l+14,Ce=(Je,Ct)=>{let Gt=[],sn=Math.round(le/27);for(let Mn=0;Mn<sn;Mn++)Gt.push(M(re.w-8,7,23,0,-4,-le/2+(Mn+.5)*le/sn));return Gt},Ze=j($.y+$.l/2),ge=new at;ge.position.set(y(re.x),0,_(Ze)),ve.add(ge);let rt=kt(Ce().map(T));Me(rt,re.sway?_e(11041605,{metalness:.1,roughness:.7}):N.steel,ge,3),Me(o(rt),a,ge);for(let Je of[-1,1])Me(M(5,9,le,Je*(re.w/2-2),-1,0),N.yel,ge,1);re.sway&&Le.push(Je=>{ge.position.x=y(re.x+Math.sin((Je+re.ph)*1.6)*re.sway),ge.rotation.z=Math.cos((Je+re.ph)*1.6)*.06})}let nt=($,re,le,Ce,Ze)=>{let ge=$.cx-$.w/2,rt=$.cx+$.w/2,Je=j($.y),Ct=j($.y+$.l),Gt=(je,mt,Kt,vt)=>{let ut=$.w;return[0,-vt/ut,1,-vt/ut,1,-Kt/ut,0,-Kt/ut]},sn=Ce-le,Mn=$.l;for(let je=Ct;je<Je-.01;){let mt=Math.min(Je,(Math.floor(je/q)+1)*q),Kt=(je+mt)/2;re("deck",D([y(ge),h(Ce),_(mt)],[y(rt),h(Ce),_(mt)],[y(rt),h(Ce),_(je)],[y(ge),h(Ce),_(je)],Gt(ge,rt,je,mt)),Kt);for(let vt of[-1,1]){let ut=y(vt<0?ge:rt),hn=[ut,h(le),_(je)],Sn=[ut,h(le),_(mt)],Gs=[ut,h(Ce),_(mt)],ji=[ut,h(Ce),_(je)],xs=[0,0,(mt-je)/80,0,(mt-je)/80,1,0,1];re("side",vt<0?D(hn,Sn,Gs,ji,xs):D(Sn,hn,ji,Gs,xs),Kt),re("haz",M(6,5,mt-je,0,0,0).translate(ut-vt*h(3),h(Ce-1),_(Kt)),Kt,!0),re(vt<0?"nc":"np",M(2.5,2.5,mt-je).translate(ut+vt*h(1),h(Ce-9),_(Kt)),Kt)}je=mt+1e-6}for(let[je,mt]of[[Je,1],[Ct,-1]]){let Kt=[y(ge),h(le),_(je)],vt=[y(rt),h(le),_(je)],ut=[y(rt),h(Ce),_(je)],hn=[y(ge),h(Ce),_(je)],Sn=[0,0,$.w/80,0,$.w/80,1,0,1];re("side",mt>0?D(Kt,vt,ut,hn,Sn):D(vt,Kt,hn,ut,Sn),je),(mt>0?!$.up:!$.down)&&re("haz",M($.w,5,6).translate(y($.cx),h(Ce-1),_(je-mt*3)),je,!0)}let Dn=(je,mt,Kt)=>{re(Kt,Kt==="ramp"?D([y(ge),h(le),_(je)],[y(rt),h(le),_(je)],[y(rt),h(Ce),_(mt)],[y(ge),h(Ce),_(mt)],[0,0,1,0,1,1,0,1]):D([y(rt),h(le),_(je)],[y(ge),h(le),_(je)],[y(ge),h(Ce),_(mt)],[y(rt),h(Ce),_(mt)],[0,0,1,0,1,1.3,0,1.3]),(je+mt)/2);for(let vt of[-1,1]){let ut=y(vt<0?ge:rt),hn=D([ut,h(le),_(je)],[ut,h(le),_(mt)],[ut,h(Ce),_(mt)],[ut,h(Ce),_(mt)],[0,0,1.6,0,1.6,1,1.6,1]);re("side",hn,mt);let Sn=[ut,h(le+6),_(je)],Gs=[ut,h(Ce+12),_(mt)];re("yel",O(Sn,Gs,h(2.6)),mt,!0);for(let ji of[0,.5,1]){let xs=je+(mt-je)*ji,sf=le+sn*ji;re("steel",O([ut,h(sf),_(xs)],[ut,h(sf+6+6*ji),_(xs)],h(2)),mt)}}};$.up&&Dn(Je+$.up,Je,"ramp"),$.down&&Dn(Ct-$.down,Ct,"deck")};for(let $ of A.decks)if($.lift){let re=new at,le={};ve.add(re),nt($,(Ze,ge,rt,Je)=>(le[Ze]||(le[Ze]=[])).push(T(ge)),-14,0);for(let Ze in le)Me(kt(le[Ze]),N[Ze],re,3);let Ce=[-1,1].flatMap(Ze=>[-1,1].map(ge=>Me(m(7,7,100,10,-100),N.steel,re,1).position.set(y($.cx+Ze*$.w*.36),0,_(j($.y+$.l/2)+ge*$.l*.38))));Me(L(80,26,1).translate(y($.cx),0,_(j($.y)-24)),Pe("LIFT","#fcee0a",192,60),re),Le.push((Ze,ge)=>{re.position.y=h(ge.lv($.i)*Do)})}else nt($,J,$.b*Do,$.h*Do),Me(L(56,22,1).translate(y($.cx),h($.h*Do),_(j($.y)-20)),Pe(`${$.h+1}F`,"#fcee0a",160,60),ve);for(let $=700;$<W-250;$+=900){let re=j($),le=134,Ce=new at,Ze={},ge=[],rt=(Je,Ct,Gt,sn)=>{Ct=T(Ct),(Ze[Je]||(Ze[Je]=[])).push(Ct),sn&&ge.push(Ct)};ve.add(Ce);for(let Je of[-1,1]){let Ct=y(x+Je*(P+12));rt("dark",M(18,le-Pn,18,0,(le+Pn)/2,0).translate(Ct,0,_(re)),re,!0),rt("steel",M(28,7,26,0,Pn+3,0).translate(Ct,0,_(re)),re,!0),rt(Je<0?"nc":"np",M(3,le-Pn-14,3,-Je*10,(le+Pn)/2,0).translate(Ct,0,_(re)),re)}rt("dark",M(P*2+60,18,20,0,le+8,0).translate(0,0,_(re)),re,!0),rt("haz",D([y(U-24),h(le+2),_(re+11)],[y(V+24),h(le+2),_(re+11)],[y(V+24),h(le+9),_(re+11)],[y(U-24),h(le+9),_(re+11)],[0,0,20,0,20,.6,0,.6]),re),rt("nc",M(P*2,2.5,2.5,0,le+14,0).translate(0,0,_(re+11)),re),rt("dark",M(164,38,6,0,le-25,0).translate(0,0,_(re)),re,!0),Me(new $t(h(154),h(32)).translate(0,h(le-25),_(re+4)),new St({map:ye(`GOAL ${Math.max(0,Math.round((W-$)/10))}M`,"#fcee0a",256,54),color:new He(1.3,1.3,1.3)}),Ce);for(let Je in Ze)Me(kt(Ze[Je]),N[Je],Ce,1);Me(o(kt(ge)),a,Ce),Le.push((Je,Ct)=>{Ce.visible=Ct.py>re+30})}for(let $ of[-1,1])for(let re=200+($>0?225:0);re<W-60;re+=450){let le=j(re);if(A.gaps.some(Ze=>Ze.side===$&&re>Ze.from-20&&re<Ze.to+20))continue;let Ce=y(x+$*(P+13));J("steel",m(2.6,4,84,8,Pn).translate(Ce,0,_(le)),le,!0),J("steel",O([Ce,h(Pn+82),_(le)],[Ce-$*h(40),h(Pn+92),_(le)],h(2.4)),le),J("dark",M(26,6,12,0,Pn+92,0).translate(Ce-$*h(44),0,_(le)),le,!0),J("lamp",M(20,3,9,0,Pn+88,0).translate(Ce-$*h(44),0,_(le)),le),J("poolL",L(120,120,1.2).translate(y(x+$*(P-40)),0,_(le)),le)}N.lamp=r(16771520,2.2),N.poolL=c(f(),16767392,.16);for(let $ in k){let re=k[$];for(let le in re.m)Me(kt(re.m[le]),N[le],ve,["road","deck","ramp","side","wall","yel","haz","steel","dark"].includes(le)?le==="road"?2:3:0);re.ink.length&&Me(o(kt(re.ink)),a,ve)}if(bt.length){let $=Me(kt(bt),new St({map:Y,blending:An,transparent:!0,depthWrite:!1,side:Vt,color:new He(1.6,1.6,1.6)}),ve)}for(let $ of A.lowg)Me(new wn(h(P*2),h(120),h($.to-$.from)).translate(0,h(60),_(j(($.from+$.to)/2))),Ye(8015871,.07),ve);if(A.cells.length){let $=A.cells.length,re=new wn(1,1,1);Ae=new Va(re,p(new fn({color:16777215,metalness:.4,roughness:.5})),$),Ae.receiveShadow=!0,Ae.frustumCulled=!1,Ae.userData.y=new Float32Array($),ve.add(Ae)}if(A.chase){We=new at,ve.add(We);let $=h(1400),re=h(170);Me(new $t($,re,60,1).translate(0,re/2,0),u("virus",()=>new tn({transparent:!0,side:Vt,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:"varying vec2 v; uniform float t; void main(){ v = uv; vec3 p = position; p.y += step(.5,uv.y)*(sin(p.x*7.+t*20.)*.35+sin(p.x*2.3-t*9.)*.4); gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"varying vec2 v; uniform float t; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); } void main(){ vec2 g = floor(vec2(v.x*150., v.y*18.-t*8.)); float n = h(g+floor(t*12.)); float s = step(.5, fract(v.y*9.-t*2.)); vec3 c = mix(vec3(.55,0.,.1), vec3(1.6,.16,.35), n*.7+s*.3); c += step(.955,n)*1.4 + smoothstep(.9,1.,v.y)*vec3(2.,1.4,1.6); gl_FragColor = vec4(c, .86); }"})),We),Me(L(1400,2600,3).translate(0,0,h(1300)),Ye(16715840,.5),We);for(let le=-1;le<2;le+=2)Me(new $t(h(150),h(44)).translate(h(le*100),h(92),.1),Pe("VIRUS","#ffffff",256,64),We)}}let jt=()=>u("beam2",()=>l(8,64,A=>{let P=A.createLinearGradient(0,64,0,0);P.addColorStop(0,"rgba(255,255,255,.95)"),P.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=P,A.fillRect(0,0,8,64)})),It={},dt=(A,P)=>It[A]||(It[A]=(()=>{let U=P().map(([W,X,oe=1])=>({g:T(W),m:X,ink:oe})),V=new Map;U.forEach(W=>V.set(W.m,(V.get(W.m)||[]).concat(W.g)));let ee=U.filter(W=>W.ink).map(W=>W.g);return{parts:[...V].map(([W,X])=>[kt(X),W]),ink:ee.length?o(kt(ee)):null}})()),xe=(A,P)=>{let U=new at;for(let[V,ee]of A.parts)Me(V,ee,U,3);return A.ink&&Me(A.ink,a,U),P.add(U),U},_t=()=>_e(2304828,{metalness:.75,roughness:.35}),et=()=>s(11451596,.24),st=()=>_e(16576010,{roughness:.36}),I=()=>_e(14688572,{roughness:.34}),w=(A,P,U)=>{let V=Me(A,P,U);return V.userData.own=1,V},se=(A,P=.8)=>A.r?R(A.r,P):L(A.w,A.l,P),Se=(A,P,U,V=2)=>w(A.r?E(A.r,V,1.5):kt([[A.w,V*2,0,A.l/2],[A.w,V*2,0,-A.l/2],[V*2,A.l,A.w/2,0],[V*2,A.l,-A.w/2,0]].map(([ee,W,X,oe])=>T(M(ee,V*2,W,X,1,oe)))),P,U),pe=A=>(A=A.clone(),A.userData={cp:1},A),Ue=A=>(A-3)/12*Qn,ze={boost(A,P){xe(dt(`boost${A.w}${A.l}`,()=>[[M(A.w+10,5,A.l+10,0,1.5,0),_t()],[M(5,7,A.l+6,-A.w/2-3,3,0),st()],[M(5,7,A.l+6,A.w/2+3,3,0),st()]]),P);let U=pe(ne);return U.repeat.set(1,A.l/A.w*.9),U.needsUpdate=!0,w(L(A.w,A.l,4.6),new St({map:U,color:new He(1.7,1.7,1.7)}),P),P.rotation.y=-Math.atan2(A.dy,A.dx)-Math.PI/2,(V,ee)=>{U.offset.y=-ee.time*1.8}},bumper(A,P){let U=A.r,V=xe(dt("bump"+U,()=>[[m(U+3,U+6,6,24),_t()],[m(U*.78,U*.86,24,24,5),et()],[m(U,U,9,28,27),_e(16732120,{roughness:.3})],[m(U*.55,U*.95,7,24,36),_t()],[new Un(h(U*.4),16,10).translate(0,h(43),0),st()]]),P),ee=w(E(U*.86,2.6,16),r(S,2.4),P);return(W,X)=>{let oe=qu(1-(X.time-W.hitAt)/.22,0,1);P.scale.set(1+oe*.28,1-oe*.2,1+oe*.28),ee.material.color.set(oe?16777215:S).multiplyScalar(2+oe*3)}},barrel(A,P){let U=A.r;xe(dt("barrel"+U,()=>[[m(U,U,38,22),I()],[m(U+1.8,U+1.8,4,22,1),_t()],[m(U+1.8,U+1.8,4,22,33),_t()],[m(U+.8,U+.8,10,22,14),Z()],[m(U*.3,U*.3,4,12,38),et()]]),P);let V=w(new Un(h(4),10,8).translate(0,h(44),0),r(16752688,2),P);return(ee,W)=>{V.material.color.set(16752688).multiplyScalar(1+2*(Math.sin(W.time*7+ee.x)>0))}},spikes(A,P){let U=A.r,V=A.skin==="fire",ee=w(R(U,1.2),c(f(),V?12601864:16722517,.7),P);if(V){w(E(U,2,1.5),r(16742938,1.6),P);let fe=Array.from({length:5},(b,N)=>{let k=N*Qn/4,q=N?U*.5:0,J=new tt(u("flG",()=>kt([0,1,2].map(we=>T(new $t(h(46),h(74)).translate(0,h(37),0).rotateY(we*Math.PI/3))))),u("flM",()=>new St({map:ae(),transparent:!0,depthWrite:!1,side:Vt,blending:An,color:new He(.42,.42,.42)})));return P.add(J),J.position.set(h(Math.cos(k)*q),0,h(Math.sin(k)*q)),J});return(b,N)=>{let k=N.spikesOn(b);ee.material.opacity=k?.95:.3,fe.forEach((q,J)=>{q.visible=k,q.scale.set(.85+.2*Math.sin(N.time*17+J),.75+.4*Math.abs(Math.sin(N.time*11+J*2)),.85+.2*Math.sin(N.time*17+J)),q.rotation.y=Math.sin(N.time*5+J)*.5})}}let W=dt("spkb"+U,()=>[[m(U,U+4,4,32,-1),_t()],[E(U-2,3,3),st()]]);xe(W,P);let X=xe(dt("spk"+U,()=>{let fe=[];for(let b=-U;b<=U;b+=19)for(let N=-U+(Math.round(b/19)&1?9:0);N<=U;N+=19)Math.hypot(N,b)<U-9&&fe.push([new Ks(h(6.4),h(30),6).translate(h(N),h(15),h(b)),s(14673904,.18)]);return fe}),P),oe=w(E(U+1,2,4),r(16722517,2),P),j=0;return(fe,b)=>{let N=b.spikesOn(fe),k=fe.on+fe.off,q=!N&&fe.on&&((b.time-(fe.t0||0))%k+k)%k>k-.7;j+=((N?1:.06)-j)*.35,X.scale.y=Math.max(.03,j),oe.material.color.set(q&&Math.sin(b.time*30)>0?16576010:16722517).multiplyScalar(N?2.6:1.3),ee.material.opacity=N?.9:.25}},laser(A,P){let U=dt("lpost",()=>[[m(9,12,6,8),_t()],[m(6.5,6.5,30,8,5),et()],[m(9,7,8,8,33),_t()],[m(3,3,5,8,41),I()]]),V=xe(U,P),ee=xe(U,P),W=w(new on(h(2.6),h(2.6),1,8).rotateZ(Math.PI/2),r(16722517,3.6),P),X=w(new on(h(9),h(9),1,10).rotateZ(Math.PI/2),c(null,16722517,.3),P);return W.position.y=X.position.y=h(24),(oe,j)=>{let fe=j.seg(oe,0),b=h(Math.hypot(fe.x2-fe.x1,fe.y2-fe.y1)),N=j.laserOn(oe,j.time),k=!N&&j.laserOn(oe,j.time+.5);P.rotation.y=-Math.atan2(fe.y2-fe.y1,fe.x2-fe.x1),P.position.x=y((fe.x1+fe.x2)/2),P.position.z=_((fe.y1+fe.y2)/2),V.position.x=-b/2,ee.position.x=b/2,W.scale.x=X.scale.x=b;let q=N?1:.16;W.scale.y=W.scale.z=q,X.visible=N,X.scale.y=X.scale.z=1+.15*Math.sin(j.time*40),W.material.color.set(k&&Math.sin(j.time*40)>0?16576010:16722517).multiplyScalar(N?4:1.6)}},magnet(A,P){let U=A.power>0,V=U?16732120:61695,ee=()=>new Fn(h(17),h(7),10,20,Math.PI),W=dt("mag"+U,()=>[[m(28,32,6,24),_t()],[ee().translate(0,h(26),0),_e(U?14688572:2064352,{roughness:.3})],[m(7,7,14,12,12).translate(h(17),0,0),_e(U?14688572:2064352,{roughness:.3})],[m(7,7,14,12,12).translate(h(-17),0,0),_e(U?14688572:2064352,{roughness:.3})],[m(7.6,7.6,7,12,6).translate(h(17),0,0),et()],[m(7.6,7.6,7,12,6).translate(h(-17),0,0),et()]]),X=xe(W,P);w(R(A.r,1),c(f(),V,.35),P),w(E(A.r,1.4,1.5,64),r(V,1.2),P);let oe=[0,1,2].map(()=>w(new bi(.93,1,56).rotateX(-Math.PI/2).translate(0,h(2),0),c(null,V,.6),P));return(j,fe)=>{X.rotation.y=fe.time*.9,oe.forEach((b,N)=>{let k=(((U?-fe.time:fe.time)*.7+N/3)%1+1)%1,q=Math.max(.02,h(j.r)*k);b.scale.set(q,1,q),b.material.opacity=.8*Math.sin(k*Math.PI)})}},mover(A,P){let U=A.len,V=A.skin==="door"||A.lock;if(A.skin==="popup"){let W=u("ad",()=>l(256,160,X=>{X.fillStyle="#f2f6fb",X.fillRect(0,0,256,160),X.fillStyle="#2b6cff",X.fillRect(0,0,256,40),X.fillStyle="#ff2a55",X.fillRect(214,5,34,30),X.fillStyle="#fff",X.font="900 30px sans-serif",X.textAlign="center",X.fillText("\xD7",231,31),X.fillStyle="#05060a",X.font="900 60px sans-serif",X.fillText("\u5EE3\u544A\uFF01",128,122)}));xe(dt("pop"+U,()=>[[M(U,44,8,0,24,0),_e(9413563)]]),P);for(let X of[1,-1]){let oe=w(new $t(h(U-4),h(40)).translate(0,h(24),h(4.6)),new St({map:W}),P);oe.rotation.y=X>0?0:Math.PI}}else if(A.hp!=null){xe(dt("fwf"+U,()=>{let j=Math.max(1,Math.round(U/95)),fe=[[M(U+8,8,16,0,3,0),_t()],[M(U+4,5,10,0,55,0),_t()]];for(let b=0;b<=j;b++)fe.push([M(9,58,14,-U/2+U*b/j,52/2+3,0),et()]);return fe}),P);let X=pe(ie);X.repeat.set(U/46,1.3),X.needsUpdate=!0;let oe=w(new $t(h(U),h(52)).translate(0,h(52/2+4),0),new St({map:X,transparent:!0,opacity:.85,side:Vt,depthWrite:!1}),P);P.userData.fw=oe}else if(V)xe(dt("door"+U,()=>{let W=Math.max(1,Math.round(U/110)),X=[[M(U+14,9,20,0,58,0),_t()],[M(U,8,22,0,2,0),_t()]];for(let oe=0;oe<W;oe++){let j=U/W,fe=-U/2+j*(oe+.5),b=new wn(h(j-5),h(50),h(12)).translate(h(fe),h(30),0),N=b.attributes.uv;for(let k=0;k<N.count;k++)N.setXY(k,N.getX(k)*j/44,N.getY(k));X.push([b,Z()],[M(j*.5,13,15,fe,30,0),_t()])}for(let oe of[-1,1])X.push([M(13,66,22,oe*(U/2+3),33,0),et()]);return X}),P);else{let W=A.skin==="sweep",X=W?34:18,oe=W?30:17,j=!A.speed&&A.move==="spin";if(xe(dt("mv"+U+W+j,()=>{let fe=new wn(h(U),h(oe),h(X)).translate(0,h(oe/2+(j?3:8)),0),b=fe.attributes.uv;for(let k=0;k<b.count;k++)b.setXY(k,b.getX(k)*U/40,b.getY(k));let N=[[fe,W?Z(16728160):Z()]];for(let k of[-1,1])N.push([M(13,oe+5,X+5,k*(U/2-5),oe/2+(j?3:8),0),et()]);return j?N.push([M(U+6,7,X+10,0,2,0),_t()]):A.move==="spin"&&N.push([m(W?24:17,W?30:21,oe+13,20),_t()],[m(W?13:9,W?17:12,7,16,oe+13),st()]),N}),P),!j){let fe=[-1,1].map(b=>w(new Un(h(4.5),10,8).translate(h(b*(U/2-5)),h(oe+13),0),r(16722517,2),P));P.userData.l=fe}}let ee=new He;return(W,X)=>{let oe=X.seg(W,X.time),j=qu(1-(X.time-W.hitAt)/.2,0,1);P.position.x=y((oe.x1+oe.x2)/2),P.position.z=_((oe.y1+oe.y2)/2),P.rotation.y=-Math.atan2(oe.y2-oe.y1,oe.x2-oe.x1),P.position.y+=j*.12,P.userData.l&&P.userData.l.forEach(b=>b.material.color.set(16722517).multiplyScalar(1+2.2*(.5+.5*Math.sin(X.time*9))));let fe=P.userData.fw;if(fe){let b=qu(W.hp/W.hp0,0,1),N=W.flash>0;N&&(W.flash-=1/60),ee.set(N?16777215:b>.5?4182271:16726634),fe.material.color.copy(ee).multiplyScalar(N?3:1.5+.25*Math.sin(X.time*5)),fe.material.opacity=b<.5&&Math.sin(X.time*31)>.6?.3:.85,fe.material.map.offset.y=X.time*.12}}},ice(A,P){w(se(A,1.4),u("iceM"+!!A.r,()=>{let ee=Ie();return new fn({map:ee,color:10476799,emissive:7325951,emissiveMap:ee,emissiveIntensity:.3,metalness:.2,roughness:.06,envMapIntensity:1.6,transparent:!0,opacity:.8})}),P).receiveShadow=!0,Se(A,r(11074559,1.3),P,1.6);let U=A.r?A.r*1.5:A.w,V=A.r?A.r*1.5:A.l;return xe(dt(`icec${U}${V}`,()=>{let ee=[],W=Math.round(U*V/9e3)+3;for(let X=0;X<W;X++){let oe=5+X*7%8,j=(X*.618%1-.5)*U*.96,fe=((X*.377+.2)%1-.5)*V*.96;Math.abs(j)<U*.42&&Math.abs(fe)<V*.42||ee.push([new tr(h(oe)).scale(.7,1.3,.7).translate(h(j),h(oe*.4),h(fe)),_e(13169407,{metalness:.1,roughness:.08})])}return ee.push([new tr(h(6)).translate(h(-U*.48),h(3),h(-V*.48)),_e(13169407,{metalness:.1,roughness:.08})]),ee}),P),()=>{}},wind(A,P){let U=Ue(A.dir),V=pe(G),ee=A.r?A.r*2:A.w,W=A.r?A.r*2:A.l,X=w(se(A,6),new St({map:V,transparent:!0,depthWrite:!1,opacity:.9}),P);V.center.set(.5,.5);let oe=Math.abs(Math.cos(U))>.7;V.repeat.set(oe?W/150:ee/150,oe?ee/260:W/260),A.r&&V.repeat.set(1.4,1.1);let j=X.geometry.attributes.uv;for(let k=0;k<j.count;k++){let q=j.getX(k)-.5,J=j.getY(k)-.5,we=-U-Math.PI/2;j.setXY(k,.5+q*Math.cos(we)-J*Math.sin(we),.5+q*Math.sin(we)+J*Math.cos(we))}V.needsUpdate=!0,w(se(A,1),Ye(8388576,.08),P),Se(A,r(14221302,.8),P,1);let fe=dt("fan",()=>[[m(22,26,9,20),_t()],[E(20,3,10),et()]]),b=dt("fanb",()=>[0,1,2,3].map(k=>[M(30,3,9).rotateX(.5).translate(h(0),h(11),0).rotateY(k*Math.PI/4),st()])),N=[-1,1].map(k=>{let q=new at;return P.add(q),q.position.set(-Math.cos(U)*h(oe?ee/2-26:0)+(oe?0:k*h(ee/2-34)),0,-Math.sin(U)*h(oe?0:W/2-26)+(oe?k*h(W/2-34):0)),xe(fe,q),xe(b,q)});return(k,q)=>{V.offset.y=-q.time*1.3*k.power,N.forEach(J=>{J.rotation.y=q.time*14})}},portal(A,P){let U=!!A.dst,V=U?3520767:16735432,ee=A.r;xe(dt("port"+ee+U,()=>[[E(ee+5,6,4),_t()],...[0,1,2,3].map(j=>[M(15,14,11,ee+6,7,0).rotateY(j*Qn/4+.4),_e(U?2064352:13645978)])]),P);let W=w(new $t(h(ee*2),h(ee*2)).rotateX(-Math.PI/2).translate(0,h(5),0),new St({map:te,color:V,transparent:!0,depthWrite:!1}),P),X=w(new on(h(ee*1.05),h(ee*.9),h(70),28,1,!0).translate(0,h(38),0),c(jt(),V,.5),P),oe=w(E(ee,2.4,9),r(V,2.4),P);return(j,fe)=>{let b=fe.time-j.hitAt<.3;W.rotation.y=fe.time*(U?4:-4),W.material.color.set(V).multiplyScalar(b?4:1.5),X.material.opacity=.4+.2*Math.sin(fe.time*5)+(b?.5:0),oe.position.y=h(4+4*Math.sin(fe.time*3))}},rail(A,P){let U=A.x2-A.x,V=A.y2-A.y,ee=Math.hypot(U,V);xe(dt("rail"+Math.round(ee),()=>{let X=[],oe=Math.max(2,Math.round(ee/40));for(let j of[-10,10])X.push([O([0,h(16),h(j)],[h(ee),h(16),h(j)],h(3.8)),st()]);for(let j=0;j<=oe;j++){X.push([M(7,5,34,ee*j/oe,10,0),_t()]);for(let fe of[-13,13])X.push([M(5,10,5,ee*j/oe,5,fe),et()])}for(let j of[0,ee])X.push([m(18,21,15,20).translate(h(j),0,0),_t()]);return X}),P);for(let X of[0,ee])w(E(11,2.6,16).translate(h(X),0,0),r(g,2.4),P);let W=[0,1,2,3].map(()=>w(new Un(h(5),8,6).scale(2.6,.8,.8),r(15400959,2.4),P));return P.rotation.y=-Math.atan2(V,U),(X,oe)=>W.forEach((j,fe)=>j.position.set(h(ee)*((oe.time*.55+fe/4)%1),h(20),h(fe%2?10:-10)))},ramp(A,P){let U=A.w,V=A.l,ee=34,W=h(U/2),X=h(V/2),oe=h(ee);xe(dt(`ramp${U}${V}`,()=>[[kt([D([W,0,X],[W,0,-X],[W,oe,-X],[W,oe,-X]),D([-W,0,-X],[-W,0,X],[-W,oe,-X],[-W,oe,-X]),D([W,0,-X],[-W,0,-X],[-W,oe,-X],[W,oe,-X])]),_t()],[O([-W-.1,h(7),X],[-W-.1,oe+h(12),-X],h(3)),st()],[O([W+.1,h(7),X],[W+.1,oe+h(12),-X],h(3)),st()],...[-1,1].flatMap(fe=>[0,.5,1].map(b=>[O([fe*(W+.1),oe*b,X-2*X*b],[fe*(W+.1),oe*b+h(7+5*b),X-2*X*b],h(2.2)),et()]))]),P),w(D([-W,.03,X],[W,.03,X],[W,oe+.03,-X],[-W,oe+.03,-X]),Oe&&Oe.rampM||he(),P);let j=w(O([-W,oe,-X],[W,oe,-X],h(2.6)),r(S,2.6),P);return(fe,b)=>j.material.color.set(S).multiplyScalar(1.8+Math.sin(b.time*6))},belt(A,P){let U=Ue(A.dir),V=Math.abs(Math.cos(U))>.7,ee=V?A.l:A.w,W=V?A.w:A.l,X=C($e.belt);X.userData.cp=1,X.repeat.set(1,W/(ee*$e.belt.height/$e.belt.width)),w(L(ee-10,W,5),p(new fn({map:X,metalness:.3,roughness:.5,emissive:16777215,emissiveMap:X,emissiveIntensity:.25})),P).receiveShadow=!0,xe(dt(`belt${ee}|${W}`,()=>[[M(9,11,W+6,-ee/2,4,0),_t()],[M(9,11,W+6,ee/2,4,0),_t()],[new on(h(7),h(7),h(ee),12).rotateZ(Math.PI/2).translate(0,h(1),h(W/2)),et()],[new on(h(7),h(7),h(ee),12).rotateZ(Math.PI/2).translate(0,h(1),h(-W/2)),et()]]),P);for(let oe of[-1,1])w(M(2.5,2.5,W,oe*ee/2,10.5,0),r(16576010,1.5),P);return P.rotation.y=-U-Math.PI/2,(oe,j)=>{X.offset.y=-j.time*120*(oe.power||1)/(ee*$e.belt.height/$e.belt.width)}},turn(A,P){let U=A.r;xe(dt("turnb"+U,()=>[[m(U+7,U+10,5,48),_t()],[E(U+5,3,5,56),st()]]),P);let V=new at;return P.add(V),xe(dt("turn"+U,()=>[[m(U,U,8,48,1),_e(3819112)],[m(15,19,9,16,8),et()],...[0,1,2,3,4,5].map(ee=>[M(U*.62,4,13,U*.6,10,0).rotateY(ee*Qn/6),ee%2?_e(3520767,{roughness:.3}):_e(16735432,{roughness:.3})])]),V),w(E(U-3,2,9.5,56),r(g,1.8),V),(ee,W)=>{V.rotation.y=-W.time*(ee.speed||.5)*Qn}},switch(A,P){let U=A.r;xe(dt("swb"+U,()=>[[m(U+7,U+11,6,28),_t()],[E(U+4,3,6),et()]]),P);let V=xe(dt("swc"+U,()=>[[m(U-2,U,12,28),st()],[m(U*.5,U*.62,3,20,12),_t()]]),P),ee=w(E(U+13,2,2,48),r(16576010,2),P);return(W,X)=>{V.position.y=h(W.on?-4:5),ee.visible=!W.on;let oe=1+.14*Math.sin(X.time*6);ee.scale.set(oe,1,oe)}},oneway(A,P){let U=A.w||380,V=pe(ne);V.repeat.set(Math.round(U/40),1),V.needsUpdate=!0,w(L(U,40,1.6),new St({map:V,blending:An,transparent:!0,depthWrite:!1}),P);let ee=w(new $t(h(U),h(30)).translate(0,h(15),0),new St({map:jt(),color:g,transparent:!0,opacity:.4,side:Vt,depthWrite:!1,blending:An}),P);return w(M(U,4,5,0,2,0),r(g,2.2),P),xe(dt("ow"+U,()=>[-1,1].map(W=>[M(12,34,14,W*(U/2-6),17,0),_t()])),P),(W,X)=>{V.offset.y=-X.time*1.2}},chip(A,P){let U=new at;P.add(U);let V=w(new tr(h(17)).scale(1,1.25,.6),A.had?_e(4879492,{transparent:!0,opacity:.5}):p(new fn({color:55551,emissive:51455,emissiveIntensity:.7,metalness:.4,roughness:.12})),U);Me(o(V.geometry),a,U).userData.own=1;let ee=w(E(24,1.8,0),r(A.had?3828346:g,A.had?.8:2.2),U);return w(R(30,1),c(f(),g,A.had?.15:.6),P),A.had||w(new on(h(9),h(14),h(110),16,1,!0).translate(0,h(56),0),c(jt(),g,.35),P),(W,X)=>{U.position.y=h(30+Math.sin(X.time*4+(W.idx||0))*5),U.rotation.y=X.time*2,ee.rotation.x=Math.sin(X.time*2)*.5}},pit(A,P){return w(R(A.r,1.2),new St({color:131848}),P),w(E(A.r,4,1.5),r(16722517,1.8),P),xe(dt("pit"+A.r,()=>[[E(A.r+8,5,2),Z()]]),P),()=>{}},tube(A,P){let V=Array.from({length:41},(Qe,lt)=>{let bt=Oe.tubePt(A,lt/40);return new H(h(bt.x-A.x),h(bt.z),h(bt.y-A.y))}),ee=new H(0,h(4),0),W=new H(h(A.ex-A.x),h(4),h(A.ey-A.y)),X=new Si([ee,...V,W]),oe=h(26);w(new $n(X,90,oe,16),u("tubeGl",()=>new fn({color:10476799,transparent:!0,opacity:.2,roughness:.04,metalness:.2,envMapIntensity:2.6,depthWrite:!1,side:Vt})),P);let j=[],fe=new H,b=new H,N=new H(0,0,1),k=Math.max(6,Math.round(X.getLength()/2.6));for(let Qe=0;Qe<=k;Qe++)X.getPointAt(Qe/k,fe),X.getTangentAt(Qe/k,b),j.push(T(new Fn(oe*1.05,h(3.4),6,24).applyQuaternion(new Gn().setFromUnitVectors(N,b)).translate(fe.x,fe.y,fe.z)));let q=kt(j),J=w(q,et(),P);J.castShadow=!0,w(o(q),a,P);let we=[0,1,2,3].map(()=>w(new Fn(oe*.8,h(3),6,24),r(S,2.6),P)),Xe=dt("tbm"+A.r,()=>[[m(A.r+10,A.r+15,7,32),_t()],[E(A.r+6,5,8),_e(16732120,{roughness:.3})]]);xe(Xe,P);let Re=new at;Re.position.set(W.x,0,W.z),P.add(Re),xe(Xe,Re);let ke=w(new $t(h(A.r*2),h(A.r*2)).rotateX(-Math.PI/2).translate(0,h(9),0),new St({map:te,color:S,transparent:!0,depthWrite:!1}),P);return(Qe,lt)=>{let bt=lt.tubeOpen(Qe);ke.rotation.y=lt.time*4,ke.material.color.set(bt?S:3752014).multiplyScalar(bt?1.6:1),we.forEach((nt,$)=>{let re=(lt.time*.5+$/4)%1;X.getPointAt(re,nt.position),X.getTangentAt(re,b),nt.quaternion.setFromUnitVectors(N,b),nt.visible=bt})}}},he=()=>u("rampM",()=>{let A=C($e.top);return p(new fn({map:A,emissive:16777215,emissiveMap:A,emissiveIntensity:.12,metalness:.3,roughness:.4,side:Vt}))});function ue(A,P){e.remove(P.G),P.G.traverse(U=>{if(U.userData.own){U.geometry.dispose();let V=U.material.map;V&&V.userData.cp&&V.dispose()}}),Mt.delete(A)}function Be(A){de++;let P=_(A.camy),U=A.tr;U.time=A.time;for(let V of U.props){if(V.dead||!ze[V.type])continue;let ee=V.type==="rail"?Math.max(V.y,V.y2):V.type==="tube"?Math.max(V.y,V.ey):V.y,W=V.type==="rail"?Math.min(V.y,V.y2):V.type==="tube"?Math.min(V.y,V.ey):V.y,X=Mt.get(V);if(!(_(ee)>P-78&&_(W)<P+26)){X&&(X.G.visible=!1,X.s=de);continue}if(!X){if(V.type==="belt"&&!$e.belt||V.type==="ramp"&&!$e.top)continue;let j=new at;e.add(j),X={G:j,up:ze[V.type](V,j)},Mt.set(V,X)}X.s=de,X.G.visible=!0,X.G.position.set(y(V.x),h(V.deck?U.lv(V.deck.i)*Do:0),_(V.y)),X.up(V,U)}for(let[V,ee]of Mt)ee.s!==de&&ue(V,ee)}let Ke=Tp({paint:i,neon:r,inkMat:a,inkOf:o,cvTex:l,once:u,cel:p}),z=new Map,ce=0;function Ee(A,P,U,V,ee){ce++;for(let W of A){let X=z.get(W.id);if(!X){let fe=new at;X={G:fe,sk:W.sk,M:Ke.take(W.sk)},fe.add(X.M.root),Me(R(34,1.5),u("mobSh",()=>new St({map:f(),color:0,transparent:!0,opacity:.6,depthWrite:!1})),fe),Me(E(40,2,2,40),u("mobRg",()=>r(16722517,1.6)),fe),e.add(fe),z.set(W.id,X)}X.n=ce,X.G.position.set(y(W.x),h(W.z),_(W.y)),X.G.scale.setScalar((W.k||1)*.76);let oe=Math.hypot(W.vx,W.vy),j=W.sk===2;Ke.step(X.M,P,U,{v:oe,flash:W.flash,dir:j&&oe>40?Math.atan2(W.vx,W.vy):Math.atan2(ee-W.x,V-W.y)})}for(let[W,X]of z)X.n!==ce&&(e.remove(X.G),X.G.remove(X.M.root),X.G.traverse(oe=>{oe.geometry&&oe.geometry.dispose()}),Ke.give(X.sk,X.M),z.delete(W))}let De=[];function Ge(A,P,U){A.forEach((V,ee)=>{let W=De[ee];if(!W){let j=new at;W=De[ee]={G:j,c:Me(new $t(1,1).translate(0,.5,0),new St({transparent:!0,alphaTest:.35,side:Vt}),j),b:Array.from({length:6},(fe,b)=>Me(new $t(1,1).translate(0,.5,0),new St({transparent:!1,alphaTest:.35,side:Vt,color:b>4?329226:4016760}),j)),s:Me(R(34,1.5),new St({map:f(),color:0,transparent:!0,opacity:.6,depthWrite:!1}),j),r:Me(E(31,2,2,40),r(16722517,1.6),j)},e.add(j)}W.G.visible=!0;let X=u("mobT"+V.img.src,()=>{let j=new vn(V.img);return j.colorSpace=un,j.needsUpdate=!0,j});W.c.material.map!==X&&(W.c.material.map=X,W.c.material.needsUpdate=!0);let oe=h(80)*(V.k||1);W.c.scale.set(oe*V.face,oe*V.img.height/V.img.width,1),W.c.position.y=h(4+Math.sin(U*7+V.x*.05)*3),W.G.position.set(y(V.x),h(V.z),_(V.y)),W.G.rotation.y=P,W.c.rotation.x=-.5,W.c.material.color.setScalar(V.flash?2.6:1.35),W.c.rotation.y=Math.sin(U*1.7+ee*2)*.32,W.b.forEach((j,fe)=>{j.material.map!==X&&(j.material.map=X,j.material.onBeforeCompile=N=>{N.fragmentShader=N.fragmentShader.replace("#include <map_fragment>","diffuseColor.a = texture2D(map, vMapUv).a;")},j.material.needsUpdate=!0),j.scale.copy(W.c.scale),j.rotation.copy(W.c.rotation),j.position.copy(W.c.position);let b=-(fe+1)*h(2.1);j.translateZ(b)})});for(let V=A.length;V<De.length;V++)De[V].G.visible=!1}let Ve=()=>u("rock",()=>new so(h(16),0)),pt=[],Te=(A,P)=>pt[A]||(pt[A]=P()),At=[],it=[],Fe=null;function Rt(A,P){let U=A?A.shots:[];for(let X=0;X<Math.max(U.length,pt.length);X++){let oe=Te(X,()=>{let j=new at;return Me(Ve(),_e(9081244,{metalness:.1,roughness:.8}),j,1),Me(u("rockI",()=>o(Ve())),a,j),e.add(j),j});oe.visible=X<U.length,oe.visible&&(oe.position.set(y(U[X].x),h(22),_(U[X].y)),oe.rotation.set(P*9,P*7,0))}let V=A?A.rings:[];for(let X=0;X<Math.max(V.length,At.length);X++){let oe=At[X]||(At[X]=Me(new on(1,1,h(26),64,1,!0).translate(0,h(13),0),c(jt(),S,.95),e));if(oe.visible=X<V.length,oe.visible){oe.position.set(y(V[X].x),0,_(V[X].y));let j=Math.max(.01,h(V[X].r));oe.scale.set(j,1,j),oe.material.color.copy(d(V[X].col||"#ff4fd8")).multiplyScalar(2)}}let ee=A?A.bolts.filter(X=>X.t<=0):[];for(let X=0;X<Math.max(ee.length,it.length);X++){let oe=it[X]||(it[X]=(()=>{let j=new at;for(let fe=0;fe<3;fe++){let b=[0,0,0],N=[];for(let k=1;k<10;k++){let q=[(Math.random()-.5)*1.5,k*2,(Math.random()-.5)*1.5];N.push(T(O(b,q,.13-fe*.03))),b=q}Me(kt(N),r(fe?8380415:16777215,4),j)}return e.add(j),j})());oe.visible=X<ee.length&&ee[X].fx>0,oe.visible&&(oe.position.set(y(ee[X].x),0,_(ee[X].y)),oe.rotation.y=Math.floor(P*30)*1.7,oe.children.forEach((j,fe)=>{j.visible=(Math.floor(P*30)+fe)%2===0}))}let W=A&&A.shield;if(W&&!Fe){Fe=new at;let X=new on(1,1,h(46),28,1,!0,Math.PI/2-1.13,2.26).translate(0,h(27),0);Me(X,new St({map:ie,color:16576010,transparent:!0,opacity:.85,side:Vt,depthWrite:!1}),Fe),e.add(Fe)}if(Fe&&(Fe.visible=!!W,W)){let X=h(W.r);Fe.position.set(y(W.x),0,_(W.y)),Fe.scale.set(X,1,X),Fe.rotation.y=-W.a;let oe=Fe.children[0].material;oe.opacity=W.off?.2:.85,oe.color.set(W.hit?16777215:16576010).multiplyScalar(W.hit?3:1.5)}}let _n=()=>u("zoneT",()=>l(256,256,A=>{let P=A.createRadialGradient(128,128,20,128,128,127);P.addColorStop(0,"rgba(255,255,255,.10)"),P.addColorStop(.7,"rgba(255,255,255,.22)"),P.addColorStop(1,"rgba(255,255,255,.6)"),A.fillStyle=P,A.beginPath(),A.arc(128,128,127,0,Qn),A.fill(),A.globalCompositeOperation="destination-out";for(let U=0;U<256;U+=14)for(let V=(U/14&1)*7;V<256;V+=14)A.beginPath(),A.arc(V,U,2.6,0,Qn),A.fill()})),ei=()=>u("ringG",()=>new bi(.962,1,72).rotateX(-Math.PI/2)),pa=()=>u("dashG",()=>kt(Array.from({length:16},(A,P)=>new bi(.95,1,4,1,P*Qn/16,Qn/16*.62).rotateX(-Math.PI/2)))),mi=A=>new St({transparent:!0,depthWrite:!1,side:Vt,...A}),Xo={zone(){let A=new at,P=new on(1,1,1,64,1,!0).translate(0,.5,0);return A.userData={f:Me(new ls(1,56).rotateX(-Math.PI/2).translate(0,.07,0),mi({map:_n()}),A),d:Me(pa(),mi({}),A),p:Me(ei(),mi({}),A),c:Me(P,c(jt(),16777215,.5),A)},A.userData.d.position.y=.12,A.userData.p.position.y=.14,A},box(){let A=new at;return A.userData={f:Me(new $t(2,2).rotateX(-Math.PI/2).translate(0,.08,0),mi({map:ie}),A),c:Me(new on(Math.SQRT2,Math.SQRT2,1,4,1,!0).rotateY(Math.PI/4).translate(0,.5,0),c(jt(),16777215,.8),A),n:Me(kt([[2,0,1],[2,0,-1]].flatMap(([P,,U])=>[new wn(P,.06,.05).translate(0,.09,U),new wn(.05,.06,P).translate(U,.09,0)])),r(16777215,2),A)},A},dome(){let A=new at,P=pe(ie);return P.repeat.set(9,4),P.needsUpdate=!0,A.userData={s:Me(new Un(1,36,14,0,Qn,0,Math.PI/2),mi({map:P,blending:An}),A),r:Me(ei(),mi({}),A),t:P},A.userData.r.position.y=.14,A},beam(){let A=new at,P=new on(1,1,1,8).rotateZ(Math.PI/2).translate(.5,0,0);return A.userData={a:Me(P,r(16777215,3),A),b:Me(P,c(null,16777215,.28),A)},A},cloud(){let A=new at;for(let P=0;P<12;P++){let U=new ka(new kr({map:f(),transparent:!0,depthWrite:!1}));A.add(U)}return A.userData={},A},arm(){let A=new at,P=u("armG",()=>new Un(1,12,9)),U=u("armI",()=>o(P));for(let V=0;V<16;V++){let ee=new at;Me(P,_e(12079103,{roughness:.25}),ee,1),Me(U,a,ee),A.add(ee)}return A},cross(){let A=new at;return A.userData={m:Me(kt([pa().clone(),...[0,1,2,3].map(P=>new $t(.44,.07).rotateX(-Math.PI/2).translate(1,0,0).rotateY(P*Qn/4))]),mi({color:16722517}),A)},A}},ma={};function qo(A,P,U){for(let V in Xo){let ee=ma[V]||(ma[V]=[]),W=A.filter(X=>X.k===V);for(let X=0;X<Math.max(W.length,ee.length);X++){let oe=ee[X],j=W[X];if(!j){oe.visible=!1;continue}oe||(oe=ee[X]=Xo[V](),e.add(oe)),oe.visible=!0;let fe=oe.userData,b=d(j.col||"#fff"),N=j.a==null?1:j.a;if(oe.position.set(y(j.x),h(j.z||0)+(j.k==="zone"||j.k==="cross"||j.k==="dome",0),_(j.y)),V==="zone"){let k=Math.max(.01,h(j.r));for(let q of[fe.f,fe.d,fe.p,fe.c])q.material.color.copy(b);if(fe.f.scale.set(k,1,k),fe.d.scale.set(k,1,k),fe.d.rotation.y=-P*.7,fe.c.scale.set(k,h(j.h||40),k),fe.f.material.opacity=(j.fill==null?.5:j.fill)*N*.55,fe.f.visible=j.fill!==0,fe.c.material.opacity=(j.r<14?.5:.14+.2*(j.pr||0))*N,fe.d.material.color.multiplyScalar(1.7),fe.p.visible=j.pr!=null,fe.p.visible){let q=Math.max(.01,k*(j.inn?1-j.pr:j.pr));fe.p.scale.set(q,1,q),fe.p.material.color.multiplyScalar(2.2)}}else if(V==="box"){let k=h(j.r);oe.scale.set(k,1,k),fe.c.scale.y=h(j.on?60:16),fe.f.material.color.copy(b),fe.c.material.color.copy(b),fe.n.material.color.copy(b).multiplyScalar(j.on?2.4:1),fe.f.material.opacity=j.on?.5:.18,fe.c.material.opacity=j.on?.6+.3*Math.sin(P*18):.3}else if(V==="dome"){let k=h(j.r);fe.s.scale.set(k,k*.92,k),fe.r.scale.set(k,1,k),fe.s.material.color.copy(b),fe.s.material.opacity=N*(.32+.12*Math.sin(P*10)),fe.r.material.color.copy(b).multiplyScalar(2),fe.t.offset.x=P*.06}else if(V==="beam"){let k=h(j.x2-j.x),q=h(j.y2-j.y),J=Math.max(.01,Math.hypot(k,q)),we=h(j.w||3);oe.position.y=h((j.z||0)+(j.h||24)),oe.rotation.y=-Math.atan2(q,k),fe.a.scale.set(J,we,we),fe.b.scale.set(J,we*3.2,we*3.2),fe.a.material.color.copy(b).multiplyScalar(2.6),fe.b.material.color.copy(b),fe.a.visible=!j.dash||Math.sin(P*30)>-.3}else if(V==="cloud"){let k=h(j.r);oe.children.forEach((q,J)=>{let we=J*2.4+P*(.25+J%3*.1),Xe=k*(J%4?.72:.3),Re=.5+J%3*.5+.2*Math.sin(P*2+J);q.position.set(Math.cos(we)*Xe,Re,Math.sin(we)*Xe),q.scale.setScalar(k*1.15),q.material.color.set(J%2?16751334:13127640),q.material.opacity=.42*N})}else if(V==="arm"){let k=h(j.x2-j.x),q=h(j.y2-j.y),J=Math.hypot(k,q)||1;oe.children.forEach((we,Xe)=>{let Re=Xe/15,ke=Math.sin(P*12-Re*7)*.5*Math.sin(Re*Math.PI);we.position.set(k*Re-q/J*ke,.8+Math.sin(Re*Math.PI)*1.7,q*Re+k/J*ke),we.scale.setScalar(.42-Re*.17)})}else{let k=h(j.r);oe.position.y+=.35,oe.rotation.y=-P,oe.scale.set(k,1,k),fe.m.material.color.copy(b).multiplyScalar(2)}}}}let Qi=new Yt,fr=new H,ga=new H,Yo=new Gn,dr=new He;return{mobs:Ke,set(A){A?K(A):zt();for(let[P,U]of Mt)ue(P,U)},frame(A){let P=A.tr,U=!!(ve&&P&&P.road);ve&&(ve.visible=U),Be({...A,tr:P||{props:[]}});{let V=P?P.mobs:[];Ee(V.filter(ee=>Ke.has(ee.sk)),A.time,A.dt||.016,P?P.py:0,P?P.px:0),Ge(V.filter(ee=>!Ke.has(ee.sk)),A.yaw||0,A.time)}if(Rt(P&&P.boss,A.time),qo(P&&P.fx||[],A.time),!!U){Y.offset.x=-A.time*3.4;for(let V of Le)V(A.time,P);if(Ae){let V=Ae.userData.y;Oe.cells.forEach((ee,W)=>{V[W]=ee.st===2?V[W]-.5*Math.min(1,A.dt*60):0;let X=ee.st===1?Math.sin(A.time*70+W)*.05:0;fr.set(y(ee.x)+X,h(-7)+Math.max(-26,V[W]),_(ee.y)),ga.set(h(ee.sw-4),h(14),h(ee.sl-4)),Ae.setMatrixAt(W,Qi.compose(fr,Yo,ga)),Ae.setColorAt(W,dr.set(ee.st===1?14696540:5924756))}),Ae.instanceMatrix.needsUpdate=!0,Ae.instanceColor&&(Ae.instanceColor.needsUpdate=!0)}We&&(We.visible=!!P.chase,P.chase&&(We.position.z=_(P.chase.y),u("virus").uniforms.t.value=A.time))}}}}var cr=Math.PI*2,Hs=(n,e,t)=>Math.max(e,Math.min(t,n)),Fp=(n,e)=>n+Math.random()*(e-n),Ho=(n,e,t)=>n+(e-n)*t,Qt=22.8,xt=10,la=6.2,$u=.42,xy=329226,Ln=3520767,Xn=16735432,_y=.68,fh=-8,gs=n=>n<la-.8?-$u+.05*(n/la)**2:n<la?Ho(-$u+.04,0,Kc.smoothstep(n,la-.8,la)):0,Xt,xn,On,hi,Yu,Os,Ai=0,No=0,Zi=270,Ji=470,ks=1,da=!1,Bs,jn,Uo,zs,Bn,Fo,Oo,ca,Ap;var Ku,Qu,ua,zo,Tn,uh,wi,dh,vy,Yi,Op=[],Us=[Ln,Xn],ph=[];function hr(n){return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
  { float l = max(max(reflectedLight.directDiffuse.r, reflectedLight.directDiffuse.g), reflectedLight.directDiffuse.b); float s = l < 0.02 ? 0.0 : (floor(l * 3.0) + smoothstep(0.35, 0.65, fract(l * 3.0))) / 3.0; reflectedLight.directDiffuse *= mix(1.0, s / max(l, 0.001), 0.8); }`)},n}function Rp(n,e,t,i,s){let r=n.onBeforeCompile,a=Object.prototype.hasOwnProperty.call(n,"onBeforeCompile"),o=l=>l.toFixed(4);return n.customProgramCacheKey=()=>["gf",e,t,i,s,a].join(),n.onBeforeCompile=l=>{a&&r(l),l.uniforms.gT=Tn.t,l.uniforms.gK=Tn.k,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 gW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
gW = (modelMatrix * vec4(transformed, 1.)).xyz;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 gW; uniform float gT, gK;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  { float mx = max(max(diffuseColor.r, diffuseColor.g), diffuseColor.b), mn = min(min(diffuseColor.r, diffuseColor.g), diffuseColor.b), sat = smoothstep(.12, .4, mx - mn) * ${o(i)}; vec3 dk = mix(vec3(.34,.27,.80), vec3(1.), sat); diffuseColor.rgb *= dk; totalEmissiveRadiance *= dk;
    vec2 p = gW.xz / ${o(e)}, f = fwidth(p) * 1.1, d = abs(fract(p - .5) - .5), w = vec2(.016), l = smoothstep(w + f, w, d) * min(vec2(1.), (w * 2. + f) / max(f * 2., vec2(1e-4))); float run = pow(1. - fract(gW.z / 26. + gT * .5), 10.), g = max(l.x, l.y);
    vec3 c = mix(vec3(.16,.62,1.), vec3(1.,.27,.74), smoothstep(-${o(t)}, ${o(t)}, gW.x)); totalEmissiveRadiance += c * (g * (.36 + .9 * run) + (exp(-d.x * 11.) + exp(-d.y * 11.)) * .055) * ${o(s)} * gK * (1. - sat * .8); }`)},n}var Cp={},qn=(n,e)=>Cp[n]||(Cp[n]=e()),Hn=(n,e={})=>qn("p"+n+JSON.stringify(e),()=>hr(new fn(Object.assign({color:n,metalness:.45,roughness:.34},e)))),ju=(n=12175060,e=.2)=>Hn(n,{metalness:.95,roughness:e}),ms=(n,e=2.4)=>new St({color:new He(n).multiplyScalar(e)}),mh=qn("ink",()=>{let n=new St({color:xy,side:In});return n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normal * 0.042;")},n}),tf=n=>{let e=n.clone();for(let t of Object.keys(e.attributes))t!=="position"&&e.deleteAttribute(t);return e=oh(e,.001),e.computeVertexNormals(),e};function cn(n,e,t,i=!0){let s=new tt(n,e);return s.castShadow=i,s.receiveShadow=!0,t.add(s),s.add(new tt(tf(n),mh)),s}var ha=(n,e=48)=>new er(n.map(t=>new me(t[0],t[1])),e);function $i(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new bs(i);return s.colorSpace=un,s}var Wo=()=>qn("gt",()=>$i(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)})),yy=()=>qn("bt",()=>$i(256,256,n=>{n.translate(128,128);for(let e=0;e<26;e++){n.strokeStyle=`rgba(255,255,255,${.15+Math.random()*.6})`,n.lineWidth=1+Math.random()*3;let t=74+Math.random()*52,i=Math.random()*cr;n.beginPath(),n.arc(0,0,t,i,i+.5+Math.random()*1.5),n.stroke()}})),Ki=(n,e,t=1)=>new St({map:n,color:e,transparent:!0,opacity:t,depthWrite:!1,side:Vt,blending:An}),Zu={},ur=n=>{if(Zu[n])return Zu[n];let e=new He(16777215);try{let t=/(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(n);t?e.setRGB(t[1]/255,t[2]/255,t[3]/255,un):e.set(n)}catch{}return Zu[n]=e},Ip={};function Bo(n,e){return Ip[n+e]||(Ip[n+e]=(()=>{let t=n==="crown"?Xu("crown",e,1.24,1.36,.2,.2):Xu("ring",e,1.66,1.12,.2,0);return t.capM=hr(new fn({map:t.map,metalness:.3,roughness:.36,envMapIntensity:.9,emissive:16777215,emissiveMap:t.map,emissiveIntensity:.1})),t.sideM=hr(new fn({vertexColors:!0,metalness:.55,roughness:.3})),t.neonM=new St({vertexColors:!0,color:new He(1.2,1.2,1.2)}),t})())}var Pp=(n,e,t)=>qn("boss"+n+t,()=>{let i=e.clone();return i.onBeforeCompile=e.onBeforeCompile,i.color=new He(1,.36,.4),i.emissive=new He(9043992),i.emissiveMap=null,i.emissiveIntensity=.55,i});function Lp(n,e,t){for(let[i,s,r]of[[n.cap,t?Pp(t,n.capM,0):n.capM,!0],[n.side,t?Pp(t,n.sideM,1):n.sideM,!0],[n.neon,n.neonM,!1]])if(i){let a=new tt(i,s);a.castShadow=r,a.receiveShadow=r,e.add(a)}e.add(new tt(n.ink,mh))}var Dp=n=>(n=n.toNonIndexed(),n.computeVertexNormals(),n),My=()=>qn("base",()=>({tip:ha([[0,0],[.09,.03],[.16,.16],[.2,.42],[.42,.5],[.42,.6],[0,.6]],20),hull:Dp(ha([[.42,.5],[.72,.56],[1.14,.84],[1,.96],[.4,.98]],7)),core:new Fn(1.1,.07,8,28).rotateX(Math.PI/2).translate(0,.93,0),neck:Dp(ha([[.3,.96],[1.06,.96],[.92,1.36],[.3,1.38]],9)),collar:ha([[.43,1.5],[.61,1.5],[.61,1.88],[.55,1.96],[.45,1.94],[.43,1.84]],40),pic:new ls(.44,40).rotateX(-Math.PI/2),glass:new Un(.47,28,10,0,cr,0,Math.PI/2).scale(1,.42,1),pool:new $t(6.8,6.8).rotateX(-Math.PI/2),blur:new bi(1.4,2.3,64,1).rotateX(-Math.PI/2),shield:new Un(2.55,32,20)})),qi={},ch=0;function ko(n,e=xn){let t=My(),i=new at,s=new at,r=new at,a=new at,o=new at,l=new at,c=new at;i.add(s),s.add(r,c),r.add(l,o,a);let f=n.side?16722517:61695;cn(t.tip,ju(14674160,.14),l),cn(t.hull,Hn(2304568,{metalness:.8,roughness:.3}),l),l.add(new tt(t.core,ms(n.glow,2.4))),cn(t.neck,ju(5858679,.28),l),cn(t.collar,Hn(new He(n.color).getHex(),{metalness:.75,roughness:.2}),a),Lp(Bo("ring",n.w),o);{let E=qn("bl"+n.w,()=>{let R=Ep(n.w);return R.ink=tf(R.body),R.edgeM=new St({color:new He(R.col).multiplyScalar(1.5),side:Vt}),R}),L=new tt(E.body,qn("bladeM",()=>hr(new fn({vertexColors:!0,flatShading:!0,metalness:.45,roughness:.28}))));L.castShadow=L.receiveShadow=!0,o.add(L,new tt(E.ink,mh),new tt(E.edge,E.edgeM))}Lp(Bo("crown",n.c),a,n.boss&&n.c);let d=new vn(n.img);d.colorSpace=un,d.needsUpdate=!0,d.anisotropy=4;let[u,p,g]=n.face;d.repeat.set(2*g/256,2*g/256),d.offset.set((u-g)/256,1-(p+g)/256);let S=new tt(t.pic,new St({map:d,toneMapped:!1}));S.position.y=1.9,c.add(S);let h=new tt(t.glass,qn("glass",()=>new fn({color:16777215,transparent:!0,opacity:.16,roughness:.02,metalness:.2,envMapIntensity:2.4,depthWrite:!1})));h.position.y=1.92,c.add(h);let x=new tt(t.pool,Ki(Wo(),f,.42)),v=new tt(t.blur,Ki(yy(),f,.3));i.add(x),v.position.y=1.32,s.add(v);let y=new tt(t.shield,new tn({transparent:!0,depthWrite:!1,side:Vt,blending:An,uniforms:{t:{value:0}},vertexShader:"varying vec3 n, v, p; void main(){ vec4 q = modelViewMatrix * vec4(position,1.); n = normalMatrix * normal; v = -q.xyz; p = position; gl_Position = projectionMatrix * q; }",fragmentShader:"uniform float t; varying vec3 n, v, p; void main(){ float f = pow(1. - abs(dot(normalize(n), normalize(v))), 2.); float h = step(.92, fract(p.y * 2.2 - t * 1.4)); gl_FragColor = vec4(vec3(.35,.72,1.) * (f * 1.1 + h * .18 + .03), 1.); }"}));y.position.y=1,y.visible=!1,i.add(y);let _=16,T=new Ut;T.setAttribute("position",new an(new Float32Array(_*6),3)),T.setAttribute("color",new an(new Float32Array(_*6),3));let M=[];for(let E=0;E<_-1;E++)M.push(E*2,E*2+1,E*2+2,E*2+1,E*2+3,E*2+2);T.setIndex(M);let m=new tt(T,qn("tr",()=>new St({vertexColors:!0,transparent:!0,depthWrite:!1,side:Vt,blending:An})));return m.frustumCulled=!1,e.add(m),e.add(i),{root:i,tilt:s,spin:r,cg:a,rg:o,bg:l,pg:c,pic:S,pool:x,blur:v,shield:y,trail:m,lx:0,lz:0,img:n.img,f:d}}function Sy(n){let e=qi[n];xn.remove(e.root,e.trail),e.f.dispose(),e.trail.geometry.dispose(),delete qi[n]}function by(n){ch++;let e=n.time;for(let t of n.tops){let i=qi[t.key];if(i||(i=qi[t.key]=ko(t)),i.stamp=ch,i.img!==t.img&&t.img.complete&&(i.img=i.f.image=t.img,i.f.needsUpdate=!0),i.root.visible=!t.hide,i.trail.visible=!t.hide,t.hide)continue;let s=(t.x-Zi)/Qt,r=(t.y-Ji)/Qt,a=Math.hypot(s,r),o=a>xt?0:gs(a),l=o+t.h,c=t.vx/Qt,f=t.vy/Qt;i.root.position.set(s,l,r);let d=Hs(t.spin,0,1),u=t.stop?0:.02+(1-d)*.2+t.wob,p=e*(9-4*d)+t.side*2,g=1-Math.exp(-9*n.dt);i.lx=Ho(i.lx,Hs(f*.018,-.3,.3)+Math.sin(p)*u,g),i.lz=Ho(i.lz,Hs(-c*.018,-.3,.3)+Math.cos(p)*u,g),i.pic.rotation.y=n.yaw||0,i.tilt.rotation.set(i.lx+t.tumble*.8,0,i.lz+t.tumble),i.spin.rotation.y=-t.ang,i.blur.rotation.y=t.ang*.31,i.blur.material.opacity=.42*d;let S=t.h-(t.fz||0);i.pool.position.y=.06-S,i.pool.material.opacity=.42*Hs(1-S/5,0,1),i.pool.visible=a<xt+1||!!t.road,i.root.scale.setScalar((t.s||1)*_y);{let T=t.burst||0,M=(m,E,L,R,D,O)=>{if(!T){m.userData.b&&(m.position.set(0,0,0),m.rotation.set(0,0,0),m.userData.b=0);return}m.userData.b=1,m.position.set(E*T,Math.max(-1.1,L*T-7*T*T),R*T),m.rotation.set(D*T,0,O*T)};M(i.cg,2.6,8.5,.8,5,7),M(i.pg,.4,9.5,-.6,.6,.4),M(i.rg,-3.2,5.5,1.6,4,-6),M(i.bg,.8,3,-2.4,-7,3),T?(i.blur.visible=i.pool.visible=!1,i.trail.visible=!1):i.blur.visible=!0}i.shield.visible=!!t.shield&&!t.burst,i.shield.material.uniforms.t.value=e;let h=i.trail.geometry.attributes.position,x=i.trail.geometry.attributes.color,v=t.trail,y=v.length,_=ur(t.trailCol);if(i.trail.visible=y>2,t.burst&&(i.trail.visible=!1),y>2){for(let T=0;T<16;T++){let M=Math.min(T,y-1),m=v[Math.max(0,M-1)],E=v[Math.min(y-1,M+1)],L=Math.hypot(E.x-m.x,E.y-m.y)||1,R=M/y,D=(3+17*R*R)/Qt,O=-(E.y-m.y)/L*D,B=(E.x-m.x)/L*D,C=(v[M].x-Zi)/Qt,F=(v[M].y-Ji)/Qt,Z=gs(Math.min(xt,Math.hypot(C,F)))+.12+(t.fz||0);h.setXYZ(T*2,C+O,Z,F+B),h.setXYZ(T*2+1,C-O,Z,F-B);let Y=.75*R;x.setXYZ(T*2,_.r*Y,_.g*Y,_.b*Y),x.setXYZ(T*2+1,_.r*Y,_.g*Y,_.b*Y)}h.needsUpdate=x.needsUpdate=!0}}for(let t in qi)qi[t].stamp!==ch&&(qi[t].root.visible=qi[t].trail.visible=!1,ch-qi[t].stamp>1200&&Sy(t))}var Np=n=>{for(;n.children.length;)n.children.pop().traverse(t=>{t.geometry&&t.geometry.dispose()})},hh=(n,e,t,i,s,r,a=.05)=>{let o=new Vn,l=Math.max(2,Math.ceil((i-t)/.09));for(let c=0;c<=l;c++){let f=t+(i-t)*c/l;o[c?"lineTo":"moveTo"](Math.cos(f)*e,Math.sin(f)*e)}for(let c=l;c>=0;c--){let f=t+(i-t)*c/l;o.lineTo(Math.cos(f)*n,Math.sin(f)*n)}return new Jn(o,{depth:s,bevelEnabled:a>0,bevelSize:a,bevelThickness:a,bevelSegments:1}).rotateX(Math.PI/2).translate(0,r+s,0)};function Ey(n,e,t,i,s){let r=[],a=Math.max(4,Math.ceil((i-t)/.06));for(let o=0;o<=a;o++){let l=t+(i-t)*o/a;r.push(new H(Math.cos(l)*n,e,Math.sin(l)*n))}return new $n(new Si(r),a,s,6)}function Ty(n,e,t){let i=[],s=[],r=[],a=0;n.forEach((l,c)=>{let f=n[Math.max(0,c-1)],d=n[Math.min(n.length-1,c+1)],u=Math.hypot(d.x-f.x,d.z-f.z)||1,p=-(d.z-f.z)/u*e,g=(d.x-f.x)/u*e;c&&(a+=Math.hypot(l.x-n[c-1].x,l.z-n[c-1].z));let S=gs(Math.hypot(l.x,l.z))+t;i.push(l.x+p,S,l.z+g,l.x-p,S,l.z-g),s.push(a,0,a,1),c&&r.push(c*2-2,c*2,c*2-1,c*2-1,c*2,c*2+1)});let o=new Ut;return o.setAttribute("position",new ct(i,3)),o.setAttribute("uv",new ct(s,2)),o.setIndex(r),o.computeVertexNormals(),o}var Go=(n,e,t,i)=>new Jn(n.reduce((s,[r,a],o)=>(s[o?"lineTo":"moveTo"](Math.cos(a)*r,Math.sin(a)*r),s),new Vn),{depth:e,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:1}).rotateX(Math.PI/2).translate(0,t+e,0),Vo=(n,e)=>{let t=n.attributes.position;for(let i=0;i<t.count;i++){let s=e(t.getX(i),t.getY(i),t.getZ(i));t.setXYZ(i,s[0],s[1],s[2])}return n.computeVertexNormals(),n};function wy(n,e,t,i){let s=(e-n)/2,r=xt/Math.cos(s)+.05,a=(e-n)*.2;return Vo(Go([[r,n],[r,e],[xt+.85,e],[xt+1.3,e-a],[xt+1.3,n+a],[xt+.85,n]],t,i,.05),(o,l,c)=>{let f=Math.hypot(o,c),d=Math.max(0,l-i)*.2+f,u=d/f;return[o*u,l-Math.max(0,f-xt-.45)*.42*(l>i+t*.5?1:0),c*u]})}function Up(n,e,t,i,s,r){let a=n+(i-.12)*.2,o=1/Math.cos((t-e)/2),l=c=>new H(Math.cos(c)*a*o,i,Math.sin(c)*a*o);return new $n(new Bi(l(e),l(t)),1,r,5)}function Ay(n,e,t){let i=e-n,s=xt+1.32,r=[[s,n],[s,e],[s+t*.34,e],[s+t*.5,n+i*.8],[s+t,n+i*.2],[s+t*.62,n-.01]],a=(u,p)=>p-Math.max(0,u-s)*.3-(p<-.1?-.25*Math.max(0,u-s)/t:0),o=Vo(Go(r,.42,-.36,.05),(u,p,g)=>[u,a(Math.hypot(u,g),p),g]),l=r.slice(2).map(([u,p])=>new H(Math.cos(p)*(u+.03),a(u,.06)+.03,Math.sin(p)*(u+.03))),c=[],f=[[s+.14,n+i*.14],[s+.14,e-i*.14],[s+t*.28,e-i*.14],[s+t*.4,n+i*.68],[s+t*.72,n+i*.24],[s+t*.5,n+i*.12]],d=Vo(Go(f,.1,.06,.03),(u,p,g)=>[u,a(Math.hypot(u,g),p),g]);for(let u=0;u+1<l.length;u++)c.push(new $n(new Bi(l[u],l[u+1]),1,.06,5));return{body:o,inlay:d,edge:kt(c)}}function Ry(n,e,t){let i=(e-n)*.22;return Vo(Go([[xt+.22,n],[xt+.22,e],[xt+.62,e],[xt+.9,e-i],[xt+.9,n+i],[xt+.62,n]],.07,.12+t+.03,.03),(s,r,a)=>{let o=Math.hypot(s,a),l=(o+t*.2)/o;return[s*l,r-Math.max(0,o-xt-.45+0)*.42,a*l]})}function Cy(n,e,t){return Vo(Go([[xt+1.24,n],[xt+1.24,e],[xt+1.42,e-.02],[xt+1.42,n+.02]],t*.3,.12+t*.08,.03),(i,s,r)=>[i,s,r])}function Iy(n,e){let t=new Vn;return[[0,0],[1.1,0],[1.75,e],[.75,e*.62],[.62,e*.34]].forEach(([i,s],r)=>t[r?"lineTo":"moveTo"](i,s)),new Jn(t,{depth:.16,bevelEnabled:!0,bevelSize:.06,bevelThickness:.1,bevelSegments:1}).translate(0,0,-.08).rotateY(-n).translate(Math.cos(n)*(xt+1.35),-.1,Math.sin(n)*(xt+1.35))}function Py(n){let e=new Vn;return[[-.42,0],[.5,0],[.62,n*.55],[.34,n*1.12],[-.2,n*.92]].forEach(([t,i],s)=>e[s?"lineTo":"moveTo"](t,i)),new Jn(e,{depth:.34,bevelEnabled:!0,bevelSize:.08,bevelThickness:.1,bevelSegments:1}).translate(0,0,-.17)}var Fs;function Ly(n){let e=Hs((n.wallH||24)/24,.45,2.2)*.8;Yi=null,Us=n.lit||[Ln,Xn],Op.forEach(T=>{T.visible=!n.road}),Fo.color.set(Us[0]),Oo.color.set(Us[1]),Np(jn),Np(Uo),Bs.map&&Bs.map.dispose();let t=new bs(n.floor);t.colorSpace=un,t.anisotropy=8,Bs.map=Bs.emissiveMap=t,Bs.needsUpdate=!0;let i=n.gates.slice().sort((T,M)=>T.a-M.a),s=[],r=[],a=i.length?i.map((T,M)=>[T.a+T.half,M+1<i.length?i[M+1].a-i[M+1].half:i[0].a-i[0].half+cr]):[[0,cr]],o=[],l=[],c=[],f=[],d=[],u=[],p=[],g=[],S=[],h=[],x=[1,1.28,.92,1.12,1.42,.98,1.2],v=T=>Math.sin(T)>.35,y=T=>Math.sin(T)<-.72,_=0;for(let[T,M]of a){let m=Math.max(1,Math.round((M-T)/.3)),E=(M-T)/m,L=.012;for(let R=0;R<m;R++,_++){let D=T+E*R,O=D+E,B=D+E/2,C=e*(v(B)?.86+.14*(_%2):x[_%7]);(_%5===2?r:s).push(wy(D+L,O-L,C,.12)),(Math.cos(B)<0?o:l).push(Up(xt-.07,D+.04,O-.04,.12+C*.86,C,.05),Up(xt+1.4,D+.09,O-.09,.12+C*.36,C,.05)),g.push(Ry(D+.045,O-.045,C)),_%2&&S.push(Cy(D+.1,O-.1,C))}jn.add(new tt(hh(xt+.06,xt+1.1,T,M,.4,-.2,0),Hn(1053727,{})));for(let R=T+.02,D=_;R<M-.1;D++){let O=Math.min([.42,.26,.52,.32,.38][D%5],M-.02-R),B=R+O/2;if(!(n.road&&v(B))&&O>.12){let C=y(B)?1.1:[2.9,1.5,3.6,1.9,2.4][D%5]*Math.min(1,O/.3),F=Ay(R,R+O-.03,C);(D%2?c:f).push(F.body),(Math.cos(B)<0?d:u).push(F.edge),h.push(F.inlay),!v(B)&&!y(B)&&D%2&&p.push(Iy(B,1.5+e*.7))}R+=O}}cn(kt(s),Hn(4872830,{metalness:.6,roughness:.36}),jn),r.length&&cn(kt(r),Hn(16576010,{roughness:.4}),jn);for(let[T,M,m]of[[o,Us[0],2.4],[l,Us[1],2.4],[d,Us[0],1.7],[u,Us[1],1.7]])T.length&&jn.add(new tt(kt(T),ms(M,m)));for(let[T,M]of[[c,3819112],[f,5662092],[p,10466002],[g,8886717],[S,2305095],[h,8228790]])T.length&&cn(kt(T),Hn(M,{metalness:.55,roughness:.34,flatShading:!0}),jn);for(let T of i){let M=ur(T.col);for(let R of[-1,1]){let D=T.a+R*(T.half+.035),O=T.goal?2.6:1.9,B=Py(O),C=new at;C.position.set(Math.cos(D)*(xt+.62),0,Math.sin(D)*(xt+.62)),C.rotation.y=-D,cn(B,Hn(2831698,{metalness:.6,flatShading:!0}),C);let F=new tt(new wn(.1,O*.62,.16).rotateZ(-.16).translate(-.36+O*.03,O*.5,0),new St({color:M.clone().multiplyScalar(2.6)}));C.add(F);let Z=F.clone();Z.position.set(.98+O*.06,0,0),C.add(Z),jn.add(C)}if(T.goal){Yi=new at;let R=3;for(let D=0;D<R;D++){let O=2*T.half/R,B=hh(xt+.15,xt+.75,T.a-T.half+O*D+.004,T.a-T.half+O*(D+1)-.004,2,0,.05),C=B.attributes.uv,F=B.attributes.position;for(let Z=0;Z<F.count;Z++)C.setXY(Z,(F.getX(Z)+F.getY(Z))*.8,0);cn(B,hr(new fn({map:qn("hzG",()=>{let Z=$i(64,4,Y=>{Y.fillStyle="#fcee0a",Y.fillRect(0,0,64,4),Y.fillStyle="#0b0b0f",Y.fillRect(0,0,30,4)});return Z.wrapS=Li,Z}),metalness:.35,roughness:.4,emissive:16719936,emissiveIntensity:0})),Yi)}jn.add(Yi)}if((T.door||T.goal)&&(jn.add(new tt(hh(xt-.1,xt+1.3,T.a-T.half,T.a+T.half,.04,-.02,0),Hn(2765648))),T.door))continue;let m=new tt(hh(xt,xt+1.5,T.a-T.half,T.a+T.half,.05,-.7,0),new St({color:M.clone().multiplyScalar(.9)}));jn.add(m);let E=new tt(Ey(xt-.02,.05,T.a-T.half,T.a+T.half,.08),new St({color:M.clone().multiplyScalar(2.6)}));jn.add(E);let L=new tt(new $t(T.half*xt*2.6,3.2).translate(0,1.2,0),Ki(qn("beam",()=>$i(8,64,R=>{let D=R.createLinearGradient(0,64,0,0);D.addColorStop(0,"rgba(255,255,255,.9)"),D.addColorStop(1,"rgba(255,255,255,0)"),R.fillStyle=D,R.fillRect(0,0,8,64)})),M.clone(),.4));L.position.set(Math.cos(T.a)*(xt+.9),-.5,Math.sin(T.a)*(xt+.9)),L.rotation.y=Math.PI/2-T.a,L.userData.beam=1,jn.add(L)}n.rails.length&&!Fs&&(Fs=$i(64,64,T=>{T.fillStyle="#0f3d47",T.fillRect(0,0,64,64),T.strokeStyle="#00f0ff",T.lineWidth=9,T.beginPath(),T.moveTo(16,8),T.lineTo(44,32),T.lineTo(16,56),T.stroke()}),Fs.wrapS=Li,Fs.repeat.x=1);for(let T of n.rails){let M=T.filter((E,L)=>L%4===0||L===T.length-1).map(E=>({x:(E.x-Zi)/Qt,z:(E.y-Ji)/Qt})),m=Ty(M,.5,.1);Uo.add(new tt(m,qn("chev",()=>new fn({map:Fs,emissive:16777215,emissiveMap:Fs,emissiveIntensity:.85,roughness:.4,side:Vt}))));for(let E of[-1,1]){let L=M.map((R,D)=>{let O=M[Math.max(0,D-1)],B=M[Math.min(M.length-1,D+1)],C=Math.hypot(B.x-O.x,B.z-O.z)||1,F=R.x-(B.z-O.z)/C*.5*E,Z=R.z+(B.x-O.x)/C*.5*E;return new H(F,gs(Math.hypot(F,Z))+.17,Z)});cn(new $n(new Si(L),L.length*2,.085,6),Hn(16576010,{roughness:.3}),Uo)}}n.goalOnly&&(zs.visible=!1),zs.visible=n.core>0,zs.scale.set((n.core||.3)*xt,1,(n.core||.3)*xt)}var ef=420,fa,Bp=[],Hp=[],Ib=new H;function Dy(n){let e=0,t=fa.geometry.attributes.position,i=fa.geometry.attributes.color;for(let s of n.particles){if(e>=ef)break;s.z3==null&&(s.f3=n.zAt?n.zAt(s.x,s.y)/Qt:0,s.z3=.9,s.vz3=Fp(1,7.5),s.at3=n.time);let r=Math.min(.05,Math.max(0,n.time-s.at3));s.at3=n.time,s.vz3-=16*r,s.z3+=s.vz3*r,s.z3<.06&&(s.z3=.06,s.vz3=Math.abs(s.vz3)*.4);let a=(s.x-Zi)/Qt,o=(s.y-Ji)/Qt,l=gs(Math.min(xt,Math.hypot(a,o)))+s.f3,c=Math.min(1,s.t*2.5)*1.9,f=ur(s.color),d=s.streak?.055:.03,u=(s.vx||0)/Qt,p=(s.vy||0)/Qt,g=s.streak?0:.08;t.setXYZ(e*2,a,l+s.z3,o),t.setXYZ(e*2+1,a-u*d-g,l+s.z3-s.vz3*d*.6-g,o-p*d),i.setXYZ(e*2,f.r*c,f.g*c,f.b*c),i.setXYZ(e*2+1,f.r*c*.2,f.g*c*.2,f.b*c*.2),e++}fa.geometry.setDrawRange(0,e*2),t.needsUpdate=i.needsUpdate=!0,Bp.forEach((s,r)=>{let a=n.waves[r];if(s.visible=!!a,!a)return;let o=a.t/a.max,l=(8+(1-o)*a.R1)/Qt,c=(a.x-Zi)/Qt,f=(a.y-Ji)/Qt;s.position.set(c,gs(Math.min(xt,Math.hypot(c,f)))+.3+(n.zAt?n.zAt(a.x,a.y)/Qt:0),f),s.scale.set(l,1,l),s.material.color.copy(ur(a.col)),s.material.opacity=o*.9}),Hp.forEach((s,r)=>{let a=n.decals[r];if(s.visible=!!a,!a)return;let o=(a.x-Zi)/Qt,l=(a.y-Ji)/Qt;s.position.set(o,gs(Math.min(xt,Math.hypot(o,l)))+.03+r*.001,l),s.rotation.y=-a.a,s.scale.setScalar(a.r/Qt*1.1),s.material.opacity=Math.min(1,a.life/2)*.8})}function Ny(n){Xt=new nh({canvas:n,alpha:!0,antialias:!1,powerPreference:"high-performance"}),Xt.toneMapping=rr,Xt.toneMappingExposure=.98,Xt.shadowMap.enabled=!0,Xt.shadowMap.type=ir,xn=new Ui,On=new En(46,1,1,400),On.matrixAutoUpdate=!0,wi=new at,xn.add(wi),xn.fog=new Ha(2888816,60,170);{let s=new Ui,r=(o,l,c,f,d,u,p,g)=>{let S=new tt(new wn(o,l,c),new St({color:new He(p).multiplyScalar(g)}));S.position.set(f,d,u),s.add(S)};s.background=new He(789024),r(16,.5,5,0,12,0,16777215,7),r(1,10,14,-14,5,0,Ln,5),r(1,10,14,14,5,0,Xn,5),r(12,2,1,0,3,14,10479871,4),r(12,2,1,0,3,-14,16748508,4),r(30,1,30,0,-8,0,1709632,1);let a=new ea(Xt);xn.environment=a.fromScene(s,.03).texture,xn.environmentIntensity=.55,a.dispose()}{let s=[];for(let c=0;c<=60;c++){let f=c/60*xt;s.push([Math.max(f,1e-4),gs(f)])}let r=ha(s,96),a=r.attributes.position,o=r.attributes.uv;for(let c=0;c<a.count;c++)o.setXY(c,.5+a.getX(c)/xt*.5,.5-a.getZ(c)/xt*.5);r.computeVertexNormals(),Bs=new fn({color:16777215,roughness:.4,metalness:.2,envMapIntensity:.8,side:Vt,emissive:16777215,emissiveIntensity:.42}),Rp(Bs,xt/6,xt,1,.8);let l=new tt(r,Bs);l.receiveShadow=!0,wi.add(l),wi.add(vy=new tt(new Fn(la+.02,.035,6,96).rotateX(Math.PI/2).translate(0,.03,0),ms(Xn,2.2)))}jn=new at,Uo=new at,wi.add(jn,Uo);{let r=[0,.7,-.4,.5,-.7,.3,.9,-.2,.6,-.5,.2,.8,-.6,.4],a=[[xt+.35,-.12,0],[xt+1.2,-.62,.35],[xt-1.6,-1.9,1],[4.6,-3.6,1],[.01,-6.4,0]],o=[],l=(u,p)=>{let[g,S,h]=a[u],x=(p%14+u%2*.5)*cr/14,v=g+h*r[(p+u*5)%14];return[Math.cos(x)*v,S-h*.25*r[(p*3+u)%14],Math.sin(x)*v]};for(let u=0;u<4;u++)for(let p=0;p<14;p++){let g=l(u,p),S=l(u,p+1),h=l(u+1,p),x=l(u+1,p+1);u%2?o.push(...g,...x,...h,...g,...S,...x):o.push(...g,...S,...h,...S,...x,...h)}let c=new Ut;c.setAttribute("position",new ct(o,3)),c.computeVertexNormals(),wi.add(new tt(c,Hn(2765398,{side:Vt,metalness:.5,roughness:.4,flatShading:!0})));let f=[],d=(u,p)=>new H(...l(u,p));for(let u=0;u<14;u+=2)f.push(new $n(new Bi(d(1,u),d(2,u+1)),1,.04,5));wi.add(new tt(kt(f),ms(Xn,1.5)))}zs=new tt(new bi(.955,1,72).rotateX(-Math.PI/2),ms(16576010,1.6)),zs.material.transparent=!0,zs.position.y=-$u+.06,wi.add(zs);{Ku=ms(Ln,1.2),Qu=ms(Xn,1.2);let s=[[14.4,-1.4,.07],[18.4,-3.4,.09],[23.4,-5.6,.11]];for(let r of[0,1])for(let a of[0,1]){let o=[];for(let[c,f,d]of s)for(let u=0;u<8;u++){let p=(u+.5)*cr/8,g=Math.abs(p-Math.PI/2)<.8?1:0,S=Math.cos(p)<0?1:0;if(!(g!==r||S!==a)){let h=.1+.05*((u*3+(c|0))%3),x=f+.5*((u*5+(c|0))%3-1),v=(y,_)=>new H(Math.cos(y)*(c+_),x,Math.sin(y)*(c+_));o.push(new $n(new Bi(v(p-h,.9),v(p+h*.6,0)),1,d,5),new $n(new Bi(v(p+h*.6,0),v(p+h,1.1)),1,d,5))}}let l=new tt(kt(o),a?Ku:Qu);wi.add(l),r&&Op.push(l)}}Tn={t:{value:0},k:{value:1},c:{value:new me},tint:{value:new He(Xn)},far:{value:72},hz:{value:0}},ua=new tt(new Un(190,32,20),new tn({side:In,fog:!1,depthWrite:!1,uniforms:Tn,vertexShader:"varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying vec3 v; uniform float t, k, hz;
    float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
    float stars(vec2 q, float n, float cut){ q *= n; vec2 i = floor(q), f = fract(q) - .5; float a = h1(i); vec2 o = vec2(h1(i + 7.3), h1(i + 3.1)) * .7 - .35; float w = max(fwidth(q.y), .04), d = length(f - o); return step(cut, a) * smoothstep(w * (1. + 1.6 * h1(i + 1.7)), 0., d) * (.6 + .4 * sin(t * (1. + 3. * a) + a * 90.)); }
    void main(){ vec3 d = normalize(v); float h = d.y - hz; vec3 c = mix(vec3(.10,.035,.46), vec3(.004,.003,.022), smoothstep(0., .20, h)); c += vec3(.40,.10,.56) * exp(-abs(h) * 34.) * k + vec3(.9,.5,.9) * exp(-abs(h) * 260.); vec2 q = vec2(atan(d.x, -d.z) * 1.6, h * 2.); c += vec3(1.,.9,.95) * (stars(q, 16., .72) + .65 * stars(q + 4.7, 34., .7)) * smoothstep(.0, .06, h) * 1.4; gl_FragColor = vec4(c, 1.); }`})),ua.renderOrder=-2,xn.add(ua),zo=new tt(new ls(72,64).rotateX(-Math.PI/2).translate(0,fh,0),new tn({fog:!1,uniforms:Tn,vertexShader:"varying vec3 w; void main(){ vec4 q = modelMatrix * vec4(position,1.); w = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }",fragmentShader:`varying vec3 w; uniform float t, k, far; uniform vec2 c; uniform vec3 tint;
    float ln(float x, float wd, float f){ float d = abs(fract(x - .5) - .5); return smoothstep(wd + f, wd, d) * min(1., .5 * (wd * 2. + f) / max(f, 1e-4)); }
    void main(){ vec2 p = w.xz / vec2(6., 6.), f = fwidth(p) * 1.2; float r = length(w.xz - c), fade = 1. - pow(clamp((r - 24.) / (far - 24.), 0., 1.), 1.8);
      vec2 d = abs(fract(p - .5) - .5); float a = ln(p.x, .012, f.x), b = ln(p.y, .007, f.y), ha = exp(-d.x * 13.), hb = exp(-d.y * 17.);
      float run = pow(max(0., 1. - fract(w.z / 90. + t * .16) * 1.0), 14.); // a pulse of light runs toward the horizon
      vec3 base = mix(vec3(.006,.004,.040), vec3(.030,.020,.26), .6 * (1. - d.x * 2.) * (1. - d.y)), pk = mix(vec3(1.,.30,.78), tint, .3);
      vec3 col = base + pk * (ha * .13 + hb * .05) * (.8 + 1.1 * run) + (mix(pk, vec3(1.), .3) * a * .85 + pk * b * .5) * (.75 + 1.1 * run) * k;
      col = mix(vec3(.40,.10,.56) * k + vec3(.10,.035,.46), col, clamp(fade, 0., 1.)); gl_FragColor = vec4(col, 1.); }`})),xn.add(zo);{let r=new Ut,a=new Float32Array(420*3),o=new Float32Array(420);for(let l=0;l<420;l++)a[l*3]=Math.random(),a[l*3+1]=Math.random(),a[l*3+2]=Math.random(),o[l]=Math.random();r.setAttribute("position",new an(a,3)),r.setAttribute("s",new an(o,1)),uh=new Xa(r,new tn({transparent:!0,depthWrite:!1,blending:An,uniforms:{...Tn,px:{value:900}},vertexShader:`attribute float s; uniform float t, px; uniform vec2 c; varying float o; void main(){ vec3 b = vec3(80., 6.5, 80.), q = position * b; q.y = mod(q.y + t * (.15 + .35 * s), b.y); q.xz = mod(q.xz - c, b.xz) - b.xz * .5 + c; vec4 e = viewMatrix * vec4(q.x, ${fh.toFixed(1)} + q.y, q.z, 1.); o = (.35 + .65 * s) * sin(3.14159 * q.y / b.y) * (.65 + .35 * sin(t * (1. + 2. * s) + s * 50.)); gl_PointSize = clamp((.08 + .22 * s * s * s) * px / -e.z, 1.8, 11.); gl_Position = projectionMatrix * e; }`,fragmentShader:"varying float o; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1.,.82,.95) * o * (smoothstep(1., 0., d) + smoothstep(.45, .1, d)), 1.); }"})),uh.frustumCulled=!1,xn.add(uh)}ph=[0,1].map(s=>{let r=new at,a=$i(512,288,()=>{}),o=new tt(new $t(7.6,4.28),new St({map:a}));return cn(new wn(8.2,4.9,.5).translate(0,0,-.32),Hn(2765640,{metalness:.8}),r,!1),r.add(o),r.position.set(s?5.2:-5.2,1.5,-13.4),r.lookAt(s?1:-1,24,14),wi.add(r),a.userData={G0:r},a}),Bn=new cs(16773856,2.5),Bn.position.set(-7,17,7),Bn.castShadow=!0,Object.assign(Bn.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:4,far:40}),Bn.shadow.bias=-6e-4,Bn.shadow.normalBias=.03,xn.add(Bn,Bn.target),Fo=new ti(Ln,95,30),Oo=new ti(Xn,95,30),Fo.position.set(-11,6,-3),Oo.position.set(11,6,-3),Ap=new As(11122431,3810656,.9),ca=new ti(16769162,0,16),xn.add(Fo,Oo,Ap,ca);{let s=new Ut;s.setAttribute("position",new an(new Float32Array(ef*6),3)),s.setAttribute("color",new an(new Float32Array(ef*6),3)),fa=new Wa(s,new Wr({vertexColors:!0,transparent:!0,blending:An,depthWrite:!1})),fa.frustumCulled=!1,xn.add(fa)}let e=new bi(.88,1,56).rotateX(-Math.PI/2);Bp=Array.from({length:8},()=>{let s=new tt(e,Ki(null,16777215));return s.visible=!1,xn.add(s),s});let t=$i(128,128,s=>{let r=s.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,"rgba(6,5,10,.95)"),r.addColorStop(1,"rgba(6,5,10,0)"),s.fillStyle=r,s.fillRect(0,0,128,128),s.strokeStyle="#05060a",s.lineWidth=3;for(let a=0;a<9;a++){let o=a/9*cr,l=6;for(s.beginPath(),s.moveTo(64,64);l<56;)l+=14,o+=Fp(-.25,.25),s.lineTo(64+Math.cos(o)*l,64+Math.sin(o)*l);s.stroke()}s.strokeStyle="rgba(255,160,60,.8)",s.lineWidth=3;for(let a of[54,66,76])s.beginPath(),s.moveTo(20,a),s.lineTo(108,a+4),s.stroke()}),i=new $t(2,2).rotateX(-Math.PI/2);Hp=Array.from({length:24},()=>{let s=new tt(i,new St({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return s.visible=!1,xn.add(s),s}),dh=wp({gridFloor:Rp,scene:xn,U:Qt,paint:Hn,steel:ju,neon:ms,inkMat:mh,inkOf:tf,cvTex:$i,add:Ki,glowTex:Wo,colOf:ur,once:qn,cel:hr,CYAN:Ln,PINK:Xn}),hi=null}function Uy(n,e,t){Ai=n,No=e;let i=Math.min(t,[1,1.5,2][ks]);Xt.setPixelRatio(i),Xt.setSize(n,e,!1),On.aspect=n/e,hi&&(hi.renderTarget1.dispose(),hi.renderTarget2.dispose(),hi.passes.forEach(r=>r.dispose&&r.dispose()));let s=[512,1024,1536][ks];Bn.shadow.mapSize.x!==s&&(Bn.shadow.mapSize.set(s,s),Bn.shadow.map&&(Bn.shadow.map.dispose(),Bn.shadow.map=null)),hi=new ra(Xt,new gn(4,4,{type:yn,samples:[0,2,4][ks]})),hi.addPass(new aa(xn,On)),Yu=new Ls(new me(n,e),.3,.35,1.05),hi.addPass(Yu),hi.addPass(nf()),Os=new sa({uniforms:{tDiffuse:{value:null},inv:{value:0},sh:{value:0},dim:{value:0},foc:{value:new me(.5,.5)},asp:{value:1}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float inv, sh, dim, asp; uniform vec2 foc; varying vec2 u; void main(){ vec3 c = vec3(texture2D(tDiffuse, u + vec2(sh,0.)).r, texture2D(tDiffuse, u).g, texture2D(tDiffuse, u - vec2(sh,0.)).b); c = mix(c, 1. - c, inv); float d = length((u - foc) * vec2(1., asp)); c *= 1. - dim * smoothstep(.16, .42, d); gl_FragColor = vec4(c, 1.); }"}),hi.addPass(Os),hi.setPixelRatio(i),hi.setSize(n,e),Yu.setSize(n*i/2,e*i/2),Os.uniforms.asp.value=e/n}var Ju="";function Fy(n){let e=n.map(t=>t.name+t.score+(t.tag||"")+t.img.src.length).join("|");e!==Ju&&(Ju=e,n.forEach((t,i)=>{if(!t.img.complete||!t.img.naturalWidth){Ju="";return}let s=ph[i].image.getContext("2d"),r=i?"#ff5c9a":"#35d6ff";s.setTransform(1,0,0,1,0,0),s.fillStyle="#0a0d1c",s.fillRect(0,0,512,288),s.fillStyle=r,s.globalAlpha=.3;for(let o=-200;o<512;o+=60)s.beginPath(),s.moveTo(o,288),s.lineTo(o+160,0),s.lineTo(o+190,0),s.lineTo(o+30,288),s.fill();s.globalAlpha=1,s.drawImage(t.img,i?226:10,6,276,276);let a=i?16:496;s.textAlign=i?"left":"right",s.lineJoin="round",s.strokeStyle="#05060a",s.lineWidth=12,s.font='italic 900 46px Rajdhani, "Arial Black", sans-serif',s.strokeText(t.tag||(i?"RIVAL":"YOU"),a,76),s.fillStyle=r,s.fillText(t.tag||(i?"RIVAL":"YOU"),a,76),s.lineWidth=20,s.font='italic 900 150px Rajdhani, "Arial Black", sans-serif',t.score!==""&&(s.strokeText(t.score,a,220),s.fillStyle="#fcee0a",s.fillText(t.score,a,220)),ph[i].needsUpdate=!0}))}function Oy(n){if(da)return;Zi=n.CX,Ji=n.CY,(n.vw!==Ai||n.vh!==No)&&Uy(n.vw,n.vh,n.dpr);let e=Math.min(.97,n.K),t=Math.sqrt(1-e*e),i=t/n.P/Qt,s=n.zs*Qt*i,r=(n.camx-Zi)/Qt,a=(n.camy-Ji)/Qt,o=n.yaw||0;On.position.set(r+Math.sin(o)*t*i,e*i,a+Math.cos(o)*t*i),On.up.set(0,1,0),On.lookAt(r,0,a),On.fov=2*Math.atan(No/2/s)*180/Math.PI,On.near=Math.max(i*.25,i-33),On.far=i+260,On.updateProjectionMatrix();{let u=On.projectionMatrix.elements;u[8]=-(n.cx-Ai/2)/(Ai/2),u[9]=(n.cy-No/2)/(No/2),On.projectionMatrixInverse.copy(On.projectionMatrix).invert()}by(n),Dy(n);{let u=.9+n.cheer*1.6*(.6+.4*Math.sin(n.time*18));Ku.color.set(Ln).multiplyScalar(u),Qu.color.set(Xn).multiplyScalar(u)}let l=n.tr&&n.tr.road,c=l&&a>62;wi.visible=!c,c||Fy(n.board),ph.forEach(u=>{u.userData.G0.visible=!n.noScreens});{let u=l?r:0,p=l?Math.round((a-4)*4)/4:0,g=l?17:12;ua.position.copy(On.position),Tn.hz.value=-Math.sin(Math.atan2(On.position.y-fh,72+t*i)),zo.position.set(r,0,a),Bn.position.set(u-7,17,p+7),Bn.target.position.set(u,0,p),Bn.target.updateMatrixWorld();let S=Bn.shadow.camera;S.right!==g&&(S.left=S.bottom=-g,S.right=S.top=g,S.updateProjectionMatrix()),Tn.c.value.set(r,a),Tn.t.value=n.time%1e3,Tn.k.value=1+n.cheer*.9*(.6+.4*Math.sin(n.time*18)),Tn.tint.value.set(Us[1]),uh.material.uniforms.px.value=s*Math.min(n.dpr,[1,1.5,2][ks]),Fo.position.set(-11,6,p-3),Oo.position.set(11,6,p-3)}if(dh.frame(n),Yi&&n.gate){let u=n.gate;Yi.userData.y=Ho(Yi.userData.y||0,u.open?-2.3:0,.18),Yi.position.y=Yi.userData.y,Yi.children.forEach((p,g)=>{p.material.emissive&&(p.material.emissiveIntensity=u.flash>0?2.2:(1-u.f)*.55*(.7+.3*Math.sin(n.time*8)),p.position.y=Math.sin(g*7+1)*(1-u.f)*.18,p.rotation.x=Math.sin(g*5)*(1-u.f)*.1)})}xn.fog.near=i+8,xn.fog.far=i+120,Fs&&(Fs.offset.x=-n.time*1.4);let f=.5+.5*Math.sin(n.time*4);for(let u of jn.children)u.userData.beam&&(u.material.opacity=.28+.25*f);zs.material.color.copy(ur(n.coreCol)).multiplyScalar(n.coreOn?2.6+f:1.1),n.hit?(ca.position.set((n.hit.x-Zi)/Qt,2.6,(n.hit.y-Ji)/Qt),ca.intensity=Math.max(ca.intensity,75*n.hit.k)):ca.intensity*=Math.exp(-14*n.dt);let d=Os.uniforms.dim;d.value=Ho(d.value,n.focus?.72:0,1-Math.exp(-14*n.dt)),n.focus&&Os.uniforms.foc.value.set(n.focus.x,1-n.focus.y),Os.uniforms.inv.value=n.inv?1:0,Os.uniforms.sh.value=n.rgb*.012,Os.enabled=n.inv||n.rgb>0||d.value>.01,hi.render(n.dt)}function nf(){let n=new ah;return n.material.fragmentShader=n.material.fragmentShader.replace(/\}\s*$/,"gl_FragColor.a = 1.; }"),n}function zp(n,e){n.cg.visible=n.pg.visible=!e||e==="c",n.rg.visible=!e||e==="w",n.bg.visible=e!=="w";let t=e==="c"?1.5:e==="a"?1.7:1;n.root.scale.setScalar(t)}var dn=null;function By(n,e){if(da||!n.length)return!1;let t=n.length;if(!dn){let s=new Ui;s.environment=xn.environment,s.environmentIntensity=.7;let r=new cs(16773856,2.4),a=new ti(Ln,30,20),o=new ti(Xn,30,20);r.position.set(-4,8,6),a.position.set(-5,2,1),o.position.set(5,2,1),s.add(r,a,o,new As(12635391,4862064,1));let l=new En(24,1,1,60);dn={sc:s,cam:l,m:new Map,w:0,h:0}}(Ai!==-3||dn.w!==t*e||dn.h!==e)&&(Ai=-3,dn.w=t*e,dn.h=e,Xt.setPixelRatio(1),Xt.setSize(dn.w,dn.h,!1));for(let s of dn.m.values())s.root.visible=!1;Xt.setRenderTarget(null),Xt.setClearColor(0,0),Xt.setScissorTest(!1),Xt.setViewport(0,0,dn.w,dn.h),Xt.clear(),Xt.setScissorTest(!0);let i=Xt.autoClear;return Xt.autoClear=!1,n.forEach((s,r)=>{let a=s.top.key+(s.mode||""),o=dn.m.get(a);if(!o){if(dn.m.size>9){let[l,c]=dn.m.entries().next().value;dn.sc.remove(c.root,c.trail),c.f.dispose(),c.trail.geometry.dispose(),dn.m.delete(l)}o=ko(s.top,dn.sc),dn.m.set(a,o),o.pool.visible=o.blur.visible=o.trail.visible=o.shield.visible=!1,zp(o,s.mode)}o.img!==s.top.img&&s.top.img.complete&&(o.img=o.f.image=s.top.img,o.f.needsUpdate=!0),o.root.visible=!0,o.root.rotation.y=-s.ang,dn.cam.position.set(0,10.6,9.4),dn.cam.lookAt(0,s.mode==="c"?1.7:.85,0),Xt.setViewport(r*e,0,e,e),Xt.setScissor(r*e,0,e,e),Xt.clearDepth(),Xt.render(dn.sc,dn.cam),o.root.visible=!1}),Xt.autoClear=i,Xt.setScissorTest(!1),Xt.setClearColor(0,1),Xt.setViewport(0,0,dn.w,dn.h),!0}function kp(n){let e=ha([[0,-.8],[3.15,-.8],[3.15,-.5],[2.85,-.42],[2.85,-.12],[2.75,-.02],[0,-.02]],72);cn(e,Hn(3424362,{metalness:.35,roughness:.5}),n);for(let[t,i,s]of[[2.6,0,Ln],[2.9,-.27,Xn],[3.18,-.66,Ln]])n.add(new tt(new Fn(t,.022,6,96).rotateX(Math.PI/2).translate(0,i,0),ms(s,2.2)))}var Ht=null;function Hy(n){if(da)return!1;let e=Math.min(n.dpr,2),t=Math.max(2,Math.round(n.w)),i=Math.max(2,Math.round(n.h));if(!Ht){let d=new Ui;d.environment=xn.environment,d.environmentIntensity=.6,d.background=new He(263694),Ht={sc:d,cam:new En(30,1,.5,60),key:"",w:0,h:0};let u=new cs(16773856,2.1),p=new ti(Ln,38,20),g=new ti(Xn,38,20);u.position.set(-4,8,5),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),Object.assign(u.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20}),u.shadow.bias=-6e-4,u.shadow.normalBias=.02,p.position.set(-5,2.4,-2),g.position.set(5,2.4,-2),d.add(u,p,g,new As(11122431,3810656,.8)),kp(d);let S=new tt(new $t(13,13).rotateX(-Math.PI/2).translate(0,-.82,0),Ki(Wo(),4865279,.5));d.add(S)}let s=n.top,r=s.key+(n.mode||"");if(Ht.key!==r){Ht.t&&(Ht.sc.remove(Ht.t.root,Ht.t.trail),Ht.t.f.dispose(),Ht.t.trail.geometry.dispose());let d=Ht.t=ko(s,Ht.sc);Ht.key=r,d.pool.visible=d.blur.visible=d.trail.visible=d.shield.visible=!1,zp(d,n.mode)}let a=Ht.t;if(a.img!==s.img&&s.img.complete&&(a.img=a.f.image=s.img,a.f.needsUpdate=!0),Ht.w!==t||Ht.h!==i||Ht.pr!==e||Ai!==-1){Ht.w=t,Ht.h=i,Ht.pr=e,Ai=-1,Xt.setPixelRatio(e),Xt.setSize(t,i,!1),Ht.comp&&(Ht.comp.renderTarget1.dispose(),Ht.comp.renderTarget2.dispose(),Ht.comp.passes.forEach(u=>u.dispose&&u.dispose())),Ht.comp=new ra(Xt,new gn(4,4,{type:yn,samples:4})),Ht.comp.addPass(new aa(Ht.sc,Ht.cam));let d=new Ls(new me(t,i),.3,.35,1.05);Ht.comp.addPass(d),Ht.comp.addPass(nf()),Ht.comp.setPixelRatio(e),Ht.comp.setSize(t,i),d.setSize(t*e/2,i*e/2),Ht.cam.aspect=t/i}a.root.rotation.y=-n.ang,a.root.position.y=n.mode==="w"?.1+.08*Math.sin(n.time*2):0;let o=Hs(n.tilt,.12,.985),l=12.8*Math.max(1,i/t>1.25?1.12:.8*i/t+.12)/n.zoom,c=l*(t<i?Math.max(1,i/t*.82):1),f=n.mode==="c"?1.5:.55;return Ht.cam.position.set(0,f+o*c,Math.sqrt(1-o*o)*c),Ht.cam.lookAt(0,f,0),Ht.cam.updateProjectionMatrix(),Ht.comp.render(.016),!0}function zy(){let n=new at,e=4.5,t=3.1,i=(v,y,_)=>{let T=new Vn;return[[-v+_,-y],[v-_,-y],[v,-y+_],[v,y-_],[v-_,y],[-v+_,y],[-v,y-_],[-v,-y+_]].forEach(([M,m],E)=>T[E?"lineTo":"moveTo"](M,m)),T.closePath(),T},s=(v,y,_,T,M,m)=>new Jn(i(v/2-m,y/2-m,_),{depth:T-2*m,bevelEnabled:!0,bevelSize:m,bevelThickness:m,bevelSegments:1}).rotateX(-Math.PI/2).translate(0,M+m,0),r=(v,y,_,T,M,m)=>new wn(v,y,_).translate(T,M,m),a=Hn(8884902,{metalness:.35,roughness:.5}),o=Hn(2304828,{metalness:.7,roughness:.4}),l=Hn(9675965,{metalness:.75,roughness:.3}),c=qn("hzC",()=>{let v=$i(64,64,y=>{y.fillStyle="#fcee0a",y.fillRect(0,0,64,64),y.fillStyle="#0b0b0f";for(let _=-1;_<3;_++)y.beginPath(),y.moveTo(_*32,64),y.lineTo(_*32+16,64),y.lineTo(_*32+80,0),y.lineTo(_*32+64,0),y.fill()});return v.wrapS=v.wrapT=Li,hr(new fn({map:v,metalness:.2,roughness:.45,emissive:16777215,emissiveMap:v,emissiveIntensity:.12}))}),f=new St({color:Ln}),d=1.95;cn(s(e,t,.42,d,0,.09),a,n),n.add(new tt(s(e+.02,t+.02,.42,.13,d-.03,.02),f));for(let v of[-1,1])cn(r(.62,1.35,.1,v*1.62,.95,t/2),c,n),cn(r(.1,1.3,1.5,v*e/2,.95,0),o,n),cn(new Fn(.34,.07,8,16,Math.PI).rotateZ(Math.PI).rotateY(Math.PI/2).translate(v*(e/2+.1),1.15,0),l,n);cn(r(2.2,.5,.1,0,.42,t/2),o,n),cn(new on(.36,.36,.1,6).rotateX(Math.PI/2).translate(0,1.02,t/2+.03),l,n);let u=new tt(new $t(e-.5,t-.5).rotateX(-Math.PI/2).translate(0,d+.11,0),f);n.add(u);let p=new at;p.position.set(0,d+.1,-t/2+.1),n.add(p);let g=new at;g.position.z=t/2-.1,p.add(g),cn(s(e,t,.42,.86,0,.2),a,g),cn(r(e-.9,.1,t-1,0,.87,0),o,g);for(let v of[-1,1])cn(r(.5,.1,t-1.1,v*1.72,.94,0),c,g);g.add(new tt(kt([r(2.5,.05,.07,0,.94,.8),r(2.5,.05,.07,0,.94,-.8),r(.07,.05,1.6,-1.25,.94,0),r(.07,.05,1.6,1.25,.94,0)]),f));let S=[-.95,0,.95].map(v=>{cn(r(.4,.42,.2,v,d-.35,t/2+.05),l,n);let y=new at;y.position.set(v,d-.25,t/2+.2),cn(r(.32,.92,.14,0,.4,0),l,y),cn(new on(.11,.11,.46,10).rotateZ(Math.PI/2),o,y),cn(r(.44,.16,.22,0,.84,0),o,y),n.add(y);let _=new tt(new $t(1.7,1.7),Ki(Wo(),Ln,0));return _.position.set(v,d+.05,t/2+.36),n.add(_),{g:y,f:_,k:0}}),h=new tt(new on(4.6,1.5,9,24,1,!0).translate(0,d+4.5,0),Ki(qn("beam",()=>$i(8,64,v=>{let y=v.createLinearGradient(0,64,0,0);y.addColorStop(0,"rgba(255,255,255,.9)"),y.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=y,v.fillRect(0,0,8,64)})),Ln,0));n.add(h);let x=new ti(Ln,0,14);return x.position.set(0,d+1.2,.3),n.add(x),{C:n,lid:p,cl:S,seam:f,beam:h,lp:x,col:new He(Ln),a:0}}var be=null;function ky(n){if(da)return!1;let e=Math.round(n.w),t=Math.round(n.h),i=Math.min(n.dpr,[1,1.5,2][ks]);if(!be){let u=new Ui;u.environment=xn.environment,u.environmentIntensity=.6,be={sc:u,cam:new En(30,1,1,400),key:"",w:0,h:0},be.sky=new tt(ua.geometry,ua.material),be.sky.renderOrder=-2,be.gr=new tt(zo.geometry,zo.material),u.add(be.sky,be.gr);let p=new cs(16773856,2.2),g=new ti(Ln,45,22),S=new ti(Xn,45,22);p.position.set(-4,8,7),p.castShadow=!0,p.shadow.mapSize.set(1024,1024),Object.assign(p.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:22}),p.shadow.bias=-6e-4,p.shadow.normalBias=.02,g.position.set(-5,2.6,1),S.position.set(5,2.6,1),be.la=g,be.lb=S,u.add(p,g,S,new As(11122431,3810656,.8)),be.pod=new at,u.add(be.pod),kp(be.pod),be.cr=zy(),be.pod.add(be.cr.C),be.ring=new tt(new Fn(1,.03,6,72).rotateX(Math.PI/2),Ki(null,16777215,0)),be.ring.position.y=.06,u.add(be.ring);let h=new $t(5.7,5.7,24,1),x=h.attributes.position;for(let _=0;_<x.count;_++)x.setZ(_,x.getX(_)**2*.075);be.hm=new tn({transparent:!0,depthWrite:!1,side:Vt,uniforms:{map:{value:null},t:Tn.t,red:{value:0}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform sampler2D map; uniform float t, red; varying vec2 u;
      void main(){ vec2 q = abs(u - .5); float cut = max(max(q.x, q.y) - .5, (q.x + q.y - .93) * .7071), e = -cut; if (e < 0.) discard; vec3 c = texture2D(map, clamp((u - .5) * .97 + .5, 0., 1.)).rgb; float lum = dot(c, vec3(.3,.6,.1)); vec3 n = mix(vec3(.16,.62,1.), vec3(1.,.27,.74), u.x); n = mix(n, vec3(1.,.05,.12), red); c = mix(c, vec3(lum * 1.1, lum * .28, lum * .34), red * .6);
        float sw = fract(u.y * .8 - t * .12), scan = .93 + .07 * sin(u.y * 620.); c = c * scan + n * (smoothstep(.97, 1., sw) * .35 + smoothstep(.10, 0., e) * .22); float ln = smoothstep(.013, .007, e); c = mix(c, n * 2.2, ln); float a = mix(.95, 1., lum) * smoothstep(-.02, .20, u.y); gl_FragColor = vec4(c, max(a, ln * smoothstep(0., .1, u.y))); }`}),be.holo=new tt(h,be.hm),be.holo.position.set(0,3.95,-1.9),u.add(be.holo);let v=be.gw=new tt(new $t(11,11),Ki(Wo(),8011007,.5));v.position.set(0,3.9,-2.6),v.renderOrder=-1,u.add(v);let y=new Ut;y.setAttribute("position",new ct([-.9,0,-1.3,.9,0,-1.3,-2.8,2.4,-1.75,2.8,2.4,-1.75],3)),y.setAttribute("color",new ct([.25,.55,1,1,.35,.8,0,0,0,0,0,0],3)),y.setIndex([0,1,2,1,3,2]),be.beam=new tt(y,new St({vertexColors:!0,transparent:!0,opacity:.6,depthWrite:!1,side:Vt,blending:An})),u.add(be.beam)}{let u=n.duel,p=u?u.a.key+"|"+u.b.key:"";if(be.pod.scale.set(u?1.62:1,1,u?1.25:1),u&&be.dk!==p){for(let g of be.d||[])be.sc.remove(g.root,g.trail),g.f.dispose(),g.trail.geometry.dispose();be.d=[u.a,u.b].map(g=>{let S=ko(g,be.sc);return S.trail.visible=S.shield.visible=!1,S}),be.dk=p}be.d&&be.d.forEach((g,S)=>{if(g.root.visible=!!u,!u)return;let h=S?u.b:u.a;g.img!==h.img&&h.img.complete&&(g.img=g.f.image=h.img,g.f.needsUpdate=!0);let x=u.t%1.6/1.6,v=M=>1-(1-M)**3,y=x<.55?(1-v(x/.55))*3.1:x<.7?0:v((x-.7)/.3)*1.5,_=S?1:-1,T=x>.53&&x<.8?1-(x-.53)/.27:0;g.root.position.set(_*(2.05+y),.12+(T?Math.sin((1-T)*Math.PI)*.35:0),S?-.25:.25),g.root.rotation.y=-_*u.t*14,g.tilt.rotation.z=-_*.1-_*T*.28,g.pool.position.y=.02-g.root.position.y,g.blur.material.opacity=.2,S&&(be.hitK=T)})}let s=n.top,r=n.crate,a=n.fit||{w:6.9,h:8.3,ty:2.85};if(be.cr.C.visible=!!r,s&&be.key!==s.key){be.t&&(be.sc.remove(be.t.root,be.t.trail),be.t.f.dispose(),be.t.trail.geometry.dispose());let u=be.t=ko(s,be.sc);be.key=s.key,u.trail.visible=u.shield.visible=!1,u.root.scale.setScalar(.86),u.root.position.z=.75}let o=be.t;if(o&&(o.root.visible=!!s),s&&o.img!==s.img&&s.img.complete&&(o.img=o.f.image=s.img,o.f.needsUpdate=!0),n.face&&be.src!==n.face&&n.face.complete&&n.face.naturalWidth){be.src=n.face,be.hm.uniforms.map.value&&be.hm.uniforms.map.value.dispose();let u=new vn(n.face);u.colorSpace=un,u.anisotropy=4,u.needsUpdate=!0,be.hm.uniforms.map.value=u}be.holo.visible=be.gw.visible=be.beam.visible=!!n.face&&!!be.src;{let u=n.red?1:0;be.hm.uniforms.red.value=u,be.la.color.set(u?16722517:Ln),be.lb.color.set(u?16722517:Xn),be.la.intensity=be.lb.intensity=r?16:45}if(be.w!==e||be.h!==t||be.pr!==i||Ai!==-2){be.w=e,be.h=t,be.pr=i,Ai=-2,Xt.setPixelRatio(i),Xt.setSize(e,t,!1),be.comp&&(be.comp.renderTarget1.dispose(),be.comp.renderTarget2.dispose(),be.comp.passes.forEach(p=>p.dispose&&p.dispose())),be.comp=new ra(Xt,new gn(4,4,{type:yn,samples:[0,2,4][ks]})),be.comp.addPass(new aa(be.sc,be.cam));let u=new Ls(new me(e,t),.3,.35,1.05);be.comp.addPass(u),be.comp.addPass(nf()),be.comp.setPixelRatio(i),be.comp.setSize(e,t),u.setSize(e*i/2,t*i/2),be.cam.aspect=e/t}let l=17,c=a.ty,f=Math.min(n.box.w/a.w,n.box.h/a.h)*(.82+.18*n.in),d=be.cam;d.position.set(n.px*2.6,c+l*.22+n.py*1.4,l*.975),d.lookAt(0,c,0),d.fov=2*Math.atan(t/2/(f*l))*180/Math.PI,d.updateProjectionMatrix();{let u=d.projectionMatrix.elements;u[8]=-(n.box.x+n.box.w*(a.cx||.5)-e/2)/(e/2),u[9]=(n.box.y+n.box.h/2-t/2)/(t/2),d.projectionMatrixInverse.copy(d.projectionMatrix).invert()}if(be.sky.position.copy(d.position),be.gr.position.set(0,0,0),Tn.c.value.set(0,0),Tn.t.value=n.time%1e3,Tn.k.value=1+.8*(1-n.in),Tn.tint.value.set(n.red?16722517:Xn),Tn.hz.value=-Math.sin(Math.atan2(d.position.y-fh,72+l)),be.pod.position.y=0,be.ring.material.opacity=0,be.ring.position.y=.06,n.duel&&be.hitK>0&&(be.ring.position.y=1.2,be.ring.scale.setScalar(.4+(1-be.hitK)*6),be.ring.material.color.set(16774048),be.ring.material.opacity=be.hitK,Tn.k.value+=be.hitK*.9),s){let u=n.fall?1:0,p=n.drop==null?1:Hs(n.drop/.42,0,1),g=(1-p*p)*9,S=n.drop==null?1:Hs((n.drop-.42)/.7,0,1);o.root.rotation.y=u?.5:-n.ang,o.tilt.rotation.z=u*.95,o.root.position.set(u*-.3,u?.9+g:.12+.09*Math.sin(n.time*1.8)+g,.75-.75*(n.face?0:1)),o.pool.position.y=.02-o.root.position.y,o.pool.visible=!u,o.blur.visible=!u,o.blur.material.opacity=.12,S>0&&S<1&&(be.ring.scale.setScalar(1.5+S*5),be.ring.material.color.set(n.red?16722517:16761072),be.ring.material.opacity=(1-S)*.9)}if(r){let u=be.cr,p=1-Math.exp(-14*n.dt),g=ur("rgb("+r.glow+")");u.col.lerp(g,1-Math.exp(-9*n.dt)),u.a+=(r.lid-u.a)*(r.lid<u.a?1:1-Math.exp(-11*n.dt)),u.lid.rotation.x=-u.a*1.95-(r.rattle?Math.random()*.06*r.rattle:0),u.cl.forEach((h,x)=>{let v=x<r.open?1:0;h.k=v?h.k+(v-h.k)*p:0,h.g.rotation.x=h.k*2.3,h.f.material.color.copy(u.col),h.f.material.opacity=h.k*(.65+.2*Math.sin(n.time*9+x))*(1-u.a)});let S=.5+.16*Math.sin(n.time*3)+r.open*.5+u.a*1.6;u.seam.color.copy(u.col).multiplyScalar(1+S),u.beam.material.color.copy(u.col),u.beam.material.opacity=Math.min(1,u.a*1.2)*.85,u.beam.visible=u.a>.02,u.lp.color.copy(u.col),u.lp.intensity=u.a*260+r.open*3,u.C.position.set(r.shake*(Math.random()-.5)*.5,r.y+(r.y>.01?0:.04+.04*Math.sin(n.time*2)),r.shake*(Math.random()-.5)*.3),u.C.rotation.set(r.shake*(Math.random()-.5)*.08,-.52+.1*Math.sin(n.time*.7)+r.y*.12,r.shake*(Math.random()-.5)*.08),be.pod.position.y=-r.sink,be.pod.visible=r.sink<13,Tn.tint.value.copy(u.col),Tn.k.value=1+u.a*.7+r.open*.08}else be.pod.visible=!0;return be.holo.position.y=3.95+.06*Math.sin(n.time*1.1+1),be.beam.material.opacity=.5+.1*Math.sin(n.time*7),be.comp.render(.016),!0}window.SPIN3D={init(n,e){try{Ny(n)}catch(t){return console.warn("3D off:",t.message),da=!0,!1}return n.addEventListener("webglcontextlost",t=>{t.preventDefault(),da=!0,e()}),!0},arena(n){Zi=n.CX,Ji=n.CY,Ly(n)},view:Hy,stage:ky,minis:By,track(n){dh.set(n)},frame:Oy,quality(n){n!==ks&&(ks=n,Ai=0)},warm(n){for(let e of n)Bo("ring",e.w),Bo("crown",e.c)},part:Bo,dbg:()=>({trk:dh,THREE:{Scene:Ui,PerspectiveCamera:En,DirectionalLight:cs},scene:xn,cam:On,renderer:Xt,tops:qi,bowl:gs,U:Qt})};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
