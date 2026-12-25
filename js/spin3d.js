(()=>{var kf=0,Yh=1,Gf=2;var $s=1,Vf=2,kr=3,Ts=0,Ln=1,Zt=2,as=0,Gr=1,Rn=2,Zh=3,Jh=4,Wf=5;var Ks=100,Xf=101,qf=102,Yf=103,Zf=104,Jf=200,$f=201,Kf=202,Qf=203,$h=204,Kh=205,jf=206,ed=207,td=208,nd=209,id=210,sd=211,rd=212,ad=213,od=214,bl=0,El=1,Tl=2,Er=3,wl=4,Al=5,Rl=6,Cl=7,Qh=0,ld=1,cd=2,Ui=0,io=1,so=2,ro=3,ao=4,oo=5,lo=6,Qs=7;var jh=300,os=301,ws=302,co=303,ho=304,Ci=1e3,Ai=1001,Il=1002,xn=1003,sc=1004;var eu=1005;var Wn=1006,hd=1007;var js=1008;var jn=1009,tu=1010,nu=1011,Vr=1012,rc=1013,Si=1014,qn=1015,bn=1016,ac=1017,oc=1018,er=1020,iu=35902,su=35899,ru=1021,au=1022,bi=1023,Ii=1026,Fi=1027,lc=1028,cc=1029,As=1030,hc=1031;var uc=1033,uo=33776,fo=33777,po=33778,mo=33779,fc=35840,dc=35841,pc=35842,mc=35843,gc=36196,xc=37492,_c=37496,vc=37488,yc=37489,go=37490,Mc=37491,Sc=37808,bc=37809,Ec=37810,Tc=37811,wc=37812,Ac=37813,Rc=37814,Cc=37815,Ic=37816,Pc=37817,Lc=37818,Dc=37819,Nc=37820,Uc=37821,Fc=36492,Oc=36494,Bc=36495,zc=36283,Hc=36284,xo=36285,kc=36286;var Ea=2300,Pl=2301,Ml=2302,Uh=2303,Fh=2400,Oh=2401,Bh=2402;var ud=3200;var Gc=0,fd=1,ls="",dn="srgb",Ta="srgb-linear",wa="linear",$t="srgb";var Sl=7680;var dd=519,pd=512,md=513,gd=514,ou=515,xd=516,_d=517,lu=518,cu=519,hu=35044;var uu="300 es",ui=2e3,Tr=2001;function Ip(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Pp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Pp.Float16Array=Float16Array);function Lp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vd(){let n=Aa("canvas");return n.style.display="block",n}var $u={},wr=null;function Ra(...n){let e="THREE."+n.shift();wr?wr("log",e,...n):console.log(e,...n)}function yd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function pt(...n){n=yd(n);let e="THREE."+n.shift();if(wr)wr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function _t(...n){n=yd(n);let e="THREE."+n.shift();if(wr)wr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ri(...n){let e=n.join(" ");e in $u||($u[e]=!0,pt(...n))}function Md(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Sd={[bl]:bl,[Tl]:Rl,[wl]:wl,[Er]:Al,[El]:El,[Rl]:Tl,[Cl]:Cl,[Al]:Er},Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ku=1234567,ya=Math.PI/180,Ar=180/Math.PI;function cs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]).toLowerCase()}function It(n,e,t){return Math.max(e,Math.min(t,n))}function fu(n,e){return(n%e+e)%e}function Dp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Np(n,e,t){return n!==e?(t-n)/(e-n):0}function Ma(n,e,t){return(1-t)*n+t*e}function Up(n,e,t,i){return Ma(n,e,1-Math.exp(-t*i))}function Fp(n,e=1){return e-Math.abs(fu(n,e*2)-e)}function Op(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Bp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function zp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Hp(n,e){return n+Math.random()*(e-n)}function kp(n){return n*(.5-Math.random())}function Gp(n){n!==void 0&&(Ku=n);let e=Ku+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vp(n){return n*ya}function Wp(n){return n*Ar}function Xp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function qp(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function _o(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Yp(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),f=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),p=r((i-e)/2),m=a((i-e)/2);switch(s){case"XYX":n.set(o*f,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*f,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*f,o*c);break;case"XZX":n.set(o*f,l*m,l*p,o*c);break;case"YXY":n.set(l*p,o*f,l*m,o*c);break;case"ZYZ":n.set(l*m,l*p,o*f,o*c);break;default:pt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function du(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Vc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function pu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Vc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Wc={DEG2RAD:ya,RAD2DEG:Ar,generateUUID:cs,clamp:It,euclideanModulo:fu,mapLinear:Dp,inverseLerp:Np,lerp:Ma,damp:Up,pingpong:Fp,smoothstep:Op,smootherstep:Bp,randInt:zp,randFloat:Hp,randFloatSpread:kp,seededRandom:Gp,degToRad:Vp,radToDeg:Wp,isPowerOfTwo:Xp,ceilPowerOfTwo:qp,floorPowerOfTwo:_o,setQuaternionFromProperEuler:Yp,normalize:pu,denormalize:du},pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(It(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$n=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],m=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==p||f!==m){let h=l*u+c*p+f*m+d*y;h<0&&(u=-u,p=-p,m=-m,y=-y,h=-h);let x=1-o;if(h<.9995){let M=Math.acos(h),v=Math.sin(M);x=Math.sin(x*M)/v,o=Math.sin(o*M)/v,l=l*x+u*o,c=c*x+p*o,f=f*x+m*o,d=d*x+y*o}else{l=l*x+u*o,c=c*x+p*o,f=f*x+m*o,d=d*x+y*o;let M=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=M,c*=M,f*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],d=r[a],u=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+f*d+l*p-c*u,e[t+1]=l*m+f*u+c*d-o*p,e[t+2]=c*m+f*p+o*u-l*d,e[t+3]=f*m-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),d=o(r/2),u=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*f*d+c*p*m,this._y=c*p*d-u*f*m,this._z=c*f*m+u*p*d,this._w=c*f*d-u*p*m;break;case"YXZ":this._x=u*f*d+c*p*m,this._y=c*p*d-u*f*m,this._z=c*f*m-u*p*d,this._w=c*f*d+u*p*m;break;case"ZXY":this._x=u*f*d-c*p*m,this._y=c*p*d+u*f*m,this._z=c*f*m+u*p*d,this._w=c*f*d-u*p*m;break;case"ZYX":this._x=u*f*d-c*p*m,this._y=c*p*d+u*f*m,this._z=c*f*m-u*p*d,this._w=c*f*d+u*p*m;break;case"YZX":this._x=u*f*d+c*p*m,this._y=c*p*d+u*f*m,this._z=c*f*m-u*p*d,this._w=c*f*d-u*p*m;break;case"XZY":this._x=u*f*d-c*p*m,this._y=c*p*d-u*f*m,this._z=c*f*m+u*p*d,this._w=c*f*d+u*p*m;break;default:pt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(f-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),f=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*f,this.y=i+l*f+o*c-r*d,this.z=s+l*d+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return lh.copy(this).projectOnVector(e),this.sub(lh)}reflect(e){return this.sub(lh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(It(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lh=new D,Qu=new $n,Et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],d=i[7],u=i[2],p=i[5],m=i[8],y=s[0],h=s[3],x=s[6],M=s[1],v=s[4],_=s[7],A=s[2],S=s[5],g=s[8];return r[0]=a*y+o*M+l*A,r[3]=a*h+o*v+l*S,r[6]=a*x+o*_+l*g,r[1]=c*y+f*M+d*A,r[4]=c*h+f*v+d*S,r[7]=c*x+f*_+d*g,r[2]=u*y+p*M+m*A,r[5]=u*h+p*v+m*S,r[8]=u*x+p*_+m*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=f*a-o*c,u=o*l-f*r,p=c*r-a*l,m=t*d+i*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=d*y,e[1]=(s*c-f*i)*y,e[2]=(o*i-s*a)*y,e[3]=u*y,e[4]=(f*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=p*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ch.makeScale(e,t)),this}rotate(e){return Ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ch.makeRotation(-e)),this}translate(e,t){return Ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ch.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ch=new Et,ju=new Et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ef=new Et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zp(){let n={enabled:!0,workingColorSpace:Ta,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===$t&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$t&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ls?wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ta]:{primaries:e,whitePoint:i,transfer:wa,toXYZ:ju,fromXYZ:ef,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:i,transfer:$t,toXYZ:ju,fromXYZ:ef,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),n}var Nt=Zp();function es(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rr,Ll=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{rr===void 0&&(rr=Aa("canvas")),rr.width=e.width,rr.height=e.height;let s=rr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=rr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Aa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=es(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(es(t[i]/255)*255):t[i]=es(t[i]);return{data:t,width:e.width,height:e.height}}else return pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jp=0,Rr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(hh(s[a].image)):r.push(hh(s[a]))}else r=hh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function hh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ll.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(pt("Texture: Unable to serialize Texture."),{})}var $p=0,uh=new D,Mn=class n extends Pi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ai,s=Ai,r=Wn,a=js,o=bi,l=jn,c=n.DEFAULT_ANISOTROPY,f=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=cs(),this.name="",this.source=new Rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uh).x}get height(){return this.source.getSize(uh).y}get depth(){return this.source.getSize(uh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){pt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){pt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ci:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case Il:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ci:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case Il:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=jh;Mn.DEFAULT_ANISOTROPY=1;var sn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=It(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],f=l[4],d=l[8],u=l[1],p=l[5],m=l[9],y=l[2],h=l[6],x=l[10];if(Math.abs(f-u)<.01&&Math.abs(d-y)<.01&&Math.abs(m-h)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+y)<.1&&Math.abs(m+h)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(p+1)/2,A=(x+1)/2,S=(f+u)/4,g=(d+y)/4,w=(m+h)/4;return v>_&&v>A?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=S/i,r=g/i):_>A?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=S/s,r=w/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=g/r,s=w/r),this.set(i,s,r,t),this}let M=Math.sqrt((h-m)*(h-m)+(d-y)*(d-y)+(u-f)*(u-f));return Math.abs(M)<.001&&(M=1),this.x=(h-m)/M,this.y=(d-y)/M,this.z=(u-f)/M,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this.w=It(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this.w=It(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dl=class extends Pi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new sn(0,0,e,t),this.scissorTest=!1,this.viewport=new sn(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Rr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Dl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ca=class extends Mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nl=class extends Mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Yt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,f,d,u,p,m,y,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,f,d,u,p,m,y,h)}set(e,t,i,s,r,a,o,l,c,f,d,u,p,m,y,h){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=f,x[10]=d,x[14]=u,x[3]=p,x[7]=m,x[11]=y,x[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ar.setFromMatrixColumn(e,0).length(),r=1/ar.setFromMatrixColumn(e,1).length(),a=1/ar.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*f,p=a*d,m=o*f,y=o*d;t[0]=l*f,t[4]=-l*d,t[8]=c,t[1]=p+m*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*f,p=l*d,m=c*f,y=c*d;t[0]=u+y*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=p*o-m,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*f,p=l*d,m=c*f,y=c*d;t[0]=u-y*o,t[4]=-a*d,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*f,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*f,p=a*d,m=o*f,y=o*d;t[0]=l*f,t[4]=m*c-p,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,m=o*l,y=o*c;t[0]=l*f,t[4]=y-u*d,t[8]=m*d+p,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=p*d+m,t[10]=u-y*d}else if(e.order==="XZY"){let u=a*l,p=a*c,m=o*l,y=o*c;t[0]=l*f,t[4]=-d,t[8]=c*f,t[1]=u*d+y,t[5]=a*f,t[9]=p*d-m,t[2]=m*d-p,t[6]=o*f,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kp,e,Qp)}lookAt(e,t,i){let s=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),ds.crossVectors(i,ii),ds.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),ds.crossVectors(i,ii)),ds.normalize(),Ho.crossVectors(ii,ds),s[0]=ds.x,s[4]=Ho.x,s[8]=ii.x,s[1]=ds.y,s[5]=Ho.y,s[9]=ii.y,s[2]=ds.z,s[6]=Ho.z,s[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],d=i[5],u=i[9],p=i[13],m=i[2],y=i[6],h=i[10],x=i[14],M=i[3],v=i[7],_=i[11],A=i[15],S=s[0],g=s[4],w=s[8],L=s[12],R=s[1],O=s[5],V=s[9],z=s[13],q=s[2],Q=s[6],se=s[10],K=s[14],fe=s[3],ie=s[7],de=s[11],Ie=s[15];return r[0]=a*S+o*R+l*q+c*fe,r[4]=a*g+o*O+l*Q+c*ie,r[8]=a*w+o*V+l*se+c*de,r[12]=a*L+o*z+l*K+c*Ie,r[1]=f*S+d*R+u*q+p*fe,r[5]=f*g+d*O+u*Q+p*ie,r[9]=f*w+d*V+u*se+p*de,r[13]=f*L+d*z+u*K+p*Ie,r[2]=m*S+y*R+h*q+x*fe,r[6]=m*g+y*O+h*Q+x*ie,r[10]=m*w+y*V+h*se+x*de,r[14]=m*L+y*z+h*K+x*Ie,r[3]=M*S+v*R+_*q+A*fe,r[7]=M*g+v*O+_*Q+A*ie,r[11]=M*w+v*V+_*se+A*de,r[15]=M*L+v*z+_*K+A*Ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],d=e[6],u=e[10],p=e[14],m=e[3],y=e[7],h=e[11],x=e[15],M=l*p-c*u,v=o*p-c*d,_=o*u-l*d,A=a*p-c*f,S=a*u-l*f,g=a*d-o*f;return t*(y*M-h*v+x*_)-i*(m*M-h*A+x*S)+s*(m*v-y*A+x*g)-r*(m*_-y*S+h*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(a*f-o*c)-i*(r*f-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=e[9],u=e[10],p=e[11],m=e[12],y=e[13],h=e[14],x=e[15],M=t*o-i*a,v=t*l-s*a,_=t*c-r*a,A=i*l-s*o,S=i*c-r*o,g=s*c-r*l,w=f*y-d*m,L=f*h-u*m,R=f*x-p*m,O=d*h-u*y,V=d*x-p*y,z=u*x-p*h,q=M*z-v*V+_*O+A*R-S*L+g*w;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/q;return e[0]=(o*z-l*V+c*O)*Q,e[1]=(s*V-i*z-r*O)*Q,e[2]=(y*g-h*S+x*A)*Q,e[3]=(u*S-d*g-p*A)*Q,e[4]=(l*R-a*z-c*L)*Q,e[5]=(t*z-s*R+r*L)*Q,e[6]=(h*_-m*g-x*v)*Q,e[7]=(f*g-u*_+p*v)*Q,e[8]=(a*V-o*R+c*w)*Q,e[9]=(i*R-t*V-r*w)*Q,e[10]=(m*S-y*_+x*M)*Q,e[11]=(d*_-f*S-p*M)*Q,e[12]=(o*L-a*O-l*w)*Q,e[13]=(t*O-i*L+s*w)*Q,e[14]=(y*v-m*A-h*M)*Q,e[15]=(f*A-d*v+u*M)*Q,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,f=a+a,d=o+o,u=r*c,p=r*f,m=r*d,y=a*f,h=a*d,x=o*d,M=l*c,v=l*f,_=l*d,A=i.x,S=i.y,g=i.z;return s[0]=(1-(y+x))*A,s[1]=(p+_)*A,s[2]=(m-v)*A,s[3]=0,s[4]=(p-_)*S,s[5]=(1-(u+x))*S,s[6]=(h+M)*S,s[7]=0,s[8]=(m+v)*g,s[9]=(h-M)*g,s[10]=(1-(u+y))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ar.set(s[0],s[1],s[2]).length(),o=ar.set(s[4],s[5],s[6]).length(),l=ar.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pi.copy(this);let c=1/a,f=1/o,d=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=f,pi.elements[5]*=f,pi.elements[6]*=f,pi.elements[8]*=d,pi.elements[9]*=d,pi.elements[10]*=d,t.setFromRotationMatrix(pi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=ui,l=!1){let c=this.elements,f=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===ui)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Tr)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ui,l=!1){let c=this.elements,f=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),p=-(i+s)/(i-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===ui)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===Tr)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ar=new D,pi=new Yt,Kp=new D(0,0,0),Qp=new D(1,1,1),ds=new D,Ho=new D,ii=new D,tf=new Yt,nf=new $n,ts=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-It(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-It(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return tf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nf.setFromEuler(this),this.setFromQuaternion(nf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ts.DEFAULT_ORDER="XYZ";var Ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jp=0,sf=new D,or=new $n,Ji=new Yt,ko=new D,ca=new D,em=new D,tm=new $n,rf=new D(1,0,0),af=new D(0,1,0),of=new D(0,0,1),lf={type:"added"},nm={type:"removed"},lr={type:"childadded",child:null},fh={type:"childremoved",child:null},dh=!0,ph=!0,Fn=class n extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new ts,i=new $n,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Et}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=dh,this.matrixWorldAutoUpdate=ph,this.matrixWorldNeedsUpdate=!1,this.layers=new Ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.multiply(or),this}rotateOnWorldAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.premultiply(or),this}rotateX(e){return this.rotateOnAxis(rf,e)}rotateY(e){return this.rotateOnAxis(af,e)}rotateZ(e){return this.rotateOnAxis(of,e)}translateOnAxis(e,t){return sf.copy(e).applyQuaternion(this.quaternion),this.position.add(sf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rf,e)}translateY(e){return this.translateOnAxis(af,e)}translateZ(e){return this.translateOnAxis(of,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ko.copy(e):ko.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(ca,ko,this.up):Ji.lookAt(ko,ca,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Ji),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lf),lr.child=e,this.dispatchEvent(lr),lr.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nm),fh.child=e,this.dispatchEvent(fh),fh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lf),lr.child=e,this.dispatchEvent(lr),lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,e,em),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,tm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ph}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ph=e}};Fn.DEFAULT_UP=new D(0,1,0);var vt=class extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},im={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let h=t.getJointPose(y,i),x=this._getHandJoint(c,y);h!==null&&(x.matrix.fromArray(h.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=h.radius),x.visible=h!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=f.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(im)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function mh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Nt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Nt.workingColorSpace){if(e=fu(e,1),t=It(t,0,1),i=It(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=mh(a,r,e+1/3),this.g=mh(a,r,e),this.b=mh(a,r,e-1/3)}return Nt.colorSpaceToWorking(this,s),this}setStyle(e,t=dn){function i(r){r!==void 0&&parseFloat(r)<1&&pt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:pt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);pt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){let i=bd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):pt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}copyLinearToSRGB(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return Nt.workingToColorSpace(Hn.copy(this),e),Math.round(It(Hn.r*255,0,255))*65536+Math.round(It(Hn.g*255,0,255))*256+Math.round(It(Hn.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(Hn.copy(this),t);let i=Hn.r,s=Hn.g,r=Hn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=f<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=dn){Nt.workingToColorSpace(Hn.copy(this),e);let t=Hn.r,i=Hn.g,s=Hn.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(Bs),mi.s===0&&(mi.h=Bs.h),Bs.s===0&&(Bs.h=mi.h);let i=Ma(mi.h,Bs.h,t),s=Ma(mi.s,Bs.s,t),r=Ma(mi.l,Bs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new Ye;Ye.NAMES=bd;var Pa=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ns=class extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ts,this.environmentIntensity=1,this.environmentRotation=new ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new D,$i=new D,gh=new D,Ki=new D,cr=new D,hr=new D,cf=new D,xh=new D,_h=new D,vh=new D,yh=new sn,Mh=new sn,Sh=new sn,Ir=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gi.subVectors(e,t),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){gi.subVectors(s,t),$i.subVectors(i,t),gh.subVectors(e,t);let a=gi.dot(gi),o=gi.dot($i),l=gi.dot(gh),c=$i.dot($i),f=$i.dot(gh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*f)*u,m=(a*f-o*l)*u;return r.set(1-p-m,m,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(a,Ki.y),l.addScaledVector(o,Ki.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return yh.setScalar(0),Mh.setScalar(0),Sh.setScalar(0),yh.fromBufferAttribute(e,t),Mh.fromBufferAttribute(e,i),Sh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(yh,r.x),a.addScaledVector(Mh,r.y),a.addScaledVector(Sh,r.z),a}static isFrontFacing(e,t,i,s){return gi.subVectors(i,t),$i.subVectors(e,t),gi.cross($i).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),gi.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;cr.subVectors(s,i),hr.subVectors(r,i),xh.subVectors(e,i);let l=cr.dot(xh),c=hr.dot(xh);if(l<=0&&c<=0)return t.copy(i);_h.subVectors(e,s);let f=cr.dot(_h),d=hr.dot(_h);if(f>=0&&d<=f)return t.copy(s);let u=l*d-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),t.copy(i).addScaledVector(cr,a);vh.subVectors(e,r);let p=cr.dot(vh),m=hr.dot(vh);if(m>=0&&p<=m)return t.copy(r);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(hr,o);let h=f*m-p*d;if(h<=0&&d-f>=0&&p-m>=0)return cf.subVectors(r,s),o=(d-f)/(d-f+(p-m)),t.copy(s).addScaledVector(cf,o);let x=1/(h+y+u);return a=y*x,o=u*x,t.copy(i).addScaledVector(cr,a).addScaledVector(hr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Li=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Go.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Go.copy(i.boundingBox)),Go.applyMatrix4(e.matrixWorld),this.union(Go)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ha),Vo.subVectors(this.max,ha),ur.subVectors(e.a,ha),fr.subVectors(e.b,ha),dr.subVectors(e.c,ha),!bh(sm,ur,fr,dr,Vo)))return!1;ps.subVectors(fr,ur),ms.subVectors(dr,fr),zs.subVectors(ur,dr);let t=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-zs.z,zs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,zs.z,0,-zs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-zs.y,zs.x,0];return bh(t,ur,fr,dr,Vo)?(Wo.crossVectors(ps,ms),t=[Wo.x,Wo.y,Wo.z],bh(t,ur,fr,dr,Vo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qi=[new D,new D,new D,new D,new D,new D,new D,new D],xi=new D,Go=new Li,ur=new D,fr=new D,dr=new D,ps=new D,ms=new D,zs=new D,ha=new D,Vo=new D,Wo=new D,Hs=new D,sm=[1,0,0,0,1,0,0,0,1];function bh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Hs.fromArray(n,r);let o=s.x*Math.abs(Hs.x)+s.y*Math.abs(Hs.y)+s.z*Math.abs(Hs.z),l=e.dot(Hs),c=t.dot(Hs),f=i.dot(Hs);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var En=new D,Xo=new pe,rm=0,hn=class extends Pi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=hu,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=e!==void 0?Vc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xo.fromBufferAttribute(this,t),Xo.applyMatrix3(e),this.setXY(t,Xo.x,Xo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyMatrix3(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):du(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):pu(e,this.array)}};var Ws=class extends hn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Xs=class extends hn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var mt=class extends hn{constructor(e,t,i){super(new Float32Array(e),t,i)}},am=new Li,ua=new D,Eh=new D,Di=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):am.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ua.subVectors(e,this.center);let t=ua.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ua,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ua.copy(e.center).add(Eh)),this.expandByPoint(ua.copy(e.center).sub(Eh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},om=0,hi=new Yt,Th=new Fn,pr=new D,si=new Li,fa=new Li,Ti=new D,qo=new D,Yo=new D,Ht=class n extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ip(e)?Xs:Ws)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,i){return hi.makeTranslation(e,t,i),this.applyMatrix4(hi),this}scale(e,t,i){return hi.makeScale(e,t,i),this.applyMatrix4(hi),this}lookAt(e){return Th.lookAt(e),Th.updateMatrix(),this.applyMatrix4(Th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];si.setFromBufferAttribute(r),this.morphTargetsRelative?(qo.addVectors(this.boundingBox.min,si.min),Yo.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(qo),this.boundingBox.expandByPoint(Yo)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];fa.setFromBufferAttribute(o),this.morphTargetsRelative?(qo.addVectors(si.min,fa.min),Yo.addVectors(si.max,fa.max),si.expandByPoint(qo),si.expandByPoint(Yo)):(si.expandByPoint(fa.min),si.expandByPoint(fa.max))}si.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ti.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ti));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Ti.fromBufferAttribute(o,c),l&&(pr.fromBufferAttribute(e,c),Ti.add(pr)),s=Math.max(s,i.distanceToSquared(Ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new D,l[L]=new D;let f=new D,d=new D,u=new D,p=new pe,m=new pe,y=new pe,h=new D,x=new D;function M(L,R,O){c[L]=c[R]=c[O]=1,f.fromBufferAttribute(i,L),d.fromBufferAttribute(i,R),u.fromBufferAttribute(i,O),p.fromBufferAttribute(r,L),m.fromBufferAttribute(r,R),y.fromBufferAttribute(r,O),d.sub(f),u.sub(f),m.sub(p),y.sub(p);let V=1/(m.x*y.y-y.x*m.y);isFinite(V)&&(h.copy(d).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar(V),x.copy(u).multiplyScalar(m.x).addScaledVector(d,-y.x).multiplyScalar(V),o[L].add(h),o[R].add(h),o[O].add(h),l[L].add(x),l[R].add(x),l[O].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let L=0,R=v.length;L<R;++L){let O=v[L],V=O.start,z=O.count;for(let q=V,Q=Math.min(e.count,V+z);q<Q;q+=3)M(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let _=new D,A=new D,S=new D,g=new D;function w(L){S.fromBufferAttribute(s,L),g.copy(S);let R=o[L];_.copy(R),_.sub(S.multiplyScalar(S.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(g.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(g,_).normalize()),A.crossVectors(g,R);let V=A.dot(l[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,V)}for(let L=0,R=i.count;L<R;++L)c[L]&&w(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,f=new D,d=new D;if(e)for(let u=0,p=e.count;u<p;u+=3){let m=e.getX(u+0),y=e.getX(u+1),h=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,h),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,h),o.add(f),l.add(f),c.add(f),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(h,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ti.fromBufferAttribute(e,t),Ti.normalize(),e.setXYZ(t,Ti.x,Ti.y,Ti.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,d=o.normalized,u=new c.constructor(l.length*f),p=0,m=0;for(let y=0,h=l.length;y<h;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*f;for(let x=0;x<f;x++)u[m++]=c[p++]}return new hn(u,f,d)}if(this.index===null)return pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,d=c.length;f<d;f++){let u=c[f],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];f.push(p.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],d=r[c];for(let u=0,p=d.length;u<p;u++)f.push(d[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},La=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hu,this.updateRanges=[],this.version=0,this.uuid=cs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function hf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=cs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Vn=new D,Pr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Vc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix4(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vn.fromBufferAttribute(this,t),Vn.applyNormalMatrix(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vn.fromBufferAttribute(this,t),Vn.transformDirection(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new hn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):du(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):pu(e,this.data.array)}},wh=new D,lm=new D,cm=new Et,_i=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=wh.subVectors(i,t).cross(lm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(wh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||cm.getNormalMatrix(e),s=this.coplanarPoint(wh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},hm=0,vi=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=Gr,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$h,this.blendDst=Kh,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sl,this.stencilZFail=Sl,this.stencilZPass=Sl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){pt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){pt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new _i().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Lr=class extends vi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mr,da=new D,gr=new D,xr=new D,_r=new pe,pa=new pe,Ed=new Yt,Zo=new D,ma=new D,Jo=new D,uf=new pe,Ah=new pe,ff=new pe,Da=class extends Fn{constructor(e=new Lr){if(super(),this.isSprite=!0,this.type="Sprite",mr===void 0){mr=new Ht;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new La(t,5);mr.setIndex([0,1,2,0,2,3]),mr.setAttribute("position",new Pr(i,3,0,!1)),mr.setAttribute("uv",new Pr(i,2,3,!1))}this.geometry=mr,this.material=e,this.center=new pe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&_t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gr.setFromMatrixScale(this.matrixWorld),Ed.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gr.multiplyScalar(-xr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;$o(Zo.set(-.5,-.5,0),xr,a,gr,s,r),$o(ma.set(.5,-.5,0),xr,a,gr,s,r),$o(Jo.set(.5,.5,0),xr,a,gr,s,r),uf.set(0,0),Ah.set(1,0),ff.set(1,1);let o=e.ray.intersectTriangle(Zo,ma,Jo,!1,da);if(o===null&&($o(ma.set(-.5,.5,0),xr,a,gr,s,r),Ah.set(0,1),o=e.ray.intersectTriangle(Zo,Jo,ma,!1,da),o===null))return;let l=e.ray.origin.distanceTo(da);l<e.near||l>e.far||t.push({distance:l,point:da.clone(),uv:Ir.getInterpolation(da,Zo,ma,Jo,uf,Ah,ff,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function $o(n,e,t,i,s,r){_r.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(pa.x=r*_r.x-s*_r.y,pa.y=s*_r.x+r*_r.y):pa.copy(_r),n.copy(e),n.x+=pa.x,n.y+=pa.y,n.applyMatrix4(Ed)}var ji=new D,Rh=new D,Ko=new D,Qo=new D,Dr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Rh.copy(e).add(t).multiplyScalar(.5),Ko.copy(t).sub(e).normalize(),Qo.copy(this.origin).sub(Rh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ko),o=Qo.dot(this.direction),l=-Qo.dot(Ko),c=Qo.lengthSq(),f=Math.abs(1-a*a),d,u,p,m;if(f>0)if(d=a*l-o,u=a*o-l,m=r*f,d>=0)if(u>=-m)if(u<=m){let y=1/f;d*=y,u*=y,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Rh).addScaledVector(Ko,u),p}intersectSphere(e,t){if(e.radius<0)return null;ji.subVectors(e.center,this.origin);let i=ji.dot(this.direction),s=ji.dot(ji)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,m=t.x-a.x,y=t.y-a.y,h=t.z-a.z,x=i.x-a.x,M=i.y-a.y,v=i.z-a.z,_=Math.abs(l),A=Math.abs(c),S=Math.abs(f),g,w,L,R,O,V,z,q,Q,se,K,fe;if(_>=A&&_>=S?(L=l,V=d,Q=m,fe=x,l>=0?(g=c,w=f,R=u,O=p,z=y,q=h,se=M,K=v):(g=f,w=c,R=p,O=u,z=h,q=y,se=v,K=M)):A>=S?(L=c,V=u,Q=y,fe=M,c>=0?(g=f,w=l,R=p,O=d,z=h,q=m,se=v,K=x):(g=l,w=f,R=d,O=p,z=m,q=h,se=x,K=v)):(L=f,V=p,Q=h,fe=v,f>=0?(g=l,w=c,R=d,O=u,z=m,q=y,se=x,K=M):(g=c,w=l,R=u,O=d,z=y,q=m,se=M,K=x)),L===0)return null;let ie=g/L,de=w/L,Ie=1/L,We=R-ie*V,yt=O-de*V,ne=z-ie*Q,Ue=q-de*Q,He=se-ie*fe,ot=K-de*fe,_e=He*Ue-ot*ne,ve=We*ot-yt*He,Wt=ne*yt-Ue*We;if(s){if(_e<0||ve<0||Wt<0)return null}else if((_e<0||ve<0||Wt<0)&&(_e>0||ve>0||Wt>0))return null;let ge=_e+ve+Wt;if(ge===0)return null;let Je=Ie*(_e*V+ve*Q+Wt*fe);return(ge>0?Je<0:Je>0)?null:this.at(Je/ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.combine=Qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},df=new Yt,ks=new Dr,jo=new Di,pf=new D,el=new D,tl=new D,nl=new D,mf=new D,gf=new D,xf=new D,il=new pe,sl=new pe,rl=new pe,Ch=new sn,al=new sn,_f=new D,ol=new D,st=class extends Fn{constructor(e=new Ht,t=new wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){al.setScalar(0);for(let c=0,f=a.length;c<f;c++){let d=l[c];d!==0&&(Ch.fromBufferAttribute(a[c],t),o?al.addScaledVector(Ch,d):al.addScaledVector(Ch.sub(i),d))}i.add(al)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jo.copy(i.boundingSphere),jo.applyMatrix4(r),ks.copy(e.ray).recast(e.near),!(jo.containsPoint(ks.origin)===!1&&(ks.intersectSphere(jo,pf)===null||ks.origin.distanceToSquared(pf)>(e.far-e.near)**2))&&(df.copy(r).invert(),ks.copy(e.ray).applyMatrix4(df),!(i.boundingBox!==null&&ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ks)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let h=u[m],x=a[h.materialIndex],M=Math.max(h.start,p.start),v=Math.min(o.count,Math.min(h.start+h.count,p.start+p.count));for(let _=M,A=v;_<A;_+=3){let S=o.getX(_),g=o.getX(_+1),w=o.getX(_+2);s=ll(this,x,e,i,c,f,d,S,g,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let h=m,x=y;h<x;h+=3){let M=o.getX(h),v=o.getX(h+1),_=o.getX(h+2);s=ll(this,a,e,i,c,f,d,M,v,_),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let h=u[m],x=a[h.materialIndex],M=Math.max(h.start,p.start),v=Math.min(l.count,Math.min(h.start+h.count,p.start+p.count));for(let _=M,A=v;_<A;_+=3){let S=_,g=_+1,w=_+2;s=ll(this,x,e,i,c,f,d,S,g,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let h=m,x=y;h<x;h+=3){let M=h,v=h+1,_=h+2;s=ll(this,a,e,i,c,f,d,M,v,_),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}}};function um(n,e,t,i,s,r,a,o){let l;if(e.side===Ln?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ts,o),l===null)return null;ol.copy(o),ol.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ol);return c<t.near||c>t.far?null:{distance:c,point:ol.clone(),object:n}}function ll(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,el),n.getVertexAttribute("position",l,tl),n.getVertexAttribute("position",c,nl);let f=um(n,e,t,i,el,tl,nl,_f);if(f){let d=new D;Ir.getBarycoord(_f,el,tl,nl,d),s&&(n.getVertexAttribute("uv",o,il),n.getVertexAttribute("uv",l,sl),n.getVertexAttribute("uv",c,rl),f.uv=new pe().addScaledVector(il,d.x).addScaledVector(sl,d.y).addScaledVector(rl,d.z)),r&&(n.getVertexAttribute("uv1",o,il),n.getVertexAttribute("uv1",l,sl),n.getVertexAttribute("uv1",c,rl),f.uv1=new pe().addScaledVector(il,d.x).addScaledVector(sl,d.y).addScaledVector(rl,d.z)),a&&(n.getVertexAttribute("normal",o,mf),n.getVertexAttribute("normal",l,gf),n.getVertexAttribute("normal",c,xf),f.normal=new D().addScaledVector(mf,d.x).addScaledVector(gf,d.y).addScaledVector(xf,d.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};Ir.getNormal(el,tl,nl,u.normal),f.face=u,f.barycoord=d}return f}var Na=class extends Mn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=xn,f=xn,d,u){super(null,a,o,l,c,f,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nr=class extends hn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vr=new Yt,vf=new Yt,cl=[],yf=new Li,fm=new Yt,ga=new st,xa=new Di,Ua=class extends st{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Nr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,fm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,vr),yf.copy(e.boundingBox).applyMatrix4(vr),this.boundingBox.union(yf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,vr),xa.copy(e.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(xa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ga.geometry=this.geometry,ga.material=this.material,ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xa.copy(this.boundingSphere),xa.applyMatrix4(i),e.ray.intersectsSphere(xa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),vf.multiplyMatrices(i,vr),ga.matrixWorld=vf,ga.raycast(e,cl);for(let a=0,o=cl.length;a<o;a++){let l=cl[a];l.instanceId=r,l.object=this,t.push(l)}cl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Nr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Na(new Float32Array(s*this.count),s,this.count,lc,qn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gs=new Di,dm=new pe(.5,.5),hl=new D,xs=class{constructor(e=new _i,t=new _i,i=new _i,s=new _i,r=new _i,a=new _i){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ui,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],d=r[5],u=r[6],p=r[7],m=r[8],y=r[9],h=r[10],x=r[11],M=r[12],v=r[13],_=r[14],A=r[15];if(s[0].setComponents(c-a,p-f,x-m,A-M).normalize(),s[1].setComponents(c+a,p+f,x+m,A+M).normalize(),s[2].setComponents(c+o,p+d,x+y,A+v).normalize(),s[3].setComponents(c-o,p-d,x-y,A-v).normalize(),i)s[4].setComponents(l,u,h,_).normalize(),s[5].setComponents(c-l,p-u,x-h,A-_).normalize();else if(s[4].setComponents(c-l,p-u,x-h,A-_).normalize(),t===ui)s[5].setComponents(c+l,p+u,x+h,A+_).normalize();else if(t===Tr)s[5].setComponents(l,u,h,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){Gs.center.set(0,0,0);let t=dm.distanceTo(e.center);return Gs.radius=.7071067811865476+t,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(hl.x=s.normal.x>0?e.max.x:e.min.x,hl.y=s.normal.y>0?e.max.y:e.min.y,hl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(hl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mf=new Yt,Ul=class n{constructor(){this.coordinateSystem=ui,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Mf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new xs),i[s].setFromProjectionMatrix(Mf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new xs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ur=class extends vi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fl=new D,Ol=new D,Sf=new Yt,_a=new Dr,ul=new Di,Ih=new D,bf=new D,Bl=class extends Fn{constructor(e=new Ht,t=new Ur){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Fl.fromBufferAttribute(t,s-1),Ol.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Fl.distanceTo(Ol);e.setAttribute("lineDistance",new mt(i,1))}else pt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ul.copy(i.boundingSphere),ul.applyMatrix4(s),ul.radius+=r,e.ray.intersectsSphere(ul)===!1)return;Sf.copy(s).invert(),_a.copy(e.ray).applyMatrix4(Sf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){let p=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let y=p,h=m-1;y<h;y+=c){let x=f.getX(y),M=f.getX(y+1),v=fl(this,e,_a,l,x,M,y);v&&t.push(v)}if(this.isLineLoop){let y=f.getX(m-1),h=f.getX(p),x=fl(this,e,_a,l,y,h,m-1);x&&t.push(x)}}else{let p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let y=p,h=m-1;y<h;y+=c){let x=fl(this,e,_a,l,y,y+1,y);x&&t.push(x)}if(this.isLineLoop){let y=fl(this,e,_a,l,m-1,p,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fl(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Fl.fromBufferAttribute(o,s),Ol.fromBufferAttribute(o,r),t.distanceSqToSegment(Fl,Ol,Ih,bf)>i)return;Ih.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ih);if(!(c<e.near||c>e.far))return{distance:c,point:bf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Ef=new D,Tf=new D,Fa=class extends Bl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Ef.fromBufferAttribute(t,s),Tf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ef.distanceTo(Tf);e.setAttribute("lineDistance",new mt(i,1))}else pt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var zl=class extends vi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wf=new Yt,zh=new Dr,dl=new Di,pl=new D,Oa=class extends Fn{constructor(e=new Ht,t=new zl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),dl.copy(i.boundingSphere),dl.applyMatrix4(s),dl.radius+=r,e.ray.intersectsSphere(dl)===!1)return;wf.copy(s).invert(),zh.copy(e.ray).applyMatrix4(wf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=u,y=p;m<y;m++){let h=c.getX(m);pl.fromBufferAttribute(d,h),Af(pl,h,l,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let m=u,y=p;m<y;m++)pl.fromBufferAttribute(d,m),Af(pl,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Af(n,e,t,i,s,r,a){let o=zh.distanceSqToPoint(n);if(o<t){let l=new D;zh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ba=class extends Mn{constructor(e=[],t=os,i,s,r,a,o,l,c,f){super(e,t,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_s=class extends Mn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var is=class extends Mn{constructor(e,t,i=Si,s,r,a,o=xn,l=xn,c,f=Ii,d=1){if(f!==Ii&&f!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},za=class extends is{constructor(e,t=Si,i=os,s,r,a=xn,o=xn,l,c=Ii){let f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ha=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Pn=class n extends Ht{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],d=[],u=0,p=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(d,2));function m(y,h,x,M,v,_,A,S,g,w,L){let R=_/g,O=A/w,V=_/2,z=A/2,q=S/2,Q=g+1,se=w+1,K=0,fe=0,ie=new D;for(let de=0;de<se;de++){let Ie=de*O-z;for(let We=0;We<Q;We++){let yt=We*R-V;ie[y]=yt*M,ie[h]=Ie*v,ie[x]=q,c.push(ie.x,ie.y,ie.z),ie[y]=0,ie[h]=0,ie[x]=S>0?1:-1,f.push(ie.x,ie.y,ie.z),d.push(We/g),d.push(1-de/w),K+=1}}for(let de=0;de<w;de++)for(let Ie=0;Ie<g;Ie++){let We=u+Ie+Q*de,yt=u+Ie+Q*(de+1),ne=u+(Ie+1)+Q*(de+1),Ue=u+(Ie+1)+Q*de;l.push(We,yt,Ue),l.push(yt,ne,Ue),fe+=6}o.addGroup(p,fe,L),p+=fe,u+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ss=class n extends Ht{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new D,f=new pe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[u]/e+1)/2,f.y=(a[u+1]/e+1)/2,l.push(f.x,f.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(o,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vn=class n extends Ht{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],u=[],p=[],m=0,y=[],h=i/2,x=0;M(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(f),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(p,2));function M(){let _=new D,A=new D,S=0,g=(t-e)/i;for(let w=0;w<=r;w++){let L=[],R=w/r,O=R*(t-e)+e;for(let V=0;V<=s;V++){let z=V/s,q=z*l+o,Q=Math.sin(q),se=Math.cos(q);A.x=O*Q,A.y=-R*i+h,A.z=O*se,d.push(A.x,A.y,A.z),_.set(Q,g,se).normalize(),u.push(_.x,_.y,_.z),p.push(z,1-R),L.push(m++)}y.push(L)}for(let w=0;w<s;w++)for(let L=0;L<r;L++){let R=y[L][w],O=y[L+1][w],V=y[L+1][w+1],z=y[L][w+1];(e>0||L!==0)&&(f.push(R,O,z),S+=3),(t>0||L!==r-1)&&(f.push(O,V,z),S+=3)}c.addGroup(x,S,0),x+=S}function v(_){let A=m,S=new pe,g=new D,w=0,L=_===!0?e:t,R=_===!0?1:-1;for(let V=1;V<=s;V++)d.push(0,h*R,0),u.push(0,R,0),p.push(.5,.5),m++;let O=m;for(let V=0;V<=s;V++){let q=V/s*l+o,Q=Math.cos(q),se=Math.sin(q);g.x=L*se,g.y=h*R,g.z=L*Q,d.push(g.x,g.y,g.z),u.push(0,R,0),S.x=Q*.5+.5,S.y=se*.5*R+.5,p.push(S.x,S.y),m++}for(let V=0;V<s;V++){let z=A+V,q=O+V;_===!0?f.push(q,q+1,z):f.push(q+1,q,z),w+=3}c.addGroup(x,w,_===!0?1:2),x+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ka=class n extends vn{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ga=class n extends Ht{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),f(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let v=new D,_=new D,A=new D;for(let S=0;S<t.length;S+=3)p(t[S+0],v),p(t[S+1],_),p(t[S+2],A),l(v,_,A,M)}function l(M,v,_,A){let S=A+1,g=[];for(let w=0;w<=S;w++){g[w]=[];let L=M.clone().lerp(_,w/S),R=v.clone().lerp(_,w/S),O=S-w;for(let V=0;V<=O;V++)V===0&&w===S?g[w][V]=L:g[w][V]=L.clone().lerp(R,V/O)}for(let w=0;w<S;w++)for(let L=0;L<2*(S-w)-1;L++){let R=Math.floor(L/2);L%2===0?(u(g[w][R+1]),u(g[w+1][R]),u(g[w][R])):(u(g[w][R+1]),u(g[w+1][R+1]),u(g[w+1][R]))}}function c(M){let v=new D;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(M),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function f(){let M=new D;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let _=h(M)/2/Math.PI+.5,A=x(M)/Math.PI+.5;a.push(_,1-A)}m(),d()}function d(){for(let M=0;M<a.length;M+=6){let v=a[M+0],_=a[M+2],A=a[M+4],S=Math.max(v,_,A),g=Math.min(v,_,A);S>.9&&g<.1&&(v<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),A<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function p(M,v){let _=M*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function m(){let M=new D,v=new D,_=new D,A=new D,S=new pe,g=new pe,w=new pe;for(let L=0,R=0;L<r.length;L+=9,R+=6){M.set(r[L+0],r[L+1],r[L+2]),v.set(r[L+3],r[L+4],r[L+5]),_.set(r[L+6],r[L+7],r[L+8]),S.set(a[R+0],a[R+1]),g.set(a[R+2],a[R+3]),w.set(a[R+4],a[R+5]),A.copy(M).add(v).add(_).divideScalar(3);let O=h(A);y(S,R+0,M,O),y(g,R+2,v,O),y(w,R+4,_,O)}}function y(M,v,_,A){A<0&&M.x===1&&(a[v]=M.x-1),_.x===0&&_.z===0&&(a[v]=A/2/Math.PI+.5)}function h(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let f=i[s],u=i[s+1]-f,p=(a-f)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new pe:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,s=[],r=[],a=[],o=new D,l=new Yt;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(It(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(It(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Fr=class extends ri{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new pe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*f-p*d+this.aX,c=u*d+p*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Hl=class extends Fr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mu(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,d){let u=(a-r)/c-(o-r)/(c+f)+(o-a)/f,p=(o-a)/f-(l-a)/(f+d)+(l-o)/d;u*=f,p*=f,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Rf=new D,Cf=new D,Ph=new mu,Lh=new mu,Dh=new mu,rs=class extends ri{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(Cf.subVectors(s[0],s[1]).add(s[0]),c=Cf);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Rf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Rf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(u),p),h=Math.pow(u.distanceToSquared(f),p);y<1e-4&&(y=1),m<1e-4&&(m=y),h<1e-4&&(h=y),Ph.initNonuniformCatmullRom(c.x,d.x,u.x,f.x,m,y,h),Lh.initNonuniformCatmullRom(c.y,d.y,u.y,f.y,m,y,h),Dh.initNonuniformCatmullRom(c.z,d.z,u.z,f.z,m,y,h)}else this.curveType==="catmullrom"&&(Ph.initCatmullRom(c.x,d.x,u.x,f.x,this.tension),Lh.initCatmullRom(c.y,d.y,u.y,f.y,this.tension),Dh.initCatmullRom(c.z,d.z,u.z,f.z,this.tension));return i.set(Ph.calc(l),Lh.calc(l),Dh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function If(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function pm(n,e){let t=1-n;return t*t*e}function mm(n,e){return 2*(1-n)*n*e}function gm(n,e){return n*n*e}function Sa(n,e,t,i){return pm(n,e)+mm(n,t)+gm(n,i)}function xm(n,e){let t=1-n;return t*t*t*e}function _m(n,e){let t=1-n;return 3*t*t*n*e}function vm(n,e){return 3*(1-n)*n*n*e}function ym(n,e){return n*n*n*e}function ba(n,e,t,i,s){return xm(n,e)+_m(n,t)+vm(n,i)+ym(n,s)}var Va=class extends ri{constructor(e=new pe,t=new pe,i=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new pe){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ba(e,s.x,r.x,a.x,o.x),ba(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kl=class extends ri{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ba(e,s.x,r.x,a.x,o.x),ba(e,s.y,r.y,a.y,o.y),ba(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wa=class extends ri{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gl=class extends ri{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends ri{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Sa(e,s.x,r.x,a.x),Sa(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends ri{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Sa(e,s.x,r.x,a.x),Sa(e,s.y,r.y,a.y),Sa(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(If(o,l.x,c.x,f.x,d.x),If(o,l.y,c.y,f.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},Vl=Object.freeze({__proto__:null,ArcCurve:Hl,CatmullRomCurve3:rs,CubicBezierCurve:Va,CubicBezierCurve3:kl,EllipseCurve:Fr,LineCurve:Wa,LineCurve3:Gl,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:qa,SplineCurve:Ya}),Wl=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Vl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},qs=class extends Wl{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Wa(this.currentPoint.clone(),new pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Xa(this.currentPoint.clone(),new pe(e,t),new pe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Va(this.currentPoint.clone(),new pe(e,t),new pe(i,s),new pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ya(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Fr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},yi=class extends qs{constructor(e){super(e),this.uuid=cs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new qs().fromJSON(s))}return this}};function Mm(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Td(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=wm(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let f=o,d=l;for(let u=t;u<s;u+=t){let p=n[u],m=n[u+1];p<o&&(o=p),m<l&&(l=m),p>f&&(f=p),m>d&&(d=m)}c=Math.max(f-o,d-l),c=c!==0?32767/c:0}return Za(r,a,t,o,l,c,0),a}function Td(n,e,t,i,s){let r;if(s===Om(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Pf(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Pf(a/i|0,n[a],n[a+1],r);return r&&Or(r,r.next)&&($a(r),r=r.next),r}function Ys(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Or(t,t.next)||gn(t.prev,t,t.next)===0)){if($a(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Za(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Pm(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?bm(n,i,s,r):Sm(n)){e.push(l.i,n.i,c.i),$a(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Em(Ys(n),e),Za(n,e,t,i,s,r,2)):a===2&&Tm(n,e,t,i,s,r):Za(Ys(n),e,t,i,s,r,1);break}}}function Sm(n){let e=n.prev,t=n,i=n.next;if(gn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,f=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),m=i.next;for(;m!==e;){if(m.x>=f&&m.x<=u&&m.y>=d&&m.y<=p&&va(s,o,r,l,a,c,m.x,m.y)&&gn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function bm(n,e,t,i){let s=n.prev,r=n,a=n.next;if(gn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,d=r.y,u=a.y,p=Math.min(o,l,c),m=Math.min(f,d,u),y=Math.max(o,l,c),h=Math.max(f,d,u),x=Hh(p,m,e,t,i),M=Hh(y,h,e,t,i),v=n.prevZ,_=n.nextZ;for(;v&&v.z>=x&&_&&_.z<=M;){if(v.x>=p&&v.x<=y&&v.y>=m&&v.y<=h&&v!==s&&v!==a&&va(o,f,l,d,c,u,v.x,v.y)&&gn(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=p&&_.x<=y&&_.y>=m&&_.y<=h&&_!==s&&_!==a&&va(o,f,l,d,c,u,_.x,_.y)&&gn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=x;){if(v.x>=p&&v.x<=y&&v.y>=m&&v.y<=h&&v!==s&&v!==a&&va(o,f,l,d,c,u,v.x,v.y)&&gn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=p&&_.x<=y&&_.y>=m&&_.y<=h&&_!==s&&_!==a&&va(o,f,l,d,c,u,_.x,_.y)&&gn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Em(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Or(i,s)&&Ad(i,t,t.next,s)&&Ja(i,s)&&Ja(s,i)&&(e.push(i.i,t.i,s.i),$a(t),$a(t.next),t=n=s),t=t.next}while(t!==n);return Ys(t)}function Tm(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Nm(a,o)){let l=Rd(a,o);a=Ys(a,a.next),l=Ys(l,l.next),Za(a,e,t,i,s,r,0),Za(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function wm(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Td(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Dm(c))}s.sort(Am);for(let r=0;r<s.length;r++)t=Rm(s[r],t);return t}function Am(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Rm(n,e){let t=Cm(n,e);if(!t)return e;let i=Rd(t,n);return Ys(i,i.next),Ys(t,t.next)}function Cm(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Or(n,t))return t;do{if(Or(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&wd(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);Ja(t,n)&&(d<f||d===f&&(t.x>a.x||t.x===a.x&&Im(a,t)))&&(a=t,f=d)}t=t.next}while(t!==o);return a}function Im(n,e){return gn(n.prev,n,e.prev)<0&&gn(e.next,n,n.next)<0}function Pm(n,e,t,i){let s=n;do s.z===0&&(s.z=Hh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Lm(s)}function Lm(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Hh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Dm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function wd(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function va(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&wd(n,e,t,i,s,r,a,o)}function Nm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Um(n,e)&&(Ja(n,e)&&Ja(e,n)&&Fm(n,e)&&(gn(n.prev,n,e.prev)||gn(n,e.prev,e))||Or(n,e)&&gn(n.prev,n,n.next)>0&&gn(e.prev,e,e.next)>0)}function gn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Or(n,e){return n.x===e.x&&n.y===e.y}function Ad(n,e,t,i){let s=gl(gn(n,e,t)),r=gl(gn(n,e,i)),a=gl(gn(t,i,n)),o=gl(gn(t,i,e));return!!(s!==r&&a!==o||s===0&&ml(n,t,e)||r===0&&ml(n,i,e)||a===0&&ml(t,n,i)||o===0&&ml(t,e,i))}function ml(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function gl(n){return n>0?1:n<0?-1:0}function Um(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ad(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ja(n,e){return gn(n.prev,n,n.next)<0?gn(n,e,n.next)>=0&&gn(n,n.prev,e)>=0:gn(n,e,n.prev)<0||gn(n,n.next,e)<0}function Fm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Rd(n,e){let t=kh(n.i,n.x,n.y),i=kh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Pf(n,e,t,i){let s=kh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function $a(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function kh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Om(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Gh=class{static triangulate(e,t,i=2){return Mm(e,t,i)}},Vs=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Lf(e),Df(i,e);let a=e.length;t.forEach(Lf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Df(i,t[l]);let o=Gh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Lf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Df(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ni=class n extends Ht{constructor(e=new yi([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new mt(s,3)),this.setAttribute("uv",new mt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,h=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Bm,v,_=!1,A,S,g,w;if(x){v=x.getSpacedPoints(f),_=!0,u=!1;let ce=x.isCatmullRomCurve3?x.closed:!1;A=x.computeFrenetFrames(f,ce),S=new D,g=new D,w=new D}u||(h=0,p=0,m=0,y=0);let L=o.extractPoints(c),R=L.shape,O=L.holes;!Vs.isClockWise(R)&&(R=R.reverse());for(let ce=0,Ee=O.length;ce<Ee;ce++){let be=O[ce];Vs.isClockWise(be)&&(O[ce]=be.reverse())}function z(ce){let be=10000000000000001e-36,Xe=ce[0];for(let De=1;De<=ce.length;De++){let Tt=De%ce.length,ct=ce[Tt],Lt=ct.x-Xe.x,Ut=ct.y-Xe.y,zt=Lt*Lt+Ut*Ut,k=Math.max(Math.abs(ct.x),Math.abs(ct.y),Math.abs(Xe.x),Math.abs(Xe.y)),nn=be*k*k;if(zt<=nn){ce.splice(Tt,1),De--;continue}Xe=ct}}z(R),O.forEach(z);let q=O.length,Q=R;for(let ce=0;ce<q;ce++){let Ee=O[ce];R=R.concat(Ee)}function se(ce,Ee,be){return Ee||_t("ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(Ee,be)}let K=R.length;function fe(ce,Ee,be){let Xe,De,Tt,ct=ce.x-Ee.x,Lt=ce.y-Ee.y,Ut=be.x-ce.x,zt=be.y-ce.y,k=ct*ct+Lt*Lt,nn=ct*zt-Lt*Ut;if(Math.abs(nn)>Number.EPSILON){let Ct=Math.sqrt(k),ft=Math.sqrt(Ut*Ut+zt*zt),me=Ee.x-Lt/Ct,gt=Ee.y+ct/Ct,et=be.x-zt/ft,lt=be.y+Ut/ft,C=((et-me)*zt-(lt-gt)*Ut)/(ct*zt-Lt*Ut);Xe=me+ct*C-ce.x,De=gt+Lt*C-ce.y;let E=Xe*Xe+De*De;if(E<=2)return new pe(Xe,De);Tt=Math.sqrt(E/2)}else{let Ct=!1;ct>Number.EPSILON?Ut>Number.EPSILON&&(Ct=!0):ct<-Number.EPSILON?Ut<-Number.EPSILON&&(Ct=!0):Math.sign(Lt)===Math.sign(zt)&&(Ct=!0),Ct?(Xe=-Lt,De=ct,Tt=Math.sqrt(k)):(Xe=ct,De=Lt,Tt=Math.sqrt(k/2))}return new pe(Xe/Tt,De/Tt)}let ie=[];for(let ce=0,Ee=Q.length,be=Ee-1,Xe=ce+1;ce<Ee;ce++,be++,Xe++)be===Ee&&(be=0),Xe===Ee&&(Xe=0),ie[ce]=fe(Q[ce],Q[be],Q[Xe]);let de=[],Ie,We=ie.concat();for(let ce=0,Ee=q;ce<Ee;ce++){let be=O[ce];Ie=[];for(let Xe=0,De=be.length,Tt=De-1,ct=Xe+1;Xe<De;Xe++,Tt++,ct++)Tt===De&&(Tt=0),ct===De&&(ct=0),Ie[Xe]=fe(be[Xe],be[Tt],be[ct]);de.push(Ie),We=We.concat(Ie)}let yt;if(h===0)yt=Vs.triangulateShape(Q,O);else{let ce=[],Ee=[];for(let be=0;be<h;be++){let Xe=be/h,De=p*Math.cos(Xe*Math.PI/2),Tt=m*Math.sin(Xe*Math.PI/2)+y;for(let ct=0,Lt=Q.length;ct<Lt;ct++){let Ut=se(Q[ct],ie[ct],Tt);ve(Ut.x,Ut.y,-De),Xe===0&&ce.push(Ut)}for(let ct=0,Lt=q;ct<Lt;ct++){let Ut=O[ct];Ie=de[ct];let zt=[];for(let k=0,nn=Ut.length;k<nn;k++){let Ct=se(Ut[k],Ie[k],Tt);ve(Ct.x,Ct.y,-De),Xe===0&&zt.push(Ct)}Xe===0&&Ee.push(zt)}}yt=Vs.triangulateShape(ce,Ee)}let ne=yt.length,Ue=m+y;for(let ce=0;ce<K;ce++){let Ee=u?se(R[ce],We[ce],Ue):R[ce];_?(g.copy(A.normals[0]).multiplyScalar(Ee.x),S.copy(A.binormals[0]).multiplyScalar(Ee.y),w.copy(v[0]).add(g).add(S),ve(w.x,w.y,w.z)):ve(Ee.x,Ee.y,0)}for(let ce=1;ce<=f;ce++)for(let Ee=0;Ee<K;Ee++){let be=u?se(R[Ee],We[Ee],Ue):R[Ee];_?(g.copy(A.normals[ce]).multiplyScalar(be.x),S.copy(A.binormals[ce]).multiplyScalar(be.y),w.copy(v[ce]).add(g).add(S),ve(w.x,w.y,w.z)):ve(be.x,be.y,d/f*ce)}for(let ce=h-1;ce>=0;ce--){let Ee=ce/h,be=p*Math.cos(Ee*Math.PI/2),Xe=m*Math.sin(Ee*Math.PI/2)+y;for(let De=0,Tt=Q.length;De<Tt;De++){let ct=se(Q[De],ie[De],Xe);ve(ct.x,ct.y,d+be)}for(let De=0,Tt=O.length;De<Tt;De++){let ct=O[De];Ie=de[De];for(let Lt=0,Ut=ct.length;Lt<Ut;Lt++){let zt=se(ct[Lt],Ie[Lt],Xe);_?ve(zt.x,zt.y+v[f-1].y,v[f-1].x+be):ve(zt.x,zt.y,d+be)}}}He(),ot();function He(){let ce=s.length/3;if(u){let Ee=0,be=K*Ee;for(let Xe=0;Xe<ne;Xe++){let De=yt[Xe];Wt(De[2]+be,De[1]+be,De[0]+be)}Ee=f+h*2,be=K*Ee;for(let Xe=0;Xe<ne;Xe++){let De=yt[Xe];Wt(De[0]+be,De[1]+be,De[2]+be)}}else{for(let Ee=0;Ee<ne;Ee++){let be=yt[Ee];Wt(be[2],be[1],be[0])}for(let Ee=0;Ee<ne;Ee++){let be=yt[Ee];Wt(be[0]+K*f,be[1]+K*f,be[2]+K*f)}}i.addGroup(ce,s.length/3-ce,0)}function ot(){let ce=s.length/3,Ee=0;_e(Q,Ee),Ee+=Q.length;for(let be=0,Xe=O.length;be<Xe;be++){let De=O[be];_e(De,Ee),Ee+=De.length}i.addGroup(ce,s.length/3-ce,1)}function _e(ce,Ee){let be=ce.length;for(;--be>=0;){let Xe=be,De=be-1;De<0&&(De=ce.length-1);for(let Tt=0,ct=f+h*2;Tt<ct;Tt++){let Lt=K*Tt,Ut=K*(Tt+1),zt=Ee+Xe+Lt,k=Ee+De+Lt,nn=Ee+De+Ut,Ct=Ee+Xe+Ut;ge(zt,k,nn,Ct)}}}function ve(ce,Ee,be){l.push(ce),l.push(Ee),l.push(be)}function Wt(ce,Ee,be){Je(ce),Je(Ee),Je(be);let Xe=s.length/3,De=M.generateTopUV(i,s,Xe-3,Xe-2,Xe-1);Mt(De[0]),Mt(De[1]),Mt(De[2])}function ge(ce,Ee,be,Xe){Je(ce),Je(Ee),Je(Xe),Je(Ee),Je(be),Je(Xe);let De=s.length/3,Tt=M.generateSideWallUV(i,s,De-6,De-3,De-2,De-1);Mt(Tt[0]),Mt(Tt[1]),Mt(Tt[3]),Mt(Tt[1]),Mt(Tt[2]),Mt(Tt[3])}function Je(ce){s.push(l[ce*3+0]),s.push(l[ce*3+1]),s.push(l[ce*3+2])}function Mt(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return zm(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Vl[s.type]().fromJSON(s)),new n(i,e.options)}},Bm={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],f=e[s*3+1];return[new pe(r,a),new pe(o,l),new pe(c,f)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],f=e[i*3+1],d=e[i*3+2],u=e[s*3],p=e[s*3+1],m=e[s*3+2],y=e[r*3],h=e[r*3+1],x=e[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new pe(a,1-l),new pe(c,1-d),new pe(u,1-m),new pe(y,1-x)]:[new pe(o,1-l),new pe(f,1-d),new pe(p,1-m),new pe(h,1-x)]}};function zm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ka=class n extends Ga{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Qa=class n extends Ht{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=It(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],f=1/t,d=new D,u=new pe,p=new D,m=new D,y=new D,h=0,x=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:h=e[M+1].x-e[M].x,x=e[M+1].y-e[M].y,p.x=x*1,p.y=-h,p.z=x*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:h=e[M+1].x-e[M].x,x=e[M+1].y-e[M].y,p.x=x*1,p.y=-h,p.z=x*0,m.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(m)}for(let M=0;M<=t;M++){let v=i+M*f*s,_=Math.sin(v),A=Math.cos(v);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*_,d.y=e[S].y,d.z=e[S].x*A,a.push(d.x,d.y,d.z),u.x=M/t,u.y=S/(e.length-1),o.push(u.x,u.y);let g=l[3*S+0]*_,w=l[3*S+1],L=l[3*S+0]*A;c.push(g,w,L)}}for(let M=0;M<t;M++)for(let v=0;v<e.length-1;v++){let _=v+M*e.length,A=_,S=_+e.length,g=_+e.length+1,w=_+1;r.push(A,S,w),r.push(g,w,S)}this.setIndex(r),this.setAttribute("position",new mt(a,3)),this.setAttribute("uv",new mt(o,2)),this.setAttribute("normal",new mt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Zs=class n extends Ga{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Qt=class n extends Ht{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,d=e/o,u=t/l,p=[],m=[],y=[],h=[];for(let x=0;x<f;x++){let M=x*u-a;for(let v=0;v<c;v++){let _=v*d-r;m.push(_,-M,0),y.push(0,0,1),h.push(v/o),h.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<o;M++){let v=M+c*x,_=M+c*(x+1),A=M+1+c*(x+1),S=M+1+c*x;p.push(v,_,S),p.push(_,A,S)}this.setIndex(p),this.setAttribute("position",new mt(m,3)),this.setAttribute("normal",new mt(y,3)),this.setAttribute("uv",new mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Mi=class n extends Ht{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],f=[],d=e,u=(t-e)/s,p=new D,m=new pe;for(let y=0;y<=s;y++){for(let h=0;h<=i;h++){let x=r+h/i*a;p.x=d*Math.cos(x),p.y=d*Math.sin(x),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,f.push(m.x,m.y)}d+=u}for(let y=0;y<s;y++){let h=y*(i+1);for(let x=0;x<i;x++){let M=x+h,v=M,_=M+i+1,A=M+i+2,S=M+1;o.push(v,_,S),o.push(_,A,S)}}this.setIndex(o),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Xn=class n extends Ht{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,f=[],d=new D,u=new D,p=[],m=[],y=[],h=[];for(let x=0;x<=i;x++){let M=[],v=x/i,_=a+v*o,A=e*Math.cos(_),S=Math.sqrt(e*e-A*A),g=0;x===0&&a===0?g=.5/t:x===i&&l===Math.PI&&(g=-.5/t);for(let w=0;w<=t;w++){let L=w/t,R=s+L*r;d.x=-S*Math.cos(R),d.y=A,d.z=S*Math.sin(R),m.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),h.push(L+g,1-v),M.push(c++)}f.push(M)}for(let x=0;x<i;x++)for(let M=0;M<t;M++){let v=f[x][M+1],_=f[x][M],A=f[x+1][M],S=f[x+1][M+1];(x!==0||a>0)&&p.push(v,_,S),(x!==i-1||l<Math.PI)&&p.push(_,A,S)}this.setIndex(p),this.setAttribute("position",new mt(m,3)),this.setAttribute("normal",new mt(y,3)),this.setAttribute("uv",new mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Kn=class n extends Ht{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],d=[],u=new D,p=new D,m=new D;for(let y=0;y<=i;y++){let h=a+y/i*o;for(let x=0;x<=s;x++){let M=x/s*r;p.x=(e+t*Math.cos(h))*Math.cos(M),p.y=(e+t*Math.cos(h))*Math.sin(M),p.z=t*Math.sin(h),c.push(p.x,p.y,p.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),m.subVectors(p,u).normalize(),f.push(m.x,m.y,m.z),d.push(x/s),d.push(y/i)}}for(let y=1;y<=i;y++)for(let h=1;h<=s;h++){let x=(s+1)*y+h-1,M=(s+1)*(y-1)+h-1,v=(s+1)*(y-1)+h,_=(s+1)*y+h;l.push(x,M,_),l.push(M,v,_)}this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var vs=class n extends Ht{constructor(e=new qa(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new pe,f=new D,d=[],u=[],p=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(p,2));function y(){for(let v=0;v<t;v++)h(v);h(r===!1?t:0),M(),x()}function h(v){f=e.getPointAt(v/t,f);let _=a.normals[v],A=a.binormals[v];for(let S=0;S<=s;S++){let g=S/s*Math.PI*2,w=Math.sin(g),L=-Math.cos(g);l.x=L*_.x+w*A.x,l.y=L*_.y+w*A.y,l.z=L*_.z+w*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=f.x+i*l.x,o.y=f.y+i*l.y,o.z=f.z+i*l.z,d.push(o.x,o.y,o.z)}}function x(){for(let v=1;v<=t;v++)for(let _=1;_<=s;_++){let A=(s+1)*(v-1)+(_-1),S=(s+1)*v+(_-1),g=(s+1)*v+_,w=(s+1)*(v-1)+_;m.push(A,S,w),m.push(S,g,w)}}function M(){for(let v=0;v<=t;v++)for(let _=0;_<=s;_++)c.x=v/t,c.y=_/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Vl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function tr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Nf(s))s.isRenderTargetTexture?(pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Nf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function kn(n){let e={};for(let t=0;t<n.length;t++){let i=tr(n[t]);for(let s in i)e[s]=i[s]}return e}function Nf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Hm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}var hs={clone:tr,merge:kn},km=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=km,this.fragmentShader=Gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=Hm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[i].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new sn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Et().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Yt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Br=class extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Sn=class extends vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Xl=class extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ql=class extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function xl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ys=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yl=class extends ys{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fh,endingEnd:Fh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Oh:r=e,o=2*t-i;break;case Bh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Oh:a=e,l=2*i-t;break;case Bh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(i-t)/(s-t),y=m*m,h=y*m,x=-u*h+2*u*y-u*m,M=(1+u)*h+(-1.5-2*u)*y+(-.5+u)*m+1,v=(-1-p)*h+(1.5+p)*y+.5*m,_=p*h-p*y;for(let A=0;A!==o;++A)r[A]=x*a[f+A]+M*a[c+A]+v*a[l+A]+_*a[d+A];return r}},Zl=class extends ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-t)/(s-t),d=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*f;return r}},Jl=class extends ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$l=class extends ys{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let m=(i-t)/(s-t),y=1-m;for(let h=0;h!==o;++h)r[h]=a[c+h]*y+a[l+h]*m;return r}let u=o*2,p=e-1;for(let m=0;m!==o;++m){let y=a[c+m],h=a[l+m],x=p*u+m*2,M=d[x],v=d[x+1],_=e*u+m*2,A=f[_],S=f[_+1],g=Wm(i,t,M,A,s);r[m]=Cd(g,y,v,S,h)}return r}};function Cd(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Vm(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Wm(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Cd(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Vm(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ai=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yr(t,this.TimeBufferType),this.values=yr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:yr(e.times,Array),values:yr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),xl(e.settings)&&(i.settings={inTangents:yr(e.settings.inTangents,Array),outTangents:yr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $l(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ea:t=this.InterpolantFactoryMethodDiscrete;break;case Pl:t=this.InterpolantFactoryMethodLinear;break;case Ml:t=this.InterpolantFactoryMethodSmooth;break;case Uh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return pt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return Pl;case this.InterpolantFactoryMethodSmooth:return Ml;case this.InterpolantFactoryMethodBezier:return Uh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;xl(this.settings)&&(Uf(this.settings.inTangents,e),Uf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;xl(this.settings)&&(Ff(this.settings.inTangents,e),Ff(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(_t("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(_t("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){_t("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){_t("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Lp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){_t("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ml,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,p=d+i;for(let m=0;m!==i;++m){let y=t[d+m];if(y!==t[u+m]||y!==t[p+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,xl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Uf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Ff(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=Pl;var Ms=class extends ai{constructor(e,t,i){super(e,t,i)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Ea;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends ai{constructor(e,t,i,s){super(e,t,i,s)}};Kl.prototype.ValueTypeName="color";var Ql=class extends ai{constructor(e,t,i,s){super(e,t,i,s)}};Ql.prototype.ValueTypeName="number";var jl=class extends ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let f=c+o;c!==f;c+=4)$n.slerpFlat(r,0,a,c-o,a,c,l);return r}},ja=class extends ai{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new jl(this.times,this.values,this.getValueSize(),e)}};ja.prototype.ValueTypeName="quaternion";ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends ai{constructor(e,t,i){super(e,t,i)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Ea;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends ai{constructor(e,t,i,s){super(e,t,i,s)}};ec.prototype.ValueTypeName="vector";var tc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],m=c[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Id=new tc,nc=class{constructor(e){this.manager=e!==void 0?e:Id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};nc.DEFAULT_MATERIAL_NAME="__DEFAULT";var zr=class extends Fn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bs=class extends zr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Nh=new Yt,Of=new D,Bf=new D,eo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xs,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Of.setFromMatrixPosition(e.matrixWorld),t.position.copy(Of),Bf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Nh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Nh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Tr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Nh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_l=new D,vl=new $n,wi=new D,to=class extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_l,vl,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_l,vl,wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(_l,vl,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_l,vl,wi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},gs=new D,zf=new pe,Hf=new pe,An=class extends to{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,t){return this.getViewBounds(e,zf,Hf),t.subVectors(Hf,zf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ya*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Vh=class extends eo{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0}},Qn=class extends zr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Vh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Js=class extends to{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wh=class extends eo{constructor(){super(new Js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Es=class extends zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.target=new Fn,this.shadow=new Wh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Mr=-90,Sr=1,Hr=class extends Fn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(Mr,Sr,e,t);s.layers=this.layers,this.add(s);let r=new An(Mr,Sr,e,t);r.layers=this.layers,this.add(r);let a=new An(Mr,Sr,e,t);a.layers=this.layers,this.add(a);let o=new An(Mr,Sr,e,t);o.layers=this.layers,this.add(o);let l=new An(Mr,Sr,e,t);l.layers=this.layers,this.add(l);let c=new An(Mr,Sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Tr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let h=!1;e.isWebGLRenderer===!0?h=e.state.buffers.depth.getReversed():h=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,u,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ic=class extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},no=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Xm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Xm(){this._document.hidden===!1&&this.reset()}var xu="\\[\\]\\.:\\/",qm=new RegExp("["+xu+"]","g"),_u="[^"+xu+"]",Ym="[^"+xu.replace("\\.","")+"]",Zm=/((?:WC+[\/:])*)/.source.replace("WC",_u),Jm=/(WCOD+)?/.source.replace("WCOD",Ym),$m=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_u),Km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_u),Qm=new RegExp("^"+Zm+Jm+$m+Km+"$"),jm=["material","materials","bones","map"],yl=["__proto__","constructor","prototype"],Xh=class{constructor(e,t,i){let s=i||cn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},cn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qm,"")}static parseTrackName(e){let t=Qm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);jm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(yl.includes(i)||yl.includes(t.objectIndex)||yl.includes(s)||yl.includes(r)){_t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){_t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){_t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){_t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){_t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){_t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;_t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){_t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cn.Composite=Xh;cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};cn.prototype.GetterByBindingType=[cn.prototype._getValue_direct,cn.prototype._getValue_array,cn.prototype._getValue_arrayElement,cn.prototype._getValue_toArray];cn.prototype.SetterByBindingTypeAndVersioning=[[cn.prototype._setValue_direct,cn.prototype._setValue_direct_setNeedsUpdate,cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_array,cn.prototype._setValue_array_setNeedsUpdate,cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_arrayElement,cn.prototype._setValue_arrayElement_setNeedsUpdate,cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_fromArray,cn.prototype._setValue_fromArray_setNeedsUpdate,cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yy=new Float32Array(1);var qh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function vu(n,e,t,i){let s=e0(i);switch(t){case ru:return n*e;case lc:return n*e/s.components*s.byteLength;case cc:return n*e/s.components*s.byteLength;case As:return n*e*2/s.components*s.byteLength;case hc:return n*e*2/s.components*s.byteLength;case au:return n*e*3/s.components*s.byteLength;case bi:return n*e*4/s.components*s.byteLength;case uc:return n*e*4/s.components*s.byteLength;case uo:case fo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case po:case mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dc:case mc:return Math.max(n,16)*Math.max(e,8)/4;case fc:case pc:return Math.max(n,8)*Math.max(e,8)/2;case gc:case xc:case vc:case yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _c:case go:case Mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case wc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Nc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Uc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Fc:case Oc:case Bc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case zc:case Hc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case xo:case kc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function e0(n){switch(n){case jn:case tu:return{byteLength:1,components:1};case Vr:case nu:case bn:return{byteLength:2,components:1};case ac:case oc:return{byteLength:2,components:4};case Si:case rc:case qn:return{byteLength:4,components:1};case iu:case su:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Qd(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function r0(n){let e=new WeakMap;function t(l,c){let f=l.array,d=l.usage,u=f.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,f,d),l.onUploadCallback();let m;if(f instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)m=n.HALF_FLOAT;else if(f instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=n.SHORT;else if(f instanceof Uint32Array)m=n.UNSIGNED_INT;else if(f instanceof Int32Array)m=n.INT;else if(f instanceof Int8Array)m=n.BYTE;else if(f instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,f){let d=c.array,u=c.updateRanges;if(n.bindBuffer(f,l),u.length===0)n.bufferSubData(f,0,d);else{u.sort(s);let p=0;for(let m=1;m<u.length;m++){let y=u[p],h=u[m];h.start<=y.start+y.count+1?y.count=Math.max(y.count,h.start+h.count-y.start):(++p,u[p]=h)}u.length=p+1;for(let m=0,y=u.length;m<y;m++){let h=u[m];n.bufferSubData(f,h.start*d.BYTES_PER_ELEMENT,d,h.start,h.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var a0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o0=`#ifdef USE_ALPHAHASH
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
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f0=`#ifdef USE_AOMAP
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
#endif`,d0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p0=`#ifdef USE_BATCHING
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
#endif`,m0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,v0=`#ifdef USE_IRIDESCENCE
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
#endif`,y0=`#ifdef USE_BUMPMAP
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,C0=`#define PI 3.141592653589793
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
} // validated`,I0=`vec3 transformedNormal = objectNormal;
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
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U0="gl_FragColor = linearToOutputTexel( gl_FragColor );",F0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,V0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q0=`#ifdef USE_GRADIENTMAP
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
}`,Y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,K0=`#ifdef USE_ANISOTROPY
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
#endif`,Q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ng=`PhysicalMaterial material;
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
#endif`,ig=`uniform sampler2D dfgLUT;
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
}`,sg=`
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
#endif`,rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,og=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mg=`#if defined( USE_POINTS_UV )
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
#endif`,gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vg=`#if defined( USE_MORPHCOLORS )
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
#endif`,yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`#ifdef USE_MORPHTARGETS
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
#endif`,Sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rg=`#ifdef USE_NORMALMAP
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
#endif`,Cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ng=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wg=`float getShadowMask() {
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
}`,Xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,Yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,Jg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ax=`uniform sampler2D t2D;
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`uniform float backgroundBlurriness;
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`#include <common>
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
}`,fx=`#if DEPTH_PACKING == 3200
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
}`,dx=`#define DISTANCE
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
}`,px=`#define DISTANCE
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`uniform float scale;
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
}`,_x=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,yx=`uniform vec3 diffuse;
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
}`,Mx=`#define LAMBERT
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
}`,Sx=`#define LAMBERT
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
}`,bx=`#define MATCAP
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
}`,Ex=`#define MATCAP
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
}`,Tx=`#define NORMAL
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
}`,wx=`#define NORMAL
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
}`,Ax=`#define PHONG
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
}`,Rx=`#define PHONG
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
}`,Cx=`#define STANDARD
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
}`,Ix=`#define STANDARD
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
}`,Px=`#define TOON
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
}`,Lx=`#define TOON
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
}`,Dx=`uniform float size;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Ux=`#include <common>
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
}`,Fx=`uniform vec3 color;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,Pt={alphahash_fragment:a0,alphahash_pars_fragment:o0,alphamap_fragment:l0,alphamap_pars_fragment:c0,alphatest_fragment:h0,alphatest_pars_fragment:u0,aomap_fragment:f0,aomap_pars_fragment:d0,batching_pars_vertex:p0,batching_vertex:m0,begin_vertex:g0,beginnormal_vertex:x0,bsdfs:_0,iridescence_fragment:v0,bumpmap_pars_fragment:y0,clipping_planes_fragment:M0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:b0,clipping_planes_vertex:E0,color_fragment:T0,color_pars_fragment:w0,color_pars_vertex:A0,color_vertex:R0,common:C0,defaultnormal_vertex:I0,displacementmap_pars_vertex:P0,displacementmap_vertex:L0,emissivemap_fragment:D0,emissivemap_pars_fragment:N0,colorspace_fragment:U0,colorspace_pars_fragment:F0,envmap_fragment:O0,envmap_common_pars_fragment:B0,envmap_pars_fragment:z0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:K0,envmap_vertex:k0,fog_vertex:G0,fog_pars_vertex:V0,fog_fragment:W0,fog_pars_fragment:X0,gradientmap_pars_fragment:q0,lightmap_pars_fragment:Y0,lights_lambert_fragment:Z0,lights_lambert_pars_fragment:J0,lights_pars_begin:$0,lights_toon_fragment:Q0,lights_toon_pars_fragment:j0,lights_phong_fragment:eg,lights_phong_pars_fragment:tg,lights_physical_fragment:ng,lights_physical_pars_fragment:ig,lights_fragment_begin:sg,lights_fragment_maps:rg,lights_fragment_end:ag,lightprobes_pars_fragment:og,logdepthbuf_fragment:lg,logdepthbuf_pars_fragment:cg,logdepthbuf_pars_vertex:hg,logdepthbuf_vertex:ug,map_fragment:fg,map_pars_fragment:dg,map_particle_fragment:pg,map_particle_pars_fragment:mg,metalnessmap_fragment:gg,metalnessmap_pars_fragment:xg,morphinstance_vertex:_g,morphcolor_vertex:vg,morphnormal_vertex:yg,morphtarget_pars_vertex:Mg,morphtarget_vertex:Sg,normal_fragment_begin:bg,normal_fragment_maps:Eg,normal_pars_fragment:Tg,normal_pars_vertex:wg,normal_vertex:Ag,normalmap_pars_fragment:Rg,clearcoat_normal_fragment_begin:Cg,clearcoat_normal_fragment_maps:Ig,clearcoat_pars_fragment:Pg,iridescence_pars_fragment:Lg,opaque_fragment:Dg,packing:Ng,premultiplied_alpha_fragment:Ug,project_vertex:Fg,dithering_fragment:Og,dithering_pars_fragment:Bg,roughnessmap_fragment:zg,roughnessmap_pars_fragment:Hg,shadowmap_pars_fragment:kg,shadowmap_pars_vertex:Gg,shadowmap_vertex:Vg,shadowmask_pars_fragment:Wg,skinbase_vertex:Xg,skinning_pars_vertex:qg,skinning_vertex:Yg,skinnormal_vertex:Zg,specularmap_fragment:Jg,specularmap_pars_fragment:$g,tonemapping_fragment:Kg,tonemapping_pars_fragment:Qg,transmission_fragment:jg,transmission_pars_fragment:ex,uv_pars_fragment:tx,uv_pars_vertex:nx,uv_vertex:ix,worldpos_vertex:sx,background_vert:rx,background_frag:ax,backgroundCube_vert:ox,backgroundCube_frag:lx,cube_vert:cx,cube_frag:hx,depth_vert:ux,depth_frag:fx,distance_vert:dx,distance_frag:px,equirect_vert:mx,equirect_frag:gx,linedashed_vert:xx,linedashed_frag:_x,meshbasic_vert:vx,meshbasic_frag:yx,meshlambert_vert:Mx,meshlambert_frag:Sx,meshmatcap_vert:bx,meshmatcap_frag:Ex,meshnormal_vert:Tx,meshnormal_frag:wx,meshphong_vert:Ax,meshphong_frag:Rx,meshphysical_vert:Cx,meshphysical_frag:Ix,meshtoon_vert:Px,meshtoon_frag:Lx,points_vert:Dx,points_frag:Nx,shadow_vert:Ux,shadow_frag:Fx,sprite_vert:Ox,sprite_frag:Bx},Mo=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ba(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pn(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:as});r.uniforms.tEquirect.value=t;let a=new st(s,r),o=t.minFilter;return t.minFilter===js&&(t.minFilter=Wn),new Hr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Yc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Hr(1,10,null),this._boxMesh=new st(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===os||e.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zc(n,e,t){return new Mo(n,{minFilter:js,generateMipmaps:e,type:bn,colorSpace:Ta,depthBuffer:t})}function qr(n,e,t){return new an({name:n,uniforms:e,vertexShader:Pt.cube_vert,fragmentShader:t,side:Ln,blending:as,depthTest:!1,depthWrite:!1})}function Pd(n){return qr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ld(n){return qr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var zx=256,Dd=256,Hx=512,Su=class{constructor(e){this._cubeMapGenerator=new Yc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(_o(6/r),16),zx),o=Math.min(2*a,Dd),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Zc(a,!1,!1),i.texture.minFilter=Wn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=kx());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===os||e.mapping===ws?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(_o(s),Dd),Hx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function kx(){return qr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ze={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},envMapRotation:{value:new Et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},Bi={basic:{uniforms:kn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:kn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:kn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:kn([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:kn([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:kn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:kn([Ze.points,Ze.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:kn([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:kn([Ze.common,Ze.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:kn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:kn([Ze.sprite,Ze.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Et}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distance:{uniforms:kn([Ze.common,Ze.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distance_vert,fragmentShader:Pt.distance_frag},shadow:{uniforms:kn([Ze.lights,Ze.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};Bi.physical={uniforms:kn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};var Xc={r:0,b:0,g:0},Gx=new Yt,jd=new Et;jd.set(-1,0,0,0,1,0,0,0,1);function Vx(n,e,t,i,s,r){let a=new Ye(0),o=s===!0?0:1,l,c,f=null,d=0,u=null,p=new WeakMap,m=null;function y(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let g=S.mapping;(g===os||g===ws||g===co||g===ho)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=h(A):S=e.get(S)}return S}function h(A){let S=A.background,g=p.get(A);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(A,g));let w=A.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==w){let L=S.image;if(!(L&&(S.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;m===null&&(m=new Su(n)),g.renderTarget=m.fromTexture(S,w,g.renderTarget),g.texture!==S&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),S.addEventListener("dispose",g.onTextureDispose),g.texture=S),g.version=S.pmremVersion,g.blurriness=w}return g.renderTarget.texture}function x(A){let S=!1,g=y(A);g===null?v(a,o):g&&g.isColor&&(v(g,1),S=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(A,S){let g=y(S);g&&g.isCubeTexture?(c===void 0&&(c=new st(new Pn(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:tr(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Gx.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jd),c.material.toneMapped=Nt.getTransfer(g.colorSpace)!==$t,(f!==g||d!==g.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=g,d=g.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new st(new Qt(2,2),new an({name:"BackgroundMaterial",uniforms:tr(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Nt.getTransfer(g.colorSpace)!==$t,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||d!==g.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=g,d=g.version,u=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function v(A,S){A.getRGB(Xc,gu(n)),t.buffers.color.setClear(Xc.r,Xc.g,Xc.b,S,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,v(a,o)},render:x,addToRenderList:M,dispose:_}}function Wx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(O,V,z,q,Q){let se=!1,K=d(O,q,z,V);r!==K&&(r=K,c(r.object)),se=p(O,q,z,Q),se&&m(O,q,z,Q),Q!==null&&e.update(Q,n.ELEMENT_ARRAY_BUFFER),(se||a)&&(a=!1,_(O,V,z,q),Q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function f(O){return n.deleteVertexArray(O)}function d(O,V,z,q){let Q=q.wireframe===!0,se=i[V.id];se===void 0&&(se={},i[V.id]=se);let K=O.isInstancedMesh===!0?O.id:0,fe=se[K];fe===void 0&&(fe={},se[K]=fe);let ie=fe[z.id];ie===void 0&&(ie={},fe[z.id]=ie);let de=ie[Q];return de===void 0&&(de=u(l()),ie[Q]=de),de}function u(O){let V=[],z=[],q=[];for(let Q=0;Q<t;Q++)V[Q]=0,z[Q]=0,q[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:z,attributeDivisors:q,object:O,attributes:{},index:null}}function p(O,V,z,q){let Q=r.attributes,se=V.attributes,K=0,fe=z.getAttributes();for(let ie in fe)if(fe[ie].location>=0){let Ie=Q[ie],We=se[ie];if(We===void 0&&(ie==="instanceMatrix"&&O.instanceMatrix&&(We=O.instanceMatrix),ie==="instanceColor"&&O.instanceColor&&(We=O.instanceColor)),Ie===void 0||Ie.attribute!==We||We&&Ie.data!==We.data)return!0;K++}return r.attributesNum!==K||r.index!==q}function m(O,V,z,q){let Q={},se=V.attributes,K=0,fe=z.getAttributes();for(let ie in fe)if(fe[ie].location>=0){let Ie=se[ie];Ie===void 0&&(ie==="instanceMatrix"&&O.instanceMatrix&&(Ie=O.instanceMatrix),ie==="instanceColor"&&O.instanceColor&&(Ie=O.instanceColor));let We={};We.attribute=Ie,Ie&&Ie.data&&(We.data=Ie.data),Q[ie]=We,K++}r.attributes=Q,r.attributesNum=K,r.index=q}function y(){let O=r.newAttributes;for(let V=0,z=O.length;V<z;V++)O[V]=0}function h(O){x(O,0)}function x(O,V){let z=r.newAttributes,q=r.enabledAttributes,Q=r.attributeDivisors;z[O]=1,q[O]===0&&(n.enableVertexAttribArray(O),q[O]=1),Q[O]!==V&&(n.vertexAttribDivisor(O,V),Q[O]=V)}function M(){let O=r.newAttributes,V=r.enabledAttributes;for(let z=0,q=V.length;z<q;z++)V[z]!==O[z]&&(n.disableVertexAttribArray(z),V[z]=0)}function v(O,V,z,q,Q,se,K){K===!0?n.vertexAttribIPointer(O,V,z,Q,se):n.vertexAttribPointer(O,V,z,q,Q,se)}function _(O,V,z,q){y();let Q=q.attributes,se=z.getAttributes(),K=V.defaultAttributeValues;for(let fe in se){let ie=se[fe];if(ie.location>=0){let de=Q[fe];if(de===void 0&&(fe==="instanceMatrix"&&O.instanceMatrix&&(de=O.instanceMatrix),fe==="instanceColor"&&O.instanceColor&&(de=O.instanceColor)),de!==void 0){let Ie=de.normalized,We=de.itemSize,yt=e.get(de);if(yt===void 0)continue;let ne=yt.buffer,Ue=yt.type,He=yt.bytesPerElement,ot=Ue===n.INT||Ue===n.UNSIGNED_INT||de.gpuType===rc;if(de.isInterleavedBufferAttribute){let _e=de.data,ve=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Wt=de.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let ge=0;ge<ie.locationSize;ge++)x(ie.location+ge,_e.meshPerAttribute);O.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let ge=0;ge<ie.locationSize;ge++)h(ie.location+ge);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let ge=0;ge<ie.locationSize;ge++)v(ie.location+ge,We/ie.locationSize,Ue,Ie,ve*He,(Wt+We/ie.locationSize*ge)*He,ot)}else{if(de.isInstancedBufferAttribute){for(let _e=0;_e<ie.locationSize;_e++)x(ie.location+_e,de.meshPerAttribute);O.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let _e=0;_e<ie.locationSize;_e++)h(ie.location+_e);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let _e=0;_e<ie.locationSize;_e++)v(ie.location+_e,We/ie.locationSize,Ue,Ie,We*He,We/ie.locationSize*_e*He,ot)}}else if(K!==void 0){let Ie=K[fe];if(Ie!==void 0)switch(Ie.length){case 2:n.vertexAttrib2fv(ie.location,Ie);break;case 3:n.vertexAttrib3fv(ie.location,Ie);break;case 4:n.vertexAttrib4fv(ie.location,Ie);break;default:n.vertexAttrib1fv(ie.location,Ie)}}}}M()}function A(){L();for(let O in i){let V=i[O];for(let z in V){let q=V[z];for(let Q in q){let se=q[Q];for(let K in se)f(se[K].object),delete se[K];delete q[Q]}}delete i[O]}}function S(O){if(i[O.id]===void 0)return;let V=i[O.id];for(let z in V){let q=V[z];for(let Q in q){let se=q[Q];for(let K in se)f(se[K].object),delete se[K];delete q[Q]}}delete i[O.id]}function g(O){for(let V in i){let z=i[V];for(let q in z){let Q=z[q];if(Q[O.id]===void 0)continue;let se=Q[O.id];for(let K in se)f(se[K].object),delete se[K];delete Q[O.id]}}}function w(O){for(let V in i){let z=i[V],q=O.isInstancedMesh===!0?O.id:0,Q=z[q];if(Q!==void 0){for(let se in Q){let K=Q[se];for(let fe in K)f(K[fe].object),delete K[fe];delete Q[se]}delete z[q],Object.keys(z).length===0&&delete i[V]}}}function L(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:h,disableUnusedAttributes:M}}function Xx(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),t.update(c,i,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let p=0;p<f;p++)u+=c[p];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function qx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==bi&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let w=g===bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==jn&&g!==qn&&!w&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(pt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),h=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:h,maxAttributes:x,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,maxSamples:A,samples:S}}function Yx(n){let e=this,t=null,i=0,s=!1,r=!1,a=new _i,o=new Et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,p){let m=d.clippingPlanes,y=d.clipIntersection,h=d.clipShadows,x=n.get(d);if(!s||m===null||m.length===0||r&&!h)r?f(null):c();else{let M=r?0:i,v=M*4,_=x.clippingState||null;l.value=_,_=f(m,u,v,p);for(let A=0;A!==v;++A)_[A]=t[A];x.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,u,p,m){let y=d!==null?d.length:0,h=null;if(y!==0){if(h=l.value,m!==!0||h===null){let x=p+y*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(h===null||h.length<x)&&(h=new Float32Array(x));for(let v=0,_=p;v!==y;++v,_+=4)a.copy(d[v]).applyMatrix4(M,o),a.normal.toArray(h,_),h[_+3]=a.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,h}}var Nd=256,Zx=3,Jx=20,ep=256,tp=16,$x=3,Kx=new D,Qx=new Ye,Xr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Kx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Qx));let h=new Hr(i,s,f);return h.position.copy(o),h.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=m,e.background=y,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Nd,_o(e))}_fromTexture(e,t){e.mapping===os||e.mapping===ws?this._setSize(e.image.length===0?Nd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Zc(e,!1,!1),i=Math.log2(e)-Zx;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Zc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=jx(),this._integrationMaterial=e_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/tp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-$x)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ep*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=t_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function jx(){return qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ep}u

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
	`)}function e_(){return qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tp}},`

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
	`)}function t_(){return qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jx}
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
	`)}function n_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===co||p===ho)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let y=new Mo(m.height);return y.fromEquirectangularTexture(n,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===co||p===ho,y=p===os||p===ws;if(m||y){let h=t.get(u),x=h!==void 0?h.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return i===null&&(i=new Xr(n)),h=m?i.fromEquirectangular(u,h):i.fromCubemap(u,h),h.texture.pmremVersion=u.pmremVersion,t.set(u,h),h.texture;if(h!==void 0)return h.texture;{let M=u.image;return m&&M&&M.height>0||y&&M&&l(M)?(i===null&&(i=new Xr(n)),h=m?i.fromEquirectangular(u):i.fromCubemap(u),h.texture.pmremVersion=u.pmremVersion,t.set(u,h),u.addEventListener("dispose",f),h.texture):null}}}return u}function o(u,p){return p===co?u.mapping=os:p===ho&&(u.mapping=ws),u}function l(u){let p=0,m=6;for(let y=0;y<m;y++)u[y]!==void 0&&p++;return p===m}function c(u){let p=u.target;p.removeEventListener("dispose",c);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function i_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ri("WebGLRenderer: "+i+" extension not supported."),s}}}function s_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let h in m.attributes)e.remove(m.attributes[h]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function f(m){let y=m.attributes;for(let h in y)e.update(y[h],n.ARRAY_BUFFER)}function d(m){let y=m.index,h=m.attributes.position,x=0;if(h===void 0)return;let M=y!==null?y.count:h.count-1,v=h.count>=65535?Xs:Ws,_=new v(Math.ceil(M/3)*6,1),A=_.array;if(y!==null){let g=y.array;x=y.version;for(let w=0,L=0;w<M;w+=3){let R=g[w+0],O=g[w+1],V=g[w+2];A[L++]=R,A[L++]=O,A[L++]=O,A[L++]=V,A[L++]=V,A[L++]=R}}else{x=h.version;for(let g=0,w=0;g<M;g+=3){let L=g+0,R=g+1,O=g+2;A[w++]=L,A[w++]=R,A[w++]=R,A[w++]=O,A[w++]=O,A[w++]=L}}_.version=x;let S=r.get(m);S&&e.remove(S),r.set(m,_)}function u(m){let y=r.get(m);if(y){let h=m.index;h!==null&&y.version<h.version&&d(m)}else d(m);return r.get(m)}function p(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:f,getWireframeAttribute:u,dispose:p}}function r_(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function c(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*a,p),t.update(u,i,p))}function f(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let y=0;for(let h=0;h<p;h++)y+=u[h];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function a_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:_t("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function o_(n,e,t){let i=new WeakMap,s=new sn;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==d){let L=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],v=0;p===!0&&(v=1),m===!0&&(v=2),y===!0&&(v=3);let _=o.attributes.position.count*v,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*A*4*d),g=new Ca(S,_,A,d);g.type=qn,g.needsUpdate=!0;let w=v*4;for(let R=0;R<d;R++){let O=h[R],V=x[R],z=M[R],q=_*A*4*R;for(let Q=0;Q<O.count;Q++){let se=Q*w;p===!0&&(s.fromBufferAttribute(O,Q),S[q+se+0]=s.x,S[q+se+1]=s.y,S[q+se+2]=s.z,S[q+se+3]=0),m===!0&&(s.fromBufferAttribute(V,Q),S[q+se+4]=s.x,S[q+se+5]=s.y,S[q+se+6]=s.z,S[q+se+7]=0),y===!0&&(s.fromBufferAttribute(z,Q),S[q+se+8]=s.x,S[q+se+9]=s.y,S[q+se+10]=s.z,S[q+se+11]=z.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new pe(_,A)},i.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function l_(n,e,t,i,s){let r=new WeakMap;function a(c){let f=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==f&&(e.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return u}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var c_={[io]:"LINEAR_TONE_MAPPING",[so]:"REINHARD_TONE_MAPPING",[ro]:"CINEON_TONE_MAPPING",[ao]:"ACES_FILMIC_TONE_MAPPING",[lo]:"AGX_TONE_MAPPING",[Qs]:"NEUTRAL_TONE_MAPPING",[oo]:"CUSTOM_TONE_MAPPING"};function h_(n,e,t,i,s,r){let a=new _n(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Ht;f.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new mt([0,2,0,0,2,0],2));let d=new Br({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new st(f,d),p=new Js(-1,1,1,-1,0,1),m=null,y=null,h=!1,x,M=null,v=[],_=!1,A=performance.now();this.setSize=function(S,g){a.setSize(S,g),o!==null&&o.setSize(S,g),l!==null&&l.setSize(S,g);for(let w=0;w<v.length;w++){let L=v[w];L.setSize&&L.setSize(S,g)}},this.setEffects=function(S){v=S,_=v.length>0&&v[0].isRenderPass===!0;let g=a.width,w=a.height;v.length>0&&o===null&&(o=new _n(g,w,{type:bn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(g,w,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&v.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new is(g,w),r===!0&&(c.format=Fi,c.type=er)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<v.length;R++){let O=v[R];O.setSize&&O.setSize(g,w),L&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(S,g){if(h||S.toneMapping===Ui&&v.length===0)return!1;if(M=g,g!==null){let w=g.width,L=g.height;(a.width!==w||a.height!==L)&&this.setSize(w,L)}return _===!1&&S.setRenderTarget(a),x=S.toneMapping,S.toneMapping=Ui,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=x,h=!0;let g=performance.now(),w=(g-A)/1e3;A=g;let L=a,R=o;for(let O=0;O<v.length;O++){let V=v[O];V.enabled!==!1&&(V.render(S,R,L,w),V.needsSwap!==!1&&(L=R,R=R===o?l:o))}if(m!==S.outputColorSpace||y!==S.toneMapping){m=S.outputColorSpace,y=S.toneMapping,d.defines={},Nt.getTransfer(m)===$t&&(d.defines.SRGB_TRANSFER="");let O=c_[y];O&&(d.defines[O]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,S.setRenderTarget(M),S.render(u,p),M=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),d.dispose()}}var np=new Mn,ip=new is(1,1),sp=new za(1),rp=new Ca,ap=new Nl,op=new Ba,Ud=[],Fd=[],Od=new Float32Array(16),Bd=new Float32Array(9),zd=new Float32Array(4);function Yr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Ud[s];if(r===void 0&&(r=new Float32Array(s),Ud[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function In(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function $c(n,e){let t=Fd[e];t===void 0&&(t=new Int32Array(e),Fd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function u_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function f_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;n.uniform2fv(this.addr,e),In(t,e)}}function d_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Cn(t,e))return;n.uniform3fv(this.addr,e),In(t,e)}}function p_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;n.uniform4fv(this.addr,e),In(t,e)}}function m_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,i))return;zd.set(i),n.uniformMatrix2fv(this.addr,!1,zd),In(t,i)}}function g_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,i))return;Bd.set(i),n.uniformMatrix3fv(this.addr,!1,Bd),In(t,i)}}function x_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,i))return;Od.set(i),n.uniformMatrix4fv(this.addr,!1,Od),In(t,i)}}function __(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function v_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;n.uniform2iv(this.addr,e),In(t,e)}}function y_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;n.uniform3iv(this.addr,e),In(t,e)}}function M_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;n.uniform4iv(this.addr,e),In(t,e)}}function S_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function b_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;n.uniform2uiv(this.addr,e),In(t,e)}}function E_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;n.uniform3uiv(this.addr,e),In(t,e)}}function T_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;n.uniform4uiv(this.addr,e),In(t,e)}}function Kc(n){return n.version===0&&(n.compareFunction=cu,n.needsUpdate=!0),n}function w_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Kc(ip):r=np,t.setTexture2D(e||r,s)}function A_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ap,s)}function R_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Kc(sp):r=op,t.setTextureCube(e||r,s)}function C_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||rp,s)}function I_(n){switch(n){case 5126:return u_;case 35664:return f_;case 35665:return d_;case 35666:return p_;case 35674:return m_;case 35675:return g_;case 35676:return x_;case 5124:case 35670:return __;case 35667:case 35671:return v_;case 35668:case 35672:return y_;case 35669:case 35673:return M_;case 5125:return S_;case 36294:return b_;case 36295:return E_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return w_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return C_}}function P_(n,e){n.uniform1fv(this.addr,e)}function L_(n,e){let t=Yr(e,this.size,2);n.uniform2fv(this.addr,t)}function D_(n,e){let t=Yr(e,this.size,3);n.uniform3fv(this.addr,t)}function N_(n,e){let t=Yr(e,this.size,4);n.uniform4fv(this.addr,t)}function U_(n,e){let t=Yr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function F_(n,e){let t=Yr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function O_(n,e){let t=Yr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function B_(n,e){n.uniform1iv(this.addr,e)}function z_(n,e){n.uniform2iv(this.addr,e)}function H_(n,e){n.uniform3iv(this.addr,e)}function k_(n,e){n.uniform4iv(this.addr,e)}function G_(n,e){n.uniform1uiv(this.addr,e)}function V_(n,e){n.uniform2uiv(this.addr,e)}function W_(n,e){n.uniform3uiv(this.addr,e)}function X_(n,e){n.uniform4uiv(this.addr,e)}function q_(n,e,t){let i=this.cache,s=e.length,r=$c(t,s);Cn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Kc(ip):a=np;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Y_(n,e,t){let i=this.cache,s=e.length,r=$c(t,s);Cn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ap,r[a])}function Z_(n,e,t){let i=this.cache,s=e.length,r=$c(t,s);Cn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Kc(sp):a=op;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function J_(n,e,t){let i=this.cache,s=e.length,r=$c(t,s);Cn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||rp,r[a])}function $_(n){switch(n){case 5126:return P_;case 35664:return L_;case 35665:return D_;case 35666:return N_;case 35674:return U_;case 35675:return F_;case 35676:return O_;case 5124:case 35670:return B_;case 35667:case 35671:return z_;case 35668:case 35672:return H_;case 35669:case 35673:return k_;case 5125:return G_;case 36294:return V_;case 36295:return W_;case 36296:return X_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return J_}}var bu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=I_(t.type)}},Eu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$_(t.type)}},Tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},yu=/(\w+)(\])?(\[|\.)?/g;function Hd(n,e){n.seq.push(e),n.map[e.id]=e}function K_(n,e,t){let i=n.name,s=i.length;for(yu.lastIndex=0;;){let r=yu.exec(i),a=yu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Hd(t,c===void 0?new bu(o,n,e):new Eu(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Tu(o),Hd(t,d)),t=d}}}var Wr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);K_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function kd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Q_=37297,j_=0;function ev(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Gd=new Et;function tv(n){Nt._getMatrix(Gd,Nt.workingColorSpace,n);let e=`mat3( ${Gd.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(n)){case wa:return[e,"LinearTransferOETF"];case $t:return[e,"sRGBTransferOETF"];default:return pt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Vd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ev(n.getShaderSource(e),o)}else return r}function nv(n,e){let t=tv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var iv={[io]:"Linear",[so]:"Reinhard",[ro]:"Cineon",[ao]:"ACESFilmic",[lo]:"AgX",[Qs]:"Neutral",[oo]:"Custom"};function sv(n,e){let t=iv[e];return t===void 0?(pt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qc=new D;function rv(){Nt.getLuminanceCoefficients(qc);let n=qc.x.toFixed(4),e=qc.y.toFixed(4),t=qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function av(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function ov(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function lv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function yo(n){return n!==""}function Wd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function wu(n){return n.replace(cv,hv)}function hv(n,e){let t=Pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wu(t)}var uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qd(n){return n.replace(uv,fv)}function fv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var dv={[$s]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function pv(n){return dv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mv={[ws]:"ENVMAP_MODE_REFRACTION"};function gv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":mv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xv={[Qh]:"ENVMAP_BLENDING_MULTIPLY",[ld]:"ENVMAP_BLENDING_MIX",[cd]:"ENVMAP_BLENDING_ADD"};function _v(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":xv[n.combine]||"ENVMAP_BLENDING_NONE"}function vv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=pv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=gv(t),d=_v(t),u=av(t),p=ov(r),m=s.createProgram(),y,h,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(yo).join(`
`),y.length>0&&(y+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(yo).join(`
`),h.length>0&&(h+=`
`)):(y=[Yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),h=[Yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?Pt.tonemapping_pars_fragment:"",t.toneMapping!==Ui?sv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,nv("linearToOutputTexel",t.outputColorSpace),rv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yo).join(`
`)),a=wu(a),a=Wd(a,t),a=Xd(a,t),o=wu(o),o=Wd(o,t),o=Xd(o,t),a=qd(a),o=qd(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,h=["#define varying in",t.glslVersion===uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let M=x+y+a,v=x+h+o,_=kd(s,s.VERTEX_SHADER,M),A=kd(s,s.FRAGMENT_SHADER,v);s.attachShader(m,_),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(R){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(m)||"",V=s.getShaderInfoLog(_)||"",z=s.getShaderInfoLog(A)||"",q=O.trim(),Q=V.trim(),se=z.trim(),K=!0,fe=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,_,A);else{let ie=Vd(s,_,"vertex"),de=Vd(s,A,"fragment");_t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+q+`
`+ie+`
`+de)}else q!==""?pt("WebGLProgram: Program Info Log:",q):(Q===""||se==="")&&(fe=!1);fe&&(R.diagnostics={runnable:K,programLog:q,vertexShader:{log:Q,prefix:y},fragmentShader:{log:se,prefix:h}})}s.deleteShader(_),s.deleteShader(A),g=new Wr(s,m),w=lv(s,m)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,Q_)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=j_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=A,this}var yv=0,Au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ru(e),t.set(e,i)),i}},Ru=class{constructor(e){this.id=yv++,this.code=e,this.usedTimes=0}};function Mv(n){return n===As||n===go||n===xo}function Sv(n,e,t,i,s,r){let a=new Ia,o=new Au,l=new Set,c=[],f=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,w,L,R,O,V){let z=R.fog,q=O.geometry,Q=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,se=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,K=e.get(g.envMap||Q,se),fe=u[g.type],ie=i.precision;g.precision!==null&&(ie=i.getMaxPrecision(g.precision),ie!==g.precision&&pt("WebGLProgram.getParameters:",g.precision,"not supported, using",ie,"instead."));let de=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ie=de!==void 0?de.length:0,We=0;q.morphAttributes.position!==void 0&&(We=1),q.morphAttributes.normal!==void 0&&(We=2),q.morphAttributes.color!==void 0&&(We=3);let yt,ne,Ue,He;if(fe){let Ve=Bi[fe];yt=Ve.vertexShader,ne=Ve.fragmentShader}else{yt=g.vertexShader,ne=g.fragmentShader;let Ve=o.getVertexShaderStage(g),St=o.getFragmentShaderStage(g);o.update(g,Ve,St),Ue=Ve.id,He=St.id}let ot=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),ve=O.isInstancedMesh===!0,Wt=O.isBatchedMesh===!0,ge=!!g.map,Je=!!g.matcap,Mt=!!K,ce=Mt&&K.isPMREMTexture===!0,Ee=!!g.aoMap,be=!!g.lightMap,Xe=!!g.bumpMap&&g.wireframe===!1,De=!!g.normalMap,Tt=!!g.displacementMap,ct=!!g.emissiveMap,Lt=!!g.metalnessMap,Ut=!!g.roughnessMap,zt=g.anisotropy>0,k=g.clearcoat>0,nn=g.diffuseRoughness>0,Ct=g.dispersion>0,ft=g.retroreflectivity>0,me=g.iridescence>0,gt=g.sheen>0,et=g.transmission>0,lt=zt&&!!g.anisotropyMap,C=k&&!!g.clearcoatMap,E=k&&!!g.clearcoatNormalMap,J=k&&!!g.clearcoatRoughnessMap,ye=nn&&!!g.diffuseRoughnessMap,he=me&&!!g.iridescenceMap,Pe=me&&!!g.iridescenceThicknessMap,Fe=gt&&!!g.sheenColorMap,oe=gt&&!!g.sheenRoughnessMap,le=!!g.specularMap,Ne=!!g.specularColorMap,Qe=!!g.specularIntensityMap,N=et&&!!g.transmissionMap,re=et&&!!g.thicknessMap,xe=!!g.gradientMap,Re=!!g.alphaMap,Oe=g.alphaTest>0,ke=!!g.alphaHash,rt=!!g.extensions,Se=Ui;g.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Se=n.toneMapping);let At=ce?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,it={shaderID:fe,shaderType:g.type,shaderName:g.name,vertexShader:yt,fragmentShader:ne,defines:g.defines,customVertexShaderID:Ue,customFragmentShaderID:He,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:ie,batching:Wt,batchingColor:Wt&&O._colorsTexture!==null,instancing:ve,instancingColor:ve&&O.instanceColor!==null,instancingMorph:ve&&O.morphTexture!==null,outputColorSpace:ot===null?n.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Nt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ge,matcap:Je,envMap:Mt,envMapMode:Mt&&K.mapping,envMapPMREM:ce,envMapMaxLod:ce?At.length-1:null,envMapSize:ce?At[0].width:null,aoMap:Ee,lightMap:be,bumpMap:Xe,normalMap:De,displacementMap:Tt,emissiveMap:ct,normalMapObjectSpace:De&&g.normalMapType===fd,normalMapTangentSpace:De&&g.normalMapType===Gc,packedNormalMap:De&&g.normalMapType===Gc&&Mv(g.normalMap.format),metalnessMap:Lt,roughnessMap:Ut,anisotropy:zt,anisotropyMap:lt,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:J,diffuseRoughness:nn,diffuseRoughnessMap:ye,dispersion:Ct,retroreflection:ft,iridescence:me,iridescenceMap:he,iridescenceThicknessMap:Pe,sheen:gt,sheenColorMap:Fe,sheenRoughnessMap:oe,specularMap:le,specularColorMap:Ne,specularIntensityMap:Qe,transmission:et,transmissionMap:N,thicknessMap:re,gradientMap:xe,opaque:g.transparent===!1&&g.blending===Gr&&g.alphaToCoverage===!1,alphaMap:Re,alphaTest:Oe,alphaHash:ke,combine:g.combine,mapUv:ge&&p(g.map.channel),aoMapUv:Ee&&p(g.aoMap.channel),lightMapUv:be&&p(g.lightMap.channel),bumpMapUv:Xe&&p(g.bumpMap.channel),normalMapUv:De&&p(g.normalMap.channel),displacementMapUv:Tt&&p(g.displacementMap.channel),emissiveMapUv:ct&&p(g.emissiveMap.channel),metalnessMapUv:Lt&&p(g.metalnessMap.channel),roughnessMapUv:Ut&&p(g.roughnessMap.channel),anisotropyMapUv:lt&&p(g.anisotropyMap.channel),clearcoatMapUv:C&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:he&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:oe&&p(g.sheenRoughnessMap.channel),specularMapUv:le&&p(g.specularMap.channel),specularColorMapUv:Ne&&p(g.specularColorMap.channel),specularIntensityMapUv:Qe&&p(g.specularIntensityMap.channel),transmissionMapUv:N&&p(g.transmissionMap.channel),thicknessMapUv:re&&p(g.thicknessMap.channel),alphaMapUv:Re&&p(g.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(De||zt),vertexNormals:!!q.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!q.attributes.uv&&(ge||Re),fog:!!z,useFog:g.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||q.attributes.normal===void 0&&De===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_e,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Ie,morphTextureStride:We,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(Ve=>Ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Se,decodeVideoTexture:ge&&g.map.isVideoTexture===!0&&Nt.getTransfer(g.map.colorSpace)===$t,decodeVideoTextureEmissive:ct&&g.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(g.emissiveMap.colorSpace)===$t,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Zt,flipSided:g.side===Ln,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:rt&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&g.extensions.multiDraw===!0||Wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function y(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let L in g.defines)w.push(L),w.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(h(w,g),x(w,g)),w.push(g.customProgramCacheKey),w.join()}function h(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function x(g,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let w=u[g.type],L;if(w){let R=Bi[w];L=hs.clone(R.uniforms)}else L=g.uniforms;return L}function v(g,w){let L=f.get(w);return L!==void 0?++L.usedTimes:(L=new vv(n,w,g,s),c.push(L),f.set(w,L)),L}function _(g){if(--g.usedTimes===0){let w=c.indexOf(g);c[w]=c[c.length-1],c.pop(),f.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:M,acquireProgram:v,releaseProgram:_,releaseShaderCache:A,programs:c,dispose:S}}function bv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ev(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Zd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Jd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,m,y,h,x){let M=n[e];return M===void 0?(M={id:u.id,object:u,geometry:p,material:m,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:h,group:x},n[e]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=m,M.materialVariant=a(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=h,M.group=x),e++,M}function l(u,p,m,y,h,x,M){M.reversedDepth===!0&&(h=-h);let v=o(u,p,m,y,h,x);m.transmission>0?i.push(v):m.transparent===!0?s.push(v):t.push(v)}function c(u,p,m,y,h,x){let M=o(u,p,m,y,h,x);m.transmission>0?i.unshift(M):m.transparent===!0?s.unshift(M):t.unshift(M)}function f(u,p){t.length>1&&t.sort(u||Ev),i.length>1&&i.sort(p||Zd),s.length>1&&s.sort(p||Zd)}function d(){for(let u=e,p=n.length;u<p;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:f}}function Tv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Jd,n.set(i,[a])):s>=r.length?(a=new Jd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function wv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Ye};break;case"SpotLight":t={position:new D,direction:new D,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function Av(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Rv=0;function Cv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Iv(n){let e=new wv,t=Av(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Yt,a=new Yt;function o(c){let f=0,d=0,u=0,p=0,m=0,y=0,h=0,x=0,M=0,v=0,_=0,A=0,S=0,g=0,w=0,L=0;c.sort(Cv);for(let O=0,V=c.length;O<V;O++){let z=c[O],q=z.color,Q=z.intensity,se=z.distance,K=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===As?K=z.shadow.map.texture:K=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)f+=q.r*Q,d+=q.g*Q,u+=q.b*Q;else if(z.isSunLight){let fe=e.get(z);if(fe.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ie=z.shadow,de=t.get(z);de.shadowIntensity=ie.intensity,de.shadowBias=ie.bias,de.shadowNormalBias=ie.normalBias,de.shadowRadius=ie.radius,de.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),i.sunShadow[m]=de,i.sunShadowMap[m]=K;let Ie=ie.getViewportCount();for(let We=0;We<Ie;We++)i.sunShadowMatrix[y+We]=ie.getMatrix(We),i.sunShadowCascade[y+We]=ie._cascadeData[We];y+=Ie,m++}i.sun[p]=fe,p++}else if(z.isDirectionalLight){let fe=e.get(z);if(fe.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ie=z.shadow,de=t.get(z);de.shadowIntensity=ie.intensity,de.shadowBias=ie.bias,de.shadowNormalBias=ie.normalBias,de.shadowRadius=ie.radius,de.shadowMapSize=ie.mapSize,i.directionalShadow[h]=de,i.directionalShadowMap[h]=K,i.directionalShadowMatrix[h]=z.shadow.matrix,A++}i.directional[h]=fe,h++}else if(z.isSpotLight){let fe=e.get(z);fe.position.setFromMatrixPosition(z.matrixWorld),fe.color.copy(q).multiplyScalar(Q),fe.distance=se,fe.coneCos=Math.cos(z.angle),fe.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),fe.decay=z.decay,i.spot[M]=fe;let ie=z.shadow;if(z.map&&(i.spotLightMap[w]=z.map,w++,ie.updateMatrices(z),z.castShadow&&L++),i.spotLightMatrix[M]=ie.matrix,z.castShadow){let de=t.get(z);de.shadowIntensity=ie.intensity,de.shadowBias=ie.bias,de.shadowNormalBias=ie.normalBias,de.shadowRadius=ie.radius,de.shadowMapSize=ie.mapSize,i.spotShadow[M]=de,i.spotShadowMap[M]=K,g++}M++}else if(z.isRectAreaLight){let fe=e.get(z);fe.color.copy(q).multiplyScalar(Q),fe.halfWidth.set(z.width*.5,0,0),fe.halfHeight.set(0,z.height*.5,0),i.rectArea[v]=fe,v++}else if(z.isPointLight){let fe=e.get(z);if(fe.color.copy(z.color).multiplyScalar(z.intensity),fe.distance=z.distance,fe.decay=z.decay,z.castShadow){let ie=z.shadow,de=t.get(z);de.shadowIntensity=ie.intensity,de.shadowBias=ie.bias,de.shadowNormalBias=ie.normalBias,de.shadowRadius=ie.radius,de.shadowMapSize=ie.mapSize,de.shadowCameraNear=ie.camera.near,de.shadowCameraFar=ie.camera.far,i.pointShadow[x]=de,i.pointShadowMap[x]=K,i.pointShadowMatrix[x]=z.shadow.matrix,S++}i.point[x]=fe,x++}else if(z.isHemisphereLight){let fe=e.get(z);fe.skyColor.copy(z.color).multiplyScalar(Q),fe.groundColor.copy(z.groundColor).multiplyScalar(Q),i.hemi[_]=fe,_++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ze.LTC_FLOAT_1,i.rectAreaLTC2=Ze.LTC_FLOAT_2):(i.rectAreaLTC1=Ze.LTC_HALF_1,i.rectAreaLTC2=Ze.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;let R=i.hash;(R.sunLength!==p||R.directionalLength!==h||R.pointLength!==x||R.spotLength!==M||R.rectAreaLength!==v||R.hemiLength!==_||R.numSunShadows!==m||R.numDirectionalShadows!==A||R.numPointShadows!==S||R.numSpotShadows!==g||R.numSpotMaps!==w)&&(i.sun.length=p,i.directional.length=h,i.spot.length=M,i.rectArea.length=v,i.point.length=x,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+w-L,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=L,R.sunLength=p,R.directionalLength=h,R.pointLength=x,R.spotLength=M,R.rectAreaLength=v,R.hemiLength=_,R.numSunShadows=m,R.numDirectionalShadows=A,R.numPointShadows=S,R.numSpotShadows=g,R.numSpotMaps=w,i.version=Rv++)}function l(c,f){let d=0,u=0,p=0,m=0,y=0,h=0,x=f.matrixWorldInverse;for(let M=0,v=c.length;M<v;M++){let _=c[M];if(_.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(x),d++}else if(_.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),u++}else if(_.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),m++}else if(_.isRectAreaLight){let A=i.rectArea[y];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(x),a.identity(),r.copy(_.matrixWorld),r.premultiply(x),a.extractRotation(r),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(x),p++}else if(_.isHemisphereLight){let A=i.hemi[h];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(x),h++}}}return{setup:o,setupView:l,state:i}}function $d(n){let e=new Iv(n),t=[],i=[],s=[];function r(d){f.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Pv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new $d(n),e.set(s,[o])):r>=a.length?(o=new $d(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dv=`uniform sampler2D shadow_pass;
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
}`,Nv=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Uv=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Kd=new Yt,vo=new D,Mu=new D;function Fv(n,e,t){let i=new xs,s=new pe,r=new pe,a=new sn,o=new Xl,l=new ql,c={},f=t.maxTextureSize,d={[Ts]:Ln,[Ln]:Ts,[Zt]:Zt},u=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:Lv,fragmentShader:Dv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ht;m.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new st(m,u),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$s;let x=this.type;this.render=function(S,g,w){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||S.length===0)return;this.type===Vf&&(pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$s);let L=n.getRenderTarget(),R=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),V=n.state;V.setBlending(as),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let z=x!==this.type;z&&g.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(Q=>Q.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,Q=S.length;q<Q;q++){let se=S[q],K=se.shadow;if(K===void 0){pt("WebGLShadowMap:",se,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let fe=K.getFrameExtents();s.multiply(fe),r.copy(K.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/fe.x),s.x=r.x*fe.x,K.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/fe.y),s.y=r.y*fe.y,K.mapSize.y=r.y));let ie=n.state.buffers.depth.getReversed();if(K.camera._reversedDepth=ie,K.map===null||z===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===kr){if(se.isPointLight){pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new _n(s.x,s.y,{format:As,type:bn,minFilter:Wn,magFilter:Wn,generateMipmaps:!1}),K.map.texture.name=se.name+".shadowMap",K.map.depthTexture=new is(s.x,s.y,qn),K.map.depthTexture.name=se.name+".shadowMapDepth",K.map.depthTexture.format=Ii,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=xn,K.map.depthTexture.magFilter=xn}else se.isPointLight?(K.map=new Mo(s.x),K.map.depthTexture=new za(s.x,Si)):(K.map=new _n(s.x,s.y),K.map.depthTexture=new is(s.x,s.y,Si)),K.map.depthTexture.name=se.name+".shadowMap",K.map.depthTexture.format=Ii,this.type===$s?(K.map.depthTexture.compareFunction=ie?lu:ou,K.map.depthTexture.minFilter=Wn,K.map.depthTexture.magFilter=Wn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=xn,K.map.depthTexture.magFilter=xn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let de=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();se.isPointLight!==!0&&K.updateMatrices(se,w);let Ie=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:w.layers;for(let We=0;We<de;We++){let yt=K.getCamera(We);if(se.isPointLight){let ne=K.camera,Ue=K.matrix,He=se.distance||ne.far;He!==ne.far&&(ne.far=He,ne.updateProjectionMatrix()),vo.setFromMatrixPosition(se.matrixWorld),ne.position.copy(vo),Mu.copy(ne.position),Mu.add(Nv[We]),ne.up.copy(Uv[We]),ne.lookAt(Mu),ne.updateMatrixWorld(),Ue.makeTranslation(-vo.x,-vo.y,-vo.z),Kd.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Kd,ne.coordinateSystem,ne.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)n.setRenderTarget(K.map,We),n.clear();else{We===0&&(n.setRenderTarget(K.map),n.clear());let ne=K.getViewport(We);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),V.viewport(a)}i=K.getFrustum(We),_(g,w,yt,se,Ie,this.type)}K.isPointLightShadow!==!0&&this.type===kr&&M(K,w),K.needsUpdate=!1}x=this.type,h.needsUpdate=!1,n.setRenderTarget(L,R,O)};function M(S,g){let w=e.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new _n(s.x,s.y,{format:As,type:bn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(g,null,w,u,y,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(g,null,w,p,y,null)}function v(S,g,w,L){let R=null,O=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(O!==void 0)R=O;else if(R=w.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let V=R.uuid,z=g.uuid,q=c[V];q===void 0&&(q={},c[V]=q);let Q=q[z];Q===void 0&&(Q=R.clone(),q[z]=Q,g.addEventListener("dispose",A)),R=Q}if(R.visible=g.visible,R.wireframe=g.wireframe,L===kr?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:d[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let V=n.properties.get(R);V.light=w}return R}function _(S,g,w,L,R,O){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&O===kr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let q=e.update(S),Q=S.material;if(Array.isArray(Q)){let se=q.groups;for(let K=0,fe=se.length;K<fe;K++){let ie=se[K],de=Q[ie.materialIndex];if(de&&de.visible){let Ie=v(S,de,L,O);S.onBeforeShadow(n,S,g,w,q,Ie,ie),n.renderBufferDirect(w,null,q,Ie,S,ie),S.onAfterShadow(n,S,g,w,q,Ie,ie)}}}else if(Q.visible){let se=v(S,Q,L,O);S.onBeforeShadow(n,S,g,w,q,se,null),n.renderBufferDirect(w,null,q,se,S,null),S.onAfterShadow(n,S,g,w,q,se,null)}}let z=S.children;for(let q=0,Q=z.length;q<Q;q++)_(z[q],g,w,L,R,O)}function A(S){S.target.removeEventListener("dispose",A);for(let w in c){let L=c[w],R=S.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function Ov(n,e){function t(){let N=!1,re=new sn,xe=null,Re=new sn(0,0,0,0);return{setMask:function(Oe){xe!==Oe&&!N&&(n.colorMask(Oe,Oe,Oe,Oe),xe=Oe)},setLocked:function(Oe){N=Oe},setClear:function(Oe,ke,rt,Se,At){At===!0&&(Oe*=Se,ke*=Se,rt*=Se),re.set(Oe,ke,rt,Se),Re.equals(re)===!1&&(n.clearColor(Oe,ke,rt,Se),Re.copy(re))},reset:function(){N=!1,xe=null,Re.set(-1,0,0,0)}}}function i(){let N=!1,re=!1,xe=null,Re=null,Oe=null;return{setReversed:function(ke){if(re!==ke){let rt=e.get("EXT_clip_control");ke?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT),re=ke;let Se=Oe;Oe=null,this.setClear(Se)}},getReversed:function(){return re},setTest:function(ke){ke?_e(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(ke){xe!==ke&&!N&&(n.depthMask(ke),xe=ke)},setFunc:function(ke){if(re&&(ke=Sd[ke]),Re!==ke){switch(ke){case bl:n.depthFunc(n.NEVER);break;case El:n.depthFunc(n.ALWAYS);break;case Tl:n.depthFunc(n.LESS);break;case Er:n.depthFunc(n.LEQUAL);break;case wl:n.depthFunc(n.EQUAL);break;case Al:n.depthFunc(n.GEQUAL);break;case Rl:n.depthFunc(n.GREATER);break;case Cl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Re=ke}},setLocked:function(ke){N=ke},setClear:function(ke){Oe!==ke&&(Oe=ke,re&&(ke=1-ke),n.clearDepth(ke))},reset:function(){N=!1,xe=null,Re=null,Oe=null,re=!1}}}function s(){let N=!1,re=null,xe=null,Re=null,Oe=null,ke=null,rt=null,Se=null,At=null;return{setTest:function(it){N||(it?_e(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(it){re!==it&&!N&&(n.stencilMask(it),re=it)},setFunc:function(it,Ve,St){(xe!==it||Re!==Ve||Oe!==St)&&(n.stencilFunc(it,Ve,St),xe=it,Re=Ve,Oe=St)},setOp:function(it,Ve,St){(ke!==it||rt!==Ve||Se!==St)&&(n.stencilOp(it,Ve,St),ke=it,rt=Ve,Se=St)},setLocked:function(it){N=it},setClear:function(it){At!==it&&(n.clearStencil(it),At=it)},reset:function(){N=!1,re=null,xe=null,Re=null,Oe=null,ke=null,rt=null,Se=null,At=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,f={},d={},u={},p=new WeakMap,m=[],y=null,h=!1,x=null,M=null,v=null,_=null,A=null,S=null,g=null,w=new Ye(0,0,0),L=0,R=!1,O=null,V=null,z=null,q=null,Q=null,se=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,fe=0,ie=n.getParameter(n.VERSION);ie.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(ie)[1]),K=fe>=1):ie.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),K=fe>=2);let de=null,Ie={},We=n.getParameter(n.SCISSOR_BOX),yt=n.getParameter(n.VIEWPORT),ne=new sn().fromArray(We),Ue=new sn().fromArray(yt);function He(N,re,xe,Re){let Oe=new Uint8Array(4),ke=n.createTexture();n.bindTexture(N,ke),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let rt=0;rt<xe;rt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,Re,0,n.RGBA,n.UNSIGNED_BYTE,Oe):n.texImage2D(re+rt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Oe);return ke}let ot={};ot[n.TEXTURE_2D]=He(n.TEXTURE_2D,n.TEXTURE_2D,1),ot[n.TEXTURE_CUBE_MAP]=He(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[n.TEXTURE_2D_ARRAY]=He(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ot[n.TEXTURE_3D]=He(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(n.DEPTH_TEST),a.setFunc(Er),De(!1),Tt(Yh),_e(n.CULL_FACE),be(as);function _e(N){f[N]!==!0&&(n.enable(N),f[N]=!0)}function ve(N){f[N]!==!1&&(n.disable(N),f[N]=!1)}function Wt(N,re){return N===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===re&&u[n.READ_FRAMEBUFFER]===re?!1:(n.bindFramebuffer(n.FRAMEBUFFER,re),u[n.DRAW_FRAMEBUFFER]=re,u[n.READ_FRAMEBUFFER]=re,!0):u[N]===re?!1:(n.bindFramebuffer(N,re),u[N]=re,!0)}function ge(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),u[N]||null}function Je(N,re){let xe=m,Re=!1;if(N){xe=p.get(re),xe===void 0&&(xe=[],p.set(re,xe));let Oe=N.textures;if(xe.length!==Oe.length||xe[0]!==n.COLOR_ATTACHMENT0){for(let ke=0,rt=Oe.length;ke<rt;ke++)xe[ke]=n.COLOR_ATTACHMENT0+ke;xe.length=Oe.length,Re=!0}}else xe[0]!==n.BACK&&(xe[0]=n.BACK,Re=!0);Re&&n.drawBuffers(xe)}function Mt(N){return y!==N?(n.useProgram(N),y=N,!0):!1}let ce={[Ks]:n.FUNC_ADD,[Xf]:n.FUNC_SUBTRACT,[qf]:n.FUNC_REVERSE_SUBTRACT};ce[Yf]=n.MIN,ce[Zf]=n.MAX;let Ee={[Jf]:n.ZERO,[$f]:n.ONE,[Kf]:n.SRC_COLOR,[$h]:n.SRC_ALPHA,[id]:n.SRC_ALPHA_SATURATE,[td]:n.DST_COLOR,[jf]:n.DST_ALPHA,[Qf]:n.ONE_MINUS_SRC_COLOR,[Kh]:n.ONE_MINUS_SRC_ALPHA,[nd]:n.ONE_MINUS_DST_COLOR,[ed]:n.ONE_MINUS_DST_ALPHA,[sd]:n.CONSTANT_COLOR,[rd]:n.ONE_MINUS_CONSTANT_COLOR,[ad]:n.CONSTANT_ALPHA,[od]:n.ONE_MINUS_CONSTANT_ALPHA};function be(N,re,xe,Re,Oe,ke,rt,Se,At,it){if(N===as){h===!0&&(ve(n.BLEND),h=!1);return}if(h===!1&&(_e(n.BLEND),h=!0),N!==Wf){if(N!==x||it!==R){if((M!==Ks||A!==Ks)&&(n.blendEquation(n.FUNC_ADD),M=Ks,A=Ks),it)switch(N){case Gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rn:n.blendFunc(n.ONE,n.ONE);break;case Zh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:_t("WebGLState: Invalid blending: ",N);break}else switch(N){case Gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Zh:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jh:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",N);break}v=null,_=null,S=null,g=null,w.set(0,0,0),L=0,x=N,R=it}return}Oe=Oe||re,ke=ke||xe,rt=rt||Re,(re!==M||Oe!==A)&&(n.blendEquationSeparate(ce[re],ce[Oe]),M=re,A=Oe),(xe!==v||Re!==_||ke!==S||rt!==g)&&(n.blendFuncSeparate(Ee[xe],Ee[Re],Ee[ke],Ee[rt]),v=xe,_=Re,S=ke,g=rt),(Se.equals(w)===!1||At!==L)&&(n.blendColor(Se.r,Se.g,Se.b,At),w.copy(Se),L=At),x=N,R=!1}function Xe(N,re){N.side===Zt?ve(n.CULL_FACE):_e(n.CULL_FACE);let xe=N.side===Ln;re&&(xe=!xe),De(xe),N.blending===Gr&&N.transparent===!1?be(as):be(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Re=N.stencilWrite;o.setTest(Re),Re&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Lt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function De(N){O!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),O=N)}function Tt(N){N!==kf?(_e(n.CULL_FACE),N!==V&&(N===Yh?n.cullFace(n.BACK):N===Gf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),V=N}function ct(N){N!==z&&(K&&n.lineWidth(N),z=N)}function Lt(N,re,xe){N?(_e(n.POLYGON_OFFSET_FILL),(q!==re||Q!==xe)&&(q=re,Q=xe,a.getReversed()&&(re=-re,xe=-xe),n.polygonOffset(re,xe))):ve(n.POLYGON_OFFSET_FILL)}function Ut(N){N?_e(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function zt(N){N===void 0&&(N=n.TEXTURE0+se-1),de!==N&&(n.activeTexture(N),de=N)}function k(N,re,xe){xe===void 0&&(de===null?xe=n.TEXTURE0+se-1:xe=de);let Re=Ie[xe];Re===void 0&&(Re={type:void 0,texture:void 0},Ie[xe]=Re),(Re.type!==N||Re.texture!==re)&&(de!==xe&&(n.activeTexture(xe),de=xe),n.bindTexture(N,re||ot[N]),Re.type=N,Re.texture=re)}function nn(){let N=Ie[de];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ct(){try{n.compressedTexImage2D(...arguments)}catch(N){_t("WebGLState:",N)}}function ft(){try{n.compressedTexImage3D(...arguments)}catch(N){_t("WebGLState:",N)}}function me(){try{n.texSubImage2D(...arguments)}catch(N){_t("WebGLState:",N)}}function gt(){try{n.texSubImage3D(...arguments)}catch(N){_t("WebGLState:",N)}}function et(){try{n.compressedTexSubImage2D(...arguments)}catch(N){_t("WebGLState:",N)}}function lt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){_t("WebGLState:",N)}}function C(){try{n.texStorage2D(...arguments)}catch(N){_t("WebGLState:",N)}}function E(){try{n.texStorage3D(...arguments)}catch(N){_t("WebGLState:",N)}}function J(){try{n.texImage2D(...arguments)}catch(N){_t("WebGLState:",N)}}function ye(){try{n.texImage3D(...arguments)}catch(N){_t("WebGLState:",N)}}function he(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function Pe(N,re){d[N]!==re&&(n.pixelStorei(N,re),d[N]=re)}function Fe(N){ne.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),ne.copy(N))}function oe(N){Ue.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Ue.copy(N))}function le(N,re){let xe=c.get(re);xe===void 0&&(xe=new WeakMap,c.set(re,xe));let Re=xe.get(N);Re===void 0&&(Re=n.getUniformBlockIndex(re,N.name),n.uniformBlockBinding(re,Re,Re),xe.set(N,Re))}function Ne(N,re,xe){let Oe=c.get(re).get(N);l[Oe]!==xe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Oe,xe),l[Oe]=xe)}function Qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},d={},de=null,Ie={},u={},l={},p=new WeakMap,m=[],y=null,h=!1,x=null,M=null,v=null,_=null,A=null,S=null,g=null,w=new Ye(0,0,0),L=0,R=!1,O=null,V=null,z=null,q=null,Q=null,ne.set(0,0,n.canvas.width,n.canvas.height),Ue.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:ve,bindFramebuffer:Wt,getBoundFramebuffer:ge,drawBuffers:Je,useProgram:Mt,setBlending:be,setMaterial:Xe,setFlipSided:De,setCullFace:Tt,setLineWidth:ct,setPolygonOffset:Lt,setScissorTest:Ut,activeTexture:zt,bindTexture:k,unbindTexture:nn,compressedTexImage2D:Ct,compressedTexImage3D:ft,texImage2D:J,texImage3D:ye,pixelStorei:Pe,getParameter:he,updateUBOMapping:le,uniformBlockBinding:Ne,texStorage2D:C,texStorage3D:E,texSubImage2D:me,texSubImage3D:gt,compressedTexSubImage2D:et,compressedTexSubImage3D:lt,scissor:Fe,viewport:oe,reset:Qe}}function Bv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,f=new WeakMap,d=new Set,u,p=new WeakMap,m=new Set,y=new FinalizationRegistry(C=>m.delete(C)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,E){return h?new OffscreenCanvas(C,E):Aa("canvas")}function M(C,E,J){let ye=1,he=lt(C);if((he.width>J||he.height>J)&&(ye=J/Math.max(he.width,he.height)),ye<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Pe=Math.floor(ye*he.width),Fe=Math.floor(ye*he.height);u===void 0&&(u=x(Pe,Fe));let oe=E?x(Pe,Fe):u;return oe.width=Pe,oe.height=Fe,oe.getContext("2d").drawImage(C,0,0,Pe,Fe),pt("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Pe+"x"+Fe+")."),oe}else return"data"in C&&pt("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),C;return C}function v(C){return C.type===qn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function _(C){n.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(C,E,J,ye,he,Pe=!1){if(C!==null){if(n[C]!==void 0)return n[C];pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Fe;ye&&(Fe=e.get("EXT_texture_norm16"),Fe||pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=E;if(E===n.RED&&(J===n.FLOAT&&(oe=n.R32F),J===n.HALF_FLOAT&&(oe=n.R16F),J===n.UNSIGNED_BYTE&&(oe=n.R8),J===n.UNSIGNED_SHORT&&Fe&&(oe=Fe.R16_EXT),J===n.SHORT&&Fe&&(oe=Fe.R16_SNORM_EXT)),E===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(oe=n.R8UI),J===n.UNSIGNED_SHORT&&(oe=n.R16UI),J===n.UNSIGNED_INT&&(oe=n.R32UI),J===n.BYTE&&(oe=n.R8I),J===n.SHORT&&(oe=n.R16I),J===n.INT&&(oe=n.R32I)),E===n.RG&&(J===n.FLOAT&&(oe=n.RG32F),J===n.HALF_FLOAT&&(oe=n.RG16F),J===n.UNSIGNED_BYTE&&(oe=n.RG8),J===n.UNSIGNED_SHORT&&Fe&&(oe=Fe.RG16_EXT),J===n.SHORT&&Fe&&(oe=Fe.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(oe=n.RG8UI),J===n.UNSIGNED_SHORT&&(oe=n.RG16UI),J===n.UNSIGNED_INT&&(oe=n.RG32UI),J===n.BYTE&&(oe=n.RG8I),J===n.SHORT&&(oe=n.RG16I),J===n.INT&&(oe=n.RG32I)),E===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),J===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),J===n.UNSIGNED_INT&&(oe=n.RGB32UI),J===n.BYTE&&(oe=n.RGB8I),J===n.SHORT&&(oe=n.RGB16I),J===n.INT&&(oe=n.RGB32I)),E===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),J===n.UNSIGNED_INT&&(oe=n.RGBA32UI),J===n.BYTE&&(oe=n.RGBA8I),J===n.SHORT&&(oe=n.RGBA16I),J===n.INT&&(oe=n.RGBA32I)),E===n.RGB&&(J===n.UNSIGNED_SHORT&&Fe&&(oe=Fe.RGB16_EXT),J===n.SHORT&&Fe&&(oe=Fe.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(oe=n.R11F_G11F_B10F)),E===n.RGBA){let le=Pe?wa:Nt.getTransfer(he);J===n.FLOAT&&(oe=n.RGBA32F),J===n.HALF_FLOAT&&(oe=n.RGBA16F),J===n.UNSIGNED_BYTE&&(oe=le===$t?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&Fe&&(oe=Fe.RGBA16_EXT),J===n.SHORT&&Fe&&(oe=Fe.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function g(C,E){let J;return C?E===null||E===Si||E===er?J=n.DEPTH24_STENCIL8:E===qn?J=n.DEPTH32F_STENCIL8:E===Vr&&(J=n.DEPTH24_STENCIL8,pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Si||E===er?J=n.DEPTH_COMPONENT24:E===qn?J=n.DEPTH_COMPONENT32F:E===Vr&&(J=n.DEPTH_COMPONENT16),J}function w(C,E){return v(C)===!0||C.isFramebufferTexture&&C.minFilter!==xn&&C.minFilter!==Wn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function L(C){let E=new WeakRef(C);i.get(C).__ref=E,m.add(E),y.register(C,E,E)}function R(C){let E=i.get(C).__ref;E!==void 0&&(m.delete(E),y.unregister(E))}function O(C){z(C.target)}function V(C){q(C.target)}function z(C){C.removeEventListener("dispose",O),R(C),se(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&d.delete(C)}function q(C){C.removeEventListener("dispose",V),R(C),fe(C)}function Q(){for(let C of m){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?q(E):z(E))}m.clear(),d.clear()}function se(C){let E=i.get(C);if(E.__webglInit===void 0)return;let J=C.source,ye=p.get(J);if(ye){let he=ye[E.__cacheKey];he.usedTimes--,he.usedTimes===0&&K(C),Object.keys(ye).length===0&&p.delete(J)}i.remove(C)}function K(C){let E=i.get(C);n.deleteTexture(E.__webglTexture);let J=C.source,ye=p.get(J);delete ye[E.__cacheKey],a.memory.textures--}function fe(C){let E=i.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let J=C.depthTexture;if(J&&J.renderTarget===C&&z(J),C.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(E.__webglFramebuffer[he]))for(let Pe=0;Pe<E.__webglFramebuffer[he].length;Pe++)n.deleteFramebuffer(E.__webglFramebuffer[he][Pe]);else n.deleteFramebuffer(E.__webglFramebuffer[he]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[he])}else{if(Array.isArray(E.__webglFramebuffer))for(let he=0;he<E.__webglFramebuffer.length;he++)n.deleteFramebuffer(E.__webglFramebuffer[he]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let he=0;he<E.__webglColorRenderbuffer.length;he++)E.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[he]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ye=C.textures;for(let he=0,Pe=ye.length;he<Pe;he++){let Fe=i.get(ye[he]);Fe.__webglTexture&&(n.deleteTexture(Fe.__webglTexture),a.memory.textures--),i.remove(ye[he])}i.remove(C)}let ie=0;function de(){ie=0}function Ie(){return ie}function We(C){ie=C}function yt(){let C=ie;return C>=s.maxTextures&&pt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),ie+=1,C}function ne(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function Ue(C,E){let J=i.get(C);if(C.isVideoTexture&&gt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&J.__version!==C.version){let ye=C.image;if(ye===null)pt("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)pt("WebGLRenderer: Texture marked for update but image is incomplete");else{be(J,C,E);return}}else C.isExternalTexture&&(J.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+E)}function He(C,E){let J=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){be(J,C,E);return}else C.isExternalTexture&&(J.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+E)}function ot(C,E){let J=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){be(J,C,E);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+E)}function _e(C,E){let J=i.get(C);if(C.version>0&&J.__version!==C.version){Xe(J,C,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+E)}let ve={[Ci]:n.REPEAT,[Ai]:n.CLAMP_TO_EDGE,[Il]:n.MIRRORED_REPEAT},Wt={[xn]:n.NEAREST,[sc]:n.NEAREST_MIPMAP_NEAREST,[eu]:n.NEAREST_MIPMAP_LINEAR,[Wn]:n.LINEAR,[hd]:n.LINEAR_MIPMAP_NEAREST,[js]:n.LINEAR_MIPMAP_LINEAR},ge={[pd]:n.NEVER,[cu]:n.ALWAYS,[md]:n.LESS,[ou]:n.LEQUAL,[gd]:n.EQUAL,[lu]:n.GEQUAL,[xd]:n.GREATER,[_d]:n.NOTEQUAL};function Je(C,E){let J=E.magFilter,ye=E.minFilter;if(E.type===qn&&E.format!==Ii&&E.format!==Fi&&e.has("OES_texture_float_linear")===!1&&((J!==xn||ye!==xn&&ye!==sc)&&Ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=xn,ye=ye!==xn&&ye!==Wn&&E.mipmaps.length>0?sc:xn),n.texParameteri(C,n.TEXTURE_WRAP_S,ve[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ve[E.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ve[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Wt[J]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Wt[ye]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ge[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===xn||E.minFilter!==eu&&E.minFilter!==js||E.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Mt(C,E){let J=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",O),L(E));let ye=E.source,he=p.get(ye);he===void 0&&(he={},p.set(ye,he));let Pe=ne(E);if(Pe!==C.__cacheKey){he[Pe]===void 0&&(he[Pe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),he[Pe].usedTimes++;let Fe=he[C.__cacheKey];Fe!==void 0&&(he[C.__cacheKey].usedTimes--,Fe.usedTimes===0&&K(E)),C.__cacheKey=Pe,C.__webglTexture=he[Pe].texture}return J}function ce(C,E,J){return Math.floor(Math.floor(C/J)/E)}function Ee(C,E,J,ye){let Pe=C.updateRanges;if(Pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,J,ye,E.data);else{Pe.sort((Qe,N)=>Qe.start-N.start);let Fe=0;for(let Qe=1;Qe<Pe.length;Qe++){let N=Pe[Fe],re=Pe[Qe],xe=N.start+N.count,Re=ce(re.start,E.width,4),Oe=ce(N.start,E.width,4);re.start<=xe+1&&Re===Oe&&ce(re.start+re.count-1,E.width,4)===Re?N.count=Math.max(N.count,re.start+re.count-N.start):(++Fe,Pe[Fe]=re)}Pe.length=Fe+1;let oe=t.getParameter(n.UNPACK_ROW_LENGTH),le=t.getParameter(n.UNPACK_SKIP_PIXELS),Ne=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let Qe=0,N=Pe.length;Qe<N;Qe++){let re=Pe[Qe],xe=Math.floor(re.start/4),Re=Math.ceil(re.count/4),Oe=xe%E.width,ke=Math.floor(xe/E.width),rt=Re,Se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(n.TEXTURE_2D,0,Oe,ke,rt,Se,J,ye,E.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,oe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ne)}}function be(C,E,J){let ye=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ye=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ye=n.TEXTURE_3D);let he=Mt(C,E),Pe=E.source;t.bindTexture(ye,C.__webglTexture,n.TEXTURE0+J);let Fe=i.get(Pe);if(Pe.version!==Fe.__version||he===!0){if(t.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let Se=Nt.getPrimaries(Nt.workingColorSpace),At=E.colorSpace===ls?null:Nt.getPrimaries(E.colorSpace),it=E.colorSpace===ls||Se===At?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let le=M(E.image,!1,s.maxTextureSize);le=et(E,le);let Ne=r.convert(E.format,E.colorSpace),Qe=r.convert(E.type),N=S(E.internalFormat,Ne,Qe,E.normalized,E.colorSpace,E.isVideoTexture);Je(ye,E);let re,xe=E.mipmaps,Re=E.isVideoTexture!==!0,Oe=Fe.__version===void 0||he===!0,ke=Pe.dataReady,rt=w(E,le);if(E.isDepthTexture)N=g(E.format===Fi,E.type),Oe&&(Re?t.texStorage2D(n.TEXTURE_2D,1,N,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,N,le.width,le.height,0,Ne,Qe,null));else if(E.isDataTexture)if(xe.length>0){Re&&Oe&&t.texStorage2D(n.TEXTURE_2D,rt,N,xe[0].width,xe[0].height);for(let Se=0,At=xe.length;Se<At;Se++)re=xe[Se],Re?ke&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,re.width,re.height,Ne,Qe,re.data):t.texImage2D(n.TEXTURE_2D,Se,N,re.width,re.height,0,Ne,Qe,re.data);E.generateMipmaps=!1}else Re?(Oe&&t.texStorage2D(n.TEXTURE_2D,rt,N,le.width,le.height),ke&&Ee(E,le,Ne,Qe)):t.texImage2D(n.TEXTURE_2D,0,N,le.width,le.height,0,Ne,Qe,le.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Re&&Oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,rt,N,xe[0].width,xe[0].height,le.depth);for(let Se=0,At=xe.length;Se<At;Se++)if(re=xe[Se],E.format!==bi)if(Ne!==null)if(Re){if(ke)if(E.layerUpdates.size>0){let it=vu(re.width,re.height,E.format,E.type);for(let Ve of E.layerUpdates){let St=re.data.subarray(Ve*it/re.data.BYTES_PER_ELEMENT,(Ve+1)*it/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,Ve,re.width,re.height,1,Ne,St)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,re.width,re.height,le.depth,Ne,re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Se,N,re.width,re.height,le.depth,0,re.data,0,0);else pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?ke&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,re.width,re.height,le.depth,Ne,Qe,re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Se,N,re.width,re.height,le.depth,0,Ne,Qe,re.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Re&&Oe&&t.texStorage2D(n.TEXTURE_2D,rt,N,xe[0].width,xe[0].height);for(let Se=0,At=xe.length;Se<At;Se++)re=xe[Se],E.format!==bi?Ne!==null?Re?ke&&t.compressedTexSubImage2D(n.TEXTURE_2D,Se,0,0,re.width,re.height,Ne,re.data):t.compressedTexImage2D(n.TEXTURE_2D,Se,N,re.width,re.height,0,re.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?ke&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,re.width,re.height,Ne,Qe,re.data):t.texImage2D(n.TEXTURE_2D,Se,N,re.width,re.height,0,Ne,Qe,re.data)}else if(E.isDataArrayTexture)if(Re){if(Oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,rt,N,le.width,le.height,le.depth),ke)if(E.layerUpdates.size>0){let Se=vu(le.width,le.height,E.format,E.type);for(let At of E.layerUpdates){let it=le.data.subarray(At*Se/le.data.BYTES_PER_ELEMENT,(At+1)*Se/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,At,le.width,le.height,1,Ne,Qe,it)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Ne,Qe,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,N,le.width,le.height,le.depth,0,Ne,Qe,le.data);else if(E.isData3DTexture)Re?(Oe&&t.texStorage3D(n.TEXTURE_3D,rt,N,le.width,le.height,le.depth),ke&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Ne,Qe,le.data)):t.texImage3D(n.TEXTURE_3D,0,N,le.width,le.height,le.depth,0,Ne,Qe,le.data);else if(E.isFramebufferTexture){if(Oe)if(Re)t.texStorage2D(n.TEXTURE_2D,rt,N,le.width,le.height);else{let Se=le.width,At=le.height;for(let it=0;it<rt;it++)t.texImage2D(n.TEXTURE_2D,it,N,Se,At,0,Ne,Qe,null),Se>>=1,At>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Se=n.canvas;if(Se.getAttribute("content")!=="drawable"&&Se.setAttribute("content","drawable"),le.hasAttribute("drawable")||le.setAttribute("drawable",""),le.parentNode!==Se){Se.appendChild(le),d.add(E),Se.onpaint=St=>{let mn=St.changedElements;for(let Jn of d)mn.includes(Jn.image)&&(Jn.needsUpdate=!0)},Se.requestPaint();return}let At;try{At=Se.getElementImageDefaultSize(le)}catch(St){if(St.name!=="InvalidStateError")throw St;Se.requestPaint();return}let it=Math.ceil(At.width),Ve=Math.ceil(At.height);if(it===0||Ve===0)return;(Oe||C.__width!==it||C.__height!==Ve)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,it,Ve,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=it,C.__height=Ve),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,le,{width:it,height:Ve}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xe.length>0){if(Re&&Oe){let Se=lt(xe[0]);t.texStorage2D(n.TEXTURE_2D,rt,N,Se.width,Se.height)}for(let Se=0,At=xe.length;Se<At;Se++)re=xe[Se],Re?ke&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,Ne,Qe,re):t.texImage2D(n.TEXTURE_2D,Se,N,Ne,Qe,re);E.generateMipmaps=!1}else if(Re){if(Oe){let Se=lt(le);t.texStorage2D(n.TEXTURE_2D,rt,N,Se.width,Se.height)}ke&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ne,Qe,le)}else t.texImage2D(n.TEXTURE_2D,0,N,Ne,Qe,le);v(E)&&E.mipmapsAutoUpdate===!0&&_(ye),Fe.__version=Pe.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Xe(C,E,J){if(E.image.length!==6)return;let ye=Mt(C,E),he=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+J);let Pe=i.get(he);if(he.version!==Pe.__version||ye===!0){t.activeTexture(n.TEXTURE0+J);let Fe=Nt.getPrimaries(Nt.workingColorSpace),oe=E.colorSpace===ls?null:Nt.getPrimaries(E.colorSpace),le=E.colorSpace===ls||Fe===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Ne=E.isCompressedTexture||E.image[0].isCompressedTexture,Qe=E.image[0]&&E.image[0].isDataTexture,N=[];for(let Ve=0;Ve<6;Ve++)!Ne&&!Qe?N[Ve]=M(E.image[Ve],!0,s.maxCubemapSize):N[Ve]=Qe?E.image[Ve].image:E.image[Ve],N[Ve]=et(E,N[Ve]);let re=N[0],xe=r.convert(E.format,E.colorSpace),Re=r.convert(E.type),Oe=S(E.internalFormat,xe,Re,E.normalized,E.colorSpace),ke=E.isVideoTexture!==!0,rt=Pe.__version===void 0||ye===!0,Se=he.dataReady,At=w(E,re);Je(n.TEXTURE_CUBE_MAP,E);let it;if(E.isDepthTexture){if(Oe=g(E.format===Fi,E.type),rt)if(ke)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Oe,re.width,re.height);else for(let Ve=0;Ve<6;Ve++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Oe,re.width,re.height,0,xe,Re,null)}else if(Ne){ke&&rt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,At,Oe,re.width,re.height);for(let Ve=0;Ve<6;Ve++){it=N[Ve].mipmaps;for(let St=0;St<it.length;St++){let mn=it[St];E.format!==bi?xe!==null?ke?Se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,St,0,0,mn.width,mn.height,xe,mn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,St,Oe,mn.width,mn.height,0,mn.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,St,0,0,mn.width,mn.height,xe,Re,mn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,St,Oe,mn.width,mn.height,0,xe,Re,mn.data)}}}else{if(it=E.mipmaps,ke&&rt){it.length>0&&At++;let Ve=lt(N[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,At,Oe,Ve.width,Ve.height)}for(let Ve=0;Ve<6;Ve++)if(Qe){ke?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,N[Ve].width,N[Ve].height,xe,Re,N[Ve].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Oe,N[Ve].width,N[Ve].height,0,xe,Re,N[Ve].data);for(let St=0;St<it.length;St++){let Jn=it[St].image[Ve].image;ke?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,St+1,0,0,Jn.width,Jn.height,xe,Re,Jn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,St+1,Oe,Jn.width,Jn.height,0,xe,Re,Jn.data)}}else{ke?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,xe,Re,N[Ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Oe,xe,Re,N[Ve]);for(let St=0;St<it.length;St++){let mn=it[St];ke?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,St+1,0,0,xe,Re,mn.image[Ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,St+1,Oe,xe,Re,mn.image[Ve])}}}v(E)&&E.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),Pe.__version=he.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function De(C,E,J,ye,he,Pe){let Fe=r.convert(J.format,J.colorSpace),oe=r.convert(J.type),le=S(J.internalFormat,Fe,oe,J.normalized,J.colorSpace),Ne=i.get(E),Qe=i.get(J);if(Qe.__renderTarget=E,!Ne.__hasExternalTextures){let N=Math.max(1,E.width>>Pe),re=Math.max(1,E.height>>Pe);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,Pe,le,N,re,E.depth,0,Fe,oe,null):t.texImage2D(he,Pe,le,N,re,0,Fe,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),me(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,he,Qe.__webglTexture,0,ft(E)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ye,he,Qe.__webglTexture,Pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(C,E,J){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){let ye=E.depthTexture,he=ye&&ye.isDepthTexture?ye.type:null,Pe=g(E.stencilBuffer,he),Fe=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;me(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(E),Pe,E.width,E.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(E),Pe,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Fe,n.RENDERBUFFER,C)}else{let ye=E.textures;for(let he=0;he<ye.length;he++){let Pe=ye[he],Fe=r.convert(Pe.format,Pe.colorSpace),oe=r.convert(Pe.type),le=S(Pe.internalFormat,Fe,oe,Pe.normalized,Pe.colorSpace);me(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(E),le,E.width,E.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(E),le,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,le,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ct(C,E,J){let ye=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=i.get(E.depthTexture);he.__renderTarget=E;let Pe=ye?E.depthTexture.image[0]:E.depthTexture.image;(!he.__webglTexture||Pe.width!==E.width||Pe.height!==E.height)&&(Pe.width=E.width,Pe.height=E.height,E.depthTexture.needsUpdate=!0),ye?_e(E.depthTexture,0):Ue(E.depthTexture,0);let Fe=he.__webglTexture,oe=ft(E),le=ye?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,Ne=E.depthTexture.format===Fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ii)me(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ne,le,Fe,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,Ne,le,Fe,0);else if(E.depthTexture.format===Fi)me(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ne,le,Fe,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,Ne,le,Fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Lt(C){let E=i.get(C),J=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let ye=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ye){let he=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ye.removeEventListener("dispose",he)};ye.addEventListener("dispose",he),E.__depthDisposeCallback=he}E.__boundDepthTexture=ye}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(J)for(let ye=0;ye<6;ye++)ct(E.__webglFramebuffer[ye],C,ye);else C.texture.mipmaps.length>0?ct(E.__webglFramebuffer[0],C,0):ct(E.__webglFramebuffer,C,0);else if(J){E.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ye]),E.__webglDepthbuffer[ye]===void 0)E.__webglDepthbuffer[ye]=n.createRenderbuffer(),Tt(E.__webglDepthbuffer[ye],C,!1);else{let he=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=E.__webglDepthbuffer[ye];n.bindRenderbuffer(n.RENDERBUFFER,Pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Pe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Tt(E.__webglDepthbuffer,C,!1);else{let he=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ut(C,E,J){let ye=i.get(C);E!==void 0&&De(ye.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&Lt(C)}function zt(C){let E=C.texture,J=i.get(C),ye=i.get(E);C.addEventListener("dispose",V),L(C);let he=C.textures,Pe=C.isWebGLCubeRenderTarget===!0,Fe=he.length>1;if(Fe||(ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture()),ye.__version=E.version,a.memory.textures++),Pe){J.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(E.mipmaps.length>0){J.__webglFramebuffer[oe]=[];for(let le=0;le<E.mipmaps.length;le++)J.__webglFramebuffer[oe][le]=n.createFramebuffer()}else J.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(E.mipmaps.length>0){J.__webglFramebuffer=[];for(let oe=0;oe<E.mipmaps.length;oe++)J.__webglFramebuffer[oe]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Fe)for(let oe=0,le=he.length;oe<le;oe++){let Ne=i.get(he[oe]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&me(C)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let oe=0;oe<he.length;oe++){let le=he[oe];J.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[oe]);let Ne=r.convert(le.format,le.colorSpace),Qe=r.convert(le.type),N=S(le.internalFormat,Ne,Qe,le.normalized,le.colorSpace,C.isXRRenderTarget===!0),re=ft(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,N,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,J.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),Tt(J.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(n.TEXTURE_CUBE_MAP,ye.__webglTexture),Je(n.TEXTURE_CUBE_MAP,E);for(let oe=0;oe<6;oe++)if(E.mipmaps.length>0)for(let le=0;le<E.mipmaps.length;le++)De(J.__webglFramebuffer[oe][le],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,le);else De(J.__webglFramebuffer[oe],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);v(E)?_(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Fe){for(let oe=0,le=he.length;oe<le;oe++){let Ne=he[oe],Qe=i.get(Ne),N=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,Qe.__webglTexture),Je(N,Ne),De(J.__webglFramebuffer,C,Ne,n.COLOR_ATTACHMENT0+oe,N,0),v(Ne)&&_(N)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(oe=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,ye.__webglTexture),Je(oe,E),E.mipmaps.length>0)for(let le=0;le<E.mipmaps.length;le++)De(J.__webglFramebuffer[le],C,E,n.COLOR_ATTACHMENT0,oe,le);else De(J.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,oe,0);v(E)?_(oe):E.mipmaps.length>0&&n.texParameteri(oe,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Lt(C)}function k(C){let E=C.textures;for(let J=0,ye=E.length;J<ye;J++){let he=E[J];if(v(he)&&he.mipmapsAutoUpdate===!0){let Pe=A(C),Fe=i.get(he).__webglTexture;t.bindTexture(Pe,Fe),_(Pe),t.unbindTexture()}}}let nn=[];function Ct(C){if(C.samples>0){if(me(C)===!1){let E=C.textures,J=C.width,ye=C.height,he=n.COLOR_BUFFER_BIT,Pe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Fe=i.get(C),oe=E.length>1;if(oe)for(let Ne=0;Ne<E.length;Ne++)t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ne=0;Ne<E.length;Ne++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ne]);let Qe=i.get(E[Ne]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qe,0)}n.blitFramebuffer(0,0,J,ye,0,0,J,ye,he,n.NEAREST),l===!0&&(nn.length=0,nn.push(n.COLOR_ATTACHMENT0+Ne),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&nn.push(Pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let Ne=0;Ne<E.length;Ne++){t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ne]);let Qe=i.get(E[Ne]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,Qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function ft(C){return Math.min(s.maxSamples,C.samples)}function me(C){let E=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function gt(C){let E=a.render.frame;f.get(C)!==E&&(f.set(C,E),C.update())}function et(C,E){let J=C.colorSpace,ye=C.format,he=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||J!==Ta&&J!==ls&&(Nt.getTransfer(J)===$t?(ye!==bi||he!==jn)&&pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",J)),E}function lt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=yt,this.resetTextureUnits=de,this.getTextureUnits=Ie,this.setTextureUnits=We,this.setTexture2D=Ue,this.setTexture2DArray=He,this.setTexture3D=ot,this.setTextureCube=_e,this.rebindTextures=Ut,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=De,this.useMultisampledRTT=me,this.dispose=Q}function zv(n,e){function t(i,s=ls){let r,a=Nt.getTransfer(s);if(i===jn)return n.UNSIGNED_BYTE;if(i===ac)return n.UNSIGNED_SHORT_4_4_4_4;if(i===oc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===iu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===su)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===tu)return n.BYTE;if(i===nu)return n.SHORT;if(i===Vr)return n.UNSIGNED_SHORT;if(i===rc)return n.INT;if(i===Si)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===bn)return n.HALF_FLOAT;if(i===ru)return n.ALPHA;if(i===au)return n.RGB;if(i===bi)return n.RGBA;if(i===Ii)return n.DEPTH_COMPONENT;if(i===Fi)return n.DEPTH_STENCIL;if(i===lc)return n.RED;if(i===cc)return n.RED_INTEGER;if(i===As)return n.RG;if(i===hc)return n.RG_INTEGER;if(i===uc)return n.RGBA_INTEGER;if(i===uo||i===fo||i===po||i===mo)if(a===$t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fc||i===dc||i===pc||i===mc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gc||i===xc||i===_c||i===vc||i===yc||i===go||i===Mc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===gc||i===xc)return a===$t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===_c)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===vc)return r.COMPRESSED_R11_EAC;if(i===yc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===go)return r.COMPRESSED_RG11_EAC;if(i===Mc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Sc||i===bc||i===Ec||i===Tc||i===wc||i===Ac||i===Rc||i===Cc||i===Ic||i===Pc||i===Lc||i===Dc||i===Nc||i===Uc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Sc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ec)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Tc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ac)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Cc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ic)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Dc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Uc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fc||i===Oc||i===Bc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Fc)return a===$t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zc||i===Hc||i===xo||i===kc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===zc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===er?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kv=`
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

}`,Cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new an({vertexShader:Hv,fragmentShader:kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new Qt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Iu=class extends Pi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,d=null,u=null,p=null,m=null,y=typeof XRWebGLBinding<"u",h=new Cu,x={},M=t.getContextAttributes(),v=null,_=null,A=[],S=[],g=new pe,w=null,L=null,R=new An;R.viewport=new sn;let O=new An;O.viewport=new sn;let V=[R,O],z=new ic,q=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let Ue=A[ne];return Ue===void 0&&(Ue=new Cr,A[ne]=Ue),Ue.getTargetRaySpace()},this.getControllerGrip=function(ne){let Ue=A[ne];return Ue===void 0&&(Ue=new Cr,A[ne]=Ue),Ue.getGripSpace()},this.getHand=function(ne){let Ue=A[ne];return Ue===void 0&&(Ue=new Cr,A[ne]=Ue),Ue.getHandSpace()};function se(ne){let Ue=S.indexOf(ne.inputSource);if(Ue===-1)return;let He=A[Ue];He!==void 0&&(He.update(ne.inputSource,ne.frame,c||a),He.dispatchEvent({type:ne.type,data:ne.inputSource}))}function K(){s.removeEventListener("select",se),s.removeEventListener("selectstart",se),s.removeEventListener("selectend",se),s.removeEventListener("squeeze",se),s.removeEventListener("squeezestart",se),s.removeEventListener("squeezeend",se),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",fe);for(let ne=0;ne<A.length;ne++){let Ue=S[ne];Ue!==null&&(S[ne]=null,A[ne].disconnect(Ue))}q=null,Q=null,h.reset();for(let ne in x)delete x[ne];if(e.setRenderTarget(v),p=null,u=null,d=null,s=null,_=null,yt.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(g.width,g.height,!1),L!==null){let ne=L.camera;ne.fov=L.fov,ne.zoom=L.zoom,ne.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,i.isPresenting===!0&&pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,i.isPresenting===!0&&pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",se),s.addEventListener("selectstart",se),s.addEventListener("selectend",se),s.addEventListener("squeeze",se),s.addEventListener("squeezestart",se),s.addEventListener("squeezeend",se),s.addEventListener("end",K),s.addEventListener("inputsourceschange",fe),M.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let He=null,ot=null,_e=null;M.depth&&(_e=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,He=M.stencil?Fi:Ii,ot=M.stencil?er:Si);let ve={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(ve),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new _n(u.textureWidth,u.textureHeight,{format:bi,type:jn,depthTexture:new is(u.textureWidth,u.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,He),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let He={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,He),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new _n(p.framebufferWidth,p.framebufferHeight,{format:bi,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),yt.setContext(s),yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function fe(ne){for(let Ue=0;Ue<ne.removed.length;Ue++){let He=ne.removed[Ue],ot=S.indexOf(He);ot>=0&&(S[ot]=null,A[ot].disconnect(He))}for(let Ue=0;Ue<ne.added.length;Ue++){let He=ne.added[Ue],ot=S.indexOf(He);if(ot===-1){for(let ve=0;ve<A.length;ve++)if(ve>=S.length){S.push(He),ot=ve;break}else if(S[ve]===null){S[ve]=He,ot=ve;break}if(ot===-1)break}let _e=A[ot];_e&&_e.connect(He)}}function ie(ne,Ue){Ue===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(Ue.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let Ue=ne.near,He=ne.far;h.texture!==null&&(h.depthNear>0&&(Ue=h.depthNear),h.depthFar>0&&(He=h.depthFar)),z.near=O.near=R.near=Ue,z.far=O.far=R.far=He,(q!==z.near||Q!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),q=z.near,Q=z.far),z.layers.mask=ne.layers.mask|6,R.layers.mask=z.layers.mask&-5,O.layers.mask=z.layers.mask&-3;let ot=ne.parent,_e=z.cameras;ie(z,ot);for(let ve=0;ve<_e.length;ve++)ie(_e[ve],ot);z.projectionMatrix.copy(R.projectionMatrix),z.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&ne.isPerspectiveCamera&&(L={camera:ne,fov:ne.fov,zoom:ne.zoom}),de(ne,z,ot)};function de(ne,Ue,He){He===null?ne.matrix.copy(Ue.matrixWorld):(ne.matrix.copy(He.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(Ue.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(Ue.projectionMatrix),ne.projectionMatrixInverse.copy(Ue.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Ar*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(ne){l=ne,u!==null&&(u.fixedFoveation=ne),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ne)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(z)},this.getCameraTexture=function(ne){return x[ne]};let Ie=null;function We(ne,Ue){if(f=Ue.getViewerPose(c||a),m=Ue,f!==null){let He=f.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let ot=!1;He.length!==z.cameras.length&&(z.cameras.length=0,ot=!0);for(let ge=0;ge<He.length;ge++){let Je=He[ge],Mt=null;if(p!==null)Mt=p.getViewport(Je);else{let Ee=d.getViewSubImage(u,Je);Mt=Ee.viewport,ge===0&&(e.setRenderTargetTextures(_,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(_))}let ce=V[ge];ce===void 0&&(ce=new An,ce.layers.enable(ge),ce.viewport=new sn,V[ge]=ce),ce.matrix.fromArray(Je.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(Je.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),ge===0&&(z.matrix.copy(ce.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ot===!0&&z.cameras.push(ce)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let ge=d.getDepthInformation(He[0]);ge&&ge.isValid&&ge.texture&&h.init(ge,s.renderState)}if(_e&&_e.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let ge=0;ge<He.length;ge++){let Je=He[ge].camera;if(Je){let Mt=x[Je];Mt||(Mt=new Ha,x[Je]=Mt);let ce=d.getCameraImage(Je);Mt.sourceTexture=ce}}}}for(let He=0;He<A.length;He++){let ot=S[He],_e=A[He];ot!==null&&_e!==void 0&&_e.update(ot,Ue,c||a)}Ie&&Ie(ne,Ue),Ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ue}),m=null}let yt=new Qd;yt.setAnimationLoop(We),this.setAnimationLoop=function(ne){Ie=ne},this.dispose=function(){}}},Gv=new Yt,lp=new Et;lp.set(-1,0,0,0,1,0,0,0,1);function Vv(n,e){function t(h,x){h.matrixAutoUpdate===!0&&h.updateMatrix(),x.value.copy(h.matrix)}function i(h,x){x.color.getRGB(h.fogColor.value,gu(n)),x.isFog?(h.fogNear.value=x.near,h.fogFar.value=x.far):x.isFogExp2&&(h.fogDensity.value=x.density)}function s(h,x,M,v,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(h,x):x.isMeshLambertMaterial?(r(h,x),x.envMap&&(h.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(h,x),d(h,x)):x.isMeshPhongMaterial?(r(h,x),f(h,x),x.envMap&&(h.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(h,x),u(h,x),x.isMeshPhysicalMaterial&&p(h,x,_)):x.isMeshMatcapMaterial?(r(h,x),m(h,x)):x.isMeshDepthMaterial?r(h,x):x.isMeshDistanceMaterial?(r(h,x),y(h,x)):x.isMeshNormalMaterial?r(h,x):x.isLineBasicMaterial?(a(h,x),x.isLineDashedMaterial&&o(h,x)):x.isPointsMaterial?l(h,x,M,v):x.isSpriteMaterial?c(h,x):x.isShadowMaterial?(h.color.value.copy(x.color),h.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(h,x){h.opacity.value=x.opacity,x.color&&h.diffuse.value.copy(x.color),x.emissive&&h.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(h.map.value=x.map,t(x.map,h.mapTransform)),x.alphaMap&&(h.alphaMap.value=x.alphaMap,t(x.alphaMap,h.alphaMapTransform)),x.bumpMap&&(h.bumpMap.value=x.bumpMap,t(x.bumpMap,h.bumpMapTransform),h.bumpScale.value=x.bumpScale,x.side===Ln&&(h.bumpScale.value*=-1)),x.normalMap&&(h.normalMap.value=x.normalMap,t(x.normalMap,h.normalMapTransform),h.normalScale.value.copy(x.normalScale),x.side===Ln&&h.normalScale.value.negate()),x.displacementMap&&(h.displacementMap.value=x.displacementMap,t(x.displacementMap,h.displacementMapTransform),h.displacementScale.value=x.displacementScale,h.displacementBias.value=x.displacementBias),x.emissiveMap&&(h.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,h.emissiveMapTransform)),x.specularMap&&(h.specularMap.value=x.specularMap,t(x.specularMap,h.specularMapTransform)),x.alphaTest>0&&(h.alphaTest.value=x.alphaTest);let M=e.get(x),v=M.envMap,_=M.envMapRotation;v&&(h.envMap.value=v,h.envMapRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(lp),h.reflectivity.value=x.reflectivity,h.ior.value=x.ior,h.refractionRatio.value=x.refractionRatio),x.lightMap&&(h.lightMap.value=x.lightMap,h.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,h.lightMapTransform)),x.aoMap&&(h.aoMap.value=x.aoMap,h.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,h.aoMapTransform))}function a(h,x){h.diffuse.value.copy(x.color),h.opacity.value=x.opacity,x.map&&(h.map.value=x.map,t(x.map,h.mapTransform))}function o(h,x){h.dashSize.value=x.dashSize,h.totalSize.value=x.dashSize+x.gapSize,h.scale.value=x.scale}function l(h,x,M,v){h.diffuse.value.copy(x.color),h.opacity.value=x.opacity,h.size.value=x.size*M,h.scale.value=v*.5,x.map&&(h.map.value=x.map,t(x.map,h.uvTransform)),x.alphaMap&&(h.alphaMap.value=x.alphaMap,t(x.alphaMap,h.alphaMapTransform)),x.alphaTest>0&&(h.alphaTest.value=x.alphaTest)}function c(h,x){h.diffuse.value.copy(x.color),h.opacity.value=x.opacity,h.rotation.value=x.rotation,x.map&&(h.map.value=x.map,t(x.map,h.mapTransform)),x.alphaMap&&(h.alphaMap.value=x.alphaMap,t(x.alphaMap,h.alphaMapTransform)),x.alphaTest>0&&(h.alphaTest.value=x.alphaTest)}function f(h,x){h.specular.value.copy(x.specular),h.shininess.value=Math.max(x.shininess,1e-4)}function d(h,x){x.gradientMap&&(h.gradientMap.value=x.gradientMap)}function u(h,x){h.metalness.value=x.metalness,x.metalnessMap&&(h.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,h.metalnessMapTransform)),h.roughness.value=x.roughness,x.roughnessMap&&(h.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,h.roughnessMapTransform)),x.envMap&&(h.envMapIntensity.value=x.envMapIntensity)}function p(h,x,M){h.ior.value=x.ior,x.diffuseRoughness>0&&(h.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),x.sheen>0&&(h.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),h.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(h.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,h.sheenColorMapTransform)),x.sheenRoughnessMap&&(h.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,h.sheenRoughnessMapTransform))),x.clearcoat>0&&(h.clearcoat.value=x.clearcoat,h.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(h.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,h.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(h.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Ln&&h.clearcoatNormalScale.value.negate())),x.dispersion>0&&(h.dispersion.value=x.dispersion),x.retroreflectivity>0&&(h.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(h.iridescence.value=x.iridescence,h.iridescenceIOR.value=x.iridescenceIOR,h.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(h.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,h.iridescenceMapTransform)),x.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),x.transmission>0&&(h.transmission.value=x.transmission,h.transmissionSamplerMap.value=M.texture,h.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(h.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,h.transmissionMapTransform)),h.thickness.value=x.thickness,x.thicknessMap&&(h.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=x.attenuationDistance,h.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(h.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(h.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=x.specularIntensity,h.specularColor.value.copy(x.specularColor),x.specularColorMap&&(h.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,h.specularColorMapTransform)),x.specularIntensityMap&&(h.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,h.specularIntensityMapTransform))}function m(h,x){x.matcap&&(h.matcap.value=x.matcap)}function y(h,x){let M=e.get(x).light;h.referencePosition.value.setFromMatrixPosition(M.matrixWorld),h.nearDistance.value=M.shadow.camera.near,h.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Wv(n,e,t,i){let s={},r={};function a(M,v){let _=v.program;i.uniformBlockBinding(M,_,s[M.id])}function o(M,v){let _=s[M.id];_===void 0&&(m(M),_=l(M),s[M.id]=_,M.addEventListener("dispose",h));let A=v.program;i.updateUBOMapping(M,A);let S=e.render.frame;r[M.id]!==S&&(c(M),r[M.id]=S)}function l(M){let v=n.createBuffer(),_=M.__size,A=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,_,A),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function c(M){let v=s[M.id],_=M.uniforms,A=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let S=0,g=_.length;S<g;S++){let w=_[S];if(Array.isArray(w))for(let L=0,R=w.length;L<R;L++)f(w[L],S,L,A);else f(w,S,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,v,_,A){if(u(M,v,_,A)===!0){let S=M.__offset,g=M.value;if(Array.isArray(g)){let w=0;for(let L=0;L<g.length;L++){let R=g[L],O=y(R,!0);d(R,M.__data,w),w+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,M.__data)}}function d(M,v,_){typeof M=="number"||typeof M=="boolean"?v[_]=M:M.isMatrix3?(v[_]=M.elements[0],v[_+1]=M.elements[1],v[_+2]=M.elements[2],v[_+3]=0,v[_+4]=M.elements[3],v[_+5]=M.elements[4],v[_+6]=M.elements[5],v[_+7]=0,v[_+8]=M.elements[6],v[_+9]=M.elements[7],v[_+10]=M.elements[8],v[_+11]=0):ArrayBuffer.isView(M)?v.set(M.subarray(0,v.length-_),_):M.toArray(v,_)}function u(M,v,_,A){let S=M.value,g=v+"_"+_;if(Array.isArray(S)){A[g]===void 0&&(A[g]=[]);let w=A[g],L=!1;for(let R=0;R<S.length;R++)p(S[R],w,R)===!0&&(L=!0);return L}return p(S,A,g)}function p(M,v,_){if(v[_]===void 0)return typeof M=="number"||typeof M=="boolean"?v[_]=M:ArrayBuffer.isView(M)?v[_]=M.slice():v[_]=M.clone(),!0;{let A=v[_];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return v[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function m(M){let v=M.uniforms,_=0,A=16;for(let g=0,w=v.length;g<w;g++){let L=Array.isArray(v[g])?v[g]:[v[g]];for(let R=0,O=L.length;R<O;R++){let V=L[R],z=Array.isArray(V.value)?V.value:[V.value],q=Array.isArray(v[g])||Array.isArray(V.value),Q=_;for(let K=0,fe=z.length;K<fe;K++){let ie=z[K],de=y(ie,q),Ie=_%A,We=Ie%de.boundary,yt=Ie+We;_+=We,yt!==0&&A-yt<de.storage&&(_+=A-yt),K===0&&(Q=_),_+=de.storage}let se=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new se((_-Q)/Float32Array.BYTES_PER_ELEMENT),V.__offset=Q}}let S=_%A;return S>0&&(_+=A-S),M.__size=_,M.__cache={},this}function y(M,v){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):pt("WebGLRenderer: Unsupported uniform value type.",M),v===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function h(M){let v=M.target;v.removeEventListener("dispose",h),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function x(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:x}}var Xv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function qv(){return Oi===null&&(Oi=new Na(Xv,16,16,As,bn),Oi.name="DFG_LUT",Oi.minFilter=Wn,Oi.magFilter=Wn,Oi.wrapS=Ai,Oi.wrapT=Ai,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var Jc=class{constructor(e={}){let{canvas:t=vd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=jn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let y=p,h=new Set([uc,hc,cc]),x=new Set([jn,Si,Vr,er,ac,oc]),M=new Uint32Array(4),v=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,g=[],w=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,O=!1,V=null,z=null,q=null,Q=null;this._outputColorSpace=dn;let se=0,K=0,fe=null,ie=-1,de=null,Ie=new sn,We=new sn,yt=null,ne=new Ye(0),Ue=0,He=t.width,ot=t.height,_e=1,ve=null,Wt=null,ge=new sn(0,0,He,ot),Je=new sn(0,0,He,ot),Mt=!1,ce=new xs,Ee=new Ul,be=!1,Xe=!1,De=new Yt,Tt=new D,ct=new sn,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ut=!1;function zt(){return fe===null?_e:1}let k=i;function nn(b,F){return t.getContext(b,F)}let Ct,ft,me,gt,et,lt,C,E,J,ye,he,Pe,Fe,oe,le,Ne,Qe,N,re,xe,Re,Oe,ke;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",At,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),k===null){let F="webgl2";if(k=nn(F,b),k===null)throw nn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(b){throw t.removeEventListener("webglcontextlost",At,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),_t("WebGLRenderer: "+b.message),b}function rt(){Ct=new i_(k),Ct.init(),Re=new zv(k,Ct),ft=new qx(k,Ct,e,Re),me=new Ov(k,Ct),ft.reversedDepthBuffer&&u&&me.buffers.depth.setReversed(!0),z=k.createFramebuffer(),q=k.createFramebuffer(),Q=k.createFramebuffer(),gt=new a_(k),et=new bv,lt=new Bv(k,Ct,me,et,ft,Re,gt),C=new n_(R),E=new r0(k),Oe=new Wx(k,E),J=new s_(k,E,gt,Oe),ye=new l_(k,J,E,Oe,gt),N=new o_(k,ft,lt),le=new Yx(et),he=new Sv(R,C,Ct,ft,Oe,le),Pe=new Vv(R,et),Fe=new Tv,oe=new Pv(Ct),Qe=new Vx(R,C,me,ye,m,l),Ne=new Fv(R,ye,ft),ke=new Wv(k,gt,ft,me),re=new Xx(k,Ct,gt),xe=new r_(k,Ct,gt),gt.programs=he.programs,R.capabilities=ft,R.extensions=Ct,R.properties=et,R.renderLists=Fe,R.shadowMap=Ne,R.state=me,R.info=gt}y!==jn&&(L=new h_(y,t.width,t.height,o,s,r));let Se=new Iu(R,k);this.xr=Se,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let b=Ct.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ct.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(b){b===void 0||b===_e||(_e=b,this.setSize(He,ot,!1))},this.getSize=function(b){return b.set(He,ot)},this.setSize=function(b,F,ee=!0){if(Se.isPresenting){pt("WebGLRenderer: Can't change size while VR device is presenting.");return}He=b,ot=F,t.width=Math.floor(b*_e),t.height=Math.floor(F*_e),ee===!0&&(t.style.width=b+"px",t.style.height=F+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(He*_e,ot*_e).floor()},this.setDrawingBufferSize=function(b,F,ee){He=b,ot=F,_e=ee,t.width=Math.floor(b*ee),t.height=Math.floor(F*ee),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.setEffects=function(b){if(y===jn){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let F=0;F<b.length;F++)if(b[F].isOutputPass===!0){pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Ie)},this.getViewport=function(b){return b.copy(ge)},this.setViewport=function(b,F,ee,X){b.isVector4?ge.set(b.x,b.y,b.z,b.w):ge.set(b,F,ee,X),me.viewport(Ie.copy(ge).multiplyScalar(zt()).round())},this.getScissor=function(b){return b.copy(Je)},this.setScissor=function(b,F,ee,X){b.isVector4?Je.set(b.x,b.y,b.z,b.w):Je.set(b,F,ee,X),me.scissor(We.copy(Je).multiplyScalar(zt()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(b){me.setScissorTest(Mt=b)},this.setOpaqueSort=function(b){ve=b},this.setTransparentSort=function(b){Wt=b},this.getClearColor=function(b){return b.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,ee=!0){let X=0;if(b){let $=!1;if(fe!==null){let Te=fe.texture.format;$=h.has(Te)}if($){let Te=fe.texture.type,$e=x.has(Te),Ae=Qe.getClearColor(),Ge=Qe.getClearAlpha(),U=Ae.r,W=Ae.g,j=Ae.b;$e?(M[0]=U,M[1]=W,M[2]=j,M[3]=Ge,k.clearBufferuiv(k.COLOR,0,M)):(v[0]=U,v[1]=W,v[2]=j,v[3]=Ge,k.clearBufferiv(k.COLOR,0,v))}else X|=k.COLOR_BUFFER_BIT}F&&(X|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),V=b},this.dispose=function(){t.removeEventListener("webglcontextlost",At,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),L!==null&&L.dispose(),Qe.dispose(),Fe.dispose(),oe.dispose(),lt.dispose(),et.dispose(),C.dispose(),ye.dispose(),J.dispose(),Oe.dispose(),ke.dispose(),he.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",oa),Se.removeEventListener("sessionend",zo),Zi.stop()};function At(b){b.preventDefault(),Ra("WebGLRenderer: Context Lost."),O=!0}function it(){Ra("WebGLRenderer: Context Restored."),O=!1;let b=gt.autoReset,F=Ne.enabled,ee=Ne.autoUpdate,X=Ne.needsUpdate,$=Ne.type;rt(),gt.autoReset=b,Ne.enabled=F,Ne.autoUpdate=ee,Ne.needsUpdate=X,Ne.type=$}function Ve(b){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function St(b){let F=b.target;F.removeEventListener("dispose",St),mn(F)}function mn(b){Jn(b),et.remove(b)}function Jn(b){let F=et.get(b).programs;F!==void 0&&(F.forEach(function(ee){he.releaseProgram(ee)}),(b.isShaderMaterial||b.isNodeMaterial)&&he.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,ee,X,$,Te){F===null&&(F=Lt);let $e=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ae=Be(b,F,ee,X,$);me.setMaterial(X,$e);let Ge=ee.index,U=1;if(X.wireframe===!0){if(Ge=J.getWireframeAttribute(ee),Ge===void 0)return;U=2}let W=ee.drawRange,j=ee.attributes.position,ae=W.start*U,we=(W.start+W.count)*U;Te!==null&&(ae=Math.max(ae,Te.start*U),we=Math.min(we,(Te.start+Te.count)*U)),Ge!==null?(ae=Math.max(ae,0),we=Math.min(we,Ge.count)):j!=null&&(ae=Math.max(ae,0),we=Math.min(we,j.count));let qe=we-ae;if(qe<0||qe===1/0)return;Oe.setup($,X,Ae,ee,Ge);let Ke,je=re;if(Ge!==null&&(Ke=E.get(Ge),je=xe,je.setIndex(Ke)),$.isMesh)X.wireframe===!0?(me.setLineWidth(X.wireframeLinewidth*zt()),je.setMode(k.LINES)):je.setMode(k.TRIANGLES);else if($.isLine){let xt=X.linewidth;xt===void 0&&(xt=1),me.setLineWidth(xt*zt()),$.isLineSegments?je.setMode(k.LINES):$.isLineLoop?je.setMode(k.LINE_LOOP):je.setMode(k.LINE_STRIP)}else $.isPoints?je.setMode(k.POINTS):$.isSprite&&je.setMode(k.TRIANGLES);if($.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))je.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let xt=$._multiDrawStarts,ze=$._multiDrawCounts,Ft=$._multiDrawCount,Rt=Ge?E.get(Ge).bytesPerElement:1,Un=et.get(X).currentProgram.getUniforms();for(let dt=0;dt<Ft;dt++)Un.setValue(k,"_gl_DrawID",dt),je.render(xt[dt]/Rt,ze[dt])}else if($.isInstancedMesh)je.renderInstances(ae,qe,$.count);else if(ee.isInstancedBufferGeometry){let xt=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,ze=Math.min(ee.instanceCount,xt);je.renderInstances(ae,qe,ze)}else je.render(ae,qe)};function Oo(b,F,ee,X){V!==null&&b.isNodeMaterial&&V.setObject(X,b),be===!0&&le.setState(b,ee,!1),b.transparent===!0&&b.side===Zt&&b.forceSinglePass===!1?(b.side=Ln,b.needsUpdate=!0,H(b,F,X),b.side=Ts,b.needsUpdate=!0,H(b,F,X),b.side=Zt):H(b,F,X)}this.compile=function(b,F,ee=null){ee===null&&(ee=b),V!==null&&V.renderStart(b,F,ee),S=oe.get(ee),S.init(F),w.push(S),ee.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),b!==ee&&b.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),S.setupLights(),V!==null&&V.updateLights(S.state.lightsArray),Xe=this.localClippingEnabled,be=le.init(this.clippingPlanes,Xe),be===!0&&le.setGlobalState(this.clippingPlanes,F),V!==null&&Ne.render(S.state.shadowsArray,ee,F);let X=new Set;return b.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Te=$.material;if(Te)if(Array.isArray(Te))for(let $e=0;$e<Te.length;$e++){let Ae=Te[$e];Oo(Ae,ee,F,$),X.add(Ae)}else Oo(Te,ee,F,$),X.add(Te)}),S=w.pop(),V!==null&&V.renderEnd(),X},this.compileAsync=function(b,F,ee=null){let X=this.compile(b,F,ee);return new Promise($=>{function Te(){if(X.forEach(function($e){let Ge=et.get($e).currentProgram;(Ge===void 0||Ge.isReady())&&X.delete($e)}),X.size===0){$(b);return}setTimeout(Te,10)}Ct.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let aa=null;function Bo(b){aa&&aa(b)}function oa(){Zi.stop()}function zo(){Zi.start()}let Zi=new Qd;Zi.setAnimationLoop(Bo),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(b){aa=b,Se.setAnimationLoop(b),b===null?Zi.stop():Zi.start()},Se.addEventListener("sessionstart",oa),Se.addEventListener("sessionend",zo),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;V!==null&&V.renderStart(b,F);let ee=Se.enabled===!0&&Se.isPresenting===!0,X=L!==null&&(fe===null||ee)&&L.begin(R,fe);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(F),F=Se.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,F,fe),S=oe.get(b,w.length),S.init(F),S.state.textureUnits=lt.getTextureUnits(),w.push(S),De.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Ee.setFromArrayCamera(F):ce.setFromProjectionMatrix(De,ui,F.reversedDepth),Xe=this.localClippingEnabled,be=le.init(this.clippingPlanes,Xe),A=Fe.get(b,g.length),A.init(),g.push(A),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){let $e=R.xr.getDepthSensingMesh();$e!==null&&T($e,F,-1/0,R.sortObjects)}T(b,F,0,R.sortObjects),A.finish(),V!==null&&V.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(ve,Wt),Ut=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,Ut&&Qe.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),be===!0&&le.beginShadows();let $=S.state.shadowsArray;if(Ne.render($,b,F),be===!0&&le.endShadows(),(X&&L.hasRenderPass())===!1){let $e=A.opaque,Ae=A.transmissive;if(S.setupLights(),F.isArrayCamera){let Ge=F.cameras;if(Ae.length>0)for(let U=0,W=Ge.length;U<W;U++){let j=Ge[U];P($e,Ae,b,j)}Ut&&Qe.render(b);for(let U=0,W=Ge.length;U<W;U++){let j=Ge[U];I(A,b,j,j.viewport)}}else Ae.length>0&&P($e,Ae,b,F),Ut&&Qe.render(b),I(A,b,F)}fe!==null&&K===0&&(lt.updateMultisampleRenderTarget(fe),lt.updateRenderTargetMipmap(fe)),X&&L.end(R),b.isScene===!0&&b.onAfterRender(R,b,F),Oe.resetDefaultState(),ie=-1,de=null,w.pop(),w.length>0?(S=w[w.length-1],lt.setTextureUnits(S.state.textureUnits),be===!0&&le.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,V!==null&&V.renderEnd()};function T(b,F,ee,X){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)ee=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)S.pushLight(b),b.castShadow&&S.pushShadow(b);else if(b.isSprite){let $e=F.isArrayCamera?Ee:ce;if(!b.frustumCulled||b.intersectsFrustum($e)){X&&ct.setFromMatrixPosition(b.matrixWorld).applyMatrix4(De);let Ae=ye.update(b),Ge=b.material;Ge.visible&&A.push(b,Ae,Ge,ee,ct.z,null,F)}}else if(b.isMesh||b.isLine||b.isPoints){let $e=F.isArrayCamera?Ee:ce;if(!b.frustumCulled||b.intersectsFrustum($e)){let Ae=ye.update(b),Ge=b.material;if(X&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ct.copy(b.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),ct.copy(Ae.boundingSphere.center)),ct.applyMatrix4(b.matrixWorld).applyMatrix4(De)),Array.isArray(Ge)){let U=Ae.groups;for(let W=0,j=U.length;W<j;W++){let ae=U[W],we=Ge[ae.materialIndex];we&&we.visible&&A.push(b,Ae,we,ee,ct.z,ae,F)}}else Ge.visible&&A.push(b,Ae,Ge,ee,ct.z,null,F)}}}let Te=b.children;for(let $e=0,Ae=Te.length;$e<Ae;$e++)T(Te[$e],F,ee,X)}function I(b,F,ee,X){let{opaque:$,transmissive:Te,transparent:$e}=b;S.setupLightsView(ee),be===!0&&le.setGlobalState(R.clippingPlanes,ee),X&&me.viewport(Ie.copy(X)),$.length>0&&B($,F,ee),Te.length>0&&B(Te,F,ee),$e.length>0&&B($e,F,ee),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function P(b,F,ee,X){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){let ae=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new _n(1,1,{generateMipmaps:!0,type:ae?bn:jn,minFilter:js,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Nt.workingColorSpace})}let Te=S.state.transmissionRenderTarget[X.id],$e=X.viewport||Ie;Te.setSize($e.z*R.transmissionResolutionScale,$e.w*R.transmissionResolutionScale);let Ae=R.getRenderTarget(),Ge=R.getActiveCubeFace(),U=R.getActiveMipmapLevel();R.setRenderTarget(Te),R.getClearColor(ne),Ue=R.getClearAlpha(),Ue<1&&R.setClearColor(16777215,.5),R.clear(),Ut&&Qe.render(ee);let W=R.toneMapping;R.toneMapping=Ui;let j=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),be===!0&&le.setGlobalState(R.clippingPlanes,X),B(b,ee,X),lt.updateMultisampleRenderTarget(Te),lt.updateRenderTargetMipmap(Te),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let we=0,qe=F.length;we<qe;we++){let Ke=F[we],{object:je,geometry:xt,material:ze,group:Ft}=Ke;if(ze.side===Zt&&je.layers.test(X.layers)){let Rt=ze.side;ze.side=Ln,ze.needsUpdate=!0,Z(je,ee,X,xt,ze,Ft),ze.side=Rt,ze.needsUpdate=!0,ae=!0}}ae===!0&&(lt.updateMultisampleRenderTarget(Te),lt.updateRenderTargetMipmap(Te))}R.setRenderTarget(Ae,Ge,U),R.setClearColor(ne,Ue),j!==void 0&&(X.viewport=j),R.toneMapping=W}function B(b,F,ee){let X=F.isScene===!0?F.overrideMaterial:null;for(let $=0,Te=b.length;$<Te;$++){let $e=b[$],{object:Ae,geometry:Ge,group:U}=$e,W=$e.material;W.allowOverride===!0&&X!==null&&(W=X),Ae.layers.test(ee.layers)&&Z(Ae,F,ee,Ge,W,U)}}function Z(b,F,ee,X,$,Te){V!==null&&$.isNodeMaterial&&V.setObject(b,$),b.onBeforeRender(R,F,ee,X,$,Te),b.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),$.onBeforeRender(R,F,ee,X,b,Te),$.transparent===!0&&$.side===Zt&&$.forceSinglePass===!1?($.side=Ln,$.needsUpdate=!0,R.renderBufferDirect(ee,F,X,$,b,Te),$.side=Ts,$.needsUpdate=!0,R.renderBufferDirect(ee,F,X,$,b,Te),$.side=Zt):R.renderBufferDirect(ee,F,X,$,b,Te),b.onAfterRender(R,F,ee,X,$,Te)}function G(b){let F=0;for(let ee of b)ee.texture!==null&&F++;return F}function H(b,F,ee){F.isScene!==!0&&(F=Lt);let X=et.get(b),$=S.state.lights,Te=S.state.shadowsArray,$e=$.state.version,Ae=he.getParameters(b,$.state,Te,F,ee,S.state.lightProbeGridArray),Ge=he.getProgramCacheKey(Ae),U=X.programs;X.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,X.fog=F.fog;let W=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;X.envMap=C.get(b.envMap||X.environment,W),X.envMapRotation=X.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,U===void 0&&(b.addEventListener("dispose",St),U=new Map,X.programs=U,X.programVariants=new Map);let j=U.get(Ge);if(j!==void 0){if(X.currentProgram===j&&X.lightsStateVersion===$e)return ue(b,Ae),j}else Ae.uniforms=he.getUniforms(b),V!==null&&b.isNodeMaterial&&V.build(b,ee,Ae),b.onBeforeCompile(Ae,R),j=he.acquireProgram(Ae,Ge),U.set(Ge,j),X.uniforms=Ae.uniforms;let ae=X.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ae.clippingPlanes=le.uniform),ue(b,Ae),X.needsLights=Le(b),X.lightsStateVersion=$e,X.needsLights&&(ae.ambientLightColor.value=$.state.ambient,ae.sunLights.value=$.state.sun,ae.sunLightShadows.value=$.state.sunShadow,ae.directionalLights.value=$.state.directional,ae.directionalLightShadows.value=$.state.directionalShadow,ae.spotLights.value=$.state.spot,ae.spotLightShadows.value=$.state.spotShadow,ae.rectAreaLights.value=$.state.rectArea,ae.ltc_1.value=$.state.rectAreaLTC1,ae.ltc_2.value=$.state.rectAreaLTC2,ae.pointLights.value=$.state.point,ae.pointLightShadows.value=$.state.pointShadow,ae.hemisphereLights.value=$.state.hemi,ae.sunShadowMatrix.value=$.state.sunShadowMatrix,ae.sunShadowCascade.value=$.state.sunShadowCascade,ae.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ae.spotLightMatrix.value=$.state.spotLightMatrix,ae.spotLightMap.value=$.state.spotLightMap,ae.pointShadowMatrix.value=$.state.pointShadowMatrix),X.numLightProbeGrids=G(S.state.lightProbeGridArray),X.currentProgram=j,X.uniformsList=null,j}function te(b,F,ee,X,$){let Te=et.get(b),$e=Te.currentProgram.id+","+X+","+$,Ae=Te.programVariants.get($e);return Ae===void 0?(Ae=H(b,F,ee),Te.programVariants.set($e,Ae)):(Te.currentProgram=Ae,Te.uniformsList=null,Te.outputColorSpace=X,Te.toneMapping=$),Ae}function Y(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=Wr.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function ue(b,F){let ee=et.get(b);ee.outputColorSpace=F.outputColorSpace,ee.batching=F.batching,ee.batchingColor=F.batchingColor,ee.instancing=F.instancing,ee.instancingColor=F.instancingColor,ee.instancingMorph=F.instancingMorph,ee.skinning=F.skinning,ee.morphTargets=F.morphTargets,ee.morphNormals=F.morphNormals,ee.morphColors=F.morphColors,ee.morphTargetsCount=F.morphTargetsCount,ee.numClippingPlanes=F.numClippingPlanes,ee.numIntersection=F.numClipIntersection,ee.vertexAlphas=F.vertexAlphas,ee.vertexTangents=F.vertexTangents,ee.toneMapping=F.toneMapping}function Be(b,F,ee,X,$){F.isScene!==!0&&(F=Lt),lt.resetTextureUnits();let Te=F.fog,$e=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?F.environment:null,Ae=fe===null?R.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Nt.workingColorSpace,Ge=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,U=C.get(X.envMap||$e,Ge),W=X.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,j=!!ee.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ae=!!ee.morphAttributes.position,we=!!ee.morphAttributes.normal,qe=!!ee.morphAttributes.color,Ke=Ui;X.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Ke=R.toneMapping);let je=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,xt=je!==void 0?je.length:0,ze=et.get(X),Ft=S.state.lights;if(be===!0&&(Xe===!0||b!==de)){let qt=b===de&&X.id===ie;le.setState(X,b,qt)}let Rt=!1,Un=!1;X.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Ft.state.version||$.isBatchedMesh&&ze.batching===!1||!$.isBatchedMesh&&ze.batching===!0||$.isBatchedMesh&&ze.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&ze.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&ze.instancing===!1||!$.isInstancedMesh&&ze.instancing===!0||$.isSkinnedMesh&&ze.skinning===!1||!$.isSkinnedMesh&&ze.skinning===!0||$.isInstancedMesh&&ze.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ze.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ze.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ze.instancingMorph===!1&&$.morphTexture!==null||ze.envMap!==U||X.fog===!0&&ze.fog!==Te||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==le.numPlanes||ze.numIntersection!==le.numIntersection)||ze.vertexAlphas!==W||ze.vertexTangents!==j||ze.morphTargets!==ae||ze.morphNormals!==we||ze.morphColors!==qe||ze.morphTargetsCount!==xt||ze.numLightProbeGrids!==G(S.state.lightProbeGridArray)?Rt=!0:(ze.outputColorSpace!==Ae||ze.toneMapping!==Ke)&&(Un=!0):(Rt=!0,ze.__version=X.version);let dt=ze.currentProgram;(Rt===!0||Un===!0)&&(dt=Un===!0?te(X,F,$,Ae,Ke):H(X,F,$),V&&X.isNodeMaterial&&V.onUpdateProgram(X,dt,ze));let Dt=!1,rn=!1,Xt=!1,tt=dt.getUniforms(),Jt=ze.uniforms;if(me.useProgram(dt.program)&&(Dt=!0,rn=!0,Xt=!0),X.id!==ie&&(ie=X.id,rn=!0),Dt||de!==b){me.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),tt.setValue(k,"projectionMatrix",b.projectionMatrix),tt.setValue(k,"viewMatrix",b.matrixWorldInverse);let en=tt.map.cameraPosition;en!==void 0&&en.setValue(k,Tt.setFromMatrixPosition(b.matrixWorld)),ft.logarithmicDepthBuffer&&tt.setValue(k,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&tt.setValue(k,"isOrthographic",b.isOrthographicCamera===!0),de!==b&&(de=b,rn=!0,Xt=!0)}if(ze.needsLights&&(Ft.state.sunShadowMap.length>0&&tt.setValue(k,"sunShadowMap",Ft.state.sunShadowMap,lt),Ft.state.directionalShadowMap.length>0&&tt.setValue(k,"directionalShadowMap",Ft.state.directionalShadowMap,lt),Ft.state.spotShadowMap.length>0&&tt.setValue(k,"spotShadowMap",Ft.state.spotShadowMap,lt),Ft.state.pointShadowMap.length>0&&tt.setValue(k,"pointShadowMap",Ft.state.pointShadowMap,lt)),$.isSkinnedMesh){tt.setOptional(k,$,"bindMatrix"),tt.setOptional(k,$,"bindMatrixInverse");let qt=$.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),tt.setValue(k,"boneTexture",qt.boneTexture,lt))}$.isBatchedMesh&&(tt.setOptional(k,$,"batchingTexture"),tt.setValue(k,"batchingTexture",$._matricesTexture,lt),tt.setOptional(k,$,"batchingIdTexture"),tt.setValue(k,"batchingIdTexture",$._indirectTexture,lt),tt.setOptional(k,$,"batchingColorTexture"),$._colorsTexture!==null&&tt.setValue(k,"batchingColorTexture",$._colorsTexture,lt));let jt=ee.morphAttributes;if((jt.position!==void 0||jt.normal!==void 0||jt.color!==void 0)&&N.update($,ee,dt),(rn||ze.receiveShadow!==$.receiveShadow)&&(ze.receiveShadow=$.receiveShadow,tt.setValue(k,"receiveShadow",$.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&F.environment!==null&&(Jt.envMapIntensity.value=F.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=qv()),rn){if(tt.setValue(k,"toneMappingExposure",R.toneMappingExposure),ze.needsLights&&nt(Jt,Xt),Te&&X.fog===!0&&Pe.refreshFogUniforms(Jt,Te),Pe.refreshMaterialUniforms(Jt,X,_e,ot,S.state.transmissionRenderTarget[b.id]),ze.needsLights&&ze.numLightProbeGrids>0){let qt=_,en=0;for(let wn of S.state.lightProbeGridArray)wn.texture!==null&&(qt.textures[en]=wn.texture,qt.min[en]=wn.boundingBox.min,qt.max[en]=wn.boundingBox.max,qt.resolution[en]=wn.resolution,qt.intensity[en]=wn.intensity,en++);for(let wn in qt)qt[wn].length=en;Jt.probesSH.value=qt.textures,Jt.probesMin.value=qt.min,Jt.probesMax.value=qt.max,Jt.probesResolution.value=qt.resolution,Jt.probesIntensity.value=qt.intensity}Wr.upload(k,Y(ze),Jt,lt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Wr.upload(k,Y(ze),Jt,lt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&tt.setValue(k,"center",$.center),tt.setValue(k,"modelViewMatrix",$.modelViewMatrix),tt.setValue(k,"normalMatrix",$.normalMatrix),tt.setValue(k,"modelMatrix",$.matrixWorld),X.uniformsGroups!==void 0){let qt=X.uniformsGroups;for(let en=0,wn=qt.length;en<wn;en++){let la=qt[en];ke.update(la,dt),ke.bind(la,dt)}}return dt}function nt(b,F){b.ambientLightColor.needsUpdate=F,b.sunLights.needsUpdate=F,b.sunLightShadows.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function Le(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(b,F,ee){let X=et.get(b);X.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),et.get(b.texture).__webglTexture=F,et.get(b.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:ee,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){let ee=et.get(b);ee.__webglFramebuffer=F,ee.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,ee=0){fe=b,se=F,K=ee;let X=null,$=!1,Te=!1;if(b){let Ae=et.get(b);if(Ae.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(k.FRAMEBUFFER,Ae.__webglFramebuffer),Ie.copy(b.viewport),We.copy(b.scissor),yt=b.scissorTest,me.viewport(Ie),me.scissor(We),me.setScissorTest(yt),ie=-1;return}else if(Ae.__webglFramebuffer===void 0)lt.setupRenderTarget(b);else if(Ae.__hasExternalTextures)lt.rebindTextures(b,et.get(b.texture).__webglTexture,et.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let W=b.depthTexture;if(Ae.__boundDepthTexture!==W){if(W!==null&&et.has(W)&&(b.width!==W.image.width||b.height!==W.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");lt.setupDepthRenderbuffer(b)}}let Ge=b.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Te=!0);let U=et.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(U[F])?X=U[F][ee]:X=U[F],$=!0):b.samples>0&&lt.useMultisampledRTT(b)===!1?X=et.get(b).__webglMultisampledFramebuffer:Array.isArray(U)?X=U[ee]:X=U,Ie.copy(b.viewport),We.copy(b.scissor),yt=b.scissorTest}else Ie.copy(ge).multiplyScalar(_e).round(),We.copy(Je).multiplyScalar(_e).round(),yt=Mt;if(ee!==0&&(X=z),me.bindFramebuffer(k.FRAMEBUFFER,X)&&me.drawBuffers(b,X),me.viewport(Ie),me.scissor(We),me.setScissorTest(yt),$){let Ae=et.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ae.__webglTexture,ee)}else if(Te){let Ae=F;for(let Ge=0;Ge<b.textures.length;Ge++){let U=et.get(b.textures[Ge]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ge,U.__webglTexture,ee,Ae)}}else if(b!==null&&ee!==0){let Ae=et.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ae.__webglTexture,ee)}ie=-1};function at(b){let F=et.get(b);return(F.__readFormat!==b.format||F.__readType!==b.type)&&(F.__readFormat=b.format,F.__readType=b.type,F.__formatReadable=ft.textureFormatReadable(b.format),F.__typeReadable=ft.textureTypeReadable(b.type)),F}this.readRenderTargetPixels=function(b,F,ee,X,$,Te,$e,Ae=0){if(!(b&&b.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=et.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&$e!==void 0&&(Ge=Ge[$e]),Array.isArray(Ge)&&(Ge=Ge[0]),Ge){let U=me.getBoundFramebuffer(k.READ_FRAMEBUFFER);me.bindFramebuffer(k.READ_FRAMEBUFFER,Ge);try{let W=b.textures[Ae],j=W.format,ae=W.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ae);let we=at(W);if(we.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-X&&ee>=0&&ee<=b.height-$&&k.readPixels(F,ee,X,$,Re.convert(j),Re.convert(ae),Te)}finally{me.bindFramebuffer(k.READ_FRAMEBUFFER,U)}}},this.readRenderTargetPixelsAsync=async function(b,F,ee,X,$,Te,$e,Ae=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=et.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&$e!==void 0&&(Ge=Ge[$e]),Array.isArray(Ge)&&(Ge=Ge[0]),Ge)if(F>=0&&F<=b.width-X&&ee>=0&&ee<=b.height-$){let U=me.getBoundFramebuffer(k.READ_FRAMEBUFFER);me.bindFramebuffer(k.READ_FRAMEBUFFER,Ge);let W=b.textures[Ae],j=W.format,ae=W.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ae);let we=at(W);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,qe),k.bufferData(k.PIXEL_PACK_BUFFER,Te.byteLength,k.STREAM_READ),k.readPixels(F,ee,X,$,Re.convert(j),Re.convert(ae),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(k.READ_FRAMEBUFFER,U);let Ke=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Md(k,Ke,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,qe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Te),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(qe),k.deleteSync(Ke),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,ee=0){let X=Math.pow(2,-ee),$=Math.floor(b.image.width*X),Te=Math.floor(b.image.height*X),$e=F!==null?F.x:0,Ae=F!==null?F.y:0;lt.setTexture2D(b,0),me.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,ee,0,0,$e,Ae,$,Te),me.unbindTexture()},this.copyTextureToTexture=function(b,F,ee=null,X=null,$=0,Te=0){let $e,Ae,Ge,U,W,j,ae,we,qe,Ke=b.isCompressedTexture?b.mipmaps[Te]:b.image;if(ee!==null)$e=ee.max.x-ee.min.x,Ae=ee.max.y-ee.min.y,Ge=ee.isBox3?ee.max.z-ee.min.z:1,U=ee.min.x,W=ee.min.y,j=ee.isBox3?ee.min.z:0;else{let tt=Math.pow(2,-$);$e=Math.floor(b.width*tt),Ae=Math.floor(b.height*tt),b.isDataArrayTexture?Ge=Ke.depth:b.isData3DTexture?Ge=Math.floor(Ke.depth*tt):Ge=1,U=0,W=0,j=0}X!==null?(ae=X.x,we=X.y,qe=X.z):(ae=0,we=0,qe=0);let je=Re.convert(F.format),xt=Re.convert(F.type),ze;F.isData3DTexture?(lt.setTexture3D(F,0),ze=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(lt.setTexture2DArray(F,0),ze=k.TEXTURE_2D_ARRAY):(lt.setTexture2D(F,0),ze=k.TEXTURE_2D),me.activeTexture(k.TEXTURE0),me.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),me.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),me.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let Ft=me.getParameter(k.UNPACK_ROW_LENGTH),Rt=me.getParameter(k.UNPACK_IMAGE_HEIGHT),Un=me.getParameter(k.UNPACK_SKIP_PIXELS),dt=me.getParameter(k.UNPACK_SKIP_ROWS),Dt=me.getParameter(k.UNPACK_SKIP_IMAGES);me.pixelStorei(k.UNPACK_ROW_LENGTH,Ke.width),me.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ke.height),me.pixelStorei(k.UNPACK_SKIP_PIXELS,U),me.pixelStorei(k.UNPACK_SKIP_ROWS,W),me.pixelStorei(k.UNPACK_SKIP_IMAGES,j);let rn=b.isDataArrayTexture||b.isData3DTexture,Xt=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){let tt=et.get(b),Jt=et.get(F),jt=et.get(tt.__renderTarget),qt=et.get(Jt.__renderTarget);me.bindFramebuffer(k.READ_FRAMEBUFFER,jt.__webglFramebuffer),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let en=0;en<Ge;en++)rn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,et.get(b).__webglTexture,$,j+en),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,et.get(F).__webglTexture,Te,qe+en)),k.blitFramebuffer(U,W,U+$e,W+Ae,ae,we,ae+$e,we+Ae,k.DEPTH_BUFFER_BIT,k.NEAREST);me.bindFramebuffer(k.READ_FRAMEBUFFER,null),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if($!==0||b.isRenderTargetTexture||et.has(b)){let tt=et.get(b),Jt=et.get(F);me.bindFramebuffer(k.READ_FRAMEBUFFER,q),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,Q);for(let jt=0;jt<Ge;jt++)rn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,tt.__webglTexture,$,j+jt):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,tt.__webglTexture,$),Xt?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Jt.__webglTexture,Te,qe+jt):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Jt.__webglTexture,Te),$!==0?k.blitFramebuffer(U,W,U+$e,W+Ae,ae,we,ae+$e,we+Ae,k.COLOR_BUFFER_BIT,k.NEAREST):Xt?k.copyTexSubImage3D(ze,Te,ae,we,qe+jt,U,W,$e,Ae):k.copyTexSubImage2D(ze,Te,ae,we,U,W,$e,Ae);me.bindFramebuffer(k.READ_FRAMEBUFFER,null),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Xt?b.isDataTexture||b.isData3DTexture?k.texSubImage3D(ze,Te,ae,we,qe,$e,Ae,Ge,je,xt,Ke.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(ze,Te,ae,we,qe,Ke.width,Ke.height,Ge,je,Ke.data):k.texSubImage3D(ze,Te,ae,we,qe,$e,Ae,Ge,je,xt,Ke):b.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Te,ae,we,$e,Ae,je,xt,Ke.data):b.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Te,ae,we,Ke.width,Ke.height,je,Ke.data):k.texSubImage2D(k.TEXTURE_2D,Te,ae,we,$e,Ae,je,xt,Ke);me.pixelStorei(k.UNPACK_ROW_LENGTH,Ft),me.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Rt),me.pixelStorei(k.UNPACK_SKIP_PIXELS,Un),me.pixelStorei(k.UNPACK_SKIP_ROWS,dt),me.pixelStorei(k.UNPACK_SKIP_IMAGES,Dt),Te===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&k.generateMipmap(ze),me.unbindTexture()},this.initRenderTarget=function(b){et.get(b).__webglFramebuffer===void 0&&lt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?lt.setTextureCube(b,0):b.isData3DTexture?lt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?lt.setTexture2DArray(b,0):lt.setTexture2D(b,0),me.unbindTexture()},this.resetState=function(){se=0,K=0,fe=null,me.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}};var Zr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var oi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Yv=new Js(-1,1,1,-1,0,1),Lu=class extends Ht{constructor(){super(),this.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new mt([0,2,0,0,2,0],2))}},Zv=new Lu,Rs=class{constructor(e){this._mesh=new st(Zv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Yv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Jr=class extends oi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof an?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=hs.clone(e.uniforms),this.material=new an({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Rs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var So=class extends oi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Qc=class extends oi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var $r=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new pe);this._width=i.width,this._height=i.height,t=new _n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:bn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Jr(Zr),this.copyPass.material.blending=as,this.timer=new no}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}So!==void 0&&(a instanceof So?i=!0:a instanceof Qc&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Kr=class extends oi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ye}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var cp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ye(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Cs=class n extends oi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new pe(e.x,e.y):new pe(256,256),this.clearColor=new Ye(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new _n(r,a,{type:bn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let d=new _n(r,a,{type:bn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new _n(r,a,{type:bn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=cp;this.highPassUniforms=hs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new an({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new pe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=hs.clone(Zr.uniforms),this.blendMaterial=new an({uniforms:this.copyUniforms,vertexShader:Zr.vertexShader,fragmentShader:Zr.fragmentShader,premultipliedAlpha:!0,blending:Rn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ye,this._oldClearAlpha=1,this._basic=new wt,this._fsQuad=new Rs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new pe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new an({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new pe(.5,.5)},direction:{value:new pe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};Cs.BlurDirectionX=new pe(1,0);Cs.BlurDirectionY=new pe(0,1);var bo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var jc=class extends oi{constructor(){super(),this.isOutputPass=!0,this.uniforms=hs.clone(bo.uniforms),this.material=new Br({name:bo.name,uniforms:this.uniforms,vertexShader:bo.vertexShader,fragmentShader:bo.fragmentShader}),this._fsQuad=new Rs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Nt.getTransfer(this._outputColorSpace)===$t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===io?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===so?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ro?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ao?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===lo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Qs?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===oo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function on(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ht;l.morphTargetsRelative=o;let c=0;for(let f=0;f<n.length;++f){let d=n[f],u=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,f),c+=m}}if(t){let f=0,d=[];for(let u=0;u<n.length;++u){let p=n[u].index;for(let m=0;m<p.count;++m)d.push(p.getX(m)+f);f+=n[u].attributes.position.count}l.setIndex(d)}for(let f in r){let d=hp(r[f]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,d)}for(let f in a){let d=a[f][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<d;++u){let p=[];for(let y=0;y<a[f].length;++y)p.push(a[f][y][u]);let m=hp(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(m)}}}return l}function hp(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let f=n[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=f.isInterleavedBufferAttribute?qn:f.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}let a=new e(r),o=new hn(a,t,i),l=0;for(let c=0;c<n.length;++c){let f=n[c];if(f.isInterleavedBufferAttribute){let d=l/t;for(let u=0,p=f.count;u<p;u++)for(let m=0;m<t;m++){let y=f.getComponent(u,m);o.setComponent(u+d,m,y)}}else a.set(f.array,l);l+=f.count*t}return s!==void 0&&(o.gpuType=s),o}var dp=new Float64Array(1),up=new Int32Array(dp.buffer);function eh(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t=n.getIndex(),i=Object.values(n.attributes),s=0;for(let S of i)s+=S.itemSize;let r=i.length>0?i[0].count:0,a=t?t.count:r,o=e*.5,l=Math.pow(10,Math.log10(1/e)),c=o*l,f=new Float64Array(r*s),d=0;for(let S of i){let g=S.itemSize;for(let w=0;w<r;w++)for(let L=0;L<g;L++){let R=Math.trunc(S.getComponent(w,L)*l+c)+0;f[w*s+d+L]=R===R?R:.5}d+=g}let u=1;for(;u<r*2;)u<<=1;let p=u-1,m=new Uint32Array(u).fill(4294967295),y=new Uint32Array(r).fill(4294967295),h=new Uint32Array(r),x=new Uint32Array(a),M=0;for(let S=0;S<a;S++){let g=t?t.getX(S):S,w=y[g];if(w===4294967295){let L=g*s,R=-2128831035;for(let V=0;V<s;V++)dp[0]=f[L+V],R^=up[0]^up[1],R=Math.imul(R,2654435761),R^=R>>>16;R=Math.imul(R,2246822507),R^=R>>>13,R=Math.imul(R,3266489909),R^=R>>>16;let O=R&p;for(;;){let V=m[O];if(V===4294967295){h[M]=g,w=M++,m[O]=g;break}let z=V*s,q=!0;for(let Q=0;Q<s;Q++)if(f[z+Q]!==f[L+Q]){q=!1;break}if(q){w=y[V];break}O=O+1&p}y[g]=w}x[S]=w}let v=h.subarray(0,M),_=new Map,A=n.clone();for(let S in n.attributes)A.setAttribute(S,fp(n.attributes[S],v,_));for(let S in n.morphAttributes)A.morphAttributes[S]=n.morphAttributes[S].map(g=>fp(g,v,_));return A.setIndex(M>65535?new Xs(x.buffer,1):new Ws(x,1)),A}function fp(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,a=i?t.get(s):void 0;if(a===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let f=0;f<r;f++)l[c*r+f]=s.array[e[c]*r+f];a=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),a.setUsage(s.usage),i&&t.set(s,a)}let o=i?new n.constructor(a,n.itemSize,n.offset,n.normalized):a;return o.name=n.name,i||(o.gpuType=n.gpuType),o}var un="#05060a",ht=Math.PI*2,di={melee:{c:"#ff2a55",d:"#8c1030",l:"#ff8fa6"},gun:{c:"#14c4f5",d:"#0a5b86",l:"#a6f1ff"},blast:{c:"#ffb400",d:"#a35400",l:"#ffe98a"}};function Ce(n,e,t,i=5,s=!0){n.beginPath(),e.forEach((r,a)=>r.length===2?n[a?"lineTo":"moveTo"](r[0],r[1]):n.quadraticCurveTo(...r)),s&&n.closePath(),t&&(n.fillStyle=t,n.fill()),i&&(n.lineWidth=i,n.strokeStyle=un,n.lineJoin="round",n.stroke())}function fi(n,e,t,i,s,r,a,o,l=.38,c=.72){let f=n.createLinearGradient(e,t,i,s);return f.addColorStop(0,r),f.addColorStop(l,r),f.addColorStop(l+.01,a),f.addColorStop(c,a),f.addColorStop(c+.01,o),f.addColorStop(1,o),f}function ei(n,e,t,i=0){for(let s=0;s<e;s++)n.save(),n.rotate(s/e*ht+i),(Is[0]||Is[1]!==1)&&(n.translate(Is[0],0),n.scale(1-Is[0]*.006,Is[1])),t(s),n.restore()}function To(n,e,t,i,s,r,a=5){n.lineCap="butt",a&&(n.beginPath(),n.arc(0,0,e,t,i),n.lineWidth=s+a*2,n.strokeStyle=un,n.stroke()),n.beginPath(),n.arc(0,0,e,t,i),n.lineWidth=s,n.strokeStyle=r,n.stroke()}function li(n,e,t,i){n.save(),n.shadowColor=e,n.shadowBlur=t,i(),n.restore()}function Jv(n,e,t){To(n,76,0,ht,25,"#2c3440",5.5),To(n,85.5,0,ht,6,"#a9b7c6",0),To(n,81.5,0,ht,2.5,"#5c697a",0),To(n,66,0,ht,5,"#141922",0),ei(n,t*6,()=>{n.beginPath(),n.moveTo(68,0),n.lineTo(80,0),n.lineWidth=2,n.strokeStyle="rgba(5,6,10,.7)",n.stroke()}),ei(n,t,()=>{let i=ht/t*.33,s=65,r=88;n.beginPath(),n.arc(0,0,r,-i,i),n.lineTo(Math.cos(i*.8)*s,Math.sin(i*.8)*s),n.arc(0,0,s,i*.8,-i*.8,!0),n.closePath(),n.fillStyle=e.c,n.fill(),n.save(),n.clip(),n.beginPath(),n.arc(0,0,66,-i,i),n.lineWidth=11,n.strokeStyle=e.d,n.stroke(),n.fillStyle=e.d;for(let a=72;a<80;a+=3.6)for(let o=-i;o<i;o+=.052){let l=(80-a)/9*1.5;n.beginPath(),n.arc(Math.cos(o+a%2*.02)*a,Math.sin(o+a%2*.02)*a,l,0,ht),n.fill()}n.beginPath(),n.arc(0,0,87,-i,i),n.lineWidth=5,n.strokeStyle=e.l,n.stroke(),n.beginPath(),n.moveTo(64,-7),n.lineTo(76,-7),n.lineTo(80,0),n.lineTo(76,7),n.lineTo(64,7),n.lineWidth=2.6,n.strokeStyle=un,n.stroke(),n.restore(),n.beginPath(),n.arc(0,0,r,-i,i),n.lineTo(Math.cos(i*.8)*s,Math.sin(i*.8)*s),n.arc(0,0,s,i*.8,-i*.8,!0),n.closePath(),n.lineWidth=4,n.strokeStyle=un,n.stroke()}),ei(n,t,()=>{n.beginPath(),n.arc(77,0,4.6,0,ht),n.fillStyle="#d5dfea",n.fill(),n.lineWidth=2.6,n.strokeStyle=un,n.stroke()},ht/t/2)}var $v={vibrosword(n){let e=di.melee;ei(n,2,()=>{let t=[[60,-62],[104,-70,118,-22],[127,12,104,58],[112,16,94,-14],[84,-34,60,-34]];li(n,e.c,14,()=>Ce(n,t,"#e9f2fb",6)),n.save(),Ce(n,t,null,0),n.clip(),Ce(n,[[60,-62],[100,-64,110,-20],[117,10,104,58],[104,14,92,-10],[82,-30,60,-34]],"#9fb0c4",0),n.restore(),Ce(n,t,null,6),n.beginPath(),n.moveTo(72,-58),n.quadraticCurveTo(108,-60,116,-20),n.quadraticCurveTo(122,8,108,44),n.lineWidth=4,n.strokeStyle=e.c,n.stroke()})},chainaxe(n){let e=di.melee;ei(n,3,()=>{let t=[];for(let i=0;i<=9;i++){let s=-.46+.92*i/9;if(t.push([Math.cos(s)*118,Math.sin(s)*118]),i<9){let r=s+.055;t.push([Math.cos(r)*127,Math.sin(r)*127])}}Ce(n,[[72,-16],[92,-44],...t,[92,44],[72,16]],"#d5dee8",5.5),Ce(n,[[74,-12],[92,-34],[108,-36],[112,0],[108,36],[92,34],[74,12]],e.c,4.5),Ce(n,[[78,4],[110,6],[106,32],[93,30]],e.d,0),Ce(n,[[90,-28],[105,-30],[107,-22],[88,-20]],e.l,0)})},plasmascythe(n){let e={c:"#b44dff",d:"#5a1a99",l:"#e6c2ff"};ei(n,2,()=>{let t=[[58,60],[122,40,118,-26],[112,-60,78,-92],[96,-50,92,-18],[88,22,58,38]];li(n,"#c86bff",24,()=>Ce(n,t,e.c,5.5)),n.save(),Ce(n,t,null,0),n.clip(),Ce(n,[[64,62],[132,40,126,-30],[118,-64,78,-92],[106,-52,104,-20],[100,26,60,50]],"#fbe9ff",0),n.restore(),Ce(n,t,null,5.5)})},hydrohammer(n){let e=di.melee;ei(n,4,()=>{Ce(n,[[84,-11],[104,-11],[104,11],[84,11]],fi(n,0,-11,0,11,"#f3f8ff","#a9b7c6","#5f6c7c"),5),Ce(n,[[101,-29],[120,-29],[126,-22],[126,22],[120,29],[101,29]],fi(n,0,-29,0,29,e.l,e.c,e.d,.2,.68),5.5),Ce(n,[[107,-29],[112,-29],[112,29],[107,29]],"#fcee0a",3)})},gatling(n){let e=di.gun;ei(n,6,()=>{for(let t of[-9,0,9])Ce(n,[[88,t-4.5],[122,t-4.5],[122,t+4.5],[88,t+4.5]],fi(n,0,t-4.5,0,t+4.5,"#eef5fb","#93a2b3","#525f6e"),3.5);Ce(n,[[108,-16],[114,-16],[114,16],[108,16]],e.c,4),n.fillStyle="#ffd23d";for(let t of[-9,0,9])n.beginPath(),n.arc(123,t,2.6,0,ht),n.fill()})},shotgun(n){let e={c:"#ff7a1a",d:"#9c3600",l:"#ffc78f"};ei(n,6,()=>{Ce(n,[[88,-14],[112,-14],[112,14],[88,14]],fi(n,0,-14,0,14,e.l,e.c,e.d,.25,.7),5),Ce(n,[[110,-16],[123,-16],[123,16],[110,16]],fi(n,0,-16,0,16,"#fff3a8","#f0c02a","#9a6a08"),5)})},railgun(n){let e=di.gun;n.save(),Ce(n,[[-126,-20],[-104,-42],[-78,-36],[-78,36],[-104,42],[-126,20]],e.d,5.5),Ce(n,[[-118,-14],[-102,-30],[-92,-28],[-92,28],[-102,30],[-118,14]],e.c,4),li(n,"#6ff",22,()=>Ce(n,[[84,-7],[126,-7],[126,7],[84,7]],"#eaffff",0));for(let t of[-1,1]){n.save(),n.scale(1,t),Ce(n,[[76,8],[126,8],[126,20],[112,27],[76,34]],t<0?"#c4d0dd":"#7d8b9b",5.5);for(let i of[90,102,114])Ce(n,[[i,9],[i+5,9],[i+5,19],[i,19]],e.c,2.5);n.restore()}n.restore()},smartpistol(n){let e={c:"#2fe39a",d:"#0c7a55",l:"#b5ffdc"};ei(n,2,()=>{Ce(n,[[84,30],[100,34],[110,16],[126,10],[124,-52],[104,-56],[98,-18],[84,-10]],fi(n,84,0,126,0,"#5d6b7b","#aebccb","#eef4fa",.35,.75),5.5),Ce(n,[[108,-52],[120,-50],[121,-4],[109,0]],e.c,4),li(n,e.c,14,()=>{n.fillStyle="#eafff6",n.beginPath(),n.arc(114,-58,5,0,ht),n.fill()})})},missilepod(n){let e=di.blast;ei(n,4,()=>{for(let t of[-17,0,17])Ce(n,[[104,t-7],[114,t-7],[128,t-5,128,t],[128,t+5,114,t+7],[104,t+7]],"#ff2a55",4);Ce(n,[[84,-30],[110,-30],[110,30],[84,30]],fi(n,0,-30,0,30,e.l,e.c,e.d,.2,.7),5.5),n.fillStyle=un;for(let t of[-20,0,20])Ce(n,[[90,t-5],[104,t-9],[104,t+1],[90,t+5]],un,0)})},grenade(n){let e={c:"#8bd943",d:"#3e7413",l:"#dcff9f"};ei(n,6,()=>{n.beginPath(),n.arc(106,0,20,0,ht),n.fillStyle=e.c,n.fill(),n.save(),n.clip(),n.beginPath(),n.arc(98,6,20,0,ht),n.fillStyle=e.d,n.globalAlpha=.55,n.fill(),n.globalAlpha=1,n.beginPath(),n.arc(112,-8,6,0,ht),n.fillStyle=e.l,n.fill(),n.restore(),n.lineWidth=5.5,n.strokeStyle=un,n.beginPath(),n.arc(106,0,20,0,ht),n.stroke(),Ce(n,[[103,-20],[108,-20],[108,20],[103,20]],"#fcee0a",3)})},flamer(n){let e={c:"#ff5a1f",d:"#94220a",l:"#ffc06b"};ei(n,3,()=>{let t=[[98,-18],[122,-10,126,26],[128,54,104,78],[112,44,96,30],[92,10,98,-18]];li(n,"#ff7a1a",20,()=>Ce(n,t,"#ff4a1a",5.5)),Ce(n,[[102,-8],[116,2,118,26],[118,42,108,58],[112,34,101,24],[99,10,102,-8]],"#ffd23d",0),Ce(n,[[80,-34],[104,-38],[116,-18],[110,2],[80,6]],fi(n,0,-38,0,6,"#dfe8f1","#8e9cad","#4d5967",.3,.7),5.5)})},emp(n){let e={c:"#3d7bff",d:"#152f93",l:"#b8d2ff"};To(n,112,0,ht,9,"#1b2b66",5),li(n,"#6fb0ff",20,()=>{n.beginPath();for(let t=0;t<=48;t++){let i=t/48*ht,s=112+(t%2?7:-7);n.lineTo(Math.cos(i)*s,Math.sin(i)*s)}n.closePath(),n.lineWidth=4,n.strokeStyle="#dff0ff",n.lineJoin="miter",n.stroke()}),ei(n,6,()=>{Ce(n,[[92,-13],[122,-15],[127,0],[122,15],[92,13]],fi(n,0,-15,0,15,e.l,e.c,e.d,.25,.7),5.5),Ce(n,[[104,-9],[115,-9],[115,9],[104,9]],"#eaf6ff",3)})}},Kv={vibrosword:[di.melee,4],chainaxe:[di.melee,3],plasmascythe:[{c:"#b44dff",d:"#5a1a99",l:"#e6c2ff"},4],hydrohammer:[di.melee,4],gatling:[di.gun,6],shotgun:[{c:"#ff7a1a",d:"#9c3600",l:"#ffc78f"},6],railgun:[di.gun,5],smartpistol:[{c:"#2fe39a",d:"#0c7a55",l:"#b5ffdc"},4],missilepod:[di.blast,4],grenade:[{c:"#8bd943",d:"#3e7413",l:"#dcff9f"},6],flamer:[{c:"#ff5a1f",d:"#94220a",l:"#ffc06b"},3],emp:[{c:"#3d7bff",d:"#152f93",l:"#b8d2ff"},6]},Qv={vibrosword:[-9,1.12],chainaxe:[-10,1.2],plasmascythe:[-6,1.1],hydrohammer:[-10,1.25],gatling:[-13,1.35],shotgun:[-12,1.15],railgun:[0,1.15],smartpistol:[-8,1.15],missilepod:[-10,1.25],grenade:[-7,1.25],flamer:[-6,1.12],emp:[-4,1.2]},Is=[0,1];function Nu(n,e){Is=[0,1],Jv(n,...Kv[e]),Is=Qv[e],$v[e](n),Is=[0,1]}var Kt=41,ut=(n,e,t,i=0)=>{for(let s=0;s<e;s++)n.save(),n.rotate(s/e*ht+i),t(s),n.restore()};function Gt(n,e,t,i,s=5){n.beginPath(),n.arc(0,0,t,0,ht),n.arc(0,0,e,0,ht,!0),n.fillStyle=i,n.fill(),s&&(n.lineWidth=s,n.strokeStyle=un,n.beginPath(),n.arc(0,0,t,0,ht),n.stroke(),n.beginPath(),n.arc(0,0,e,0,ht),n.stroke())}function Ot(n,e,t,i,s,r=4){n.beginPath(),n.arc(e,t,i,0,ht),s&&(n.fillStyle=s,n.fill()),r&&(n.lineWidth=r,n.strokeStyle=un,n.stroke())}function bt(n,e,t,i,s=0){n.lineJoin=n.lineCap="round";let r=()=>{n.beginPath(),e.forEach((a,o)=>a.length===2?n[o?"lineTo":"moveTo"](a[0],a[1]):a.length===4?n.quadraticCurveTo(...a):n.bezierCurveTo(...a))};s&&(r(),n.lineWidth=t+s*2,n.strokeStyle=un,n.stroke()),r(),n.lineWidth=t,n.strokeStyle=i,n.stroke()}function th(n,e,t,i,s,r,a,o=5){let l=()=>{n.beginPath(),n.arc(0,0,t,-i,i),n.arc(0,0,e,i,-i,!0),n.closePath()};l(),n.fillStyle=s,n.fill(),n.save(),n.clip();let c=t-e;n.lineWidth=c*.5,n.strokeStyle=r,n.beginPath(),n.arc(0,0,e,-i,i),n.stroke(),n.fillStyle=r;for(let f=0;f<4;f++){let d=e+c*(.32+f*.1),u=.07*80/d;for(let p=-i-u;p<i+u;p+=u)n.beginPath(),n.arc(Math.cos(p+f%2*u/2)*d,Math.sin(p+f%2*u/2)*d,c*.055*(1-f*.2),0,ht),n.fill()}n.lineWidth=c*.2,n.strokeStyle=a,n.beginPath(),n.arc(0,0,t-1,-i,i),n.stroke(),n.restore(),o&&(l(),n.lineWidth=o,n.strokeStyle=un,n.lineJoin="round",n.stroke())}function jv(n,e){e.forEach((t,i)=>t.length===2?n[i?"lineTo":"moveTo"](t[0],t[1]):n.quadraticCurveTo(...t)),n.closePath()}function zi(n,e,t){n.save(),n.beginPath(),jv(n,e),n.clip(),t(),n.restore()}function Eo(n,e,t,i=5,s="#d5dfea"){Ot(n,e,t,i,s,3),bt(n,[[e-i*.5,t],[e+i*.5,t]],1.8,un)}function ln(n,e,t,i=56){Gt(n,Kt,i,"#1b222d",5),n.beginPath(),n.arc(0,0,(Kt+i)/2+1,0,ht),n.lineWidth=5,n.strokeStyle=e,n.stroke(),n.beginPath(),n.arc(0,0,(Kt+i)/2+2,0,ht),n.lineWidth=1.6,n.strokeStyle=t,n.stroke()}var Du=(n,e,t,i,s,r,a=0,o='900 %px "Arial Black", Arial')=>{n.save(),n.translate(t,i),n.rotate(a),n.font=o.replace("%",s),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.lineWidth=s*.26,n.strokeStyle=un,n.strokeText(e,0,0),n.fillStyle=r,n.fillText(e,0,0),n.restore()},ey={berserker(n){Gt(n,Kt,96,"#4a0d1a"),ut(n,6,()=>{let e=[[52,-26],[84,-52],[96,-42],[124,-30],[112,-12],[124,8],[98,12],[88,30],[62,22]];Ce(n,e,"#ff3348",0),zi(n,e,()=>{Ce(n,[[50,2],[92,-10],[130,0],[98,40],[50,34]],"#a30f2b",0),bt(n,[[62,-28],[86,-46],[98,-38],[122,-29]],7,"#ff9aa6")}),Ce(n,e,null,5.5),bt(n,[[70,-12],[84,-18],[92,-8],[106,-14]],3.5,un)}),ln(n,"#d5dee8","#fff"),ut(n,6,()=>Ce(n,[[52,-7],[70,0],[52,7]],"#eef4fa",4),.52)},guardian(n){Gt(n,Kt,100,"#3c4756"),ut(n,6,()=>{th(n,66,108,.24,"#fcee0a","#b28a00","#fffbb0")},ht/12),ut(n,6,()=>{let e=[[58,-22],[92,-34],[118,-26],[126,0],[118,26],[92,34],[58,22]];Ce(n,e,"#8fa3b8",0),zi(n,e,()=>{n.fillStyle="#56677b",n.fillRect(50,4,80,40),bt(n,[[92,-31],[116,-23],[123,0]],7,"#e3edf6")}),Ce(n,e,null,5.5),Ce(n,[[80,-12],[104,-12],[110,0],[104,12],[80,12]],"#4da3ff",4)}),ln(n,"#4da3ff","#dff0ff")},assassin(n){Gt(n,Kt,86,"#191327"),ut(n,6,e=>{let t=[[46,10],[70,-44,126,-34],[104,-12,100,18],[92,46,58,42]];Ce(n,t,e%2?"#2b2440":"#b066ff",0),zi(n,t,()=>{Ce(n,[[46,14],[78,-20,128,-34],[100,0,98,22],[90,50,50,46]],e%2?"#15101f":"#6a2bb8",0),bt(n,[[56,-4],[76,-36,122,-35]],6,e%2?"#6b5a99":"#ead2ff")}),Ce(n,t,null,5.5)}),ln(n,"#b066ff","#f1e2ff")},mage(n){Gt(n,Kt,104,"#0c3b46"),n.save(),n.globalAlpha=1;for(let e of[74,98]){let t=[0,1,2,3,4,5].map(i=>[Math.cos(i*ht/6)*e,Math.sin(i*ht/6)*e]);li(n,"#29e0d0",10,()=>bt(n,[...t,t[0]],4,"#29e0d0"))}n.restore(),ut(n,6,e=>{let t=[[84,-20],[114,-24],[124,-12],[124,12],[114,24],[84,20]];Ce(n,t,"#1fbcae",0),zi(n,t,()=>{n.fillStyle="#0d7a75",n.fillRect(80,4,50,30),bt(n,[[90,-20],[114,-21],[121,-12]],5,"#c4fff8")}),Ce(n,t,null,5.5);let i=[[[95,-9],[113,0],[95,9]],[[95,0],[113,0]],[[95,-9],[113,-9],[95,9],[113,9]],[[104,-10],[104,10]],[[95,-9],[113,9]],[[113,-9],[95,0],[113,9]]][e];bt(n,i,4.5,"#eafffc",2.5)}),ln(n,"#29e0d0","#eafffc",60)},hunter(n){Gt(n,Kt,88,"#16332c"),ut(n,5,()=>{let e=[[48,26],[64,-30],[100,-50],[126,-14],[104,-18],[96,10],[112,22],[80,44]];Ce(n,e,"#2f7d5c",0),zi(n,e,()=>{Ce(n,[[48,28],[70,-8],[98,-20],[96,12],[114,24],[80,46]],"#17483a",0),bt(n,[[65,-29],[100,-47],[124,-15]],6,"#a4f5cf")}),Ce(n,e,null,5.5),li(n,"#00f0ff",10,()=>bt(n,[[66,14],[76,-14],[98,-30]],5,"#7ff8ff"))}),ln(n,"#ffa53d","#ffe2b8")},mechcat(n){for(let e of[-1,1])n.save(),n.scale(e,1),Ce(n,[[34,-84],[92,-126],[104,-46]],"#ff9f1a",6),Ce(n,[[60,-86],[85,-106],[90,-66]],"#ffd6ea",4),n.restore();Gt(n,Kt,106,"#ff9f1a",6),n.save(),n.beginPath(),n.arc(0,0,103,0,ht),n.arc(0,0,Kt,0,ht,!0),n.clip(),Ce(n,[[-130,10],[0,46],[130,10],[130,130],[-130,130]],"#fff6ea",5),n.fillStyle="rgba(190,90,0,.55)";for(let e=64;e<110;e+=9)for(let t=-110;t<110;t+=9)n.beginPath(),n.arc(t+e%2*4,e,(e-58)/16,0,ht),n.fill();for(let e of[-24,0,24])Ce(n,[[e-8,-112],[e+8,-112],[e,-66]],"#7a3d00",4);n.restore();for(let e of[-1,1])for(let t of[-6,12,30])bt(n,[[e*62,8+t*.6],[e*98,t]],4.5,un);for(let e of[-1,1]){Ot(n,e*74,78,27,"#ffb84d",5.5),Ot(n,e*74,85,10,"#ff6fae",3);for(let t of[-1,0,1])Ot(n,e*74+t*12,67+Math.abs(t)*4,5,"#ff6fae",2.5)}ln(n,"#00f0ff","#dffcff",54)},rat(n){ut(n,12,()=>Ce(n,[[92,-13],[120,-9],[120,9],[92,13]],"#b8492f",5)),Gt(n,Kt,104,"#d95a3a"),Gt(n,60,82,"#5a2417",4),ut(n,6,()=>{let e=[];for(let t=0;t<6;t++)e.push([93+Math.cos(t*ht/6)*13,Math.sin(t*ht/6)*13]);Ce(n,e,"#d5dee8",4),Ot(n,93,0,5.5,"#5c697a",3)}),ut(n,9,()=>Ce(n,[[58,-8],[78,4],[58,10]],"#ffb39c",3.5)),ln(n,"#ff6b6b","#ffe0dc")},rex(n){Gt(n,Kt,92,"#3b1018"),ut(n,4,()=>{let e=[[58,-34],[92,-40],[118,-34],[126,-14],[126,16],[116,34],[90,40],[58,34]];Ce(n,e,"#e8364a",0),zi(n,e,()=>{n.fillStyle="#961529",n.fillRect(50,14,90,40),n.fillStyle="#ff93a0",n.fillRect(50,-44,90,10)}),Ce(n,e,null,6);for(let t of[-17,0,17])bt(n,[[100,t],[125,t]],4.5,un);for(let t of[-26,-9,8,25])Ot(n,109,t,5.5,"#e8f0f8",3);Ce(n,[[62,-20],[80,-24],[80,24],[62,20]],"#6d7c8d",4)}),ut(n,4,()=>Eo(n,78,0,9),ht/8),ln(n,"#ffd23d","#fff7c9")},octo(n){ut(n,8,e=>{let t=e%2?"#8a5cff":"#29c4ff",i=e%2?"#4a27b0":"#0f6aa8";bt(n,[[60,0],[88,-30,112,-18],[128,0,112,12],[98,20,97,4]],17,i,5),bt(n,[[60,-3],[88,-33,111,-20],[124,-4,111,8]],9,t);for(let[r,a]of[[80,-14],[93,-19],[106,-14]])Ot(n,r,a+5,3.2,"#ffd0ee",0)}),Gt(n,Kt,78,"#6b46e0"),ut(n,8,()=>Ot(n,66,0,6,"#29e0ff",3.5),ht/16),ln(n,"#ff7ad9","#ffe3f7",54)},rider(n){ut(n,2,()=>{for(let e of[-1,1]){let t=[[30,e*82],[66,e*92,92,e*64],[108,e*46,122,e*40]];bt(n,t,14,"#93a2b3",5),bt(n,t,5,"#f3f8ff"),Ot(n,121,e*40,8,"#ff7a1a",4.5)}}),ut(n,2,()=>{n.save(),n.translate(0,-82),Gt(n,16,40,"#171b23",5),n.save(),ut(n,14,()=>bt(n,[[34,0],[40,0]],4,"#5c697a")),ut(n,8,()=>bt(n,[[8,0],[25,0]],3.5,"#d5dfea")),n.restore(),n.beginPath(),n.arc(0,0,25,0,ht),n.lineWidth=5,n.strokeStyle="#ffb000",n.stroke(),Ot(n,0,0,9,"#d5dfea",4),n.restore()});for(let e of[0,ht/2]){n.save(),n.rotate(e),th(n,60,92,.62,"#ff7a1a","#9c3600","#ffd9b5");for(let t of[-26,0,26])Ce(n,[[72,t-6],[98,t-6],[98,t+6],[72,t+6]],"#93a2b3",4);n.restore()}Gt(n,Kt,70,"#ffb000"),ut(n,6,()=>Ce(n,[[58,-5],[70,-9],[70,9],[58,5]],un,0)),ln(n,"#d5dfea","#fff",57)},tesla(n){Gt(n,Kt,108,"#24324a"),Gt(n,90,108,"#5b7492",4),li(n,"#7fdfff",16,()=>ut(n,9,()=>bt(n,[[72,-14],[84,-4],[76,2],[88,14]],4.5,"#dff8ff"))),ut(n,3,()=>{for(let[e,t]of[[64,20],[77,26],[90,30],[103,26]])Ce(n,[[e-5,-t],[e+6,-t],[e+6,t],[e-5,t]],fi(n,0,-t,0,t,"#ffe0b8","#e8893a","#8a4312",.28,.7),4.5);li(n,"#7fdfff",18,()=>Ot(n,118,0,9,"#eafaff",4))}),ln(n,"#7fdfff","#fff",58)},cactus(n){ut(n,6,()=>{let e=[[54,-20],[84,-42,112,-26],[130,0,112,26],[84,42,54,20]];Ce(n,e,"#3fd67f",0),zi(n,e,()=>{n.fillStyle="#1c8a4d",n.fillRect(50,10,90,40);for(let t of[-14,0,14])bt(n,[[56,t*.7],[86,t*1.6,120,t*.6]],3.5,"#0f5c33");bt(n,[[62,-25],[86,-36,110,-24]],5,"#c8ffdf")}),Ce(n,e,null,5.5);for(let[t,i,s]of[[118,-18,-.7],[125,0,0],[118,18,.7],[92,-34,-1.3],[92,34,1.3]])bt(n,[[t,i],[t+Math.cos(s)*9,i+Math.sin(s)*9]],3,"#fffbe0",2.2)}),ut(n,6,e=>{if(e%2)return Ot(n,88,0,6,"#1c8a4d",4);for(let t=0;t<5;t++)Ot(n,88+Math.cos(t*ht/5)*9,Math.sin(t*ht/5)*9,7,"#ff6fae",3);Ot(n,88,0,5.5,"#fcee0a",3)},ht/12),ln(n,"#59f2a1","#e4fff0",54)},erin(n){Gt(n,Kt,96,"#37424f"),ut(n,3,()=>{let e=[[52,-42],[92,-58],[118,-42],[127,0],[118,42],[92,58],[52,42]];Ce(n,e,"#fcee0a",0),zi(n,e,()=>{n.fillStyle="#c39a00",n.fillRect(40,18,100,50),Ce(n,[[86,-70],[104,-70],[104,70],[86,70]],"#3c4756",4),n.save(),n.translate(95,0),Ce(n,[[-9,-12],[9,-12],[9,12],[-9,12]],"#00f0ff",4),n.restore(),bt(n,[[93,-55],[116,-40],[124,0]],6,"#fffcc4")}),Ce(n,e,null,6);for(let t of[-34,34])Eo(n,72,t,5.5);bt(n,[[104,26],[112,34],[106,40],[114,48]],3.5,un)}),ln(n,"#8fa3b8","#f0f6fb")},jack(n){Gt(n,Kt,116,"#c96a14",6),ut(n,6,()=>{th(n,60,114,.17,"#ffa53d","#a8520a","#ffe3bd",4.5),Ot(n,88,0,.1,null,0)},ht/12),ut(n,6,()=>{Ot(n,88,0,21,"#2a1a10",5.5),Ot(n,88,0,14,fi(n,78,-12,98,12,"#fff2b0","#e8b52a","#8d620a"),4),Ot(n,88,0,5,"#b03018",3)});for(let e=0;e<4;e++)n.save(),n.rotate(e*ht/4+ht/24*2),Ce(n,[[108,-6],[127,0],[108,6]],"#ff2a55",4),n.restore();ln(n,"#ff2a55","#ffd0da",57)},dj(n){Gt(n,Kt,120,"#15121c",6);for(let t=72;t<116;t+=6)n.beginPath(),n.arc(0,0,t,0,ht),n.lineWidth=1.4,n.strokeStyle="#3a3247",n.stroke();n.save(),n.globalAlpha=.28;for(let t of[.5,.5+ht/2])n.beginPath(),n.moveTo(0,0),n.arc(0,0,118,t,t+.5),n.closePath(),n.fillStyle="#fff",n.fill();n.restore();let e=[22,34,16,44,28,38,18,30,46,20,36,26];ut(n,24,t=>{let i=e[t%12];Ce(n,[[66,-5],[66+i,-7],[66+i,7],[66,5]],t%2?"#ff7ad9":"#7fdfff",3.5)}),Gt(n,Kt,64,"#ff4fc4",5),n.beginPath(),n.arc(0,0,58,0,ht),n.lineWidth=4,n.strokeStyle="#ffd0f0",n.stroke(),ut(n,4,()=>Ot(n,112,0,6.5,"#fcee0a",4))},spam(n){Gt(n,Kt,104,"#e8a800"),ut(n,6,e=>{n.save(),n.translate(90,0),n.rotate(.35);let t=34,i=25;Ce(n,[[-i,-t],[i,-t],[i,t],[-i,t]],"#ffffff",5.5),Ce(n,[[i,-t],[i,t],[-4,0]],"#ffe24a",4.5),bt(n,[[-i,-t],[-6,-5]],3.5,un),bt(n,[[-i,t],[-6,5]],3.5,un),e%2?(Ot(n,2,0,11,"#ff2a55",4.5),Du(n,"!",2,0,15,"#fff",Math.PI/2)):Ot(n,2,0,8,"#00c8f0",4),n.restore()}),ln(n,"#fcee0a","#fffce0")},nova(n){Gt(n,Kt,118,"#0b2a55",6),Gt(n,104,118,"#1586c4",4),ut(n,8,e=>{li(n,"#00f0ff",6,()=>{bt(n,[[58,0],[76,0],[84,e%2?9:-9],[100,e%2?9:-9]],4.5,"#4ff5ff"),bt(n,[[62,14],[80,18]],3.5,"#1fb8dc")}),Ot(n,98,e%2?9:-9,6,"#eaffff",3.5),Ot(n,82,19,4.5,"#ff7ad9",3)}),ut(n,4,()=>{Ce(n,[[80,-17],[104,-17],[104,17],[80,17]],"#123d78",5),bt(n,[[86,-9],[98,9]],4.5,"#ff7ad9"),bt(n,[[98,-9],[86,9]],4.5,"#ff7ad9");for(let e of[-10,0,10])bt(n,[[106,e],[113,e]],4,"#d5dfea")},ht/16),ln(n,"#00f0ff","#eaffff",57)},raven(n){for(let[e,t,i,s,r]of[[12,1,"#4b2a80","#22113f","#c48bff"],[12,.82,"#2a2338","#120e1b","#8d79b8"],[9,.62,"#7a3fd0","#3c1a75","#e2c6ff"]])ut(n,e,()=>{n.scale(t,t);let a=[[50,14],[84,-30,128,-26],[116,-14,118,-4],[104,-4,104,8],[84,14,60,34]];Ce(n,a,i,0),zi(n,a,()=>{Ce(n,[[50,18],[90,-8,130,-26],[120,0,104,12],[84,24,58,40]],s,0),bt(n,[[58,0],[86,-24,124,-25]],4.5,r)}),Ce(n,a,null,5)},t*3);ln(n,"#b066ff","#f1e2ff",54)},twins(n){for(let e of[0,1]){n.save(),n.beginPath(),n.rect(e?0:-140,-140,140,280),n.clip(),Gt(n,Kt,118,e?"#f2f7fb":"#1fb3aa",6),Gt(n,98,118,e?"#aebccb":"#0c6f70",4),n.fillStyle=e?"#a9b7c6":"#0c7c7a";for(let t=10;t<100;t+=9)for(let i=-96;i<96;i+=9)Math.hypot(i,t)<96&&(n.beginPath(),n.arc(i+t%2*4,t,t/28,0,ht),n.fill());n.restore()}for(let[e,t]of[[-1,"#eafffc"],[1,"#1fb3aa"]])for(let i of[-58,58])bt(n,[[e*26,i],[e*52,i],[e*62,i*.75],[e*94,i*.75]],4.5,t,2);bt(n,[[0,-118],[0,-Kt]],7,"#fcee0a",4),bt(n,[[0,Kt],[0,118]],7,"#fcee0a",4),Du(n,"0",-77,0,46,"#eafffc"),Du(n,"1",77,0,46,"#29e0d0"),ln(n,"#fcee0a","#fff",53)},chrono(n){ut(n,16,()=>Ce(n,[[104,-9],[124,-7],[124,7],[104,9]],"#d99a2b",4.5)),Gt(n,Kt,112,"#f0b83c",5.5),Gt(n,56,98,"#dff6ff",5),ut(n,12,e=>bt(n,[[e%3?88:80,0],[95,0]],e%3?4:7,un)),n.save(),n.rotate(-.95),Ce(n,[[50,-6],[84,-4],[92,0],[84,4],[50,6]],"#2d6fb8",3.5),n.restore(),n.save(),n.rotate(-2.45),Ce(n,[[50,-8],[72,-7],[80,0],[72,7],[50,8]],"#ff2a55",3.5),n.restore(),ut(n,8,()=>Eo(n,105,0,4.5,"#fff3c4"),ht/16),ln(n,"#f0b83c","#fff3c4",57)},david(n){Gt(n,Kt,116,"#e3e9ef",6),Gt(n,98,116,"#b7c3cf",4),ut(n,8,()=>{Ce(n,[[62,-13],[96,-13],[96,13],[62,13]],fi(n,0,-13,0,13,"#ffffff","#d5dee6","#97a5b3",.3,.7),4.5);for(let e of[-5,4])bt(n,[[68,e],[90,e]],2.4,"#7d8b99")}),ut(n,16,e=>{n.save(),n.translate(108,0),n.rotate(e%2?1:.7),Ce(n,[[-12,0],[0,-9,13,0],[0,9,-12,0]],"#f6c343",3.5),n.restore()}),bt(n,[[70,70],[60,54],[72,44],[64,30]],3.5,"#5c697a"),bt(n,[[-88,-58],[-72,-52],[-70,-36]],3.5,"#5c697a"),ln(n,"#f6c343","#fff6d6",57)},sheep(n){ut(n,11,()=>Ot(n,100,0,27,"#c9a7ff",6)),Ot(n,0,0,104,"#c9a7ff",0),ut(n,11,()=>{n.beginPath(),n.arc(98,0,19,-1.2,1.2),n.lineWidth=7,n.strokeStyle="#f3e9ff",n.stroke()}),ut(n,9,()=>Ot(n,78,0,19,"#dcc6ff",4.5),.2),ut(n,9,()=>{n.beginPath(),n.arc(77,2,10,.2,5),n.lineWidth=4,n.strokeStyle="#8a63d8",n.stroke()},.2),ut(n,3,()=>li(n,"#fcee0a",8,()=>Ce(n,[[92,-4],[104,-20],[103,-7],[115,-8],[100,14],[102,1]],"#fcee0a",4))),Gt(n,Kt,64,"#e9dcff",5),ln(n,"#7fdfff","#fff",54)},maiden(n){ut(n,12,e=>Ce(n,[[92,-9],[e%2?114:127,0],[92,9]],e%2?"#d8b46a":"#c4d0dd",4.5)),Gt(n,Kt,100,"#2c2533",5.5),Gt(n,90,100,"#d8b46a",4),ut(n,12,e=>{Ce(n,[[56,-7],[78,-13,88,0],[78,13,56,7]],e%2?"#c22b52":"#5a3fa8",4),bt(n,[[62,-4],[76,-7]],3,e%2?"#ff9ab0":"#c0a8ff")}),ut(n,12,()=>Ot(n,84,0,4.5,"#d8b46a",3),ht/24),ln(n,"#d8b46a","#fff1cf",55)},theseus(n){let e=[["#ff9a4d","#a8501a","#ffd9b5"],["#a9b7c6","#5c697a","#f0f6fb"],["#4fb8ad","#1f6e68","#c4fff8"],["#d9c08a","#8a7038","#fff3cf"],["#c25b5b","#6e2424","#ffc4c4"],["#8fa3b8","#4a5a6c","#e3edf6"],["#ffb36b","#a8601a","#ffe6cc"]],t=[118,108,124,110,120,106,116];Gt(n,Kt,96,"#20262f"),ut(n,7,i=>{th(n,55,t[i],.41,...e[i],5.5),Eo(n,t[i]-14,16,4.6),Eo(n,t[i]-14,-16,4.6)}),ut(n,7,()=>{for(let i of[70,82,94])bt(n,[[i,-8],[i,8]],4,"#f0f6fb",2.5)},ht/14),ln(n,"#ffb36b","#fff",57)},proteus(n){let e=[[44,24],[58,-40,104,-44],[130,-40,124,-20],[118,-4,104,-14],[90,-20,88,4],[88,34,60,46]];ut(n,7,()=>{Ce(n,e,"#ff7ad9",6),zi(n,e,()=>{Ce(n,[[44,30],[70,-10,108,-20],[130,-10,100,10],[90,40,56,54]],"#c22f9b",0),bt(n,[[62,-18],[78,-36,104,-37]],7,"#ffe3f7")})}),ut(n,7,t=>Ot(n,114+t%3*3,20,5+t%2*3,t%2?"#7fdfff":"#ff7ad9",4)),ln(n,"#7fdfff","#fff",56)},host(n){n.scale(.94,.94),Gt(n,Kt,88,"#2b1145"),ut(n,8,e=>{let t=e%2?1:-1,i=[[52,10*t],[74,-34*t,98,-8*t],[112,10*t,124,-12*t]];bt(n,i,15,"#6a2bb8",5),bt(n,i.map(s=>s.map((r,a)=>a%2?r-3:r)),6,"#cf9bff")}),ut(n,4,()=>{Ce(n,[[70,0],[90,-24,112,0],[90,24,70,0]],"#fdf2ff",5.5),Ot(n,91,0,10,"#ff2a8a",4),Ce(n,[[91,-8],[94,0],[91,8],[88,0]],un,0),Ot(n,95,-4,2.4,"#fff",0)},ht/16),ln(n,"#ff2a8a","#ffd0e6",56)},undead(n){Gt(n,Kt,92,"#16382c"),li(n,"#59f2a1",12,()=>ut(n,5,()=>Ot(n,76,0,6,"#8dffc4",0),ht/10)),ut(n,10,()=>{bt(n,[[54,-8],[84,-22,98,4]],9,"#8d9688",4.5),bt(n,[[56,-10],[84,-24,97,0]],4,"#f4f3df")}),ut(n,5,()=>{let e=[[94,-20],[116,-24,124,-4],[126,16,110,20],[104,20,104,13],[92,13],[84,0,94,-20]];n.save(),n.translate(105,0),n.rotate(Math.PI/2),Ot(n,0,-5,20,"#ecebd6",5.5),Ce(n,[[-11,8],[11,8],[9,22],[-9,22]],"#ecebd6",5),n.fillStyle="#ecebd6",n.fillRect(-9,4,18,8),Ot(n,-8,-4,5.6,"#0f2a20",0),Ot(n,8,-4,5.6,"#0f2a20",0),Ot(n,-8,-4,2.4,"#8dffc4",0),Ot(n,8,-4,2.4,"#8dffc4",0),bt(n,[[-3,14],[-3,21]],2.6,un),bt(n,[[4,14],[4,21]],2.6,un),n.restore()}),ln(n,"#59f2a1","#e4fff0",55)}};function Uu(n,e){ey[e](n),n.save(),n.globalCompositeOperation="destination-out",n.beginPath(),n.arc(0,0,Kt-2.5,0,ht),n.fill(),n.restore()}var nr=Math.PI*2,Hi=272,Qr=80,Ou=n=>n&&n.stops?Ou(n.stops[n.stops.length>>1]):typeof n=="string"&&n[0]==="#"?n:null;function ty(){let n=[],e=[],t={M:[1,0,0,1,0,0],fillStyle:"#000",strokeStyle:"#000",lineWidth:1,shadowBlur:0,globalAlpha:1,clip:!1,erase:!1},i=[],s=(d,u)=>{let p=t.M;return[p[0]*d+p[2]*u+p[4],p[1]*d+p[3]*u+p[5]]},r=()=>Math.sqrt(Math.abs(t.M[0]*t.M[3]-t.M[1]*t.M[2])),a=()=>i[i.length-1],o=(d,u,p,m,y,h)=>{let[x,M,v,_,A,S]=t.M;t.M=[x*d+v*u,M*d+_*u,x*p+v*m,M*p+_*m,x*y+v*h+A,M*y+_*h+S]},l=(d,u)=>{for(let p=1;p<=d;p++)a().p.push(s(...u(p/d)))},c=()=>{let d={stops:[],addColorStop(u,p){d.stops.push(p)}};return d},f={save(){e.push({...t})},restore(){t=e.pop()||t},translate(d,u){o(1,0,0,1,d,u)},scale(d,u){o(d,0,0,u,0,0)},rotate(d){o(Math.cos(d),Math.sin(d),-Math.sin(d),Math.cos(d),0,0)},beginPath(){i=[]},closePath(){a()&&(a().closed=!0)},moveTo(d,u){i.push({p:[s(d,u)],l:[d,u]})},lineTo(d,u){if(!a())return f.moveTo(d,u);a().p.push(s(d,u)),a().l=[d,u]},quadraticCurveTo(d,u,p,m){let[y,h]=a().l;l(6,x=>{let M=1-x;return[M*M*y+2*M*x*d+x*x*p,M*M*h+2*M*x*u+x*x*m]}),a().l=[p,m]},bezierCurveTo(d,u,p,m,y,h){let[x,M]=a().l;l(8,v=>{let _=1-v;return[_*_*_*x+3*_*_*v*d+3*_*v*v*p+v*v*v*y,_*_*_*M+3*_*_*v*u+3*_*v*v*m+v*v*v*h]}),a().l=[y,h]},arc(d,u,p,m,y,h){let x=y-m;h&&x>0&&(x-=nr),!h&&x<0&&(x+=nr);let M=Math.abs(x)>nr-.01,v=Math.max(4,Math.min(64,Math.ceil(Math.abs(x)*Math.sqrt(p*r())*1.15)));if(M){i.push({p:Array.from({length:v},(_,A)=>s(d+Math.cos(A/v*nr)*p,u+Math.sin(A/v*nr)*p)),closed:!0,r:p*r(),c:s(d,u),l:[d+p,u]});return}(!a()||a().r)&&i.push({p:[]});for(let _=0;_<=v;_++){let A=m+x*_/v;a().p.push(s(d+Math.cos(A)*p,u+Math.sin(A)*p))}a().l=[d+Math.cos(y)*p,u+Math.sin(y)*p]},rect(d,u,p,m){f.moveTo(d,u),f.lineTo(d+p,u),f.lineTo(d+p,u+m),f.lineTo(d,u+m),f.closePath()},clip(){t.clip=!0},createLinearGradient:c,createRadialGradient:c,fillRect(){},strokeRect(){},fillText(){},strokeText(){},setLineDash(){},drawImage(){},measureText:()=>({width:10}),fill(){let d=Ou(t.fillStyle),u=i.length&&i[0].r>78;if(!d||t.erase||t.globalAlpha<.6||t.clip&&!u||d==="#05060a"||!i.length||i[0].p.length<3)return;let p=i[0],m=i.slice(1).filter(y=>y.r&&p.r&&y.r<p.r);p.r&&p.r<66&&Math.hypot(...p.c)<2||n.push({p:p.p,holes:m.map(y=>y.p),c:d,neon:t.shadowBlur>0})},stroke(){let d=Ou(t.strokeStyle),u=t.lineWidth*r();if(!(!d||t.erase||t.globalAlpha<.6||t.clip||d==="#05060a"||u<(t.shadowBlur>0?2.5:4))){for(let p of i)if(p.r){if(p.r<62)continue;let m=p.p.length,y=h=>Array.from({length:m},(x,M)=>[p.c[0]+Math.cos(M/m*nr)*h,p.c[1]+Math.sin(M/m*nr)*h]);n.push({p:y(p.r+u/2),holes:[y(p.r-u/2)],c:d,neon:t.shadowBlur>0})}else if(p.p.length>1){let m=p.closed?[...p.p,p.p[0]]:p.p,y=[],h=[];m.forEach((x,M)=>{let v=m[Math.max(0,M-1)],_=m[Math.min(m.length-1,M+1)],A=Math.hypot(_[0]-v[0],_[1]-v[1])||1,S=-(_[1]-v[1])/A*u/2,g=(_[0]-v[0])/A*u/2;y.push([x[0]+S,x[1]+g]),h.unshift([x[0]-S,x[1]-g])}),n.push({p:[...y,...h],holes:[],c:d,neon:t.shadowBlur>0})}}}};for(let d of["fillStyle","strokeStyle","lineWidth","shadowBlur","globalAlpha"])Object.defineProperty(f,d,{get:()=>t[d],set:u=>{t[d]=u}});return Object.defineProperty(f,"globalCompositeOperation",{set:d=>{t.erase=d==="destination-out"},get:()=>"source-over"}),{g:f,out:n}}var ny=n=>{let e=0;for(let t=0,i=n.length-1;t<n.length;i=t++)e+=n[i][0]*n[t][1]-n[t][0]*n[i][1];return Math.abs(e/2)},pp=(n,e,t)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++)n[s][1]>t!=n[r][1]>t&&e<(n[r][0]-n[s][0])*(t-n[s][1])/(n[r][1]-n[s][1])+n[s][0]&&(i=!i);return i};function Fu(n,e){let t=n.attributes.position,i=[];for(let r=0;r<t.count;r+=3)(t.getY(r)>e||t.getY(r+1)>e||t.getY(r+2)>e)&&i.push(r,r+1,r+2);let s=new Ht;for(let r of["position","normal","uv","color"]){let a=n.attributes[r];if(!a)continue;let o=new Float32Array(i.length*a.itemSize);i.forEach((l,c)=>{for(let f=0;f<a.itemSize;f++)o[c*a.itemSize+f]=a.array[l*a.itemSize+f]}),s.setAttribute(r,new hn(o,a.itemSize))}return s}function Bu(n,e,t,i,s,r){let{g:a,out:o}=ty();(n==="crown"?Uu:Nu)(a,e);let l=t/128,c=new Float32Array(Qr*Qr),f=Hi/Qr,d=[],u=[],p=[],m=0,y=0;for(let g of o){let w=ny(g.p);if(w<55)continue;let L=1e9,R=-1e9,O=1e9,V=-1e9;for(let[ge,Je]of g.p)L=Math.min(L,ge),R=Math.max(R,ge),O=Math.min(O,Je),V=Math.max(V,Je);let z=[],q=ge=>Math.max(0,Math.min(Qr-1,Math.floor((ge+Hi/2)/f)));for(let ge=q(O);ge<=q(V);ge++)for(let Je=q(L);Je<=q(R);Je++){let Mt=(Je+.5)*f-Hi/2,ce=(ge+.5)*f-Hi/2;pp(g.p,Mt,ce)&&!g.holes.some(Ee=>pp(Ee,Mt,ce))&&z.push(ge*Qr+Je)}let Q=z.length?z.map(ge=>c[ge]).sort((ge,Je)=>ge-Je):[c[q((O+V)/2)*Qr+q((L+R)/2)]],se=n==="crown"&&g.holes.length&&w>9e3,K=se?.03*y++:Math.min(s*1.7,Q[Math.floor(Q.length*.62)]),fe=s*(w>9e3?.8:w>1300?1:w>350?.62:.4),ie=Math.min(K+fe,n==="crown"?s*2.1:9);for(let ge of z)c[ge]=Math.max(c[ge],ie);let de=ge=>ge.map(Je=>new pe(Je[0]*l,Je[1]*l)),Ie=new yi(de(g.p));for(let ge of g.holes)Ie.holes.push(new qs(de(ge)));let We=Math.min(.045,Math.sqrt(w)*l*.09),yt=8e-4*(m++%40),ne;try{ne=new Ni(Ie,{depth:Math.max(.02,ie-We),bevelEnabled:!0,bevelThickness:We,bevelSize:We,bevelOffset:-We*.5,bevelSegments:1,curveSegments:1})}catch{continue}ne=ne.index?ne.toNonIndexed():ne,ne.rotateX(Math.PI/2).translate(0,i+ie-We*1+yt,0);let Ue=new Ye(g.c),He=ne.attributes.position,ot=ne.attributes.uv,_e=new Float32Array(He.count*3);for(let ge=0;ge<He.count;ge++){let Je=He.getX(ge),Mt=He.getZ(ge);ot.setXY(ge,.5+Je/l/Hi,.5-Mt/l/Hi),r&&He.setY(ge,He.getY(ge)+r*Math.max(0,1-Math.hypot(Je,Mt)/t)),_e.set([Ue.r,Ue.g,Ue.b],ge*3)}ne.setAttribute("color",new hn(_e,3));let ve=ne.groups[0].count,Wt=(ge,Je)=>{let Mt=new Ht;for(let ce of["position","normal","uv","color"]){let Ee=ne.attributes[ce];Mt.setAttribute(ce,new hn(Ee.array.slice(ge*Ee.itemSize,Je*Ee.itemSize),Ee.itemSize))}return Mt};g.neon?p.push(Fu(Wt(0,He.count),i+.03)):(d.push(Fu(Wt(0,ve),i+.03)),u.push(Fu(Wt(ve,He.count),i+.03)))}let h=g=>(g=g.filter(w=>w.attributes.position.count)).length?on(g):null,x={cap:h(d),side:h(u),neon:h(p)},M=h([...d,...u,...p]);for(let g of["normal","uv","color"])M.deleteAttribute(g);let v=eh(M,.002);v.computeVertexNormals(),x.ink=v;let _=document.createElement("canvas");_.width=_.height=512;let A=_.getContext("2d");A.scale(512/Hi,512/Hi),A.translate(Hi/2,Hi/2),(n==="crown"?Uu:Nu)(A,e);let S=new _s(_);return S.colorSpace=dn,S.anisotropy=4,x.map=S,x}var Yn=Math.PI*2,zu=(n,e,t)=>Math.max(e,Math.min(t,n)),wo=40,Dn=26;function mp({gridFloor:n,scene:e,U:t,paint:i,steel:s,neon:r,inkMat:a,inkOf:o,cvTex:l,add:c,glowTex:f,colOf:d,once:u,cel:p,CYAN:m,PINK:y}){let h=T=>T/t,x=270,M=470,v=T=>(T-x)/t,_=T=>(T-M)/t,A=T=>{T=T.index?T.toNonIndexed():T;for(let I of Object.keys(T.attributes))["position","normal","uv"].includes(I)||T.deleteAttribute(I);return T.morphAttributes={},T},S=(T,I,P,B=0,Z=0,G=0)=>new Pn(h(T),h(I),h(P)).translate(h(B),h(Z),h(G)),g=(T,I,P,B=20,Z=0)=>new vn(h(T),h(I),h(P),B).translate(0,h(Z+P/2),0),w=(T,I,P=0,B=36)=>new Kn(h(T),h(I),8,B).rotateX(Math.PI/2).translate(0,h(P),0),L=(T,I,P=.5)=>new Qt(h(T),h(I)).rotateX(-Math.PI/2).translate(0,h(P),0),R=(T,I=.5,P=40)=>new ss(h(T),P).rotateX(-Math.PI/2).translate(0,h(I),0);function O(T,I,P,B,Z=[0,0,1,0,1,1,0,1]){let G=new Ht,H=[T,I,P,T,P,B],te=[0,1,2,0,2,3];return G.setAttribute("position",new mt(H.flat(),3)),G.setAttribute("uv",new mt(te.flatMap(Y=>[Z[Y*2],Z[Y*2+1]]),2)),G.computeVertexNormals(),G}function V(T,I,P){let B=new D(...T),Z=new D(...I),G=B.distanceTo(Z),H=new vn(P,P,G,6);return H.applyQuaternion(new $n().setFromUnitVectors(new D(0,1,0),Z.clone().sub(B).normalize())),H.translate((B.x+Z.x)/2,(B.y+Z.y)/2,(B.z+Z.z)/2)}let z=T=>(T.wrapS=T.wrapT=Ci,T.anisotropy=8,T),q=T=>z(Object.assign(new Mn(T),{colorSpace:dn,needsUpdate:!0})),Q=()=>u("hazT",()=>z(l(64,64,T=>{T.fillStyle="#fcee0a",T.fillRect(0,0,64,64),T.fillStyle="#0b0b0f";for(let I of[-64,0,64])T.beginPath(),T.moveTo(I,64),T.lineTo(I+32,64),T.lineTo(I+96,0),T.lineTo(I+64,0),T.fill()}))),se=(T=16777215)=>u("hazM"+T,()=>p(new Sn({map:Q(),color:T,metalness:.35,roughness:.42}))),K=u("ledT",()=>z(l(128,8,T=>{T.fillStyle="#000",T.fillRect(0,0,128,8),T.fillStyle="#fff",T.fillRect(0,0,26,8)}))),fe=u("chevT2",()=>z(l(64,64,T=>{let I=T.createLinearGradient(0,64,0,0);I.addColorStop(0,"#123a6a"),I.addColorStop(1,"#5a1f6e"),T.fillStyle=I,T.fillRect(0,0,64,64),T.lineWidth=11,T.lineJoin="round",T.strokeStyle="#dff8ff",T.beginPath(),T.moveTo(8,48),T.lineTo(32,20),T.lineTo(56,48),T.stroke()}))),ie=u("windT",()=>z(l(128,256,T=>{T.lineCap="round";for(let I=0;I<9;I++){let P=8+I*14,B=I*97%256,Z=50+I*31%60;for(let G of[0,256,-256]){let H=T.createLinearGradient(0,B+G+Z,0,B+G);H.addColorStop(0,"rgba(210,255,246,0)"),H.addColorStop(1,"rgba(230,255,250,.95)"),T.strokeStyle=H,T.lineWidth=4,T.beginPath(),T.moveTo(P,B+G+Z),T.lineTo(P,B+G),T.moveTo(P-6,B+G+9),T.lineTo(P,B+G),T.lineTo(P+6,B+G+9),T.stroke()}}}))),de=u("swirlT",()=>l(256,256,T=>{T.translate(128,128);let I=T.createRadialGradient(0,0,8,0,0,126);I.addColorStop(0,"#fff"),I.addColorStop(.25,"rgba(255,255,255,.55)"),I.addColorStop(1,"rgba(255,255,255,.12)"),T.fillStyle=I,T.beginPath(),T.arc(0,0,126,0,Yn),T.fill(),T.strokeStyle="#fff",T.lineCap="round";for(let P=0;P<5;P++){T.beginPath();for(let B=0;B<=30;B++){let Z=P*Yn/5+B*.12,G=14+B*3.6;T[B?"lineTo":"moveTo"](Math.cos(Z)*G,Math.sin(Z)*G)}T.lineWidth=9,T.stroke()}})),Ie=u("hexT",()=>z(l(128,111,T=>{T.fillStyle="rgba(255,255,255,.22)",T.fillRect(0,0,128,111),T.strokeStyle="#fff",T.lineWidth=5;let I=(P,B)=>{T.beginPath();for(let Z=0;Z<6;Z++)T[Z?"lineTo":"moveTo"](P+Math.cos(Z*Yn/6)*37,B+Math.sin(Z*Yn/6)*37);T.closePath(),T.stroke()};for(let[P,B]of[[0,0],[128,0],[0,111],[128,111],[64,55]])I(P,B)}))),We=()=>u("flameT",()=>l(96,160,T=>{for(let[I,P,B]of[[44,156,"255,70,10"],[32,122,"255,140,20"],[20,84,"255,225,110"],[10,46,"255,255,240"]]){let Z=T.createLinearGradient(0,160,0,160-P);Z.addColorStop(0,`rgba(${B},.95)`),Z.addColorStop(.6,`rgba(${B},.8)`),Z.addColorStop(1,`rgba(${B},0)`),T.fillStyle=Z,T.beginPath(),T.moveTo(48-I*.6,160),T.bezierCurveTo(48-I*1.3,160-P*.35,48-I*.2,160-P*.55,50,160-P),T.bezierCurveTo(48+I*.5,160-P*.6,48+I*1.25,160-P*.4,48+I*.6,160),T.fill()}})),yt=()=>u("iceT",()=>l(512,384,T=>{let I=T.createLinearGradient(0,0,512,384);I.addColorStop(0,"#2f6f9c"),I.addColorStop(.5,"#4d9cc4"),I.addColorStop(1,"#2a5f8e"),T.fillStyle=I,T.fillRect(0,0,512,384);let P=5,B=()=>(P=P*16807%2147483647)/2147483647;for(let Z=0;Z<26;Z++){let G=B()*512,H=B()*384,te=B()*6.3;T.fillStyle=`rgba(${Z%2?"200,240,255":"20,60,110"},${.08+B()*.12})`,T.beginPath();for(let Y=0;Y<4;Y++){let ue=te+Y*1.5+B()*.6,Be=30+B()*80;T.lineTo(G+Math.cos(ue)*Be,H+Math.sin(ue)*Be)}T.fill()}T.lineCap="round";for(let Z=0;Z<9;Z++){let G=B()*512,H=B()*384,te=B()*6.3;T.beginPath(),T.moveTo(G,H);for(let Y=0;Y<7;Y++)te+=(B()-.5)*1.1,G+=Math.cos(te)*38,H+=Math.sin(te)*38,T.lineTo(G,H);T.strokeStyle="rgba(255,255,255,.75)",T.lineWidth=2.5,T.stroke(),T.strokeStyle="rgba(190,240,255,.25)",T.lineWidth=8,T.stroke()}T.strokeStyle="rgba(235,250,255,.5)",T.lineWidth=26,T.strokeRect(0,0,512,384)})),ne={},Ue=(T,I,P=256,B=64,Z="#0a0d18")=>ne[T+I+P]||(ne[T+I+P]=l(P,B,G=>{G.fillStyle=Z,G.beginPath(),G.moveTo(14,2),G.lineTo(P-2,2),G.lineTo(P-14,B-2),G.lineTo(2,B-2),G.closePath(),G.fill(),G.lineWidth=5,G.strokeStyle=I,G.stroke();let H=B*.72;do G.font=`italic 900 ${H}px Rajdhani, "Noto Sans TC", "Microsoft JhengHei", sans-serif`,H-=2;while(G.measureText(T).width>P-44&&H>10);G.textAlign="center",G.textBaseline="middle",G.fillStyle=I,G.fillText(T,P/2,B/2+3)})),He=(T,I,P,B)=>new wt({map:Ue(T,I,P,B),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-3,color:new Ye(1.15,1.15,1.15)}),ot=(T,I=.5)=>c(null,T,I),_e=i,ve=(T,I,P,B=0)=>{let Z=new st(T,I);return Z.castShadow=!!(B&1),Z.receiveShadow=!!(B&2),P.add(Z),Z},Wt=[],ge=null,Je={},Mt=new Map,ce=0,Ee=[],be=null,Xe=null,De=null,Tt=null,ct=null,Lt=null,Ut=[];function zt(){ge&&(e.remove(ge),ge.traverse(T=>{T.geometry&&!T.userData.keep&&T.geometry.dispose()}),Wt.forEach(T=>T.dispose()),Wt=[],ge=null,Ee=[],be=null,Xe=null)}function k(T){zt(),De=T,x=T.CX,M=T.CY,Je=T.img,ge=new vt,e.add(ge);let I=T.HW,P=x-I,B=x+I,Z=T.y0,G=T.len-T.fun,H=T.top,te=Z-G,Y=U=>Z-U,ue=new Ye(T.floorCol).lerp(new Ye(16777215),.62).multiplyScalar(1.25),Be=(U,W,j=.5)=>{let ae=q(U);return Wt.push(ae),p(new Sn({map:ae,color:W,roughness:.42,metalness:.25,envMapIntensity:.7,emissive:W,emissiveMap:ae,emissiveIntensity:j,side:Zt}))},nt={road:n(Be(Je.floor,ue),h(I*2)/8,h(I),.6,1),deck:n(Be(Je.floor,ue.clone().lerp(new Ye(9425151),.6).multiplyScalar(1.45),.8),h(I*2)/8,h(I),.6,1.5),side:Be(Je.side,new Ye(11187408),.12),ramp:Be(Je.top,new Ye(14212848),.12),wall:_e(4148592,{metalness:.6,roughness:.36}),dark:_e(1514540,{metalness:.7,roughness:.5}),steel:_e(6977164,{metalness:.8,roughness:.3}),yel:_e(16576010,{roughness:.4}),haz:se(),nc:r(m,2.2),np:r(y,2),nr:r(16722517,2.4),ny:r(16576010,1.5),white:new wt({color:11450584,transparent:!0,opacity:.34,depthWrite:!1}),seam:new wt({color:329226,transparent:!0,opacity:.35,depthWrite:!1}),black:new wt({color:197642})},Le={},at=900,b=(U,W,j,ae=!1)=>{let we=Math.floor(j/at),qe=Le[we]||(Le[we]={m:{},ink:[]});W=A(W),(qe.m[U]||(qe.m[U]=[])).push(W),ae&&qe.ink.push(W)},F=(U,W,j,ae)=>{let we=I*2;return[(U-P)/we,-ae/we,(W-P)/we,-ae/we,(W-P)/we,-j/we,(U-P)/we,-j/we]},ee=(U,W,j,ae,we,qe=0)=>{for(let Ke=ae;Ke<we-.01;){let je=Math.min(we,(Math.floor(Ke/at)+1)*at);b(U,O([v(W),h(qe),_(je)],[v(j),h(qe),_(je)],[v(j),h(qe),_(Ke)],[v(W),h(qe),_(Ke)],F(W,j,Ke,je)),(Ke+je)/2),Ke=je+1e-6}},X=[[te,Z]],$=(U,W)=>{X=X.flatMap(([j,ae])=>W<=j||U>=ae?[[j,ae]]:[[j,U],[W,ae]].filter(we=>we[1]-we[0]>.5))};for(let U of T.chasms)$(Y(U.y+U.l),Y(U.y));let Te={};for(let U of T.cells){let W=U.grp,j=Te[W]||(Te[W]=[1e9,-1e9,1e9,-1e9]);j[0]=Math.min(j[0],U.x-U.sw/2),j[1]=Math.max(j[1],U.x+U.sw/2),j[2]=Math.min(j[2],U.y-U.sl/2),j[3]=Math.max(j[3],U.y+U.sl/2)}for(let U in Te)$(Te[U][2],Te[U][3]);for(let[U,W]of X){ee("road",P,B,U,W);for(let[j,ae]of[[W,1],[U,-1]])j>te+1&&j<Z-1&&(b("side",O([v(P),h(-34),_(j)],[v(B),h(-34),_(j)],[v(B),0,_(j)],[v(P),0,_(j)],[0,0,5,0,5,1,0,1]),j),b("haz",S(I*2,5,9,0,1,0).translate(0,0,_(j-ae*5)),j,!1),b("nr",S(I*2,3,3,0,-5,0).translate(0,0,_(j+ae*2)),j))}for(let U in Te){let W=Te[U];ee("road",P,W[0],W[2],W[3]),ee("road",W[1],B,W[2],W[3])}{let U=O([v(P),0,_(te)],[v(B),0,_(te)],[v(x+T.gw),0,_(H)],[v(x-T.gw),0,_(H)],[0,0,1,0,.66,.7,.34,.7]);b("road",U,te)}for(let[U,W]of X){for(let j of[-1,1])for(let ae=U;ae<W;ae+=at){let we=Math.min(W,ae+at);b("white",L(4,we-ae,.9).translate(v(x+j*(I-56)),0,_((ae+we)/2)),(ae+we)/2)}for(let j=Math.ceil(U/60)*60;j+28<W;j+=60)b("ny",L(5,26,.9).translate(0,0,_(j+14)),j);for(let j=Math.ceil(U/240)*240;j<W;j+=240)b("seam",L(I*2,3,.7).translate(0,0,_(j)),j)}for(let U=0;U<10;U++)for(let W=0;W<2;W++)b((U+W)%2?"black":"white",L(I/5,11,1.1).translate(v(P+(U+.5)*I/5),0,_(Y(150)+5+W*11)),Y(150));if(T.noBoss)for(let U=-4;U<4;U++)for(let W=0;W<2;W++)b(U+W&1?"black":"yel",L(T.gw/4,10,1.2).translate(v(x+(U+.5)*T.gw/4),0,_(H+14+W*10)),H);for(let U=te;U<Z+24;U+=at){let W=Math.min(Z+24,U+at),j=(U+W)/2;for(let ae of[-1,1])b("dark",S(26,42,W-U,0,-22,0).translate(v(x+ae*(I+12)),0,_(j)),j)}for(let U=60;U<G;U+=320)for(let W of[-1,1])b("dark",S(30,340,30,0,-190,0).translate(v(x+W*(I+4)),0,_(Y(U))),Y(U)),b(W<0?"nc":"np",S(3,300,3,W*17,-190,14).translate(v(x+W*(I+4)),0,_(Y(U))),Y(U));let $e=U=>{let W=new yi;return[[0,0],[0,Dn-6],[5,Dn],[21,Dn],[25,Dn-5],[25,-12],[0,-12]].forEach(([j,ae],we)=>W[we?"lineTo":"moveTo"](h(j)*U,h(ae))),W},Ae=[];for(let U of[-1,1]){let W=[[0,G]];for(let qe of T.gaps)qe.side===U&&(W=W.flatMap(([Ke,je])=>qe.to<=Ke||qe.from>=je?[[Ke,je]]:[[Ke,qe.from],[qe.to,je]].filter(xt=>xt[1]-xt[0]>1)));let j=$e(U),ae=U<0?"nc":"np",we=v(x+U*I);for(let[qe,Ke]of W){let je=Math.max(1,Math.round((Ke-qe)/118)),xt=(Ke-qe)/je;for(let ze=0;ze<je;ze++){let Ft=Y(qe+(ze+.5)*xt);b(ze%6===3?"yel":"wall",new Ni(j,{depth:h(xt-3),bevelEnabled:!1}).translate(we,0,_(Ft)-h(xt-3)/2),Ft,!0),b(ae,S(2.5,2.5,xt).translate(we-U*h(1),h(16),_(Ft)),Ft),b(ae,S(2,2,xt).translate(we+U*h(24),h(Dn-2),_(Ft)),Ft),Ae.push(A(O([we-U*h(1.5),h(6),_(Ft+xt/2)],[we-U*h(1.5),h(6),_(Ft-xt/2)],[we-U*h(1.5),h(9),_(Ft-xt/2)],[we-U*h(1.5),h(9),_(Ft+xt/2)],[0,0,xt/90,0,xt/90,1,0,1])))}}{let qe=[we,_(te)],Ke=[v(x+U*T.gw),_(H)],je=h(Dn),xt=.8;for(let ze=0;ze<3;ze++){let Ft=jt=>[qe[0]+(Ke[0]-qe[0])*jt,qe[1]+(Ke[1]-qe[1])*jt],Rt=Ft(ze/3+.01),Un=Ft((ze+1)/3-.01),dt=je+(xt-je)*ze/3,Dt=je+(xt-je)*(ze+1)/3,rn=U*h(25),Xt=[[Rt[0],0,Rt[1]],[Un[0],0,Un[1]],[Un[0],Dt,Un[1]],[Rt[0],dt,Rt[1]]],tt=Xt.map(jt=>[jt[0]+rn,jt[1],jt[2]]),Jt=(jt,qt,en,wn)=>U<0?O(jt,qt,en,wn):O(qt,jt,wn,en);b("wall",on([Jt(Xt[0],Xt[1],Xt[2],Xt[3]),Jt(tt[1],tt[0],tt[3],tt[2]),Jt(Xt[3],Xt[2],tt[2],tt[3]),Jt(tt[0],Xt[0],Xt[3],tt[3]),Jt(Xt[1],tt[1],tt[2],Xt[2])]),te-1,!0),b(ae,V([Rt[0],dt,Rt[1]],[Un[0],Dt,Un[1]],.05),te-1)}}}b("dark",S(I*2+50,Dn+14,24,0,(Dn-14)/2,0).translate(0,0,_(Z+12)),Z,!0),b("haz",O([v(P),h(4),_(Z)],[v(B),h(4),_(Z)],[v(B),h(20),_(Z)],[v(P),h(20),_(Z)],[0,0,14,0,14,1,0,1]),Z);for(let U of T.gaps){let W=x+U.side*I,j=Y((U.from+U.to)/2),ae=U.to-U.from;b("nr",S(5,4,ae,0,1,0).translate(v(W),0,_(j)),j),b("haz",S(12,3,ae,0,.6,0).translate(v(W-U.side*8),0,_(j)),j);let we=ve(new Qt(h(ae),h(46)).rotateY(Math.PI/2).translate(v(W),h(20),_(j)),new wt({map:nn(),color:16722517,transparent:!0,opacity:.4,depthWrite:!1,side:Zt,blending:Rn}),ge);Ee.push(Ke=>{we.material.opacity=.3+.2*Math.sin(Ke*5)});let qe=ve(L(64,20,1.6).translate(v(W-U.side*50),0,_(Y(U.to)-14)),He("OUT","#ff2a55",192,60),ge)}for(let U of T.signs)ve(L(170,40,1.4).translate(0,0,_(Y(U.y))),He(U.txt,U.col||"#fcee0a",256,60),ge);for(let U=500;U<G;U+=500)if(!T.chasms.some(W=>U>W.y-60&&U<W.y+W.l+60)){let W=ve(L(150,56,1).translate(0,0,_(Y(U)-60)),new wt({map:ne["n"+U]||(ne["n"+U]=l(192,72,j=>{j.font="italic 900 70px Rajdhani, sans-serif",j.textAlign="center",j.textBaseline="middle",j.fillStyle="#fcee0a",j.fillText(U,96,38)})),transparent:!0,opacity:.22,depthWrite:!1}),ge)}for(let U of T.chasms)for(let W of U.planks){let j=U.l+14,ae=(je,xt)=>{let ze=[],Ft=Math.round(j/27);for(let Rt=0;Rt<Ft;Rt++)ze.push(S(W.w-8,7,23,0,-4,-j/2+(Rt+.5)*j/Ft));return ze},we=Y(U.y+U.l/2),qe=new vt;qe.position.set(v(W.x),0,_(we)),ge.add(qe);let Ke=on(ae().map(A));ve(Ke,W.sway?_e(11041605,{metalness:.1,roughness:.7}):nt.steel,qe,3),ve(o(Ke),a,qe);for(let je of[-1,1])ve(S(5,9,j,je*(W.w/2-2),-1,0),nt.yel,qe,1);W.sway&&Ee.push(je=>{qe.position.x=v(W.x+Math.sin((je+W.ph)*1.6)*W.sway),qe.rotation.z=Math.cos((je+W.ph)*1.6)*.06})}let Ge=(U,W,j,ae,we)=>{let qe=U.cx-U.w/2,Ke=U.cx+U.w/2,je=Y(U.y),xt=Y(U.y+U.l),ze=(dt,Dt,rn,Xt)=>{let tt=U.w;return[0,-Xt/tt,1,-Xt/tt,1,-rn/tt,0,-rn/tt]},Ft=ae-j,Rt=U.l;for(let dt=xt;dt<je-.01;){let Dt=Math.min(je,(Math.floor(dt/at)+1)*at),rn=(dt+Dt)/2;W("deck",O([v(qe),h(ae),_(Dt)],[v(Ke),h(ae),_(Dt)],[v(Ke),h(ae),_(dt)],[v(qe),h(ae),_(dt)],ze(qe,Ke,dt,Dt)),rn);for(let Xt of[-1,1]){let tt=v(Xt<0?qe:Ke),Jt=[tt,h(j),_(dt)],jt=[tt,h(j),_(Dt)],qt=[tt,h(ae),_(Dt)],en=[tt,h(ae),_(dt)],wn=[0,0,(Dt-dt)/80,0,(Dt-dt)/80,1,0,1];W("side",Xt<0?O(Jt,jt,qt,en,wn):O(jt,Jt,en,qt,wn),rn),W("haz",S(6,5,Dt-dt,0,0,0).translate(tt-Xt*h(3),h(ae-1),_(rn)),rn,!0),W(Xt<0?"nc":"np",S(2.5,2.5,Dt-dt).translate(tt+Xt*h(1),h(ae-9),_(rn)),rn)}dt=Dt+1e-6}for(let[dt,Dt]of[[je,1],[xt,-1]]){let rn=[v(qe),h(j),_(dt)],Xt=[v(Ke),h(j),_(dt)],tt=[v(Ke),h(ae),_(dt)],Jt=[v(qe),h(ae),_(dt)],jt=[0,0,U.w/80,0,U.w/80,1,0,1];W("side",Dt>0?O(rn,Xt,tt,Jt,jt):O(Xt,rn,Jt,tt,jt),dt),(Dt>0?!U.up:!U.down)&&W("haz",S(U.w,5,6).translate(v(U.cx),h(ae-1),_(dt-Dt*3)),dt,!0)}let Un=(dt,Dt,rn)=>{W(rn,rn==="ramp"?O([v(qe),h(j),_(dt)],[v(Ke),h(j),_(dt)],[v(Ke),h(ae),_(Dt)],[v(qe),h(ae),_(Dt)],[0,0,1,0,1,1,0,1]):O([v(Ke),h(j),_(dt)],[v(qe),h(j),_(dt)],[v(qe),h(ae),_(Dt)],[v(Ke),h(ae),_(Dt)],[0,0,1,0,1,1.3,0,1.3]),(dt+Dt)/2);for(let Xt of[-1,1]){let tt=v(Xt<0?qe:Ke),Jt=O([tt,h(j),_(dt)],[tt,h(j),_(Dt)],[tt,h(ae),_(Dt)],[tt,h(ae),_(Dt)],[0,0,1.6,0,1.6,1,1.6,1]);W("side",Jt,Dt);let jt=[tt,h(j+6),_(dt)],qt=[tt,h(ae+12),_(Dt)];W("yel",V(jt,qt,h(2.6)),Dt,!0);for(let en of[0,.5,1]){let wn=dt+(Dt-dt)*en,la=j+Ft*en;W("steel",V([tt,h(la),_(wn)],[tt,h(la+6+6*en),_(wn)],h(2)),Dt)}}};U.up&&Un(je+U.up,je,"ramp"),U.down&&Un(xt-U.down,xt,"deck")};for(let U of T.decks)if(U.lift){let W=new vt,j={};ge.add(W),Ge(U,(we,qe,Ke,je)=>(j[we]||(j[we]=[])).push(A(qe)),-14,0);for(let we in j)ve(on(j[we]),nt[we],W,3);let ae=[-1,1].flatMap(we=>[-1,1].map(qe=>ve(g(7,7,100,10,-100),nt.steel,W,1).position.set(v(U.cx+we*U.w*.36),0,_(Y(U.y+U.l/2)+qe*U.l*.38))));ve(L(80,26,1).translate(v(U.cx),0,_(Y(U.y)-24)),He("LIFT","#fcee0a",192,60),W),Ee.push((we,qe)=>{W.position.y=h(qe.lv(U.i)*wo)})}else Ge(U,b,U.b*wo,U.h*wo),ve(L(56,22,1).translate(v(U.cx),h(U.h*wo),_(Y(U.y)-20)),He(`${U.h+1}F`,"#fcee0a",160,60),ge);for(let U=700;U<G-250;U+=900){let W=Y(U),j=134,ae=new vt,we={},qe=[],Ke=(je,xt,ze,Ft)=>{xt=A(xt),(we[je]||(we[je]=[])).push(xt),Ft&&qe.push(xt)};ge.add(ae);for(let je of[-1,1]){let xt=v(x+je*(I+12));Ke("dark",S(18,j-Dn,18,0,(j+Dn)/2,0).translate(xt,0,_(W)),W,!0),Ke("steel",S(28,7,26,0,Dn+3,0).translate(xt,0,_(W)),W,!0),Ke(je<0?"nc":"np",S(3,j-Dn-14,3,-je*10,(j+Dn)/2,0).translate(xt,0,_(W)),W)}Ke("dark",S(I*2+60,18,20,0,j+8,0).translate(0,0,_(W)),W,!0),Ke("haz",O([v(P-24),h(j+2),_(W+11)],[v(B+24),h(j+2),_(W+11)],[v(B+24),h(j+9),_(W+11)],[v(P-24),h(j+9),_(W+11)],[0,0,20,0,20,.6,0,.6]),W),Ke("nc",S(I*2,2.5,2.5,0,j+14,0).translate(0,0,_(W+11)),W),Ke("dark",S(164,38,6,0,j-25,0).translate(0,0,_(W)),W,!0),ve(new Qt(h(154),h(32)).translate(0,h(j-25),_(W+4)),new wt({map:Ue(`GOAL ${Math.max(0,Math.round((G-U)/10))}M`,"#fcee0a",256,54),color:new Ye(1.3,1.3,1.3)}),ae);for(let je in we)ve(on(we[je]),nt[je],ae,1);ve(o(on(qe)),a,ae),Ee.push((je,xt)=>{ae.visible=xt.py>W+30})}for(let U of[-1,1])for(let W=200+(U>0?225:0);W<G-60;W+=450){let j=Y(W);if(T.gaps.some(we=>we.side===U&&W>we.from-20&&W<we.to+20))continue;let ae=v(x+U*(I+13));b("steel",g(2.6,4,84,8,Dn).translate(ae,0,_(j)),j,!0),b("steel",V([ae,h(Dn+82),_(j)],[ae-U*h(40),h(Dn+92),_(j)],h(2.4)),j),b("dark",S(26,6,12,0,Dn+92,0).translate(ae-U*h(44),0,_(j)),j,!0),b("lamp",S(20,3,9,0,Dn+88,0).translate(ae-U*h(44),0,_(j)),j),b("poolL",L(120,120,1.2).translate(v(x+U*(I-40)),0,_(j)),j)}nt.lamp=r(16771520,2.2),nt.poolL=c(f(),16767392,.16);for(let U in Le){let W=Le[U];for(let j in W.m)ve(on(W.m[j]),nt[j],ge,["road","deck","ramp","side","wall","yel","haz","steel","dark"].includes(j)?j==="road"?2:3:0);W.ink.length&&ve(o(on(W.ink)),a,ge)}if(Ae.length){let U=ve(on(Ae),new wt({map:K,blending:Rn,transparent:!0,depthWrite:!1,side:Zt,color:new Ye(1.6,1.6,1.6)}),ge)}for(let U of T.lowg)ve(new Pn(h(I*2),h(120),h(U.to-U.from)).translate(0,h(60),_(Y((U.from+U.to)/2))),ot(8015871,.07),ge);if(T.cells.length){let U=T.cells.length,W=new Pn(1,1,1);be=new Ua(W,p(new Sn({color:16777215,metalness:.4,roughness:.5})),U),be.receiveShadow=!0,be.frustumCulled=!1,be.userData.y=new Float32Array(U),ge.add(be)}if(T.chase){Xe=new vt,ge.add(Xe);let U=h(1400),W=h(170);ve(new Qt(U,W,60,1).translate(0,W/2,0),u("virus",()=>new an({transparent:!0,side:Zt,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:"varying vec2 v; uniform float t; void main(){ v = uv; vec3 p = position; p.y += step(.5,uv.y)*(sin(p.x*7.+t*20.)*.35+sin(p.x*2.3-t*9.)*.4); gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"varying vec2 v; uniform float t; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); } void main(){ vec2 g = floor(vec2(v.x*150., v.y*18.-t*8.)); float n = h(g+floor(t*12.)); float s = step(.5, fract(v.y*9.-t*2.)); vec3 c = mix(vec3(.55,0.,.1), vec3(1.6,.16,.35), n*.7+s*.3); c += step(.955,n)*1.4 + smoothstep(.9,1.,v.y)*vec3(2.,1.4,1.6); gl_FragColor = vec4(c, .86); }"})),Xe),ve(L(1400,2600,3).translate(0,0,h(1300)),ot(16715840,.5),Xe);for(let j=-1;j<2;j+=2)ve(new Qt(h(150),h(44)).translate(h(j*100),h(92),.1),He("VIRUS","#ffffff",256,64),Xe)}}let nn=()=>u("beam2",()=>l(8,64,T=>{let I=T.createLinearGradient(0,64,0,0);I.addColorStop(0,"rgba(255,255,255,.95)"),I.addColorStop(1,"rgba(255,255,255,0)"),T.fillStyle=I,T.fillRect(0,0,8,64)})),Ct={},ft=(T,I)=>Ct[T]||(Ct[T]=(()=>{let P=I().map(([G,H,te=1])=>({g:A(G),m:H,ink:te})),B=new Map;P.forEach(G=>B.set(G.m,(B.get(G.m)||[]).concat(G.g)));let Z=P.filter(G=>G.ink).map(G=>G.g);return{parts:[...B].map(([G,H])=>[on(H),G]),ink:Z.length?o(on(Z)):null}})()),me=(T,I)=>{let P=new vt;for(let[B,Z]of T.parts)ve(B,Z,P,3);return T.ink&&ve(T.ink,a,P),I.add(P),P},gt=()=>_e(2304828,{metalness:.75,roughness:.35}),et=()=>s(11451596,.24),lt=()=>_e(16576010,{roughness:.36}),C=()=>_e(14688572,{roughness:.34}),E=(T,I,P)=>{let B=ve(T,I,P);return B.userData.own=1,B},J=(T,I=.8)=>T.r?R(T.r,I):L(T.w,T.l,I),ye=(T,I,P,B=2)=>E(T.r?w(T.r,B,1.5):on([[T.w,B*2,0,T.l/2],[T.w,B*2,0,-T.l/2],[B*2,T.l,T.w/2,0],[B*2,T.l,-T.w/2,0]].map(([Z,G,H,te])=>A(S(Z,B*2,G,H,1,te)))),I,P),he=T=>(T=T.clone(),T.userData={cp:1},T),Pe=T=>(T-3)/12*Yn,Fe={boost(T,I){me(ft(`boost${T.w}${T.l}`,()=>[[S(T.w+10,5,T.l+10,0,1.5,0),gt()],[S(5,7,T.l+6,-T.w/2-3,3,0),lt()],[S(5,7,T.l+6,T.w/2+3,3,0),lt()]]),I);let P=he(fe);return P.repeat.set(1,T.l/T.w*.9),P.needsUpdate=!0,E(L(T.w,T.l,4.6),new wt({map:P,color:new Ye(1.7,1.7,1.7)}),I),I.rotation.y=-Math.atan2(T.dy,T.dx)-Math.PI/2,(B,Z)=>{P.offset.y=-Z.time*1.8}},bumper(T,I){let P=T.r,B=me(ft("bump"+P,()=>[[g(P+3,P+6,6,24),gt()],[g(P*.78,P*.86,24,24,5),et()],[g(P,P,9,28,27),_e(16732120,{roughness:.3})],[g(P*.55,P*.95,7,24,36),gt()],[new Xn(h(P*.4),16,10).translate(0,h(43),0),lt()]]),I),Z=E(w(P*.86,2.6,16),r(y,2.4),I);return(G,H)=>{let te=zu(1-(H.time-G.hitAt)/.22,0,1);I.scale.set(1+te*.28,1-te*.2,1+te*.28),Z.material.color.set(te?16777215:y).multiplyScalar(2+te*3)}},barrel(T,I){let P=T.r;me(ft("barrel"+P,()=>[[g(P,P,38,22),C()],[g(P+1.8,P+1.8,4,22,1),gt()],[g(P+1.8,P+1.8,4,22,33),gt()],[g(P+.8,P+.8,10,22,14),se()],[g(P*.3,P*.3,4,12,38),et()]]),I);let B=E(new Xn(h(4),10,8).translate(0,h(44),0),r(16752688,2),I);return(Z,G)=>{B.material.color.set(16752688).multiplyScalar(1+2*(Math.sin(G.time*7+Z.x)>0))}},spikes(T,I){let P=T.r,B=T.skin==="fire",Z=E(R(P,1.2),c(f(),B?12601864:16722517,.7),I);if(B){E(w(P,2,1.5),r(16742938,1.6),I);let ue=Array.from({length:5},(Be,nt)=>{let Le=nt*Yn/4,at=nt?P*.5:0,b=new st(u("flG",()=>on([0,1,2].map(F=>A(new Qt(h(46),h(74)).translate(0,h(37),0).rotateY(F*Math.PI/3))))),u("flM",()=>new wt({map:We(),transparent:!0,depthWrite:!1,side:Zt,blending:Rn,color:new Ye(.42,.42,.42)})));return I.add(b),b.position.set(h(Math.cos(Le)*at),0,h(Math.sin(Le)*at)),b});return(Be,nt)=>{let Le=nt.spikesOn(Be);Z.material.opacity=Le?.95:.3,ue.forEach((at,b)=>{at.visible=Le,at.scale.set(.85+.2*Math.sin(nt.time*17+b),.75+.4*Math.abs(Math.sin(nt.time*11+b*2)),.85+.2*Math.sin(nt.time*17+b)),at.rotation.y=Math.sin(nt.time*5+b)*.5})}}let G=ft("spkb"+P,()=>[[g(P,P+4,4,32,-1),gt()],[w(P-2,3,3),lt()]]);me(G,I);let H=me(ft("spk"+P,()=>{let ue=[];for(let Be=-P;Be<=P;Be+=19)for(let nt=-P+(Math.round(Be/19)&1?9:0);nt<=P;nt+=19)Math.hypot(nt,Be)<P-9&&ue.push([new ka(h(6.4),h(30),6).translate(h(nt),h(15),h(Be)),s(14673904,.18)]);return ue}),I),te=E(w(P+1,2,4),r(16722517,2),I),Y=0;return(ue,Be)=>{let nt=Be.spikesOn(ue),Le=ue.on+ue.off,at=!nt&&ue.on&&((Be.time-(ue.t0||0))%Le+Le)%Le>Le-.7;Y+=((nt?1:.06)-Y)*.35,H.scale.y=Math.max(.03,Y),te.material.color.set(at&&Math.sin(Be.time*30)>0?16576010:16722517).multiplyScalar(nt?2.6:1.3),Z.material.opacity=nt?.9:.25}},laser(T,I){let P=ft("lpost",()=>[[g(9,12,6,8),gt()],[g(6.5,6.5,30,8,5),et()],[g(9,7,8,8,33),gt()],[g(3,3,5,8,41),C()]]),B=me(P,I),Z=me(P,I),G=E(new vn(h(2.6),h(2.6),1,8).rotateZ(Math.PI/2),r(16722517,3.6),I),H=E(new vn(h(9),h(9),1,10).rotateZ(Math.PI/2),c(null,16722517,.3),I);return G.position.y=H.position.y=h(24),(te,Y)=>{let ue=Y.seg(te,0),Be=h(Math.hypot(ue.x2-ue.x1,ue.y2-ue.y1)),nt=Y.laserOn(te,Y.time),Le=!nt&&Y.laserOn(te,Y.time+.5);I.rotation.y=-Math.atan2(ue.y2-ue.y1,ue.x2-ue.x1),I.position.x=v((ue.x1+ue.x2)/2),I.position.z=_((ue.y1+ue.y2)/2),B.position.x=-Be/2,Z.position.x=Be/2,G.scale.x=H.scale.x=Be;let at=nt?1:.16;G.scale.y=G.scale.z=at,H.visible=nt,H.scale.y=H.scale.z=1+.15*Math.sin(Y.time*40),G.material.color.set(Le&&Math.sin(Y.time*40)>0?16576010:16722517).multiplyScalar(nt?4:1.6)}},magnet(T,I){let P=T.power>0,B=P?16732120:61695,Z=()=>new Kn(h(17),h(7),10,20,Math.PI),G=ft("mag"+P,()=>[[g(28,32,6,24),gt()],[Z().translate(0,h(26),0),_e(P?14688572:2064352,{roughness:.3})],[g(7,7,14,12,12).translate(h(17),0,0),_e(P?14688572:2064352,{roughness:.3})],[g(7,7,14,12,12).translate(h(-17),0,0),_e(P?14688572:2064352,{roughness:.3})],[g(7.6,7.6,7,12,6).translate(h(17),0,0),et()],[g(7.6,7.6,7,12,6).translate(h(-17),0,0),et()]]),H=me(G,I);E(R(T.r,1),c(f(),B,.35),I),E(w(T.r,1.4,1.5,64),r(B,1.2),I);let te=[0,1,2].map(()=>E(new Mi(.93,1,56).rotateX(-Math.PI/2).translate(0,h(2),0),c(null,B,.6),I));return(Y,ue)=>{H.rotation.y=ue.time*.9,te.forEach((Be,nt)=>{let Le=(((P?-ue.time:ue.time)*.7+nt/3)%1+1)%1,at=Math.max(.02,h(Y.r)*Le);Be.scale.set(at,1,at),Be.material.opacity=.8*Math.sin(Le*Math.PI)})}},mover(T,I){let P=T.len,B=T.skin==="door"||T.lock;if(T.skin==="popup"){let G=u("ad",()=>l(256,160,H=>{H.fillStyle="#f2f6fb",H.fillRect(0,0,256,160),H.fillStyle="#2b6cff",H.fillRect(0,0,256,40),H.fillStyle="#ff2a55",H.fillRect(214,5,34,30),H.fillStyle="#fff",H.font="900 30px sans-serif",H.textAlign="center",H.fillText("\xD7",231,31),H.fillStyle="#05060a",H.font="900 60px sans-serif",H.fillText("\u5EE3\u544A\uFF01",128,122)}));me(ft("pop"+P,()=>[[S(P,44,8,0,24,0),_e(9413563)]]),I);for(let H of[1,-1]){let te=E(new Qt(h(P-4),h(40)).translate(0,h(24),h(4.6)),new wt({map:G}),I);te.rotation.y=H>0?0:Math.PI}}else if(T.hp!=null){me(ft("fwf"+P,()=>{let Y=Math.max(1,Math.round(P/95)),ue=[[S(P+8,8,16,0,3,0),gt()],[S(P+4,5,10,0,55,0),gt()]];for(let Be=0;Be<=Y;Be++)ue.push([S(9,58,14,-P/2+P*Be/Y,52/2+3,0),et()]);return ue}),I);let H=he(Ie);H.repeat.set(P/46,1.3),H.needsUpdate=!0;let te=E(new Qt(h(P),h(52)).translate(0,h(52/2+4),0),new wt({map:H,transparent:!0,opacity:.85,side:Zt,depthWrite:!1}),I);I.userData.fw=te}else if(B)me(ft("door"+P,()=>{let G=Math.max(1,Math.round(P/110)),H=[[S(P+14,9,20,0,58,0),gt()],[S(P,8,22,0,2,0),gt()]];for(let te=0;te<G;te++){let Y=P/G,ue=-P/2+Y*(te+.5),Be=new Pn(h(Y-5),h(50),h(12)).translate(h(ue),h(30),0),nt=Be.attributes.uv;for(let Le=0;Le<nt.count;Le++)nt.setXY(Le,nt.getX(Le)*Y/44,nt.getY(Le));H.push([Be,se()],[S(Y*.5,13,15,ue,30,0),gt()])}for(let te of[-1,1])H.push([S(13,66,22,te*(P/2+3),33,0),et()]);return H}),I);else{let G=T.skin==="sweep",H=G?34:18,te=G?30:17,Y=!T.speed&&T.move==="spin";if(me(ft("mv"+P+G+Y,()=>{let ue=new Pn(h(P),h(te),h(H)).translate(0,h(te/2+(Y?3:8)),0),Be=ue.attributes.uv;for(let Le=0;Le<Be.count;Le++)Be.setXY(Le,Be.getX(Le)*P/40,Be.getY(Le));let nt=[[ue,G?se(16728160):se()]];for(let Le of[-1,1])nt.push([S(13,te+5,H+5,Le*(P/2-5),te/2+(Y?3:8),0),et()]);return Y?nt.push([S(P+6,7,H+10,0,2,0),gt()]):T.move==="spin"&&nt.push([g(G?24:17,G?30:21,te+13,20),gt()],[g(G?13:9,G?17:12,7,16,te+13),lt()]),nt}),I),!Y){let ue=[-1,1].map(Be=>E(new Xn(h(4.5),10,8).translate(h(Be*(P/2-5)),h(te+13),0),r(16722517,2),I));I.userData.l=ue}}let Z=new Ye;return(G,H)=>{let te=H.seg(G,H.time),Y=zu(1-(H.time-G.hitAt)/.2,0,1);I.position.x=v((te.x1+te.x2)/2),I.position.z=_((te.y1+te.y2)/2),I.rotation.y=-Math.atan2(te.y2-te.y1,te.x2-te.x1),I.position.y+=Y*.12,I.userData.l&&I.userData.l.forEach(Be=>Be.material.color.set(16722517).multiplyScalar(1+2.2*(.5+.5*Math.sin(H.time*9))));let ue=I.userData.fw;if(ue){let Be=zu(G.hp/G.hp0,0,1),nt=G.flash>0;nt&&(G.flash-=1/60),Z.set(nt?16777215:Be>.5?4182271:16726634),ue.material.color.copy(Z).multiplyScalar(nt?3:1.5+.25*Math.sin(H.time*5)),ue.material.opacity=Be<.5&&Math.sin(H.time*31)>.6?.3:.85,ue.material.map.offset.y=H.time*.12}}},ice(T,I){E(J(T,1.4),u("iceM"+!!T.r,()=>{let Z=yt();return new Sn({map:Z,color:10476799,emissive:7325951,emissiveMap:Z,emissiveIntensity:.3,metalness:.2,roughness:.06,envMapIntensity:1.6,transparent:!0,opacity:.8})}),I).receiveShadow=!0,ye(T,r(11074559,1.3),I,1.6);let P=T.r?T.r*1.5:T.w,B=T.r?T.r*1.5:T.l;return me(ft(`icec${P}${B}`,()=>{let Z=[],G=Math.round(P*B/9e3)+3;for(let H=0;H<G;H++){let te=5+H*7%8,Y=(H*.618%1-.5)*P*.96,ue=((H*.377+.2)%1-.5)*B*.96;Math.abs(Y)<P*.42&&Math.abs(ue)<B*.42||Z.push([new Zs(h(te)).scale(.7,1.3,.7).translate(h(Y),h(te*.4),h(ue)),_e(13169407,{metalness:.1,roughness:.08})])}return Z.push([new Zs(h(6)).translate(h(-P*.48),h(3),h(-B*.48)),_e(13169407,{metalness:.1,roughness:.08})]),Z}),I),()=>{}},wind(T,I){let P=Pe(T.dir),B=he(ie),Z=T.r?T.r*2:T.w,G=T.r?T.r*2:T.l,H=E(J(T,6),new wt({map:B,transparent:!0,depthWrite:!1,opacity:.9}),I);B.center.set(.5,.5);let te=Math.abs(Math.cos(P))>.7;B.repeat.set(te?G/150:Z/150,te?Z/260:G/260),T.r&&B.repeat.set(1.4,1.1);let Y=H.geometry.attributes.uv;for(let Le=0;Le<Y.count;Le++){let at=Y.getX(Le)-.5,b=Y.getY(Le)-.5,F=-P-Math.PI/2;Y.setXY(Le,.5+at*Math.cos(F)-b*Math.sin(F),.5+at*Math.sin(F)+b*Math.cos(F))}B.needsUpdate=!0,E(J(T,1),ot(8388576,.08),I),ye(T,r(14221302,.8),I,1);let ue=ft("fan",()=>[[g(22,26,9,20),gt()],[w(20,3,10),et()]]),Be=ft("fanb",()=>[0,1,2,3].map(Le=>[S(30,3,9).rotateX(.5).translate(h(0),h(11),0).rotateY(Le*Math.PI/4),lt()])),nt=[-1,1].map(Le=>{let at=new vt;return I.add(at),at.position.set(-Math.cos(P)*h(te?Z/2-26:0)+(te?0:Le*h(Z/2-34)),0,-Math.sin(P)*h(te?0:G/2-26)+(te?Le*h(G/2-34):0)),me(ue,at),me(Be,at)});return(Le,at)=>{B.offset.y=-at.time*1.3*Le.power,nt.forEach(b=>{b.rotation.y=at.time*14})}},portal(T,I){let P=!!T.dst,B=P?3520767:16735432,Z=T.r;me(ft("port"+Z+P,()=>[[w(Z+5,6,4),gt()],...[0,1,2,3].map(Y=>[S(15,14,11,Z+6,7,0).rotateY(Y*Yn/4+.4),_e(P?2064352:13645978)])]),I);let G=E(new Qt(h(Z*2),h(Z*2)).rotateX(-Math.PI/2).translate(0,h(5),0),new wt({map:de,color:B,transparent:!0,depthWrite:!1}),I),H=E(new vn(h(Z*1.05),h(Z*.9),h(70),28,1,!0).translate(0,h(38),0),c(nn(),B,.5),I),te=E(w(Z,2.4,9),r(B,2.4),I);return(Y,ue)=>{let Be=ue.time-Y.hitAt<.3;G.rotation.y=ue.time*(P?4:-4),G.material.color.set(B).multiplyScalar(Be?4:1.5),H.material.opacity=.4+.2*Math.sin(ue.time*5)+(Be?.5:0),te.position.y=h(4+4*Math.sin(ue.time*3))}},rail(T,I){let P=T.x2-T.x,B=T.y2-T.y,Z=Math.hypot(P,B);me(ft("rail"+Math.round(Z),()=>{let H=[],te=Math.max(2,Math.round(Z/40));for(let Y of[-10,10])H.push([V([0,h(16),h(Y)],[h(Z),h(16),h(Y)],h(3.8)),lt()]);for(let Y=0;Y<=te;Y++){H.push([S(7,5,34,Z*Y/te,10,0),gt()]);for(let ue of[-13,13])H.push([S(5,10,5,Z*Y/te,5,ue),et()])}for(let Y of[0,Z])H.push([g(18,21,15,20).translate(h(Y),0,0),gt()]);return H}),I);for(let H of[0,Z])E(w(11,2.6,16).translate(h(H),0,0),r(m,2.4),I);let G=[0,1,2,3].map(()=>E(new Xn(h(5),8,6).scale(2.6,.8,.8),r(15400959,2.4),I));return I.rotation.y=-Math.atan2(B,P),(H,te)=>G.forEach((Y,ue)=>Y.position.set(h(Z)*((te.time*.55+ue/4)%1),h(20),h(ue%2?10:-10)))},ramp(T,I){let P=T.w,B=T.l,Z=34,G=h(P/2),H=h(B/2),te=h(Z);me(ft(`ramp${P}${B}`,()=>[[on([O([G,0,H],[G,0,-H],[G,te,-H],[G,te,-H]),O([-G,0,-H],[-G,0,H],[-G,te,-H],[-G,te,-H]),O([G,0,-H],[-G,0,-H],[-G,te,-H],[G,te,-H])]),gt()],[V([-G-.1,h(7),H],[-G-.1,te+h(12),-H],h(3)),lt()],[V([G+.1,h(7),H],[G+.1,te+h(12),-H],h(3)),lt()],...[-1,1].flatMap(ue=>[0,.5,1].map(Be=>[V([ue*(G+.1),te*Be,H-2*H*Be],[ue*(G+.1),te*Be+h(7+5*Be),H-2*H*Be],h(2.2)),et()]))]),I),E(O([-G,.03,H],[G,.03,H],[G,te+.03,-H],[-G,te+.03,-H]),De&&De.rampM||oe(),I);let Y=E(V([-G,te,-H],[G,te,-H],h(2.6)),r(y,2.6),I);return(ue,Be)=>Y.material.color.set(y).multiplyScalar(1.8+Math.sin(Be.time*6))},belt(T,I){let P=Pe(T.dir),B=Math.abs(Math.cos(P))>.7,Z=B?T.l:T.w,G=B?T.w:T.l,H=q(Je.belt);H.userData.cp=1,H.repeat.set(1,G/(Z*Je.belt.height/Je.belt.width)),E(L(Z-10,G,5),p(new Sn({map:H,metalness:.3,roughness:.5,emissive:16777215,emissiveMap:H,emissiveIntensity:.25})),I).receiveShadow=!0,me(ft(`belt${Z}|${G}`,()=>[[S(9,11,G+6,-Z/2,4,0),gt()],[S(9,11,G+6,Z/2,4,0),gt()],[new vn(h(7),h(7),h(Z),12).rotateZ(Math.PI/2).translate(0,h(1),h(G/2)),et()],[new vn(h(7),h(7),h(Z),12).rotateZ(Math.PI/2).translate(0,h(1),h(-G/2)),et()]]),I);for(let te of[-1,1])E(S(2.5,2.5,G,te*Z/2,10.5,0),r(16576010,1.5),I);return I.rotation.y=-P-Math.PI/2,(te,Y)=>{H.offset.y=-Y.time*120*(te.power||1)/(Z*Je.belt.height/Je.belt.width)}},turn(T,I){let P=T.r;me(ft("turnb"+P,()=>[[g(P+7,P+10,5,48),gt()],[w(P+5,3,5,56),lt()]]),I);let B=new vt;return I.add(B),me(ft("turn"+P,()=>[[g(P,P,8,48,1),_e(3819112)],[g(15,19,9,16,8),et()],...[0,1,2,3,4,5].map(Z=>[S(P*.62,4,13,P*.6,10,0).rotateY(Z*Yn/6),Z%2?_e(3520767,{roughness:.3}):_e(16735432,{roughness:.3})])]),B),E(w(P-3,2,9.5,56),r(m,1.8),B),(Z,G)=>{B.rotation.y=-G.time*(Z.speed||.5)*Yn}},switch(T,I){let P=T.r;me(ft("swb"+P,()=>[[g(P+7,P+11,6,28),gt()],[w(P+4,3,6),et()]]),I);let B=me(ft("swc"+P,()=>[[g(P-2,P,12,28),lt()],[g(P*.5,P*.62,3,20,12),gt()]]),I),Z=E(w(P+13,2,2,48),r(16576010,2),I);return(G,H)=>{B.position.y=h(G.on?-4:5),Z.visible=!G.on;let te=1+.14*Math.sin(H.time*6);Z.scale.set(te,1,te)}},oneway(T,I){let P=T.w||380,B=he(fe);B.repeat.set(Math.round(P/40),1),B.needsUpdate=!0,E(L(P,40,1.6),new wt({map:B,blending:Rn,transparent:!0,depthWrite:!1}),I);let Z=E(new Qt(h(P),h(30)).translate(0,h(15),0),new wt({map:nn(),color:m,transparent:!0,opacity:.4,side:Zt,depthWrite:!1,blending:Rn}),I);return E(S(P,4,5,0,2,0),r(m,2.2),I),me(ft("ow"+P,()=>[-1,1].map(G=>[S(12,34,14,G*(P/2-6),17,0),gt()])),I),(G,H)=>{B.offset.y=-H.time*1.2}},chip(T,I){let P=new vt;I.add(P);let B=E(new Zs(h(17)).scale(1,1.25,.6),T.had?_e(4879492,{transparent:!0,opacity:.5}):p(new Sn({color:55551,emissive:51455,emissiveIntensity:.7,metalness:.4,roughness:.12})),P);ve(o(B.geometry),a,P).userData.own=1;let Z=E(w(24,1.8,0),r(T.had?3828346:m,T.had?.8:2.2),P);return E(R(30,1),c(f(),m,T.had?.15:.6),I),T.had||E(new vn(h(9),h(14),h(110),16,1,!0).translate(0,h(56),0),c(nn(),m,.35),I),(G,H)=>{P.position.y=h(30+Math.sin(H.time*4+(G.idx||0))*5),P.rotation.y=H.time*2,Z.rotation.x=Math.sin(H.time*2)*.5}},pit(T,I){return E(R(T.r,1.2),new wt({color:131848}),I),E(w(T.r,4,1.5),r(16722517,1.8),I),me(ft("pit"+T.r,()=>[[w(T.r+8,5,2),se()]]),I),()=>{}},tube(T,I){let B=Array.from({length:41},(Te,$e)=>{let Ae=De.tubePt(T,$e/40);return new D(h(Ae.x-T.x),h(Ae.z),h(Ae.y-T.y))}),Z=new D(0,h(4),0),G=new D(h(T.ex-T.x),h(4),h(T.ey-T.y)),H=new rs([Z,...B,G]),te=h(26);E(new vs(H,90,te,16),u("tubeGl",()=>new Sn({color:10476799,transparent:!0,opacity:.2,roughness:.04,metalness:.2,envMapIntensity:2.6,depthWrite:!1,side:Zt})),I);let Y=[],ue=new D,Be=new D,nt=new D(0,0,1),Le=Math.max(6,Math.round(H.getLength()/2.6));for(let Te=0;Te<=Le;Te++)H.getPointAt(Te/Le,ue),H.getTangentAt(Te/Le,Be),Y.push(A(new Kn(te*1.05,h(3.4),6,24).applyQuaternion(new $n().setFromUnitVectors(nt,Be)).translate(ue.x,ue.y,ue.z)));let at=on(Y),b=E(at,et(),I);b.castShadow=!0,E(o(at),a,I);let F=[0,1,2,3].map(()=>E(new Kn(te*.8,h(3),6,24),r(y,2.6),I)),ee=ft("tbm"+T.r,()=>[[g(T.r+10,T.r+15,7,32),gt()],[w(T.r+6,5,8),_e(16732120,{roughness:.3})]]);me(ee,I);let X=new vt;X.position.set(G.x,0,G.z),I.add(X),me(ee,X);let $=E(new Qt(h(T.r*2),h(T.r*2)).rotateX(-Math.PI/2).translate(0,h(9),0),new wt({map:de,color:y,transparent:!0,depthWrite:!1}),I);return(Te,$e)=>{let Ae=$e.tubeOpen(Te);$.rotation.y=$e.time*4,$.material.color.set(Ae?y:3752014).multiplyScalar(Ae?1.6:1),F.forEach((Ge,U)=>{let W=($e.time*.5+U/4)%1;H.getPointAt(W,Ge.position),H.getTangentAt(W,Be),Ge.quaternion.setFromUnitVectors(nt,Be),Ge.visible=Ae})}}},oe=()=>u("rampM",()=>{let T=q(Je.top);return p(new Sn({map:T,emissive:16777215,emissiveMap:T,emissiveIntensity:.12,metalness:.3,roughness:.4,side:Zt}))});function le(T,I){e.remove(I.G),I.G.traverse(P=>{if(P.userData.own){P.geometry.dispose();let B=P.material.map;B&&B.userData.cp&&B.dispose()}}),Mt.delete(T)}function Ne(T){ce++;let I=_(T.camy),P=T.tr;P.time=T.time;for(let B of P.props){if(B.dead||!Fe[B.type])continue;let Z=B.type==="rail"?Math.max(B.y,B.y2):B.type==="tube"?Math.max(B.y,B.ey):B.y,G=B.type==="rail"?Math.min(B.y,B.y2):B.type==="tube"?Math.min(B.y,B.ey):B.y,H=Mt.get(B);if(!(_(Z)>I-78&&_(G)<I+26)){H&&(H.G.visible=!1,H.s=ce);continue}if(!H){if(B.type==="belt"&&!Je.belt||B.type==="ramp"&&!Je.top)continue;let Y=new vt;e.add(Y),H={G:Y,up:Fe[B.type](B,Y)},Mt.set(B,H)}H.s=ce,H.G.visible=!0,H.G.position.set(v(B.x),h(B.deck?P.lv(B.deck.i)*wo:0),_(B.y)),H.up(B,P)}for(let[B,Z]of Mt)Z.s!==ce&&le(B,Z)}let Qe=[];function N(T,I,P){T.forEach((B,Z)=>{let G=Qe[Z];if(!G){let Y=new vt;G=Qe[Z]={G:Y,c:ve(new Qt(1,1).translate(0,.5,0),new wt({transparent:!0,alphaTest:.35,side:Zt}),Y),b:Array.from({length:6},(ue,Be)=>ve(new Qt(1,1).translate(0,.5,0),new wt({transparent:!1,alphaTest:.35,side:Zt,color:Be>4?329226:4016760}),Y)),s:ve(R(34,1.5),new wt({map:f(),color:0,transparent:!0,opacity:.6,depthWrite:!1}),Y),r:ve(w(40,2,2,40),r(16722517,1.6),Y)},e.add(Y)}G.G.visible=!0;let H=u("mobT"+B.img.src,()=>{let Y=new Mn(B.img);return Y.colorSpace=dn,Y.needsUpdate=!0,Y});G.c.material.map!==H&&(G.c.material.map=H,G.c.material.needsUpdate=!0);let te=h(104)*(B.k||1);G.c.scale.set(te*B.face,te*B.img.height/B.img.width,1),G.c.position.y=h(4+Math.sin(P*7+B.x*.05)*3),G.G.position.set(v(B.x),h(B.z),_(B.y)),G.G.rotation.y=I,G.c.rotation.x=-.5,G.c.material.color.setScalar(B.flash?2.6:1.35),G.c.rotation.y=Math.sin(P*1.7+Z*2)*.32,G.b.forEach((Y,ue)=>{Y.material.map!==H&&(Y.material.map=H,Y.material.onBeforeCompile=nt=>{nt.fragmentShader=nt.fragmentShader.replace("#include <map_fragment>","diffuseColor.a = texture2D(map, vMapUv).a;")},Y.material.needsUpdate=!0),Y.scale.copy(G.c.scale),Y.rotation.copy(G.c.rotation),Y.position.copy(G.c.position);let Be=-(ue+1)*h(2.1);Y.translateZ(Be)})});for(let B=T.length;B<Qe.length;B++)Qe[B].G.visible=!1}let re=()=>u("rock",()=>new Ka(h(16),0)),xe=[],Re=(T,I)=>xe[T]||(xe[T]=I()),Oe=[],ke=[],rt=null;function Se(T,I){let P=T?T.shots:[];for(let H=0;H<Math.max(P.length,xe.length);H++){let te=Re(H,()=>{let Y=new vt;return ve(re(),_e(9081244,{metalness:.1,roughness:.8}),Y,1),ve(u("rockI",()=>o(re())),a,Y),e.add(Y),Y});te.visible=H<P.length,te.visible&&(te.position.set(v(P[H].x),h(22),_(P[H].y)),te.rotation.set(I*9,I*7,0))}let B=T?T.rings:[];for(let H=0;H<Math.max(B.length,Oe.length);H++){let te=Oe[H]||(Oe[H]=ve(new vn(1,1,h(26),64,1,!0).translate(0,h(13),0),c(nn(),y,.95),e));if(te.visible=H<B.length,te.visible){te.position.set(v(B[H].x),0,_(B[H].y));let Y=Math.max(.01,h(B[H].r));te.scale.set(Y,1,Y),te.material.color.copy(d(B[H].col||"#ff4fd8")).multiplyScalar(2)}}let Z=T?T.bolts.filter(H=>H.t<=0):[];for(let H=0;H<Math.max(Z.length,ke.length);H++){let te=ke[H]||(ke[H]=(()=>{let Y=new vt;for(let ue=0;ue<3;ue++){let Be=[0,0,0],nt=[];for(let Le=1;Le<10;Le++){let at=[(Math.random()-.5)*1.5,Le*2,(Math.random()-.5)*1.5];nt.push(A(V(Be,at,.13-ue*.03))),Be=at}ve(on(nt),r(ue?8380415:16777215,4),Y)}return e.add(Y),Y})());te.visible=H<Z.length&&Z[H].fx>0,te.visible&&(te.position.set(v(Z[H].x),0,_(Z[H].y)),te.rotation.y=Math.floor(I*30)*1.7,te.children.forEach((Y,ue)=>{Y.visible=(Math.floor(I*30)+ue)%2===0}))}let G=T&&T.shield;if(G&&!rt){rt=new vt;let H=new vn(1,1,h(46),28,1,!0,Math.PI/2-1.13,2.26).translate(0,h(27),0);ve(H,new wt({map:Ie,color:16576010,transparent:!0,opacity:.85,side:Zt,depthWrite:!1}),rt),e.add(rt)}if(rt&&(rt.visible=!!G,G)){let H=h(G.r);rt.position.set(v(G.x),0,_(G.y)),rt.scale.set(H,1,H),rt.rotation.y=-G.a;let te=rt.children[0].material;te.opacity=G.off?.2:.85,te.color.set(G.hit?16777215:16576010).multiplyScalar(G.hit?3:1.5)}}let At=()=>u("zoneT",()=>l(256,256,T=>{let I=T.createRadialGradient(128,128,20,128,128,127);I.addColorStop(0,"rgba(255,255,255,.10)"),I.addColorStop(.7,"rgba(255,255,255,.22)"),I.addColorStop(1,"rgba(255,255,255,.6)"),T.fillStyle=I,T.beginPath(),T.arc(128,128,127,0,Yn),T.fill(),T.globalCompositeOperation="destination-out";for(let P=0;P<256;P+=14)for(let B=(P/14&1)*7;B<256;B+=14)T.beginPath(),T.arc(B,P,2.6,0,Yn),T.fill()})),it=()=>u("ringG",()=>new Mi(.962,1,72).rotateX(-Math.PI/2)),Ve=()=>u("dashG",()=>on(Array.from({length:16},(T,I)=>new Mi(.95,1,4,1,I*Yn/16,Yn/16*.62).rotateX(-Math.PI/2)))),St=T=>new wt({transparent:!0,depthWrite:!1,side:Zt,...T}),mn={zone(){let T=new vt,I=new vn(1,1,1,64,1,!0).translate(0,.5,0);return T.userData={f:ve(new ss(1,56).rotateX(-Math.PI/2).translate(0,.07,0),St({map:At()}),T),d:ve(Ve(),St({}),T),p:ve(it(),St({}),T),c:ve(I,c(nn(),16777215,.5),T)},T.userData.d.position.y=.12,T.userData.p.position.y=.14,T},box(){let T=new vt;return T.userData={f:ve(new Qt(2,2).rotateX(-Math.PI/2).translate(0,.08,0),St({map:Ie}),T),c:ve(new vn(Math.SQRT2,Math.SQRT2,1,4,1,!0).rotateY(Math.PI/4).translate(0,.5,0),c(nn(),16777215,.8),T),n:ve(on([[2,0,1],[2,0,-1]].flatMap(([I,,P])=>[new Pn(I,.06,.05).translate(0,.09,P),new Pn(.05,.06,I).translate(P,.09,0)])),r(16777215,2),T)},T},dome(){let T=new vt,I=he(Ie);return I.repeat.set(9,4),I.needsUpdate=!0,T.userData={s:ve(new Xn(1,36,14,0,Yn,0,Math.PI/2),St({map:I,blending:Rn}),T),r:ve(it(),St({}),T),t:I},T.userData.r.position.y=.14,T},beam(){let T=new vt,I=new vn(1,1,1,8).rotateZ(Math.PI/2).translate(.5,0,0);return T.userData={a:ve(I,r(16777215,3),T),b:ve(I,c(null,16777215,.28),T)},T},cloud(){let T=new vt;for(let I=0;I<12;I++){let P=new Da(new Lr({map:f(),transparent:!0,depthWrite:!1}));T.add(P)}return T.userData={},T},arm(){let T=new vt,I=u("armG",()=>new Xn(1,12,9)),P=u("armI",()=>o(I));for(let B=0;B<16;B++){let Z=new vt;ve(I,_e(12079103,{roughness:.25}),Z,1),ve(P,a,Z),T.add(Z)}return T},cross(){let T=new vt;return T.userData={m:ve(on([Ve().clone(),...[0,1,2,3].map(I=>new Qt(.44,.07).rotateX(-Math.PI/2).translate(1,0,0).rotateY(I*Yn/4))]),St({color:16722517}),T)},T}},Jn={};function Oo(T,I,P){for(let B in mn){let Z=Jn[B]||(Jn[B]=[]),G=T.filter(H=>H.k===B);for(let H=0;H<Math.max(G.length,Z.length);H++){let te=Z[H],Y=G[H];if(!Y){te.visible=!1;continue}te||(te=Z[H]=mn[B](),e.add(te)),te.visible=!0;let ue=te.userData,Be=d(Y.col||"#fff"),nt=Y.a==null?1:Y.a;if(te.position.set(v(Y.x),h(Y.z||0)+(Y.k==="zone"||Y.k==="cross"||Y.k==="dome",0),_(Y.y)),B==="zone"){let Le=Math.max(.01,h(Y.r));for(let at of[ue.f,ue.d,ue.p,ue.c])at.material.color.copy(Be);if(ue.f.scale.set(Le,1,Le),ue.d.scale.set(Le,1,Le),ue.d.rotation.y=-I*.7,ue.c.scale.set(Le,h(Y.h||40),Le),ue.f.material.opacity=(Y.fill==null?.5:Y.fill)*nt*.55,ue.f.visible=Y.fill!==0,ue.c.material.opacity=(Y.r<14?.5:.14+.2*(Y.pr||0))*nt,ue.d.material.color.multiplyScalar(1.7),ue.p.visible=Y.pr!=null,ue.p.visible){let at=Math.max(.01,Le*(Y.inn?1-Y.pr:Y.pr));ue.p.scale.set(at,1,at),ue.p.material.color.multiplyScalar(2.2)}}else if(B==="box"){let Le=h(Y.r);te.scale.set(Le,1,Le),ue.c.scale.y=h(Y.on?60:16),ue.f.material.color.copy(Be),ue.c.material.color.copy(Be),ue.n.material.color.copy(Be).multiplyScalar(Y.on?2.4:1),ue.f.material.opacity=Y.on?.5:.18,ue.c.material.opacity=Y.on?.6+.3*Math.sin(I*18):.3}else if(B==="dome"){let Le=h(Y.r);ue.s.scale.set(Le,Le*.92,Le),ue.r.scale.set(Le,1,Le),ue.s.material.color.copy(Be),ue.s.material.opacity=nt*(.32+.12*Math.sin(I*10)),ue.r.material.color.copy(Be).multiplyScalar(2),ue.t.offset.x=I*.06}else if(B==="beam"){let Le=h(Y.x2-Y.x),at=h(Y.y2-Y.y),b=Math.max(.01,Math.hypot(Le,at)),F=h(Y.w||3);te.position.y=h((Y.z||0)+(Y.h||24)),te.rotation.y=-Math.atan2(at,Le),ue.a.scale.set(b,F,F),ue.b.scale.set(b,F*3.2,F*3.2),ue.a.material.color.copy(Be).multiplyScalar(2.6),ue.b.material.color.copy(Be),ue.a.visible=!Y.dash||Math.sin(I*30)>-.3}else if(B==="cloud"){let Le=h(Y.r);te.children.forEach((at,b)=>{let F=b*2.4+I*(.25+b%3*.1),ee=Le*(b%4?.72:.3),X=.5+b%3*.5+.2*Math.sin(I*2+b);at.position.set(Math.cos(F)*ee,X,Math.sin(F)*ee),at.scale.setScalar(Le*1.15),at.material.color.set(b%2?16751334:13127640),at.material.opacity=.42*nt})}else if(B==="arm"){let Le=h(Y.x2-Y.x),at=h(Y.y2-Y.y),b=Math.hypot(Le,at)||1;te.children.forEach((F,ee)=>{let X=ee/15,$=Math.sin(I*12-X*7)*.5*Math.sin(X*Math.PI);F.position.set(Le*X-at/b*$,.8+Math.sin(X*Math.PI)*1.7,at*X+Le/b*$),F.scale.setScalar(.42-X*.17)})}else{let Le=h(Y.r);te.position.y+=.35,te.rotation.y=-I,te.scale.set(Le,1,Le),ue.m.material.color.copy(Be).multiplyScalar(2)}}}}let aa=new Yt,Bo=new D,oa=new D,zo=new $n,Zi=new Ye;return{set(T){T?k(T):zt();for(let[I,P]of Mt)le(I,P)},frame(T){let I=T.tr,P=!!(ge&&I&&I.road);if(ge&&(ge.visible=P),Ne({...T,tr:I||{props:[]}}),N(I?I.mobs:[],T.yaw||0,T.time),Se(I&&I.boss,T.time),Oo(I&&I.fx||[],T.time),!!P){K.offset.x=-T.time*3.4;for(let B of Ee)B(T.time,I);if(be){let B=be.userData.y;De.cells.forEach((Z,G)=>{B[G]=Z.st===2?B[G]-.5*Math.min(1,T.dt*60):0;let H=Z.st===1?Math.sin(T.time*70+G)*.05:0;Bo.set(v(Z.x)+H,h(-7)+Math.max(-26,B[G]),_(Z.y)),oa.set(h(Z.sw-4),h(14),h(Z.sl-4)),be.setMatrixAt(G,aa.compose(Bo,zo,oa)),be.setColorAt(G,Zi.set(Z.st===1?14696540:5924756))}),be.instanceMatrix.needsUpdate=!0,be.instanceColor&&(be.instanceColor.needsUpdate=!0)}Xe&&(Xe.visible=!!I.chase,I.chase&&(Xe.position.z=_(I.chase.y),u("virus").uniforms.t.value=T.time))}}}}var Ns=Math.PI*2,Us=(n,e,t)=>Math.max(e,Math.min(t,n)),Ep=(n,e)=>n+Math.random()*(e-n),Do=(n,e,t)=>n+(e-n)*t,tn=22.8,kt=10,jr=6.2,Vu=.42,iy=329226,Nn=3520767,Zn=16735432,rh=-8,fs=n=>n<jr-.8?-Vu+.05*(n/jr)**2:n<jr?Do(-Vu+.04,0,Wc.smoothstep(n,jr-.8,jr)):0,Vt,yn,On,ci,Hu,Ls,Ei=0,Ro=0,Wi=270,Xi=470,Os=1,sa=!1,Ds,ti,Co,Fs,Bn,Io,Po,ta,gp;var Wu,Xu,na,No,Tn,ih,ki,Yu,sy,Vi,Tp=[],ea=[Nn,Zn],ah=[];function ra(n){return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
  { float l = max(max(reflectedLight.directDiffuse.r, reflectedLight.directDiffuse.g), reflectedLight.directDiffuse.b); float s = l < 0.02 ? 0.0 : (floor(l * 3.0) + smoothstep(0.35, 0.65, fract(l * 3.0))) / 3.0; reflectedLight.directDiffuse *= mix(1.0, s / max(l, 0.001), 0.8); }`)},n}function xp(n,e,t,i,s){let r=n.onBeforeCompile,a=Object.prototype.hasOwnProperty.call(n,"onBeforeCompile"),o=l=>l.toFixed(4);return n.customProgramCacheKey=()=>["gf",e,t,i,s,a].join(),n.onBeforeCompile=l=>{a&&r(l),l.uniforms.gT=Tn.t,l.uniforms.gK=Tn.k,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 gW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
gW = (modelMatrix * vec4(transformed, 1.)).xyz;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 gW; uniform float gT, gK;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  { float mx = max(max(diffuseColor.r, diffuseColor.g), diffuseColor.b), mn = min(min(diffuseColor.r, diffuseColor.g), diffuseColor.b), sat = smoothstep(.12, .4, mx - mn) * ${o(i)}; vec3 dk = mix(vec3(.34,.27,.80), vec3(1.), sat); diffuseColor.rgb *= dk; totalEmissiveRadiance *= dk;
    vec2 p = gW.xz / ${o(e)}, f = fwidth(p) * 1.1, d = abs(fract(p - .5) - .5), w = vec2(.016), l = smoothstep(w + f, w, d) * min(vec2(1.), (w * 2. + f) / max(f * 2., vec2(1e-4))); float run = pow(1. - fract(gW.z / 26. + gT * .5), 10.), g = max(l.x, l.y);
    vec3 c = mix(vec3(.16,.62,1.), vec3(1.,.27,.74), smoothstep(-${o(t)}, ${o(t)}, gW.x)); totalEmissiveRadiance += c * (g * (.36 + .9 * run) + (exp(-d.x * 11.) + exp(-d.y * 11.)) * .055) * ${o(s)} * gK * (1. - sat * .8); }`)},n}var _p={},ni=(n,e)=>_p[n]||(_p[n]=e()),Gn=(n,e={})=>ni("p"+n+JSON.stringify(e),()=>ra(new Sn(Object.assign({color:n,metalness:.45,roughness:.34},e)))),oh=(n=12175060,e=.2)=>Gn(n,{metalness:.95,roughness:e}),us=(n,e=2.4)=>new wt({color:new Ye(n).multiplyScalar(e)}),Zu=ni("ink",()=>{let n=new wt({color:iy,side:Ln});return n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normal * 0.042;")},n}),wp=n=>{let e=n.clone();for(let t of Object.keys(e.attributes))t!=="position"&&e.deleteAttribute(t);return e=eh(e,.001),e.computeVertexNormals(),e};function fn(n,e,t,i=!0){let s=new st(n,e);return s.castShadow=i,s.receiveShadow=!0,t.add(s),s.add(new st(wp(n),Zu)),s}var ir=(n,e=48)=>new Qa(n.map(t=>new pe(t[0],t[1])),e),vp=(n,e,t,i=24)=>new vn(n,e,t,i);function qi(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new _s(i);return s.colorSpace=dn,s}var Fo=()=>ni("gt",()=>qi(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)})),ry=()=>ni("bt",()=>qi(256,256,n=>{n.translate(128,128);for(let e=0;e<26;e++){n.strokeStyle=`rgba(255,255,255,${.15+Math.random()*.6})`,n.lineWidth=1+Math.random()*3;let t=74+Math.random()*52,i=Math.random()*Ns;n.beginPath(),n.arc(0,0,t,i,i+.5+Math.random()*1.5),n.stroke()}})),Yi=(n,e,t=1)=>new wt({map:n,color:e,transparent:!0,opacity:t,depthWrite:!1,side:Zt,blending:Rn}),ku={},sr=n=>{if(ku[n])return ku[n];let e=new Ye(16777215);try{let t=/(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(n);t?e.setRGB(t[1]/255,t[2]/255,t[3]/255,dn):e.set(n)}catch{}return ku[n]=e},yp={};function Lo(n,e){return yp[n+e]||(yp[n+e]=(()=>{let t=n==="crown"?Bu("crown",e,1.36,1.36,.2,.2):Bu("ring",e,2.2,.96,.3,0);return t.capM=ra(new Sn({map:t.map,metalness:.3,roughness:.36,envMapIntensity:.9,emissive:16777215,emissiveMap:t.map,emissiveIntensity:.1})),t.sideM=ra(new Sn({vertexColors:!0,metalness:.55,roughness:.3})),t.neonM=new wt({vertexColors:!0,color:new Ye(1.2,1.2,1.2)}),t})())}var Mp=(n,e,t)=>ni("boss"+n+t,()=>{let i=e.clone();return i.onBeforeCompile=e.onBeforeCompile,i.color=new Ye(1,.36,.4),i.emissive=new Ye(9043992),i.emissiveMap=null,i.emissiveIntensity=.55,i});function Sp(n,e,t){for(let[i,s,r]of[[n.cap,t?Mp(t,n.capM,0):n.capM,!0],[n.side,t?Mp(t,n.sideM,1):n.sideM,!0],[n.neon,n.neonM,!1]])if(i){let a=new st(i,s);a.castShadow=r,a.receiveShadow=r,e.add(a)}e.add(new st(n.ink,Zu))}var ay=()=>ni("base",()=>({tip:ir([[0,0],[.09,.03],[.16,.16],[.2,.42],[.42,.5],[.42,.6],[0,.6]],20),hull:ir([[.42,.56],[.95,.66],[1.16,.8],[1.16,.96],[.4,.98]],36),core:new Kn(1.17,.07,10,48).rotateX(Math.PI/2).translate(0,.88,0),neck:ir([[.3,.96],[1.12,.96],[1.12,1.38],[.3,1.4]],40),collar:ir([[.43,1.5],[.61,1.5],[.61,1.88],[.55,1.96],[.45,1.94],[.43,1.84]],40),pic:new ss(.44,40).rotateX(-Math.PI/2),glass:new Xn(.47,28,10,0,Ns,0,Math.PI/2).scale(1,.42,1),pool:new Qt(6.8,6.8).rotateX(-Math.PI/2),blur:new Mi(1.4,2.3,64,1).rotateX(-Math.PI/2),shield:new Xn(2.55,32,20)})),Gi={},nh=0;function Uo(n,e=yn){let t=ay(),i=new vt,s=new vt,r=new vt,a=new vt,o=new vt,l=new vt,c=new vt;i.add(s),s.add(r,c),r.add(l,o,a);let f=n.side?16722517:61695;fn(t.tip,oh(14674160,.14),l),fn(t.hull,Gn(2304568,{metalness:.8,roughness:.3}),l),l.add(new st(t.core,us(n.glow,2.4))),fn(t.neck,oh(5858679,.28),l),fn(t.collar,Gn(new Ye(n.color).getHex(),{metalness:.75,roughness:.2}),a),Sp(Lo("ring",n.w),o),Sp(Lo("crown",n.c),a,n.boss&&n.c);let d=new Mn(n.img);d.colorSpace=dn,d.needsUpdate=!0,d.anisotropy=4;let[u,p,m]=n.face;d.repeat.set(2*m/256,2*m/256),d.offset.set((u-m)/256,1-(p+m)/256);let y=new st(t.pic,new wt({map:d,toneMapped:!1}));y.position.y=1.9,c.add(y);let h=new st(t.glass,ni("glass",()=>new Sn({color:16777215,transparent:!0,opacity:.16,roughness:.02,metalness:.2,envMapIntensity:2.4,depthWrite:!1})));h.position.y=1.92,c.add(h);let x=new st(t.pool,Yi(Fo(),f,.42)),M=new st(t.blur,Yi(ry(),f,.3));i.add(x),M.position.y=1.32,s.add(M);let v=new st(t.shield,new an({transparent:!0,depthWrite:!1,side:Zt,blending:Rn,uniforms:{t:{value:0}},vertexShader:"varying vec3 n, v, p; void main(){ vec4 q = modelViewMatrix * vec4(position,1.); n = normalMatrix * normal; v = -q.xyz; p = position; gl_Position = projectionMatrix * q; }",fragmentShader:"uniform float t; varying vec3 n, v, p; void main(){ float f = pow(1. - abs(dot(normalize(n), normalize(v))), 2.); float h = step(.92, fract(p.y * 2.2 - t * 1.4)); gl_FragColor = vec4(vec3(.35,.72,1.) * (f * 1.1 + h * .18 + .03), 1.); }"}));v.position.y=1,v.visible=!1,i.add(v);let _=16,A=new Ht;A.setAttribute("position",new hn(new Float32Array(_*6),3)),A.setAttribute("color",new hn(new Float32Array(_*6),3));let S=[];for(let w=0;w<_-1;w++)S.push(w*2,w*2+1,w*2+2,w*2+1,w*2+3,w*2+2);A.setIndex(S);let g=new st(A,ni("tr",()=>new wt({vertexColors:!0,transparent:!0,depthWrite:!1,side:Zt,blending:Rn})));return g.frustumCulled=!1,e.add(g),e.add(i),{root:i,tilt:s,spin:r,cg:a,rg:o,bg:l,pg:c,pic:y,pool:x,blur:M,shield:v,trail:g,lx:0,lz:0,img:n.img,f:d}}function oy(n){let e=Gi[n];yn.remove(e.root,e.trail),e.f.dispose(),e.trail.geometry.dispose(),delete Gi[n]}function ly(n){nh++;let e=n.time;for(let t of n.tops){let i=Gi[t.key];if(i||(i=Gi[t.key]=Uo(t)),i.stamp=nh,i.img!==t.img&&t.img.complete&&(i.img=i.f.image=t.img,i.f.needsUpdate=!0),i.root.visible=!t.hide,i.trail.visible=!t.hide,t.hide)continue;let s=(t.x-Wi)/tn,r=(t.y-Xi)/tn,a=Math.hypot(s,r),o=a>kt?0:fs(a),l=o+t.h,c=t.vx/tn,f=t.vy/tn;i.root.position.set(s,l,r);let d=Us(t.spin,0,1),u=t.stop?0:.02+(1-d)*.2+t.wob,p=e*(9-4*d)+t.side*2,m=1-Math.exp(-9*n.dt);i.lx=Do(i.lx,Us(f*.018,-.3,.3)+Math.sin(p)*u,m),i.lz=Do(i.lz,Us(-c*.018,-.3,.3)+Math.cos(p)*u,m),i.pic.rotation.y=n.yaw||0,i.tilt.rotation.set(i.lx+t.tumble*.8,0,i.lz+t.tumble),i.spin.rotation.y=-t.ang,i.blur.rotation.y=t.ang*.31,i.blur.material.opacity=.42*d;let y=t.h-(t.fz||0);i.pool.position.y=.06-y,i.pool.material.opacity=.42*Us(1-y/5,0,1),i.pool.visible=a<kt+1||!!t.road,i.root.scale.setScalar(t.s||1);{let A=t.burst||0,S=(g,w,L,R,O,V)=>{if(!A){g.userData.b&&(g.position.set(0,0,0),g.rotation.set(0,0,0),g.userData.b=0);return}g.userData.b=1,g.position.set(w*A,Math.max(-1.1,L*A-7*A*A),R*A),g.rotation.set(O*A,0,V*A)};S(i.cg,2.6,8.5,.8,5,7),S(i.pg,.4,9.5,-.6,.6,.4),S(i.rg,-3.2,5.5,1.6,4,-6),S(i.bg,.8,3,-2.4,-7,3),A?(i.blur.visible=i.pool.visible=!1,i.trail.visible=!1):i.blur.visible=!0}i.shield.visible=!!t.shield&&!t.burst,i.shield.material.uniforms.t.value=e;let h=i.trail.geometry.attributes.position,x=i.trail.geometry.attributes.color,M=t.trail,v=M.length,_=sr(t.trailCol);if(i.trail.visible=v>2,t.burst&&(i.trail.visible=!1),v>2){for(let A=0;A<16;A++){let S=Math.min(A,v-1),g=M[Math.max(0,S-1)],w=M[Math.min(v-1,S+1)],L=Math.hypot(w.x-g.x,w.y-g.y)||1,R=S/v,O=(3+17*R*R)/tn,V=-(w.y-g.y)/L*O,z=(w.x-g.x)/L*O,q=(M[S].x-Wi)/tn,Q=(M[S].y-Xi)/tn,se=fs(Math.min(kt,Math.hypot(q,Q)))+.12+(t.fz||0);h.setXYZ(A*2,q+V,se,Q+z),h.setXYZ(A*2+1,q-V,se,Q-z);let K=.75*R;x.setXYZ(A*2,_.r*K,_.g*K,_.b*K),x.setXYZ(A*2+1,_.r*K,_.g*K,_.b*K)}h.needsUpdate=x.needsUpdate=!0}}for(let t in Gi)Gi[t].stamp!==nh&&(Gi[t].root.visible=Gi[t].trail.visible=!1,nh-Gi[t].stamp>1200&&oy(t))}var bp=n=>{for(;n.children.length;)n.children.pop().traverse(t=>{t.geometry&&t.geometry.dispose()})},Ao=(n,e,t,i,s,r,a=.05)=>{let o=new yi,l=Math.max(2,Math.ceil((i-t)/.09));for(let c=0;c<=l;c++){let f=t+(i-t)*c/l;o[c?"lineTo":"moveTo"](Math.cos(f)*e,Math.sin(f)*e)}for(let c=l;c>=0;c--){let f=t+(i-t)*c/l;o.lineTo(Math.cos(f)*n,Math.sin(f)*n)}return new Ni(o,{depth:s,bevelEnabled:a>0,bevelSize:a,bevelThickness:a,bevelSegments:1}).rotateX(Math.PI/2).translate(0,r+s,0)};function sh(n,e,t,i,s){let r=[],a=Math.max(4,Math.ceil((i-t)/.06));for(let o=0;o<=a;o++){let l=t+(i-t)*o/a;r.push(new D(Math.cos(l)*n,e,Math.sin(l)*n))}return new vs(new rs(r),a,s,6)}function cy(n,e,t){let i=[],s=[],r=[],a=0;n.forEach((l,c)=>{let f=n[Math.max(0,c-1)],d=n[Math.min(n.length-1,c+1)],u=Math.hypot(d.x-f.x,d.z-f.z)||1,p=-(d.z-f.z)/u*e,m=(d.x-f.x)/u*e;c&&(a+=Math.hypot(l.x-n[c-1].x,l.z-n[c-1].z));let y=fs(Math.hypot(l.x,l.z))+t;i.push(l.x+p,y,l.z+m,l.x-p,y,l.z-m),s.push(a,0,a,1),c&&r.push(c*2-2,c*2,c*2-1,c*2-1,c*2,c*2+1)});let o=new Ht;return o.setAttribute("position",new mt(i,3)),o.setAttribute("uv",new mt(s,2)),o.setIndex(r),o.computeVertexNormals(),o}var Ps;function hy(n){let e=Us((n.wallH||24)/24,.45,2.2)*.8;Vi=null,ea=n.lit||[Nn,Zn],Tp.forEach(o=>{o.visible=!n.road}),Io.color.set(ea[0]),Po.color.set(ea[1]),bp(ti),bp(Co),Ds.map&&Ds.map.dispose();let t=new _s(n.floor);t.colorSpace=dn,t.anisotropy=8,Ds.map=Ds.emissiveMap=t,Ds.needsUpdate=!0;let i=n.gates.slice().sort((o,l)=>o.a-l.a),s=[],r=[],a=i.length?i.map((o,l)=>[o.a+o.half,l+1<i.length?i[l+1].a-i[l+1].half:i[0].a-i[0].half+Ns]):[[0,Ns]];for(let[o,l]of a){let c=Math.max(1,Math.round((l-o)/.27));for(let f=0;f<c;f++){let d=(l-o)/c,u=.011;(f%5===2?r:s).push(Ao(kt,kt+1.2,o+d*f+u,o+d*(f+1)-u,e,.12))}ti.add(new st(Ao(kt+.06,kt+1.1,o,l,.4,-.2,0),Gn(1053727,{}))),ti.add(new st(sh(kt-.02,e-.08,o+.02,l-.02,.05),us(ea[0],2.4)),new st(sh(kt+1.27,e,o+.02,l-.02,.045),us(ea[1],2)))}fn(on(s),Gn(4872830,{metalness:.6,roughness:.36}),ti),r.length&&fn(on(r),Gn(16576010,{roughness:.4}),ti);for(let o of i){let l=sr(o.col);for(let u of[-1,1]){let p=o.a+u*(o.half+.035),m=vp(.3,.36,o.goal?2.6:1.9,8).translate(0,.95,0),y=new vt;y.position.set(Math.cos(p)*(kt+.6),0,Math.sin(p)*(kt+.6)),fn(m,Gn(1843760,{metalness:.8}),y),fn(vp(.4,.4,.16,8).translate(0,o.goal?2.62:1.92,0),oh(13490404,.2),y);let h=new st(new Xn(.24,14,10).translate(0,o.goal?2.84:2.12,0),new wt({color:l.clone().multiplyScalar(2.6)}));y.add(h),ti.add(y)}if(o.goal){Vi=new vt;let u=3;for(let p=0;p<u;p++){let m=2*o.half/u,y=Ao(kt+.15,kt+.75,o.a-o.half+m*p+.004,o.a-o.half+m*(p+1)-.004,2,0,.05),h=y.attributes.uv,x=y.attributes.position;for(let M=0;M<x.count;M++)h.setXY(M,(x.getX(M)+x.getY(M))*.8,0);fn(y,ra(new Sn({map:ni("hzG",()=>{let M=qi(64,4,v=>{v.fillStyle="#fcee0a",v.fillRect(0,0,64,4),v.fillStyle="#0b0b0f",v.fillRect(0,0,30,4)});return M.wrapS=Ci,M}),metalness:.35,roughness:.4,emissive:16719936,emissiveIntensity:0})),Vi)}ti.add(Vi)}if((o.door||o.goal)&&(ti.add(new st(Ao(kt-.1,kt+1.3,o.a-o.half,o.a+o.half,.04,-.02,0),Gn(2765648))),o.door))continue;let c=new st(Ao(kt,kt+1.5,o.a-o.half,o.a+o.half,.05,-.7,0),new wt({color:l.clone().multiplyScalar(.9)}));ti.add(c);let f=new st(sh(kt-.02,.05,o.a-o.half,o.a+o.half,.08),new wt({color:l.clone().multiplyScalar(2.6)}));ti.add(f);let d=new st(new Qt(o.half*kt*2.6,3.2).translate(0,1.2,0),Yi(ni("beam",()=>qi(8,64,u=>{let p=u.createLinearGradient(0,64,0,0);p.addColorStop(0,"rgba(255,255,255,.9)"),p.addColorStop(1,"rgba(255,255,255,0)"),u.fillStyle=p,u.fillRect(0,0,8,64)})),l.clone(),.4));d.position.set(Math.cos(o.a)*(kt+.9),-.5,Math.sin(o.a)*(kt+.9)),d.rotation.y=Math.PI/2-o.a,d.userData.beam=1,ti.add(d)}n.rails.length&&!Ps&&(Ps=qi(64,64,o=>{o.fillStyle="#0f3d47",o.fillRect(0,0,64,64),o.strokeStyle="#00f0ff",o.lineWidth=9,o.beginPath(),o.moveTo(16,8),o.lineTo(44,32),o.lineTo(16,56),o.stroke()}),Ps.wrapS=Ci,Ps.repeat.x=1);for(let o of n.rails){let l=o.filter((f,d)=>d%4===0||d===o.length-1).map(f=>({x:(f.x-Wi)/tn,z:(f.y-Xi)/tn})),c=cy(l,.5,.1);Co.add(new st(c,ni("chev",()=>new Sn({map:Ps,emissive:16777215,emissiveMap:Ps,emissiveIntensity:.85,roughness:.4,side:Zt}))));for(let f of[-1,1]){let d=l.map((u,p)=>{let m=l[Math.max(0,p-1)],y=l[Math.min(l.length-1,p+1)],h=Math.hypot(y.x-m.x,y.z-m.z)||1,x=u.x-(y.z-m.z)/h*.5*f,M=u.z+(y.x-m.x)/h*.5*f;return new D(x,fs(Math.hypot(x,M))+.17,M)});fn(new vs(new rs(d),d.length*2,.085,6),Gn(16576010,{roughness:.3}),Co)}}n.goalOnly&&(Fs.visible=!1),Fs.visible=n.core>0,Fs.scale.set((n.core||.3)*kt,1,(n.core||.3)*kt)}var qu=420,ia,Ap=[],Rp=[],ib=new D;function uy(n){let e=0,t=ia.geometry.attributes.position,i=ia.geometry.attributes.color;for(let s of n.particles){if(e>=qu)break;s.z3==null&&(s.f3=n.zAt?n.zAt(s.x,s.y)/tn:0,s.z3=.9,s.vz3=Ep(1,7.5),s.at3=n.time);let r=Math.min(.05,Math.max(0,n.time-s.at3));s.at3=n.time,s.vz3-=16*r,s.z3+=s.vz3*r,s.z3<.06&&(s.z3=.06,s.vz3=Math.abs(s.vz3)*.4);let a=(s.x-Wi)/tn,o=(s.y-Xi)/tn,l=fs(Math.min(kt,Math.hypot(a,o)))+s.f3,c=Math.min(1,s.t*2.5)*1.9,f=sr(s.color),d=s.streak?.055:.03,u=(s.vx||0)/tn,p=(s.vy||0)/tn,m=s.streak?0:.08;t.setXYZ(e*2,a,l+s.z3,o),t.setXYZ(e*2+1,a-u*d-m,l+s.z3-s.vz3*d*.6-m,o-p*d),i.setXYZ(e*2,f.r*c,f.g*c,f.b*c),i.setXYZ(e*2+1,f.r*c*.2,f.g*c*.2,f.b*c*.2),e++}ia.geometry.setDrawRange(0,e*2),t.needsUpdate=i.needsUpdate=!0,Ap.forEach((s,r)=>{let a=n.waves[r];if(s.visible=!!a,!a)return;let o=a.t/a.max,l=(8+(1-o)*a.R1)/tn,c=(a.x-Wi)/tn,f=(a.y-Xi)/tn;s.position.set(c,fs(Math.min(kt,Math.hypot(c,f)))+.3+(n.zAt?n.zAt(a.x,a.y)/tn:0),f),s.scale.set(l,1,l),s.material.color.copy(sr(a.col)),s.material.opacity=o*.9}),Rp.forEach((s,r)=>{let a=n.decals[r];if(s.visible=!!a,!a)return;let o=(a.x-Wi)/tn,l=(a.y-Xi)/tn;s.position.set(o,fs(Math.min(kt,Math.hypot(o,l)))+.03+r*.001,l),s.rotation.y=-a.a,s.scale.setScalar(a.r/tn*1.1),s.material.opacity=Math.min(1,a.life/2)*.8})}function fy(n){Vt=new Jc({canvas:n,alpha:!0,antialias:!1,powerPreference:"high-performance"}),Vt.toneMapping=Qs,Vt.toneMappingExposure=.98,Vt.shadowMap.enabled=!0,Vt.shadowMap.type=$s,yn=new ns,On=new An(46,1,1,400),On.matrixAutoUpdate=!0,ki=new vt,yn.add(ki),yn.fog=new Pa(2888816,60,170);{let s=new ns,r=(o,l,c,f,d,u,p,m)=>{let y=new st(new Pn(o,l,c),new wt({color:new Ye(p).multiplyScalar(m)}));y.position.set(f,d,u),s.add(y)};s.background=new Ye(789024),r(16,.5,5,0,12,0,16777215,7),r(1,10,14,-14,5,0,Nn,5),r(1,10,14,14,5,0,Zn,5),r(12,2,1,0,3,14,10479871,4),r(12,2,1,0,3,-14,16748508,4),r(30,1,30,0,-8,0,1709632,1);let a=new Xr(Vt);yn.environment=a.fromScene(s,.03).texture,yn.environmentIntensity=.55,a.dispose()}{let s=[];for(let c=0;c<=60;c++){let f=c/60*kt;s.push([Math.max(f,1e-4),fs(f)])}let r=ir(s,96),a=r.attributes.position,o=r.attributes.uv;for(let c=0;c<a.count;c++)o.setXY(c,.5+a.getX(c)/kt*.5,.5-a.getZ(c)/kt*.5);r.computeVertexNormals(),Ds=new Sn({color:16777215,roughness:.4,metalness:.2,envMapIntensity:.8,side:Zt,emissive:16777215,emissiveIntensity:.42}),xp(Ds,kt/6,kt,1,.8);let l=new st(r,Ds);l.receiveShadow=!0,ki.add(l),ki.add(sy=new st(new Kn(jr+.02,.035,6,96).rotateX(Math.PI/2).translate(0,.03,0),us(Zn,2.2)))}ti=new vt,Co=new vt,ki.add(ti,Co),ki.add(new st(ir([[kt-.1,-.05],[kt+1.3,-1.2],[kt+1.8,-1.6],[kt+.8,-4],[3,-6]],48),Gn(1514284,{side:Zt,metalness:.7}))),Fs=new st(new Mi(.955,1,72).rotateX(-Math.PI/2),us(16576010,1.6)),Fs.material.transparent=!0,Fs.position.y=-Vu+.06,ki.add(Fs);{Wu=us(Nn,1.2),Xu=us(Zn,1.2);let s=[[14.4,-1.4,.07],[18.4,-3.4,.09],[23.4,-5.6,.11]];for(let r of[0,1])for(let a of[0,1]){let o=[];for(let[c,f,d]of s)for(let u=0;u<8;u++){let p=(u+.5)*Ns/8,m=Math.abs(p-Math.PI/2)<.8?1:0,y=Math.cos(p)<0?1:0;m!==r||y!==a||o.push(sh(c,f,p-Ns/16+.05,p+Ns/16-.05,d))}let l=new st(on(o),a?Wu:Xu);ki.add(l),r&&Tp.push(l)}}Tn={t:{value:0},k:{value:1},c:{value:new pe},tint:{value:new Ye(Zn)},far:{value:72},hz:{value:0}},na=new st(new Xn(190,32,20),new an({side:Ln,fog:!1,depthWrite:!1,uniforms:Tn,vertexShader:"varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying vec3 v; uniform float t, k, hz;
    float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
    float stars(vec2 q, float n, float cut){ q *= n; vec2 i = floor(q), f = fract(q) - .5; float a = h1(i); vec2 o = vec2(h1(i + 7.3), h1(i + 3.1)) * .7 - .35; float w = max(fwidth(q.y), .04), d = length(f - o); return step(cut, a) * smoothstep(w * (1. + 1.6 * h1(i + 1.7)), 0., d) * (.6 + .4 * sin(t * (1. + 3. * a) + a * 90.)); }
    void main(){ vec3 d = normalize(v); float h = d.y - hz; vec3 c = mix(vec3(.10,.035,.46), vec3(.004,.003,.022), smoothstep(0., .20, h)); c += vec3(.40,.10,.56) * exp(-abs(h) * 34.) * k + vec3(.9,.5,.9) * exp(-abs(h) * 260.); vec2 q = vec2(atan(d.x, -d.z) * 1.6, h * 2.); c += vec3(1.,.9,.95) * (stars(q, 16., .72) + .65 * stars(q + 4.7, 34., .7)) * smoothstep(.0, .06, h) * 1.4; gl_FragColor = vec4(c, 1.); }`})),na.renderOrder=-2,yn.add(na),No=new st(new ss(72,64).rotateX(-Math.PI/2).translate(0,rh,0),new an({fog:!1,uniforms:Tn,vertexShader:"varying vec3 w; void main(){ vec4 q = modelMatrix * vec4(position,1.); w = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }",fragmentShader:`varying vec3 w; uniform float t, k, far; uniform vec2 c; uniform vec3 tint;
    float ln(float x, float wd, float f){ float d = abs(fract(x - .5) - .5); return smoothstep(wd + f, wd, d) * min(1., .5 * (wd * 2. + f) / max(f, 1e-4)); }
    void main(){ vec2 p = w.xz / vec2(6., 6.), f = fwidth(p) * 1.2; float r = length(w.xz - c), fade = 1. - pow(clamp((r - 24.) / (far - 24.), 0., 1.), 1.8);
      vec2 d = abs(fract(p - .5) - .5); float a = ln(p.x, .012, f.x), b = ln(p.y, .007, f.y), ha = exp(-d.x * 13.), hb = exp(-d.y * 17.);
      float run = pow(max(0., 1. - fract(w.z / 90. + t * .16) * 1.0), 14.); // a pulse of light runs toward the horizon
      vec3 base = mix(vec3(.006,.004,.040), vec3(.030,.020,.26), .6 * (1. - d.x * 2.) * (1. - d.y)), pk = mix(vec3(1.,.30,.78), tint, .3);
      vec3 col = base + pk * (ha * .13 + hb * .05) * (.8 + 1.1 * run) + (mix(pk, vec3(1.), .3) * a * .85 + pk * b * .5) * (.75 + 1.1 * run) * k;
      col = mix(vec3(.40,.10,.56) * k + vec3(.10,.035,.46), col, clamp(fade, 0., 1.)); gl_FragColor = vec4(col, 1.); }`})),yn.add(No);{let r=new Ht,a=new Float32Array(420*3),o=new Float32Array(420);for(let l=0;l<420;l++)a[l*3]=Math.random(),a[l*3+1]=Math.random(),a[l*3+2]=Math.random(),o[l]=Math.random();r.setAttribute("position",new hn(a,3)),r.setAttribute("s",new hn(o,1)),ih=new Oa(r,new an({transparent:!0,depthWrite:!1,blending:Rn,uniforms:{...Tn,px:{value:900}},vertexShader:`attribute float s; uniform float t, px; uniform vec2 c; varying float o; void main(){ vec3 b = vec3(80., 6.5, 80.), q = position * b; q.y = mod(q.y + t * (.15 + .35 * s), b.y); q.xz = mod(q.xz - c, b.xz) - b.xz * .5 + c; vec4 e = viewMatrix * vec4(q.x, ${rh.toFixed(1)} + q.y, q.z, 1.); o = (.35 + .65 * s) * sin(3.14159 * q.y / b.y) * (.65 + .35 * sin(t * (1. + 2. * s) + s * 50.)); gl_PointSize = clamp((.08 + .22 * s * s * s) * px / -e.z, 1.8, 11.); gl_Position = projectionMatrix * e; }`,fragmentShader:"varying float o; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1.,.82,.95) * o * (smoothstep(1., 0., d) + smoothstep(.45, .1, d)), 1.); }"})),ih.frustumCulled=!1,yn.add(ih)}ah=[0,1].map(s=>{let r=new vt,a=qi(512,288,()=>{}),o=new st(new Qt(7.6,4.28),new wt({map:a}));return fn(new Pn(8.2,4.9,.5).translate(0,0,-.32),Gn(2765640,{metalness:.8}),r,!1),r.add(o),r.position.set(s?5.2:-5.2,1.5,-13.4),r.lookAt(s?1:-1,24,14),ki.add(r),a.userData={G0:r},a}),Bn=new Es(16773856,2.5),Bn.position.set(-7,17,7),Bn.castShadow=!0,Object.assign(Bn.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:4,far:40}),Bn.shadow.bias=-6e-4,Bn.shadow.normalBias=.03,yn.add(Bn,Bn.target),Io=new Qn(Nn,95,30),Po=new Qn(Zn,95,30),Io.position.set(-11,6,-3),Po.position.set(11,6,-3),gp=new bs(11122431,3810656,.9),ta=new Qn(16769162,0,16),yn.add(Io,Po,gp,ta);{let s=new Ht;s.setAttribute("position",new hn(new Float32Array(qu*6),3)),s.setAttribute("color",new hn(new Float32Array(qu*6),3)),ia=new Fa(s,new Ur({vertexColors:!0,transparent:!0,blending:Rn,depthWrite:!1})),ia.frustumCulled=!1,yn.add(ia)}let e=new Mi(.88,1,56).rotateX(-Math.PI/2);Ap=Array.from({length:8},()=>{let s=new st(e,Yi(null,16777215));return s.visible=!1,yn.add(s),s});let t=qi(128,128,s=>{let r=s.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,"rgba(6,5,10,.95)"),r.addColorStop(1,"rgba(6,5,10,0)"),s.fillStyle=r,s.fillRect(0,0,128,128),s.strokeStyle="#05060a",s.lineWidth=3;for(let a=0;a<9;a++){let o=a/9*Ns,l=6;for(s.beginPath(),s.moveTo(64,64);l<56;)l+=14,o+=Ep(-.25,.25),s.lineTo(64+Math.cos(o)*l,64+Math.sin(o)*l);s.stroke()}s.strokeStyle="rgba(255,160,60,.8)",s.lineWidth=3;for(let a of[54,66,76])s.beginPath(),s.moveTo(20,a),s.lineTo(108,a+4),s.stroke()}),i=new Qt(2,2).rotateX(-Math.PI/2);Rp=Array.from({length:24},()=>{let s=new st(i,new wt({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return s.visible=!1,yn.add(s),s}),Yu=mp({gridFloor:xp,scene:yn,U:tn,paint:Gn,steel:oh,neon:us,inkMat:Zu,inkOf:wp,cvTex:qi,add:Yi,glowTex:Fo,colOf:sr,once:ni,cel:ra,CYAN:Nn,PINK:Zn}),ci=null}function dy(n,e,t){Ei=n,Ro=e;let i=Math.min(t,[1,1.5,2][Os]);Vt.setPixelRatio(i),Vt.setSize(n,e,!1),On.aspect=n/e,ci&&(ci.renderTarget1.dispose(),ci.renderTarget2.dispose(),ci.passes.forEach(r=>r.dispose&&r.dispose()));let s=[512,1024,1536][Os];Bn.shadow.mapSize.x!==s&&(Bn.shadow.mapSize.set(s,s),Bn.shadow.map&&(Bn.shadow.map.dispose(),Bn.shadow.map=null)),ci=new $r(Vt,new _n(4,4,{type:bn,samples:[0,2,4][Os]})),ci.addPass(new Kr(yn,On)),Hu=new Cs(new pe(n,e),.3,.35,1.05),ci.addPass(Hu),ci.addPass(Ju()),Ls=new Jr({uniforms:{tDiffuse:{value:null},inv:{value:0},sh:{value:0},dim:{value:0},foc:{value:new pe(.5,.5)},asp:{value:1}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float inv, sh, dim, asp; uniform vec2 foc; varying vec2 u; void main(){ vec3 c = vec3(texture2D(tDiffuse, u + vec2(sh,0.)).r, texture2D(tDiffuse, u).g, texture2D(tDiffuse, u - vec2(sh,0.)).b); c = mix(c, 1. - c, inv); float d = length((u - foc) * vec2(1., asp)); c *= 1. - dim * smoothstep(.16, .42, d); gl_FragColor = vec4(c, 1.); }"}),ci.addPass(Ls),ci.setPixelRatio(i),ci.setSize(n,e),Hu.setSize(n*i/2,e*i/2),Ls.uniforms.asp.value=e/n}var Gu="";function py(n){let e=n.map(t=>t.name+t.score+(t.tag||"")+t.img.src.length).join("|");e!==Gu&&(Gu=e,n.forEach((t,i)=>{if(!t.img.complete||!t.img.naturalWidth){Gu="";return}let s=ah[i].image.getContext("2d"),r=i?"#ff5c9a":"#35d6ff";s.setTransform(1,0,0,1,0,0),s.fillStyle="#0a0d1c",s.fillRect(0,0,512,288),s.fillStyle=r,s.globalAlpha=.3;for(let o=-200;o<512;o+=60)s.beginPath(),s.moveTo(o,288),s.lineTo(o+160,0),s.lineTo(o+190,0),s.lineTo(o+30,288),s.fill();s.globalAlpha=1,s.drawImage(t.img,i?226:10,6,276,276);let a=i?16:496;s.textAlign=i?"left":"right",s.lineJoin="round",s.strokeStyle="#05060a",s.lineWidth=12,s.font='italic 900 46px Rajdhani, "Arial Black", sans-serif',s.strokeText(t.tag||(i?"RIVAL":"YOU"),a,76),s.fillStyle=r,s.fillText(t.tag||(i?"RIVAL":"YOU"),a,76),s.lineWidth=20,s.font='italic 900 150px Rajdhani, "Arial Black", sans-serif',t.score!==""&&(s.strokeText(t.score,a,220),s.fillStyle="#fcee0a",s.fillText(t.score,a,220)),ah[i].needsUpdate=!0}))}function my(n){if(sa)return;Wi=n.CX,Xi=n.CY,(n.vw!==Ei||n.vh!==Ro)&&dy(n.vw,n.vh,n.dpr);let e=Math.min(.97,n.K),t=Math.sqrt(1-e*e),i=t/n.P/tn,s=n.zs*tn*i,r=(n.camx-Wi)/tn,a=(n.camy-Xi)/tn,o=n.yaw||0;On.position.set(r+Math.sin(o)*t*i,e*i,a+Math.cos(o)*t*i),On.up.set(0,1,0),On.lookAt(r,0,a),On.fov=2*Math.atan(Ro/2/s)*180/Math.PI,On.near=Math.max(i*.25,i-33),On.far=i+260,On.updateProjectionMatrix();{let u=On.projectionMatrix.elements;u[8]=-(n.cx-Ei/2)/(Ei/2),u[9]=(n.cy-Ro/2)/(Ro/2),On.projectionMatrixInverse.copy(On.projectionMatrix).invert()}ly(n),uy(n);{let u=.9+n.cheer*1.6*(.6+.4*Math.sin(n.time*18));Wu.color.set(Nn).multiplyScalar(u),Xu.color.set(Zn).multiplyScalar(u)}let l=n.tr&&n.tr.road,c=l&&a>62;ki.visible=!c,c||py(n.board),ah.forEach(u=>{u.userData.G0.visible=!n.noScreens});{let u=l?r:0,p=l?Math.round((a-4)*4)/4:0,m=l?17:12;na.position.copy(On.position),Tn.hz.value=-Math.sin(Math.atan2(On.position.y-rh,72+t*i)),No.position.set(r,0,a),Bn.position.set(u-7,17,p+7),Bn.target.position.set(u,0,p),Bn.target.updateMatrixWorld();let y=Bn.shadow.camera;y.right!==m&&(y.left=y.bottom=-m,y.right=y.top=m,y.updateProjectionMatrix()),Tn.c.value.set(r,a),Tn.t.value=n.time%1e3,Tn.k.value=1+n.cheer*.9*(.6+.4*Math.sin(n.time*18)),Tn.tint.value.set(ea[1]),ih.material.uniforms.px.value=s*Math.min(n.dpr,[1,1.5,2][Os]),Io.position.set(-11,6,p-3),Po.position.set(11,6,p-3)}if(Yu.frame(n),Vi&&n.gate){let u=n.gate;Vi.userData.y=Do(Vi.userData.y||0,u.open?-2.3:0,.18),Vi.position.y=Vi.userData.y,Vi.children.forEach((p,m)=>{p.material.emissive&&(p.material.emissiveIntensity=u.flash>0?2.2:(1-u.f)*.55*(.7+.3*Math.sin(n.time*8)),p.position.y=Math.sin(m*7+1)*(1-u.f)*.18,p.rotation.x=Math.sin(m*5)*(1-u.f)*.1)})}yn.fog.near=i+8,yn.fog.far=i+120,Ps&&(Ps.offset.x=-n.time*1.4);let f=.5+.5*Math.sin(n.time*4);for(let u of ti.children)u.userData.beam&&(u.material.opacity=.28+.25*f);Fs.material.color.copy(sr(n.coreCol)).multiplyScalar(n.coreOn?2.6+f:1.1),n.hit?(ta.position.set((n.hit.x-Wi)/tn,2.6,(n.hit.y-Xi)/tn),ta.intensity=Math.max(ta.intensity,75*n.hit.k)):ta.intensity*=Math.exp(-14*n.dt);let d=Ls.uniforms.dim;d.value=Do(d.value,n.focus?.72:0,1-Math.exp(-14*n.dt)),n.focus&&Ls.uniforms.foc.value.set(n.focus.x,1-n.focus.y),Ls.uniforms.inv.value=n.inv?1:0,Ls.uniforms.sh.value=n.rgb*.012,Ls.enabled=n.inv||n.rgb>0||d.value>.01,ci.render(n.dt)}function Ju(){let n=new jc;return n.material.fragmentShader=n.material.fragmentShader.replace(/\}\s*$/,"gl_FragColor.a = 1.; }"),n}var pn=null;function gy(n,e){if(sa||!n.length)return!1;let t=n.length;if(!pn){let s=new ns;s.environment=yn.environment,s.environmentIntensity=.7;let r=new Es(16773856,2.4),a=new Qn(Nn,30,20),o=new Qn(Zn,30,20);r.position.set(-4,8,6),a.position.set(-5,2,1),o.position.set(5,2,1),s.add(r,a,o,new bs(12635391,4862064,1));let l=new An(24,1,1,60);pn={sc:s,cam:l,m:new Map,w:0,h:0}}(Ei!==-3||pn.w!==t*e||pn.h!==e)&&(Ei=-3,pn.w=t*e,pn.h=e,Vt.setPixelRatio(1),Vt.setSize(pn.w,pn.h,!1));for(let s of pn.m.values())s.root.visible=!1;Vt.setRenderTarget(null),Vt.setClearColor(0,0),Vt.setScissorTest(!1),Vt.setViewport(0,0,pn.w,pn.h),Vt.clear(),Vt.setScissorTest(!0);let i=Vt.autoClear;return Vt.autoClear=!1,n.forEach((s,r)=>{let a=s.top.key+(s.mode||""),o=pn.m.get(a);if(!o){if(pn.m.size>9){let[l,c]=pn.m.entries().next().value;pn.sc.remove(c.root,c.trail),c.f.dispose(),c.trail.geometry.dispose(),pn.m.delete(l)}o=Uo(s.top,pn.sc),pn.m.set(a,o),o.pool.visible=o.blur.visible=o.trail.visible=o.shield.visible=!1,o.cg.visible=o.pg.visible=!s.mode,o.rg.visible=!s.mode||s.mode==="w",o.bg.visible=!s.mode||s.mode==="a"}o.img!==s.top.img&&s.top.img.complete&&(o.img=o.f.image=s.top.img,o.f.needsUpdate=!0),o.root.visible=!0,o.root.rotation.y=-s.ang,pn.cam.position.set(0,10.6,9.4),pn.cam.lookAt(0,.85,0),Vt.setViewport(r*e,0,e,e),Vt.setScissor(r*e,0,e,e),Vt.clearDepth(),Vt.render(pn.sc,pn.cam),o.root.visible=!1}),Vt.autoClear=i,Vt.setScissorTest(!1),Vt.setClearColor(0,1),Vt.setViewport(0,0,pn.w,pn.h),!0}function Cp(n){let e=ir([[0,-.8],[3.15,-.8],[3.15,-.5],[2.85,-.42],[2.85,-.12],[2.75,-.02],[0,-.02]],72);fn(e,Gn(3424362,{metalness:.35,roughness:.5}),n);for(let[t,i,s]of[[2.6,0,Nn],[2.9,-.27,Zn],[3.18,-.66,Nn]])n.add(new st(new Kn(t,.022,6,96).rotateX(Math.PI/2).translate(0,i,0),us(s,2.2)))}var Bt=null;function xy(n){if(sa)return!1;let e=Math.min(n.dpr,2),t=Math.max(2,Math.round(n.w)),i=Math.max(2,Math.round(n.h));if(!Bt){let d=new ns;d.environment=yn.environment,d.environmentIntensity=.6,d.background=new Ye(263694),Bt={sc:d,cam:new An(30,1,.5,60),key:"",w:0,h:0};let u=new Es(16773856,2.1),p=new Qn(Nn,38,20),m=new Qn(Zn,38,20);u.position.set(-4,8,5),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),Object.assign(u.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20}),u.shadow.bias=-6e-4,u.shadow.normalBias=.02,p.position.set(-5,2.4,-2),m.position.set(5,2.4,-2),d.add(u,p,m,new bs(11122431,3810656,.8)),Cp(d);let y=new st(new Qt(13,13).rotateX(-Math.PI/2).translate(0,-.82,0),Yi(Fo(),4865279,.5));d.add(y)}let s=n.top,r=s.key+(n.mode||"");if(Bt.key!==r){Bt.t&&(Bt.sc.remove(Bt.t.root,Bt.t.trail),Bt.t.f.dispose(),Bt.t.trail.geometry.dispose());let d=Bt.t=Uo(s,Bt.sc);Bt.key=r,d.pool.visible=d.blur.visible=d.trail.visible=d.shield.visible=!1,d.cg.visible=d.pg.visible=!n.mode,d.rg.visible=!n.mode||n.mode==="w",d.bg.visible=!n.mode||n.mode==="a"}let a=Bt.t;if(a.img!==s.img&&s.img.complete&&(a.img=a.f.image=s.img,a.f.needsUpdate=!0),Bt.w!==t||Bt.h!==i||Bt.pr!==e||Ei!==-1){Bt.w=t,Bt.h=i,Bt.pr=e,Ei=-1,Vt.setPixelRatio(e),Vt.setSize(t,i,!1),Bt.comp&&(Bt.comp.renderTarget1.dispose(),Bt.comp.renderTarget2.dispose(),Bt.comp.passes.forEach(u=>u.dispose&&u.dispose())),Bt.comp=new $r(Vt,new _n(4,4,{type:bn,samples:4})),Bt.comp.addPass(new Kr(Bt.sc,Bt.cam));let d=new Cs(new pe(t,i),.3,.35,1.05);Bt.comp.addPass(d),Bt.comp.addPass(Ju()),Bt.comp.setPixelRatio(e),Bt.comp.setSize(t,i),d.setSize(t*e/2,i*e/2),Bt.cam.aspect=t/i}a.root.rotation.y=-n.ang,a.root.position.y=n.mode==="w"?.1+.08*Math.sin(n.time*2):0;let o=Us(n.tilt,.12,.985),l=12.8*Math.max(1,i/t>1.25?1.12:.8*i/t+.12)/n.zoom,c=l*(t<i?Math.max(1,i/t*.82):1),f=.55;return Bt.cam.position.set(0,f+o*c,Math.sqrt(1-o*o)*c),Bt.cam.lookAt(0,f,0),Bt.cam.updateProjectionMatrix(),Bt.comp.render(.016),!0}function _y(){let n=new vt,e=4.5,t=3.1,i=(M,v,_)=>{let A=new yi;return[[-M+_,-v],[M-_,-v],[M,-v+_],[M,v-_],[M-_,v],[-M+_,v],[-M,v-_],[-M,-v+_]].forEach(([S,g],w)=>A[w?"lineTo":"moveTo"](S,g)),A.closePath(),A},s=(M,v,_,A,S,g)=>new Ni(i(M/2-g,v/2-g,_),{depth:A-2*g,bevelEnabled:!0,bevelSize:g,bevelThickness:g,bevelSegments:1}).rotateX(-Math.PI/2).translate(0,S+g,0),r=(M,v,_,A,S,g)=>new Pn(M,v,_).translate(A,S,g),a=Gn(8884902,{metalness:.35,roughness:.5}),o=Gn(2304828,{metalness:.7,roughness:.4}),l=Gn(9675965,{metalness:.75,roughness:.3}),c=ni("hzC",()=>{let M=qi(64,64,v=>{v.fillStyle="#fcee0a",v.fillRect(0,0,64,64),v.fillStyle="#0b0b0f";for(let _=-1;_<3;_++)v.beginPath(),v.moveTo(_*32,64),v.lineTo(_*32+16,64),v.lineTo(_*32+80,0),v.lineTo(_*32+64,0),v.fill()});return M.wrapS=M.wrapT=Ci,ra(new Sn({map:M,metalness:.2,roughness:.45,emissive:16777215,emissiveMap:M,emissiveIntensity:.12}))}),f=new wt({color:Nn}),d=1.95;fn(s(e,t,.42,d,0,.09),a,n),n.add(new st(s(e+.02,t+.02,.42,.13,d-.03,.02),f));for(let M of[-1,1])fn(r(.62,1.35,.1,M*1.62,.95,t/2),c,n),fn(r(.1,1.3,1.5,M*e/2,.95,0),o,n),fn(new Kn(.34,.07,8,16,Math.PI).rotateZ(Math.PI).rotateY(Math.PI/2).translate(M*(e/2+.1),1.15,0),l,n);fn(r(2.2,.5,.1,0,.42,t/2),o,n),fn(new vn(.36,.36,.1,6).rotateX(Math.PI/2).translate(0,1.02,t/2+.03),l,n);let u=new st(new Qt(e-.5,t-.5).rotateX(-Math.PI/2).translate(0,d+.11,0),f);n.add(u);let p=new vt;p.position.set(0,d+.1,-t/2+.1),n.add(p);let m=new vt;m.position.z=t/2-.1,p.add(m),fn(s(e,t,.42,.86,0,.2),a,m),fn(r(e-.9,.1,t-1,0,.87,0),o,m);for(let M of[-1,1])fn(r(.5,.1,t-1.1,M*1.72,.94,0),c,m);m.add(new st(on([r(2.5,.05,.07,0,.94,.8),r(2.5,.05,.07,0,.94,-.8),r(.07,.05,1.6,-1.25,.94,0),r(.07,.05,1.6,1.25,.94,0)]),f));let y=[-.95,0,.95].map(M=>{fn(r(.4,.42,.2,M,d-.35,t/2+.05),l,n);let v=new vt;v.position.set(M,d-.25,t/2+.2),fn(r(.32,.92,.14,0,.4,0),l,v),fn(new vn(.11,.11,.46,10).rotateZ(Math.PI/2),o,v),fn(r(.44,.16,.22,0,.84,0),o,v),n.add(v);let _=new st(new Qt(1.7,1.7),Yi(Fo(),Nn,0));return _.position.set(M,d+.05,t/2+.36),n.add(_),{g:v,f:_,k:0}}),h=new st(new vn(4.6,1.5,9,24,1,!0).translate(0,d+4.5,0),Yi(ni("beam",()=>qi(8,64,M=>{let v=M.createLinearGradient(0,64,0,0);v.addColorStop(0,"rgba(255,255,255,.9)"),v.addColorStop(1,"rgba(255,255,255,0)"),M.fillStyle=v,M.fillRect(0,0,8,64)})),Nn,0));n.add(h);let x=new Qn(Nn,0,14);return x.position.set(0,d+1.2,.3),n.add(x),{C:n,lid:p,cl:y,seam:f,beam:h,lp:x,col:new Ye(Nn),a:0}}var Me=null;function vy(n){if(sa)return!1;let e=Math.round(n.w),t=Math.round(n.h),i=Math.min(n.dpr,[1,1.5,2][Os]);if(!Me){let u=new ns;u.environment=yn.environment,u.environmentIntensity=.6,Me={sc:u,cam:new An(30,1,1,400),key:"",w:0,h:0},Me.sky=new st(na.geometry,na.material),Me.sky.renderOrder=-2,Me.gr=new st(No.geometry,No.material),u.add(Me.sky,Me.gr);let p=new Es(16773856,2.2),m=new Qn(Nn,45,22),y=new Qn(Zn,45,22);p.position.set(-4,8,7),p.castShadow=!0,p.shadow.mapSize.set(1024,1024),Object.assign(p.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:22}),p.shadow.bias=-6e-4,p.shadow.normalBias=.02,m.position.set(-5,2.6,1),y.position.set(5,2.6,1),Me.la=m,Me.lb=y,u.add(p,m,y,new bs(11122431,3810656,.8)),Me.pod=new vt,u.add(Me.pod),Cp(Me.pod),Me.cr=_y(),Me.pod.add(Me.cr.C),Me.ring=new st(new Kn(1,.03,6,72).rotateX(Math.PI/2),Yi(null,16777215,0)),Me.ring.position.y=.06,u.add(Me.ring);let h=new Qt(5.7,5.7,24,1),x=h.attributes.position;for(let _=0;_<x.count;_++)x.setZ(_,x.getX(_)**2*.075);Me.hm=new an({transparent:!0,depthWrite:!1,side:Zt,uniforms:{map:{value:null},t:Tn.t,red:{value:0}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform sampler2D map; uniform float t, red; varying vec2 u;
      void main(){ vec2 q = abs(u - .5); float cut = max(max(q.x, q.y) - .5, (q.x + q.y - .93) * .7071), e = -cut; if (e < 0.) discard; vec3 c = texture2D(map, clamp((u - .5) * .97 + .5, 0., 1.)).rgb; float lum = dot(c, vec3(.3,.6,.1)); vec3 n = mix(vec3(.16,.62,1.), vec3(1.,.27,.74), u.x); n = mix(n, vec3(1.,.05,.12), red); c = mix(c, vec3(lum * 1.1, lum * .28, lum * .34), red * .6);
        float sw = fract(u.y * .8 - t * .12), scan = .93 + .07 * sin(u.y * 620.); c = c * scan + n * (smoothstep(.97, 1., sw) * .35 + smoothstep(.10, 0., e) * .22); float ln = smoothstep(.013, .007, e); c = mix(c, n * 2.2, ln); float a = mix(.95, 1., lum) * smoothstep(-.02, .20, u.y); gl_FragColor = vec4(c, max(a, ln * smoothstep(0., .1, u.y))); }`}),Me.holo=new st(h,Me.hm),Me.holo.position.set(0,3.95,-1.9),u.add(Me.holo);let M=Me.gw=new st(new Qt(11,11),Yi(Fo(),8011007,.5));M.position.set(0,3.9,-2.6),M.renderOrder=-1,u.add(M);let v=new Ht;v.setAttribute("position",new mt([-.9,0,-1.3,.9,0,-1.3,-2.8,2.4,-1.75,2.8,2.4,-1.75],3)),v.setAttribute("color",new mt([.25,.55,1,1,.35,.8,0,0,0,0,0,0],3)),v.setIndex([0,1,2,1,3,2]),Me.beam=new st(v,new wt({vertexColors:!0,transparent:!0,opacity:.6,depthWrite:!1,side:Zt,blending:Rn})),u.add(Me.beam)}{let u=n.duel,p=u?u.a.key+"|"+u.b.key:"";if(Me.pod.scale.set(u?1.62:1,1,u?1.25:1),u&&Me.dk!==p){for(let m of Me.d||[])Me.sc.remove(m.root,m.trail),m.f.dispose(),m.trail.geometry.dispose();Me.d=[u.a,u.b].map(m=>{let y=Uo(m,Me.sc);return y.trail.visible=y.shield.visible=!1,y}),Me.dk=p}Me.d&&Me.d.forEach((m,y)=>{if(m.root.visible=!!u,!u)return;let h=y?u.b:u.a;m.img!==h.img&&h.img.complete&&(m.img=m.f.image=h.img,m.f.needsUpdate=!0);let x=u.t%1.6/1.6,M=S=>1-(1-S)**3,v=x<.55?(1-M(x/.55))*3.1:x<.7?0:M((x-.7)/.3)*1.5,_=y?1:-1,A=x>.53&&x<.8?1-(x-.53)/.27:0;m.root.position.set(_*(2.05+v),.12+(A?Math.sin((1-A)*Math.PI)*.35:0),y?-.25:.25),m.root.rotation.y=-_*u.t*14,m.tilt.rotation.z=-_*.1-_*A*.28,m.pool.position.y=.02-m.root.position.y,m.blur.material.opacity=.2,y&&(Me.hitK=A)})}let s=n.top,r=n.crate,a=n.fit||{w:6.9,h:8.3,ty:2.85};if(Me.cr.C.visible=!!r,s&&Me.key!==s.key){Me.t&&(Me.sc.remove(Me.t.root,Me.t.trail),Me.t.f.dispose(),Me.t.trail.geometry.dispose());let u=Me.t=Uo(s,Me.sc);Me.key=s.key,u.trail.visible=u.shield.visible=!1,u.root.scale.setScalar(.86),u.root.position.z=.75}let o=Me.t;if(o&&(o.root.visible=!!s),s&&o.img!==s.img&&s.img.complete&&(o.img=o.f.image=s.img,o.f.needsUpdate=!0),n.face&&Me.src!==n.face&&n.face.complete&&n.face.naturalWidth){Me.src=n.face,Me.hm.uniforms.map.value&&Me.hm.uniforms.map.value.dispose();let u=new Mn(n.face);u.colorSpace=dn,u.anisotropy=4,u.needsUpdate=!0,Me.hm.uniforms.map.value=u}Me.holo.visible=Me.gw.visible=Me.beam.visible=!!n.face&&!!Me.src;{let u=n.red?1:0;Me.hm.uniforms.red.value=u,Me.la.color.set(u?16722517:Nn),Me.lb.color.set(u?16722517:Zn),Me.la.intensity=Me.lb.intensity=r?16:45}if(Me.w!==e||Me.h!==t||Me.pr!==i||Ei!==-2){Me.w=e,Me.h=t,Me.pr=i,Ei=-2,Vt.setPixelRatio(i),Vt.setSize(e,t,!1),Me.comp&&(Me.comp.renderTarget1.dispose(),Me.comp.renderTarget2.dispose(),Me.comp.passes.forEach(p=>p.dispose&&p.dispose())),Me.comp=new $r(Vt,new _n(4,4,{type:bn,samples:[0,2,4][Os]})),Me.comp.addPass(new Kr(Me.sc,Me.cam));let u=new Cs(new pe(e,t),.3,.35,1.05);Me.comp.addPass(u),Me.comp.addPass(Ju()),Me.comp.setPixelRatio(i),Me.comp.setSize(e,t),u.setSize(e*i/2,t*i/2),Me.cam.aspect=e/t}let l=17,c=a.ty,f=Math.min(n.box.w/a.w,n.box.h/a.h)*(.82+.18*n.in),d=Me.cam;d.position.set(n.px*2.6,c+l*.22+n.py*1.4,l*.975),d.lookAt(0,c,0),d.fov=2*Math.atan(t/2/(f*l))*180/Math.PI,d.updateProjectionMatrix();{let u=d.projectionMatrix.elements;u[8]=-(n.box.x+n.box.w*(a.cx||.5)-e/2)/(e/2),u[9]=(n.box.y+n.box.h/2-t/2)/(t/2),d.projectionMatrixInverse.copy(d.projectionMatrix).invert()}if(Me.sky.position.copy(d.position),Me.gr.position.set(0,0,0),Tn.c.value.set(0,0),Tn.t.value=n.time%1e3,Tn.k.value=1+.8*(1-n.in),Tn.tint.value.set(n.red?16722517:Zn),Tn.hz.value=-Math.sin(Math.atan2(d.position.y-rh,72+l)),Me.pod.position.y=0,Me.ring.material.opacity=0,Me.ring.position.y=.06,n.duel&&Me.hitK>0&&(Me.ring.position.y=1.2,Me.ring.scale.setScalar(.4+(1-Me.hitK)*6),Me.ring.material.color.set(16774048),Me.ring.material.opacity=Me.hitK,Tn.k.value+=Me.hitK*.9),s){let u=n.fall?1:0,p=n.drop==null?1:Us(n.drop/.42,0,1),m=(1-p*p)*9,y=n.drop==null?1:Us((n.drop-.42)/.7,0,1);o.root.rotation.y=u?.5:-n.ang,o.tilt.rotation.z=u*.95,o.root.position.set(u*-.3,u?.9+m:.12+.09*Math.sin(n.time*1.8)+m,.75-.75*(n.face?0:1)),o.pool.position.y=.02-o.root.position.y,o.pool.visible=!u,o.blur.visible=!u,o.blur.material.opacity=.12,y>0&&y<1&&(Me.ring.scale.setScalar(1.5+y*5),Me.ring.material.color.set(n.red?16722517:16761072),Me.ring.material.opacity=(1-y)*.9)}if(r){let u=Me.cr,p=1-Math.exp(-14*n.dt),m=sr("rgb("+r.glow+")");u.col.lerp(m,1-Math.exp(-9*n.dt)),u.a+=(r.lid-u.a)*(r.lid<u.a?1:1-Math.exp(-11*n.dt)),u.lid.rotation.x=-u.a*1.95-(r.rattle?Math.random()*.06*r.rattle:0),u.cl.forEach((h,x)=>{let M=x<r.open?1:0;h.k=M?h.k+(M-h.k)*p:0,h.g.rotation.x=h.k*2.3,h.f.material.color.copy(u.col),h.f.material.opacity=h.k*(.65+.2*Math.sin(n.time*9+x))*(1-u.a)});let y=.5+.16*Math.sin(n.time*3)+r.open*.5+u.a*1.6;u.seam.color.copy(u.col).multiplyScalar(1+y),u.beam.material.color.copy(u.col),u.beam.material.opacity=Math.min(1,u.a*1.2)*.85,u.beam.visible=u.a>.02,u.lp.color.copy(u.col),u.lp.intensity=u.a*260+r.open*3,u.C.position.set(r.shake*(Math.random()-.5)*.5,r.y+(r.y>.01?0:.04+.04*Math.sin(n.time*2)),r.shake*(Math.random()-.5)*.3),u.C.rotation.set(r.shake*(Math.random()-.5)*.08,-.52+.1*Math.sin(n.time*.7)+r.y*.12,r.shake*(Math.random()-.5)*.08),Me.pod.position.y=-r.sink,Me.pod.visible=r.sink<13,Tn.tint.value.copy(u.col),Tn.k.value=1+u.a*.7+r.open*.08}else Me.pod.visible=!0;return Me.holo.position.y=3.95+.06*Math.sin(n.time*1.1+1),Me.beam.material.opacity=.5+.1*Math.sin(n.time*7),Me.comp.render(.016),!0}window.SPIN3D={init(n,e){try{fy(n)}catch(t){return console.warn("3D off:",t.message),sa=!0,!1}return n.addEventListener("webglcontextlost",t=>{t.preventDefault(),sa=!0,e()}),!0},arena(n){Wi=n.CX,Xi=n.CY,hy(n)},view:xy,stage:vy,minis:gy,track(n){Yu.set(n)},frame:my,quality(n){n!==Os&&(Os=n,Ei=0)},warm(n){for(let e of n)Lo("ring",e.w),Lo("crown",e.c)},part:Lo,dbg:()=>({scene:yn,cam:On,renderer:Vt,tops:Gi,bowl:fs,U:tn})};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
