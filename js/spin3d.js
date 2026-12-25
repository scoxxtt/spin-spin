(()=>{var jf=0,au=1,ed=2;var ar=1,td=2,jr=3,Cs=0,Ln=1,Bt=2,ds=0,ea=1,An=2,ou=3,lu=4,nd=5;var or=100,id=101,sd=102,rd=103,ad=104,od=200,ld=201,cd=202,hd=203,cu=204,hu=205,ud=206,fd=207,dd=208,pd=209,md=210,gd=211,xd=212,_d=213,vd=214,Ul=0,Fl=1,Ol=2,Fr=3,Bl=4,Hl=5,zl=6,kl=7,uu=0,yd=1,Md=2,zi=0,uo=1,fo=2,po=3,mo=4,go=5,xo=6,lr=7;var fu=300,ps=301,Is=302,_o=303,vo=304,Di=1e3,Pi=1001,Gl=1002,mn=1003,mc=1004;var du=1005;var Zn=1006,Sd=1007;var cr=1008;var ti=1009,pu=1010,mu=1011,ta=1012,gc=1013,Ei=1014,Kn=1015,Sn=1016,xc=1017,_c=1018,hr=1020,gu=35902,xu=35899,_u=1021,vu=1022,Ti=1023,Ni=1026,ki=1027,vc=1028,yc=1029,Ps=1030,Mc=1031;var Sc=1033,yo=33776,Mo=33777,So=33778,bo=33779,bc=35840,Ec=35841,Tc=35842,wc=35843,Ac=36196,Rc=37492,Cc=37496,Ic=37488,Pc=37489,Eo=37490,Lc=37491,Dc=37808,Nc=37809,Uc=37810,Fc=37811,Oc=37812,Bc=37813,Hc=37814,zc=37815,kc=37816,Gc=37817,Vc=37818,Wc=37819,Xc=37820,qc=37821,Yc=36492,Zc=36494,Jc=36495,$c=36283,Kc=36284,To=36285,Qc=36286;var Na=2300,Vl=2301,Dl=2302,Zh=2303,Jh=2400,$h=2401,Kh=2402;var bd=3200;var jc=0,Ed=1,ms="",un="srgb",Ua="srgb-linear",Fa="linear",Xt="srgb";var Nl=7680;var Td=519,wd=512,Ad=513,Rd=514,yu=515,Cd=516,Id=517,Mu=518,Su=519,bu=35044;var Eu="300 es",fi=2e3,Or=2001;function qp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Yp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Yp.Float16Array=Float16Array);function Zp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Oa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pd(){let n=Oa("canvas");return n.style.display="block",n}var cf={},Br=null;function Ba(...n){let e="THREE."+n.shift();Br?Br("log",e,...n):console.log(e,...n)}function Ld(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ft(...n){n=Ld(n);let e="THREE."+n.shift();if(Br)Br("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function pt(...n){n=Ld(n);let e="THREE."+n.shift();if(Br)Br("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Li(...n){let e=n.join(" ");e in cf||(cf[e]=!0,ft(...n))}function Dd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Nd={[Ul]:Ul,[Ol]:zl,[Bl]:Bl,[Fr]:Hl,[Fl]:Fl,[zl]:Ol,[kl]:kl,[Hl]:Fr},Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hf=1234567,Ia=Math.PI/180,Hr=180/Math.PI;function gs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]).toLowerCase()}function At(n,e,t){return Math.max(e,Math.min(t,n))}function Tu(n,e){return(n%e+e)%e}function Jp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function $p(n,e,t){return n!==e?(t-n)/(e-n):0}function Pa(n,e,t){return(1-t)*n+t*e}function Kp(n,e,t,i){return Pa(n,e,1-Math.exp(-t*i))}function Qp(n,e=1){return e-Math.abs(Tu(n,e*2)-e)}function jp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function em(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function tm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function nm(n,e){return n+Math.random()*(e-n)}function im(n){return n*(.5-Math.random())}function sm(n){n!==void 0&&(hf=n);let e=hf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rm(n){return n*Ia}function am(n){return n*Hr}function om(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function lm(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function wo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function cm(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),f=a((e+i)/2),p=r((e-i)/2),u=a((e-i)/2),d=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*f,l*p,l*u,o*c);break;case"YZY":n.set(l*u,o*f,l*p,o*c);break;case"ZXZ":n.set(l*p,l*u,o*f,o*c);break;case"XZX":n.set(o*f,l*g,l*d,o*c);break;case"YXY":n.set(l*d,o*f,l*g,o*c);break;case"ZYZ":n.set(l*g,l*d,o*f,o*c);break;default:ft("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function eh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=eh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Au(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=eh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var th={DEG2RAD:Ia,RAD2DEG:Hr,generateUUID:gs,clamp:At,euclideanModulo:Tu,mapLinear:Jp,inverseLerp:$p,lerp:Pa,damp:Kp,pingpong:Qp,smoothstep:jp,smootherstep:em,randInt:tm,randFloat:nm,randFloatSpread:im,seededRandom:sm,degToRad:rm,radToDeg:am,isPowerOfTwo:om,ceilPowerOfTwo:lm,floorPowerOfTwo:wo,setQuaternionFromProperEuler:cm,normalize:Au,denormalize:wu},me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(At(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(At(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],p=i[s+3],u=r[a+0],d=r[a+1],g=r[a+2],S=r[a+3];if(p!==S||l!==u||c!==d||f!==g){let x=l*u+c*d+f*g+p*S;x<0&&(u=-u,d=-d,g=-g,S=-S,x=-x);let h=1-o;if(x<.9995){let M=Math.acos(x),T=Math.sin(M);h=Math.sin(h*M)/T,o=Math.sin(o*M)/T,l=l*h+u*o,c=c*h+d*o,f=f*h+g*o,p=p*h+S*o}else{l=l*h+u*o,c=c*h+d*o,f=f*h+g*o,p=p*h+S*o;let M=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=M,c*=M,f*=M,p*=M}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],p=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+f*p+l*d-c*u,e[t+1]=l*g+f*u+c*p-o*d,e[t+2]=c*g+f*d+o*u-l*p,e[t+3]=f*g-o*p-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),p=o(r/2),u=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*f*p+c*d*g,this._y=c*d*p-u*f*g,this._z=c*f*g+u*d*p,this._w=c*f*p-u*d*g;break;case"YXZ":this._x=u*f*p+c*d*g,this._y=c*d*p-u*f*g,this._z=c*f*g-u*d*p,this._w=c*f*p+u*d*g;break;case"ZXY":this._x=u*f*p-c*d*g,this._y=c*d*p+u*f*g,this._z=c*f*g+u*d*p,this._w=c*f*p-u*d*g;break;case"ZYX":this._x=u*f*p-c*d*g,this._y=c*d*p+u*f*g,this._z=c*f*g-u*d*p,this._w=c*f*p+u*d*g;break;case"YZX":this._x=u*f*p+c*d*g,this._y=c*d*p+u*f*g,this._z=c*f*g-u*d*p,this._w=c*f*p-u*d*g;break;case"XZY":this._x=u*f*p-c*d*g,this._y=c*d*p-u*f*g,this._z=c*f*g+u*d*p,this._w=c*f*p+u*d*g;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],p=t[10],u=i+o+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>p){let d=2*Math.sqrt(1+i-o-p);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-i-p);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+p-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),f=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+l*c+a*p-o*f,this.y=i+l*f+o*c-r*p,this.z=s+l*p+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(At(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Mh.copy(this).projectOnVector(e),this.sub(Mh)}reflect(e){return this.sub(Mh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(At(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mh=new k,uf=new Gn,yt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],p=i[7],u=i[2],d=i[5],g=i[8],S=s[0],x=s[3],h=s[6],M=s[1],T=s[4],_=s[7],v=s[2],b=s[5],m=s[8];return r[0]=a*S+o*M+l*v,r[3]=a*x+o*T+l*b,r[6]=a*h+o*_+l*m,r[1]=c*S+f*M+p*v,r[4]=c*x+f*T+p*b,r[7]=c*h+f*_+p*m,r[2]=u*S+d*M+g*v,r[5]=u*x+d*T+g*b,r[8]=u*h+d*_+g*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],p=f*a-o*c,u=o*l-f*r,d=c*r-a*l,g=t*p+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return e[0]=p*S,e[1]=(s*c-f*i)*S,e[2]=(o*i-s*a)*S,e[3]=u*S,e[4]=(f*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=d*S,e[7]=(i*l-c*t)*S,e[8]=(a*t-i*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sh.makeScale(e,t)),this}rotate(e){return Li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sh.makeRotation(-e)),this}translate(e,t){return Li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sh=new yt,ff=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),df=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hm(){let n={enabled:!0,workingColorSpace:Ua,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Xt&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Xt&&(s.r=Ur(s.r),s.g=Ur(s.g),s.b=Ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?Fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ua]:{primaries:e,whitePoint:i,transfer:Fa,toXYZ:ff,fromXYZ:df,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:i,transfer:Xt,toXYZ:ff,fromXYZ:df,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),n}var Ct=hm();function ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xr,Wl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{xr===void 0&&(xr=Oa("canvas")),xr.width=e.width,xr.height=e.height;let s=xr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=xr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Oa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ls(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ls(t[i]/255)*255):t[i]=ls(t[i]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},um=0,zr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=gs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bh(s[a].image)):r.push(bh(s[a]))}else r=bh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function bh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Wl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}var fm=0,Eh=new k,Mn=class n extends Ui{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Pi,s=Pi,r=Zn,a=cr,o=Ti,l=ti,c=n.DEFAULT_ANISOTROPY,f=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=gs(),this.name="",this.source=new zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Eh).x}get height(){return this.source.getSize(Eh).y}get depth(){return this.source.getSize(Eh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ft(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Di:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case Gl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Di:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case Gl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=fu;Mn.DEFAULT_ANISOTROPY=1;var jt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=At(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],f=l[4],p=l[8],u=l[1],d=l[5],g=l[9],S=l[2],x=l[6],h=l[10];if(Math.abs(f-u)<.01&&Math.abs(p-S)<.01&&Math.abs(g-x)<.01){if(Math.abs(f+u)<.1&&Math.abs(p+S)<.1&&Math.abs(g+x)<.1&&Math.abs(c+d+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,_=(d+1)/2,v=(h+1)/2,b=(f+u)/4,m=(p+S)/4,E=(g+x)/4;return T>_&&T>v?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=b/i,r=m/i):_>v?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=b/s,r=E/s):v<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),i=m/r,s=E/r),this.set(i,s,r,t),this}let M=Math.sqrt((x-g)*(x-g)+(p-S)*(p-S)+(u-f)*(u-f));return Math.abs(M)<.001&&(M=1),this.x=(x-g)/M,this.y=(p-S)/M,this.z=(u-f)/M,this.w=Math.acos((c+d+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(At(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xl=class extends Ui{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new zr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Xl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ha=class extends Mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ql=class extends Mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Wt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,f,p,u,d,g,S,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,f,p,u,d,g,S,x)}set(e,t,i,s,r,a,o,l,c,f,p,u,d,g,S,x){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=f,h[10]=p,h[14]=u,h[3]=d,h[7]=g,h[11]=S,h[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/_r.setFromMatrixColumn(e,0).length(),r=1/_r.setFromMatrixColumn(e,1).length(),a=1/_r.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let u=a*f,d=a*p,g=o*f,S=o*p;t[0]=l*f,t[4]=-l*p,t[8]=c,t[1]=d+g*c,t[5]=u-S*c,t[9]=-o*l,t[2]=S-u*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*f,d=l*p,g=c*f,S=c*p;t[0]=u+S*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*p,t[5]=a*f,t[9]=-o,t[2]=d*o-g,t[6]=S+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*f,d=l*p,g=c*f,S=c*p;t[0]=u-S*o,t[4]=-a*p,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*f,t[9]=S-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*f,d=a*p,g=o*f,S=o*p;t[0]=l*f,t[4]=g*c-d,t[8]=u*c+S,t[1]=l*p,t[5]=S*c+u,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,g=o*l,S=o*c;t[0]=l*f,t[4]=S-u*p,t[8]=g*p+d,t[1]=p,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=d*p+g,t[10]=u-S*p}else if(e.order==="XZY"){let u=a*l,d=a*c,g=o*l,S=o*c;t[0]=l*f,t[4]=-p,t[8]=c*f,t[1]=u*p+S,t[5]=a*f,t[9]=d*p-g,t[2]=g*p-d,t[6]=o*f,t[10]=S*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dm,e,pm)}lookAt(e,t,i){let s=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),vs.crossVectors(i,si),vs.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),vs.crossVectors(i,si)),vs.normalize(),Qo.crossVectors(si,vs),s[0]=vs.x,s[4]=Qo.x,s[8]=si.x,s[1]=vs.y,s[5]=Qo.y,s[9]=si.y,s[2]=vs.z,s[6]=Qo.z,s[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],p=i[5],u=i[9],d=i[13],g=i[2],S=i[6],x=i[10],h=i[14],M=i[3],T=i[7],_=i[11],v=i[15],b=s[0],m=s[4],E=s[8],D=s[12],C=s[1],U=s[5],O=s[9],H=s[13],P=s[2],B=s[6],Z=s[10],J=s[14],ie=s[3],V=s[7],te=s[11],re=s[15];return r[0]=a*b+o*C+l*P+c*ie,r[4]=a*m+o*U+l*B+c*V,r[8]=a*E+o*O+l*Z+c*te,r[12]=a*D+o*H+l*J+c*re,r[1]=f*b+p*C+u*P+d*ie,r[5]=f*m+p*U+u*B+d*V,r[9]=f*E+p*O+u*Z+d*te,r[13]=f*D+p*H+u*J+d*re,r[2]=g*b+S*C+x*P+h*ie,r[6]=g*m+S*U+x*B+h*V,r[10]=g*E+S*O+x*Z+h*te,r[14]=g*D+S*H+x*J+h*re,r[3]=M*b+T*C+_*P+v*ie,r[7]=M*m+T*U+_*B+v*V,r[11]=M*E+T*O+_*Z+v*te,r[15]=M*D+T*H+_*J+v*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],p=e[6],u=e[10],d=e[14],g=e[3],S=e[7],x=e[11],h=e[15],M=l*d-c*u,T=o*d-c*p,_=o*u-l*p,v=a*d-c*f,b=a*u-l*f,m=a*p-o*f;return t*(S*M-x*T+h*_)-i*(g*M-x*v+h*b)+s*(g*T-S*v+h*m)-r*(g*_-S*b+x*m)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(a*f-o*c)-i*(r*f-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],p=e[9],u=e[10],d=e[11],g=e[12],S=e[13],x=e[14],h=e[15],M=t*o-i*a,T=t*l-s*a,_=t*c-r*a,v=i*l-s*o,b=i*c-r*o,m=s*c-r*l,E=f*S-p*g,D=f*x-u*g,C=f*h-d*g,U=p*x-u*S,O=p*h-d*S,H=u*h-d*x,P=M*H-T*O+_*U+v*C-b*D+m*E;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/P;return e[0]=(o*H-l*O+c*U)*B,e[1]=(s*O-i*H-r*U)*B,e[2]=(S*m-x*b+h*v)*B,e[3]=(u*b-p*m-d*v)*B,e[4]=(l*C-a*H-c*D)*B,e[5]=(t*H-s*C+r*D)*B,e[6]=(x*_-g*m-h*T)*B,e[7]=(f*m-u*_+d*T)*B,e[8]=(a*O-o*C+c*E)*B,e[9]=(i*C-t*O-r*E)*B,e[10]=(g*b-S*_+h*M)*B,e[11]=(p*_-f*b-d*M)*B,e[12]=(o*D-a*U-l*E)*B,e[13]=(t*U-i*D+s*E)*B,e[14]=(S*T-g*v-x*M)*B,e[15]=(f*v-p*T+u*M)*B,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,f=a+a,p=o+o,u=r*c,d=r*f,g=r*p,S=a*f,x=a*p,h=o*p,M=l*c,T=l*f,_=l*p,v=i.x,b=i.y,m=i.z;return s[0]=(1-(S+h))*v,s[1]=(d+_)*v,s[2]=(g-T)*v,s[3]=0,s[4]=(d-_)*b,s[5]=(1-(u+h))*b,s[6]=(x+M)*b,s[7]=0,s[8]=(g+T)*m,s[9]=(x-M)*m,s[10]=(1-(u+S))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=_r.set(s[0],s[1],s[2]).length(),o=_r.set(s[4],s[5],s[6]).length(),l=_r.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gi.copy(this);let c=1/a,f=1/o,p=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=f,gi.elements[5]*=f,gi.elements[6]*=f,gi.elements[8]*=p,gi.elements[9]*=p,gi.elements[10]*=p,t.setFromRotationMatrix(gi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=fi,l=!1){let c=this.elements,f=2*r/(t-e),p=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),g,S;if(l)g=r/(a-r),S=a*r/(a-r);else if(o===fi)g=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Or)g=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=fi,l=!1){let c=this.elements,f=2/(t-e),p=2/(i-s),u=-(t+e)/(t-e),d=-(i+s)/(i-s),g,S;if(l)g=1/(a-r),S=a/(a-r);else if(o===fi)g=-2/(a-r),S=-(a+r)/(a-r);else if(o===Or)g=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},_r=new k,gi=new Wt,dm=new k(0,0,0),pm=new k(1,1,1),vs=new k,Qo=new k,si=new k,pf=new Wt,mf=new Gn,cs=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],p=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-At(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(At(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-At(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(At(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return pf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mf.setFromEuler(this),this.setFromQuaternion(mf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cs.DEFAULT_ORDER="XYZ";var za=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mm=0,gf=new k,vr=new Gn,is=new Wt,jo=new k,va=new k,gm=new k,xm=new Gn,xf=new k(1,0,0),_f=new k(0,1,0),vf=new k(0,0,1),yf={type:"added"},_m={type:"removed"},yr={type:"childadded",child:null},Th={type:"childremoved",child:null},wh=!0,Ah=!0,Un=class n extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new cs,i=new Gn,s=new k(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new yt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=wh,this.matrixWorldAutoUpdate=Ah,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(xf,e)}rotateY(e){return this.rotateOnAxis(_f,e)}rotateZ(e){return this.rotateOnAxis(vf,e)}translateOnAxis(e,t){return gf.copy(e).applyQuaternion(this.quaternion),this.position.add(gf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xf,e)}translateY(e){return this.translateOnAxis(_f,e)}translateZ(e){return this.translateOnAxis(vf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?jo.copy(e):jo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(va,jo,this.up):is.lookAt(jo,va,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(is),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yf),yr.child=e,this.dispatchEvent(yr),yr.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_m),Th.child=e,this.dispatchEvent(Th),Th.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),is.multiply(e.parent.matrixWorld)),e.applyMatrix4(is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yf),yr.child=e,this.dispatchEvent(yr),yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,e,gm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,xm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),p=a(e.shapes),u=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ah}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ah=e}};Un.DEFAULT_UP=new k(0,1,0);var st=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},vm={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let S of e.hand.values()){let x=t.getJointPose(S,i),h=this._getHandJoint(c,S);x!==null&&(h.matrix.fromArray(x.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=x.radius),h.visible=x!==null}let f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=f.position.distanceTo(p.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new st;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},qs={h:0,s:0,l:0};function Rh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ct.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ct.workingColorSpace){if(e=Tu(e,1),t=At(t,0,1),i=At(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Rh(a,r,e+1/3),this.g=Rh(a,r,e),this.b=Rh(a,r,e-1/3)}return Ct.colorSpaceToWorking(this,s),this}setStyle(e,t=un){function i(r){r!==void 0&&parseFloat(r)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let i=Ud[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}copyLinearToSRGB(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return Ct.workingToColorSpace(kn.copy(this),e),Math.round(At(kn.r*255,0,255))*65536+Math.round(At(kn.g*255,0,255))*256+Math.round(At(kn.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(kn.copy(this),t);let i=kn.r,s=kn.g,r=kn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=f<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=un){Ct.workingToColorSpace(kn.copy(this),e);let t=kn.r,i=kn.g,s=kn.b;return e!==un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(qs),xi.s===0&&(xi.h=qs.h),qs.s===0&&(qs.h=xi.h);let i=Pa(xi.h,qs.h,t),s=Pa(xi.s,qs.s,t),r=Pa(xi.l,qs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new Oe;Oe.NAMES=Ud;var ka=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fi=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cs,this.environmentIntensity=1,this.environmentRotation=new cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new k,ss=new k,Ch=new k,rs=new k,Mr=new k,Sr=new k,Mf=new k,Ih=new k,Ph=new k,Lh=new k,Dh=new jt,Nh=new jt,Uh=new jt,Gr=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),_i.subVectors(e,t),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){_i.subVectors(s,t),ss.subVectors(i,t),Ch.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(ss),l=_i.dot(Ch),c=ss.dot(ss),f=ss.dot(Ch),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,d=(c*l-o*f)*u,g=(a*f-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rs.x),l.addScaledVector(a,rs.y),l.addScaledVector(o,rs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Dh.setScalar(0),Nh.setScalar(0),Uh.setScalar(0),Dh.fromBufferAttribute(e,t),Nh.fromBufferAttribute(e,i),Uh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Dh,r.x),a.addScaledVector(Nh,r.y),a.addScaledVector(Uh,r.z),a}static isFrontFacing(e,t,i,s){return _i.subVectors(i,t),ss.subVectors(e,t),_i.cross(ss).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),_i.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Mr.subVectors(s,i),Sr.subVectors(r,i),Ih.subVectors(e,i);let l=Mr.dot(Ih),c=Sr.dot(Ih);if(l<=0&&c<=0)return t.copy(i);Ph.subVectors(e,s);let f=Mr.dot(Ph),p=Sr.dot(Ph);if(f>=0&&p<=f)return t.copy(s);let u=l*p-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),t.copy(i).addScaledVector(Mr,a);Lh.subVectors(e,r);let d=Mr.dot(Lh),g=Sr.dot(Lh);if(g>=0&&d<=g)return t.copy(r);let S=d*c-l*g;if(S<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Sr,o);let x=f*g-d*p;if(x<=0&&p-f>=0&&d-g>=0)return Mf.subVectors(r,s),o=(p-f)/(p-f+(d-g)),t.copy(s).addScaledVector(Mf,o);let h=1/(x+S+u);return a=S*h,o=u*h,t.copy(i).addScaledVector(Mr,a).addScaledVector(Sr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Oi=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),el.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),el.copy(i.boundingBox)),el.applyMatrix4(e.matrixWorld),this.union(el)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ya),tl.subVectors(this.max,ya),br.subVectors(e.a,ya),Er.subVectors(e.b,ya),Tr.subVectors(e.c,ya),!Fh(ym,br,Er,Tr,tl)))return!1;ys.subVectors(Er,br),Ms.subVectors(Tr,Er),Ys.subVectors(br,Tr);let t=[0,-ys.z,ys.y,0,-Ms.z,Ms.y,0,-Ys.z,Ys.y,ys.z,0,-ys.x,Ms.z,0,-Ms.x,Ys.z,0,-Ys.x,-ys.y,ys.x,0,-Ms.y,Ms.x,0,-Ys.y,Ys.x,0];return Fh(t,br,Er,Tr,tl)?(nl.crossVectors(ys,Ms),t=[nl.x,nl.y,nl.z],Fh(t,br,Er,Tr,tl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(as),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},as=[new k,new k,new k,new k,new k,new k,new k,new k],vi=new k,el=new Oi,br=new k,Er=new k,Tr=new k,ys=new k,Ms=new k,Ys=new k,ya=new k,tl=new k,nl=new k,Zs=new k,ym=[1,0,0,0,1,0,0,0,1];function Fh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Zs.fromArray(n,r);let o=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),l=e.dot(Zs),c=t.dot(Zs),f=i.dot(Zs);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var bn=new k,il=new me,Mm=0,an=class extends Ui{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=bu,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?eh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)il.fromBufferAttribute(this,t),il.applyMatrix3(e),this.setXY(t,il.x,il.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix3(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Au(e,this.array)}};var Qs=class extends an{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var js=class extends an{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var at=class extends an{constructor(e,t,i){super(new Float32Array(e),t,i)}},Sm=new Oi,Ma=new k,Oh=new k,Bi=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Sm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ma.subVectors(e,this.center);let t=Ma.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ma,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ma.copy(e.center).add(Oh)),this.expandByPoint(Ma.copy(e.center).sub(Oh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bm=0,ui=new Wt,Bh=new Un,wr=new k,ri=new Oi,Sa=new Oi,Ci=new k,sl=new k,rl=new k,It=class n extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qp(e)?js:Qs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new yt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,i){return ui.makeTranslation(e,t,i),this.applyMatrix4(ui),this}scale(e,t,i){return ui.makeScale(e,t,i),this.applyMatrix4(ui),this}lookAt(e){return Bh.lookAt(e),Bh.updateMatrix(),this.applyMatrix4(Bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(sl.addVectors(this.boundingBox.min,ri.min),rl.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(sl),this.boundingBox.expandByPoint(rl)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Sa.setFromBufferAttribute(o),this.morphTargetsRelative?(sl.addVectors(ri.min,Sa.min),rl.addVectors(ri.max,Sa.max),ri.expandByPoint(sl),ri.expandByPoint(rl)):(ri.expandByPoint(Sa.min),ri.expandByPoint(Sa.max))}ri.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ci.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ci));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Ci.fromBufferAttribute(o,c),l&&(wr.fromBufferAttribute(e,c),Ci.add(wr)),s=Math.max(s,i.distanceToSquared(Ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new an(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new k,l[D]=new k;let f=new k,p=new k,u=new k,d=new me,g=new me,S=new me,x=new k,h=new k;function M(D,C,U){c[D]=c[C]=c[U]=1,f.fromBufferAttribute(i,D),p.fromBufferAttribute(i,C),u.fromBufferAttribute(i,U),d.fromBufferAttribute(r,D),g.fromBufferAttribute(r,C),S.fromBufferAttribute(r,U),p.sub(f),u.sub(f),g.sub(d),S.sub(d);let O=1/(g.x*S.y-S.x*g.y);isFinite(O)&&(x.copy(p).multiplyScalar(S.y).addScaledVector(u,-g.y).multiplyScalar(O),h.copy(u).multiplyScalar(g.x).addScaledVector(p,-S.x).multiplyScalar(O),o[D].add(x),o[C].add(x),o[U].add(x),l[D].add(h),l[C].add(h),l[U].add(h))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let D=0,C=T.length;D<C;++D){let U=T[D],O=U.start,H=U.count;for(let P=O,B=Math.min(e.count,O+H);P<B;P+=3)M(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let _=new k,v=new k,b=new k,m=new k;function E(D){b.fromBufferAttribute(s,D),m.copy(b);let C=o[D];_.copy(C),_.sub(b.multiplyScalar(b.dot(C))).normalize(),_.lengthSq()===0&&(Math.abs(m.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(m,_).normalize()),v.crossVectors(m,C);let O=v.dot(l[D])<0?-1:1;a.setXYZW(D,_.x,_.y,_.z,O)}for(let D=0,C=i.count;D<C;++D)c[D]&&E(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,f=new k,p=new k;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),S=e.getX(u+1),x=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,x),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,x),o.add(f),l.add(f),c.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ci.fromBufferAttribute(e,t),Ci.normalize(),e.setXYZ(t,Ci.x,Ci.y,Ci.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,p=o.normalized,u=new c.constructor(l.length*f),d=0,g=0;for(let S=0,x=l.length;S<x;S++){o.isInterleavedBufferAttribute?d=l[S]*o.data.stride+o.offset:d=l[S]*f;for(let h=0;h<f;h++)u[g++]=c[d++]}return new an(u,f,p)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,p=c.length;f<p;f++){let u=c[f],d=e(u,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let p=0,u=c.length;p<u;p++){let d=c[p];f.push(d.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],p=r[c];for(let u=0,d=p.length;u<d;u++)f.push(p[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ga=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bu,this.updateRanges=[],this.version=0,this.uuid=gs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Sf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=gs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Yn=new k,Vr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?eh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new an(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Au(e,this.data.array)}},Hh=new k,Em=new k,Tm=new yt,yi=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Hh.subVectors(i,t).cross(Em.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Hh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Tm.getNormalMatrix(e),s=this.coplanarPoint(Hh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wm=0,Mi=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=ea,this.side=Cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cu,this.blendDst=hu,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nl,this.stencilZFail=Nl,this.stencilZPass=Nl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ft(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new yi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wr=class extends Mi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ar,ba=new k,Rr=new k,Cr=new k,Ir=new me,Ea=new me,Fd=new Wt,al=new k,Ta=new k,ol=new k,bf=new me,zh=new me,Ef=new me,Va=class extends Un{constructor(e=new Wr){if(super(),this.isSprite=!0,this.type="Sprite",Ar===void 0){Ar=new It;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ga(t,5);Ar.setIndex([0,1,2,0,2,3]),Ar.setAttribute("position",new Vr(i,3,0,!1)),Ar.setAttribute("uv",new Vr(i,2,3,!1))}this.geometry=Ar,this.material=e,this.center=new me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&pt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rr.setFromMatrixScale(this.matrixWorld),Fd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rr.multiplyScalar(-Cr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;ll(al.set(-.5,-.5,0),Cr,a,Rr,s,r),ll(Ta.set(.5,-.5,0),Cr,a,Rr,s,r),ll(ol.set(.5,.5,0),Cr,a,Rr,s,r),bf.set(0,0),zh.set(1,0),Ef.set(1,1);let o=e.ray.intersectTriangle(al,Ta,ol,!1,ba);if(o===null&&(ll(Ta.set(-.5,.5,0),Cr,a,Rr,s,r),zh.set(0,1),o=e.ray.intersectTriangle(al,ol,Ta,!1,ba),o===null))return;let l=e.ray.origin.distanceTo(ba);l<e.near||l>e.far||t.push({distance:l,point:ba.clone(),uv:Gr.getInterpolation(ba,al,Ta,ol,bf,zh,Ef,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ll(n,e,t,i,s,r){Ir.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ea.x=r*Ir.x-s*Ir.y,Ea.y=s*Ir.x+r*Ir.y):Ea.copy(Ir),n.copy(e),n.x+=Ea.x,n.y+=Ea.y,n.applyMatrix4(Fd)}var os=new k,kh=new k,cl=new k,hl=new k,Xr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){kh.copy(e).add(t).multiplyScalar(.5),cl.copy(t).sub(e).normalize(),hl.copy(this.origin).sub(kh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(cl),o=hl.dot(this.direction),l=-hl.dot(cl),c=hl.lengthSq(),f=Math.abs(1-a*a),p,u,d,g;if(f>0)if(p=a*l-o,u=a*o-l,g=r*f,p>=0)if(u>=-g)if(u<=g){let S=1/f;p*=S,u*=S,d=p*(p+a*u+2*o)+u*(a*p+u+2*l)+c}else u=r,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;else u=-r,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;else u<=-g?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-l),r),d=-p*p+u*(u+2*l)+c):u<=g?(p=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-l),r),d=-p*p+u*(u+2*l)+c);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(kh).addScaledVector(cl,u),d}intersectSphere(e,t){if(e.radius<0)return null;os.subVectors(e.center,this.origin);let i=os.dot(this.direction),s=os.dot(os)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-u.z)*p,l=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,l=(e.min.z-u.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,p=e.x-a.x,u=e.y-a.y,d=e.z-a.z,g=t.x-a.x,S=t.y-a.y,x=t.z-a.z,h=i.x-a.x,M=i.y-a.y,T=i.z-a.z,_=Math.abs(l),v=Math.abs(c),b=Math.abs(f),m,E,D,C,U,O,H,P,B,Z,J,ie;if(_>=v&&_>=b?(D=l,O=p,B=g,ie=h,l>=0?(m=c,E=f,C=u,U=d,H=S,P=x,Z=M,J=T):(m=f,E=c,C=d,U=u,H=x,P=S,Z=T,J=M)):v>=b?(D=c,O=u,B=S,ie=M,c>=0?(m=f,E=l,C=d,U=p,H=x,P=g,Z=T,J=h):(m=l,E=f,C=p,U=d,H=g,P=x,Z=h,J=T)):(D=f,O=d,B=x,ie=T,f>=0?(m=l,E=c,C=p,U=u,H=g,P=S,Z=h,J=M):(m=c,E=l,C=u,U=p,H=S,P=g,Z=M,J=h)),D===0)return null;let V=m/D,te=E/D,re=1/D,oe=C-V*O,Ee=U-te*O,Q=H-V*B,ve=P-te*B,Ae=Z-V*ie,qe=J-te*ie,De=Ae*ve-qe*Q,et=oe*qe-Ee*Ae,kt=Q*Ee-ve*oe;if(s){if(De<0||et<0||kt<0)return null}else if((De<0||et<0||kt<0)&&(De>0||et>0||kt>0))return null;let ge=De+et+kt;if(ge===0)return null;let _e=re*(De*O+et*B+kt*ie);return(ge>0?_e<0:_e>0)?null:this.at(_e/ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mt=class extends Mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.combine=uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tf=new Wt,Js=new Xr,ul=new Bi,wf=new k,fl=new k,dl=new k,pl=new k,Af=new k,Rf=new k,Cf=new k,ml=new me,gl=new me,xl=new me,Gh=new jt,_l=new jt,If=new k,vl=new k,Ze=class extends Un{constructor(e=new It,t=new mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){_l.setScalar(0);for(let c=0,f=a.length;c<f;c++){let p=l[c];p!==0&&(Gh.fromBufferAttribute(a[c],t),o?_l.addScaledVector(Gh,p):_l.addScaledVector(Gh.sub(i),p))}i.add(_l)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ul.copy(i.boundingSphere),ul.applyMatrix4(r),Js.copy(e.ray).recast(e.near),!(ul.containsPoint(Js.origin)===!1&&(Js.intersectSphere(ul,wf)===null||Js.origin.distanceToSquared(wf)>(e.far-e.near)**2))&&(Tf.copy(r).invert(),Js.copy(e.ray).applyMatrix4(Tf),!(i.boundingBox!==null&&Js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Js)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,S=u.length;g<S;g++){let x=u[g],h=a[x.materialIndex],M=Math.max(x.start,d.start),T=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let _=M,v=T;_<v;_+=3){let b=o.getX(_),m=o.getX(_+1),E=o.getX(_+2);s=yl(this,h,e,i,c,f,p,b,m,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),S=Math.min(o.count,d.start+d.count);for(let x=g,h=S;x<h;x+=3){let M=o.getX(x),T=o.getX(x+1),_=o.getX(x+2);s=yl(this,a,e,i,c,f,p,M,T,_),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,S=u.length;g<S;g++){let x=u[g],h=a[x.materialIndex],M=Math.max(x.start,d.start),T=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let _=M,v=T;_<v;_+=3){let b=_,m=_+1,E=_+2;s=yl(this,h,e,i,c,f,p,b,m,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),S=Math.min(l.count,d.start+d.count);for(let x=g,h=S;x<h;x+=3){let M=x,T=x+1,_=x+2;s=yl(this,a,e,i,c,f,p,M,T,_),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Am(n,e,t,i,s,r,a,o){let l;if(e.side===Ln?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Cs,o),l===null)return null;vl.copy(o),vl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(vl);return c<t.near||c>t.far?null:{distance:c,point:vl.clone(),object:n}}function yl(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,fl),n.getVertexAttribute("position",l,dl),n.getVertexAttribute("position",c,pl);let f=Am(n,e,t,i,fl,dl,pl,If);if(f){let p=new k;Gr.getBarycoord(If,fl,dl,pl,p),s&&(n.getVertexAttribute("uv",o,ml),n.getVertexAttribute("uv",l,gl),n.getVertexAttribute("uv",c,xl),f.uv=new me().addScaledVector(ml,p.x).addScaledVector(gl,p.y).addScaledVector(xl,p.z)),r&&(n.getVertexAttribute("uv1",o,ml),n.getVertexAttribute("uv1",l,gl),n.getVertexAttribute("uv1",c,xl),f.uv1=new me().addScaledVector(ml,p.x).addScaledVector(gl,p.y).addScaledVector(xl,p.z)),a&&(n.getVertexAttribute("normal",o,Af),n.getVertexAttribute("normal",l,Rf),n.getVertexAttribute("normal",c,Cf),f.normal=new k().addScaledVector(Af,p.x).addScaledVector(Rf,p.y).addScaledVector(Cf,p.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new k,materialIndex:0};Gr.getNormal(fl,dl,pl,u.normal),f.face=u,f.barycoord=p}return f}var Wa=class extends Mn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=mn,f=mn,p,u){super(null,a,o,l,c,f,s,r,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qr=class extends an{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Pr=new Wt,Pf=new Wt,Ml=[],Lf=new Oi,Rm=new Wt,wa=new Ze,Aa=new Bi,Xa=class extends Ze{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Rm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Pr),Lf.copy(e.boundingBox).applyMatrix4(Pr),this.boundingBox.union(Lf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Pr),Aa.copy(e.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(Aa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(wa.geometry=this.geometry,wa.material=this.material,wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Aa.copy(this.boundingSphere),Aa.applyMatrix4(i),e.ray.intersectsSphere(Aa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pr),Pf.multiplyMatrices(i,Pr),wa.matrixWorld=Pf,wa.raycast(e,Ml);for(let a=0,o=Ml.length;a<o;a++){let l=Ml[a];l.instanceId=r,l.object=this,t.push(l)}Ml.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wa(new Float32Array(s*this.count),s,this.count,vc,Kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},$s=new Bi,Cm=new me(.5,.5),Sl=new k,bs=class{constructor(e=new yi,t=new yi,i=new yi,s=new yi,r=new yi,a=new yi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=fi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],p=r[5],u=r[6],d=r[7],g=r[8],S=r[9],x=r[10],h=r[11],M=r[12],T=r[13],_=r[14],v=r[15];if(s[0].setComponents(c-a,d-f,h-g,v-M).normalize(),s[1].setComponents(c+a,d+f,h+g,v+M).normalize(),s[2].setComponents(c+o,d+p,h+S,v+T).normalize(),s[3].setComponents(c-o,d-p,h-S,v-T).normalize(),i)s[4].setComponents(l,u,x,_).normalize(),s[5].setComponents(c-l,d-u,h-x,v-_).normalize();else if(s[4].setComponents(c-l,d-u,h-x,v-_).normalize(),t===fi)s[5].setComponents(c+l,d+u,h+x,v+_).normalize();else if(t===Or)s[5].setComponents(l,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(e){$s.center.set(0,0,0);let t=Cm.distanceTo(e.center);return $s.radius=.7071067811865476+t,$s.applyMatrix4(e.matrixWorld),this.intersectsSphere($s)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Sl.x=s.normal.x>0?e.max.x:e.min.x,Sl.y=s.normal.y>0?e.max.y:e.min.y,Sl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Df=new Wt,Yl=class n{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Df.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new bs),i[s].setFromProjectionMatrix(Df,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new bs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Yr=class extends Mi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Zl=new k,Jl=new k,Nf=new Wt,Ra=new Xr,bl=new Bi,Vh=new k,Uf=new k,$l=class extends Un{constructor(e=new It,t=new Yr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Zl.fromBufferAttribute(t,s-1),Jl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Zl.distanceTo(Jl);e.setAttribute("lineDistance",new at(i,1))}else ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bl.copy(i.boundingSphere),bl.applyMatrix4(s),bl.radius+=r,e.ray.intersectsSphere(bl)===!1)return;Nf.copy(s).invert(),Ra.copy(e.ray).applyMatrix4(Nf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let S=d,x=g-1;S<x;S+=c){let h=f.getX(S),M=f.getX(S+1),T=El(this,e,Ra,l,h,M,S);T&&t.push(T)}if(this.isLineLoop){let S=f.getX(g-1),x=f.getX(d),h=El(this,e,Ra,l,S,x,g-1);h&&t.push(h)}}else{let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let S=d,x=g-1;S<x;S+=c){let h=El(this,e,Ra,l,S,S+1,S);h&&t.push(h)}if(this.isLineLoop){let S=El(this,e,Ra,l,g-1,d,g-1);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function El(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Zl.fromBufferAttribute(o,s),Jl.fromBufferAttribute(o,r),t.distanceSqToSegment(Zl,Jl,Vh,Uf)>i)return;Vh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Vh);if(!(c<e.near||c>e.far))return{distance:c,point:Uf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Ff=new k,Of=new k,qa=class extends $l{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Ff.fromBufferAttribute(t,s),Of.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ff.distanceTo(Of);e.setAttribute("lineDistance",new at(i,1))}else ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Kl=class extends Mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bf=new Wt,Qh=new Xr,Tl=new Bi,wl=new k,Ya=class extends Un{constructor(e=new It,t=new Kl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tl.copy(i.boundingSphere),Tl.applyMatrix4(s),Tl.radius+=r,e.ray.intersectsSphere(Tl)===!1)return;Bf.copy(s).invert(),Qh.copy(e.ray).applyMatrix4(Bf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,p=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=u,S=d;g<S;g++){let x=c.getX(g);wl.fromBufferAttribute(p,x),Hf(wl,x,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(p.count,a.start+a.count);for(let g=u,S=d;g<S;g++)wl.fromBufferAttribute(p,g),Hf(wl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hf(n,e,t,i,s,r,a){let o=Qh.distanceSqToPoint(n);if(o<t){let l=new k;Qh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Za=class extends Mn{constructor(e=[],t=ps,i,s,r,a,o,l,c,f){super(e,t,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Es=class extends Mn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hs=class extends Mn{constructor(e,t,i=Ei,s,r,a,o=mn,l=mn,c,f=Ni,p=1){if(f!==Ni&&f!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:p};super(u,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ja=class extends hs{constructor(e,t=Ei,i=ps,s,r,a=mn,o=mn,l,c=Ni){let f={width:e,height:e,depth:1},p=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},$a=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wn=class n extends It{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],p=[],u=0,d=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(p,2));function g(S,x,h,M,T,_,v,b,m,E,D){let C=_/m,U=v/E,O=_/2,H=v/2,P=b/2,B=m+1,Z=E+1,J=0,ie=0,V=new k;for(let te=0;te<Z;te++){let re=te*U-H;for(let oe=0;oe<B;oe++){let Ee=oe*C-O;V[S]=Ee*M,V[x]=re*T,V[h]=P,c.push(V.x,V.y,V.z),V[S]=0,V[x]=0,V[h]=b>0?1:-1,f.push(V.x,V.y,V.z),p.push(oe/m),p.push(1-te/E),J+=1}}for(let te=0;te<E;te++)for(let re=0;re<m;re++){let oe=u+re+B*te,Ee=u+re+B*(te+1),Q=u+(re+1)+B*(te+1),ve=u+(re+1)+B*te;l.push(oe,Ee,ve),l.push(Ee,Q,ve),ie+=6}o.addGroup(d,ie,D),d+=ie,u+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var us=class n extends It{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new k,f=new me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,u=3;p<=t;p++,u+=3){let d=i+p/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[u]/e+1)/2,f.y=(a[u+1]/e+1)/2,l.push(f.x,f.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},on=class n extends It{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],p=[],u=[],d=[],g=0,S=[],x=i/2,h=0;M(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(f),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(d,2));function M(){let _=new k,v=new k,b=0,m=(t-e)/i;for(let E=0;E<=r;E++){let D=[],C=E/r,U=C*(t-e)+e;for(let O=0;O<=s;O++){let H=O/s,P=H*l+o,B=Math.sin(P),Z=Math.cos(P);v.x=U*B,v.y=-C*i+x,v.z=U*Z,p.push(v.x,v.y,v.z),_.set(B,m,Z).normalize(),u.push(_.x,_.y,_.z),d.push(H,1-C),D.push(g++)}S.push(D)}for(let E=0;E<s;E++)for(let D=0;D<r;D++){let C=S[D][E],U=S[D+1][E],O=S[D+1][E+1],H=S[D][E+1];(e>0||D!==0)&&(f.push(C,U,H),b+=3),(t>0||D!==r-1)&&(f.push(U,O,H),b+=3)}c.addGroup(h,b,0),h+=b}function T(_){let v=g,b=new me,m=new k,E=0,D=_===!0?e:t,C=_===!0?1:-1;for(let O=1;O<=s;O++)p.push(0,x*C,0),u.push(0,C,0),d.push(.5,.5),g++;let U=g;for(let O=0;O<=s;O++){let P=O/s*l+o,B=Math.cos(P),Z=Math.sin(P);m.x=D*Z,m.y=x*C,m.z=D*B,p.push(m.x,m.y,m.z),u.push(0,C,0),b.x=B*.5+.5,b.y=Z*.5*C+.5,d.push(b.x,b.y),g++}for(let O=0;O<s;O++){let H=v+O,P=U+O;_===!0?f.push(P,P+1,H):f.push(P+1,P,H),E+=3}c.addGroup(h,E,_===!0?1:2),h+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},er=class n extends on{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ka=class n extends It{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),f(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let T=new k,_=new k,v=new k;for(let b=0;b<t.length;b+=3)d(t[b+0],T),d(t[b+1],_),d(t[b+2],v),l(T,_,v,M)}function l(M,T,_,v){let b=v+1,m=[];for(let E=0;E<=b;E++){m[E]=[];let D=M.clone().lerp(_,E/b),C=T.clone().lerp(_,E/b),U=b-E;for(let O=0;O<=U;O++)O===0&&E===b?m[E][O]=D:m[E][O]=D.clone().lerp(C,O/U)}for(let E=0;E<b;E++)for(let D=0;D<2*(b-E)-1;D++){let C=Math.floor(D/2);D%2===0?(u(m[E][C+1]),u(m[E+1][C]),u(m[E][C])):(u(m[E][C+1]),u(m[E+1][C+1]),u(m[E+1][C]))}}function c(M){let T=new k;for(let _=0;_<r.length;_+=3)T.x=r[_+0],T.y=r[_+1],T.z=r[_+2],T.normalize().multiplyScalar(M),r[_+0]=T.x,r[_+1]=T.y,r[_+2]=T.z}function f(){let M=new k;for(let T=0;T<r.length;T+=3){M.x=r[T+0],M.y=r[T+1],M.z=r[T+2];let _=x(M)/2/Math.PI+.5,v=h(M)/Math.PI+.5;a.push(_,1-v)}g(),p()}function p(){for(let M=0;M<a.length;M+=6){let T=a[M+0],_=a[M+2],v=a[M+4],b=Math.max(T,_,v),m=Math.min(T,_,v);b>.9&&m<.1&&(T<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),v<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,T){let _=M*3;T.x=e[_+0],T.y=e[_+1],T.z=e[_+2]}function g(){let M=new k,T=new k,_=new k,v=new k,b=new me,m=new me,E=new me;for(let D=0,C=0;D<r.length;D+=9,C+=6){M.set(r[D+0],r[D+1],r[D+2]),T.set(r[D+3],r[D+4],r[D+5]),_.set(r[D+6],r[D+7],r[D+8]),b.set(a[C+0],a[C+1]),m.set(a[C+2],a[C+3]),E.set(a[C+4],a[C+5]),v.copy(M).add(T).add(_).divideScalar(3);let U=x(v);S(b,C+0,M,U),S(m,C+2,T,U),S(E,C+4,_,U)}}function S(M,T,_,v){v<0&&M.x===1&&(a[T]=M.x-1),_.x===0&&_.z===0&&(a[T]=v/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function h(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ft("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let f=i[s],u=i[s+1]-f,d=(a-f)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new me:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new k,s=[],r=[],a=[],o=new k,l=new Wt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(At(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(At(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Zr=class extends ai{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*f-d*p+this.aX,c=u*p+d*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ql=class extends Zr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ru(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,p){let u=(a-r)/c-(o-r)/(c+f)+(o-a)/f,d=(o-a)/f-(l-a)/(f+p)+(l-o)/p;u*=f,d*=f,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var zf=new k,kf=new k,Wh=new Ru,Xh=new Ru,qh=new Ru,Si=class extends ai{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new k){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(kf.subVectors(s[0],s[1]).add(s[0]),c=kf);let p=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(zf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=zf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(p),d),S=Math.pow(p.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d);S<1e-4&&(S=1),g<1e-4&&(g=S),x<1e-4&&(x=S),Wh.initNonuniformCatmullRom(c.x,p.x,u.x,f.x,g,S,x),Xh.initNonuniformCatmullRom(c.y,p.y,u.y,f.y,g,S,x),qh.initNonuniformCatmullRom(c.z,p.z,u.z,f.z,g,S,x)}else this.curveType==="catmullrom"&&(Wh.initCatmullRom(c.x,p.x,u.x,f.x,this.tension),Xh.initCatmullRom(c.y,p.y,u.y,f.y,this.tension),qh.initCatmullRom(c.z,p.z,u.z,f.z,this.tension));return i.set(Wh.calc(l),Xh.calc(l),qh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Im(n,e){let t=1-n;return t*t*e}function Pm(n,e){return 2*(1-n)*n*e}function Lm(n,e){return n*n*e}function La(n,e,t,i){return Im(n,e)+Pm(n,t)+Lm(n,i)}function Dm(n,e){let t=1-n;return t*t*t*e}function Nm(n,e){let t=1-n;return 3*t*t*n*e}function Um(n,e){return 3*(1-n)*n*n*e}function Fm(n,e){return n*n*n*e}function Da(n,e,t,i,s){return Dm(n,e)+Nm(n,t)+Um(n,i)+Fm(n,s)}var Qa=class extends ai{constructor(e=new me,t=new me,i=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new me){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Da(e,s.x,r.x,a.x,o.x),Da(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jl=class extends ai{constructor(e=new k,t=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new k){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Da(e,s.x,r.x,a.x,o.x),Da(e,s.y,r.y,a.y,o.y),Da(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ja=class extends ai{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hi=class extends ai{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends ai{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(La(e,s.x,r.x,a.x),La(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends ai{constructor(e=new k,t=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new k){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(La(e,s.x,r.x,a.x),La(e,s.y,r.y,a.y),La(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(Gf(o,l.x,c.x,f.x,p.x),Gf(o,l.y,c.y,f.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},ec=Object.freeze({__proto__:null,ArcCurve:Ql,CatmullRomCurve3:Si,CubicBezierCurve:Qa,CubicBezierCurve3:jl,EllipseCurve:Zr,LineCurve:ja,LineCurve3:Hi,QuadraticBezierCurve:eo,QuadraticBezierCurve3:to,SplineCurve:no}),tc=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ec[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new ec[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},tr=class extends tc{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ja(this.currentPoint.clone(),new me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new eo(this.currentPoint.clone(),new me(e,t),new me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Qa(this.currentPoint.clone(),new me(e,t),new me(i,s),new me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new no(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Zr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vn=class extends tr{constructor(e){super(e),this.uuid=gs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new tr().fromJSON(s))}return this}};function Om(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Od(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Gm(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let f=o,p=l;for(let u=t;u<s;u+=t){let d=n[u],g=n[u+1];d<o&&(o=d),g<l&&(l=g),d>f&&(f=d),g>p&&(p=g)}c=Math.max(f-o,p-l),c=c!==0?32767/c:0}return io(r,a,t,o,l,c,0),a}function Od(n,e,t,i,s){let r;if(s===jm(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Vf(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Vf(a/i|0,n[a],n[a+1],r);return r&&Jr(r,r.next)&&(ro(r),r=r.next),r}function nr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Jr(t,t.next)||pn(t.prev,t,t.next)===0)){if(ro(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function io(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Ym(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Hm(n,i,s,r):Bm(n)){e.push(l.i,n.i,c.i),ro(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=zm(nr(n),e),io(n,e,t,i,s,r,2)):a===2&&km(n,e,t,i,s,r):io(nr(n),e,t,i,s,r,1);break}}}function Bm(n){let e=n.prev,t=n,i=n.next;if(pn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,f=Math.min(s,r,a),p=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=f&&g.x<=u&&g.y>=p&&g.y<=d&&Ca(s,o,r,l,a,c,g.x,g.y)&&pn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Hm(n,e,t,i){let s=n.prev,r=n,a=n.next;if(pn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,p=r.y,u=a.y,d=Math.min(o,l,c),g=Math.min(f,p,u),S=Math.max(o,l,c),x=Math.max(f,p,u),h=jh(d,g,e,t,i),M=jh(S,x,e,t,i),T=n.prevZ,_=n.nextZ;for(;T&&T.z>=h&&_&&_.z<=M;){if(T.x>=d&&T.x<=S&&T.y>=g&&T.y<=x&&T!==s&&T!==a&&Ca(o,f,l,p,c,u,T.x,T.y)&&pn(T.prev,T,T.next)>=0||(T=T.prevZ,_.x>=d&&_.x<=S&&_.y>=g&&_.y<=x&&_!==s&&_!==a&&Ca(o,f,l,p,c,u,_.x,_.y)&&pn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;T&&T.z>=h;){if(T.x>=d&&T.x<=S&&T.y>=g&&T.y<=x&&T!==s&&T!==a&&Ca(o,f,l,p,c,u,T.x,T.y)&&pn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;_&&_.z<=M;){if(_.x>=d&&_.x<=S&&_.y>=g&&_.y<=x&&_!==s&&_!==a&&Ca(o,f,l,p,c,u,_.x,_.y)&&pn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function zm(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Jr(i,s)&&Hd(i,t,t.next,s)&&so(i,s)&&so(s,i)&&(e.push(i.i,t.i,s.i),ro(t),ro(t.next),t=n=s),t=t.next}while(t!==n);return nr(t)}function km(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&$m(a,o)){let l=zd(a,o);a=nr(a,a.next),l=nr(l,l.next),io(a,e,t,i,s,r,0),io(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Gm(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Od(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Jm(c))}s.sort(Vm);for(let r=0;r<s.length;r++)t=Wm(s[r],t);return t}function Vm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Wm(n,e){let t=Xm(n,e);if(!t)return e;let i=zd(t,n);return nr(i,i.next),nr(t,t.next)}function Xm(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Jr(n,t))return t;do{if(Jr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>r&&(r=p,a=t.x<t.next.x?t:t.next,p===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Bd(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let p=Math.abs(s-t.y)/(i-t.x);so(t,n)&&(p<f||p===f&&(t.x>a.x||t.x===a.x&&qm(a,t)))&&(a=t,f=p)}t=t.next}while(t!==o);return a}function qm(n,e){return pn(n.prev,n,e.prev)<0&&pn(e.next,n,n.next)<0}function Ym(n,e,t,i){let s=n;do s.z===0&&(s.z=jh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Zm(s)}function Zm(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function jh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Jm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Bd(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Ca(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Bd(n,e,t,i,s,r,a,o)}function $m(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Km(n,e)&&(so(n,e)&&so(e,n)&&Qm(n,e)&&(pn(n.prev,n,e.prev)||pn(n,e.prev,e))||Jr(n,e)&&pn(n.prev,n,n.next)>0&&pn(e.prev,e,e.next)>0)}function pn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Jr(n,e){return n.x===e.x&&n.y===e.y}function Hd(n,e,t,i){let s=Rl(pn(n,e,t)),r=Rl(pn(n,e,i)),a=Rl(pn(t,i,n)),o=Rl(pn(t,i,e));return!!(s!==r&&a!==o||s===0&&Al(n,t,e)||r===0&&Al(n,i,e)||a===0&&Al(t,n,i)||o===0&&Al(t,e,i))}function Al(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Rl(n){return n>0?1:n<0?-1:0}function Km(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Hd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function so(n,e){return pn(n.prev,n,n.next)<0?pn(n,e,n.next)>=0&&pn(n,n.prev,e)>=0:pn(n,e,n.prev)<0||pn(n,n.next,e)<0}function Qm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function zd(n,e){let t=eu(n.i,n.x,n.y),i=eu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Vf(n,e,t,i){let s=eu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ro(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function eu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jm(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var tu=class{static triangulate(e,t,i=2){return Om(e,t,i)}},Ks=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Wf(e),Xf(i,e);let a=e.length;t.forEach(Wf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Xf(i,t[l]);let o=tu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Wf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Xf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Jn=class n extends It{constructor(e=new Vn([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new at(s,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,h=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:e0,T,_=!1,v,b,m,E;if(h){T=h.getSpacedPoints(f),_=!0,u=!1;let ce=h.isCatmullRomCurve3?h.closed:!1;v=h.computeFrenetFrames(f,ce),b=new k,m=new k,E=new k}u||(x=0,d=0,g=0,S=0);let D=o.extractPoints(c),C=D.shape,U=D.holes;!Ks.isClockWise(C)&&(C=C.reverse());for(let ce=0,Se=U.length;ce<Se;ce++){let Re=U[ce];Ks.isClockWise(Re)&&(U[ce]=Re.reverse())}function H(ce){let Re=10000000000000001e-36,Ye=ce[0];for(let Ne=1;Ne<=ce.length;Ne++){let rt=Ne%ce.length,Je=ce[rt],St=Je.x-Ye.x,Pt=Je.y-Ye.y,Gt=St*St+Pt*Pt,$=Math.max(Math.abs(Je.x),Math.abs(Je.y),Math.abs(Ye.x),Math.abs(Ye.y)),vn=Re*$*$;if(Gt<=vn){ce.splice(rt,1),Ne--;continue}Ye=Je}}H(C),U.forEach(H);let P=U.length,B=C;for(let ce=0;ce<P;ce++){let Se=U[ce];C=C.concat(Se)}function Z(ce,Se,Re){return Se||pt("ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(Se,Re)}let J=C.length;function ie(ce,Se,Re){let Ye,Ne,rt,Je=ce.x-Se.x,St=ce.y-Se.y,Pt=Re.x-ce.x,Gt=Re.y-ce.y,$=Je*Je+St*St,vn=Je*Gt-St*Pt;if(Math.abs(vn)>Number.EPSILON){let wt=Math.sqrt($),Jt=Math.sqrt(Pt*Pt+Gt*Gt),Ce=Se.x-St/wt,nn=Se.y+Je/wt,Ge=Re.x-Gt/Jt,We=Re.y+Pt/Jt,I=((Ge-Ce)*Gt-(We-nn)*Pt)/(Je*Gt-St*Pt);Ye=Ce+Je*I-ce.x,Ne=nn+St*I-ce.y;let A=Ye*Ye+Ne*Ne;if(A<=2)return new me(Ye,Ne);rt=Math.sqrt(A/2)}else{let wt=!1;Je>Number.EPSILON?Pt>Number.EPSILON&&(wt=!0):Je<-Number.EPSILON?Pt<-Number.EPSILON&&(wt=!0):Math.sign(St)===Math.sign(Gt)&&(wt=!0),wt?(Ye=-St,Ne=Je,rt=Math.sqrt($)):(Ye=Je,Ne=St,rt=Math.sqrt($/2))}return new me(Ye/rt,Ne/rt)}let V=[];for(let ce=0,Se=B.length,Re=Se-1,Ye=ce+1;ce<Se;ce++,Re++,Ye++)Re===Se&&(Re=0),Ye===Se&&(Ye=0),V[ce]=ie(B[ce],B[Re],B[Ye]);let te=[],re,oe=V.concat();for(let ce=0,Se=P;ce<Se;ce++){let Re=U[ce];re=[];for(let Ye=0,Ne=Re.length,rt=Ne-1,Je=Ye+1;Ye<Ne;Ye++,rt++,Je++)rt===Ne&&(rt=0),Je===Ne&&(Je=0),re[Ye]=ie(Re[Ye],Re[rt],Re[Je]);te.push(re),oe=oe.concat(re)}let Ee;if(x===0)Ee=Ks.triangulateShape(B,U);else{let ce=[],Se=[];for(let Re=0;Re<x;Re++){let Ye=Re/x,Ne=d*Math.cos(Ye*Math.PI/2),rt=g*Math.sin(Ye*Math.PI/2)+S;for(let Je=0,St=B.length;Je<St;Je++){let Pt=Z(B[Je],V[Je],rt);et(Pt.x,Pt.y,-Ne),Ye===0&&ce.push(Pt)}for(let Je=0,St=P;Je<St;Je++){let Pt=U[Je];re=te[Je];let Gt=[];for(let $=0,vn=Pt.length;$<vn;$++){let wt=Z(Pt[$],re[$],rt);et(wt.x,wt.y,-Ne),Ye===0&&Gt.push(wt)}Ye===0&&Se.push(Gt)}}Ee=Ks.triangulateShape(ce,Se)}let Q=Ee.length,ve=g+S;for(let ce=0;ce<J;ce++){let Se=u?Z(C[ce],oe[ce],ve):C[ce];_?(m.copy(v.normals[0]).multiplyScalar(Se.x),b.copy(v.binormals[0]).multiplyScalar(Se.y),E.copy(T[0]).add(m).add(b),et(E.x,E.y,E.z)):et(Se.x,Se.y,0)}for(let ce=1;ce<=f;ce++)for(let Se=0;Se<J;Se++){let Re=u?Z(C[Se],oe[Se],ve):C[Se];_?(m.copy(v.normals[ce]).multiplyScalar(Re.x),b.copy(v.binormals[ce]).multiplyScalar(Re.y),E.copy(T[ce]).add(m).add(b),et(E.x,E.y,E.z)):et(Re.x,Re.y,p/f*ce)}for(let ce=x-1;ce>=0;ce--){let Se=ce/x,Re=d*Math.cos(Se*Math.PI/2),Ye=g*Math.sin(Se*Math.PI/2)+S;for(let Ne=0,rt=B.length;Ne<rt;Ne++){let Je=Z(B[Ne],V[Ne],Ye);et(Je.x,Je.y,p+Re)}for(let Ne=0,rt=U.length;Ne<rt;Ne++){let Je=U[Ne];re=te[Ne];for(let St=0,Pt=Je.length;St<Pt;St++){let Gt=Z(Je[St],re[St],Ye);_?et(Gt.x,Gt.y+T[f-1].y,T[f-1].x+Re):et(Gt.x,Gt.y,p+Re)}}}Ae(),qe();function Ae(){let ce=s.length/3;if(u){let Se=0,Re=J*Se;for(let Ye=0;Ye<Q;Ye++){let Ne=Ee[Ye];kt(Ne[2]+Re,Ne[1]+Re,Ne[0]+Re)}Se=f+x*2,Re=J*Se;for(let Ye=0;Ye<Q;Ye++){let Ne=Ee[Ye];kt(Ne[0]+Re,Ne[1]+Re,Ne[2]+Re)}}else{for(let Se=0;Se<Q;Se++){let Re=Ee[Se];kt(Re[2],Re[1],Re[0])}for(let Se=0;Se<Q;Se++){let Re=Ee[Se];kt(Re[0]+J*f,Re[1]+J*f,Re[2]+J*f)}}i.addGroup(ce,s.length/3-ce,0)}function qe(){let ce=s.length/3,Se=0;De(B,Se),Se+=B.length;for(let Re=0,Ye=U.length;Re<Ye;Re++){let Ne=U[Re];De(Ne,Se),Se+=Ne.length}i.addGroup(ce,s.length/3-ce,1)}function De(ce,Se){let Re=ce.length;for(;--Re>=0;){let Ye=Re,Ne=Re-1;Ne<0&&(Ne=ce.length-1);for(let rt=0,Je=f+x*2;rt<Je;rt++){let St=J*rt,Pt=J*(rt+1),Gt=Se+Ye+St,$=Se+Ne+St,vn=Se+Ne+Pt,wt=Se+Ye+Pt;ge(Gt,$,vn,wt)}}}function et(ce,Se,Re){l.push(ce),l.push(Se),l.push(Re)}function kt(ce,Se,Re){_e(ce),_e(Se),_e(Re);let Ye=s.length/3,Ne=M.generateTopUV(i,s,Ye-3,Ye-2,Ye-1);xt(Ne[0]),xt(Ne[1]),xt(Ne[2])}function ge(ce,Se,Re,Ye){_e(ce),_e(Se),_e(Ye),_e(Se),_e(Re),_e(Ye);let Ne=s.length/3,rt=M.generateSideWallUV(i,s,Ne-6,Ne-3,Ne-2,Ne-1);xt(rt[0]),xt(rt[1]),xt(rt[3]),xt(rt[1]),xt(rt[2]),xt(rt[3])}function _e(ce){s.push(l[ce*3+0]),s.push(l[ce*3+1]),s.push(l[ce*3+2])}function xt(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return t0(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ec[s.type]().fromJSON(s)),new n(i,e.options)}},e0={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],f=e[s*3+1];return[new me(r,a),new me(o,l),new me(c,f)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],f=e[i*3+1],p=e[i*3+2],u=e[s*3],d=e[s*3+1],g=e[s*3+2],S=e[r*3],x=e[r*3+1],h=e[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-p),new me(u,1-g),new me(S,1-h)]:[new me(o,1-l),new me(f,1-p),new me(d,1-g),new me(x,1-h)]}};function t0(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ao=class n extends Ka{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ir=class n extends It{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=At(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],f=1/t,p=new k,u=new me,d=new k,g=new k,S=new k,x=0,h=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:x=e[M+1].x-e[M].x,h=e[M+1].y-e[M].y,d.x=h*1,d.y=-x,d.z=h*0,S.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:x=e[M+1].x-e[M].x,h=e[M+1].y-e[M].y,d.x=h*1,d.y=-x,d.z=h*0,g.copy(d),d.x+=S.x,d.y+=S.y,d.z+=S.z,d.normalize(),l.push(d.x,d.y,d.z),S.copy(g)}for(let M=0;M<=t;M++){let T=i+M*f*s,_=Math.sin(T),v=Math.cos(T);for(let b=0;b<=e.length-1;b++){p.x=e[b].x*_,p.y=e[b].y,p.z=e[b].x*v,a.push(p.x,p.y,p.z),u.x=M/t,u.y=b/(e.length-1),o.push(u.x,u.y);let m=l[3*b+0]*_,E=l[3*b+1],D=l[3*b+0]*v;c.push(m,E,D)}}for(let M=0;M<t;M++)for(let T=0;T<e.length-1;T++){let _=T+M*e.length,v=_,b=_+e.length,m=_+e.length+1,E=_+1;r.push(v,b,E),r.push(m,E,b)}this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("uv",new at(o,2)),this.setAttribute("normal",new at(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},sr=class n extends Ka{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Yt=class n extends It{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,p=e/o,u=t/l,d=[],g=[],S=[],x=[];for(let h=0;h<f;h++){let M=h*u-a;for(let T=0;T<c;T++){let _=T*p-r;g.push(_,-M,0),S.push(0,0,1),x.push(T/o),x.push(1-h/l)}}for(let h=0;h<l;h++)for(let M=0;M<o;M++){let T=M+c*h,_=M+c*(h+1),v=M+1+c*(h+1),b=M+1+c*h;d.push(T,_,b),d.push(_,v,b)}this.setIndex(d),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(S,3)),this.setAttribute("uv",new at(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},bi=class n extends It{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],f=[],p=e,u=(t-e)/s,d=new k,g=new me;for(let S=0;S<=s;S++){for(let x=0;x<=i;x++){let h=r+x/i*a;d.x=p*Math.cos(h),d.y=p*Math.sin(h),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,f.push(g.x,g.y)}p+=u}for(let S=0;S<s;S++){let x=S*(i+1);for(let h=0;h<i;h++){let M=h+x,T=M,_=M+i+1,v=M+i+2,b=M+1;o.push(T,_,b),o.push(_,v,b)}}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Fn=class n extends It{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,f=[],p=new k,u=new k,d=[],g=[],S=[],x=[];for(let h=0;h<=i;h++){let M=[],T=h/i,_=a+T*o,v=e*Math.cos(_),b=Math.sqrt(e*e-v*v),m=0;h===0&&a===0?m=.5/t:h===i&&l===Math.PI&&(m=-.5/t);for(let E=0;E<=t;E++){let D=E/t,C=s+D*r;p.x=-b*Math.cos(C),p.y=v,p.z=b*Math.sin(C),g.push(p.x,p.y,p.z),u.copy(p).normalize(),S.push(u.x,u.y,u.z),x.push(D+m,1-T),M.push(c++)}f.push(M)}for(let h=0;h<i;h++)for(let M=0;M<t;M++){let T=f[h][M+1],_=f[h][M],v=f[h+1][M],b=f[h+1][M+1];(h!==0||a>0)&&d.push(T,_,b),(h!==i-1||l<Math.PI)&&d.push(_,v,b)}this.setIndex(d),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(S,3)),this.setAttribute("uv",new at(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Pn=class n extends It{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],p=[],u=new k,d=new k,g=new k;for(let S=0;S<=i;S++){let x=a+S/i*o;for(let h=0;h<=s;h++){let M=h/s*r;d.x=(e+t*Math.cos(x))*Math.cos(M),d.y=(e+t*Math.cos(x))*Math.sin(M),d.z=t*Math.sin(x),c.push(d.x,d.y,d.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),g.subVectors(d,u).normalize(),f.push(g.x,g.y,g.z),p.push(h/s),p.push(S/i)}}for(let S=1;S<=i;S++)for(let x=1;x<=s;x++){let h=(s+1)*S+x-1,M=(s+1)*(S-1)+x-1,T=(s+1)*(S-1)+x,_=(s+1)*S+x;l.push(h,M,_),l.push(M,T,_)}this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var $n=class n extends It{constructor(e=new to(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,l=new k,c=new me,f=new k,p=[],u=[],d=[],g=[];S(),this.setIndex(g),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(d,2));function S(){for(let T=0;T<t;T++)x(T);x(r===!1?t:0),M(),h()}function x(T){f=e.getPointAt(T/t,f);let _=a.normals[T],v=a.binormals[T];for(let b=0;b<=s;b++){let m=b/s*Math.PI*2,E=Math.sin(m),D=-Math.cos(m);l.x=D*_.x+E*v.x,l.y=D*_.y+E*v.y,l.z=D*_.z+E*v.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=f.x+i*l.x,o.y=f.y+i*l.y,o.z=f.z+i*l.z,p.push(o.x,o.y,o.z)}}function h(){for(let T=1;T<=t;T++)for(let _=1;_<=s;_++){let v=(s+1)*(T-1)+(_-1),b=(s+1)*T+(_-1),m=(s+1)*T+_,E=(s+1)*(T-1)+_;g.push(v,b,E),g.push(b,m,E)}}function M(){for(let T=0;T<=t;T++)for(let _=0;_<=s;_++)c.x=T/t,c.y=_/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new ec[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ur(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(qf(s))s.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(qf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Wn(n){let e={};for(let t=0;t<n.length;t++){let i=ur(n[t]);for(let s in i)e[s]=i[s]}return e}function qf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function n0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Cu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var xs={clone:ur,merge:Wn},i0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i0,this.fragmentShader=s0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=n0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[i].value=new me().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new jt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new yt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Wt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},$r=class extends en{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fn=class extends Mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jc,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var nc=class extends Mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ic=class extends Mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Lr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Cl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ts=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sc=class extends Ts{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jh,endingEnd:Jh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $h:r=e,o=2*t-i;break;case Kh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $h:a=e,l=2*i-t;break;case Kh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),S=g*g,x=S*g,h=-u*x+2*u*S-u*g,M=(1+u)*x+(-1.5-2*u)*S+(-.5+u)*g+1,T=(-1-d)*x+(1.5+d)*S+.5*g,_=d*x-d*S;for(let v=0;v!==o;++v)r[v]=h*a[f+v]+M*a[c+v]+T*a[l+v]+_*a[p+v];return r}},rc=class extends Ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-t)/(s-t),p=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*p+a[l+u]*f;return r}},ac=class extends Ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},oc=class extends Ts{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.inTangents,p=this.outTangents;if(!f||!p){let g=(i-t)/(s-t),S=1-g;for(let x=0;x!==o;++x)r[x]=a[c+x]*S+a[l+x]*g;return r}let u=o*2,d=e-1;for(let g=0;g!==o;++g){let S=a[c+g],x=a[l+g],h=d*u+g*2,M=p[h],T=p[h+1],_=e*u+g*2,v=f[_],b=f[_+1],m=a0(i,t,M,v,s);r[g]=kd(m,S,T,b,x)}return r}};function kd(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function r0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function a0(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=kd(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=r0(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var oi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Lr(t,this.TimeBufferType),this.values=Lr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Lr(e.times,Array),values:Lr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Cl(e.settings)&&(i.settings={inTangents:Lr(e.settings.inTangents,Array),outTangents:Lr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new oc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Na:t=this.InterpolantFactoryMethodDiscrete;break;case Vl:t=this.InterpolantFactoryMethodLinear;break;case Dl:t=this.InterpolantFactoryMethodSmooth;break;case Zh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ft("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Na;case this.InterpolantFactoryMethodLinear:return Vl;case this.InterpolantFactoryMethodSmooth:return Dl;case this.InterpolantFactoryMethodBezier:return Zh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Cl(this.settings)&&(Yf(this.settings.inTangents,e),Yf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Cl(this.settings)&&(Zf(this.settings.inTangents,e),Zf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(pt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){pt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){pt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Zp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){pt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Dl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*i,u=p-i,d=p+i;for(let g=0;g!==i;++g){let S=t[p+g];if(S!==t[u+g]||S!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[p+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Cl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Zf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Vl;var ws=class extends oi{constructor(e,t,i){super(e,t,i)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Na;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends oi{constructor(e,t,i,s){super(e,t,i,s)}};lc.prototype.ValueTypeName="color";var cc=class extends oi{constructor(e,t,i,s){super(e,t,i,s)}};cc.prototype.ValueTypeName="number";var hc=class extends Ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let f=c+o;c!==f;c+=4)Gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},oo=class extends oi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new hc(this.times,this.values,this.getValueSize(),e)}};oo.prototype.ValueTypeName="quaternion";oo.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends oi{constructor(e,t,i){super(e,t,i)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Na;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends oi{constructor(e,t,i,s){super(e,t,i,s)}};uc.prototype.ValueTypeName="vector";var fc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return c.push(f,p),this},this.removeHandler=function(f){let p=c.indexOf(f);return p!==-1&&c.splice(p,2),this},this.getHandler=function(f){for(let p=0,u=c.length;p<u;p+=2){let d=c[p],g=c[p+1];if(d.global&&(d.lastIndex=0),d.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gd=new fc,dc=class{constructor(e){this.manager=e!==void 0?e:Gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=class extends Un{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Rs=class extends Kr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Yh=new Wt,Jf=new k,$f=new k,lo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Jf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jf),$f.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($f),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Yh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Yh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Or||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Yh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Il=new k,Pl=new Gn,Ii=new k,co=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Il,Pl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Pl,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Il,Pl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Pl,Ii.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ss=new k,Kf=new me,Qf=new me,En=class extends co{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(Ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,Kf,Qf),t.subVectors(Qf,Kf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ia*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var nu=class extends lo{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0}},ei=class extends Kr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new nu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},rr=class extends co{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},iu=class extends lo{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fs=class extends Kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new iu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Dr=-90,Nr=1,Qr=class extends Un{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(Dr,Nr,e,t);s.layers=this.layers,this.add(s);let r=new En(Dr,Nr,e,t);r.layers=this.layers,this.add(r);let a=new En(Dr,Nr,e,t);a.layers=this.layers,this.add(a);let o=new En(Dr,Nr,e,t);o.layers=this.layers,this.add(o);let l=new En(Dr,Nr,e,t);l.layers=this.layers,this.add(l);let c=new En(Dr,Nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Or)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(p,u,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},pc=class extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ho=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=o0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function o0(){this._document.hidden===!1&&this.reset()}var Iu="\\[\\]\\.:\\/",l0=new RegExp("["+Iu+"]","g"),Pu="[^"+Iu+"]",c0="[^"+Iu.replace("\\.","")+"]",h0=/((?:WC+[\/:])*)/.source.replace("WC",Pu),u0=/(WCOD+)?/.source.replace("WCOD",c0),f0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pu),d0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pu),p0=new RegExp("^"+h0+u0+f0+d0+"$"),m0=["material","materials","bones","map"],Ll=["__proto__","constructor","prototype"],su=class{constructor(e,t,i){let s=i||rn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},rn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(l0,"")}static parseTrackName(e){let t=p0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);m0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ll.includes(i)||Ll.includes(t.objectIndex)||Ll.includes(s)||Ll.includes(r)){pt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;pt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){pt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=su;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qy=new Float32Array(1);var ru=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Lu(n,e,t,i){let s=g0(i);switch(t){case _u:return n*e;case vc:return n*e/s.components*s.byteLength;case yc:return n*e/s.components*s.byteLength;case Ps:return n*e*2/s.components*s.byteLength;case Mc:return n*e*2/s.components*s.byteLength;case vu:return n*e*3/s.components*s.byteLength;case Ti:return n*e*4/s.components*s.byteLength;case Sc:return n*e*4/s.components*s.byteLength;case yo:case Mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case So:case bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ec:case wc:return Math.max(n,16)*Math.max(e,8)/4;case bc:case Tc:return Math.max(n,8)*Math.max(e,8)/2;case Ac:case Rc:case Ic:case Pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Cc:case Eo:case Lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case zc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case kc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case qc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Yc:case Zc:case Jc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case $c:case Kc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case To:case Qc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function g0(n){switch(n){case ti:case pu:return{byteLength:1,components:1};case ta:case mu:case Sn:return{byteLength:2,components:1};case xc:case _c:return{byteLength:2,components:4};case Ei:case gc:case Kn:return{byteLength:4,components:1};case gu:case xu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hp(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function M0(n){let e=new WeakMap;function t(l,c){let f=l.array,p=l.usage,u=f.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,f,p),l.onUploadCallback();let g;if(f instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=n.HALF_FLOAT;else if(f instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=n.SHORT;else if(f instanceof Uint32Array)g=n.UNSIGNED_INT;else if(f instanceof Int32Array)g=n.INT;else if(f instanceof Int8Array)g=n.BYTE;else if(f instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,f){let p=c.array,u=c.updateRanges;if(n.bindBuffer(f,l),u.length===0)n.bufferSubData(f,0,p);else{u.sort(s);let d=0;for(let g=1;g<u.length;g++){let S=u[d],x=u[g];x.start<=S.start+S.count+1?S.count=Math.max(S.count,x.start+x.count-S.start):(++d,u[d]=x)}u.length=d+1;for(let g=0,S=u.length;g<S;g++){let x=u[g];n.bufferSubData(f,x.start*p.BYTES_PER_ELEMENT,p,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var S0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b0=`#ifdef USE_ALPHAHASH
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
#endif`,E0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R0=`#ifdef USE_AOMAP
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
#endif`,C0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I0=`#ifdef USE_BATCHING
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
#endif`,P0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,U0=`#ifdef USE_IRIDESCENCE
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
#endif`,F0=`#ifdef USE_BUMPMAP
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,X0=`#define PI 3.141592653589793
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
} // validated`,q0=`vec3 transformedNormal = objectNormal;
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
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j0=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lg=`#ifdef USE_GRADIENTMAP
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
}`,cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dg=`#ifdef USE_ANISOTROPY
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
#endif`,pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_g=`PhysicalMaterial material;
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
#endif`,vg=`uniform sampler2D dfgLUT;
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
}`,yg=`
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
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pg=`#if defined( USE_POINTS_UV )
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
#endif`,Lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ug=`#if defined( USE_MORPHCOLORS )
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
#endif`,Fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`#ifdef USE_MORPHTARGETS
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
#endif`,Bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wg=`#ifdef USE_NORMALMAP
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
#endif`,Xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ex=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ax=`float getShadowMask() {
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
}`,ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lx=`#ifdef USE_SKINNING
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
#endif`,cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hx=`#ifdef USE_SKINNING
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
#endif`,ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,px=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#ifdef USE_TRANSMISSION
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sx=`uniform sampler2D t2D;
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`uniform float backgroundBlurriness;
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`#include <common>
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
}`,Rx=`#if DEPTH_PACKING == 3200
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
}`,Cx=`#define DISTANCE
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
}`,Ix=`#define DISTANCE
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`uniform float scale;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Ux=`#include <common>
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Ox=`#define LAMBERT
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
}`,Bx=`#define LAMBERT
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
}`,Hx=`#define MATCAP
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
}`,zx=`#define MATCAP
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
}`,kx=`#define NORMAL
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
}`,Gx=`#define NORMAL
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
}`,Vx=`#define PHONG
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
}`,Wx=`#define PHONG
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
}`,Xx=`#define STANDARD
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
}`,qx=`#define STANDARD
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
}`,Yx=`#define TOON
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
}`,Zx=`#define TOON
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
}`,Jx=`uniform float size;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Kx=`#include <common>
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
}`,Qx=`uniform vec3 color;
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
}`,jx=`uniform float rotation;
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
}`,e_=`uniform vec3 diffuse;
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
}`,Rt={alphahash_fragment:S0,alphahash_pars_fragment:b0,alphamap_fragment:E0,alphamap_pars_fragment:T0,alphatest_fragment:w0,alphatest_pars_fragment:A0,aomap_fragment:R0,aomap_pars_fragment:C0,batching_pars_vertex:I0,batching_vertex:P0,begin_vertex:L0,beginnormal_vertex:D0,bsdfs:N0,iridescence_fragment:U0,bumpmap_pars_fragment:F0,clipping_planes_fragment:O0,clipping_planes_pars_fragment:B0,clipping_planes_pars_vertex:H0,clipping_planes_vertex:z0,color_fragment:k0,color_pars_fragment:G0,color_pars_vertex:V0,color_vertex:W0,common:X0,defaultnormal_vertex:q0,displacementmap_pars_vertex:Y0,displacementmap_vertex:Z0,emissivemap_fragment:J0,emissivemap_pars_fragment:$0,colorspace_fragment:K0,colorspace_pars_fragment:Q0,envmap_fragment:j0,envmap_common_pars_fragment:eg,envmap_pars_fragment:tg,envmap_pars_vertex:ng,envmap_physical_pars_fragment:dg,envmap_vertex:ig,fog_vertex:sg,fog_pars_vertex:rg,fog_fragment:ag,fog_pars_fragment:og,gradientmap_pars_fragment:lg,lightmap_pars_fragment:cg,lights_lambert_fragment:hg,lights_lambert_pars_fragment:ug,lights_pars_begin:fg,lights_toon_fragment:pg,lights_toon_pars_fragment:mg,lights_phong_fragment:gg,lights_phong_pars_fragment:xg,lights_physical_fragment:_g,lights_physical_pars_fragment:vg,lights_fragment_begin:yg,lights_fragment_maps:Mg,lights_fragment_end:Sg,lightprobes_pars_fragment:bg,logdepthbuf_fragment:Eg,logdepthbuf_pars_fragment:Tg,logdepthbuf_pars_vertex:wg,logdepthbuf_vertex:Ag,map_fragment:Rg,map_pars_fragment:Cg,map_particle_fragment:Ig,map_particle_pars_fragment:Pg,metalnessmap_fragment:Lg,metalnessmap_pars_fragment:Dg,morphinstance_vertex:Ng,morphcolor_vertex:Ug,morphnormal_vertex:Fg,morphtarget_pars_vertex:Og,morphtarget_vertex:Bg,normal_fragment_begin:Hg,normal_fragment_maps:zg,normal_pars_fragment:kg,normal_pars_vertex:Gg,normal_vertex:Vg,normalmap_pars_fragment:Wg,clearcoat_normal_fragment_begin:Xg,clearcoat_normal_fragment_maps:qg,clearcoat_pars_fragment:Yg,iridescence_pars_fragment:Zg,opaque_fragment:Jg,packing:$g,premultiplied_alpha_fragment:Kg,project_vertex:Qg,dithering_fragment:jg,dithering_pars_fragment:ex,roughnessmap_fragment:tx,roughnessmap_pars_fragment:nx,shadowmap_pars_fragment:ix,shadowmap_pars_vertex:sx,shadowmap_vertex:rx,shadowmask_pars_fragment:ax,skinbase_vertex:ox,skinning_pars_vertex:lx,skinning_vertex:cx,skinnormal_vertex:hx,specularmap_fragment:ux,specularmap_pars_fragment:fx,tonemapping_fragment:dx,tonemapping_pars_fragment:px,transmission_fragment:mx,transmission_pars_fragment:gx,uv_pars_fragment:xx,uv_pars_vertex:_x,uv_vertex:vx,worldpos_vertex:yx,background_vert:Mx,background_frag:Sx,backgroundCube_vert:bx,backgroundCube_frag:Ex,cube_vert:Tx,cube_frag:wx,depth_vert:Ax,depth_frag:Rx,distance_vert:Cx,distance_frag:Ix,equirect_vert:Px,equirect_frag:Lx,linedashed_vert:Dx,linedashed_frag:Nx,meshbasic_vert:Ux,meshbasic_frag:Fx,meshlambert_vert:Ox,meshlambert_frag:Bx,meshmatcap_vert:Hx,meshmatcap_frag:zx,meshnormal_vert:kx,meshnormal_frag:Gx,meshphong_vert:Vx,meshphong_frag:Wx,meshphysical_vert:Xx,meshphysical_frag:qx,meshtoon_vert:Yx,meshtoon_frag:Zx,points_vert:Jx,points_frag:$x,shadow_vert:Kx,shadow_frag:Qx,sprite_vert:jx,sprite_frag:e_},Co=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Za(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wn(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:ds});r.uniforms.tEquirect.value=t;let a=new Ze(s,r),o=t.minFilter;return t.minFilter===cr&&(t.minFilter=Zn),new Qr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},sh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Qr(1,10,null),this._boxMesh=new Ze(new wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ps||e.mapping===Is?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rh(n,e,t){return new Co(n,{minFilter:cr,generateMipmaps:e,type:Sn,colorSpace:Ua,depthBuffer:t})}function sa(n,e,t){return new en({name:n,uniforms:e,vertexShader:Rt.cube_vert,fragmentShader:t,side:Ln,blending:ds,depthTest:!1,depthWrite:!1})}function Vd(n){return sa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wd(n){return sa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var t_=256,Xd=256,n_=512,Uu=class{constructor(e){this._cubeMapGenerator=new sh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(wo(6/r),16),t_),o=Math.min(2*a,Xd),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=rh(a,!1,!1),i.texture.minFilter=Zn);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=i_());let u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(p.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ps||e.mapping===Is?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(wo(s),Xd),n_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function i_(){return sa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Xe={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},Vi={basic:{uniforms:Wn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:Rt.meshbasic_vert,fragmentShader:Rt.meshbasic_frag},lambert:{uniforms:Wn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:Rt.meshlambert_vert,fragmentShader:Rt.meshlambert_frag},phong:{uniforms:Wn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphong_vert,fragmentShader:Rt.meshphong_frag},standard:{uniforms:Wn([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag},toon:{uniforms:Wn([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Rt.meshtoon_vert,fragmentShader:Rt.meshtoon_frag},matcap:{uniforms:Wn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:Rt.meshmatcap_vert,fragmentShader:Rt.meshmatcap_frag},points:{uniforms:Wn([Xe.points,Xe.fog]),vertexShader:Rt.points_vert,fragmentShader:Rt.points_frag},dashed:{uniforms:Wn([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rt.linedashed_vert,fragmentShader:Rt.linedashed_frag},depth:{uniforms:Wn([Xe.common,Xe.displacementmap]),vertexShader:Rt.depth_vert,fragmentShader:Rt.depth_frag},normal:{uniforms:Wn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:Rt.meshnormal_vert,fragmentShader:Rt.meshnormal_frag},sprite:{uniforms:Wn([Xe.sprite,Xe.fog]),vertexShader:Rt.sprite_vert,fragmentShader:Rt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rt.background_vert,fragmentShader:Rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:Rt.backgroundCube_vert,fragmentShader:Rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rt.cube_vert,fragmentShader:Rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rt.equirect_vert,fragmentShader:Rt.equirect_frag},distance:{uniforms:Wn([Xe.common,Xe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rt.distance_vert,fragmentShader:Rt.distance_frag},shadow:{uniforms:Wn([Xe.lights,Xe.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Rt.shadow_vert,fragmentShader:Rt.shadow_frag}};Vi.physical={uniforms:Wn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag};var nh={r:0,b:0,g:0},s_=new Wt,up=new yt;up.set(-1,0,0,0,1,0,0,0,1);function r_(n,e,t,i,s,r){let a=new Oe(0),o=s===!0?0:1,l,c,f=null,p=0,u=null,d=new WeakMap,g=null;function S(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let m=b.mapping;(m===ps||m===Is||m===_o||m===vo)&&v.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=x(v):b=e.get(b)}return b}function x(v){let b=v.background,m=d.get(v);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},d.set(v,m));let E=v.backgroundBlurriness;if(m.texture!==b||m.version!==b.pmremVersion||m.blurriness!==E){let D=b.image;if(!(D&&(b.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;g===null&&(g=new Uu(n)),m.renderTarget=g.fromTexture(b,E,m.renderTarget),m.texture!==b&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),b.addEventListener("dispose",m.onTextureDispose),m.texture=b),m.version=b.pmremVersion,m.blurriness=E}return m.renderTarget.texture}function h(v){let b=!1,m=S(v);m===null?T(a,o):m&&m.isColor&&(T(m,1),b=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(v,b){let m=S(b);m&&m.isCubeTexture?(c===void 0&&(c=new Ze(new wn(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:ur(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(s_.makeRotationFromEuler(b.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(up),c.material.toneMapped=Ct.getTransfer(m.colorSpace)!==Xt,(f!==m||p!==m.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=m,p=m.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Ze(new Yt(2,2),new en({name:"BackgroundMaterial",uniforms:ur(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ct.getTransfer(m.colorSpace)!==Xt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(f!==m||p!==m.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=m,p=m.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function T(v,b){v.getRGB(nh,Cu(n)),t.buffers.color.setClear(nh.r,nh.g,nh.b,b,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,T(a,o)},render:h,addToRenderList:M,dispose:_}}function a_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(U,O,H,P,B){let Z=!1,J=p(U,P,H,O);r!==J&&(r=J,c(r.object)),Z=d(U,P,H,B),Z&&g(U,P,H,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,_(U,O,H,P),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function f(U){return n.deleteVertexArray(U)}function p(U,O,H,P){let B=P.wireframe===!0,Z=i[O.id];Z===void 0&&(Z={},i[O.id]=Z);let J=U.isInstancedMesh===!0?U.id:0,ie=Z[J];ie===void 0&&(ie={},Z[J]=ie);let V=ie[H.id];V===void 0&&(V={},ie[H.id]=V);let te=V[B];return te===void 0&&(te=u(l()),V[B]=te),te}function u(U){let O=[],H=[],P=[];for(let B=0;B<t;B++)O[B]=0,H[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:H,attributeDivisors:P,object:U,attributes:{},index:null}}function d(U,O,H,P){let B=r.attributes,Z=O.attributes,J=0,ie=H.getAttributes();for(let V in ie)if(ie[V].location>=0){let re=B[V],oe=Z[V];if(oe===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(oe=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(oe=U.instanceColor)),re===void 0||re.attribute!==oe||oe&&re.data!==oe.data)return!0;J++}return r.attributesNum!==J||r.index!==P}function g(U,O,H,P){let B={},Z=O.attributes,J=0,ie=H.getAttributes();for(let V in ie)if(ie[V].location>=0){let re=Z[V];re===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(re=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(re=U.instanceColor));let oe={};oe.attribute=re,re&&re.data&&(oe.data=re.data),B[V]=oe,J++}r.attributes=B,r.attributesNum=J,r.index=P}function S(){let U=r.newAttributes;for(let O=0,H=U.length;O<H;O++)U[O]=0}function x(U){h(U,0)}function h(U,O){let H=r.newAttributes,P=r.enabledAttributes,B=r.attributeDivisors;H[U]=1,P[U]===0&&(n.enableVertexAttribArray(U),P[U]=1),B[U]!==O&&(n.vertexAttribDivisor(U,O),B[U]=O)}function M(){let U=r.newAttributes,O=r.enabledAttributes;for(let H=0,P=O.length;H<P;H++)O[H]!==U[H]&&(n.disableVertexAttribArray(H),O[H]=0)}function T(U,O,H,P,B,Z,J){J===!0?n.vertexAttribIPointer(U,O,H,B,Z):n.vertexAttribPointer(U,O,H,P,B,Z)}function _(U,O,H,P){S();let B=P.attributes,Z=H.getAttributes(),J=O.defaultAttributeValues;for(let ie in Z){let V=Z[ie];if(V.location>=0){let te=B[ie];if(te===void 0&&(ie==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),ie==="instanceColor"&&U.instanceColor&&(te=U.instanceColor)),te!==void 0){let re=te.normalized,oe=te.itemSize,Ee=e.get(te);if(Ee===void 0)continue;let Q=Ee.buffer,ve=Ee.type,Ae=Ee.bytesPerElement,qe=ve===n.INT||ve===n.UNSIGNED_INT||te.gpuType===gc;if(te.isInterleavedBufferAttribute){let De=te.data,et=De.isInterleavedBuffer===!0?De.stride:De.itemSize,kt=te.offset;if(De.isInstancedInterleavedBuffer||De.isInstancedBufferAttribute){for(let ge=0;ge<V.locationSize;ge++)h(V.location+ge,De.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let ge=0;ge<V.locationSize;ge++)x(V.location+ge);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let ge=0;ge<V.locationSize;ge++)T(V.location+ge,oe/V.locationSize,ve,re,et*Ae,(kt+oe/V.locationSize*ge)*Ae,qe)}else{if(te.isInstancedBufferAttribute){for(let De=0;De<V.locationSize;De++)h(V.location+De,te.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let De=0;De<V.locationSize;De++)x(V.location+De);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let De=0;De<V.locationSize;De++)T(V.location+De,oe/V.locationSize,ve,re,oe*Ae,oe/V.locationSize*De*Ae,qe)}}else if(J!==void 0){let re=J[ie];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(V.location,re);break;case 3:n.vertexAttrib3fv(V.location,re);break;case 4:n.vertexAttrib4fv(V.location,re);break;default:n.vertexAttrib1fv(V.location,re)}}}}M()}function v(){D();for(let U in i){let O=i[U];for(let H in O){let P=O[H];for(let B in P){let Z=P[B];for(let J in Z)f(Z[J].object),delete Z[J];delete P[B]}}delete i[U]}}function b(U){if(i[U.id]===void 0)return;let O=i[U.id];for(let H in O){let P=O[H];for(let B in P){let Z=P[B];for(let J in Z)f(Z[J].object),delete Z[J];delete P[B]}}delete i[U.id]}function m(U){for(let O in i){let H=i[O];for(let P in H){let B=H[P];if(B[U.id]===void 0)continue;let Z=B[U.id];for(let J in Z)f(Z[J].object),delete Z[J];delete B[U.id]}}}function E(U){for(let O in i){let H=i[O],P=U.isInstancedMesh===!0?U.id:0,B=H[P];if(B!==void 0){for(let Z in B){let J=B[Z];for(let ie in J)f(J[ie].object),delete J[ie];delete B[Z]}delete H[P],Object.keys(H).length===0&&delete i[O]}}}function D(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:v,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:m,initAttributes:S,enableAttribute:x,disableUnusedAttributes:M}}function o_(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),t.update(c,i,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let d=0;d<f;d++)u+=c[d];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function l_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Ti&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let E=m===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==ti&&m!==Kn&&!E&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(ft("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:x,maxAttributes:h,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:_,maxSamples:v,samples:b}}function c_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new yi,o=new yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||i!==0||s;return s=u,i=p.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){t=f(p,u,0)},this.setState=function(p,u,d){let g=p.clippingPlanes,S=p.clipIntersection,x=p.clipShadows,h=n.get(p);if(!s||g===null||g.length===0||r&&!x)r?f(null):c();else{let M=r?0:i,T=M*4,_=h.clippingState||null;l.value=_,_=f(g,u,T,d);for(let v=0;v!==T;++v)_[v]=t[v];h.clippingState=_,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(p,u,d,g){let S=p!==null?p.length:0,x=null;if(S!==0){if(x=l.value,g!==!0||x===null){let h=d+S*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(x===null||x.length<h)&&(x=new Float32Array(h));for(let T=0,_=d;T!==S;++T,_+=4)a.copy(p[T]).applyMatrix4(M,o),a.normal.toArray(x,_),x[_+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,x}}var qd=256,h_=3,u_=20,fp=256,dp=16,f_=3,d_=new k,p_=new Oe,ia=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=d_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(p_));let x=new Qr(i,s,f);return x.position.copy(o),x.update(l,e),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,e.background=S,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(qd,wo(e))}_fromTexture(e,t){e.mapping===ps||e.mapping===Is?this._setSize(e.image.length===0?qd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=rh(e,!1,!1),i=Math.log2(e)-h_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=rh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=m_(),this._integrationMaterial=g_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/dp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-f_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(fp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=x_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function m_(){return sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fp}u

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
	`)}function g_(){return sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dp}},`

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
	`)}function x_(){return sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${u_}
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
	`)}function __(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===_o||d===vo)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let S=new Co(g.height);return S.fromEquirectangularTexture(n,u),e.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===_o||d===vo,S=d===ps||d===Is;if(g||S){let x=t.get(u),h=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return i===null&&(i=new ia(n)),x=g?i.fromEquirectangular(u,x):i.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),x.texture;if(x!==void 0)return x.texture;{let M=u.image;return g&&M&&M.height>0||S&&M&&l(M)?(i===null&&(i=new ia(n)),x=g?i.fromEquirectangular(u):i.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),u.addEventListener("dispose",f),x.texture):null}}}return u}function o(u,d){return d===_o?u.mapping=ps:d===vo&&(u.mapping=Is),u}function l(u){let d=0,g=6;for(let S=0;S<g;S++)u[S]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function v_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Li("WebGLRenderer: "+i+" extension not supported."),s}}}function y_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let x in g.attributes)e.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let S=r.get(g);S&&(e.remove(S),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function f(g){let S=g.attributes;for(let x in S)e.update(S[x],n.ARRAY_BUFFER)}function p(g){let S=g.index,x=g.attributes.position,h=0;if(x===void 0)return;let M=S!==null?S.count:x.count-1,T=x.count>=65535?js:Qs,_=new T(Math.ceil(M/3)*6,1),v=_.array;if(S!==null){let m=S.array;h=S.version;for(let E=0,D=0;E<M;E+=3){let C=m[E+0],U=m[E+1],O=m[E+2];v[D++]=C,v[D++]=U,v[D++]=U,v[D++]=O,v[D++]=O,v[D++]=C}}else{h=x.version;for(let m=0,E=0;m<M;m+=3){let D=m+0,C=m+1,U=m+2;v[E++]=D,v[E++]=C,v[E++]=C,v[E++]=U,v[E++]=U,v[E++]=D}}_.version=h;let b=r.get(g);b&&e.remove(b),r.set(g,_)}function u(g){let S=r.get(g);if(S){let x=g.index;x!==null&&S.version<x.version&&p(g)}else p(g);return r.get(g)}function d(){for(let g in s){let S=s[g].deref();S!==void 0&&l(S)}}return{get:c,update:f,getWireframeAttribute:u,dispose:d}}function M_(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){n.drawElements(i,u,r,p*a),t.update(u,i,1)}function c(p,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,p*a,d),t.update(u,i,d))}function f(p,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,p,0,d);let S=0;for(let x=0;x<d;x++)S+=u[x];t.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function S_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:pt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function b_(n,e,t){let i=new WeakMap,s=new jt;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==p){let D=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],T=0;d===!0&&(T=1),g===!0&&(T=2),S===!0&&(T=3);let _=o.attributes.position.count*T,v=1;_>e.maxTextureSize&&(v=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let b=new Float32Array(_*v*4*p),m=new Ha(b,_,v,p);m.type=Kn,m.needsUpdate=!0;let E=T*4;for(let C=0;C<p;C++){let U=x[C],O=h[C],H=M[C],P=_*v*4*C;for(let B=0;B<U.count;B++){let Z=B*E;d===!0&&(s.fromBufferAttribute(U,B),b[P+Z+0]=s.x,b[P+Z+1]=s.y,b[P+Z+2]=s.z,b[P+Z+3]=0),g===!0&&(s.fromBufferAttribute(O,B),b[P+Z+4]=s.x,b[P+Z+5]=s.y,b[P+Z+6]=s.z,b[P+Z+7]=0),S===!0&&(s.fromBufferAttribute(H,B),b[P+Z+8]=s.x,b[P+Z+9]=s.y,b[P+Z+10]=s.z,b[P+Z+11]=H.itemSize===4?s.w:1)}}u={count:p,texture:m,size:new me(_,v)},i.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let S=0;S<c.length;S++)d+=c[S];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function E_(n,e,t,i,s){let r=new WeakMap;function a(c){let f=s.render.frame,p=c.geometry,u=e.get(c,p);if(r.get(u)!==f&&(e.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return u}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var T_={[uo]:"LINEAR_TONE_MAPPING",[fo]:"REINHARD_TONE_MAPPING",[po]:"CINEON_TONE_MAPPING",[mo]:"ACES_FILMIC_TONE_MAPPING",[xo]:"AGX_TONE_MAPPING",[lr]:"NEUTRAL_TONE_MAPPING",[go]:"CUSTOM_TONE_MAPPING"};function w_(n,e,t,i,s,r){let a=new gn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new It;f.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new at([0,2,0,0,2,0],2));let p=new $r({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ze(f,p),d=new rr(-1,1,1,-1,0,1),g=null,S=null,x=!1,h,M=null,T=[],_=!1,v=performance.now();this.setSize=function(b,m){a.setSize(b,m),o!==null&&o.setSize(b,m),l!==null&&l.setSize(b,m);for(let E=0;E<T.length;E++){let D=T[E];D.setSize&&D.setSize(b,m)}},this.setEffects=function(b){T=b,_=T.length>0&&T[0].isRenderPass===!0;let m=a.width,E=a.height;T.length>0&&o===null&&(o=new gn(m,E,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(m,E,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&T.some(C=>C.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new hs(m,E),r===!0&&(c.format=ki,c.type=hr)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let C=0;C<T.length;C++){let U=T[C];U.setSize&&U.setSize(m,E),D&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(b,m){if(x||b.toneMapping===zi&&T.length===0)return!1;if(M=m,m!==null){let E=m.width,D=m.height;(a.width!==E||a.height!==D)&&this.setSize(E,D)}return _===!1&&b.setRenderTarget(a),h=b.toneMapping,b.toneMapping=zi,!0},this.hasRenderPass=function(){return _},this.end=function(b){b.toneMapping=h,x=!0;let m=performance.now(),E=(m-v)/1e3;v=m;let D=a,C=o;for(let U=0;U<T.length;U++){let O=T[U];O.enabled!==!1&&(O.render(b,C,D,E),O.needsSwap!==!1&&(D=C,C=C===o?l:o))}if(g!==b.outputColorSpace||S!==b.toneMapping){g=b.outputColorSpace,S=b.toneMapping,p.defines={},Ct.getTransfer(g)===Xt&&(p.defines.SRGB_TRANSFER="");let U=T_[S];U&&(p.defines[U]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(M),b.render(u,d),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),p.dispose()}}var pp=new Mn,mp=new hs(1,1),gp=new Ja(1),xp=new Ha,_p=new ql,vp=new Za,Yd=[],Zd=[],Jd=new Float32Array(16),$d=new Float32Array(9),Kd=new Float32Array(4);function ra(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Yd[s];if(r===void 0&&(r=new Float32Array(s),Yd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Rn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Cn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function oh(n,e){let t=Zd[e];t===void 0&&(t=new Int32Array(e),Zd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function A_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function R_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;n.uniform2fv(this.addr,e),Cn(t,e)}}function C_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rn(t,e))return;n.uniform3fv(this.addr,e),Cn(t,e)}}function I_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;n.uniform4fv(this.addr,e),Cn(t,e)}}function P_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Cn(t,e)}else{if(Rn(t,i))return;Kd.set(i),n.uniformMatrix2fv(this.addr,!1,Kd),Cn(t,i)}}function L_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Cn(t,e)}else{if(Rn(t,i))return;$d.set(i),n.uniformMatrix3fv(this.addr,!1,$d),Cn(t,i)}}function D_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Cn(t,e)}else{if(Rn(t,i))return;Jd.set(i),n.uniformMatrix4fv(this.addr,!1,Jd),Cn(t,i)}}function N_(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function U_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;n.uniform2iv(this.addr,e),Cn(t,e)}}function F_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rn(t,e))return;n.uniform3iv(this.addr,e),Cn(t,e)}}function O_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;n.uniform4iv(this.addr,e),Cn(t,e)}}function B_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function H_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;n.uniform2uiv(this.addr,e),Cn(t,e)}}function z_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rn(t,e))return;n.uniform3uiv(this.addr,e),Cn(t,e)}}function k_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;n.uniform4uiv(this.addr,e),Cn(t,e)}}function lh(n){return n.version===0&&(n.compareFunction=Su,n.needsUpdate=!0),n}function G_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=lh(mp):r=pp,t.setTexture2D(e||r,s)}function V_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||_p,s)}function W_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=lh(gp):r=vp,t.setTextureCube(e||r,s)}function X_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||xp,s)}function q_(n){switch(n){case 5126:return A_;case 35664:return R_;case 35665:return C_;case 35666:return I_;case 35674:return P_;case 35675:return L_;case 35676:return D_;case 5124:case 35670:return N_;case 35667:case 35671:return U_;case 35668:case 35672:return F_;case 35669:case 35673:return O_;case 5125:return B_;case 36294:return H_;case 36295:return z_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return G_;case 35679:case 36299:case 36307:return V_;case 35680:case 36300:case 36308:case 36293:return W_;case 36289:case 36303:case 36311:case 36292:return X_}}function Y_(n,e){n.uniform1fv(this.addr,e)}function Z_(n,e){let t=ra(e,this.size,2);n.uniform2fv(this.addr,t)}function J_(n,e){let t=ra(e,this.size,3);n.uniform3fv(this.addr,t)}function $_(n,e){let t=ra(e,this.size,4);n.uniform4fv(this.addr,t)}function K_(n,e){let t=ra(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Q_(n,e){let t=ra(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function j_(n,e){let t=ra(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ev(n,e){n.uniform1iv(this.addr,e)}function tv(n,e){n.uniform2iv(this.addr,e)}function nv(n,e){n.uniform3iv(this.addr,e)}function iv(n,e){n.uniform4iv(this.addr,e)}function sv(n,e){n.uniform1uiv(this.addr,e)}function rv(n,e){n.uniform2uiv(this.addr,e)}function av(n,e){n.uniform3uiv(this.addr,e)}function ov(n,e){n.uniform4uiv(this.addr,e)}function lv(n,e,t){let i=this.cache,s=e.length,r=oh(t,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=lh(mp):a=pp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function cv(n,e,t){let i=this.cache,s=e.length,r=oh(t,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||_p,r[a])}function hv(n,e,t){let i=this.cache,s=e.length,r=oh(t,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=lh(gp):a=vp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function uv(n,e,t){let i=this.cache,s=e.length,r=oh(t,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||xp,r[a])}function fv(n){switch(n){case 5126:return Y_;case 35664:return Z_;case 35665:return J_;case 35666:return $_;case 35674:return K_;case 35675:return Q_;case 35676:return j_;case 5124:case 35670:return ev;case 35667:case 35671:return tv;case 35668:case 35672:return nv;case 35669:case 35673:return iv;case 5125:return sv;case 36294:return rv;case 36295:return av;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return hv;case 36289:case 36303:case 36311:case 36292:return uv}}var Fu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=q_(t.type)}},Ou=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fv(t.type)}},Bu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Du=/(\w+)(\])?(\[|\.)?/g;function Qd(n,e){n.seq.push(e),n.map[e.id]=e}function dv(n,e,t){let i=n.name,s=i.length;for(Du.lastIndex=0;;){let r=Du.exec(i),a=Du.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Qd(t,c===void 0?new Fu(o,n,e):new Ou(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new Bu(o),Qd(t,p)),t=p}}}var na=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);dv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function jd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var pv=37297,mv=0;function gv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var ep=new yt;function xv(n){Ct._getMatrix(ep,Ct.workingColorSpace,n);let e=`mat3( ${ep.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(n)){case Fa:return[e,"LinearTransferOETF"];case Xt:return[e,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function tp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+gv(n.getShaderSource(e),o)}else return r}function _v(n,e){let t=xv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vv={[uo]:"Linear",[fo]:"Reinhard",[po]:"Cineon",[mo]:"ACESFilmic",[xo]:"AgX",[lr]:"Neutral",[go]:"Custom"};function yv(n,e){let t=vv[e];return t===void 0?(ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ih=new k;function Mv(){Ct.getLuminanceCoefficients(ih);let n=ih.x.toFixed(4),e=ih.y.toFixed(4),t=ih.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ro).join(`
`)}function bv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ev(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ro(n){return n!==""}function np(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ip(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hu(n){return n.replace(Tv,wv)}function wv(n,e){let t=Rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hu(t)}var Av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sp(n){return n.replace(Av,Rv)}function Rv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Cv={[ar]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function Iv(n){return Cv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Pv={[Is]:"ENVMAP_MODE_REFRACTION"};function Lv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Pv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dv={[uu]:"ENVMAP_BLENDING_MULTIPLY",[yd]:"ENVMAP_BLENDING_MIX",[Md]:"ENVMAP_BLENDING_ADD"};function Nv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Dv[n.combine]||"ENVMAP_BLENDING_NONE"}function Uv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Iv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Lv(t),p=Nv(t),u=Sv(t),d=bv(r),g=s.createProgram(),S,x,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ro).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ro).join(`
`),x.length>0&&(x+=`
`)):(S=[rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ro).join(`
`),x=[rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?Rt.tonemapping_pars_fragment:"",t.toneMapping!==zi?yv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Rt.colorspace_pars_fragment,_v("linearToOutputTexel",t.outputColorSpace),Mv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ro).join(`
`)),a=Hu(a),a=np(a,t),a=ip(a,t),o=Hu(o),o=np(o,t),o=ip(o,t),a=sp(a),o=sp(o),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",t.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=h+S+a,T=h+x+o,_=jd(s,s.VERTEX_SHADER,M),v=jd(s,s.FRAGMENT_SHADER,T);s.attachShader(g,_),s.attachShader(g,v),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(C){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(_)||"",H=s.getShaderInfoLog(v)||"",P=U.trim(),B=O.trim(),Z=H.trim(),J=!0,ie=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,_,v);else{let V=tp(s,_,"vertex"),te=tp(s,v,"fragment");pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+V+`
`+te)}else P!==""?ft("WebGLProgram: Program Info Log:",P):(B===""||Z==="")&&(ie=!1);ie&&(C.diagnostics={runnable:J,programLog:P,vertexShader:{log:B,prefix:S},fragmentShader:{log:Z,prefix:x}})}s.deleteShader(_),s.deleteShader(v),m=new na(s,g),E=Ev(s,g)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,pv)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=v,this}var Fv=0,zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ku(e),t.set(e,i)),i}},ku=class{constructor(e){this.id=Fv++,this.code=e,this.usedTimes=0}};function Ov(n){return n===Ps||n===Eo||n===To}function Bv(n,e,t,i,s,r){let a=new za,o=new zu,l=new Set,c=[],f=new Map,p=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,E,D,C,U,O){let H=C.fog,P=U.geometry,B=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,Z=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,J=e.get(m.envMap||B,Z),ie=u[m.type],V=i.precision;m.precision!==null&&(V=i.getMaxPrecision(m.precision),V!==m.precision&&ft("WebGLProgram.getParameters:",m.precision,"not supported, using",V,"instead."));let te=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,re=te!==void 0?te.length:0,oe=0;P.morphAttributes.position!==void 0&&(oe=1),P.morphAttributes.normal!==void 0&&(oe=2),P.morphAttributes.color!==void 0&&(oe=3);let Ee,Q,ve,Ae;if(ie){let ke=Vi[ie];Ee=ke.vertexShader,Q=ke.fragmentShader}else{Ee=m.vertexShader,Q=m.fragmentShader;let ke=o.getVertexShaderStage(m),Et=o.getFragmentShaderStage(m);o.update(m,ke,Et),ve=ke.id,Ae=Et.id}let qe=n.getRenderTarget(),De=n.state.buffers.depth.getReversed(),et=U.isInstancedMesh===!0,kt=U.isBatchedMesh===!0,ge=!!m.map,_e=!!m.matcap,xt=!!J,ce=xt&&J.isPMREMTexture===!0,Se=!!m.aoMap,Re=!!m.lightMap,Ye=!!m.bumpMap&&m.wireframe===!1,Ne=!!m.normalMap,rt=!!m.displacementMap,Je=!!m.emissiveMap,St=!!m.metalnessMap,Pt=!!m.roughnessMap,Gt=m.anisotropy>0,$=m.clearcoat>0,vn=m.diffuseRoughness>0,wt=m.dispersion>0,Jt=m.retroreflectivity>0,Ce=m.iridescence>0,nn=m.sheen>0,Ge=m.transmission>0,We=Gt&&!!m.anisotropyMap,I=$&&!!m.clearcoatMap,A=$&&!!m.clearcoatNormalMap,ee=$&&!!m.clearcoatRoughnessMap,ye=vn&&!!m.diffuseRoughnessMap,ae=Ce&&!!m.iridescenceMap,Pe=Ce&&!!m.iridescenceThicknessMap,Be=nn&&!!m.sheenColorMap,ue=nn&&!!m.sheenRoughnessMap,de=!!m.specularMap,Fe=!!m.specularColorMap,$e=!!m.specularIntensityMap,G=Ge&&!!m.transmissionMap,fe=Ge&&!!m.thicknessMap,xe=!!m.gradientMap,we=!!m.alphaMap,He=m.alphaTest>0,ze=!!m.alphaHash,lt=!!m.extensions,be=zi;m.toneMapped&&(qe===null||qe.isXRRenderTarget===!0)&&(be=n.toneMapping);let bt=ce?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,je={shaderID:ie,shaderType:m.type,shaderName:m.name,vertexShader:Ee,fragmentShader:Q,defines:m.defines,customVertexShaderID:ve,customFragmentShaderID:Ae,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:V,batching:kt,batchingColor:kt&&U._colorsTexture!==null,instancing:et,instancingColor:et&&U.instanceColor!==null,instancingMorph:et&&U.morphTexture!==null,outputColorSpace:qe===null?n.outputColorSpace:qe.isXRRenderTarget===!0?qe.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ge,matcap:_e,envMap:xt,envMapMode:xt&&J.mapping,envMapPMREM:ce,envMapMaxLod:ce?bt.length-1:null,envMapSize:ce?bt[0].width:null,aoMap:Se,lightMap:Re,bumpMap:Ye,normalMap:Ne,displacementMap:rt,emissiveMap:Je,normalMapObjectSpace:Ne&&m.normalMapType===Ed,normalMapTangentSpace:Ne&&m.normalMapType===jc,packedNormalMap:Ne&&m.normalMapType===jc&&Ov(m.normalMap.format),metalnessMap:St,roughnessMap:Pt,anisotropy:Gt,anisotropyMap:We,clearcoat:$,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:ee,diffuseRoughness:vn,diffuseRoughnessMap:ye,dispersion:wt,retroreflection:Jt,iridescence:Ce,iridescenceMap:ae,iridescenceThicknessMap:Pe,sheen:nn,sheenColorMap:Be,sheenRoughnessMap:ue,specularMap:de,specularColorMap:Fe,specularIntensityMap:$e,transmission:Ge,transmissionMap:G,thicknessMap:fe,gradientMap:xe,opaque:m.transparent===!1&&m.blending===ea&&m.alphaToCoverage===!1,alphaMap:we,alphaTest:He,alphaHash:ze,combine:m.combine,mapUv:ge&&d(m.map.channel),aoMapUv:Se&&d(m.aoMap.channel),lightMapUv:Re&&d(m.lightMap.channel),bumpMapUv:Ye&&d(m.bumpMap.channel),normalMapUv:Ne&&d(m.normalMap.channel),displacementMapUv:rt&&d(m.displacementMap.channel),emissiveMapUv:Je&&d(m.emissiveMap.channel),metalnessMapUv:St&&d(m.metalnessMap.channel),roughnessMapUv:Pt&&d(m.roughnessMap.channel),anisotropyMapUv:We&&d(m.anisotropyMap.channel),clearcoatMapUv:I&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:ue&&d(m.sheenRoughnessMap.channel),specularMapUv:de&&d(m.specularMap.channel),specularColorMapUv:Fe&&d(m.specularColorMap.channel),specularIntensityMapUv:$e&&d(m.specularIntensityMap.channel),transmissionMapUv:G&&d(m.transmissionMap.channel),thicknessMapUv:fe&&d(m.thicknessMap.channel),alphaMapUv:we&&d(m.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Ne||Gt),vertexNormals:!!P.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(ge||we),fog:!!H,useFog:m.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||P.attributes.normal===void 0&&Ne===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:De,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:oe,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(ke=>ke.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:be,decodeVideoTexture:ge&&m.map.isVideoTexture===!0&&Ct.getTransfer(m.map.colorSpace)===Xt,decodeVideoTextureEmissive:Je&&m.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(m.emissiveMap.colorSpace)===Xt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Bt,flipSided:m.side===Ln,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:lt&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&m.extensions.multiDraw===!0||kt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function S(m){let E=[];if(m.shaderID?E.push(m.shaderID):(E.push(m.customVertexShaderID),E.push(m.customFragmentShaderID)),m.defines!==void 0)for(let D in m.defines)E.push(D),E.push(m.defines[D]);return m.isRawShaderMaterial===!1&&(x(E,m),h(E,m)),E.push(m.customProgramCacheKey),E.join()}function x(m,E){m.push(E.precision),m.push(E.outputColorSpace),m.push(E.envMapMode),m.push(E.envMapPMREM),m.push(E.envMapMaxLod),m.push(E.envMapSize),m.push(E.mapUv),m.push(E.alphaMapUv),m.push(E.lightMapUv),m.push(E.aoMapUv),m.push(E.bumpMapUv),m.push(E.normalMapUv),m.push(E.displacementMapUv),m.push(E.emissiveMapUv),m.push(E.metalnessMapUv),m.push(E.roughnessMapUv),m.push(E.anisotropyMapUv),m.push(E.clearcoatMapUv),m.push(E.clearcoatNormalMapUv),m.push(E.clearcoatRoughnessMapUv),m.push(E.diffuseRoughnessMapUv),m.push(E.iridescenceMapUv),m.push(E.iridescenceThicknessMapUv),m.push(E.sheenColorMapUv),m.push(E.sheenRoughnessMapUv),m.push(E.specularMapUv),m.push(E.specularColorMapUv),m.push(E.specularIntensityMapUv),m.push(E.transmissionMapUv),m.push(E.thicknessMapUv),m.push(E.combine),m.push(E.fogExp2),m.push(E.sizeAttenuation),m.push(E.morphTargetsCount),m.push(E.numSunLights),m.push(E.numDirLights),m.push(E.numPointLights),m.push(E.numSpotLights),m.push(E.numSpotLightMaps),m.push(E.numHemiLights),m.push(E.numRectAreaLights),m.push(E.numSunLightShadows),m.push(E.numDirLightShadows),m.push(E.numPointLightShadows),m.push(E.numSpotLightShadows),m.push(E.numSpotLightShadowsWithMaps),m.push(E.numLightProbeGrids),m.push(E.shadowMapType),m.push(E.toneMapping),m.push(E.numClippingPlanes),m.push(E.numClipIntersection),m.push(E.depthPacking)}function h(m,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function M(m){let E=u[m.type],D;if(E){let C=Vi[E];D=xs.clone(C.uniforms)}else D=m.uniforms;return D}function T(m,E){let D=f.get(E);return D!==void 0?++D.usedTimes:(D=new Uv(n,E,m,s),c.push(D),f.set(E,D)),D}function _(m){if(--m.usedTimes===0){let E=c.indexOf(m);c[E]=c[c.length-1],c.pop(),f.delete(m.cacheKey),m.destroy()}}function v(m){o.remove(m)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:M,acquireProgram:T,releaseProgram:_,releaseShaderCache:v,programs:c,dispose:b}}function Hv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function zv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ap(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function op(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,S,x,h){let M=n[e];return M===void 0?(M={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:x,group:h},n[e]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=g,M.materialVariant=a(u),M.groupOrder=S,M.renderOrder=u.renderOrder,M.z=x,M.group=h),e++,M}function l(u,d,g,S,x,h,M){M.reversedDepth===!0&&(x=-x);let T=o(u,d,g,S,x,h);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(u,d,g,S,x,h){let M=o(u,d,g,S,x,h);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function f(u,d){t.length>1&&t.sort(u||zv),i.length>1&&i.sort(d||ap),s.length>1&&s.sort(d||ap)}function p(){for(let u=e,d=n.length;u<d;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:f}}function kv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new op,n.set(i,[a])):s>=r.length?(a=new op,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Gv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Oe};break;case"SpotLight":t={position:new k,direction:new k,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function Vv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Wv=0;function Xv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function qv(n){let e=new Gv,t=Vv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new Wt,a=new Wt;function o(c){let f=0,p=0,u=0,d=0,g=0,S=0,x=0,h=0,M=0,T=0,_=0,v=0,b=0,m=0,E=0,D=0;c.sort(Xv);for(let U=0,O=c.length;U<O;U++){let H=c[U],P=H.color,B=H.intensity,Z=H.distance,J=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===Ps?J=H.shadow.map.texture:J=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)f+=P.r*B,p+=P.g*B,u+=P.b*B;else if(H.isSunLight){let ie=e.get(H);if(ie.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let V=H.shadow,te=t.get(H);te.shadowIntensity=V.intensity,te.shadowBias=V.bias,te.shadowNormalBias=V.normalBias,te.shadowRadius=V.radius,te.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[g]=te,i.sunShadowMap[g]=J;let re=V.getViewportCount();for(let oe=0;oe<re;oe++)i.sunShadowMatrix[S+oe]=V.getMatrix(oe),i.sunShadowCascade[S+oe]=V._cascadeData[oe];S+=re,g++}i.sun[d]=ie,d++}else if(H.isDirectionalLight){let ie=e.get(H);if(ie.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let V=H.shadow,te=t.get(H);te.shadowIntensity=V.intensity,te.shadowBias=V.bias,te.shadowNormalBias=V.normalBias,te.shadowRadius=V.radius,te.shadowMapSize=V.mapSize,i.directionalShadow[x]=te,i.directionalShadowMap[x]=J,i.directionalShadowMatrix[x]=H.shadow.matrix,v++}i.directional[x]=ie,x++}else if(H.isSpotLight){let ie=e.get(H);ie.position.setFromMatrixPosition(H.matrixWorld),ie.color.copy(P).multiplyScalar(B),ie.distance=Z,ie.coneCos=Math.cos(H.angle),ie.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),ie.decay=H.decay,i.spot[M]=ie;let V=H.shadow;if(H.map&&(i.spotLightMap[E]=H.map,E++,V.updateMatrices(H),H.castShadow&&D++),i.spotLightMatrix[M]=V.matrix,H.castShadow){let te=t.get(H);te.shadowIntensity=V.intensity,te.shadowBias=V.bias,te.shadowNormalBias=V.normalBias,te.shadowRadius=V.radius,te.shadowMapSize=V.mapSize,i.spotShadow[M]=te,i.spotShadowMap[M]=J,m++}M++}else if(H.isRectAreaLight){let ie=e.get(H);ie.color.copy(P).multiplyScalar(B),ie.halfWidth.set(H.width*.5,0,0),ie.halfHeight.set(0,H.height*.5,0),i.rectArea[T]=ie,T++}else if(H.isPointLight){let ie=e.get(H);if(ie.color.copy(H.color).multiplyScalar(H.intensity),ie.distance=H.distance,ie.decay=H.decay,H.castShadow){let V=H.shadow,te=t.get(H);te.shadowIntensity=V.intensity,te.shadowBias=V.bias,te.shadowNormalBias=V.normalBias,te.shadowRadius=V.radius,te.shadowMapSize=V.mapSize,te.shadowCameraNear=V.camera.near,te.shadowCameraFar=V.camera.far,i.pointShadow[h]=te,i.pointShadowMap[h]=J,i.pointShadowMatrix[h]=H.shadow.matrix,b++}i.point[h]=ie,h++}else if(H.isHemisphereLight){let ie=e.get(H);ie.skyColor.copy(H.color).multiplyScalar(B),ie.groundColor.copy(H.groundColor).multiplyScalar(B),i.hemi[_]=ie,_++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Xe.LTC_FLOAT_1,i.rectAreaLTC2=Xe.LTC_FLOAT_2):(i.rectAreaLTC1=Xe.LTC_HALF_1,i.rectAreaLTC2=Xe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=u;let C=i.hash;(C.sunLength!==d||C.directionalLength!==x||C.pointLength!==h||C.spotLength!==M||C.rectAreaLength!==T||C.hemiLength!==_||C.numSunShadows!==g||C.numDirectionalShadows!==v||C.numPointShadows!==b||C.numSpotShadows!==m||C.numSpotMaps!==E)&&(i.sun.length=d,i.directional.length=x,i.spot.length=M,i.rectArea.length=T,i.point.length=h,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.directionalShadowMatrix.length=v,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+E-D,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=D,C.sunLength=d,C.directionalLength=x,C.pointLength=h,C.spotLength=M,C.rectAreaLength=T,C.hemiLength=_,C.numSunShadows=g,C.numDirectionalShadows=v,C.numPointShadows=b,C.numSpotShadows=m,C.numSpotMaps=E,i.version=Wv++)}function l(c,f){let p=0,u=0,d=0,g=0,S=0,x=0,h=f.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let _=c[M];if(_.isSunLight){let v=i.sun[p];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(h),p++}else if(_.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(h),u++}else if(_.isSpotLight){let v=i.spot[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(h),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(h),g++}else if(_.isRectAreaLight){let v=i.rectArea[S];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(h),a.identity(),r.copy(_.matrixWorld),r.premultiply(h),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),S++}else if(_.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(h),d++}else if(_.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(h),x++}}}return{setup:o,setupView:l,state:i}}function lp(n){let e=new qv(n),t=[],i=[],s=[];function r(p){f.camera=p,t.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){e.setupView(t,p)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Yv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new lp(n),e.set(s,[o])):r>=a.length?(o=new lp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jv=`uniform sampler2D shadow_pass;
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
}`,$v=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Kv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],cp=new Wt,Ao=new k,Nu=new k;function Qv(n,e,t){let i=new bs,s=new me,r=new me,a=new jt,o=new nc,l=new ic,c={},f=t.maxTextureSize,p={[Cs]:Ln,[Ln]:Cs,[Bt]:Bt},u=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:Zv,fragmentShader:Jv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new It;g.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ze(g,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let h=this.type;this.render=function(b,m,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;this.type===td&&(ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ar);let D=n.getRenderTarget(),C=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),O=n.state;O.setBlending(ds),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let H=h!==this.type;H&&m.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(B=>B.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,B=b.length;P<B;P++){let Z=b[P],J=Z.shadow;if(J===void 0){ft("WebGLShadowMap:",Z,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let ie=J.getFrameExtents();s.multiply(ie),r.copy(J.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ie.x),s.x=r.x*ie.x,J.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ie.y),s.y=r.y*ie.y,J.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(J.camera._reversedDepth=V,J.map===null||H===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===jr){if(Z.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new gn(s.x,s.y,{format:Ps,type:Sn,minFilter:Zn,magFilter:Zn,generateMipmaps:!1}),J.map.texture.name=Z.name+".shadowMap",J.map.depthTexture=new hs(s.x,s.y,Kn),J.map.depthTexture.name=Z.name+".shadowMapDepth",J.map.depthTexture.format=Ni,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=mn,J.map.depthTexture.magFilter=mn}else Z.isPointLight?(J.map=new Co(s.x),J.map.depthTexture=new Ja(s.x,Ei)):(J.map=new gn(s.x,s.y),J.map.depthTexture=new hs(s.x,s.y,Ei)),J.map.depthTexture.name=Z.name+".shadowMap",J.map.depthTexture.format=Ni,this.type===ar?(J.map.depthTexture.compareFunction=V?Mu:yu,J.map.depthTexture.minFilter=Zn,J.map.depthTexture.magFilter=Zn):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=mn,J.map.depthTexture.magFilter=mn);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let te=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();Z.isPointLight!==!0&&J.updateMatrices(Z,E);let re=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:E.layers;for(let oe=0;oe<te;oe++){let Ee=J.getCamera(oe);if(Z.isPointLight){let Q=J.camera,ve=J.matrix,Ae=Z.distance||Q.far;Ae!==Q.far&&(Q.far=Ae,Q.updateProjectionMatrix()),Ao.setFromMatrixPosition(Z.matrixWorld),Q.position.copy(Ao),Nu.copy(Q.position),Nu.add($v[oe]),Q.up.copy(Kv[oe]),Q.lookAt(Nu),Q.updateMatrixWorld(),ve.makeTranslation(-Ao.x,-Ao.y,-Ao.z),cp.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),J._frustum.setFromProjectionMatrix(cp,Q.coordinateSystem,Q.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)n.setRenderTarget(J.map,oe),n.clear();else{oe===0&&(n.setRenderTarget(J.map),n.clear());let Q=J.getViewport(oe);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),O.viewport(a)}i=J.getFrustum(oe),_(m,E,Ee,Z,re,this.type)}J.isPointLightShadow!==!0&&this.type===jr&&M(J,E),J.needsUpdate=!1}h=this.type,x.needsUpdate=!1,n.setRenderTarget(D,C,U)};function M(b,m){let E=e.update(S);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new gn(s.x,s.y,{format:Ps,type:Sn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(m,null,E,u,S,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(m,null,E,d,S,null)}function T(b,m,E,D){let C=null,U=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)C=U;else if(C=E.isPointLight===!0?l:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let O=C.uuid,H=m.uuid,P=c[O];P===void 0&&(P={},c[O]=P);let B=P[H];B===void 0&&(B=C.clone(),P[H]=B,m.addEventListener("dispose",v)),C=B}if(C.visible=m.visible,C.wireframe=m.wireframe,D===jr?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:p[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=n.properties.get(C);O.light=E}return C}function _(b,m,E,D,C,U){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===jr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let P=e.update(b),B=b.material;if(Array.isArray(B)){let Z=P.groups;for(let J=0,ie=Z.length;J<ie;J++){let V=Z[J],te=B[V.materialIndex];if(te&&te.visible){let re=T(b,te,D,U);b.onBeforeShadow(n,b,m,E,P,re,V),n.renderBufferDirect(E,null,P,re,b,V),b.onAfterShadow(n,b,m,E,P,re,V)}}}else if(B.visible){let Z=T(b,B,D,U);b.onBeforeShadow(n,b,m,E,P,Z,null),n.renderBufferDirect(E,null,P,Z,b,null),b.onAfterShadow(n,b,m,E,P,Z,null)}}let H=b.children;for(let P=0,B=H.length;P<B;P++)_(H[P],m,E,D,C,U)}function v(b){b.target.removeEventListener("dispose",v);for(let E in c){let D=c[E],C=b.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function jv(n,e){function t(){let G=!1,fe=new jt,xe=null,we=new jt(0,0,0,0);return{setMask:function(He){xe!==He&&!G&&(n.colorMask(He,He,He,He),xe=He)},setLocked:function(He){G=He},setClear:function(He,ze,lt,be,bt){bt===!0&&(He*=be,ze*=be,lt*=be),fe.set(He,ze,lt,be),we.equals(fe)===!1&&(n.clearColor(He,ze,lt,be),we.copy(fe))},reset:function(){G=!1,xe=null,we.set(-1,0,0,0)}}}function i(){let G=!1,fe=!1,xe=null,we=null,He=null;return{setReversed:function(ze){if(fe!==ze){let lt=e.get("EXT_clip_control");ze?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT),fe=ze;let be=He;He=null,this.setClear(be)}},getReversed:function(){return fe},setTest:function(ze){ze?De(n.DEPTH_TEST):et(n.DEPTH_TEST)},setMask:function(ze){xe!==ze&&!G&&(n.depthMask(ze),xe=ze)},setFunc:function(ze){if(fe&&(ze=Nd[ze]),we!==ze){switch(ze){case Ul:n.depthFunc(n.NEVER);break;case Fl:n.depthFunc(n.ALWAYS);break;case Ol:n.depthFunc(n.LESS);break;case Fr:n.depthFunc(n.LEQUAL);break;case Bl:n.depthFunc(n.EQUAL);break;case Hl:n.depthFunc(n.GEQUAL);break;case zl:n.depthFunc(n.GREATER);break;case kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}we=ze}},setLocked:function(ze){G=ze},setClear:function(ze){He!==ze&&(He=ze,fe&&(ze=1-ze),n.clearDepth(ze))},reset:function(){G=!1,xe=null,we=null,He=null,fe=!1}}}function s(){let G=!1,fe=null,xe=null,we=null,He=null,ze=null,lt=null,be=null,bt=null;return{setTest:function(je){G||(je?De(n.STENCIL_TEST):et(n.STENCIL_TEST))},setMask:function(je){fe!==je&&!G&&(n.stencilMask(je),fe=je)},setFunc:function(je,ke,Et){(xe!==je||we!==ke||He!==Et)&&(n.stencilFunc(je,ke,Et),xe=je,we=ke,He=Et)},setOp:function(je,ke,Et){(ze!==je||lt!==ke||be!==Et)&&(n.stencilOp(je,ke,Et),ze=je,lt=ke,be=Et)},setLocked:function(je){G=je},setClear:function(je){bt!==je&&(n.clearStencil(je),bt=je)},reset:function(){G=!1,fe=null,xe=null,we=null,He=null,ze=null,lt=null,be=null,bt=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,f={},p={},u={},d=new WeakMap,g=[],S=null,x=!1,h=null,M=null,T=null,_=null,v=null,b=null,m=null,E=new Oe(0,0,0),D=0,C=!1,U=null,O=null,H=null,P=null,B=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ie=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(V)[1]),J=ie>=1):V.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),J=ie>=2);let te=null,re={},oe=n.getParameter(n.SCISSOR_BOX),Ee=n.getParameter(n.VIEWPORT),Q=new jt().fromArray(oe),ve=new jt().fromArray(Ee);function Ae(G,fe,xe,we){let He=new Uint8Array(4),ze=n.createTexture();n.bindTexture(G,ze),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let lt=0;lt<xe;lt++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,we,0,n.RGBA,n.UNSIGNED_BYTE,He):n.texImage2D(fe+lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,He);return ze}let qe={};qe[n.TEXTURE_2D]=Ae(n.TEXTURE_2D,n.TEXTURE_2D,1),qe[n.TEXTURE_CUBE_MAP]=Ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),qe[n.TEXTURE_2D_ARRAY]=Ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),qe[n.TEXTURE_3D]=Ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),De(n.DEPTH_TEST),a.setFunc(Fr),Ne(!1),rt(au),De(n.CULL_FACE),Re(ds);function De(G){f[G]!==!0&&(n.enable(G),f[G]=!0)}function et(G){f[G]!==!1&&(n.disable(G),f[G]=!1)}function kt(G,fe){return G===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===fe&&u[n.READ_FRAMEBUFFER]===fe?!1:(n.bindFramebuffer(n.FRAMEBUFFER,fe),u[n.DRAW_FRAMEBUFFER]=fe,u[n.READ_FRAMEBUFFER]=fe,!0):u[G]===fe?!1:(n.bindFramebuffer(G,fe),u[G]=fe,!0)}function ge(G){return G===n.FRAMEBUFFER&&(G=n.DRAW_FRAMEBUFFER),u[G]||null}function _e(G,fe){let xe=g,we=!1;if(G){xe=d.get(fe),xe===void 0&&(xe=[],d.set(fe,xe));let He=G.textures;if(xe.length!==He.length||xe[0]!==n.COLOR_ATTACHMENT0){for(let ze=0,lt=He.length;ze<lt;ze++)xe[ze]=n.COLOR_ATTACHMENT0+ze;xe.length=He.length,we=!0}}else xe[0]!==n.BACK&&(xe[0]=n.BACK,we=!0);we&&n.drawBuffers(xe)}function xt(G){return S!==G?(n.useProgram(G),S=G,!0):!1}let ce={[or]:n.FUNC_ADD,[id]:n.FUNC_SUBTRACT,[sd]:n.FUNC_REVERSE_SUBTRACT};ce[rd]=n.MIN,ce[ad]=n.MAX;let Se={[od]:n.ZERO,[ld]:n.ONE,[cd]:n.SRC_COLOR,[cu]:n.SRC_ALPHA,[md]:n.SRC_ALPHA_SATURATE,[dd]:n.DST_COLOR,[ud]:n.DST_ALPHA,[hd]:n.ONE_MINUS_SRC_COLOR,[hu]:n.ONE_MINUS_SRC_ALPHA,[pd]:n.ONE_MINUS_DST_COLOR,[fd]:n.ONE_MINUS_DST_ALPHA,[gd]:n.CONSTANT_COLOR,[xd]:n.ONE_MINUS_CONSTANT_COLOR,[_d]:n.CONSTANT_ALPHA,[vd]:n.ONE_MINUS_CONSTANT_ALPHA};function Re(G,fe,xe,we,He,ze,lt,be,bt,je){if(G===ds){x===!0&&(et(n.BLEND),x=!1);return}if(x===!1&&(De(n.BLEND),x=!0),G!==nd){if(G!==h||je!==C){if((M!==or||v!==or)&&(n.blendEquation(n.FUNC_ADD),M=or,v=or),je)switch(G){case ea:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case An:n.blendFunc(n.ONE,n.ONE);break;case ou:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:pt("WebGLState: Invalid blending: ",G);break}else switch(G){case ea:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case An:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ou:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lu:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",G);break}T=null,_=null,b=null,m=null,E.set(0,0,0),D=0,h=G,C=je}return}He=He||fe,ze=ze||xe,lt=lt||we,(fe!==M||He!==v)&&(n.blendEquationSeparate(ce[fe],ce[He]),M=fe,v=He),(xe!==T||we!==_||ze!==b||lt!==m)&&(n.blendFuncSeparate(Se[xe],Se[we],Se[ze],Se[lt]),T=xe,_=we,b=ze,m=lt),(be.equals(E)===!1||bt!==D)&&(n.blendColor(be.r,be.g,be.b,bt),E.copy(be),D=bt),h=G,C=!1}function Ye(G,fe){G.side===Bt?et(n.CULL_FACE):De(n.CULL_FACE);let xe=G.side===Ln;fe&&(xe=!xe),Ne(xe),G.blending===ea&&G.transparent===!1?Re(ds):Re(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let we=G.stencilWrite;o.setTest(we),we&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),St(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?De(n.SAMPLE_ALPHA_TO_COVERAGE):et(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(G){U!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),U=G)}function rt(G){G!==jf?(De(n.CULL_FACE),G!==O&&(G===au?n.cullFace(n.BACK):G===ed?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):et(n.CULL_FACE),O=G}function Je(G){G!==H&&(J&&n.lineWidth(G),H=G)}function St(G,fe,xe){G?(De(n.POLYGON_OFFSET_FILL),(P!==fe||B!==xe)&&(P=fe,B=xe,a.getReversed()&&(fe=-fe,xe=-xe),n.polygonOffset(fe,xe))):et(n.POLYGON_OFFSET_FILL)}function Pt(G){G?De(n.SCISSOR_TEST):et(n.SCISSOR_TEST)}function Gt(G){G===void 0&&(G=n.TEXTURE0+Z-1),te!==G&&(n.activeTexture(G),te=G)}function $(G,fe,xe){xe===void 0&&(te===null?xe=n.TEXTURE0+Z-1:xe=te);let we=re[xe];we===void 0&&(we={type:void 0,texture:void 0},re[xe]=we),(we.type!==G||we.texture!==fe)&&(te!==xe&&(n.activeTexture(xe),te=xe),n.bindTexture(G,fe||qe[G]),we.type=G,we.texture=fe)}function vn(){let G=re[te];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function wt(){try{n.compressedTexImage2D(...arguments)}catch(G){pt("WebGLState:",G)}}function Jt(){try{n.compressedTexImage3D(...arguments)}catch(G){pt("WebGLState:",G)}}function Ce(){try{n.texSubImage2D(...arguments)}catch(G){pt("WebGLState:",G)}}function nn(){try{n.texSubImage3D(...arguments)}catch(G){pt("WebGLState:",G)}}function Ge(){try{n.compressedTexSubImage2D(...arguments)}catch(G){pt("WebGLState:",G)}}function We(){try{n.compressedTexSubImage3D(...arguments)}catch(G){pt("WebGLState:",G)}}function I(){try{n.texStorage2D(...arguments)}catch(G){pt("WebGLState:",G)}}function A(){try{n.texStorage3D(...arguments)}catch(G){pt("WebGLState:",G)}}function ee(){try{n.texImage2D(...arguments)}catch(G){pt("WebGLState:",G)}}function ye(){try{n.texImage3D(...arguments)}catch(G){pt("WebGLState:",G)}}function ae(G){return p[G]!==void 0?p[G]:n.getParameter(G)}function Pe(G,fe){p[G]!==fe&&(n.pixelStorei(G,fe),p[G]=fe)}function Be(G){Q.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),Q.copy(G))}function ue(G){ve.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),ve.copy(G))}function de(G,fe){let xe=c.get(fe);xe===void 0&&(xe=new WeakMap,c.set(fe,xe));let we=xe.get(G);we===void 0&&(we=n.getUniformBlockIndex(fe,G.name),n.uniformBlockBinding(fe,we,we),xe.set(G,we))}function Fe(G,fe,xe){let He=c.get(fe).get(G);l[He]!==xe&&(n.bindBufferBase(n.UNIFORM_BUFFER,He,xe),l[He]=xe)}function $e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},p={},te=null,re={},u={},l={},d=new WeakMap,g=[],S=null,x=!1,h=null,M=null,T=null,_=null,v=null,b=null,m=null,E=new Oe(0,0,0),D=0,C=!1,U=null,O=null,H=null,P=null,B=null,Q.set(0,0,n.canvas.width,n.canvas.height),ve.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:De,disable:et,bindFramebuffer:kt,getBoundFramebuffer:ge,drawBuffers:_e,useProgram:xt,setBlending:Re,setMaterial:Ye,setFlipSided:Ne,setCullFace:rt,setLineWidth:Je,setPolygonOffset:St,setScissorTest:Pt,activeTexture:Gt,bindTexture:$,unbindTexture:vn,compressedTexImage2D:wt,compressedTexImage3D:Jt,texImage2D:ee,texImage3D:ye,pixelStorei:Pe,getParameter:ae,updateUBOMapping:de,uniformBlockBinding:Fe,texStorage2D:I,texStorage3D:A,texSubImage2D:Ce,texSubImage3D:nn,compressedTexSubImage2D:Ge,compressedTexSubImage3D:We,scissor:Be,viewport:ue,reset:$e}}function ey(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,f=new WeakMap,p=new Set,u,d=new WeakMap,g=new Set,S=new FinalizationRegistry(I=>g.delete(I)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(I,A){return x?new OffscreenCanvas(I,A):Oa("canvas")}function M(I,A,ee){let ye=1,ae=We(I);if((ae.width>ee||ae.height>ee)&&(ye=ee/Math.max(ae.width,ae.height)),ye<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Pe=Math.floor(ye*ae.width),Be=Math.floor(ye*ae.height);u===void 0&&(u=h(Pe,Be));let ue=A?h(Pe,Be):u;return ue.width=Pe,ue.height=Be,ue.getContext("2d").drawImage(I,0,0,Pe,Be),ft("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Pe+"x"+Be+")."),ue}else return"data"in I&&ft("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),I;return I}function T(I){return I.type===Kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function _(I){n.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(I,A,ee,ye,ae,Pe=!1){if(I!==null){if(n[I]!==void 0)return n[I];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Be;ye&&(Be=e.get("EXT_texture_norm16"),Be||ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=A;if(A===n.RED&&(ee===n.FLOAT&&(ue=n.R32F),ee===n.HALF_FLOAT&&(ue=n.R16F),ee===n.UNSIGNED_BYTE&&(ue=n.R8),ee===n.UNSIGNED_SHORT&&Be&&(ue=Be.R16_EXT),ee===n.SHORT&&Be&&(ue=Be.R16_SNORM_EXT)),A===n.RED_INTEGER&&(ee===n.UNSIGNED_BYTE&&(ue=n.R8UI),ee===n.UNSIGNED_SHORT&&(ue=n.R16UI),ee===n.UNSIGNED_INT&&(ue=n.R32UI),ee===n.BYTE&&(ue=n.R8I),ee===n.SHORT&&(ue=n.R16I),ee===n.INT&&(ue=n.R32I)),A===n.RG&&(ee===n.FLOAT&&(ue=n.RG32F),ee===n.HALF_FLOAT&&(ue=n.RG16F),ee===n.UNSIGNED_BYTE&&(ue=n.RG8),ee===n.UNSIGNED_SHORT&&Be&&(ue=Be.RG16_EXT),ee===n.SHORT&&Be&&(ue=Be.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(ee===n.UNSIGNED_BYTE&&(ue=n.RG8UI),ee===n.UNSIGNED_SHORT&&(ue=n.RG16UI),ee===n.UNSIGNED_INT&&(ue=n.RG32UI),ee===n.BYTE&&(ue=n.RG8I),ee===n.SHORT&&(ue=n.RG16I),ee===n.INT&&(ue=n.RG32I)),A===n.RGB_INTEGER&&(ee===n.UNSIGNED_BYTE&&(ue=n.RGB8UI),ee===n.UNSIGNED_SHORT&&(ue=n.RGB16UI),ee===n.UNSIGNED_INT&&(ue=n.RGB32UI),ee===n.BYTE&&(ue=n.RGB8I),ee===n.SHORT&&(ue=n.RGB16I),ee===n.INT&&(ue=n.RGB32I)),A===n.RGBA_INTEGER&&(ee===n.UNSIGNED_BYTE&&(ue=n.RGBA8UI),ee===n.UNSIGNED_SHORT&&(ue=n.RGBA16UI),ee===n.UNSIGNED_INT&&(ue=n.RGBA32UI),ee===n.BYTE&&(ue=n.RGBA8I),ee===n.SHORT&&(ue=n.RGBA16I),ee===n.INT&&(ue=n.RGBA32I)),A===n.RGB&&(ee===n.UNSIGNED_SHORT&&Be&&(ue=Be.RGB16_EXT),ee===n.SHORT&&Be&&(ue=Be.RGB16_SNORM_EXT),ee===n.UNSIGNED_INT_5_9_9_9_REV&&(ue=n.RGB9_E5),ee===n.UNSIGNED_INT_10F_11F_11F_REV&&(ue=n.R11F_G11F_B10F)),A===n.RGBA){let de=Pe?Fa:Ct.getTransfer(ae);ee===n.FLOAT&&(ue=n.RGBA32F),ee===n.HALF_FLOAT&&(ue=n.RGBA16F),ee===n.UNSIGNED_BYTE&&(ue=de===Xt?n.SRGB8_ALPHA8:n.RGBA8),ee===n.UNSIGNED_SHORT&&Be&&(ue=Be.RGBA16_EXT),ee===n.SHORT&&Be&&(ue=Be.RGBA16_SNORM_EXT),ee===n.UNSIGNED_SHORT_4_4_4_4&&(ue=n.RGBA4),ee===n.UNSIGNED_SHORT_5_5_5_1&&(ue=n.RGB5_A1)}return(ue===n.R16F||ue===n.R32F||ue===n.RG16F||ue===n.RG32F||ue===n.RGBA16F||ue===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function m(I,A){let ee;return I?A===null||A===Ei||A===hr?ee=n.DEPTH24_STENCIL8:A===Kn?ee=n.DEPTH32F_STENCIL8:A===ta&&(ee=n.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ei||A===hr?ee=n.DEPTH_COMPONENT24:A===Kn?ee=n.DEPTH_COMPONENT32F:A===ta&&(ee=n.DEPTH_COMPONENT16),ee}function E(I,A){return T(I)===!0||I.isFramebufferTexture&&I.minFilter!==mn&&I.minFilter!==Zn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function D(I){let A=new WeakRef(I);i.get(I).__ref=A,g.add(A),S.register(I,A,A)}function C(I){let A=i.get(I).__ref;A!==void 0&&(g.delete(A),S.unregister(A))}function U(I){H(I.target)}function O(I){P(I.target)}function H(I){I.removeEventListener("dispose",U),C(I),Z(I),I.isVideoTexture&&f.delete(I),I.isHTMLTexture&&p.delete(I)}function P(I){I.removeEventListener("dispose",O),C(I),ie(I)}function B(){for(let I of g){let A=I.deref();A!==void 0&&(A.isRenderTarget===!0?P(A):H(A))}g.clear(),p.clear()}function Z(I){let A=i.get(I);if(A.__webglInit===void 0)return;let ee=I.source,ye=d.get(ee);if(ye){let ae=ye[A.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&J(I),Object.keys(ye).length===0&&d.delete(ee)}i.remove(I)}function J(I){let A=i.get(I);n.deleteTexture(A.__webglTexture);let ee=I.source,ye=d.get(ee);delete ye[A.__cacheKey],a.memory.textures--}function ie(I){let A=i.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();let ee=I.depthTexture;if(ee&&ee.renderTarget===I&&H(ee),I.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(A.__webglFramebuffer[ae]))for(let Pe=0;Pe<A.__webglFramebuffer[ae].length;Pe++)n.deleteFramebuffer(A.__webglFramebuffer[ae][Pe]);else n.deleteFramebuffer(A.__webglFramebuffer[ae]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ae])}else{if(Array.isArray(A.__webglFramebuffer))for(let ae=0;ae<A.__webglFramebuffer.length;ae++)n.deleteFramebuffer(A.__webglFramebuffer[ae]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ae=0;ae<A.__webglColorRenderbuffer.length;ae++)A.__webglColorRenderbuffer[ae]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ae]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ye=I.textures;for(let ae=0,Pe=ye.length;ae<Pe;ae++){let Be=i.get(ye[ae]);Be.__webglTexture&&(n.deleteTexture(Be.__webglTexture),a.memory.textures--),i.remove(ye[ae])}i.remove(I)}let V=0;function te(){V=0}function re(){return V}function oe(I){V=I}function Ee(){let I=V;return I>=s.maxTextures&&ft("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,I}function Q(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function ve(I,A){let ee=i.get(I);if(I.isVideoTexture&&nn(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&ee.__version!==I.version){let ye=I.image;if(ye===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(ee,I,A);return}}else I.isExternalTexture&&(ee.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture,n.TEXTURE0+A)}function Ae(I,A){let ee=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ee.__version!==I.version){Re(ee,I,A);return}else I.isExternalTexture&&(ee.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ee.__webglTexture,n.TEXTURE0+A)}function qe(I,A){let ee=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ee.__version!==I.version){Re(ee,I,A);return}t.bindTexture(n.TEXTURE_3D,ee.__webglTexture,n.TEXTURE0+A)}function De(I,A){let ee=i.get(I);if(I.version>0&&ee.__version!==I.version){Ye(ee,I,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture,n.TEXTURE0+A)}let et={[Di]:n.REPEAT,[Pi]:n.CLAMP_TO_EDGE,[Gl]:n.MIRRORED_REPEAT},kt={[mn]:n.NEAREST,[mc]:n.NEAREST_MIPMAP_NEAREST,[du]:n.NEAREST_MIPMAP_LINEAR,[Zn]:n.LINEAR,[Sd]:n.LINEAR_MIPMAP_NEAREST,[cr]:n.LINEAR_MIPMAP_LINEAR},ge={[wd]:n.NEVER,[Su]:n.ALWAYS,[Ad]:n.LESS,[yu]:n.LEQUAL,[Rd]:n.EQUAL,[Mu]:n.GEQUAL,[Cd]:n.GREATER,[Id]:n.NOTEQUAL};function _e(I,A){let ee=A.magFilter,ye=A.minFilter;if(A.type===Kn&&A.format!==Ni&&A.format!==ki&&e.has("OES_texture_float_linear")===!1&&((ee!==mn||ye!==mn&&ye!==mc)&&Li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ee=mn,ye=ye!==mn&&ye!==Zn&&A.mipmaps.length>0?mc:mn),n.texParameteri(I,n.TEXTURE_WRAP_S,et[A.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,et[A.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,et[A.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,kt[ee]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,kt[ye]),A.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ge[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===mn||A.minFilter!==du&&A.minFilter!==cr||A.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function xt(I,A){let ee=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",U),D(A));let ye=A.source,ae=d.get(ye);ae===void 0&&(ae={},d.set(ye,ae));let Pe=Q(A);if(Pe!==I.__cacheKey){ae[Pe]===void 0&&(ae[Pe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,ee=!0),ae[Pe].usedTimes++;let Be=ae[I.__cacheKey];Be!==void 0&&(ae[I.__cacheKey].usedTimes--,Be.usedTimes===0&&J(A)),I.__cacheKey=Pe,I.__webglTexture=ae[Pe].texture}return ee}function ce(I,A,ee){return Math.floor(Math.floor(I/ee)/A)}function Se(I,A,ee,ye){let Pe=I.updateRanges;if(Pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,ee,ye,A.data);else{Pe.sort(($e,G)=>$e.start-G.start);let Be=0;for(let $e=1;$e<Pe.length;$e++){let G=Pe[Be],fe=Pe[$e],xe=G.start+G.count,we=ce(fe.start,A.width,4),He=ce(G.start,A.width,4);fe.start<=xe+1&&we===He&&ce(fe.start+fe.count-1,A.width,4)===we?G.count=Math.max(G.count,fe.start+fe.count-G.start):(++Be,Pe[Be]=fe)}Pe.length=Be+1;let ue=t.getParameter(n.UNPACK_ROW_LENGTH),de=t.getParameter(n.UNPACK_SKIP_PIXELS),Fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let $e=0,G=Pe.length;$e<G;$e++){let fe=Pe[$e],xe=Math.floor(fe.start/4),we=Math.ceil(fe.count/4),He=xe%A.width,ze=Math.floor(xe/A.width),lt=we,be=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,He),t.pixelStorei(n.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(n.TEXTURE_2D,0,He,ze,lt,be,ee,ye,A.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ue),t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,Fe)}}function Re(I,A,ee){let ye=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ye=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ye=n.TEXTURE_3D);let ae=xt(I,A),Pe=A.source;t.bindTexture(ye,I.__webglTexture,n.TEXTURE0+ee);let Be=i.get(Pe);if(Pe.version!==Be.__version||ae===!0){if(t.activeTexture(n.TEXTURE0+ee),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let be=Ct.getPrimaries(Ct.workingColorSpace),bt=A.colorSpace===ms?null:Ct.getPrimaries(A.colorSpace),je=A.colorSpace===ms||be===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let de=M(A.image,!1,s.maxTextureSize);de=Ge(A,de);let Fe=r.convert(A.format,A.colorSpace),$e=r.convert(A.type),G=b(A.internalFormat,Fe,$e,A.normalized,A.colorSpace,A.isVideoTexture);_e(ye,A);let fe,xe=A.mipmaps,we=A.isVideoTexture!==!0,He=Be.__version===void 0||ae===!0,ze=Pe.dataReady,lt=E(A,de);if(A.isDepthTexture)G=m(A.format===ki,A.type),He&&(we?t.texStorage2D(n.TEXTURE_2D,1,G,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,G,de.width,de.height,0,Fe,$e,null));else if(A.isDataTexture)if(xe.length>0){we&&He&&t.texStorage2D(n.TEXTURE_2D,lt,G,xe[0].width,xe[0].height);for(let be=0,bt=xe.length;be<bt;be++)fe=xe[be],we?ze&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,fe.width,fe.height,Fe,$e,fe.data):t.texImage2D(n.TEXTURE_2D,be,G,fe.width,fe.height,0,Fe,$e,fe.data);A.generateMipmaps=!1}else we?(He&&t.texStorage2D(n.TEXTURE_2D,lt,G,de.width,de.height),ze&&Se(A,de,Fe,$e)):t.texImage2D(n.TEXTURE_2D,0,G,de.width,de.height,0,Fe,$e,de.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){we&&He&&t.texStorage3D(n.TEXTURE_2D_ARRAY,lt,G,xe[0].width,xe[0].height,de.depth);for(let be=0,bt=xe.length;be<bt;be++)if(fe=xe[be],A.format!==Ti)if(Fe!==null)if(we){if(ze)if(A.layerUpdates.size>0){let je=Lu(fe.width,fe.height,A.format,A.type);for(let ke of A.layerUpdates){let Et=fe.data.subarray(ke*je/fe.data.BYTES_PER_ELEMENT,(ke+1)*je/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,ke,fe.width,fe.height,1,Fe,Et)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,fe.width,fe.height,de.depth,Fe,fe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,be,G,fe.width,fe.height,de.depth,0,fe.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?ze&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,fe.width,fe.height,de.depth,Fe,$e,fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,be,G,fe.width,fe.height,de.depth,0,Fe,$e,fe.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{we&&He&&t.texStorage2D(n.TEXTURE_2D,lt,G,xe[0].width,xe[0].height);for(let be=0,bt=xe.length;be<bt;be++)fe=xe[be],A.format!==Ti?Fe!==null?we?ze&&t.compressedTexSubImage2D(n.TEXTURE_2D,be,0,0,fe.width,fe.height,Fe,fe.data):t.compressedTexImage2D(n.TEXTURE_2D,be,G,fe.width,fe.height,0,fe.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?ze&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,fe.width,fe.height,Fe,$e,fe.data):t.texImage2D(n.TEXTURE_2D,be,G,fe.width,fe.height,0,Fe,$e,fe.data)}else if(A.isDataArrayTexture)if(we){if(He&&t.texStorage3D(n.TEXTURE_2D_ARRAY,lt,G,de.width,de.height,de.depth),ze)if(A.layerUpdates.size>0){let be=Lu(de.width,de.height,A.format,A.type);for(let bt of A.layerUpdates){let je=de.data.subarray(bt*be/de.data.BYTES_PER_ELEMENT,(bt+1)*be/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,bt,de.width,de.height,1,Fe,$e,je)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Fe,$e,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,G,de.width,de.height,de.depth,0,Fe,$e,de.data);else if(A.isData3DTexture)we?(He&&t.texStorage3D(n.TEXTURE_3D,lt,G,de.width,de.height,de.depth),ze&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Fe,$e,de.data)):t.texImage3D(n.TEXTURE_3D,0,G,de.width,de.height,de.depth,0,Fe,$e,de.data);else if(A.isFramebufferTexture){if(He)if(we)t.texStorage2D(n.TEXTURE_2D,lt,G,de.width,de.height);else{let be=de.width,bt=de.height;for(let je=0;je<lt;je++)t.texImage2D(n.TEXTURE_2D,je,G,be,bt,0,Fe,$e,null),be>>=1,bt>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let be=n.canvas;if(be.getAttribute("content")!=="drawable"&&be.setAttribute("content","drawable"),de.hasAttribute("drawable")||de.setAttribute("drawable",""),de.parentNode!==be){be.appendChild(de),p.add(A),be.onpaint=Et=>{let hn=Et.changedElements;for(let _n of p)hn.includes(_n.image)&&(_n.needsUpdate=!0)},be.requestPaint();return}let bt;try{bt=be.getElementImageDefaultSize(de)}catch(Et){if(Et.name!=="InvalidStateError")throw Et;be.requestPaint();return}let je=Math.ceil(bt.width),ke=Math.ceil(bt.height);if(je===0||ke===0)return;(He||I.__width!==je||I.__height!==ke)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,je,ke,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=je,I.__height=ke),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,de,{width:je,height:ke}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xe.length>0){if(we&&He){let be=We(xe[0]);t.texStorage2D(n.TEXTURE_2D,lt,G,be.width,be.height)}for(let be=0,bt=xe.length;be<bt;be++)fe=xe[be],we?ze&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,Fe,$e,fe):t.texImage2D(n.TEXTURE_2D,be,G,Fe,$e,fe);A.generateMipmaps=!1}else if(we){if(He){let be=We(de);t.texStorage2D(n.TEXTURE_2D,lt,G,be.width,be.height)}ze&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Fe,$e,de)}else t.texImage2D(n.TEXTURE_2D,0,G,Fe,$e,de);T(A)&&A.mipmapsAutoUpdate===!0&&_(ye),Be.__version=Pe.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Ye(I,A,ee){if(A.image.length!==6)return;let ye=xt(I,A),ae=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+ee);let Pe=i.get(ae);if(ae.version!==Pe.__version||ye===!0){t.activeTexture(n.TEXTURE0+ee);let Be=Ct.getPrimaries(Ct.workingColorSpace),ue=A.colorSpace===ms?null:Ct.getPrimaries(A.colorSpace),de=A.colorSpace===ms||Be===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Fe=A.isCompressedTexture||A.image[0].isCompressedTexture,$e=A.image[0]&&A.image[0].isDataTexture,G=[];for(let ke=0;ke<6;ke++)!Fe&&!$e?G[ke]=M(A.image[ke],!0,s.maxCubemapSize):G[ke]=$e?A.image[ke].image:A.image[ke],G[ke]=Ge(A,G[ke]);let fe=G[0],xe=r.convert(A.format,A.colorSpace),we=r.convert(A.type),He=b(A.internalFormat,xe,we,A.normalized,A.colorSpace),ze=A.isVideoTexture!==!0,lt=Pe.__version===void 0||ye===!0,be=ae.dataReady,bt=E(A,fe);_e(n.TEXTURE_CUBE_MAP,A);let je;if(A.isDepthTexture){if(He=m(A.format===ki,A.type),lt)if(ze)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,He,fe.width,fe.height);else for(let ke=0;ke<6;ke++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,He,fe.width,fe.height,0,xe,we,null)}else if(Fe){ze&&lt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,bt,He,fe.width,fe.height);for(let ke=0;ke<6;ke++){je=G[ke].mipmaps;for(let Et=0;Et<je.length;Et++){let hn=je[Et];A.format!==Ti?xe!==null?ze?be&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Et,0,0,hn.width,hn.height,xe,hn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Et,He,hn.width,hn.height,0,hn.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Et,0,0,hn.width,hn.height,xe,we,hn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Et,He,hn.width,hn.height,0,xe,we,hn.data)}}}else{if(je=A.mipmaps,ze&&lt){je.length>0&&bt++;let ke=We(G[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,bt,He,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if($e){ze?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,G[ke].width,G[ke].height,xe,we,G[ke].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,He,G[ke].width,G[ke].height,0,xe,we,G[ke].data);for(let Et=0;Et<je.length;Et++){let _n=je[Et].image[ke].image;ze?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Et+1,0,0,_n.width,_n.height,xe,we,_n.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Et+1,He,_n.width,_n.height,0,xe,we,_n.data)}}else{ze?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,xe,we,G[ke]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,He,xe,we,G[ke]);for(let Et=0;Et<je.length;Et++){let hn=je[Et];ze?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Et+1,0,0,xe,we,hn.image[ke]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Et+1,He,xe,we,hn.image[ke])}}}T(A)&&A.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),Pe.__version=ae.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Ne(I,A,ee,ye,ae,Pe){let Be=r.convert(ee.format,ee.colorSpace),ue=r.convert(ee.type),de=b(ee.internalFormat,Be,ue,ee.normalized,ee.colorSpace),Fe=i.get(A),$e=i.get(ee);if($e.__renderTarget=A,!Fe.__hasExternalTextures){let G=Math.max(1,A.width>>Pe),fe=Math.max(1,A.height>>Pe);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,Pe,de,G,fe,A.depth,0,Be,ue,null):t.texImage2D(ae,Pe,de,G,fe,0,Be,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Ce(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,ae,$e.__webglTexture,0,Jt(A)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ye,ae,$e.__webglTexture,Pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(I,A,ee){if(n.bindRenderbuffer(n.RENDERBUFFER,I),A.depthBuffer){let ye=A.depthTexture,ae=ye&&ye.isDepthTexture?ye.type:null,Pe=m(A.stencilBuffer,ae),Be=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ce(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Jt(A),Pe,A.width,A.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,Jt(A),Pe,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Be,n.RENDERBUFFER,I)}else{let ye=A.textures;for(let ae=0;ae<ye.length;ae++){let Pe=ye[ae],Be=r.convert(Pe.format,Pe.colorSpace),ue=r.convert(Pe.type),de=b(Pe.internalFormat,Be,ue,Pe.normalized,Pe.colorSpace);Ce(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Jt(A),de,A.width,A.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,Jt(A),de,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,de,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Je(I,A,ee){let ye=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=i.get(A.depthTexture);ae.__renderTarget=A;let Pe=ye?A.depthTexture.image[0]:A.depthTexture.image;(!ae.__webglTexture||Pe.width!==A.width||Pe.height!==A.height)&&(Pe.width=A.width,Pe.height=A.height,A.depthTexture.needsUpdate=!0),ye?De(A.depthTexture,0):ve(A.depthTexture,0);let Be=ae.__webglTexture,ue=Jt(A),de=ye?n.TEXTURE_CUBE_MAP_POSITIVE_X+ee:n.TEXTURE_2D,Fe=A.depthTexture.format===ki?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ni)Ce(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Fe,de,Be,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,Fe,de,Be,0);else if(A.depthTexture.format===ki)Ce(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Fe,de,Be,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,Fe,de,Be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function St(I){let A=i.get(I),ee=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let ye=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ye){let ae=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ye.removeEventListener("dispose",ae)};ye.addEventListener("dispose",ae),A.__depthDisposeCallback=ae}A.__boundDepthTexture=ye}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(ee)for(let ye=0;ye<6;ye++)Je(A.__webglFramebuffer[ye],I,ye);else I.texture.mipmaps.length>0?Je(A.__webglFramebuffer[0],I,0):Je(A.__webglFramebuffer,I,0);else if(ee){A.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ye]),A.__webglDepthbuffer[ye]===void 0)A.__webglDepthbuffer[ye]=n.createRenderbuffer(),rt(A.__webglDepthbuffer[ye],I,!1);else{let ae=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=A.__webglDepthbuffer[ye];n.bindRenderbuffer(n.RENDERBUFFER,Pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,Pe)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),rt(A.__webglDepthbuffer,I,!1);else{let ae=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,Pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(I,A,ee){let ye=i.get(I);A!==void 0&&Ne(ye.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ee!==void 0&&St(I)}function Gt(I){let A=I.texture,ee=i.get(I),ye=i.get(A);I.addEventListener("dispose",O),D(I);let ae=I.textures,Pe=I.isWebGLCubeRenderTarget===!0,Be=ae.length>1;if(Be||(ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture()),ye.__version=A.version,a.memory.textures++),Pe){ee.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(A.mipmaps.length>0){ee.__webglFramebuffer[ue]=[];for(let de=0;de<A.mipmaps.length;de++)ee.__webglFramebuffer[ue][de]=n.createFramebuffer()}else ee.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(A.mipmaps.length>0){ee.__webglFramebuffer=[];for(let ue=0;ue<A.mipmaps.length;ue++)ee.__webglFramebuffer[ue]=n.createFramebuffer()}else ee.__webglFramebuffer=n.createFramebuffer();if(Be)for(let ue=0,de=ae.length;ue<de;ue++){let Fe=i.get(ae[ue]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&Ce(I)===!1){ee.__webglMultisampledFramebuffer=n.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let ue=0;ue<ae.length;ue++){let de=ae[ue];ee.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ee.__webglColorRenderbuffer[ue]);let Fe=r.convert(de.format,de.colorSpace),$e=r.convert(de.type),G=b(de.internalFormat,Fe,$e,de.normalized,de.colorSpace,I.isXRRenderTarget===!0),fe=Jt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,G,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,ee.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(ee.__webglDepthRenderbuffer=n.createRenderbuffer(),rt(ee.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(n.TEXTURE_CUBE_MAP,ye.__webglTexture),_e(n.TEXTURE_CUBE_MAP,A);for(let ue=0;ue<6;ue++)if(A.mipmaps.length>0)for(let de=0;de<A.mipmaps.length;de++)Ne(ee.__webglFramebuffer[ue][de],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,de);else Ne(ee.__webglFramebuffer[ue],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);T(A)?_(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Be){for(let ue=0,de=ae.length;ue<de;ue++){let Fe=ae[ue],$e=i.get(Fe),G=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(G=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(G,$e.__webglTexture),_e(G,Fe),Ne(ee.__webglFramebuffer,I,Fe,n.COLOR_ATTACHMENT0+ue,G,0),T(Fe)&&_(G)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ue=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,ye.__webglTexture),_e(ue,A),A.mipmaps.length>0)for(let de=0;de<A.mipmaps.length;de++)Ne(ee.__webglFramebuffer[de],I,A,n.COLOR_ATTACHMENT0,ue,de);else Ne(ee.__webglFramebuffer,I,A,n.COLOR_ATTACHMENT0,ue,0);T(A)?_(ue):A.mipmaps.length>0&&n.texParameteri(ue,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&St(I)}function $(I){let A=I.textures;for(let ee=0,ye=A.length;ee<ye;ee++){let ae=A[ee];if(T(ae)&&ae.mipmapsAutoUpdate===!0){let Pe=v(I),Be=i.get(ae).__webglTexture;t.bindTexture(Pe,Be),_(Pe),t.unbindTexture()}}}let vn=[];function wt(I){if(I.samples>0){if(Ce(I)===!1){let A=I.textures,ee=I.width,ye=I.height,ae=n.COLOR_BUFFER_BIT,Pe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Be=i.get(I),ue=A.length>1;if(ue)for(let Fe=0;Fe<A.length;Fe++)t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Fe=0;Fe<A.length;Fe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Be.__webglColorRenderbuffer[Fe]);let $e=i.get(A[Fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$e,0)}n.blitFramebuffer(0,0,ee,ye,0,0,ee,ye,ae,n.NEAREST),l===!0&&(vn.length=0,vn.push(n.COLOR_ATTACHMENT0+Fe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&vn.push(Pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,vn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let Fe=0;Fe<A.length;Fe++){t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,Be.__webglColorRenderbuffer[Fe]);let $e=i.get(A[Fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,$e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let A=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Jt(I){return Math.min(s.maxSamples,I.samples)}function Ce(I){let A=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function nn(I){let A=a.render.frame;f.get(I)!==A&&(f.set(I,A),I.update())}function Ge(I,A){let ee=I.colorSpace,ye=I.format,ae=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ee!==Ua&&ee!==ms&&(Ct.getTransfer(ee)===Xt?(ye!==Ti||ae!==ti)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",ee)),A}function We(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Ee,this.resetTextureUnits=te,this.getTextureUnits=re,this.setTextureUnits=oe,this.setTexture2D=ve,this.setTexture2DArray=Ae,this.setTexture3D=qe,this.setTextureCube=De,this.rebindTextures=Pt,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=Ce,this.dispose=B}function ty(n,e){function t(i,s=ms){let r,a=Ct.getTransfer(s);if(i===ti)return n.UNSIGNED_BYTE;if(i===xc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_c)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===pu)return n.BYTE;if(i===mu)return n.SHORT;if(i===ta)return n.UNSIGNED_SHORT;if(i===gc)return n.INT;if(i===Ei)return n.UNSIGNED_INT;if(i===Kn)return n.FLOAT;if(i===Sn)return n.HALF_FLOAT;if(i===_u)return n.ALPHA;if(i===vu)return n.RGB;if(i===Ti)return n.RGBA;if(i===Ni)return n.DEPTH_COMPONENT;if(i===ki)return n.DEPTH_STENCIL;if(i===vc)return n.RED;if(i===yc)return n.RED_INTEGER;if(i===Ps)return n.RG;if(i===Mc)return n.RG_INTEGER;if(i===Sc)return n.RGBA_INTEGER;if(i===yo||i===Mo||i===So||i===bo)if(a===Xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bc||i===Ec||i===Tc||i===wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ac||i===Rc||i===Cc||i===Ic||i===Pc||i===Eo||i===Lc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ac||i===Rc)return a===Xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Cc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ic)return r.COMPRESSED_R11_EAC;if(i===Pc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Eo)return r.COMPRESSED_RG11_EAC;if(i===Lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Dc||i===Nc||i===Uc||i===Fc||i===Oc||i===Bc||i===Hc||i===zc||i===kc||i===Gc||i===Vc||i===Wc||i===Xc||i===qc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Dc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Uc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yc||i===Zc||i===Jc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Yc)return a===Xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$c||i===Kc||i===To||i===Qc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===$c)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===To)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iy=`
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

}`,Gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new $a(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new en({vertexShader:ny,fragmentShader:iy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new Yt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vu=class extends Ui{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,p=null,u=null,d=null,g=null,S=typeof XRWebGLBinding<"u",x=new Gu,h={},M=t.getContextAttributes(),T=null,_=null,v=[],b=[],m=new me,E=null,D=null,C=new En;C.viewport=new jt;let U=new En;U.viewport=new jt;let O=[C,U],H=new pc,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ve=v[Q];return ve===void 0&&(ve=new kr,v[Q]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(Q){let ve=v[Q];return ve===void 0&&(ve=new kr,v[Q]=ve),ve.getGripSpace()},this.getHand=function(Q){let ve=v[Q];return ve===void 0&&(ve=new kr,v[Q]=ve),ve.getHandSpace()};function Z(Q){let ve=b.indexOf(Q.inputSource);if(ve===-1)return;let Ae=v[ve];Ae!==void 0&&(Ae.update(Q.inputSource,Q.frame,c||a),Ae.dispatchEvent({type:Q.type,data:Q.inputSource}))}function J(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",ie);for(let Q=0;Q<v.length;Q++){let ve=b[Q];ve!==null&&(b[Q]=null,v[Q].disconnect(ve))}P=null,B=null,x.reset();for(let Q in h)delete h[Q];if(e.setRenderTarget(T),d=null,u=null,p=null,s=null,_=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(m.width,m.height,!1),D!==null){let Q=D.camera;Q.fov=D.fov,Q.zoom=D.zoom,Q.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",J),s.addEventListener("inputsourceschange",ie),M.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(m),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,qe=null,De=null;M.depth&&(De=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=M.stencil?ki:Ni,qe=M.stencil?hr:Ei);let et={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(et),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new gn(u.textureWidth,u.textureHeight,{format:Ti,type:ti,depthTexture:new hs(u.textureWidth,u.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ae={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new gn(d.framebufferWidth,d.framebufferHeight,{format:Ti,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ee.setContext(s),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ie(Q){for(let ve=0;ve<Q.removed.length;ve++){let Ae=Q.removed[ve],qe=b.indexOf(Ae);qe>=0&&(b[qe]=null,v[qe].disconnect(Ae))}for(let ve=0;ve<Q.added.length;ve++){let Ae=Q.added[ve],qe=b.indexOf(Ae);if(qe===-1){for(let et=0;et<v.length;et++)if(et>=b.length){b.push(Ae),qe=et;break}else if(b[et]===null){b[et]=Ae,qe=et;break}if(qe===-1)break}let De=v[qe];De&&De.connect(Ae)}}function V(Q,ve){ve===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ve.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ve=Q.near,Ae=Q.far;x.texture!==null&&(x.depthNear>0&&(ve=x.depthNear),x.depthFar>0&&(Ae=x.depthFar)),H.near=U.near=C.near=ve,H.far=U.far=C.far=Ae,(P!==H.near||B!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),P=H.near,B=H.far),H.layers.mask=Q.layers.mask|6,C.layers.mask=H.layers.mask&-5,U.layers.mask=H.layers.mask&-3;let qe=Q.parent,De=H.cameras;V(H,qe);for(let et=0;et<De.length;et++)V(De[et],qe);H.projectionMatrix.copy(C.projectionMatrix),H.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&Q.isPerspectiveCamera&&(D={camera:Q,fov:Q.fov,zoom:Q.zoom}),te(Q,H,qe)};function te(Q,ve,Ae){Ae===null?Q.matrix.copy(ve.matrixWorld):(Q.matrix.copy(Ae.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ve.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ve.projectionMatrix),Q.projectionMatrixInverse.copy(ve.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Hr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(H)},this.getCameraTexture=function(Q){return h[Q]};let re=null;function oe(Q,ve){if(f=ve.getViewerPose(c||a),g=ve,f!==null){let Ae=f.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let qe=!1;Ae.length!==H.cameras.length&&(H.cameras.length=0,qe=!0);for(let ge=0;ge<Ae.length;ge++){let _e=Ae[ge],xt=null;if(d!==null)xt=d.getViewport(_e);else{let Se=p.getViewSubImage(u,_e);xt=Se.viewport,ge===0&&(e.setRenderTargetTextures(_,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(_))}let ce=O[ge];ce===void 0&&(ce=new En,ce.layers.enable(ge),ce.viewport=new jt,O[ge]=ce),ce.matrix.fromArray(_e.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(_e.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(xt.x,xt.y,xt.width,xt.height),ge===0&&(H.matrix.copy(ce.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),qe===!0&&H.cameras.push(ce)}let De=s.enabledFeatures;if(De&&De.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){p=i.getBinding();let ge=p.getDepthInformation(Ae[0]);ge&&ge.isValid&&ge.texture&&x.init(ge,s.renderState)}if(De&&De.includes("camera-access")&&S){e.state.unbindTexture(),p=i.getBinding();for(let ge=0;ge<Ae.length;ge++){let _e=Ae[ge].camera;if(_e){let xt=h[_e];xt||(xt=new $a,h[_e]=xt);let ce=p.getCameraImage(_e);xt.sourceTexture=ce}}}}for(let Ae=0;Ae<v.length;Ae++){let qe=b[Ae],De=v[Ae];qe!==null&&De!==void 0&&De.update(qe,ve,c||a)}re&&re(Q,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),g=null}let Ee=new hp;Ee.setAnimationLoop(oe),this.setAnimationLoop=function(Q){re=Q},this.dispose=function(){}}},sy=new Wt,yp=new yt;yp.set(-1,0,0,0,1,0,0,0,1);function ry(n,e){function t(x,h){x.matrixAutoUpdate===!0&&x.updateMatrix(),h.value.copy(x.matrix)}function i(x,h){h.color.getRGB(x.fogColor.value,Cu(n)),h.isFog?(x.fogNear.value=h.near,x.fogFar.value=h.far):h.isFogExp2&&(x.fogDensity.value=h.density)}function s(x,h,M,T,_){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(x,h):h.isMeshLambertMaterial?(r(x,h),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(x,h),p(x,h)):h.isMeshPhongMaterial?(r(x,h),f(x,h),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(x,h),u(x,h),h.isMeshPhysicalMaterial&&d(x,h,_)):h.isMeshMatcapMaterial?(r(x,h),g(x,h)):h.isMeshDepthMaterial?r(x,h):h.isMeshDistanceMaterial?(r(x,h),S(x,h)):h.isMeshNormalMaterial?r(x,h):h.isLineBasicMaterial?(a(x,h),h.isLineDashedMaterial&&o(x,h)):h.isPointsMaterial?l(x,h,M,T):h.isSpriteMaterial?c(x,h):h.isShadowMaterial?(x.color.value.copy(h.color),x.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(x,h){x.opacity.value=h.opacity,h.color&&x.diffuse.value.copy(h.color),h.emissive&&x.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(x.map.value=h.map,t(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.bumpMap&&(x.bumpMap.value=h.bumpMap,t(h.bumpMap,x.bumpMapTransform),x.bumpScale.value=h.bumpScale,h.side===Ln&&(x.bumpScale.value*=-1)),h.normalMap&&(x.normalMap.value=h.normalMap,t(h.normalMap,x.normalMapTransform),x.normalScale.value.copy(h.normalScale),h.side===Ln&&x.normalScale.value.negate()),h.displacementMap&&(x.displacementMap.value=h.displacementMap,t(h.displacementMap,x.displacementMapTransform),x.displacementScale.value=h.displacementScale,x.displacementBias.value=h.displacementBias),h.emissiveMap&&(x.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,x.emissiveMapTransform)),h.specularMap&&(x.specularMap.value=h.specularMap,t(h.specularMap,x.specularMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest);let M=e.get(h),T=M.envMap,_=M.envMapRotation;T&&(x.envMap.value=T,x.envMapRotation.value.setFromMatrix4(sy.makeRotationFromEuler(_)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(yp),x.reflectivity.value=h.reflectivity,x.ior.value=h.ior,x.refractionRatio.value=h.refractionRatio),h.lightMap&&(x.lightMap.value=h.lightMap,x.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,x.lightMapTransform)),h.aoMap&&(x.aoMap.value=h.aoMap,x.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,x.aoMapTransform))}function a(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,h.map&&(x.map.value=h.map,t(h.map,x.mapTransform))}function o(x,h){x.dashSize.value=h.dashSize,x.totalSize.value=h.dashSize+h.gapSize,x.scale.value=h.scale}function l(x,h,M,T){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.size.value=h.size*M,x.scale.value=T*.5,h.map&&(x.map.value=h.map,t(h.map,x.uvTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function c(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.rotation.value=h.rotation,h.map&&(x.map.value=h.map,t(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function f(x,h){x.specular.value.copy(h.specular),x.shininess.value=Math.max(h.shininess,1e-4)}function p(x,h){h.gradientMap&&(x.gradientMap.value=h.gradientMap)}function u(x,h){x.metalness.value=h.metalness,h.metalnessMap&&(x.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,x.metalnessMapTransform)),x.roughness.value=h.roughness,h.roughnessMap&&(x.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,x.roughnessMapTransform)),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)}function d(x,h,M){x.ior.value=h.ior,h.diffuseRoughness>0&&(x.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),h.sheen>0&&(x.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),x.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(x.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,x.sheenColorMapTransform)),h.sheenRoughnessMap&&(x.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,x.sheenRoughnessMapTransform))),h.clearcoat>0&&(x.clearcoat.value=h.clearcoat,x.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(x.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,x.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(x.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ln&&x.clearcoatNormalScale.value.negate())),h.dispersion>0&&(x.dispersion.value=h.dispersion),h.retroreflectivity>0&&(x.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(x.iridescence.value=h.iridescence,x.iridescenceIOR.value=h.iridescenceIOR,x.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(x.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,x.iridescenceMapTransform)),h.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),h.transmission>0&&(x.transmission.value=h.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),h.transmissionMap&&(x.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,x.transmissionMapTransform)),x.thickness.value=h.thickness,h.thicknessMap&&(x.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=h.attenuationDistance,x.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(x.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(x.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=h.specularIntensity,x.specularColor.value.copy(h.specularColor),h.specularColorMap&&(x.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,x.specularColorMapTransform)),h.specularIntensityMap&&(x.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,h){h.matcap&&(x.matcap.value=h.matcap)}function S(x,h){let M=e.get(h).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ay(n,e,t,i){let s={},r={};function a(M,T){let _=T.program;i.uniformBlockBinding(M,_,s[M.id])}function o(M,T){let _=s[M.id];_===void 0&&(g(M),_=l(M),s[M.id]=_,M.addEventListener("dispose",x));let v=T.program;i.updateUBOMapping(M,v);let b=e.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let T=n.createBuffer(),_=M.__size,v=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,_,v),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(M){let T=s[M.id],_=M.uniforms,v=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let b=0,m=_.length;b<m;b++){let E=_[b];if(Array.isArray(E))for(let D=0,C=E.length;D<C;D++)f(E[D],b,D,v);else f(E,b,0,v)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,T,_,v){if(u(M,T,_,v)===!0){let b=M.__offset,m=M.value;if(Array.isArray(m)){let E=0;for(let D=0;D<m.length;D++){let C=m[D],U=S(C,!0);p(C,M.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else p(m,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,M.__data)}}function p(M,T,_){typeof M=="number"||typeof M=="boolean"?T[_]=M:M.isMatrix3?(T[_]=M.elements[0],T[_+1]=M.elements[1],T[_+2]=M.elements[2],T[_+3]=0,T[_+4]=M.elements[3],T[_+5]=M.elements[4],T[_+6]=M.elements[5],T[_+7]=0,T[_+8]=M.elements[6],T[_+9]=M.elements[7],T[_+10]=M.elements[8],T[_+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-_),_):M.toArray(T,_)}function u(M,T,_,v){let b=M.value,m=T+"_"+_;if(Array.isArray(b)){v[m]===void 0&&(v[m]=[]);let E=v[m],D=!1;for(let C=0;C<b.length;C++)d(b[C],E,C)===!0&&(D=!0);return D}return d(b,v,m)}function d(M,T,_){if(T[_]===void 0)return typeof M=="number"||typeof M=="boolean"?T[_]=M:ArrayBuffer.isView(M)?T[_]=M.slice():T[_]=M.clone(),!0;{let v=T[_];if(typeof M=="number"||typeof M=="boolean"){if(v!==M)return T[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(v.equals(M)===!1)return v.copy(M),!0}}return!1}function g(M){let T=M.uniforms,_=0,v=16;for(let m=0,E=T.length;m<E;m++){let D=Array.isArray(T[m])?T[m]:[T[m]];for(let C=0,U=D.length;C<U;C++){let O=D[C],H=Array.isArray(O.value)?O.value:[O.value],P=Array.isArray(T[m])||Array.isArray(O.value),B=_;for(let J=0,ie=H.length;J<ie;J++){let V=H[J],te=S(V,P),re=_%v,oe=re%te.boundary,Ee=re+oe;_+=oe,Ee!==0&&v-Ee<te.storage&&(_+=v-Ee),J===0&&(B=_),_+=te.storage}let Z=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Z((_-B)/Float32Array.BYTES_PER_ELEMENT),O.__offset=B}}let b=_%v;return b>0&&(_+=v-b),M.__size=_,M.__cache={},this}function S(M,T){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):ft("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function x(M){let T=M.target;T.removeEventListener("dispose",x),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function h(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:h}}var oy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function ly(){return Gi===null&&(Gi=new Wa(oy,16,16,Ps,Sn),Gi.name="DFG_LUT",Gi.minFilter=Zn,Gi.magFilter=Zn,Gi.wrapS=Pi,Gi.wrapT=Pi,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var ah=class{constructor(e={}){let{canvas:t=Pd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ti}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let S=d,x=new Set([Sc,Mc,yc]),h=new Set([ti,Ei,ta,hr,xc,_c]),M=new Uint32Array(4),T=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},v=null,b=null,m=[],E=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,O=null,H=null,P=null,B=null;this._outputColorSpace=un;let Z=0,J=0,ie=null,V=-1,te=null,re=new jt,oe=new jt,Ee=null,Q=new Oe(0),ve=0,Ae=t.width,qe=t.height,De=1,et=null,kt=null,ge=new jt(0,0,Ae,qe),_e=new jt(0,0,Ae,qe),xt=!1,ce=new bs,Se=new Yl,Re=!1,Ye=!1,Ne=new Wt,rt=new k,Je=new jt,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function Gt(){return ie===null?De:1}let $=i;function vn(y,R){return t.getContext(y,R)}let wt,Jt,Ce,nn,Ge,We,I,A,ee,ye,ae,Pe,Be,ue,de,Fe,$e,G,fe,xe,we,He,ze;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",bt,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",ke,!1),$===null){let R="webgl2";if($=vn(R,y),$===null)throw vn(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(y){throw t.removeEventListener("webglcontextlost",bt,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),pt("WebGLRenderer: "+y.message),y}function lt(){wt=new v_($),wt.init(),we=new ty($,wt),Jt=new l_($,wt,e,we),Ce=new jv($,wt),Jt.reversedDepthBuffer&&u&&Ce.buffers.depth.setReversed(!0),H=$.createFramebuffer(),P=$.createFramebuffer(),B=$.createFramebuffer(),nn=new S_($),Ge=new Hv,We=new ey($,wt,Ce,Ge,Jt,we,nn),I=new __(C),A=new M0($),He=new a_($,A),ee=new y_($,A,nn,He),ye=new E_($,ee,A,He,nn),G=new b_($,Jt,We),de=new c_(Ge),ae=new Bv(C,I,wt,Jt,He,de),Pe=new ry(C,Ge),Be=new kv,ue=new Yv(wt),$e=new r_(C,I,Ce,ye,g,l),Fe=new Qv(C,ye,Jt),ze=new ay($,nn,Jt,Ce),fe=new o_($,wt,nn),xe=new M_($,wt,nn),nn.programs=ae.programs,C.capabilities=Jt,C.extensions=wt,C.properties=Ge,C.renderLists=Be,C.shadowMap=Fe,C.state=Ce,C.info=nn}S!==ti&&(D=new w_(S,t.width,t.height,o,s,r));let be=new Vu(C,$);this.xr=be,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let y=wt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=wt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(y){y===void 0||y===De||(De=y,this.setSize(Ae,qe,!1))},this.getSize=function(y){return y.set(Ae,qe)},this.setSize=function(y,R,N=!0){if(be.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=y,qe=R,t.width=Math.floor(y*De),t.height=Math.floor(R*De),N===!0&&(t.style.width=y+"px",t.style.height=R+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,y,R)},this.getDrawingBufferSize=function(y){return y.set(Ae*De,qe*De).floor()},this.setDrawingBufferSize=function(y,R,N){Ae=y,qe=R,De=N,t.width=Math.floor(y*N),t.height=Math.floor(R*N),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,y,R)},this.setEffects=function(y){if(S===ti){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let R=0;R<y.length;R++)if(y[R].isOutputPass===!0){ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(re)},this.getViewport=function(y){return y.copy(ge)},this.setViewport=function(y,R,N,z){y.isVector4?ge.set(y.x,y.y,y.z,y.w):ge.set(y,R,N,z),Ce.viewport(re.copy(ge).multiplyScalar(Gt()).round())},this.getScissor=function(y){return y.copy(_e)},this.setScissor=function(y,R,N,z){y.isVector4?_e.set(y.x,y.y,y.z,y.w):_e.set(y,R,N,z),Ce.scissor(oe.copy(_e).multiplyScalar(Gt()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(y){Ce.setScissorTest(xt=y)},this.setOpaqueSort=function(y){et=y},this.setTransparentSort=function(y){kt=y},this.getClearColor=function(y){return y.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(y=!0,R=!0,N=!0){let z=0;if(y){let Y=!1;if(ie!==null){let se=ie.texture.format;Y=x.has(se)}if(Y){let se=ie.texture.type,pe=h.has(se),he=$e.getClearColor(),Te=$e.getClearAlpha(),Ke=he.r,Qe=he.g,Mt=he.b;pe?(M[0]=Ke,M[1]=Qe,M[2]=Mt,M[3]=Te,$.clearBufferuiv($.COLOR,0,M)):(T[0]=Ke,T[1]=Qe,T[2]=Mt,T[3]=Te,$.clearBufferiv($.COLOR,0,T))}else z|=$.COLOR_BUFFER_BIT}R&&(z|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),N&&(z|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&$.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),O=y},this.dispose=function(){t.removeEventListener("webglcontextlost",bt,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),D!==null&&D.dispose(),$e.dispose(),Be.dispose(),ue.dispose(),We.dispose(),Ge.dispose(),I.dispose(),ye.dispose(),ee.dispose(),He.dispose(),ze.dispose(),ae.dispose(),be.dispose(),be.removeEventListener("sessionstart",xa),be.removeEventListener("sessionend",Ai),Ri.stop()};function bt(y){y.preventDefault(),Ba("WebGLRenderer: Context Lost."),U=!0}function je(){Ba("WebGLRenderer: Context Restored."),U=!1;let y=nn.autoReset,R=Fe.enabled,N=Fe.autoUpdate,z=Fe.needsUpdate,Y=Fe.type;lt(),nn.autoReset=y,Fe.enabled=R,Fe.autoUpdate=N,Fe.needsUpdate=z,Fe.type=Y}function ke(y){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Et(y){let R=y.target;R.removeEventListener("dispose",Et),hn(R)}function hn(y){_n(y),Ge.remove(y)}function _n(y){let R=Ge.get(y).programs;R!==void 0&&(R.forEach(function(N){ae.releaseProgram(N)}),(y.isShaderMaterial||y.isNodeMaterial)&&ae.releaseShaderCache(y))}this.renderBufferDirect=function(y,R,N,z,Y,se){R===null&&(R=St);let pe=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,he=W(y,R,N,z,Y);Ce.setMaterial(z,pe);let Te=N.index,Ke=1;if(z.wireframe===!0){if(Te=ee.getWireframeAttribute(N),Te===void 0)return;Ke=2}let Qe=N.drawRange,Mt=N.attributes.position,Ve=Qe.start*Ke,_t=(Qe.start+Qe.count)*Ke;se!==null&&(Ve=Math.max(Ve,se.start*Ke),_t=Math.min(_t,(se.start+se.count)*Ke)),Te!==null?(Ve=Math.max(Ve,0),_t=Math.min(_t,Te.count)):Mt!=null&&(Ve=Math.max(Ve,0),_t=Math.min(_t,Mt.count));let Ft=_t-Ve;if(Ft<0||Ft===1/0)return;He.setup(Y,z,he,N,Te);let Vt,K=fe;if(Te!==null&&(Vt=A.get(Te),K=xe,K.setIndex(Vt)),Y.isMesh)z.wireframe===!0?(Ce.setLineWidth(z.wireframeLinewidth*Gt()),K.setMode($.LINES)):K.setMode($.TRIANGLES);else if(Y.isLine){let le=z.linewidth;le===void 0&&(le=1),Ce.setLineWidth(le*Gt()),Y.isLineSegments?K.setMode($.LINES):Y.isLineLoop?K.setMode($.LINE_LOOP):K.setMode($.LINE_STRIP)}else Y.isPoints?K.setMode($.POINTS):Y.isSprite&&K.setMode($.TRIANGLES);if(Y.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))K.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let le=Y._multiDrawStarts,j=Y._multiDrawCounts,Ue=Y._multiDrawCount,Le=Te?A.get(Te).bytesPerElement:1,tt=Ge.get(z).currentProgram.getUniforms();for(let it=0;it<Ue;it++)tt.setValue($,"_gl_DrawID",it),K.render(le[it]/Le,j[it])}else if(Y.isInstancedMesh)K.renderInstances(Ve,Ft,Y.count);else if(N.isInstancedBufferGeometry){let le=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,j=Math.min(N.instanceCount,le);K.renderInstances(Ve,Ft,j)}else K.render(Ve,Ft)};function Yo(y,R,N,z){O!==null&&y.isNodeMaterial&&O.setObject(z,y),Re===!0&&de.setState(y,N,!1),y.transparent===!0&&y.side===Bt&&y.forceSinglePass===!1?(y.side=Ln,y.needsUpdate=!0,Ws(y,R,z),y.side=Cs,y.needsUpdate=!0,Ws(y,R,z),y.side=Bt):Ws(y,R,z)}this.compile=function(y,R,N=null){N===null&&(N=y),O!==null&&O.renderStart(y,R,N),b=ue.get(N),b.init(R),E.push(b),N.traverseVisible(function(Y){Y.isLight&&Y.layers.test(R.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),y!==N&&y.traverseVisible(function(Y){Y.isLight&&Y.layers.test(R.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),Ye=this.localClippingEnabled,Re=de.init(this.clippingPlanes,Ye),Re===!0&&de.setGlobalState(this.clippingPlanes,R),O!==null&&Fe.render(b.state.shadowsArray,N,R);let z=new Set;return y.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let se=Y.material;if(se)if(Array.isArray(se))for(let pe=0;pe<se.length;pe++){let he=se[pe];Yo(he,N,R,Y),z.add(he)}else Yo(se,N,R,Y),z.add(se)}),b=E.pop(),O!==null&&O.renderEnd(),z},this.compileAsync=function(y,R,N=null){let z=this.compile(y,R,N);return new Promise(Y=>{function se(){if(z.forEach(function(pe){let Te=Ge.get(pe).currentProgram;(Te===void 0||Te.isReady())&&z.delete(pe)}),z.size===0){Y(y);return}setTimeout(se,10)}wt.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let ga=null;function Zo(y){ga&&ga(y)}function xa(){Ri.stop()}function Ai(){Ri.start()}let Ri=new hp;Ri.setAnimationLoop(Zo),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(y){ga=y,be.setAnimationLoop(y),y===null?Ri.stop():Ri.start()},be.addEventListener("sessionstart",xa),be.addEventListener("sessionend",Ai),this.render=function(y,R){if(R!==void 0&&R.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(y,R);let N=be.enabled===!0&&be.isPresenting===!0,z=D!==null&&(ie===null||N)&&D.begin(C,ie);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(R),R=be.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,R,ie),b=ue.get(y,E.length),b.init(R),b.state.textureUnits=We.getTextureUnits(),E.push(b),Ne.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?Se.setFromArrayCamera(R):ce.setFromProjectionMatrix(Ne,fi,R.reversedDepth),Ye=this.localClippingEnabled,Re=de.init(this.clippingPlanes,Ye),v=Be.get(y,m.length),v.init(),m.push(v),this.info.render.frame++,be.enabled===!0&&be.isPresenting===!0){let pe=C.xr.getDepthSensingMesh();pe!==null&&gr(pe,R,-1/0,C.sortObjects)}gr(y,R,0,C.sortObjects),v.finish(),O!==null&&O.updateLights(b.state.lightsArray),C.sortObjects===!0&&v.sort(et,kt),Pt=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,Pt&&$e.addToRenderList(v,y),this.info.autoReset===!0&&this.info.reset(),Re===!0&&de.beginShadows();let Y=b.state.shadowsArray;if(Fe.render(Y,y,R),Re===!0&&de.endShadows(),(z&&D.hasRenderPass())===!1){let pe=v.opaque,he=v.transmissive;if(b.setupLights(),R.isArrayCamera){let Te=R.cameras;if(he.length>0)for(let Ke=0,Qe=Te.length;Ke<Qe;Ke++){let Mt=Te[Ke];$o(pe,he,y,Mt)}Pt&&$e.render(y);for(let Ke=0,Qe=Te.length;Ke<Qe;Ke++){let Mt=Te[Ke];Jo(v,y,Mt,Mt.viewport)}}else he.length>0&&$o(pe,he,y,R),Pt&&$e.render(y),Jo(v,y,R)}ie!==null&&J===0&&(We.updateMultisampleRenderTarget(ie),We.updateRenderTargetMipmap(ie)),z&&D.end(C),y.isScene===!0&&y.onAfterRender(C,y,R),He.resetDefaultState(),V=-1,te=null,E.pop(),E.length>0?(b=E[E.length-1],We.setTextureUnits(b.state.textureUnits),Re===!0&&de.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,m.pop(),m.length>0?v=m[m.length-1]:v=null,O!==null&&O.renderEnd()};function gr(y,R,N,z){if(y.visible===!1)return;if(y.layers.test(R.layers)){if(y.isGroup)N=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(R);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){let pe=R.isArrayCamera?Se:ce;if(!y.frustumCulled||y.intersectsFrustum(pe)){z&&Je.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ne);let he=ye.update(y),Te=y.material;Te.visible&&v.push(y,he,Te,N,Je.z,null,R)}}else if(y.isMesh||y.isLine||y.isPoints){let pe=R.isArrayCamera?Se:ce;if(!y.frustumCulled||y.intersectsFrustum(pe)){let he=ye.update(y),Te=y.material;if(z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Je.copy(y.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Je.copy(he.boundingSphere.center)),Je.applyMatrix4(y.matrixWorld).applyMatrix4(Ne)),Array.isArray(Te)){let Ke=he.groups;for(let Qe=0,Mt=Ke.length;Qe<Mt;Qe++){let Ve=Ke[Qe],_t=Te[Ve.materialIndex];_t&&_t.visible&&v.push(y,he,_t,N,Je.z,Ve,R)}}else Te.visible&&v.push(y,he,Te,N,Je.z,null,R)}}}let se=y.children;for(let pe=0,he=se.length;pe<he;pe++)gr(se[pe],R,N,z)}function Jo(y,R,N,z){let{opaque:Y,transmissive:se,transparent:pe}=y;b.setupLightsView(N),Re===!0&&de.setGlobalState(C.clippingPlanes,N),z&&Ce.viewport(re.copy(z)),Y.length>0&&Vs(Y,R,N),se.length>0&&Vs(se,R,N),pe.length>0&&Vs(pe,R,N),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function $o(y,R,N,z){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[z.id]===void 0){let Ve=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[z.id]=new gn(1,1,{generateMipmaps:!0,type:Ve?Sn:ti,minFilter:cr,samples:Math.max(4,Jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}let se=b.state.transmissionRenderTarget[z.id],pe=z.viewport||re;se.setSize(pe.z*C.transmissionResolutionScale,pe.w*C.transmissionResolutionScale);let he=C.getRenderTarget(),Te=C.getActiveCubeFace(),Ke=C.getActiveMipmapLevel();C.setRenderTarget(se),C.getClearColor(Q),ve=C.getClearAlpha(),ve<1&&C.setClearColor(16777215,.5),C.clear(),Pt&&$e.render(N);let Qe=C.toneMapping;C.toneMapping=zi;let Mt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),b.setupLightsView(z),Re===!0&&de.setGlobalState(C.clippingPlanes,z),Vs(y,N,z),We.updateMultisampleRenderTarget(se),We.updateRenderTargetMipmap(se),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let _t=0,Ft=R.length;_t<Ft;_t++){let Vt=R[_t],{object:K,geometry:le,material:j,group:Ue}=Vt;if(j.side===Bt&&K.layers.test(z.layers)){let Le=j.side;j.side=Ln,j.needsUpdate=!0,_a(K,N,z,le,j,Ue),j.side=Le,j.needsUpdate=!0,Ve=!0}}Ve===!0&&(We.updateMultisampleRenderTarget(se),We.updateRenderTargetMipmap(se))}C.setRenderTarget(he,Te,Ke),C.setClearColor(Q,ve),Mt!==void 0&&(z.viewport=Mt),C.toneMapping=Qe}function Vs(y,R,N){let z=R.isScene===!0?R.overrideMaterial:null;for(let Y=0,se=y.length;Y<se;Y++){let pe=y[Y],{object:he,geometry:Te,group:Ke}=pe,Qe=pe.material;Qe.allowOverride===!0&&z!==null&&(Qe=z),he.layers.test(N.layers)&&_a(he,R,N,Te,Qe,Ke)}}function _a(y,R,N,z,Y,se){O!==null&&Y.isNodeMaterial&&O.setObject(y,Y),y.onBeforeRender(C,R,N,z,Y,se),y.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),Y.onBeforeRender(C,R,N,z,y,se),Y.transparent===!0&&Y.side===Bt&&Y.forceSinglePass===!1?(Y.side=Ln,Y.needsUpdate=!0,C.renderBufferDirect(N,R,z,Y,y,se),Y.side=Cs,Y.needsUpdate=!0,C.renderBufferDirect(N,R,z,Y,y,se),Y.side=Bt):C.renderBufferDirect(N,R,z,Y,y,se),y.onAfterRender(C,R,N,z,Y,se)}function Ko(y){let R=0;for(let N of y)N.texture!==null&&R++;return R}function Ws(y,R,N){R.isScene!==!0&&(R=St);let z=Ge.get(y),Y=b.state.lights,se=b.state.shadowsArray,pe=Y.state.version,he=ae.getParameters(y,Y.state,se,R,N,b.state.lightProbeGridArray),Te=ae.getProgramCacheKey(he),Ke=z.programs;z.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,z.fog=R.fog;let Qe=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;z.envMap=I.get(y.envMap||z.environment,Qe),z.envMapRotation=z.environment!==null&&y.envMap===null?R.environmentRotation:y.envMapRotation,Ke===void 0&&(y.addEventListener("dispose",Et),Ke=new Map,z.programs=Ke,z.programVariants=new Map);let Mt=Ke.get(Te);if(Mt!==void 0){if(z.currentProgram===Mt&&z.lightsStateVersion===pe)return F(y,he),Mt}else he.uniforms=ae.getUniforms(y),O!==null&&y.isNodeMaterial&&O.build(y,N,he),y.onBeforeCompile(he,C),Mt=ae.acquireProgram(he,Te),Ke.set(Te,Mt),z.uniforms=he.uniforms;let Ve=z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ve.clippingPlanes=de.uniform),F(y,he),z.needsLights=X(y),z.lightsStateVersion=pe,z.needsLights&&(Ve.ambientLightColor.value=Y.state.ambient,Ve.sunLights.value=Y.state.sun,Ve.sunLightShadows.value=Y.state.sunShadow,Ve.directionalLights.value=Y.state.directional,Ve.directionalLightShadows.value=Y.state.directionalShadow,Ve.spotLights.value=Y.state.spot,Ve.spotLightShadows.value=Y.state.spotShadow,Ve.rectAreaLights.value=Y.state.rectArea,Ve.ltc_1.value=Y.state.rectAreaLTC1,Ve.ltc_2.value=Y.state.rectAreaLTC2,Ve.pointLights.value=Y.state.point,Ve.pointLightShadows.value=Y.state.pointShadow,Ve.hemisphereLights.value=Y.state.hemi,Ve.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ve.sunShadowCascade.value=Y.state.sunShadowCascade,Ve.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ve.spotLightMatrix.value=Y.state.spotLightMatrix,Ve.spotLightMap.value=Y.state.spotLightMap,Ve.pointShadowMatrix.value=Y.state.pointShadowMatrix),z.numLightProbeGrids=Ko(b.state.lightProbeGridArray),z.currentProgram=Mt,z.uniformsList=null,Mt}function w(y,R,N,z,Y){let se=Ge.get(y),pe=se.currentProgram.id+","+z+","+Y,he=se.programVariants.get(pe);return he===void 0?(he=Ws(y,R,N),se.programVariants.set(pe,he)):(se.currentProgram=he,se.uniformsList=null,se.outputColorSpace=z,se.toneMapping=Y),he}function L(y){if(y.uniformsList===null){let R=y.currentProgram.getUniforms();y.uniformsList=na.seqWithValue(R.seq,y.uniforms)}return y.uniformsList}function F(y,R){let N=Ge.get(y);N.outputColorSpace=R.outputColorSpace,N.batching=R.batching,N.batchingColor=R.batchingColor,N.instancing=R.instancing,N.instancingColor=R.instancingColor,N.instancingMorph=R.instancingMorph,N.skinning=R.skinning,N.morphTargets=R.morphTargets,N.morphNormals=R.morphNormals,N.morphColors=R.morphColors,N.morphTargetsCount=R.morphTargetsCount,N.numClippingPlanes=R.numClippingPlanes,N.numIntersection=R.numClipIntersection,N.vertexAlphas=R.vertexAlphas,N.vertexTangents=R.vertexTangents,N.toneMapping=R.toneMapping}function W(y,R,N,z,Y){R.isScene!==!0&&(R=St),We.resetTextureUnits();let se=R.fog,pe=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?R.environment:null,he=ie===null?C.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Ct.workingColorSpace,Te=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ke=I.get(z.envMap||pe,Te),Qe=z.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,Mt=!!N.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ve=!!N.morphAttributes.position,_t=!!N.morphAttributes.normal,Ft=!!N.morphAttributes.color,Vt=zi;z.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Vt=C.toneMapping);let K=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,le=K!==void 0?K.length:0,j=Ge.get(z),Ue=b.state.lights;if(Re===!0&&(Ye===!0||y!==te)){let nt=y===te&&z.id===V;de.setState(z,y,nt)}let Le=!1,tt=!1;z.version===j.__version?j.needsLights&&j.lightsStateVersion!==Ue.state.version||Y.isBatchedMesh&&j.batching===!1||!Y.isBatchedMesh&&j.batching===!0||Y.isBatchedMesh&&j.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&j.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&j.instancing===!1||!Y.isInstancedMesh&&j.instancing===!0||Y.isSkinnedMesh&&j.skinning===!1||!Y.isSkinnedMesh&&j.skinning===!0||Y.isInstancedMesh&&j.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&j.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&j.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&j.instancingMorph===!1&&Y.morphTexture!==null||j.envMap!==Ke||z.fog===!0&&j.fog!==se||j.numClippingPlanes!==void 0&&(j.numClippingPlanes!==de.numPlanes||j.numIntersection!==de.numIntersection)||j.vertexAlphas!==Qe||j.vertexTangents!==Mt||j.morphTargets!==Ve||j.morphNormals!==_t||j.morphColors!==Ft||j.morphTargetsCount!==le||j.numLightProbeGrids!==Ko(b.state.lightProbeGridArray)?Le=!0:(j.outputColorSpace!==he||j.toneMapping!==Vt)&&(tt=!0):(Le=!0,j.__version=z.version);let it=j.currentProgram;(Le===!0||tt===!0)&&(it=tt===!0?w(z,R,Y,he,Vt):Ws(z,R,Y),O&&z.isNodeMaterial&&O.onUpdateProgram(z,it,j));let vt=!1,Tt=!1,sn=!1,ct=it.getUniforms(),Zt=j.uniforms;if(Ce.useProgram(it.program)&&(vt=!0,Tt=!0,sn=!0),z.id!==V&&(V=z.id,Tt=!0),vt||te!==y){Ce.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ct.setValue($,"projectionMatrix",y.projectionMatrix),ct.setValue($,"viewMatrix",y.matrixWorldInverse);let ut=ct.map.cameraPosition;ut!==void 0&&ut.setValue($,rt.setFromMatrixPosition(y.matrixWorld)),Jt.logarithmicDepthBuffer&&ct.setValue($,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ct.setValue($,"isOrthographic",y.isOrthographicCamera===!0),te!==y&&(te=y,Tt=!0,sn=!0)}if(j.needsLights&&(Ue.state.sunShadowMap.length>0&&ct.setValue($,"sunShadowMap",Ue.state.sunShadowMap,We),Ue.state.directionalShadowMap.length>0&&ct.setValue($,"directionalShadowMap",Ue.state.directionalShadowMap,We),Ue.state.spotShadowMap.length>0&&ct.setValue($,"spotShadowMap",Ue.state.spotShadowMap,We),Ue.state.pointShadowMap.length>0&&ct.setValue($,"pointShadowMap",Ue.state.pointShadowMap,We)),Y.isSkinnedMesh){ct.setOptional($,Y,"bindMatrix"),ct.setOptional($,Y,"bindMatrixInverse");let nt=Y.skeleton;nt&&(nt.boneTexture===null&&nt.computeBoneTexture(),ct.setValue($,"boneTexture",nt.boneTexture,We))}Y.isBatchedMesh&&(ct.setOptional($,Y,"batchingTexture"),ct.setValue($,"batchingTexture",Y._matricesTexture,We),ct.setOptional($,Y,"batchingIdTexture"),ct.setValue($,"batchingIdTexture",Y._indirectTexture,We),ct.setOptional($,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ct.setValue($,"batchingColorTexture",Y._colorsTexture,We));let yn=N.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&G.update(Y,N,it),(Tt||j.receiveShadow!==Y.receiveShadow)&&(j.receiveShadow=Y.receiveShadow,ct.setValue($,"receiveShadow",Y.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&R.environment!==null&&(Zt.envMapIntensity.value=R.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=ly()),Tt){if(ct.setValue($,"toneMappingExposure",C.toneMappingExposure),j.needsLights&&ne(Zt,sn),se&&z.fog===!0&&Pe.refreshFogUniforms(Zt,se),Pe.refreshMaterialUniforms(Zt,z,De,qe,b.state.transmissionRenderTarget[y.id]),j.needsLights&&j.numLightProbeGrids>0){let nt=_,ut=0;for(let Kt of b.state.lightProbeGridArray)Kt.texture!==null&&(nt.textures[ut]=Kt.texture,nt.min[ut]=Kt.boundingBox.min,nt.max[ut]=Kt.boundingBox.max,nt.resolution[ut]=Kt.resolution,nt.intensity[ut]=Kt.intensity,ut++);for(let Kt in nt)nt[Kt].length=ut;Zt.probesSH.value=nt.textures,Zt.probesMin.value=nt.min,Zt.probesMax.value=nt.max,Zt.probesResolution.value=nt.resolution,Zt.probesIntensity.value=nt.intensity}na.upload($,L(j),Zt,We)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(na.upload($,L(j),Zt,We),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ct.setValue($,"center",Y.center),ct.setValue($,"modelViewMatrix",Y.modelViewMatrix),ct.setValue($,"normalMatrix",Y.normalMatrix),ct.setValue($,"modelMatrix",Y.matrixWorld),z.uniformsGroups!==void 0){let nt=z.uniformsGroups;for(let ut=0,Kt=nt.length;ut<Kt;ut++){let Qt=nt[ut];ze.update(Qt,it),ze.bind(Qt,it)}}return it}function ne(y,R){y.ambientLightColor.needsUpdate=R,y.sunLights.needsUpdate=R,y.sunLightShadows.needsUpdate=R,y.directionalLights.needsUpdate=R,y.directionalLightShadows.needsUpdate=R,y.pointLights.needsUpdate=R,y.pointLightShadows.needsUpdate=R,y.spotLights.needsUpdate=R,y.spotLightShadows.needsUpdate=R,y.rectAreaLights.needsUpdate=R,y.hemisphereLights.needsUpdate=R}function X(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(y,R,N){let z=Ge.get(y);z.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ge.get(y.texture).__webglTexture=R,Ge.get(y.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:N,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,R){let N=Ge.get(y);N.__webglFramebuffer=R,N.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(y,R=0,N=0){ie=y,Z=R,J=N;let z=null,Y=!1,se=!1;if(y){let he=Ge.get(y);if(he.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer($.FRAMEBUFFER,he.__webglFramebuffer),re.copy(y.viewport),oe.copy(y.scissor),Ee=y.scissorTest,Ce.viewport(re),Ce.scissor(oe),Ce.setScissorTest(Ee),V=-1;return}else if(he.__webglFramebuffer===void 0)We.setupRenderTarget(y);else if(he.__hasExternalTextures)We.rebindTextures(y,Ge.get(y.texture).__webglTexture,Ge.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Qe=y.depthTexture;if(he.__boundDepthTexture!==Qe){if(Qe!==null&&Ge.has(Qe)&&(y.width!==Qe.image.width||y.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(y)}}let Te=y.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(se=!0);let Ke=Ge.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ke[R])?z=Ke[R][N]:z=Ke[R],Y=!0):y.samples>0&&We.useMultisampledRTT(y)===!1?z=Ge.get(y).__webglMultisampledFramebuffer:Array.isArray(Ke)?z=Ke[N]:z=Ke,re.copy(y.viewport),oe.copy(y.scissor),Ee=y.scissorTest}else re.copy(ge).multiplyScalar(De).round(),oe.copy(_e).multiplyScalar(De).round(),Ee=xt;if(N!==0&&(z=H),Ce.bindFramebuffer($.FRAMEBUFFER,z)&&Ce.drawBuffers(y,z),Ce.viewport(re),Ce.scissor(oe),Ce.setScissorTest(Ee),Y){let he=Ge.get(y.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+R,he.__webglTexture,N)}else if(se){let he=R;for(let Te=0;Te<y.textures.length;Te++){let Ke=Ge.get(y.textures[Te]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Te,Ke.__webglTexture,N,he)}}else if(y!==null&&N!==0){let he=Ge.get(y.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,he.__webglTexture,N)}V=-1};function q(y){let R=Ge.get(y);return(R.__readFormat!==y.format||R.__readType!==y.type)&&(R.__readFormat=y.format,R.__readType=y.type,R.__formatReadable=Jt.textureFormatReadable(y.format),R.__typeReadable=Jt.textureTypeReadable(y.type)),R}this.readRenderTargetPixels=function(y,R,N,z,Y,se,pe,he=0){if(!(y&&y.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ge.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&pe!==void 0&&(Te=Te[pe]),Array.isArray(Te)&&(Te=Te[0]),Te){let Ke=Ce.getBoundFramebuffer($.READ_FRAMEBUFFER);Ce.bindFramebuffer($.READ_FRAMEBUFFER,Te);try{let Qe=y.textures[he],Mt=Qe.format,Ve=Qe.type;y.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+he);let _t=q(Qe);if(_t.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_t.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=y.width-z&&N>=0&&N<=y.height-Y&&$.readPixels(R,N,z,Y,we.convert(Mt),we.convert(Ve),se)}finally{Ce.bindFramebuffer($.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(y,R,N,z,Y,se,pe,he=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Ge.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&pe!==void 0&&(Te=Te[pe]),Array.isArray(Te)&&(Te=Te[0]),Te)if(R>=0&&R<=y.width-z&&N>=0&&N<=y.height-Y){let Ke=Ce.getBoundFramebuffer($.READ_FRAMEBUFFER);Ce.bindFramebuffer($.READ_FRAMEBUFFER,Te);let Qe=y.textures[he],Mt=Qe.format,Ve=Qe.type;y.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+he);let _t=q(Qe);if(_t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Ft),$.bufferData($.PIXEL_PACK_BUFFER,se.byteLength,$.STREAM_READ),$.readPixels(R,N,z,Y,we.convert(Mt),we.convert(Ve),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null),Ce.bindFramebuffer($.READ_FRAMEBUFFER,Ke);let Vt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Dd($,Vt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Ft),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,se),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(Ft),$.deleteSync(Vt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,R=null,N=0){let z=Math.pow(2,-N),Y=Math.floor(y.image.width*z),se=Math.floor(y.image.height*z),pe=R!==null?R.x:0,he=R!==null?R.y:0;We.setTexture2D(y,0),Ce.activeTexture($.TEXTURE0),$.copyTexSubImage2D($.TEXTURE_2D,N,0,0,pe,he,Y,se),Ce.unbindTexture()},this.copyTextureToTexture=function(y,R,N=null,z=null,Y=0,se=0){let pe,he,Te,Ke,Qe,Mt,Ve,_t,Ft,Vt=y.isCompressedTexture?y.mipmaps[se]:y.image;if(N!==null)pe=N.max.x-N.min.x,he=N.max.y-N.min.y,Te=N.isBox3?N.max.z-N.min.z:1,Ke=N.min.x,Qe=N.min.y,Mt=N.isBox3?N.min.z:0;else{let ct=Math.pow(2,-Y);pe=Math.floor(y.width*ct),he=Math.floor(y.height*ct),y.isDataArrayTexture?Te=Vt.depth:y.isData3DTexture?Te=Math.floor(Vt.depth*ct):Te=1,Ke=0,Qe=0,Mt=0}z!==null?(Ve=z.x,_t=z.y,Ft=z.z):(Ve=0,_t=0,Ft=0);let K=we.convert(R.format),le=we.convert(R.type),j;R.isData3DTexture?(We.setTexture3D(R,0),j=$.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(We.setTexture2DArray(R,0),j=$.TEXTURE_2D_ARRAY):(We.setTexture2D(R,0),j=$.TEXTURE_2D),Ce.activeTexture($.TEXTURE0),Ce.pixelStorei($.UNPACK_FLIP_Y_WEBGL,R.flipY),Ce.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),Ce.pixelStorei($.UNPACK_ALIGNMENT,R.unpackAlignment);let Ue=Ce.getParameter($.UNPACK_ROW_LENGTH),Le=Ce.getParameter($.UNPACK_IMAGE_HEIGHT),tt=Ce.getParameter($.UNPACK_SKIP_PIXELS),it=Ce.getParameter($.UNPACK_SKIP_ROWS),vt=Ce.getParameter($.UNPACK_SKIP_IMAGES);Ce.pixelStorei($.UNPACK_ROW_LENGTH,Vt.width),Ce.pixelStorei($.UNPACK_IMAGE_HEIGHT,Vt.height),Ce.pixelStorei($.UNPACK_SKIP_PIXELS,Ke),Ce.pixelStorei($.UNPACK_SKIP_ROWS,Qe),Ce.pixelStorei($.UNPACK_SKIP_IMAGES,Mt);let Tt=y.isDataArrayTexture||y.isData3DTexture,sn=R.isDataArrayTexture||R.isData3DTexture;if(y.isDepthTexture){let ct=Ge.get(y),Zt=Ge.get(R),yn=Ge.get(ct.__renderTarget),nt=Ge.get(Zt.__renderTarget);Ce.bindFramebuffer($.READ_FRAMEBUFFER,yn.__webglFramebuffer),Ce.bindFramebuffer($.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let ut=0;ut<Te;ut++)Tt&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ge.get(y).__webglTexture,Y,Mt+ut),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ge.get(R).__webglTexture,se,Ft+ut)),$.blitFramebuffer(Ke,Qe,Ke+pe,Qe+he,Ve,_t,Ve+pe,_t+he,$.DEPTH_BUFFER_BIT,$.NEAREST);Ce.bindFramebuffer($.READ_FRAMEBUFFER,null),Ce.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(Y!==0||y.isRenderTargetTexture||Ge.has(y)){let ct=Ge.get(y),Zt=Ge.get(R);Ce.bindFramebuffer($.READ_FRAMEBUFFER,P),Ce.bindFramebuffer($.DRAW_FRAMEBUFFER,B);for(let yn=0;yn<Te;yn++)Tt?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ct.__webglTexture,Y,Mt+yn):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,ct.__webglTexture,Y),sn?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Zt.__webglTexture,se,Ft+yn):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Zt.__webglTexture,se),Y!==0?$.blitFramebuffer(Ke,Qe,Ke+pe,Qe+he,Ve,_t,Ve+pe,_t+he,$.COLOR_BUFFER_BIT,$.NEAREST):sn?$.copyTexSubImage3D(j,se,Ve,_t,Ft+yn,Ke,Qe,pe,he):$.copyTexSubImage2D(j,se,Ve,_t,Ke,Qe,pe,he);Ce.bindFramebuffer($.READ_FRAMEBUFFER,null),Ce.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else sn?y.isDataTexture||y.isData3DTexture?$.texSubImage3D(j,se,Ve,_t,Ft,pe,he,Te,K,le,Vt.data):R.isCompressedArrayTexture?$.compressedTexSubImage3D(j,se,Ve,_t,Ft,Vt.width,Vt.height,Te,K,Vt.data):$.texSubImage3D(j,se,Ve,_t,Ft,pe,he,Te,K,le,Vt):y.isDataTexture?$.texSubImage2D($.TEXTURE_2D,se,Ve,_t,pe,he,K,le,Vt.data):y.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,se,Ve,_t,Vt.width,Vt.height,K,Vt.data):$.texSubImage2D($.TEXTURE_2D,se,Ve,_t,pe,he,K,le,Vt);Ce.pixelStorei($.UNPACK_ROW_LENGTH,Ue),Ce.pixelStorei($.UNPACK_IMAGE_HEIGHT,Le),Ce.pixelStorei($.UNPACK_SKIP_PIXELS,tt),Ce.pixelStorei($.UNPACK_SKIP_ROWS,it),Ce.pixelStorei($.UNPACK_SKIP_IMAGES,vt),se===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&$.generateMipmap(j),Ce.unbindTexture()},this.initRenderTarget=function(y){Ge.get(y).__webglFramebuffer===void 0&&We.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?We.setTextureCube(y,0):y.isData3DTexture?We.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?We.setTexture2DArray(y,0):We.setTexture2D(y,0),Ce.unbindTexture()},this.resetState=function(){Z=0,J=0,ie=null,Ce.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};var aa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var li=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},cy=new rr(-1,1,1,-1,0,1),Wu=class extends It{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}},hy=new Wu,Ls=class{constructor(e){this._mesh=new Ze(hy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,cy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var oa=class extends li{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof en?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=xs.clone(e.uniforms),this.material=new en({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ls(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Po=class extends li{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ch=class extends li{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var la=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new me);this._width=i.width,this._height=i.height,t=new gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new oa(aa),this.copyPass.material.blending=ds,this.timer=new ho}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Po!==void 0&&(a instanceof Po?i=!0:a instanceof ch&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ca=class extends li{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Oe}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Mp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Oe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ds=class n extends li{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new me(e.x,e.y):new me(256,256),this.clearColor=new Oe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new gn(r,a,{type:Sn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let p=new gn(r,a,{type:Sn,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+f,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let u=new gn(r,a,{type:Sn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Mp;this.highPassUniforms=xs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new en({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new me(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=xs.clone(aa.uniforms),this.blendMaterial=new en({uniforms:this.copyUniforms,vertexShader:aa.vertexShader,fragmentShader:aa.fragmentShader,premultipliedAlpha:!0,blending:An,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Oe,this._oldClearAlpha=1,this._basic=new mt,this._fsQuad=new Ls(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new me(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new en({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new me(.5,.5)},direction:{value:new me(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};Ds.BlurDirectionX=new me(1,0);Ds.BlurDirectionY=new me(0,1);var Lo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var hh=class extends li{constructor(){super(),this.isOutputPass=!0,this.uniforms=xs.clone(Lo.uniforms),this.material=new $r({name:Lo.name,uniforms:this.uniforms,vertexShader:Lo.vertexShader,fragmentShader:Lo.fragmentShader}),this._fsQuad=new Ls(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ct.getTransfer(this._outputColorSpace)===Xt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===uo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===po?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===mo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===lr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===go&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function Ut(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new It;l.morphTargetsRelative=o;let c=0;for(let f=0;f<n.length;++f){let p=n[f],u=0,d=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in p.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(p.attributes[g]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in p.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(p.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=p.index.count;else if(p.attributes.position!==void 0)g=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,f),c+=g}}if(t){let f=0,p=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let g=0;g<d.count;++g)p.push(d.getX(g)+f);f+=n[u].attributes.position.count}l.setIndex(p)}for(let f in r){let p=Sp(r[f]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,p)}for(let f in a){let p=a[f][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<p;++u){let d=[];for(let S=0;S<a[f].length;++S)d.push(a[f][S][u]);let g=Sp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}}return l}function Sp(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let f=n[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=f.isInterleavedBufferAttribute?Kn:f.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}let a=new e(r),o=new an(a,t,i),l=0;for(let c=0;c<n.length;++c){let f=n[c];if(f.isInterleavedBufferAttribute){let p=l/t;for(let u=0,d=f.count;u<d;u++)for(let g=0;g<t;g++){let S=f.getComponent(u,g);o.setComponent(u+p,g,S)}}else a.set(f.array,l);l+=f.count*t}return s!==void 0&&(o.gpuType=s),o}var Tp=new Float64Array(1),bp=new Int32Array(Tp.buffer);function uh(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t=n.getIndex(),i=Object.values(n.attributes),s=0;for(let b of i)s+=b.itemSize;let r=i.length>0?i[0].count:0,a=t?t.count:r,o=e*.5,l=Math.pow(10,Math.log10(1/e)),c=o*l,f=new Float64Array(r*s),p=0;for(let b of i){let m=b.itemSize;for(let E=0;E<r;E++)for(let D=0;D<m;D++){let C=Math.trunc(b.getComponent(E,D)*l+c)+0;f[E*s+p+D]=C===C?C:.5}p+=m}let u=1;for(;u<r*2;)u<<=1;let d=u-1,g=new Uint32Array(u).fill(4294967295),S=new Uint32Array(r).fill(4294967295),x=new Uint32Array(r),h=new Uint32Array(a),M=0;for(let b=0;b<a;b++){let m=t?t.getX(b):b,E=S[m];if(E===4294967295){let D=m*s,C=-2128831035;for(let O=0;O<s;O++)Tp[0]=f[D+O],C^=bp[0]^bp[1],C=Math.imul(C,2654435761),C^=C>>>16;C=Math.imul(C,2246822507),C^=C>>>13,C=Math.imul(C,3266489909),C^=C>>>16;let U=C&d;for(;;){let O=g[U];if(O===4294967295){x[M]=m,E=M++,g[U]=m;break}let H=O*s,P=!0;for(let B=0;B<s;B++)if(f[H+B]!==f[D+B]){P=!1;break}if(P){E=S[O];break}U=U+1&d}S[m]=E}h[b]=E}let T=x.subarray(0,M),_=new Map,v=n.clone();for(let b in n.attributes)v.setAttribute(b,Ep(n.attributes[b],T,_));for(let b in n.morphAttributes)v.morphAttributes[b]=n.morphAttributes[b].map(m=>Ep(m,T,_));return v.setIndex(M>65535?new js(h.buffer,1):new Qs(h,1)),v}function Ep(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,a=i?t.get(s):void 0;if(a===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let f=0;f<r;f++)l[c*r+f]=s.array[e[c]*r+f];a=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),a.setUsage(s.usage),i&&t.set(s,a)}let o=i?new n.constructor(a,n.itemSize,n.offset,n.normalized):a;return o.name=n.name,i||(o.gpuType=n.gpuType),o}var ln="#05060a",ot=Math.PI*2,pi={melee:{c:"#ff2a55",d:"#8c1030",l:"#ff8fa6"},gun:{c:"#14c4f5",d:"#0a5b86",l:"#a6f1ff"},blast:{c:"#ffb400",d:"#a35400",l:"#ffe98a"}};function Ie(n,e,t,i=5,s=!0){n.beginPath(),e.forEach((r,a)=>r.length===2?n[a?"lineTo":"moveTo"](r[0],r[1]):n.quadraticCurveTo(...r)),s&&n.closePath(),t&&(n.fillStyle=t,n.fill()),i&&(n.lineWidth=i,n.strokeStyle=ln,n.lineJoin="round",n.stroke())}function di(n,e,t,i,s,r,a,o,l=.38,c=.72){let f=n.createLinearGradient(e,t,i,s);return f.addColorStop(0,r),f.addColorStop(l,r),f.addColorStop(l+.01,a),f.addColorStop(c,a),f.addColorStop(c+.01,o),f.addColorStop(1,o),f}function ni(n,e,t,i=0){for(let s=0;s<e;s++)n.save(),n.rotate(s/e*ot+i),(Ns[0]||Ns[1]!==1)&&(n.translate(Ns[0],0),n.scale(1-Ns[0]*.006,Ns[1])),t(s),n.restore()}function No(n,e,t,i,s,r,a=5){n.lineCap="butt",a&&(n.beginPath(),n.arc(0,0,e,t,i),n.lineWidth=s+a*2,n.strokeStyle=ln,n.stroke()),n.beginPath(),n.arc(0,0,e,t,i),n.lineWidth=s,n.strokeStyle=r,n.stroke()}function ci(n,e,t,i){n.save(),n.shadowColor=e,n.shadowBlur=t,i(),n.restore()}function uy(n,e,t){No(n,76,0,ot,25,"#2c3440",5.5),No(n,85.5,0,ot,6,"#a9b7c6",0),No(n,81.5,0,ot,2.5,"#5c697a",0),No(n,66,0,ot,5,"#141922",0),ni(n,t*6,()=>{n.beginPath(),n.moveTo(68,0),n.lineTo(80,0),n.lineWidth=2,n.strokeStyle="rgba(5,6,10,.7)",n.stroke()}),ni(n,t,()=>{let i=ot/t*.33,s=65,r=88;n.beginPath(),n.arc(0,0,r,-i,i),n.lineTo(Math.cos(i*.8)*s,Math.sin(i*.8)*s),n.arc(0,0,s,i*.8,-i*.8,!0),n.closePath(),n.fillStyle=e.c,n.fill(),n.save(),n.clip(),n.beginPath(),n.arc(0,0,66,-i,i),n.lineWidth=11,n.strokeStyle=e.d,n.stroke(),n.fillStyle=e.d;for(let a=72;a<80;a+=3.6)for(let o=-i;o<i;o+=.052){let l=(80-a)/9*1.5;n.beginPath(),n.arc(Math.cos(o+a%2*.02)*a,Math.sin(o+a%2*.02)*a,l,0,ot),n.fill()}n.beginPath(),n.arc(0,0,87,-i,i),n.lineWidth=5,n.strokeStyle=e.l,n.stroke(),n.beginPath(),n.moveTo(64,-7),n.lineTo(76,-7),n.lineTo(80,0),n.lineTo(76,7),n.lineTo(64,7),n.lineWidth=2.6,n.strokeStyle=ln,n.stroke(),n.restore(),n.beginPath(),n.arc(0,0,r,-i,i),n.lineTo(Math.cos(i*.8)*s,Math.sin(i*.8)*s),n.arc(0,0,s,i*.8,-i*.8,!0),n.closePath(),n.lineWidth=4,n.strokeStyle=ln,n.stroke()}),ni(n,t,()=>{n.beginPath(),n.arc(77,0,4.6,0,ot),n.fillStyle="#d5dfea",n.fill(),n.lineWidth=2.6,n.strokeStyle=ln,n.stroke()},ot/t/2)}var fy={vibrosword(n){let e=pi.melee;ni(n,2,()=>{let t=[[60,-62],[104,-70,118,-22],[127,12,104,58],[112,16,94,-14],[84,-34,60,-34]];ci(n,e.c,14,()=>Ie(n,t,"#e9f2fb",6)),n.save(),Ie(n,t,null,0),n.clip(),Ie(n,[[60,-62],[100,-64,110,-20],[117,10,104,58],[104,14,92,-10],[82,-30,60,-34]],"#9fb0c4",0),n.restore(),Ie(n,t,null,6),n.beginPath(),n.moveTo(72,-58),n.quadraticCurveTo(108,-60,116,-20),n.quadraticCurveTo(122,8,108,44),n.lineWidth=4,n.strokeStyle=e.c,n.stroke()})},chainaxe(n){let e=pi.melee;ni(n,3,()=>{let t=[];for(let i=0;i<=9;i++){let s=-.46+.92*i/9;if(t.push([Math.cos(s)*118,Math.sin(s)*118]),i<9){let r=s+.055;t.push([Math.cos(r)*127,Math.sin(r)*127])}}Ie(n,[[72,-16],[92,-44],...t,[92,44],[72,16]],"#d5dee8",5.5),Ie(n,[[74,-12],[92,-34],[108,-36],[112,0],[108,36],[92,34],[74,12]],e.c,4.5),Ie(n,[[78,4],[110,6],[106,32],[93,30]],e.d,0),Ie(n,[[90,-28],[105,-30],[107,-22],[88,-20]],e.l,0)})},plasmascythe(n){let e={c:"#b44dff",d:"#5a1a99",l:"#e6c2ff"};ni(n,2,()=>{let t=[[58,60],[122,40,118,-26],[112,-60,78,-92],[96,-50,92,-18],[88,22,58,38]];ci(n,"#c86bff",24,()=>Ie(n,t,e.c,5.5)),n.save(),Ie(n,t,null,0),n.clip(),Ie(n,[[64,62],[132,40,126,-30],[118,-64,78,-92],[106,-52,104,-20],[100,26,60,50]],"#fbe9ff",0),n.restore(),Ie(n,t,null,5.5)})},hydrohammer(n){let e=pi.melee;ni(n,4,()=>{Ie(n,[[84,-11],[104,-11],[104,11],[84,11]],di(n,0,-11,0,11,"#f3f8ff","#a9b7c6","#5f6c7c"),5),Ie(n,[[101,-29],[120,-29],[126,-22],[126,22],[120,29],[101,29]],di(n,0,-29,0,29,e.l,e.c,e.d,.2,.68),5.5),Ie(n,[[107,-29],[112,-29],[112,29],[107,29]],"#fcee0a",3)})},gatling(n){let e=pi.gun;ni(n,6,()=>{for(let t of[-9,0,9])Ie(n,[[88,t-4.5],[122,t-4.5],[122,t+4.5],[88,t+4.5]],di(n,0,t-4.5,0,t+4.5,"#eef5fb","#93a2b3","#525f6e"),3.5);Ie(n,[[108,-16],[114,-16],[114,16],[108,16]],e.c,4),n.fillStyle="#ffd23d";for(let t of[-9,0,9])n.beginPath(),n.arc(123,t,2.6,0,ot),n.fill()})},shotgun(n){let e={c:"#ff7a1a",d:"#9c3600",l:"#ffc78f"};ni(n,6,()=>{Ie(n,[[88,-14],[112,-14],[112,14],[88,14]],di(n,0,-14,0,14,e.l,e.c,e.d,.25,.7),5),Ie(n,[[110,-16],[123,-16],[123,16],[110,16]],di(n,0,-16,0,16,"#fff3a8","#f0c02a","#9a6a08"),5)})},railgun(n){let e=pi.gun;n.save(),Ie(n,[[-126,-20],[-104,-42],[-78,-36],[-78,36],[-104,42],[-126,20]],e.d,5.5),Ie(n,[[-118,-14],[-102,-30],[-92,-28],[-92,28],[-102,30],[-118,14]],e.c,4),ci(n,"#6ff",22,()=>Ie(n,[[84,-7],[126,-7],[126,7],[84,7]],"#eaffff",0));for(let t of[-1,1]){n.save(),n.scale(1,t),Ie(n,[[76,8],[126,8],[126,20],[112,27],[76,34]],t<0?"#c4d0dd":"#7d8b9b",5.5);for(let i of[90,102,114])Ie(n,[[i,9],[i+5,9],[i+5,19],[i,19]],e.c,2.5);n.restore()}n.restore()},smartpistol(n){let e={c:"#2fe39a",d:"#0c7a55",l:"#b5ffdc"};ni(n,2,()=>{Ie(n,[[84,30],[100,34],[110,16],[126,10],[124,-52],[104,-56],[98,-18],[84,-10]],di(n,84,0,126,0,"#5d6b7b","#aebccb","#eef4fa",.35,.75),5.5),Ie(n,[[108,-52],[120,-50],[121,-4],[109,0]],e.c,4),ci(n,e.c,14,()=>{n.fillStyle="#eafff6",n.beginPath(),n.arc(114,-58,5,0,ot),n.fill()})})},missilepod(n){let e=pi.blast;ni(n,4,()=>{for(let t of[-17,0,17])Ie(n,[[104,t-7],[114,t-7],[128,t-5,128,t],[128,t+5,114,t+7],[104,t+7]],"#ff2a55",4);Ie(n,[[84,-30],[110,-30],[110,30],[84,30]],di(n,0,-30,0,30,e.l,e.c,e.d,.2,.7),5.5),n.fillStyle=ln;for(let t of[-20,0,20])Ie(n,[[90,t-5],[104,t-9],[104,t+1],[90,t+5]],ln,0)})},grenade(n){let e={c:"#8bd943",d:"#3e7413",l:"#dcff9f"};ni(n,6,()=>{n.beginPath(),n.arc(106,0,20,0,ot),n.fillStyle=e.c,n.fill(),n.save(),n.clip(),n.beginPath(),n.arc(98,6,20,0,ot),n.fillStyle=e.d,n.globalAlpha=.55,n.fill(),n.globalAlpha=1,n.beginPath(),n.arc(112,-8,6,0,ot),n.fillStyle=e.l,n.fill(),n.restore(),n.lineWidth=5.5,n.strokeStyle=ln,n.beginPath(),n.arc(106,0,20,0,ot),n.stroke(),Ie(n,[[103,-20],[108,-20],[108,20],[103,20]],"#fcee0a",3)})},flamer(n){let e={c:"#ff5a1f",d:"#94220a",l:"#ffc06b"};ni(n,3,()=>{let t=[[98,-18],[122,-10,126,26],[128,54,104,78],[112,44,96,30],[92,10,98,-18]];ci(n,"#ff7a1a",20,()=>Ie(n,t,"#ff4a1a",5.5)),Ie(n,[[102,-8],[116,2,118,26],[118,42,108,58],[112,34,101,24],[99,10,102,-8]],"#ffd23d",0),Ie(n,[[80,-34],[104,-38],[116,-18],[110,2],[80,6]],di(n,0,-38,0,6,"#dfe8f1","#8e9cad","#4d5967",.3,.7),5.5)})},emp(n){let e={c:"#3d7bff",d:"#152f93",l:"#b8d2ff"};No(n,112,0,ot,9,"#1b2b66",5),ci(n,"#6fb0ff",20,()=>{n.beginPath();for(let t=0;t<=48;t++){let i=t/48*ot,s=112+(t%2?7:-7);n.lineTo(Math.cos(i)*s,Math.sin(i)*s)}n.closePath(),n.lineWidth=4,n.strokeStyle="#dff0ff",n.lineJoin="miter",n.stroke()}),ni(n,6,()=>{Ie(n,[[92,-13],[122,-15],[127,0],[122,15],[92,13]],di(n,0,-15,0,15,e.l,e.c,e.d,.25,.7),5.5),Ie(n,[[104,-9],[115,-9],[115,9],[104,9]],"#eaf6ff",3)})}},dy={vibrosword:[pi.melee,4],chainaxe:[pi.melee,3],plasmascythe:[{c:"#b44dff",d:"#5a1a99",l:"#e6c2ff"},4],hydrohammer:[pi.melee,4],gatling:[pi.gun,6],shotgun:[{c:"#ff7a1a",d:"#9c3600",l:"#ffc78f"},6],railgun:[pi.gun,5],smartpistol:[{c:"#2fe39a",d:"#0c7a55",l:"#b5ffdc"},4],missilepod:[pi.blast,4],grenade:[{c:"#8bd943",d:"#3e7413",l:"#dcff9f"},6],flamer:[{c:"#ff5a1f",d:"#94220a",l:"#ffc06b"},3],emp:[{c:"#3d7bff",d:"#152f93",l:"#b8d2ff"},6]},py={vibrosword:[-9,1.12],chainaxe:[-10,1.2],plasmascythe:[-6,1.1],hydrohammer:[-10,1.25],gatling:[-13,1.35],shotgun:[-12,1.15],railgun:[0,1.15],smartpistol:[-8,1.15],missilepod:[-10,1.25],grenade:[-7,1.25],flamer:[-6,1.12],emp:[-4,1.2]},Ns=[0,1];function qu(n,e){Ns=[0,1],uy(n,...dy[e]),Ns=py[e],fy[e](n),Ns=[0,1]}var qt=41,ht=(n,e,t,i=0)=>{for(let s=0;s<e;s++)n.save(),n.rotate(s/e*ot+i),t(s),n.restore()};function Ht(n,e,t,i,s=5){n.beginPath(),n.arc(0,0,t,0,ot),n.arc(0,0,e,0,ot,!0),n.fillStyle=i,n.fill(),s&&(n.lineWidth=s,n.strokeStyle=ln,n.beginPath(),n.arc(0,0,t,0,ot),n.stroke(),n.beginPath(),n.arc(0,0,e,0,ot),n.stroke())}function Dt(n,e,t,i,s,r=4){n.beginPath(),n.arc(e,t,i,0,ot),s&&(n.fillStyle=s,n.fill()),r&&(n.lineWidth=r,n.strokeStyle=ln,n.stroke())}function gt(n,e,t,i,s=0){n.lineJoin=n.lineCap="round";let r=()=>{n.beginPath(),e.forEach((a,o)=>a.length===2?n[o?"lineTo":"moveTo"](a[0],a[1]):a.length===4?n.quadraticCurveTo(...a):n.bezierCurveTo(...a))};s&&(r(),n.lineWidth=t+s*2,n.strokeStyle=ln,n.stroke()),r(),n.lineWidth=t,n.strokeStyle=i,n.stroke()}function fh(n,e,t,i,s,r,a,o=5){let l=()=>{n.beginPath(),n.arc(0,0,t,-i,i),n.arc(0,0,e,i,-i,!0),n.closePath()};l(),n.fillStyle=s,n.fill(),n.save(),n.clip();let c=t-e;n.lineWidth=c*.5,n.strokeStyle=r,n.beginPath(),n.arc(0,0,e,-i,i),n.stroke(),n.fillStyle=r;for(let f=0;f<4;f++){let p=e+c*(.32+f*.1),u=.07*80/p;for(let d=-i-u;d<i+u;d+=u)n.beginPath(),n.arc(Math.cos(d+f%2*u/2)*p,Math.sin(d+f%2*u/2)*p,c*.055*(1-f*.2),0,ot),n.fill()}n.lineWidth=c*.2,n.strokeStyle=a,n.beginPath(),n.arc(0,0,t-1,-i,i),n.stroke(),n.restore(),o&&(l(),n.lineWidth=o,n.strokeStyle=ln,n.lineJoin="round",n.stroke())}function my(n,e){e.forEach((t,i)=>t.length===2?n[i?"lineTo":"moveTo"](t[0],t[1]):n.quadraticCurveTo(...t)),n.closePath()}function Wi(n,e,t){n.save(),n.beginPath(),my(n,e),n.clip(),t(),n.restore()}function Do(n,e,t,i=5,s="#d5dfea"){Dt(n,e,t,i,s,3),gt(n,[[e-i*.5,t],[e+i*.5,t]],1.8,ln)}function tn(n,e,t,i=56){Ht(n,qt,i,"#1b222d",5),n.beginPath(),n.arc(0,0,(qt+i)/2+1,0,ot),n.lineWidth=5,n.strokeStyle=e,n.stroke(),n.beginPath(),n.arc(0,0,(qt+i)/2+2,0,ot),n.lineWidth=1.6,n.strokeStyle=t,n.stroke()}var Xu=(n,e,t,i,s,r,a=0,o='900 %px "Arial Black", Arial')=>{n.save(),n.translate(t,i),n.rotate(a),n.font=o.replace("%",s),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.lineWidth=s*.26,n.strokeStyle=ln,n.strokeText(e,0,0),n.fillStyle=r,n.fillText(e,0,0),n.restore()},gy={berserker(n){Ht(n,qt,96,"#4a0d1a"),ht(n,6,()=>{let e=[[52,-26],[84,-52],[96,-42],[124,-30],[112,-12],[124,8],[98,12],[88,30],[62,22]];Ie(n,e,"#ff3348",0),Wi(n,e,()=>{Ie(n,[[50,2],[92,-10],[130,0],[98,40],[50,34]],"#a30f2b",0),gt(n,[[62,-28],[86,-46],[98,-38],[122,-29]],7,"#ff9aa6")}),Ie(n,e,null,5.5),gt(n,[[70,-12],[84,-18],[92,-8],[106,-14]],3.5,ln)}),tn(n,"#d5dee8","#fff"),ht(n,6,()=>Ie(n,[[52,-7],[70,0],[52,7]],"#eef4fa",4),.52)},guardian(n){Ht(n,qt,100,"#3c4756"),ht(n,6,()=>{fh(n,66,108,.24,"#fcee0a","#b28a00","#fffbb0")},ot/12),ht(n,6,()=>{let e=[[58,-22],[92,-34],[118,-26],[126,0],[118,26],[92,34],[58,22]];Ie(n,e,"#8fa3b8",0),Wi(n,e,()=>{n.fillStyle="#56677b",n.fillRect(50,4,80,40),gt(n,[[92,-31],[116,-23],[123,0]],7,"#e3edf6")}),Ie(n,e,null,5.5),Ie(n,[[80,-12],[104,-12],[110,0],[104,12],[80,12]],"#4da3ff",4)}),tn(n,"#4da3ff","#dff0ff")},assassin(n){Ht(n,qt,86,"#191327"),ht(n,6,e=>{let t=[[46,10],[70,-44,126,-34],[104,-12,100,18],[92,46,58,42]];Ie(n,t,e%2?"#2b2440":"#b066ff",0),Wi(n,t,()=>{Ie(n,[[46,14],[78,-20,128,-34],[100,0,98,22],[90,50,50,46]],e%2?"#15101f":"#6a2bb8",0),gt(n,[[56,-4],[76,-36,122,-35]],6,e%2?"#6b5a99":"#ead2ff")}),Ie(n,t,null,5.5)}),tn(n,"#b066ff","#f1e2ff")},mage(n){Ht(n,qt,104,"#0c3b46"),n.save(),n.globalAlpha=1;for(let e of[74,98]){let t=[0,1,2,3,4,5].map(i=>[Math.cos(i*ot/6)*e,Math.sin(i*ot/6)*e]);ci(n,"#29e0d0",10,()=>gt(n,[...t,t[0]],4,"#29e0d0"))}n.restore(),ht(n,6,e=>{let t=[[84,-20],[114,-24],[124,-12],[124,12],[114,24],[84,20]];Ie(n,t,"#1fbcae",0),Wi(n,t,()=>{n.fillStyle="#0d7a75",n.fillRect(80,4,50,30),gt(n,[[90,-20],[114,-21],[121,-12]],5,"#c4fff8")}),Ie(n,t,null,5.5);let i=[[[95,-9],[113,0],[95,9]],[[95,0],[113,0]],[[95,-9],[113,-9],[95,9],[113,9]],[[104,-10],[104,10]],[[95,-9],[113,9]],[[113,-9],[95,0],[113,9]]][e];gt(n,i,4.5,"#eafffc",2.5)}),tn(n,"#29e0d0","#eafffc",60)},hunter(n){Ht(n,qt,88,"#16332c"),ht(n,5,()=>{let e=[[48,26],[64,-30],[100,-50],[126,-14],[104,-18],[96,10],[112,22],[80,44]];Ie(n,e,"#2f7d5c",0),Wi(n,e,()=>{Ie(n,[[48,28],[70,-8],[98,-20],[96,12],[114,24],[80,46]],"#17483a",0),gt(n,[[65,-29],[100,-47],[124,-15]],6,"#a4f5cf")}),Ie(n,e,null,5.5),ci(n,"#00f0ff",10,()=>gt(n,[[66,14],[76,-14],[98,-30]],5,"#7ff8ff"))}),tn(n,"#ffa53d","#ffe2b8")},mechcat(n){for(let e of[-1,1])n.save(),n.scale(e,1),Ie(n,[[34,-84],[92,-126],[104,-46]],"#ff9f1a",6),Ie(n,[[60,-86],[85,-106],[90,-66]],"#ffd6ea",4),n.restore();Ht(n,qt,106,"#ff9f1a",6),n.save(),n.beginPath(),n.arc(0,0,103,0,ot),n.arc(0,0,qt,0,ot,!0),n.clip(),Ie(n,[[-130,10],[0,46],[130,10],[130,130],[-130,130]],"#fff6ea",5),n.fillStyle="rgba(190,90,0,.55)";for(let e=64;e<110;e+=9)for(let t=-110;t<110;t+=9)n.beginPath(),n.arc(t+e%2*4,e,(e-58)/16,0,ot),n.fill();for(let e of[-24,0,24])Ie(n,[[e-8,-112],[e+8,-112],[e,-66]],"#7a3d00",4);n.restore();for(let e of[-1,1])for(let t of[-6,12,30])gt(n,[[e*62,8+t*.6],[e*98,t]],4.5,ln);for(let e of[-1,1]){Dt(n,e*74,78,27,"#ffb84d",5.5),Dt(n,e*74,85,10,"#ff6fae",3);for(let t of[-1,0,1])Dt(n,e*74+t*12,67+Math.abs(t)*4,5,"#ff6fae",2.5)}tn(n,"#00f0ff","#dffcff",54)},rat(n){ht(n,12,()=>Ie(n,[[92,-13],[120,-9],[120,9],[92,13]],"#b8492f",5)),Ht(n,qt,104,"#d95a3a"),Ht(n,60,82,"#5a2417",4),ht(n,6,()=>{let e=[];for(let t=0;t<6;t++)e.push([93+Math.cos(t*ot/6)*13,Math.sin(t*ot/6)*13]);Ie(n,e,"#d5dee8",4),Dt(n,93,0,5.5,"#5c697a",3)}),ht(n,9,()=>Ie(n,[[58,-8],[78,4],[58,10]],"#ffb39c",3.5)),tn(n,"#ff6b6b","#ffe0dc")},rex(n){Ht(n,qt,92,"#3b1018"),ht(n,4,()=>{let e=[[58,-34],[92,-40],[118,-34],[126,-14],[126,16],[116,34],[90,40],[58,34]];Ie(n,e,"#e8364a",0),Wi(n,e,()=>{n.fillStyle="#961529",n.fillRect(50,14,90,40),n.fillStyle="#ff93a0",n.fillRect(50,-44,90,10)}),Ie(n,e,null,6);for(let t of[-17,0,17])gt(n,[[100,t],[125,t]],4.5,ln);for(let t of[-26,-9,8,25])Dt(n,109,t,5.5,"#e8f0f8",3);Ie(n,[[62,-20],[80,-24],[80,24],[62,20]],"#6d7c8d",4)}),ht(n,4,()=>Do(n,78,0,9),ot/8),tn(n,"#ffd23d","#fff7c9")},octo(n){ht(n,8,e=>{let t=e%2?"#8a5cff":"#29c4ff",i=e%2?"#4a27b0":"#0f6aa8";gt(n,[[60,0],[88,-30,112,-18],[128,0,112,12],[98,20,97,4]],17,i,5),gt(n,[[60,-3],[88,-33,111,-20],[124,-4,111,8]],9,t);for(let[r,a]of[[80,-14],[93,-19],[106,-14]])Dt(n,r,a+5,3.2,"#ffd0ee",0)}),Ht(n,qt,78,"#6b46e0"),ht(n,8,()=>Dt(n,66,0,6,"#29e0ff",3.5),ot/16),tn(n,"#ff7ad9","#ffe3f7",54)},rider(n){ht(n,2,()=>{for(let e of[-1,1]){let t=[[30,e*82],[66,e*92,92,e*64],[108,e*46,122,e*40]];gt(n,t,14,"#93a2b3",5),gt(n,t,5,"#f3f8ff"),Dt(n,121,e*40,8,"#ff7a1a",4.5)}}),ht(n,2,()=>{n.save(),n.translate(0,-82),Ht(n,16,40,"#171b23",5),n.save(),ht(n,14,()=>gt(n,[[34,0],[40,0]],4,"#5c697a")),ht(n,8,()=>gt(n,[[8,0],[25,0]],3.5,"#d5dfea")),n.restore(),n.beginPath(),n.arc(0,0,25,0,ot),n.lineWidth=5,n.strokeStyle="#ffb000",n.stroke(),Dt(n,0,0,9,"#d5dfea",4),n.restore()});for(let e of[0,ot/2]){n.save(),n.rotate(e),fh(n,60,92,.62,"#ff7a1a","#9c3600","#ffd9b5");for(let t of[-26,0,26])Ie(n,[[72,t-6],[98,t-6],[98,t+6],[72,t+6]],"#93a2b3",4);n.restore()}Ht(n,qt,70,"#ffb000"),ht(n,6,()=>Ie(n,[[58,-5],[70,-9],[70,9],[58,5]],ln,0)),tn(n,"#d5dfea","#fff",57)},tesla(n){Ht(n,qt,108,"#24324a"),Ht(n,90,108,"#5b7492",4),ci(n,"#7fdfff",16,()=>ht(n,9,()=>gt(n,[[72,-14],[84,-4],[76,2],[88,14]],4.5,"#dff8ff"))),ht(n,3,()=>{for(let[e,t]of[[64,20],[77,26],[90,30],[103,26]])Ie(n,[[e-5,-t],[e+6,-t],[e+6,t],[e-5,t]],di(n,0,-t,0,t,"#ffe0b8","#e8893a","#8a4312",.28,.7),4.5);ci(n,"#7fdfff",18,()=>Dt(n,118,0,9,"#eafaff",4))}),tn(n,"#7fdfff","#fff",58)},cactus(n){ht(n,6,()=>{let e=[[54,-20],[84,-42,112,-26],[130,0,112,26],[84,42,54,20]];Ie(n,e,"#3fd67f",0),Wi(n,e,()=>{n.fillStyle="#1c8a4d",n.fillRect(50,10,90,40);for(let t of[-14,0,14])gt(n,[[56,t*.7],[86,t*1.6,120,t*.6]],3.5,"#0f5c33");gt(n,[[62,-25],[86,-36,110,-24]],5,"#c8ffdf")}),Ie(n,e,null,5.5);for(let[t,i,s]of[[118,-18,-.7],[125,0,0],[118,18,.7],[92,-34,-1.3],[92,34,1.3]])gt(n,[[t,i],[t+Math.cos(s)*9,i+Math.sin(s)*9]],3,"#fffbe0",2.2)}),ht(n,6,e=>{if(e%2)return Dt(n,88,0,6,"#1c8a4d",4);for(let t=0;t<5;t++)Dt(n,88+Math.cos(t*ot/5)*9,Math.sin(t*ot/5)*9,7,"#ff6fae",3);Dt(n,88,0,5.5,"#fcee0a",3)},ot/12),tn(n,"#59f2a1","#e4fff0",54)},erin(n){Ht(n,qt,96,"#37424f"),ht(n,3,()=>{let e=[[52,-42],[92,-58],[118,-42],[127,0],[118,42],[92,58],[52,42]];Ie(n,e,"#fcee0a",0),Wi(n,e,()=>{n.fillStyle="#c39a00",n.fillRect(40,18,100,50),Ie(n,[[86,-70],[104,-70],[104,70],[86,70]],"#3c4756",4),n.save(),n.translate(95,0),Ie(n,[[-9,-12],[9,-12],[9,12],[-9,12]],"#00f0ff",4),n.restore(),gt(n,[[93,-55],[116,-40],[124,0]],6,"#fffcc4")}),Ie(n,e,null,6);for(let t of[-34,34])Do(n,72,t,5.5);gt(n,[[104,26],[112,34],[106,40],[114,48]],3.5,ln)}),tn(n,"#8fa3b8","#f0f6fb")},jack(n){Ht(n,qt,116,"#c96a14",6),ht(n,6,()=>{fh(n,60,114,.17,"#ffa53d","#a8520a","#ffe3bd",4.5),Dt(n,88,0,.1,null,0)},ot/12),ht(n,6,()=>{Dt(n,88,0,21,"#2a1a10",5.5),Dt(n,88,0,14,di(n,78,-12,98,12,"#fff2b0","#e8b52a","#8d620a"),4),Dt(n,88,0,5,"#b03018",3)});for(let e=0;e<4;e++)n.save(),n.rotate(e*ot/4+ot/24*2),Ie(n,[[108,-6],[127,0],[108,6]],"#ff2a55",4),n.restore();tn(n,"#ff2a55","#ffd0da",57)},dj(n){Ht(n,qt,120,"#15121c",6);for(let t=72;t<116;t+=6)n.beginPath(),n.arc(0,0,t,0,ot),n.lineWidth=1.4,n.strokeStyle="#3a3247",n.stroke();n.save(),n.globalAlpha=.28;for(let t of[.5,.5+ot/2])n.beginPath(),n.moveTo(0,0),n.arc(0,0,118,t,t+.5),n.closePath(),n.fillStyle="#fff",n.fill();n.restore();let e=[22,34,16,44,28,38,18,30,46,20,36,26];ht(n,24,t=>{let i=e[t%12];Ie(n,[[66,-5],[66+i,-7],[66+i,7],[66,5]],t%2?"#ff7ad9":"#7fdfff",3.5)}),Ht(n,qt,64,"#ff4fc4",5),n.beginPath(),n.arc(0,0,58,0,ot),n.lineWidth=4,n.strokeStyle="#ffd0f0",n.stroke(),ht(n,4,()=>Dt(n,112,0,6.5,"#fcee0a",4))},spam(n){Ht(n,qt,104,"#e8a800"),ht(n,6,e=>{n.save(),n.translate(90,0),n.rotate(.35);let t=34,i=25;Ie(n,[[-i,-t],[i,-t],[i,t],[-i,t]],"#ffffff",5.5),Ie(n,[[i,-t],[i,t],[-4,0]],"#ffe24a",4.5),gt(n,[[-i,-t],[-6,-5]],3.5,ln),gt(n,[[-i,t],[-6,5]],3.5,ln),e%2?(Dt(n,2,0,11,"#ff2a55",4.5),Xu(n,"!",2,0,15,"#fff",Math.PI/2)):Dt(n,2,0,8,"#00c8f0",4),n.restore()}),tn(n,"#fcee0a","#fffce0")},nova(n){Ht(n,qt,118,"#0b2a55",6),Ht(n,104,118,"#1586c4",4),ht(n,8,e=>{ci(n,"#00f0ff",6,()=>{gt(n,[[58,0],[76,0],[84,e%2?9:-9],[100,e%2?9:-9]],4.5,"#4ff5ff"),gt(n,[[62,14],[80,18]],3.5,"#1fb8dc")}),Dt(n,98,e%2?9:-9,6,"#eaffff",3.5),Dt(n,82,19,4.5,"#ff7ad9",3)}),ht(n,4,()=>{Ie(n,[[80,-17],[104,-17],[104,17],[80,17]],"#123d78",5),gt(n,[[86,-9],[98,9]],4.5,"#ff7ad9"),gt(n,[[98,-9],[86,9]],4.5,"#ff7ad9");for(let e of[-10,0,10])gt(n,[[106,e],[113,e]],4,"#d5dfea")},ot/16),tn(n,"#00f0ff","#eaffff",57)},raven(n){for(let[e,t,i,s,r]of[[12,1,"#4b2a80","#22113f","#c48bff"],[12,.82,"#2a2338","#120e1b","#8d79b8"],[9,.62,"#7a3fd0","#3c1a75","#e2c6ff"]])ht(n,e,()=>{n.scale(t,t);let a=[[50,14],[84,-30,128,-26],[116,-14,118,-4],[104,-4,104,8],[84,14,60,34]];Ie(n,a,i,0),Wi(n,a,()=>{Ie(n,[[50,18],[90,-8,130,-26],[120,0,104,12],[84,24,58,40]],s,0),gt(n,[[58,0],[86,-24,124,-25]],4.5,r)}),Ie(n,a,null,5)},t*3);tn(n,"#b066ff","#f1e2ff",54)},twins(n){for(let e of[0,1]){n.save(),n.beginPath(),n.rect(e?0:-140,-140,140,280),n.clip(),Ht(n,qt,118,e?"#f2f7fb":"#1fb3aa",6),Ht(n,98,118,e?"#aebccb":"#0c6f70",4),n.fillStyle=e?"#a9b7c6":"#0c7c7a";for(let t=10;t<100;t+=9)for(let i=-96;i<96;i+=9)Math.hypot(i,t)<96&&(n.beginPath(),n.arc(i+t%2*4,t,t/28,0,ot),n.fill());n.restore()}for(let[e,t]of[[-1,"#eafffc"],[1,"#1fb3aa"]])for(let i of[-58,58])gt(n,[[e*26,i],[e*52,i],[e*62,i*.75],[e*94,i*.75]],4.5,t,2);gt(n,[[0,-118],[0,-qt]],7,"#fcee0a",4),gt(n,[[0,qt],[0,118]],7,"#fcee0a",4),Xu(n,"0",-77,0,46,"#eafffc"),Xu(n,"1",77,0,46,"#29e0d0"),tn(n,"#fcee0a","#fff",53)},chrono(n){ht(n,16,()=>Ie(n,[[104,-9],[124,-7],[124,7],[104,9]],"#d99a2b",4.5)),Ht(n,qt,112,"#f0b83c",5.5),Ht(n,56,98,"#dff6ff",5),ht(n,12,e=>gt(n,[[e%3?88:80,0],[95,0]],e%3?4:7,ln)),n.save(),n.rotate(-.95),Ie(n,[[50,-6],[84,-4],[92,0],[84,4],[50,6]],"#2d6fb8",3.5),n.restore(),n.save(),n.rotate(-2.45),Ie(n,[[50,-8],[72,-7],[80,0],[72,7],[50,8]],"#ff2a55",3.5),n.restore(),ht(n,8,()=>Do(n,105,0,4.5,"#fff3c4"),ot/16),tn(n,"#f0b83c","#fff3c4",57)},david(n){Ht(n,qt,116,"#e3e9ef",6),Ht(n,98,116,"#b7c3cf",4),ht(n,8,()=>{Ie(n,[[62,-13],[96,-13],[96,13],[62,13]],di(n,0,-13,0,13,"#ffffff","#d5dee6","#97a5b3",.3,.7),4.5);for(let e of[-5,4])gt(n,[[68,e],[90,e]],2.4,"#7d8b99")}),ht(n,16,e=>{n.save(),n.translate(108,0),n.rotate(e%2?1:.7),Ie(n,[[-12,0],[0,-9,13,0],[0,9,-12,0]],"#f6c343",3.5),n.restore()}),gt(n,[[70,70],[60,54],[72,44],[64,30]],3.5,"#5c697a"),gt(n,[[-88,-58],[-72,-52],[-70,-36]],3.5,"#5c697a"),tn(n,"#f6c343","#fff6d6",57)},sheep(n){ht(n,11,()=>Dt(n,100,0,27,"#c9a7ff",6)),Dt(n,0,0,104,"#c9a7ff",0),ht(n,11,()=>{n.beginPath(),n.arc(98,0,19,-1.2,1.2),n.lineWidth=7,n.strokeStyle="#f3e9ff",n.stroke()}),ht(n,9,()=>Dt(n,78,0,19,"#dcc6ff",4.5),.2),ht(n,9,()=>{n.beginPath(),n.arc(77,2,10,.2,5),n.lineWidth=4,n.strokeStyle="#8a63d8",n.stroke()},.2),ht(n,3,()=>ci(n,"#fcee0a",8,()=>Ie(n,[[92,-4],[104,-20],[103,-7],[115,-8],[100,14],[102,1]],"#fcee0a",4))),Ht(n,qt,64,"#e9dcff",5),tn(n,"#7fdfff","#fff",54)},maiden(n){ht(n,12,e=>Ie(n,[[92,-9],[e%2?114:127,0],[92,9]],e%2?"#d8b46a":"#c4d0dd",4.5)),Ht(n,qt,100,"#2c2533",5.5),Ht(n,90,100,"#d8b46a",4),ht(n,12,e=>{Ie(n,[[56,-7],[78,-13,88,0],[78,13,56,7]],e%2?"#c22b52":"#5a3fa8",4),gt(n,[[62,-4],[76,-7]],3,e%2?"#ff9ab0":"#c0a8ff")}),ht(n,12,()=>Dt(n,84,0,4.5,"#d8b46a",3),ot/24),tn(n,"#d8b46a","#fff1cf",55)},theseus(n){let e=[["#ff9a4d","#a8501a","#ffd9b5"],["#a9b7c6","#5c697a","#f0f6fb"],["#4fb8ad","#1f6e68","#c4fff8"],["#d9c08a","#8a7038","#fff3cf"],["#c25b5b","#6e2424","#ffc4c4"],["#8fa3b8","#4a5a6c","#e3edf6"],["#ffb36b","#a8601a","#ffe6cc"]],t=[118,108,124,110,120,106,116];Ht(n,qt,96,"#20262f"),ht(n,7,i=>{fh(n,55,t[i],.41,...e[i],5.5),Do(n,t[i]-14,16,4.6),Do(n,t[i]-14,-16,4.6)}),ht(n,7,()=>{for(let i of[70,82,94])gt(n,[[i,-8],[i,8]],4,"#f0f6fb",2.5)},ot/14),tn(n,"#ffb36b","#fff",57)},proteus(n){let e=[[44,24],[58,-40,104,-44],[130,-40,124,-20],[118,-4,104,-14],[90,-20,88,4],[88,34,60,46]];ht(n,7,()=>{Ie(n,e,"#ff7ad9",6),Wi(n,e,()=>{Ie(n,[[44,30],[70,-10,108,-20],[130,-10,100,10],[90,40,56,54]],"#c22f9b",0),gt(n,[[62,-18],[78,-36,104,-37]],7,"#ffe3f7")})}),ht(n,7,t=>Dt(n,114+t%3*3,20,5+t%2*3,t%2?"#7fdfff":"#ff7ad9",4)),tn(n,"#7fdfff","#fff",56)},host(n){n.scale(.94,.94),Ht(n,qt,88,"#2b1145"),ht(n,8,e=>{let t=e%2?1:-1,i=[[52,10*t],[74,-34*t,98,-8*t],[112,10*t,124,-12*t]];gt(n,i,15,"#6a2bb8",5),gt(n,i.map(s=>s.map((r,a)=>a%2?r-3:r)),6,"#cf9bff")}),ht(n,4,()=>{Ie(n,[[70,0],[90,-24,112,0],[90,24,70,0]],"#fdf2ff",5.5),Dt(n,91,0,10,"#ff2a8a",4),Ie(n,[[91,-8],[94,0],[91,8],[88,0]],ln,0),Dt(n,95,-4,2.4,"#fff",0)},ot/16),tn(n,"#ff2a8a","#ffd0e6",56)},undead(n){Ht(n,qt,92,"#16382c"),ci(n,"#59f2a1",12,()=>ht(n,5,()=>Dt(n,76,0,6,"#8dffc4",0),ot/10)),ht(n,10,()=>{gt(n,[[54,-8],[84,-22,98,4]],9,"#8d9688",4.5),gt(n,[[56,-10],[84,-24,97,0]],4,"#f4f3df")}),ht(n,5,()=>{let e=[[94,-20],[116,-24,124,-4],[126,16,110,20],[104,20,104,13],[92,13],[84,0,94,-20]];n.save(),n.translate(105,0),n.rotate(Math.PI/2),Dt(n,0,-5,20,"#ecebd6",5.5),Ie(n,[[-11,8],[11,8],[9,22],[-9,22]],"#ecebd6",5),n.fillStyle="#ecebd6",n.fillRect(-9,4,18,8),Dt(n,-8,-4,5.6,"#0f2a20",0),Dt(n,8,-4,5.6,"#0f2a20",0),Dt(n,-8,-4,2.4,"#8dffc4",0),Dt(n,8,-4,2.4,"#8dffc4",0),gt(n,[[-3,14],[-3,21]],2.6,ln),gt(n,[[4,14],[4,21]],2.6,ln),n.restore()}),tn(n,"#59f2a1","#e4fff0",55)}};function Yu(n,e){gy[e](n),n.save(),n.globalCompositeOperation="destination-out",n.beginPath(),n.arc(0,0,qt-2.5,0,ot),n.fill(),n.restore()}var Us=Math.PI*2,Xi=272,ha=80,Ju=n=>n&&n.stops?Ju(n.stops[n.stops.length>>1]):typeof n=="string"&&n[0]==="#"?n:null;function xy(){let n=[],e=[],t={M:[1,0,0,1,0,0],fillStyle:"#000",strokeStyle:"#000",lineWidth:1,shadowBlur:0,globalAlpha:1,clip:!1,erase:!1},i=[],s=(p,u)=>{let d=t.M;return[d[0]*p+d[2]*u+d[4],d[1]*p+d[3]*u+d[5]]},r=()=>Math.sqrt(Math.abs(t.M[0]*t.M[3]-t.M[1]*t.M[2])),a=()=>i[i.length-1],o=(p,u,d,g,S,x)=>{let[h,M,T,_,v,b]=t.M;t.M=[h*p+T*u,M*p+_*u,h*d+T*g,M*d+_*g,h*S+T*x+v,M*S+_*x+b]},l=(p,u)=>{for(let d=1;d<=p;d++)a().p.push(s(...u(d/p)))},c=()=>{let p={stops:[],addColorStop(u,d){p.stops.push(d)}};return p},f={save(){e.push({...t})},restore(){t=e.pop()||t},translate(p,u){o(1,0,0,1,p,u)},scale(p,u){o(p,0,0,u,0,0)},rotate(p){o(Math.cos(p),Math.sin(p),-Math.sin(p),Math.cos(p),0,0)},beginPath(){i=[]},closePath(){a()&&(a().closed=!0)},moveTo(p,u){i.push({p:[s(p,u)],l:[p,u]})},lineTo(p,u){if(!a())return f.moveTo(p,u);a().p.push(s(p,u)),a().l=[p,u]},quadraticCurveTo(p,u,d,g){let[S,x]=a().l;l(6,h=>{let M=1-h;return[M*M*S+2*M*h*p+h*h*d,M*M*x+2*M*h*u+h*h*g]}),a().l=[d,g]},bezierCurveTo(p,u,d,g,S,x){let[h,M]=a().l;l(8,T=>{let _=1-T;return[_*_*_*h+3*_*_*T*p+3*_*T*T*d+T*T*T*S,_*_*_*M+3*_*_*T*u+3*_*T*T*g+T*T*T*x]}),a().l=[S,x]},arc(p,u,d,g,S,x){let h=S-g;x&&h>0&&(h-=Us),!x&&h<0&&(h+=Us);let M=Math.abs(h)>Us-.01,T=Math.max(4,Math.min(64,Math.ceil(Math.abs(h)*Math.sqrt(d*r())*1.15)));if(M){i.push({p:Array.from({length:T},(_,v)=>s(p+Math.cos(v/T*Us)*d,u+Math.sin(v/T*Us)*d)),closed:!0,r:d*r(),c:s(p,u),l:[p+d,u]});return}(!a()||a().r)&&i.push({p:[]});for(let _=0;_<=T;_++){let v=g+h*_/T;a().p.push(s(p+Math.cos(v)*d,u+Math.sin(v)*d))}a().l=[p+Math.cos(S)*d,u+Math.sin(S)*d]},rect(p,u,d,g){f.moveTo(p,u),f.lineTo(p+d,u),f.lineTo(p+d,u+g),f.lineTo(p,u+g),f.closePath()},clip(){t.clip=!0},createLinearGradient:c,createRadialGradient:c,fillRect(){},strokeRect(){},fillText(){},strokeText(){},setLineDash(){},drawImage(){},measureText:()=>({width:10}),fill(){let p=Ju(t.fillStyle),u=i.length&&i[0].r>78;if(!p||t.erase||t.globalAlpha<.6||t.clip&&!u||p==="#05060a"||!i.length||i[0].p.length<3)return;let d=i[0],g=i.slice(1).filter(S=>S.r&&d.r&&S.r<d.r);d.r&&d.r<66&&Math.hypot(...d.c)<2||n.push({p:d.p,holes:g.map(S=>S.p),c:p,neon:t.shadowBlur>0})},stroke(){let p=Ju(t.strokeStyle),u=t.lineWidth*r();if(!(!p||t.erase||t.globalAlpha<.6||t.clip||p==="#05060a"||u<(t.shadowBlur>0?2.5:4))){for(let d of i)if(d.r){if(d.r<62)continue;let g=d.p.length,S=x=>Array.from({length:g},(h,M)=>[d.c[0]+Math.cos(M/g*Us)*x,d.c[1]+Math.sin(M/g*Us)*x]);n.push({p:S(d.r+u/2),holes:[S(d.r-u/2)],c:p,neon:t.shadowBlur>0})}else if(d.p.length>1){let g=d.closed?[...d.p,d.p[0]]:d.p,S=[],x=[];g.forEach((h,M)=>{let T=g[Math.max(0,M-1)],_=g[Math.min(g.length-1,M+1)],v=Math.hypot(_[0]-T[0],_[1]-T[1])||1,b=-(_[1]-T[1])/v*u/2,m=(_[0]-T[0])/v*u/2;S.push([h[0]+b,h[1]+m]),x.unshift([h[0]-b,h[1]-m])}),n.push({p:[...S,...x],holes:[],c:p,neon:t.shadowBlur>0})}}}};for(let p of["fillStyle","strokeStyle","lineWidth","shadowBlur","globalAlpha"])Object.defineProperty(f,p,{get:()=>t[p],set:u=>{t[p]=u}});return Object.defineProperty(f,"globalCompositeOperation",{set:p=>{t.erase=p==="destination-out"},get:()=>"source-over"}),{g:f,out:n}}var _y=n=>{let e=0;for(let t=0,i=n.length-1;t<n.length;i=t++)e+=n[i][0]*n[t][1]-n[t][0]*n[i][1];return Math.abs(e/2)},wp=(n,e,t)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++)n[s][1]>t!=n[r][1]>t&&e<(n[r][0]-n[s][0])*(t-n[s][1])/(n[r][1]-n[s][1])+n[s][0]&&(i=!i);return i};function Zu(n,e){let t=n.attributes.position,i=[];for(let r=0;r<t.count;r+=3)(t.getY(r)>e||t.getY(r+1)>e||t.getY(r+2)>e)&&i.push(r,r+1,r+2);let s=new It;for(let r of["position","normal","uv","color"]){let a=n.attributes[r];if(!a)continue;let o=new Float32Array(i.length*a.itemSize);i.forEach((l,c)=>{for(let f=0;f<a.itemSize;f++)o[c*a.itemSize+f]=a.array[l*a.itemSize+f]}),s.setAttribute(r,new an(o,a.itemSize))}return s}function $u(n,e,t,i,s,r){let{g:a,out:o}=xy();(n==="crown"?Yu:qu)(a,e);let l=t/128,c=new Float32Array(ha*ha),f=Xi/ha,p=[],u=[],d=[],g=0,S=0;if(n==="crown"){let m=7;for(let D of e)m=(m*31+D.charCodeAt(0))%9973;let E=5+m%3;for(let D of o){let C=Math.max(...D.p.map(([O,H])=>Math.hypot(O,H))),U=Math.min(...D.p.map(([O,H])=>Math.hypot(O,H)));C>78&&U>C*.97&&(D.p=D.p.map(([O,H])=>{let P=(Math.atan2(H,O)/Us+1)%1*E,B=Math.floor(P),Z=P-B,J=1-(.1+.14*(m*(B+3)*7%10)/10)*(Z<.82?1-Z/.82:(Z-.82)/.18);return[O*J,H*J]}))}}for(let m of o){let E=_y(m.p);if(E<55)continue;let D=1e9,C=-1e9,U=1e9,O=-1e9;for(let[ge,_e]of m.p)D=Math.min(D,ge),C=Math.max(C,ge),U=Math.min(U,_e),O=Math.max(O,_e);let H=[],P=ge=>Math.max(0,Math.min(ha-1,Math.floor((ge+Xi/2)/f)));for(let ge=P(U);ge<=P(O);ge++)for(let _e=P(D);_e<=P(C);_e++){let xt=(_e+.5)*f-Xi/2,ce=(ge+.5)*f-Xi/2;wp(m.p,xt,ce)&&!m.holes.some(Se=>wp(Se,xt,ce))&&H.push(ge*ha+_e)}let B=H.length?H.map(ge=>c[ge]).sort((ge,_e)=>ge-_e):[c[P((U+O)/2)*ha+P((D+C)/2)]],Z=n==="crown"&&m.holes.length&&E>9e3,J=Z?.03*S++:Math.min(s*1.7,B[Math.floor(B.length*.62)]),ie=s*(E>9e3?.8:E>1300?1:E>350?.62:.4),V=Math.min(J+ie,n==="crown"?s*2.1:9);for(let ge of H)c[ge]=Math.max(c[ge],V);let te=ge=>ge.map(_e=>new me(_e[0]*l,_e[1]*l)),re=new Vn(te(m.p));for(let ge of m.holes)re.holes.push(new tr(te(ge)));let oe=Math.min(.045,Math.sqrt(E)*l*.09),Ee=8e-4*(g++%40),Q;try{Q=new Jn(re,{depth:Math.max(.02,V-oe),bevelEnabled:!0,bevelThickness:oe,bevelSize:oe,bevelOffset:-oe*.5,bevelSegments:1,curveSegments:1})}catch{continue}Q=Q.index?Q.toNonIndexed():Q,Q.rotateX(Math.PI/2).translate(0,i+V-oe*1+Ee,0);let ve=new Oe(m.c),Ae=Q.attributes.position,qe=Q.attributes.uv,De=new Float32Array(Ae.count*3);for(let ge=0;ge<Ae.count;ge++){let _e=Ae.getX(ge),xt=Ae.getZ(ge);qe.setXY(ge,.5+_e/l/Xi,.5-xt/l/Xi),r&&Ae.setY(ge,Ae.getY(ge)+r*Math.max(0,1-Math.hypot(_e,xt)/t)),De.set([ve.r,ve.g,ve.b],ge*3)}Q.setAttribute("color",new an(De,3));let et=Q.groups[0].count,kt=(ge,_e)=>{let xt=new It;for(let ce of["position","normal","uv","color"]){let Se=Q.attributes[ce];xt.setAttribute(ce,new an(Se.array.slice(ge*Se.itemSize,_e*Se.itemSize),Se.itemSize))}return xt};m.neon?d.push(Zu(kt(0,Ae.count),i+.03)):(p.push(Zu(kt(0,et),i+.03)),u.push(Zu(kt(et,Ae.count),i+.03)))}let x=m=>(m=m.filter(E=>E.attributes.position.count)).length?Ut(m):null,h={cap:x(p),side:x(u),neon:x(d)},M=x([...p,...u,...d]);for(let m of["normal","uv","color"])M.deleteAttribute(m);let T=uh(M,.002);T.computeVertexNormals(),h.ink=T;let _=document.createElement("canvas");_.width=_.height=512;let v=_.getContext("2d");v.scale(512/Xi,512/Xi),v.translate(Xi/2,Xi/2),(n==="crown"?Yu:qu)(v,e);let b=new Es(_);return b.colorSpace=un,b.anisotropy=4,h.map=b,h}var vy=Math.PI*2,yy={sweep:[[0,0],[.25,.3],[.55,.62],[.86,1],[.9,.62],[1,0]],axe:[[0,.05],[.12,.78],[.24,.66],[.36,.96],[.48,.82],[.62,1],[.74,.8],[.88,.86],[1,.02]],moon:[[0,0],[.18,.55],[.4,.82],[.66,.8],[.94,1],[1,.3]],ram:[[0,.1],[.1,.84],[.45,1],[.7,.88],[.8,.45],[1,.12]],claw:[[0,0],[.4,.34],[.8,1],[1,.05]],step:[[0,.08],[.2,.46],[.34,.4],[.52,.76],[.64,.66],[.84,1],[1,.08]],flame:[[0,0],[.16,.5],[.26,.26],[.48,.8],[.58,.5],[.84,1],[1,0]],bolt:[[0,0],[.3,.8],[.44,.42],[.72,1],[1,0]]},Ap={vibrosword:["#ff2a55",[["sweep",0,.43,1],["sweep",.47,.34,.8],["claw",.85,.12,.5]]],chainaxe:["#ff2a55",[["axe",0,.27,1],["axe",.34,.22,.82],["axe",.64,.25,.93],["claw",.91,.08,.45]]],plasmascythe:["#b44dff",[["moon",0,.4,1],["moon",.46,.3,.86],["claw",.8,.16,.7]]],hydrohammer:["#ff2a55",[["ram",0,.26,1],["ram",.3,.16,.72],["ram",.5,.24,.94],["ram",.79,.16,.66]]],gatling:["#14c4f5",[["step",0,.27,1],["claw",.3,.12,.7],["step",.45,.22,.86],["claw",.7,.1,.62],["claw",.83,.13,.8]]],shotgun:["#ff7a1a",[["ram",0,.2,1],["claw",.22,.1,.6],["ram",.35,.18,.84],["claw",.56,.1,.7],["ram",.69,.19,.93],["claw",.9,.08,.5]]],railgun:["#14c4f5",[["sweep",.02,.5,1],["step",.56,.24,.78],["claw",.84,.13,.6]]],smartpistol:["#2fe39a",[["step",0,.3,1],["claw",.34,.12,.62],["step",.5,.27,.88],["claw",.82,.14,.7]]],missilepod:["#ffb400",[["step",0,.2,.92],["sweep",.24,.24,1],["step",.52,.18,.76],["sweep",.73,.23,.9]]],grenade:["#8bd943",[["claw",0,.18,1],["claw",.2,.13,.72],["claw",.36,.17,.92],["claw",.55,.12,.66],["claw",.69,.16,.97],["claw",.87,.11,.6]]],flamer:["#ff5a1f",[["flame",0,.36,1],["flame",.39,.26,.8],["flame",.68,.29,.92]]],emp:["#3d7bff",[["bolt",0,.21,1],["bolt",.23,.14,.7],["bolt",.39,.19,.9],["bolt",.6,.13,.64],["bolt",.75,.2,.96]]]};function Rp(n,e=1.2,t=1.42,i=2.62){let[s,r]=Ap[n]||Ap.vibrosword,a=new Oe(s),o=new Oe("#2b3650"),l=new Oe("#46556f"),c=new Oe("#e8f1fa"),f=new Oe("#93a5bb"),p=new Oe("#141a26"),u=[],d=[],g=[],S=(M,T,_,v,b=u)=>{if(b.push(...M,...T,..._),v)for(let m=0;m<3;m++)d.push(v.r,v.g,v.b)},x=(M,T,_,v,b,m)=>{S(M,T,_,b,m),S(M,_,v,b,m)};r.forEach(([M,T,_,v])=>{let b=yy[M],m=b.map(([C,U])=>{let O=t+(i-t)*U*v,H=ie=>-(T+C*_)*vy-.42*Math.max(0,ie-t)/(i-t),P=1+.1*U*v,B=(ie,V)=>{let te=H(ie);return[Math.cos(te)*ie,V,Math.sin(te)*ie]},Z=e+(O-e)*.5,J=e+(O-e)*.8;return[B(e,P+.16),B(Z,P+.2+.12*U),B(J,P+.13),B(O,P-.03),B(J,P-.15),B(e,P-.2)]});for(let C=0;C+1<m.length;C++){let U=m[C],O=m[C+1],H=C===m.length-2;x(U[0],U[1],O[1],O[0],H?o:a),x(U[1],U[2],O[2],O[1],H?o:C%2?l:o),x(U[2],U[3],O[3],O[2],H?f:c),x(U[3],U[4],O[4],O[3],p),x(U[4],U[5],O[5],O[4],p),x(U[5],U[0],O[0],O[5],p);let P=(B,Z)=>[B[0],B[1]+Z,B[2]];H||x(P(U[1],.012),P(U[1].map((B,Z)=>B+(U[2][Z]-B)*.16),.014),P(O[1].map((B,Z)=>B+(O[2][Z]-B)*.16),.014),P(O[1],.012),null,g)}let E=m[0],D=m[m.length-1];for(let C=1;C<5;C++)S(E[0],E[C+1],E[C],f),S(D[0],D[C],D[C+1],f)});let h=(M,T)=>{let _=0;for(let b=0;b<M.length;b+=9)_+=M[b]*(M[b+4]*M[b+8]-M[b+5]*M[b+7])-M[b+1]*(M[b+3]*M[b+8]-M[b+5]*M[b+6])+M[b+2]*(M[b+3]*M[b+7]-M[b+4]*M[b+6]);if(T&&_<0)for(let b=0;b<M.length;b+=9)for(let m=0;m<3;m++)[M[b+3+m],M[b+6+m]]=[M[b+6+m],M[b+3+m]];let v=new It;return v.setAttribute("position",new at(M,3)),T&&v.setAttribute("color",new at(T,3)),v.computeVertexNormals(),v};return{body:h(u,d),edge:h(g),col:s}}var qi=Math.PI*2,Lt=(n,e,t)=>new k(n,e,t);function Cp({paint:n,neon:e,inkMat:t,inkOf:i,cvTex:s,once:r,cel:a}){let o=P=>{P=P.index?P.toNonIndexed():P;for(let B of Object.keys(P.attributes))["position","normal","uv"].includes(B)||P.deleteAttribute(B);return P.computeVertexNormals(),P},l=P=>(P=P.index?P.toNonIndexed():P,P),c=(P,B,Z,J=0,ie=0,V=0,te=.07)=>{let re=new Vn,oe=P/2-te,Ee=B/2-te,Q=Math.min(oe,Ee)*.35;return[[-oe+Q,-Ee],[oe-Q,-Ee],[oe,-Ee+Q],[oe,Ee-Q],[oe-Q,Ee],[-oe+Q,Ee],[-oe,Ee-Q],[-oe,-Ee+Q]].forEach((ve,Ae)=>re[Ae?"lineTo":"moveTo"](...ve)),re.closePath(),o(new Jn(re,{depth:Z-2*te,bevelEnabled:!0,bevelSize:te,bevelThickness:te,bevelSegments:1}).translate(J,ie,V-Z/2+te))},f=(P,B,Z,J,ie=16)=>l(new Fn(P,ie,ie>>1).translate(B,Z,J)),p=(P,B)=>new ir(P.map(Z=>new me(...Z)),B),u=(P,B,Z)=>P.applyQuaternion(new Gn().setFromUnitVectors(Lt(0,1,0),B.clone().normalize())).translate(Z.x,Z.y,Z.z),d=(P,B,Z,J=Z,ie=8)=>{let V=B.clone().sub(P);return o(u(new on(J,Z,V.length(),ie),V,P.clone().add(B).multiplyScalar(.5)))},g=(P,B,Z,J,ie=14)=>o(u(new on(P*.86,P,B,ie),Z,J));function S(P,B,Z,J=10,ie=7,V=1){let te=new Si(P),re=l(new $n(te,J,1,ie)),oe=re.attributes.position,Ee=re.attributes.uv,Q=Lt(0,0,0);for(let ve=0;ve<oe.count;ve++){let Ae=Ee.getX(ve),qe=B+(Z-B)*Ae;te.getPointAt(Ae,Q),oe.setXYZ(ve,Q.x+(oe.getX(ve)-Q.x)*qe*V,Q.y+(oe.getY(ve)-Q.y)*qe,Q.z+(oe.getZ(ve)-Q.z)*qe)}return o(re)}let x=()=>n(8558260,{metalness:.32,roughness:.34}),h=()=>n(12899044,{metalness:.5,roughness:.26}),M=()=>n(2898e3,{metalness:.5,roughness:.4}),T=()=>n(16569866,{metalness:.2,roughness:.4}),_=()=>r("mR",()=>e(16719685,1.35)),v=()=>r("mC",()=>e(3528959,1.7)),b=()=>r("mH",()=>new mt({color:new Oe(3,3,3)})),m=(P,B)=>r("mb"+P,()=>{let Z=new Map,J=[];for(let[V,te,re]of B())Z.has(te)||Z.set(te,[]),Z.get(te).push(V),re||J.push(V);let ie=[...Z].map(([V,te])=>({g:Ut(te),m:V}));return ie.ink=J.length?i(Ut(J)):null,ie});function E(P,B,Z=0,J=0,ie=0){let V=new st;V.position.set(Z,J,ie);for(let te of P){let re=new Ze(te.g,te.m);re.castShadow=!te.m.isMeshBasicMaterial,re.receiveShadow=re.castShadow,re.userData.m=te.m,V.add(re)}return P.ink&&V.add(new Ze(P.ink,t)),B.add(V),V}let D={};D[0]=()=>{let P=new st,B=new st;P.add(B);let Z=(V,te,re,oe)=>{let Ee=new Fn(1,9,7,0,qi,0,Math.PI*.5);return Ee.scale(1.5*re,.98*re,1.3*re).translate(0,oe,0),Ee};E(m("crab",()=>{let V=[],te=(re,oe,Ee,Q)=>{let ve=o(Z(0,0,re,oe)),Ae=ve.attributes.position;for(let qe=0;qe<Ae.count;qe++)Ae.setX(qe,Math.max(Ee,Math.min(Q,Ae.getX(qe))));return o(ve)};V.push([te(.95,1.32,-9,9),M()],[te(1.03,1.32,-.36,.36),x()],[te(1,1.32,.46,9),x()],[te(1,1.32,-9,-.46),x()]),V.push([o(p([[0,.78],[.75,.8],[1.26,1.08],[1.32,1.3],[0,1.34]],12).scale(1.12,1,1)),M()]),V.push([c(.62,.16,.5,0,2.3,.1),h()],[c(.4,.06,.12,0,2.4,.2,.02),v(),1],[c(.4,.06,.12,0,2.4,-.02,.02),v(),1]);for(let re of[-1,1])V.push([c(.66,.78,1.1,re*1.5,1.62,.1,.12),x()],[c(.2,.5,.72,re*1.86,1.62,.12,.06),h()],[f(.17,re*1.5,1.66,.68),_(),1],[g(.25,.1,Lt(0,0,1),Lt(re*1.5,1.66,.65)),M()],[c(.34,.07,.5,re*.92,2.13,.05,.02).rotateZ(0),T()]);for(let[re,oe,Ee]of[[0,1.66,.19],[-.4,1.4,.23],[.4,1.4,.23]])V.push([g(Ee+.09,.2,Lt(re*.35,.25,1),Lt(re,oe,1.18-(oe-1.4)*.5)),M()],[f(Ee,re*1.03,oe+.02,1.25-(oe-1.4)*.5),_(),1]);for(let re of[-1,1])V.push([S([Lt(re*.26,1.06,1.12),Lt(re*.36,.84,1.42),Lt(re*.1,.6,1.5)],.13,.03,6,6),h()]);return V}),B);let J=[];for(let V of[-1,1])for(let te of[0,1,2]){let re=[.55,-.15,-.8][te],oe=E(m("leg"+V+te,()=>{let Ee=Lt(0,0,0),Q=Lt(V*.82,.42,[.32,0,-.35][te]),ve=Lt(V*1.24,-1.12,[.55,0,-.6][te]),Ae=[[d(Ee,Q,.2,.17),M()],[f(.25,Q.x,Q.y,Q.z,10),h()]];return Ae.push([S([Q,Q.clone().lerp(ve,.42).add(Lt(V*.26,.1,0)),ve],.3,.03,8,6,.8),x()],[c(.1,.42,.14,Q.x+V*.32,Q.y-.42,Q.z,.03),T()]),Ae}),P,V*1.18,1.14,re);oe.userData.s=V,oe.userData.p=(te+(V>0?1:0))%2,J.push(oe)}let ie=[-1,1].map(V=>{let te=E(m("arm"+V,()=>[[d(Lt(0,0,0),Lt(V*.34,.05,.62),.19,.17),M()],[f(.24,V*.34,.05,.62,10),h()],[S([Lt(V*.34,.05,.6),Lt(V*.42,.02,1),Lt(V*.16,0,1.3)],.34,.24,6,7),x()],[S([Lt(V*.3,0,1.2),Lt(V*.38,0,1.62),Lt(V*-.1,0,2.02)],.26,.03,8,6),h()]]),P,V*.86,.98,.75),re=E(m("jaw"+V,()=>[[S([Lt(0,0,0),Lt(V*-.34,0,.34),Lt(V*-.22,0,.82)],.2,.03,8,6),h()]]),te,V*.12,0,1.18);return{A:te,J:re,s:V}});return{root:P,step(V,te){let re=Math.min(1,te.v/60),oe=V*(6+re*9);B.position.y=.05*Math.sin(oe*2)*(.4+re),B.rotation.z=.05*Math.sin(oe)*re,J.forEach(Ee=>{let Q=Math.sin(oe+Ee.userData.p*Math.PI);Ee.rotation.z=Ee.userData.s*Math.max(0,Q)*.3*(.18+re),Ee.rotation.y=Math.cos(oe+Ee.userData.p*Math.PI)*.26*re});for(let Ee of ie){let Q=Math.pow(Math.max(0,Math.sin(V*3.2+Ee.s)),6);Ee.J.rotation.y=Ee.s*(-.34+.42*Q),Ee.A.rotation.y=Ee.s*.12*Math.sin(V*1.6),Ee.A.rotation.x=-.12-.1*Math.sin(V*2.1+Ee.s)}}}},D[2]=()=>{let P=new st,B=new st;P.add(B);let Z=1.62,J=Z+.34,ie=re=>re.rotateZ(-Math.PI/2),V=E(m("wheel",()=>{let re=[];re.push([o(ie(p([[1.1,-.62],[1.42,-.62],[Z,-.42],[Z,.42],[1.42,.62],[1.1,.62],[1.1,-.62]].reverse(),22))),M()]);for(let oe=0;oe<22;oe++)re.push([c(1.02,.12,.26,0,Z+.02,0,.03).rotateX(oe/22*qi),x()]);for(let oe of[-1,1]){let Ee=[[0,oe*.5],[.55,oe*.62],[.98,oe*.5],[1.14,oe*.46],[1.14,oe*.3],[0,oe*.3]];re.push([o(ie(p(oe>0?Ee.reverse():Ee,18))),x()]),re.push([ie(new Pn(1.2,.085,6,30).rotateX(Math.PI/2).translate(0,oe*.58,0)).toNonIndexed(),h()]);for(let Q=0;Q<6;Q++)re.push([c(.08,.34,.2,oe*.6,.8,0,.02).rotateX(Q/6*qi),Q%2?_():T(),Q%2]),re.push([g(.07,.1,Lt(oe,0,0),Lt(oe*.6,.86,0),6).rotateX((Q+.5)/6*qi),h()])}for(let[oe,Ee,Q]of[[-.36,0,11],[0,.5,11],[.36,0,11]])for(let ve=0;ve<Q;ve++)re.push([o(new er(.17,.46,7).translate(oe,Z+.26,0).rotateX((ve+Ee)/Q*qi)),h()]);return re}),B,0,J,0);E(m("pods",()=>{let re=[[d(Lt(-1.05,0,0),Lt(1.05,0,0),.2,.2,10),M()]];for(let oe of[-1,1])re.push([c(.5,.56,1.1,oe*1.18,0,.1,.1),x()],[c(.08,.26,.5,oe*1.45,.04,0,.02),_(),1],[c(.3,.08,.6,oe*1.18,.3,.1,.03),T()]),re.push([d(Lt(oe*1.18,0,.6),Lt(oe*1.18,0,1.16),.2,.2,8),h()],[g(.13,.03,Lt(0,0,1),Lt(oe*1.18,0,1.18),8),_(),1]);return re}),B,0,J,0);let te=0;return{root:P,step(re,oe,Ee){te+=Ee*(oe.v>25?oe.v/22.8/Z:2.2),V.rotation.x=te;let Q=oe.v>60?0:1;B.rotation.z=.07*Math.sin(re*2.3)*Q,B.position.y=Math.abs(Math.sin(re*17))*.05}}};let C=()=>r("veins",()=>s(512,256,P=>{let B=P.createLinearGradient(0,0,0,256);B.addColorStop(0,"#2a6fd0"),B.addColorStop(.3,"#2b2f8c"),B.addColorStop(1,"#3a1f78"),P.fillStyle=B,P.fillRect(0,0,512,256),P.lineCap=P.lineJoin="round";for(let[Z,J]of[[24,"rgba(53,216,255,.28)"],[12,"#35d8ff"],[4,"#eaffff"]]){P.lineWidth=Z,P.strokeStyle=J;for(let ie=0;ie<8;ie++){let V=ie*64+32;P.beginPath(),P.moveTo(V,70),P.bezierCurveTo(V+26,96,V-24,118,V+6,150),P.stroke(),P.beginPath(),P.moveTo(V+32,118),P.lineTo(V+32+(ie%2?9:-9),146),P.stroke()}P.beginPath();for(let ie=0;ie<=32;ie++)P[ie?"lineTo":"moveTo"](ie*16,200+(ie%2?10:-10));P.stroke()}})),U={value:0},O=P=>{let B=P.clone(),Z=P.onBeforeCompile;return B.onBeforeCompile=J=>{Z&&Z(J),J.uniforms.sw=U,J.vertexShader=`uniform float sw;
`+J.vertexShader.replace(/#include <begin_vertex>|vec3 transformed = position \+ normal \* 0.042;/,ie=>ie+`
{ float k = max(0., -position.y), a = atan(position.z, position.x); transformed.x += sin(sw * 3.2 + position.y * 2.1 + a * 2.) * k * .16; transformed.z += cos(sw * 2.7 + position.y * 2.4 + a * 3.) * k * .16; }`)},B.customProgramCacheKey=()=>"sway"+(P===t),B};D[5]=()=>{let P=new st,B=new st;P.add(B);let Z=E(r("mbbell",()=>{let V=p([[1.42,-.06],[1.62,.02],[1.66,.2],[1.55,.62],[1.24,1.06],[.78,1.36],[.36,1.48],[0,1.5]],32),te=r("bellM",()=>a(new fn({map:C(),emissive:16777215,emissiveMap:C(),emissiveIntensity:.55,metalness:.25,roughness:.16,envMapIntensity:1.5}))),re=[{g:V,m:te}];return re.ink=i(V),re}),B);E(m("jelly",()=>{let V=[[o(p([[0,-.34],[.8,-.34],[1.3,-.2],[1.5,.02],[0,.04]],18)),M()],[f(.42,0,1.44,0).scale(1,1,1),v(),1],[new Pn(.48,.09,8,24).rotateX(Math.PI/2).translate(0,1.47,0).toNonIndexed(),h()]];for(let te=0;te<6;te++){let re=te/6*qi+Math.PI/2,oe=Lt(Math.cos(re),-.12,Math.sin(re));V.push([g(.33,.36,oe,oe.clone().multiplyScalar(1.56),12),x()],[f(.22,oe.x*1.72,oe.y*1.7,oe.z*1.72),_(),1])}return V}),B);let J=r("mbcables",()=>{let V=[[],[],[]],te=[];for(let oe=0;oe<9;oe++){let Ee=oe/9*qi+.2,Q=oe%3?.95:.5,ve=1.5+oe*7%4*.22,Ae=Math.cos(Ee),qe=Math.sin(Ee),De=Lt(Ae*Q*1.55,-ve,qe*Q*1.55);V[oe%3].push(S([Lt(Ae*Q,-.25,qe*Q),Lt(Ae*Q*1.05,-ve*.5,qe*Q*1.05),De],.12,.06,9,6)),te.push(S([De,De.clone().add(Lt(Ae*.05,-.36,qe*.05))],.15,.02,3,6))}let re=[[V[0],O(h())],[V[1],O(T())],[V[2],O(x())],[te,O(_())]].map(([oe,Ee])=>({g:Ut(oe),m:Ee}));return re.ink=i(Ut([...V.flat(),...te])),re.inkM=O(t),re}),ie=E(J,B);return ie.children[ie.children.length-1].material=J.inkM,{root:P,step(V,te){U.value=V;let re=Math.sin(V*3.4);B.position.y=2.45+.16*Math.sin(V*1.9),Z.scale.set(1-.05*re,1+.07*re,1-.05*re),B.rotation.x=Math.min(.35,te.v/900),B.rotation.z=.06*Math.sin(V*1.3)}}};let H={};return{has:P=>!!D[P],take(P){let B=(H[P]||(H[P]=[])).pop()||D[P]();return B.all||(B.all=[],B.root.traverse(Z=>{Z.isMesh&&Z.userData.m&&(Z.userData.m=Z.material,B.all.push(Z))})),B.yaw=null,B},give(P,B){H[P].push(B)},step(P,B,Z,J){P.yaw==null&&(P.yaw=J.dir||0);let ie=(J.dir==null?0:J.dir-P.yaw)%qi;if(ie>Math.PI&&(ie-=qi),ie<-Math.PI&&(ie+=qi),P.yaw+=ie*(1-Math.exp(-Z*9)),P.root.rotation.y=P.yaw,P.step(B+(P.ph||(P.ph=Math.random()*9)),J,Z),P.hot!==J.flash){P.hot=J.flash;for(let V of P.all)V.material=J.flash?b():V.userData.m}}}}var Qn=Math.PI*2,Ku=(n,e,t)=>Math.max(e,Math.min(t,n)),Uo=40,Dn=26;function Ip({bowl:n,gridFloor:e,scene:t,U:i,paint:s,steel:r,neon:a,inkMat:o,inkOf:l,cvTex:c,add:f,glowTex:p,colOf:u,once:d,cel:g,CYAN:S,PINK:x}){let h=w=>w/i,M=270,T=470,_=w=>(w-M)/i,v=w=>(w-T)/i,b=w=>{w=w.index?w.toNonIndexed():w;for(let L of Object.keys(w.attributes))["position","normal","uv"].includes(L)||w.deleteAttribute(L);return w.morphAttributes={},w},m=(w,L,F,W=0,ne=0,X=0)=>new wn(h(w),h(L),h(F)).translate(h(W),h(ne),h(X)),E=(w,L,F,W=20,ne=0)=>new on(h(w),h(L),h(F),W).translate(0,h(ne+F/2),0),D=(w,L,F=0,W=36)=>new Pn(h(w),h(L),8,W).rotateX(Math.PI/2).translate(0,h(F),0),C=(w,L,F=.5)=>new Yt(h(w),h(L)).rotateX(-Math.PI/2).translate(0,h(F),0),U=(w,L=.5,F=40)=>new us(h(w),F).rotateX(-Math.PI/2).translate(0,h(L),0);function O(w,L,F,W,ne=[0,0,1,0,1,1,0,1]){let X=new It,q=[w,L,F,w,F,W],y=[0,1,2,0,2,3];return X.setAttribute("position",new at(q.flat(),3)),X.setAttribute("uv",new at(y.flatMap(R=>[ne[R*2],ne[R*2+1]]),2)),X.computeVertexNormals(),X}function H(w,L,F){let W=new k(...w),ne=new k(...L),X=W.distanceTo(ne),q=new on(F,F,X,6);return q.applyQuaternion(new Gn().setFromUnitVectors(new k(0,1,0),ne.clone().sub(W).normalize())),q.translate((W.x+ne.x)/2,(W.y+ne.y)/2,(W.z+ne.z)/2)}let P=w=>(w.wrapS=w.wrapT=Di,w.anisotropy=8,w),B=w=>P(Object.assign(new Mn(w),{colorSpace:un,needsUpdate:!0})),Z=(w,L)=>n(Math.hypot(_(w),v(L))),J=(w,L,F=24)=>Math.max(Z(w,L),Z(w-F,L),Z(w+F,L),Z(w,L-F),Z(w,L+F)),ie=()=>d("hazT",()=>P(c(64,64,w=>{w.fillStyle="#fcee0a",w.fillRect(0,0,64,64),w.fillStyle="#0b0b0f";for(let L of[-64,0,64])w.beginPath(),w.moveTo(L,64),w.lineTo(L+32,64),w.lineTo(L+96,0),w.lineTo(L+64,0),w.fill()}))),V=(w=16777215)=>d("hazM"+w,()=>g(new fn({map:ie(),color:w,metalness:.35,roughness:.42}))),te=d("ledT",()=>P(c(128,8,w=>{w.fillStyle="#000",w.fillRect(0,0,128,8),w.fillStyle="#fff",w.fillRect(0,0,26,8)}))),re=d("chevT2",()=>P(c(64,64,w=>{let L=w.createLinearGradient(0,64,0,0);L.addColorStop(0,"#123a6a"),L.addColorStop(1,"#5a1f6e"),w.fillStyle=L,w.fillRect(0,0,64,64),w.lineWidth=11,w.lineJoin="round",w.strokeStyle="#dff8ff",w.beginPath(),w.moveTo(8,48),w.lineTo(32,20),w.lineTo(56,48),w.stroke()}))),oe=d("windT",()=>P(c(128,256,w=>{w.lineCap="round";for(let L=0;L<9;L++){let F=8+L*14,W=L*97%256,ne=50+L*31%60;for(let X of[0,256,-256]){let q=w.createLinearGradient(0,W+X+ne,0,W+X);q.addColorStop(0,"rgba(210,255,246,0)"),q.addColorStop(1,"rgba(230,255,250,.95)"),w.strokeStyle=q,w.lineWidth=4,w.beginPath(),w.moveTo(F,W+X+ne),w.lineTo(F,W+X),w.moveTo(F-6,W+X+9),w.lineTo(F,W+X),w.lineTo(F+6,W+X+9),w.stroke()}}}))),Ee=d("swirlT",()=>c(256,256,w=>{w.translate(128,128);let L=w.createRadialGradient(0,0,8,0,0,126);L.addColorStop(0,"#fff"),L.addColorStop(.25,"rgba(255,255,255,.55)"),L.addColorStop(1,"rgba(255,255,255,.12)"),w.fillStyle=L,w.beginPath(),w.arc(0,0,126,0,Qn),w.fill(),w.strokeStyle="#fff",w.lineCap="round";for(let F=0;F<5;F++){w.beginPath();for(let W=0;W<=30;W++){let ne=F*Qn/5+W*.12,X=14+W*3.6;w[W?"lineTo":"moveTo"](Math.cos(ne)*X,Math.sin(ne)*X)}w.lineWidth=9,w.stroke()}})),Q=d("hexT",()=>P(c(128,111,w=>{w.fillStyle="rgba(255,255,255,.22)",w.fillRect(0,0,128,111),w.strokeStyle="#fff",w.lineWidth=5;let L=(F,W)=>{w.beginPath();for(let ne=0;ne<6;ne++)w[ne?"lineTo":"moveTo"](F+Math.cos(ne*Qn/6)*37,W+Math.sin(ne*Qn/6)*37);w.closePath(),w.stroke()};for(let[F,W]of[[0,0],[128,0],[0,111],[128,111],[64,55]])L(F,W)}))),ve=()=>d("flameT",()=>c(96,160,w=>{for(let[L,F,W]of[[44,156,"255,70,10"],[32,122,"255,140,20"],[20,84,"255,225,110"],[10,46,"255,255,240"]]){let ne=w.createLinearGradient(0,160,0,160-F);ne.addColorStop(0,`rgba(${W},.95)`),ne.addColorStop(.6,`rgba(${W},.8)`),ne.addColorStop(1,`rgba(${W},0)`),w.fillStyle=ne,w.beginPath(),w.moveTo(48-L*.6,160),w.bezierCurveTo(48-L*1.3,160-F*.35,48-L*.2,160-F*.55,50,160-F),w.bezierCurveTo(48+L*.5,160-F*.6,48+L*1.25,160-F*.4,48+L*.6,160),w.fill()}})),Ae=()=>d("iceT",()=>c(512,384,w=>{let L=w.createLinearGradient(0,0,512,384);L.addColorStop(0,"#2f6f9c"),L.addColorStop(.5,"#4d9cc4"),L.addColorStop(1,"#2a5f8e"),w.fillStyle=L,w.fillRect(0,0,512,384);let F=5,W=()=>(F=F*16807%2147483647)/2147483647;for(let ne=0;ne<26;ne++){let X=W()*512,q=W()*384,y=W()*6.3;w.fillStyle=`rgba(${ne%2?"200,240,255":"20,60,110"},${.08+W()*.12})`,w.beginPath();for(let R=0;R<4;R++){let N=y+R*1.5+W()*.6,z=30+W()*80;w.lineTo(X+Math.cos(N)*z,q+Math.sin(N)*z)}w.fill()}w.lineCap="round";for(let ne=0;ne<9;ne++){let X=W()*512,q=W()*384,y=W()*6.3;w.beginPath(),w.moveTo(X,q);for(let R=0;R<7;R++)y+=(W()-.5)*1.1,X+=Math.cos(y)*38,q+=Math.sin(y)*38,w.lineTo(X,q);w.strokeStyle="rgba(255,255,255,.75)",w.lineWidth=2.5,w.stroke(),w.strokeStyle="rgba(190,240,255,.25)",w.lineWidth=8,w.stroke()}w.strokeStyle="rgba(235,250,255,.5)",w.lineWidth=26,w.strokeRect(0,0,512,384)})),qe={},De=(w,L,F=256,W=64,ne="#0a0d18")=>qe[w+L+F]||(qe[w+L+F]=c(F,W,X=>{X.fillStyle=ne,X.beginPath(),X.moveTo(14,2),X.lineTo(F-2,2),X.lineTo(F-14,W-2),X.lineTo(2,W-2),X.closePath(),X.fill(),X.lineWidth=5,X.strokeStyle=L,X.stroke();let q=W*.72;do X.font=`italic 900 ${q}px Rajdhani, "Noto Sans TC", "Microsoft JhengHei", sans-serif`,q-=2;while(X.measureText(w).width>F-44&&q>10);X.textAlign="center",X.textBaseline="middle",X.fillStyle=L,X.fillText(w,F/2,W/2+3)})),et=(w,L,F,W)=>new mt({map:De(w,L,F,W),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-3,color:new Oe(1.15,1.15,1.15)}),kt=(w,L=.5)=>f(null,w,L),ge=s,_e=(w,L,F,W=0)=>{let ne=new Ze(w,L);return ne.castShadow=!!(W&1),ne.receiveShadow=!!(W&2),F.add(ne),ne},xt=[],ce=null,Se={},Re=new Map,Ye=0,Ne=[],rt=null,Je=null,St=null,Pt=null,Gt=null,$=null,vn=[];function wt(){ce&&(t.remove(ce),ce.traverse(w=>{w.geometry&&!w.userData.keep&&w.geometry.dispose()}),xt.forEach(w=>w.dispose()),xt=[],ce=null,Ne=[],rt=null,Je=null)}function Jt(w){wt(),St=w,M=w.CX,T=w.CY,Se=w.img,ce=new st,t.add(ce);let L=w.HW,F=M-L,W=M+L,ne=w.y0,X=w.len-w.fun,q=w.top,y=ne-X,R=K=>ne-K,N=new Oe(w.floorCol).lerp(new Oe(16777215),.62).multiplyScalar(1.25),z=(K,le,j=.5)=>{let Ue=B(K);return xt.push(Ue),g(new fn({map:Ue,color:le,roughness:.42,metalness:.25,envMapIntensity:.7,emissive:le,emissiveMap:Ue,emissiveIntensity:j,side:Bt}))},Y={road:e(z(Se.floor,N),h(L*2)/8,h(L),.6,1),deck:e(z(Se.floor,N.clone().lerp(new Oe(9425151),.6).multiplyScalar(1.45),.8),h(L*2)/8,h(L),.6,1.5),side:z(Se.side,new Oe(11187408),.12),ramp:z(Se.top,new Oe(14212848),.12),wall:ge(4148592,{metalness:.6,roughness:.36}),dark:ge(1514540,{metalness:.7,roughness:.5}),steel:ge(6977164,{metalness:.8,roughness:.3}),yel:ge(16576010,{roughness:.4}),haz:V(),nc:a(S,2.2),np:a(x,2),nr:a(16722517,2.4),ny:a(16576010,1.5),white:new mt({color:11450584,transparent:!0,opacity:.34,depthWrite:!1}),seam:new mt({color:329226,transparent:!0,opacity:.35,depthWrite:!1}),black:new mt({color:197642})},se={},pe=900,he=(K,le,j,Ue=!1)=>{let Le=Math.floor(j/pe),tt=se[Le]||(se[Le]={m:{},ink:[]});le=b(le),(tt.m[K]||(tt.m[K]=[])).push(le),Ue&&tt.ink.push(le)},Te=(K,le,j,Ue)=>{let Le=L*2;return[(K-F)/Le,-Ue/Le,(le-F)/Le,-Ue/Le,(le-F)/Le,-j/Le,(K-F)/Le,-j/Le]},Ke=(K,le,j,Ue,Le,tt=0)=>{for(let it=Ue;it<Le-.01;){let vt=Math.min(Le,(Math.floor(it/pe)+1)*pe);he(K,O([_(le),h(tt),v(vt)],[_(j),h(tt),v(vt)],[_(j),h(tt),v(it)],[_(le),h(tt),v(it)],Te(le,j,it,vt)),(it+vt)/2),it=vt+1e-6}},Qe=[[y,ne]],Mt=(K,le)=>{Qe=Qe.flatMap(([j,Ue])=>le<=j||K>=Ue?[[j,Ue]]:[[j,K],[le,Ue]].filter(Le=>Le[1]-Le[0]>.5))};for(let K of w.chasms)Mt(R(K.y+K.l),R(K.y));let Ve={};for(let K of w.cells){let le=K.grp,j=Ve[le]||(Ve[le]=[1e9,-1e9,1e9,-1e9]);j[0]=Math.min(j[0],K.x-K.sw/2),j[1]=Math.max(j[1],K.x+K.sw/2),j[2]=Math.min(j[2],K.y-K.sl/2),j[3]=Math.max(j[3],K.y+K.sl/2)}for(let K in Ve)Mt(Ve[K][2],Ve[K][3]);for(let[K,le]of Qe){Ke("road",F,W,K,le);for(let[j,Ue]of[[le,1],[K,-1]])j>y+1&&j<ne-1&&(he("side",O([_(F),h(-34),v(j)],[_(W),h(-34),v(j)],[_(W),0,v(j)],[_(F),0,v(j)],[0,0,5,0,5,1,0,1]),j),he("haz",m(L*2,5,9,0,1,0).translate(0,0,v(j-Ue*5)),j,!1),he("nr",m(L*2,3,3,0,-5,0).translate(0,0,v(j+Ue*2)),j))}for(let K in Ve){let le=Ve[K];Ke("road",F,le[0],le[2],le[3]),Ke("road",le[1],W,le[2],le[3])}{let K=O([_(F),0,v(y)],[_(W),0,v(y)],[_(M+w.gw),0,v(q)],[_(M-w.gw),0,v(q)],[0,0,1,0,.66,.7,.34,.7]);he("road",K,y)}for(let[K,le]of Qe){for(let j of[-1,1])for(let Ue=K;Ue<le;Ue+=pe){let Le=Math.min(le,Ue+pe);he("white",C(4,Le-Ue,.9).translate(_(M+j*(L-56)),0,v((Ue+Le)/2)),(Ue+Le)/2)}for(let j=Math.ceil(K/60)*60;j+28<le;j+=60)he("ny",C(5,26,.9).translate(0,0,v(j+14)),j);for(let j=Math.ceil(K/240)*240;j<le;j+=240)he("seam",C(L*2,3,.7).translate(0,0,v(j)),j)}for(let K=0;K<10;K++)for(let le=0;le<2;le++)he((K+le)%2?"black":"white",C(L/5,11,1.1).translate(_(F+(K+.5)*L/5),0,v(R(150)+5+le*11)),R(150));if(w.noBoss)for(let K=-4;K<4;K++)for(let le=0;le<2;le++)he(K+le&1?"black":"yel",C(w.gw/4,10,1.2).translate(_(M+(K+.5)*w.gw/4),0,v(q+14+le*10)),q);for(let K=y;K<ne+24;K+=pe){let le=Math.min(ne+24,K+pe),j=(K+le)/2;for(let Ue of[-1,1])he("dark",m(26,42,le-K,0,-22,0).translate(_(M+Ue*(L+12)),0,v(j)),j)}for(let K=60;K<X;K+=320)for(let le of[-1,1])he("dark",m(30,340,30,0,-190,0).translate(_(M+le*(L+4)),0,v(R(K))),R(K)),he(le<0?"nc":"np",m(3,300,3,le*17,-190,14).translate(_(M+le*(L+4)),0,v(R(K))),R(K));let _t=K=>{let le=new Vn;return[[0,0],[0,Dn-6],[5,Dn],[21,Dn],[25,Dn-5],[25,-12],[0,-12]].forEach(([j,Ue],Le)=>le[Le?"lineTo":"moveTo"](h(j)*K,h(Ue))),le},Ft=[];for(let K of[-1,1]){let le=[[0,X]];for(let tt of w.gaps)tt.side===K&&(le=le.flatMap(([it,vt])=>tt.to<=it||tt.from>=vt?[[it,vt]]:[[it,tt.from],[tt.to,vt]].filter(Tt=>Tt[1]-Tt[0]>1)));let j=_t(K),Ue=K<0?"nc":"np",Le=_(M+K*L);for(let[tt,it]of le){let vt=Math.max(1,Math.round((it-tt)/118)),Tt=(it-tt)/vt;for(let sn=0;sn<vt;sn++){let ct=R(tt+(sn+.5)*Tt);he(sn%6===3?"yel":"wall",new Jn(j,{depth:h(Tt-3),bevelEnabled:!1}).translate(Le,0,v(ct)-h(Tt-3)/2),ct,!0),he(Ue,m(2.5,2.5,Tt).translate(Le-K*h(1),h(16),v(ct)),ct),he(Ue,m(2,2,Tt).translate(Le+K*h(24),h(Dn-2),v(ct)),ct),Ft.push(b(O([Le-K*h(1.5),h(6),v(ct+Tt/2)],[Le-K*h(1.5),h(6),v(ct-Tt/2)],[Le-K*h(1.5),h(9),v(ct-Tt/2)],[Le-K*h(1.5),h(9),v(ct+Tt/2)],[0,0,Tt/90,0,Tt/90,1,0,1])))}}{let tt=[Le,v(y)],it=[_(M+K*w.gw),v(q)],vt=h(Dn),Tt=.8;for(let sn=0;sn<3;sn++){let ct=Nn=>[tt[0]+(it[0]-tt[0])*Nn,tt[1]+(it[1]-tt[1])*Nn],Zt=ct(sn/3+.01),yn=ct((sn+1)/3-.01),nt=vt+(Tt-vt)*sn/3,ut=vt+(Tt-vt)*(sn+1)/3,Kt=K*h(25),Qt=[[Zt[0],0,Zt[1]],[yn[0],0,yn[1]],[yn[0],ut,yn[1]],[Zt[0],nt,Zt[1]]],Ot=Qt.map(Nn=>[Nn[0]+Kt,Nn[1],Nn[2]]),ii=(Nn,Xs,ns,_s)=>K<0?O(Nn,Xs,ns,_s):O(Xs,Nn,_s,ns);he("wall",Ut([ii(Qt[0],Qt[1],Qt[2],Qt[3]),ii(Ot[1],Ot[0],Ot[3],Ot[2]),ii(Qt[3],Qt[2],Ot[2],Ot[3]),ii(Ot[0],Qt[0],Qt[3],Ot[3]),ii(Qt[1],Ot[1],Ot[2],Qt[2])]),y-1,!0),he(Ue,H([Zt[0],nt,Zt[1]],[yn[0],ut,yn[1]],.05),y-1)}}}he("dark",m(L*2+50,Dn+14,24,0,(Dn-14)/2,0).translate(0,0,v(ne+12)),ne,!0),he("haz",O([_(F),h(4),v(ne)],[_(W),h(4),v(ne)],[_(W),h(20),v(ne)],[_(F),h(20),v(ne)],[0,0,14,0,14,1,0,1]),ne);for(let K of w.gaps){let le=M+K.side*L,j=R((K.from+K.to)/2),Ue=K.to-K.from;he("nr",m(5,4,Ue,0,1,0).translate(_(le),0,v(j)),j),he("haz",m(12,3,Ue,0,.6,0).translate(_(le-K.side*8),0,v(j)),j);let Le=_e(new Yt(h(Ue),h(46)).rotateY(Math.PI/2).translate(_(le),h(20),v(j)),new mt({map:Ce(),color:16722517,transparent:!0,opacity:.4,depthWrite:!1,side:Bt,blending:An}),ce);Ne.push(it=>{Le.material.opacity=.3+.2*Math.sin(it*5)});let tt=_e(C(64,20,1.6).translate(_(le-K.side*50),0,v(R(K.to)-14)),et("OUT","#ff2a55",192,60),ce)}for(let K of w.signs)_e(C(170,40,1.4).translate(0,0,v(R(K.y))),et(K.txt,K.col||"#fcee0a",256,60),ce);for(let K=500;K<X;K+=500)if(!w.chasms.some(le=>K>le.y-60&&K<le.y+le.l+60)){let le=_e(C(150,56,1).translate(0,0,v(R(K)-60)),new mt({map:qe["n"+K]||(qe["n"+K]=c(192,72,j=>{j.font="italic 900 70px Rajdhani, sans-serif",j.textAlign="center",j.textBaseline="middle",j.fillStyle="#fcee0a",j.fillText(K,96,38)})),transparent:!0,opacity:.22,depthWrite:!1}),ce)}for(let K of w.chasms)for(let le of K.planks){let j=K.l+14,Ue=(vt,Tt)=>{let sn=[],ct=Math.round(j/27);for(let Zt=0;Zt<ct;Zt++)sn.push(m(le.w-8,7,23,0,-4,-j/2+(Zt+.5)*j/ct));return sn},Le=R(K.y+K.l/2),tt=new st;tt.position.set(_(le.x),0,v(Le)),ce.add(tt);let it=Ut(Ue().map(b));_e(it,le.sway?ge(11041605,{metalness:.1,roughness:.7}):Y.steel,tt,3),_e(l(it),o,tt);for(let vt of[-1,1])_e(m(5,9,j,vt*(le.w/2-2),-1,0),Y.yel,tt,1);le.sway&&Ne.push(vt=>{tt.position.x=_(le.x+Math.sin((vt+le.ph)*1.6)*le.sway),tt.rotation.z=Math.cos((vt+le.ph)*1.6)*.06})}let Vt=(K,le,j,Ue,Le)=>{let tt=K.cx-K.w/2,it=K.cx+K.w/2,vt=R(K.y),Tt=R(K.y+K.l),sn=(nt,ut,Kt,Qt)=>{let Ot=K.w;return[0,-Qt/Ot,1,-Qt/Ot,1,-Kt/Ot,0,-Kt/Ot]},ct=Ue-j,Zt=K.l;for(let nt=Tt;nt<vt-.01;){let ut=Math.min(vt,(Math.floor(nt/pe)+1)*pe),Kt=(nt+ut)/2;le("deck",O([_(tt),h(Ue),v(ut)],[_(it),h(Ue),v(ut)],[_(it),h(Ue),v(nt)],[_(tt),h(Ue),v(nt)],sn(tt,it,nt,ut)),Kt);for(let Qt of[-1,1]){let Ot=_(Qt<0?tt:it),ii=[Ot,h(j),v(nt)],Nn=[Ot,h(j),v(ut)],Xs=[Ot,h(Ue),v(ut)],ns=[Ot,h(Ue),v(nt)],_s=[0,0,(ut-nt)/80,0,(ut-nt)/80,1,0,1];le("side",Qt<0?O(ii,Nn,Xs,ns,_s):O(Nn,ii,ns,Xs,_s),Kt),le("haz",m(6,5,ut-nt,0,0,0).translate(Ot-Qt*h(3),h(Ue-1),v(Kt)),Kt,!0),le(Qt<0?"nc":"np",m(2.5,2.5,ut-nt).translate(Ot+Qt*h(1),h(Ue-9),v(Kt)),Kt)}nt=ut+1e-6}for(let[nt,ut]of[[vt,1],[Tt,-1]]){let Kt=[_(tt),h(j),v(nt)],Qt=[_(it),h(j),v(nt)],Ot=[_(it),h(Ue),v(nt)],ii=[_(tt),h(Ue),v(nt)],Nn=[0,0,K.w/80,0,K.w/80,1,0,1];le("side",ut>0?O(Kt,Qt,Ot,ii,Nn):O(Qt,Kt,ii,Ot,Nn),nt),(ut>0?!K.up:!K.down)&&le("haz",m(K.w,5,6).translate(_(K.cx),h(Ue-1),v(nt-ut*3)),nt,!0)}let yn=(nt,ut,Kt)=>{le(Kt,Kt==="ramp"?O([_(tt),h(j),v(nt)],[_(it),h(j),v(nt)],[_(it),h(Ue),v(ut)],[_(tt),h(Ue),v(ut)],[0,0,1,0,1,1,0,1]):O([_(it),h(j),v(nt)],[_(tt),h(j),v(nt)],[_(tt),h(Ue),v(ut)],[_(it),h(Ue),v(ut)],[0,0,1,0,1,1.3,0,1.3]),(nt+ut)/2);for(let Qt of[-1,1]){let Ot=_(Qt<0?tt:it),ii=O([Ot,h(j),v(nt)],[Ot,h(j),v(ut)],[Ot,h(Ue),v(ut)],[Ot,h(Ue),v(ut)],[0,0,1.6,0,1.6,1,1.6,1]);le("side",ii,ut);let Nn=[Ot,h(j+6),v(nt)],Xs=[Ot,h(Ue+12),v(ut)];le("yel",H(Nn,Xs,h(2.6)),ut,!0);for(let ns of[0,.5,1]){let _s=nt+(ut-nt)*ns,lf=j+ct*ns;le("steel",H([Ot,h(lf),v(_s)],[Ot,h(lf+6+6*ns),v(_s)],h(2)),ut)}}};K.up&&yn(vt+K.up,vt,"ramp"),K.down&&yn(Tt-K.down,Tt,"deck")};for(let K of w.decks)if(K.lift){let le=new st,j={};ce.add(le),Vt(K,(Le,tt,it,vt)=>(j[Le]||(j[Le]=[])).push(b(tt)),-14,0);for(let Le in j)_e(Ut(j[Le]),Y[Le],le,3);let Ue=[-1,1].flatMap(Le=>[-1,1].map(tt=>_e(E(7,7,100,10,-100),Y.steel,le,1).position.set(_(K.cx+Le*K.w*.36),0,v(R(K.y+K.l/2)+tt*K.l*.38))));_e(C(80,26,1).translate(_(K.cx),0,v(R(K.y)-24)),et("LIFT","#fcee0a",192,60),le),Ne.push((Le,tt)=>{le.position.y=h(tt.lv(K.i)*Uo)})}else Vt(K,he,K.b*Uo,K.h*Uo),_e(C(56,22,1).translate(_(K.cx),h(K.h*Uo),v(R(K.y)-20)),et(`${K.h+1}F`,"#fcee0a",160,60),ce);for(let K=700;K<X-250;K+=900){let le=R(K),j=134,Ue=new st,Le={},tt=[],it=(vt,Tt,sn,ct)=>{Tt=b(Tt),(Le[vt]||(Le[vt]=[])).push(Tt),ct&&tt.push(Tt)};ce.add(Ue);for(let vt of[-1,1]){let Tt=_(M+vt*(L+12));it("dark",m(18,j-Dn,18,0,(j+Dn)/2,0).translate(Tt,0,v(le)),le,!0),it("steel",m(28,7,26,0,Dn+3,0).translate(Tt,0,v(le)),le,!0),it(vt<0?"nc":"np",m(3,j-Dn-14,3,-vt*10,(j+Dn)/2,0).translate(Tt,0,v(le)),le)}it("dark",m(L*2+60,18,20,0,j+8,0).translate(0,0,v(le)),le,!0),it("haz",O([_(F-24),h(j+2),v(le+11)],[_(W+24),h(j+2),v(le+11)],[_(W+24),h(j+9),v(le+11)],[_(F-24),h(j+9),v(le+11)],[0,0,20,0,20,.6,0,.6]),le),it("nc",m(L*2,2.5,2.5,0,j+14,0).translate(0,0,v(le+11)),le),it("dark",m(164,38,6,0,j-25,0).translate(0,0,v(le)),le,!0),_e(new Yt(h(154),h(32)).translate(0,h(j-25),v(le+4)),new mt({map:De(`GOAL ${Math.max(0,Math.round((X-K)/10))}M`,"#fcee0a",256,54),color:new Oe(1.3,1.3,1.3)}),Ue);for(let vt in Le)_e(Ut(Le[vt]),Y[vt],Ue,1);_e(l(Ut(tt)),o,Ue),Ne.push((vt,Tt)=>{Ue.visible=Tt.py>le+30})}for(let K of[-1,1])for(let le=200+(K>0?225:0);le<X-60;le+=450){let j=R(le);if(w.gaps.some(Le=>Le.side===K&&le>Le.from-20&&le<Le.to+20))continue;let Ue=_(M+K*(L+13));he("steel",E(2.6,4,84,8,Dn).translate(Ue,0,v(j)),j,!0),he("steel",H([Ue,h(Dn+82),v(j)],[Ue-K*h(40),h(Dn+92),v(j)],h(2.4)),j),he("dark",m(26,6,12,0,Dn+92,0).translate(Ue-K*h(44),0,v(j)),j,!0),he("lamp",m(20,3,9,0,Dn+88,0).translate(Ue-K*h(44),0,v(j)),j),he("poolL",C(120,120,1.2).translate(_(M+K*(L-40)),0,v(j)),j)}Y.lamp=a(16771520,2.2),Y.poolL=f(p(),16767392,.16);for(let K in se){let le=se[K];for(let j in le.m)_e(Ut(le.m[j]),Y[j],ce,["road","deck","ramp","side","wall","yel","haz","steel","dark"].includes(j)?j==="road"?2:3:0);le.ink.length&&_e(l(Ut(le.ink)),o,ce)}if(Ft.length){let K=_e(Ut(Ft),new mt({map:te,blending:An,transparent:!0,depthWrite:!1,side:Bt,color:new Oe(1.6,1.6,1.6)}),ce)}for(let K of w.lowg)_e(new wn(h(L*2),h(120),h(K.to-K.from)).translate(0,h(60),v(R((K.from+K.to)/2))),kt(8015871,.07),ce);if(w.cells.length){let K=w.cells.length,le=new wn(1,1,1);rt=new Xa(le,g(new fn({color:16777215,metalness:.4,roughness:.5})),K),rt.receiveShadow=!0,rt.frustumCulled=!1,rt.userData.y=new Float32Array(K),ce.add(rt)}if(w.chase){Je=new st,ce.add(Je);let K=h(1400),le=h(170);_e(new Yt(K,le,60,1).translate(0,le/2,0),d("virus",()=>new en({transparent:!0,side:Bt,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:"varying vec2 v; uniform float t; void main(){ v = uv; vec3 p = position; p.y += step(.5,uv.y)*(sin(p.x*7.+t*20.)*.35+sin(p.x*2.3-t*9.)*.4); gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"varying vec2 v; uniform float t; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); } void main(){ vec2 g = floor(vec2(v.x*150., v.y*18.-t*8.)); float n = h(g+floor(t*12.)); float s = step(.5, fract(v.y*9.-t*2.)); vec3 c = mix(vec3(.55,0.,.1), vec3(1.6,.16,.35), n*.7+s*.3); c += step(.955,n)*1.4 + smoothstep(.9,1.,v.y)*vec3(2.,1.4,1.6); gl_FragColor = vec4(c, .86); }"})),Je),_e(C(1400,2600,3).translate(0,0,h(1300)),kt(16715840,.5),Je);for(let j=-1;j<2;j+=2)_e(new Yt(h(150),h(44)).translate(h(j*100),h(92),.1),et("VIRUS","#ffffff",256,64),Je)}}let Ce=()=>d("beam2",()=>c(8,64,w=>{let L=w.createLinearGradient(0,64,0,0);L.addColorStop(0,"rgba(255,255,255,.95)"),L.addColorStop(1,"rgba(255,255,255,0)"),w.fillStyle=L,w.fillRect(0,0,8,64)})),nn={},Ge=(w,L)=>nn[w]||(nn[w]=(()=>{let F=L().map(([X,q,y=1])=>({g:b(X),m:q,ink:y})),W=new Map;F.forEach(X=>W.set(X.m,(W.get(X.m)||[]).concat(X.g)));let ne=F.filter(X=>X.ink).map(X=>X.g);return{parts:[...W].map(([X,q])=>[Ut(q),X]),ink:ne.length?l(Ut(ne)):null}})()),We=(w,L)=>{let F=new st;for(let[W,ne]of w.parts)_e(W,ne,F,3);return w.ink&&_e(w.ink,o,F),L.add(F),F},I=()=>ge(2304828,{metalness:.75,roughness:.35}),A=()=>r(11451596,.24),ee=()=>ge(16576010,{roughness:.36}),ye=()=>ge(14688572,{roughness:.34}),ae=(w,L,F)=>{let W=_e(w,L,F);return W.userData.own=1,W},Pe=(w,L=.8)=>w.r?U(w.r,L):C(w.w,w.l,L),Be=(w,L,F,W=2)=>ae(w.r?D(w.r,W,1.5):Ut([[w.w,W*2,0,w.l/2],[w.w,W*2,0,-w.l/2],[W*2,w.l,w.w/2,0],[W*2,w.l,-w.w/2,0]].map(([ne,X,q,y])=>b(m(ne,W*2,X,q,1,y)))),L,F),ue=w=>(w=w.clone(),w.userData={cp:1},w),de=w=>(w-3)/12*Qn,Fe={boost(w,L){We(Ge(`boost${w.w}${w.l}`,()=>[[m(w.w+10,5,w.l+10,0,1.5,0),I()],[m(5,7,w.l+6,-w.w/2-3,3,0),ee()],[m(5,7,w.l+6,w.w/2+3,3,0),ee()]]),L);let F=ue(re);return F.repeat.set(1,w.l/w.w*.9),F.needsUpdate=!0,ae(C(w.w,w.l,4.6),new mt({map:F,color:new Oe(1.7,1.7,1.7)}),L),L.rotation.y=-Math.atan2(w.dy,w.dx)-Math.PI/2,(W,ne)=>{F.offset.y=-ne.time*1.8}},bumper(w,L){let F=w.r,W=We(Ge("bump"+F,()=>[[E(F+3,F+6,6,24),I()],[E(F*.78,F*.86,24,24,5),A()],[E(F,F,9,28,27),ge(16732120,{roughness:.3})],[E(F*.55,F*.95,7,24,36),I()],[new Fn(h(F*.4),16,10).translate(0,h(43),0),ee()]]),L),ne=ae(D(F*.86,2.6,16),a(x,2.4),L);return(X,q)=>{let y=Ku(1-(q.time-X.hitAt)/.22,0,1);L.scale.set(1+y*.28,1-y*.2,1+y*.28),ne.material.color.set(y?16777215:x).multiplyScalar(2+y*3)}},barrel(w,L){let F=w.r;We(Ge("barrel"+F,()=>[[E(F,F,38,22),ye()],[E(F+1.8,F+1.8,4,22,1),I()],[E(F+1.8,F+1.8,4,22,33),I()],[E(F+.8,F+.8,10,22,14),V()],[E(F*.3,F*.3,4,12,38),A()]]),L);let W=ae(new Fn(h(4),10,8).translate(0,h(44),0),a(16752688,2),L);return(ne,X)=>{W.material.color.set(16752688).multiplyScalar(1+2*(Math.sin(X.time*7+ne.x)>0))}},spikes(w,L){let F=w.r,W=w.skin==="fire",ne=ae(U(F,1.2),f(p(),W?12601864:16722517,.7),L);if(W){ae(D(F,2,1.5),a(16742938,1.6),L);let N=Array.from({length:5},(z,Y)=>{let se=Y*Qn/4,pe=Y?F*.5:0,he=new Ze(d("flG",()=>Ut([0,1,2].map(Te=>b(new Yt(h(46),h(74)).translate(0,h(37),0).rotateY(Te*Math.PI/3))))),d("flM",()=>new mt({map:ve(),transparent:!0,depthWrite:!1,side:Bt,blending:An,color:new Oe(.42,.42,.42)})));return L.add(he),he.position.set(h(Math.cos(se)*pe),0,h(Math.sin(se)*pe)),he});return(z,Y)=>{let se=Y.spikesOn(z);ne.material.opacity=se?.95:.3,N.forEach((pe,he)=>{pe.visible=se,pe.scale.set(.85+.2*Math.sin(Y.time*17+he),.75+.4*Math.abs(Math.sin(Y.time*11+he*2)),.85+.2*Math.sin(Y.time*17+he)),pe.rotation.y=Math.sin(Y.time*5+he)*.5})}}let X=Ge("spkb"+F,()=>[[E(F,F+4,4,32,-1),I()],[D(F-2,3,3),ee()]]);We(X,L);let q=We(Ge("spk"+F,()=>{let N=[];for(let z=-F;z<=F;z+=19)for(let Y=-F+(Math.round(z/19)&1?9:0);Y<=F;Y+=19)Math.hypot(Y,z)<F-9&&N.push([new er(h(6.4),h(30),6).translate(h(Y),h(15),h(z)),r(14673904,.18)]);return N}),L),y=ae(D(F+1,2,4),a(16722517,2),L),R=0;return(N,z)=>{let Y=z.spikesOn(N),se=N.on+N.off,pe=!Y&&N.on&&((z.time-(N.t0||0))%se+se)%se>se-.7;R+=((Y?1:.06)-R)*.35,q.scale.y=Math.max(.03,R),y.material.color.set(pe&&Math.sin(z.time*30)>0?16576010:16722517).multiplyScalar(Y?2.6:1.3),ne.material.opacity=Y?.9:.25}},laser(w,L){let F=Ge("lpost",()=>[[E(9,12,6,8),I()],[E(6.5,6.5,30,8,5),A()],[E(9,7,8,8,33),I()],[E(3,3,5,8,41),ye()]]),W=We(F,L),ne=We(F,L),X=ae(new on(h(2.6),h(2.6),1,8).rotateZ(Math.PI/2),a(16722517,3.6),L),q=ae(new on(h(9),h(9),1,10).rotateZ(Math.PI/2),f(null,16722517,.3),L);return X.position.y=q.position.y=h(24),(y,R)=>{let N=R.seg(y,0),z=h(Math.hypot(N.x2-N.x1,N.y2-N.y1)),Y=R.laserOn(y,R.time),se=!Y&&R.laserOn(y,R.time+.5);L.rotation.y=-Math.atan2(N.y2-N.y1,N.x2-N.x1),L.position.x=_((N.x1+N.x2)/2),L.position.z=v((N.y1+N.y2)/2),W.position.x=-z/2,ne.position.x=z/2,X.scale.x=q.scale.x=z;let pe=Y?1:.16;X.scale.y=X.scale.z=pe,q.visible=Y,q.scale.y=q.scale.z=1+.15*Math.sin(R.time*40),X.material.color.set(se&&Math.sin(R.time*40)>0?16576010:16722517).multiplyScalar(Y?4:1.6)}},magnet(w,L){let F=w.power>0,W=F?16732120:61695,ne=()=>new Pn(h(17),h(7),10,20,Math.PI),X=Ge("mag"+F,()=>[[E(28,32,6,24),I()],[ne().translate(0,h(26),0),ge(F?14688572:2064352,{roughness:.3})],[E(7,7,14,12,12).translate(h(17),0,0),ge(F?14688572:2064352,{roughness:.3})],[E(7,7,14,12,12).translate(h(-17),0,0),ge(F?14688572:2064352,{roughness:.3})],[E(7.6,7.6,7,12,6).translate(h(17),0,0),A()],[E(7.6,7.6,7,12,6).translate(h(-17),0,0),A()]]),q=We(X,L);ae(U(w.r,1),f(p(),W,.35),L),ae(D(w.r,1.4,1.5,64),a(W,1.2),L);let y=[0,1,2].map(()=>ae(new bi(.93,1,56).rotateX(-Math.PI/2).translate(0,h(2),0),f(null,W,.6),L));return(R,N)=>{q.rotation.y=N.time*.9,y.forEach((z,Y)=>{let se=(((F?-N.time:N.time)*.7+Y/3)%1+1)%1,pe=Math.max(.02,h(R.r)*se);z.scale.set(pe,1,pe),z.material.opacity=.8*Math.sin(se*Math.PI)})}},mover(w,L){let F=w.len,W=w.skin==="door"||w.lock;if(w.skin==="popup"){let X=d("ad",()=>c(256,160,q=>{q.fillStyle="#f2f6fb",q.fillRect(0,0,256,160),q.fillStyle="#2b6cff",q.fillRect(0,0,256,40),q.fillStyle="#ff2a55",q.fillRect(214,5,34,30),q.fillStyle="#fff",q.font="900 30px sans-serif",q.textAlign="center",q.fillText("\xD7",231,31),q.fillStyle="#05060a",q.font="900 60px sans-serif",q.fillText("\u5EE3\u544A\uFF01",128,122)}));We(Ge("pop"+F,()=>[[m(F,44,8,0,24,0),ge(9413563)]]),L);for(let q of[1,-1]){let y=ae(new Yt(h(F-4),h(40)).translate(0,h(24),h(4.6)),new mt({map:X}),L);y.rotation.y=q>0?0:Math.PI}}else if(w.hp!=null){We(Ge("fwf"+F,()=>{let R=Math.max(1,Math.round(F/95)),N=[[m(F+8,8,16,0,3,0),I()],[m(F+4,5,10,0,55,0),I()]];for(let z=0;z<=R;z++)N.push([m(9,58,14,-F/2+F*z/R,52/2+3,0),A()]);return N}),L);let q=ue(Q);q.repeat.set(F/46,1.3),q.needsUpdate=!0;let y=ae(new Yt(h(F),h(52)).translate(0,h(52/2+4),0),new mt({map:q,transparent:!0,opacity:.85,side:Bt,depthWrite:!1}),L);L.userData.fw=y}else if(W)We(Ge("door"+F,()=>{let X=Math.max(1,Math.round(F/110)),q=[[m(F+14,9,20,0,58,0),I()],[m(F,8,22,0,2,0),I()]];for(let y=0;y<X;y++){let R=F/X,N=-F/2+R*(y+.5),z=new wn(h(R-5),h(50),h(12)).translate(h(N),h(30),0),Y=z.attributes.uv;for(let se=0;se<Y.count;se++)Y.setXY(se,Y.getX(se)*R/44,Y.getY(se));q.push([z,V()],[m(R*.5,13,15,N,30,0),I()])}for(let y of[-1,1])q.push([m(13,66,22,y*(F/2+3),33,0),A()]);return q}),L);else{let X=w.skin==="sweep",q=X?34:18,y=X?30:17,R=!w.speed&&w.move==="spin";if(We(Ge("mv"+F+X+R,()=>{let N=new wn(h(F),h(y),h(q)).translate(0,h(y/2+(R?3:8)),0),z=N.attributes.uv;for(let se=0;se<z.count;se++)z.setXY(se,z.getX(se)*F/40,z.getY(se));let Y=[[N,X?V(16728160):V()]];for(let se of[-1,1])Y.push([m(13,y+5,q+5,se*(F/2-5),y/2+(R?3:8),0),A()]);return R?Y.push([m(F+6,7,q+10,0,2,0),I()]):w.move==="spin"&&Y.push([E(X?24:17,X?30:21,y+13,20),I()],[E(X?13:9,X?17:12,7,16,y+13),ee()]),Y}),L),!R){let N=[-1,1].map(z=>ae(new Fn(h(4.5),10,8).translate(h(z*(F/2-5)),h(y+13),0),a(16722517,2),L));L.userData.l=N}}let ne=new Oe;return(X,q)=>{let y=q.seg(X,q.time),R=Ku(1-(q.time-X.hitAt)/.2,0,1);L.position.x=_((y.x1+y.x2)/2),L.position.z=v((y.y1+y.y2)/2),L.rotation.y=-Math.atan2(y.y2-y.y1,y.x2-y.x1),L.position.y+=R*.12,L.userData.l&&L.userData.l.forEach(z=>z.material.color.set(16722517).multiplyScalar(1+2.2*(.5+.5*Math.sin(q.time*9))));let N=L.userData.fw;if(N){let z=Ku(X.hp/X.hp0,0,1),Y=X.flash>0;Y&&(X.flash-=1/60),ne.set(Y?16777215:z>.5?4182271:16726634),N.material.color.copy(ne).multiplyScalar(Y?3:1.5+.25*Math.sin(q.time*5)),N.material.opacity=z<.5&&Math.sin(q.time*31)>.6?.3:.85,N.material.map.offset.y=q.time*.12}}},ice(w,L){ae(Pe(w,1.4),d("iceM"+!!w.r,()=>{let ne=Ae();return new fn({map:ne,color:10476799,emissive:7325951,emissiveMap:ne,emissiveIntensity:.3,metalness:.2,roughness:.06,envMapIntensity:1.6,transparent:!0,opacity:.8})}),L).receiveShadow=!0,Be(w,a(11074559,1.3),L,1.6);let F=w.r?w.r*1.5:w.w,W=w.r?w.r*1.5:w.l;return We(Ge(`icec${F}${W}`,()=>{let ne=[],X=Math.round(F*W/9e3)+3;for(let q=0;q<X;q++){let y=5+q*7%8,R=(q*.618%1-.5)*F*.96,N=((q*.377+.2)%1-.5)*W*.96;Math.abs(R)<F*.42&&Math.abs(N)<W*.42||ne.push([new sr(h(y)).scale(.7,1.3,.7).translate(h(R),h(y*.4),h(N)),ge(13169407,{metalness:.1,roughness:.08})])}return ne.push([new sr(h(6)).translate(h(-F*.48),h(3),h(-W*.48)),ge(13169407,{metalness:.1,roughness:.08})]),ne}),L),()=>{}},wind(w,L){let F=de(w.dir),W=ue(oe),ne=w.r?w.r*2:w.w,X=w.r?w.r*2:w.l,q=ae(Pe(w,6),new mt({map:W,transparent:!0,depthWrite:!1,opacity:.9}),L);W.center.set(.5,.5);let y=Math.abs(Math.cos(F))>.7;W.repeat.set(y?X/150:ne/150,y?ne/260:X/260),w.r&&W.repeat.set(1.4,1.1);let R=q.geometry.attributes.uv;for(let se=0;se<R.count;se++){let pe=R.getX(se)-.5,he=R.getY(se)-.5,Te=-F-Math.PI/2;R.setXY(se,.5+pe*Math.cos(Te)-he*Math.sin(Te),.5+pe*Math.sin(Te)+he*Math.cos(Te))}W.needsUpdate=!0,ae(Pe(w,1),kt(8388576,.08),L),Be(w,a(14221302,.8),L,1);let N=Ge("fan",()=>[[E(22,26,9,20),I()],[D(20,3,10),A()]]),z=Ge("fanb",()=>[0,1,2,3].map(se=>[m(30,3,9).rotateX(.5).translate(h(0),h(11),0).rotateY(se*Math.PI/4),ee()])),Y=[-1,1].map(se=>{let pe=new st;return L.add(pe),pe.position.set(-Math.cos(F)*h(y?ne/2-26:0)+(y?0:se*h(ne/2-34)),0,-Math.sin(F)*h(y?0:X/2-26)+(y?se*h(X/2-34):0)),We(N,pe),We(z,pe)});return(se,pe)=>{W.offset.y=-pe.time*1.3*se.power,Y.forEach(he=>{he.rotation.y=pe.time*14})}},portal(w,L){let F=!!w.dst,W=F?3520767:16735432,ne=w.r;We(Ge("port"+ne+F,()=>[[D(ne+5,6,4),I()],...[0,1,2,3].map(R=>[m(15,14,11,ne+6,7,0).rotateY(R*Qn/4+.4),ge(F?2064352:13645978)])]),L);let X=ae(new Yt(h(ne*2),h(ne*2)).rotateX(-Math.PI/2).translate(0,h(5),0),new mt({map:Ee,color:W,transparent:!0,depthWrite:!1}),L),q=ae(new on(h(ne*1.05),h(ne*.9),h(70),28,1,!0).translate(0,h(38),0),f(Ce(),W,.5),L),y=ae(D(ne,2.4,9),a(W,2.4),L);return(R,N)=>{let z=N.time-R.hitAt<.3;X.rotation.y=N.time*(F?4:-4),X.material.color.set(W).multiplyScalar(z?4:1.5),q.material.opacity=.4+.2*Math.sin(N.time*5)+(z?.5:0),y.position.y=h(4+4*Math.sin(N.time*3))}},rail(w,L){let F=w.x2-w.x,W=w.y2-w.y,ne=Math.hypot(F,W);We(Ge("rail"+Math.round(ne),()=>{let q=[],y=Math.max(2,Math.round(ne/40));for(let R of[-10,10])q.push([H([0,h(16),h(R)],[h(ne),h(16),h(R)],h(3.8)),ee()]);for(let R=0;R<=y;R++){q.push([m(7,5,34,ne*R/y,10,0),I()]);for(let N of[-13,13])q.push([m(5,10,5,ne*R/y,5,N),A()])}for(let R of[0,ne])q.push([E(18,21,15,20).translate(h(R),0,0),I()]);return q}),L);for(let q of[0,ne])ae(D(11,2.6,16).translate(h(q),0,0),a(S,2.4),L);let X=[0,1,2,3].map(()=>ae(new Fn(h(5),8,6).scale(2.6,.8,.8),a(15400959,2.4),L));return L.rotation.y=-Math.atan2(W,F),(q,y)=>X.forEach((R,N)=>R.position.set(h(ne)*((y.time*.55+N/4)%1),h(20),h(N%2?10:-10)))},ramp(w,L){let F=w.w,W=w.l,ne=34,X=h(F/2),q=h(W/2),y=h(ne);We(Ge(`ramp${F}${W}`,()=>[[Ut([O([X,0,q],[X,0,-q],[X,y,-q],[X,y,-q]),O([-X,0,-q],[-X,0,q],[-X,y,-q],[-X,y,-q]),O([X,0,-q],[-X,0,-q],[-X,y,-q],[X,y,-q])]),I()],[H([-X-.1,h(7),q],[-X-.1,y+h(12),-q],h(3)),ee()],[H([X+.1,h(7),q],[X+.1,y+h(12),-q],h(3)),ee()],...[-1,1].flatMap(N=>[0,.5,1].map(z=>[H([N*(X+.1),y*z,q-2*q*z],[N*(X+.1),y*z+h(7+5*z),q-2*q*z],h(2.2)),A()]))]),L),ae(O([-X,.03,q],[X,.03,q],[X,y+.03,-q],[-X,y+.03,-q]),St&&St.rampM||$e(),L);let R=ae(H([-X,y,-q],[X,y,-q],h(2.6)),a(x,2.6),L);return(N,z)=>R.material.color.set(x).multiplyScalar(1.8+Math.sin(z.time*6))},belt(w,L){let F=de(w.dir),W=Math.abs(Math.cos(F))>.7,ne=W?w.l:w.w,X=W?w.w:w.l,q=B(Se.belt);q.userData.cp=1,q.repeat.set(1,X/(ne*Se.belt.height/Se.belt.width)),ae(C(ne-10,X,5),g(new fn({map:q,metalness:.3,roughness:.5,emissive:16777215,emissiveMap:q,emissiveIntensity:.25})),L).receiveShadow=!0,We(Ge(`belt${ne}|${X}`,()=>[[m(9,11,X+6,-ne/2,4,0),I()],[m(9,11,X+6,ne/2,4,0),I()],[new on(h(7),h(7),h(ne),12).rotateZ(Math.PI/2).translate(0,h(1),h(X/2)),A()],[new on(h(7),h(7),h(ne),12).rotateZ(Math.PI/2).translate(0,h(1),h(-X/2)),A()]]),L);for(let y of[-1,1])ae(m(2.5,2.5,X,y*ne/2,10.5,0),a(16576010,1.5),L);return L.rotation.y=-F-Math.PI/2,(y,R)=>{q.offset.y=-R.time*120*(y.power||1)/(ne*Se.belt.height/Se.belt.width)}},turn(w,L){let F=w.r;We(Ge("turnb"+F,()=>[[E(F+7,F+10,5,48),I()],[D(F+5,3,5,56),ee()]]),L);let W=new st;return L.add(W),We(Ge("turn"+F,()=>[[E(F,F,8,48,1),ge(3819112)],[E(15,19,9,16,8),A()],...[0,1,2,3,4,5].map(ne=>[m(F*.62,4,13,F*.6,10,0).rotateY(ne*Qn/6),ne%2?ge(3520767,{roughness:.3}):ge(16735432,{roughness:.3})])]),W),ae(D(F-3,2,9.5,56),a(S,1.8),W),(ne,X)=>{W.rotation.y=-X.time*(ne.speed||.5)*Qn}},switch(w,L){let F=w.r;We(Ge("swb"+F,()=>[[E(F+7,F+11,6,28),I()],[D(F+4,3,6),A()]]),L);let W=We(Ge("swc"+F,()=>[[E(F-2,F,12,28),ee()],[E(F*.5,F*.62,3,20,12),I()]]),L),ne=ae(D(F+13,2,2,48),a(16576010,2),L);return(X,q)=>{W.position.y=h(X.on?-4:5),ne.visible=!X.on;let y=1+.14*Math.sin(q.time*6);ne.scale.set(y,1,y)}},oneway(w,L){let F=w.w||380,W=ue(re);W.repeat.set(Math.round(F/40),1),W.needsUpdate=!0,ae(C(F,40,1.6),new mt({map:W,blending:An,transparent:!0,depthWrite:!1}),L);let ne=ae(new Yt(h(F),h(30)).translate(0,h(15),0),new mt({map:Ce(),color:S,transparent:!0,opacity:.4,side:Bt,depthWrite:!1,blending:An}),L);return ae(m(F,4,5,0,2,0),a(S,2.2),L),We(Ge("ow"+F,()=>[-1,1].map(X=>[m(12,34,14,X*(F/2-6),17,0),I()])),L),(X,q)=>{W.offset.y=-q.time*1.2}},chip(w,L){let F=new st;L.add(F);let W=ae(new sr(h(17)).scale(1,1.25,.6),w.had?ge(4879492,{transparent:!0,opacity:.5}):g(new fn({color:55551,emissive:51455,emissiveIntensity:.7,metalness:.4,roughness:.12})),F);_e(l(W.geometry),o,F).userData.own=1;let ne=ae(D(24,1.8,0),a(w.had?3828346:S,w.had?.8:2.2),F);return ae(U(30,1),f(p(),S,w.had?.15:.6),L),w.had||ae(new on(h(9),h(14),h(110),16,1,!0).translate(0,h(56),0),f(Ce(),S,.35),L),(X,q)=>{F.position.y=h(30+Math.sin(q.time*4+(X.idx||0))*5),F.rotation.y=q.time*2,ne.rotation.x=Math.sin(q.time*2)*.5}},pit(w,L){return ae(U(w.r,1.2),new mt({color:131848}),L),ae(D(w.r,4,1.5),a(16722517,1.8),L),We(Ge("pit"+w.r,()=>[[D(w.r+8,5,2),V()]]),L),()=>{}},tube(w,L){let W=Array.from({length:41},(Ve,_t)=>{let Ft=St.tubePt(w,_t/40);return new k(h(Ft.x-w.x),h(Ft.z),h(Ft.y-w.y))}),ne=new k(0,h(4),0),X=new k(h(w.ex-w.x),h(4),h(w.ey-w.y)),q=new Si([ne,...W,X]),y=h(26);ae(new $n(q,90,y,16),d("tubeGl",()=>new fn({color:10476799,transparent:!0,opacity:.2,roughness:.04,metalness:.2,envMapIntensity:2.6,depthWrite:!1,side:Bt})),L);let R=[],N=new k,z=new k,Y=new k(0,0,1),se=Math.max(6,Math.round(q.getLength()/2.6));for(let Ve=0;Ve<=se;Ve++)q.getPointAt(Ve/se,N),q.getTangentAt(Ve/se,z),R.push(b(new Pn(y*1.05,h(3.4),6,24).applyQuaternion(new Gn().setFromUnitVectors(Y,z)).translate(N.x,N.y,N.z)));let pe=Ut(R),he=ae(pe,A(),L);he.castShadow=!0,ae(l(pe),o,L);let Te=[0,1,2,3].map(()=>ae(new Pn(y*.8,h(3),6,24),a(x,2.6),L)),Ke=Ge("tbm"+w.r,()=>[[E(w.r+10,w.r+15,7,32),I()],[D(w.r+6,5,8),ge(16732120,{roughness:.3})]]);We(Ke,L);let Qe=new st;Qe.position.set(X.x,0,X.z),L.add(Qe),We(Ke,Qe);let Mt=ae(new Yt(h(w.r*2),h(w.r*2)).rotateX(-Math.PI/2).translate(0,h(9),0),new mt({map:Ee,color:x,transparent:!0,depthWrite:!1}),L);return(Ve,_t)=>{let Ft=_t.tubeOpen(Ve);Mt.rotation.y=_t.time*4,Mt.material.color.set(Ft?x:3752014).multiplyScalar(Ft?1.6:1),Te.forEach((Vt,K)=>{let le=(_t.time*.5+K/4)%1;q.getPointAt(le,Vt.position),q.getTangentAt(le,z),Vt.quaternion.setFromUnitVectors(Y,z),Vt.visible=Ft})}}},$e=()=>d("rampM",()=>{let w=B(Se.top);return g(new fn({map:w,emissive:16777215,emissiveMap:w,emissiveIntensity:.12,metalness:.3,roughness:.4,side:Bt}))});function G(w,L){t.remove(L.G),L.G.traverse(F=>{if(F.userData.own){F.geometry.dispose();let W=F.material.map;W&&W.userData.cp&&W.dispose()}}),Re.delete(w)}function fe(w){Ye++;let L=v(w.camy),F=w.tr;F.time=w.time;for(let W of F.props){if(W.dead||!Fe[W.type])continue;let ne=W.type==="rail"?Math.max(W.y,W.y2):W.type==="tube"?Math.max(W.y,W.ey):W.y,X=W.type==="rail"?Math.min(W.y,W.y2):W.type==="tube"?Math.min(W.y,W.ey):W.y,q=Re.get(W);if(!(v(ne)>L-78&&v(X)<L+26)){q&&(q.G.visible=!1,q.s=Ye);continue}if(!q){if(W.type==="belt"&&!Se.belt||W.type==="ramp"&&!Se.top)continue;let R=new st;t.add(R),q={G:R,up:Fe[W.type](W,R)},Re.set(W,q)}q.s=Ye,q.G.visible=!0,q.G.position.set(_(W.x),W.deck?h(F.lv(W.deck.i)*Uo):J(W.x,W.y),v(W.y)),q.up(W,F)}for(let[W,ne]of Re)ne.s!==Ye&&G(W,ne)}let xe=Cp({paint:s,neon:a,inkMat:o,inkOf:l,cvTex:c,once:d,cel:g}),we=new Map,He=0;function ze(w,L,F,W,ne){He++;for(let X of w){let q=we.get(X.id);if(!q){let N=new st;q={G:N,sk:X.sk,M:xe.take(X.sk)},N.add(q.M.root),_e(U(34,1.5),d("mobSh",()=>new mt({map:p(),color:0,transparent:!0,opacity:.6,depthWrite:!1})),N),_e(D(40,2,2,40),d("mobRg",()=>a(16722517,1.6)),N),t.add(N),we.set(X.id,q)}q.n=He,q.G.position.set(_(X.x),h(X.z)+Z(X.x,X.y),v(X.y)),q.G.scale.setScalar((X.k||1)*.76);let y=Math.hypot(X.vx,X.vy),R=X.sk===2;xe.step(q.M,L,F,{v:y,flash:X.flash,dir:R&&y>40?Math.atan2(X.vx,X.vy):Math.atan2(ne-X.x,W-X.y)})}for(let[X,q]of we)q.n!==He&&(t.remove(q.G),q.G.remove(q.M.root),q.G.traverse(y=>{y.geometry&&y.geometry.dispose()}),xe.give(q.sk,q.M),we.delete(X))}let lt=[];function be(w,L,F){w.forEach((W,ne)=>{let X=lt[ne];if(!X){let R=new st;X=lt[ne]={G:R,c:_e(new Yt(1,1).translate(0,.5,0),new mt({transparent:!0,alphaTest:.35,side:Bt}),R),b:Array.from({length:6},(N,z)=>_e(new Yt(1,1).translate(0,.5,0),new mt({transparent:!1,alphaTest:.35,side:Bt,color:z>4?329226:4016760}),R)),s:_e(U(34,1.5),new mt({map:p(),color:0,transparent:!0,opacity:.6,depthWrite:!1}),R),r:_e(D(31,2,2,40),a(16722517,1.6),R)},t.add(R)}X.G.visible=!0;let q=d("mobT"+W.img.src,()=>{let R=new Mn(W.img);return R.colorSpace=un,R.needsUpdate=!0,R});X.c.material.map!==q&&(X.c.material.map=q,X.c.material.needsUpdate=!0);let y=h(80)*(W.k||1);X.c.scale.set(y*W.face,y*W.img.height/W.img.width,1),X.c.position.y=h(4+Math.sin(F*7+W.x*.05)*3),X.G.position.set(_(W.x),h(W.z)+Z(W.x,W.y),v(W.y)),X.G.rotation.y=L,X.c.rotation.x=-.5,X.c.material.color.setScalar(W.flash?2.6:1.35),X.c.rotation.y=Math.sin(F*1.7+ne*2)*.32,X.b.forEach((R,N)=>{R.material.map!==q&&(R.material.map=q,R.material.onBeforeCompile=Y=>{Y.fragmentShader=Y.fragmentShader.replace("#include <map_fragment>","diffuseColor.a = texture2D(map, vMapUv).a;")},R.material.needsUpdate=!0),R.scale.copy(X.c.scale),R.rotation.copy(X.c.rotation),R.position.copy(X.c.position);let z=-(N+1)*h(2.1);R.translateZ(z)})});for(let W=w.length;W<lt.length;W++)lt[W].G.visible=!1}let bt=()=>d("rock",()=>new ao(h(16),0)),je=[],ke=(w,L)=>je[w]||(je[w]=L()),Et=[],hn=[],_n=null;function Yo(w,L){let F=w?w.shots:[];for(let q=0;q<Math.max(F.length,je.length);q++){let y=ke(q,()=>{let R=new st;return _e(bt(),ge(9081244,{metalness:.1,roughness:.8}),R,1),_e(d("rockI",()=>l(bt())),o,R),t.add(R),R});y.visible=q<F.length,y.visible&&(y.position.set(_(F[q].x),h(22),v(F[q].y)),y.rotation.set(L*9,L*7,0))}let W=w?w.rings:[];for(let q=0;q<Math.max(W.length,Et.length);q++){let y=Et[q]||(Et[q]=_e(new on(1,1,h(26),64,1,!0).translate(0,h(13),0),f(Ce(),x,.95),t));if(y.visible=q<W.length,y.visible){y.position.set(_(W[q].x),0,v(W[q].y));let R=Math.max(.01,h(W[q].r));y.scale.set(R,1,R),y.material.color.copy(u(W[q].col||"#ff4fd8")).multiplyScalar(2)}}let ne=w?w.bolts.filter(q=>q.t<=0):[];for(let q=0;q<Math.max(ne.length,hn.length);q++){let y=hn[q]||(hn[q]=(()=>{let R=new st;for(let N=0;N<3;N++){let z=[0,0,0],Y=[];for(let se=1;se<10;se++){let pe=[(Math.random()-.5)*1.5,se*2,(Math.random()-.5)*1.5];Y.push(b(H(z,pe,.13-N*.03))),z=pe}_e(Ut(Y),a(N?8380415:16777215,4),R)}return t.add(R),R})());y.visible=q<ne.length&&ne[q].fx>0,y.visible&&(y.position.set(_(ne[q].x),0,v(ne[q].y)),y.rotation.y=Math.floor(L*30)*1.7,y.children.forEach((R,N)=>{R.visible=(Math.floor(L*30)+N)%2===0}))}let X=w&&w.shield;if(X&&!_n){_n=new st;let q=new on(1,1,h(46),28,1,!0,Math.PI/2-1.13,2.26).translate(0,h(27),0);_e(q,new mt({map:Q,color:16576010,transparent:!0,opacity:.85,side:Bt,depthWrite:!1}),_n),t.add(_n)}if(_n&&(_n.visible=!!X,X)){let q=h(X.r);_n.position.set(_(X.x),0,v(X.y)),_n.scale.set(q,1,q),_n.rotation.y=-X.a;let y=_n.children[0].material;y.opacity=X.off?.2:.85,y.color.set(X.hit?16777215:16576010).multiplyScalar(X.hit?3:1.5)}}let ga=()=>d("zoneT",()=>c(256,256,w=>{let L=w.createRadialGradient(128,128,20,128,128,127);L.addColorStop(0,"rgba(255,255,255,.10)"),L.addColorStop(.7,"rgba(255,255,255,.22)"),L.addColorStop(1,"rgba(255,255,255,.6)"),w.fillStyle=L,w.beginPath(),w.arc(128,128,127,0,Qn),w.fill(),w.globalCompositeOperation="destination-out";for(let F=0;F<256;F+=14)for(let W=(F/14&1)*7;W<256;W+=14)w.beginPath(),w.arc(W,F,2.6,0,Qn),w.fill()})),Zo=()=>d("ringG",()=>new bi(.962,1,72).rotateX(-Math.PI/2)),xa=()=>d("dashG",()=>Ut(Array.from({length:16},(w,L)=>new bi(.95,1,4,1,L*Qn/16,Qn/16*.62).rotateX(-Math.PI/2)))),Ai=w=>new mt({transparent:!0,depthWrite:!1,side:Bt,...w}),Ri={zone(){let w=new st,L=new on(1,1,1,64,1,!0).translate(0,.5,0);return w.userData={f:_e(new us(1,56).rotateX(-Math.PI/2).translate(0,.07,0),Ai({map:ga()}),w),d:_e(xa(),Ai({}),w),p:_e(Zo(),Ai({}),w),c:_e(L,f(Ce(),16777215,.5),w)},w.userData.d.position.y=.12,w.userData.p.position.y=.14,w},box(){let w=new st;return w.userData={f:_e(new Yt(2,2).rotateX(-Math.PI/2).translate(0,.08,0),Ai({map:Q}),w),c:_e(new on(Math.SQRT2,Math.SQRT2,1,4,1,!0).rotateY(Math.PI/4).translate(0,.5,0),f(Ce(),16777215,.8),w),n:_e(Ut([[2,0,1],[2,0,-1]].flatMap(([L,,F])=>[new wn(L,.06,.05).translate(0,.09,F),new wn(.05,.06,L).translate(F,.09,0)])),a(16777215,2),w)},w},dome(){let w=new st,L=ue(Q);return L.repeat.set(9,4),L.needsUpdate=!0,w.userData={s:_e(new Fn(1,36,14,0,Qn,0,Math.PI/2),Ai({map:L,blending:An}),w),r:_e(Zo(),Ai({}),w),t:L},w.userData.r.position.y=.14,w},beam(){let w=new st,L=new on(1,1,1,8).rotateZ(Math.PI/2).translate(.5,0,0);return w.userData={a:_e(L,a(16777215,3),w),b:_e(L,f(null,16777215,.28),w)},w},cloud(){let w=new st;for(let L=0;L<12;L++){let F=new Va(new Wr({map:p(),transparent:!0,depthWrite:!1}));w.add(F)}return w.userData={},w},arm(){let w=new st,L=d("armG",()=>new Fn(1,12,9)),F=d("armI",()=>l(L));for(let W=0;W<16;W++){let ne=new st;_e(L,ge(12079103,{roughness:.25}),ne,1),_e(F,o,ne),w.add(ne)}return w},cross(){let w=new st;return w.userData={m:_e(Ut([xa().clone(),...[0,1,2,3].map(L=>new Yt(.44,.07).rotateX(-Math.PI/2).translate(1,0,0).rotateY(L*Qn/4))]),Ai({color:16722517}),w)},w}},gr={};function Jo(w,L,F){for(let W in Ri){let ne=gr[W]||(gr[W]=[]),X=w.filter(q=>q.k===W);for(let q=0;q<Math.max(X.length,ne.length);q++){let y=ne[q],R=X[q];if(!R){y.visible=!1;continue}y||(y=ne[q]=Ri[W](),t.add(y)),y.visible=!0;let N=y.userData,z=u(R.col||"#fff"),Y=R.a==null?1:R.a;if(y.position.set(_(R.x),h(R.z||0)+Z(R.x,R.y),v(R.y)),W==="zone"){let se=Math.max(.01,h(R.r));for(let pe of[N.f,N.d,N.p,N.c])pe.material.color.copy(z);if(N.f.scale.set(se,1,se),N.d.scale.set(se,1,se),N.d.rotation.y=-L*.7,N.c.scale.set(se,h(R.h||40),se),N.f.material.opacity=(R.fill==null?.5:R.fill)*Y*.55,N.f.visible=R.fill!==0,N.c.material.opacity=(R.r<14?.5:.14+.2*(R.pr||0))*Y,N.d.material.color.multiplyScalar(1.7),N.p.visible=R.pr!=null,N.p.visible){let pe=Math.max(.01,se*(R.inn?1-R.pr:R.pr));N.p.scale.set(pe,1,pe),N.p.material.color.multiplyScalar(2.2)}}else if(W==="box"){let se=h(R.r);y.scale.set(se,1,se),N.c.scale.y=h(R.on?60:16),N.f.material.color.copy(z),N.c.material.color.copy(z),N.n.material.color.copy(z).multiplyScalar(R.on?2.4:1),N.f.material.opacity=R.on?.5:.18,N.c.material.opacity=R.on?.6+.3*Math.sin(L*18):.3}else if(W==="dome"){let se=h(R.r);N.s.scale.set(se,se*.92,se),N.r.scale.set(se,1,se),N.s.material.color.copy(z),N.s.material.opacity=Y*(.32+.12*Math.sin(L*10)),N.r.material.color.copy(z).multiplyScalar(2),N.t.offset.x=L*.06}else if(W==="beam"){let se=h(R.x2-R.x),pe=h(R.y2-R.y),he=Math.max(.01,Math.hypot(se,pe)),Te=h(R.w||3);y.position.y=h((R.z||0)+(R.h||24)),y.rotation.y=-Math.atan2(pe,se),N.a.scale.set(he,Te,Te),N.b.scale.set(he,Te*3.2,Te*3.2),N.a.material.color.copy(z).multiplyScalar(2.6),N.b.material.color.copy(z),N.a.visible=!R.dash||Math.sin(L*30)>-.3}else if(W==="cloud"){let se=h(R.r);y.children.forEach((pe,he)=>{let Te=he*2.4+L*(.25+he%3*.1),Ke=se*(he%4?.72:.3),Qe=.5+he%3*.5+.2*Math.sin(L*2+he);pe.position.set(Math.cos(Te)*Ke,Qe,Math.sin(Te)*Ke),pe.scale.setScalar(se*1.15),pe.material.color.set(he%2?16751334:13127640),pe.material.opacity=.42*Y})}else if(W==="arm"){let se=h(R.x2-R.x),pe=h(R.y2-R.y),he=Math.hypot(se,pe)||1;y.children.forEach((Te,Ke)=>{let Qe=Ke/15,Mt=Math.sin(L*12-Qe*7)*.5*Math.sin(Qe*Math.PI);Te.position.set(se*Qe-pe/he*Mt,.8+Math.sin(Qe*Math.PI)*1.7,pe*Qe+se/he*Mt),Te.scale.setScalar(.42-Qe*.17)})}else{let se=h(R.r);y.position.y+=.35,y.rotation.y=-L,y.scale.set(se,1,se),N.m.material.color.copy(z).multiplyScalar(2)}}}}let $o=new Wt,Vs=new k,_a=new k,Ko=new Gn,Ws=new Oe;return{mobs:xe,set(w){w?Jt(w):wt();for(let[L,F]of Re)G(L,F)},frame(w){let L=w.tr,F=!!(ce&&L&&L.road);ce&&(ce.visible=F),fe({...w,tr:L||{props:[]}});{let W=L?L.mobs:[];ze(W.filter(ne=>xe.has(ne.sk)),w.time,w.dt||.016,L?L.py:0,L?L.px:0),be(W.filter(ne=>!xe.has(ne.sk)),w.yaw||0,w.time)}if(Yo(L&&L.boss,w.time),Jo(L&&L.fx||[],w.time),!!F){te.offset.x=-w.time*3.4;for(let W of Ne)W(w.time,L);if(rt){let W=rt.userData.y;St.cells.forEach((ne,X)=>{W[X]=ne.st===2?W[X]-.5*Math.min(1,w.dt*60):0;let q=ne.st===1?Math.sin(w.time*70+X)*.05:0;Vs.set(_(ne.x)+q,h(-7)+Math.max(-26,W[X]),v(ne.y)),_a.set(h(ne.sw-4),h(14),h(ne.sl-4)),rt.setMatrixAt(X,$o.compose(Vs,Ko,_a)),rt.setColorAt(X,Ws.set(ne.st===1?14696540:5924756))}),rt.instanceMatrix.needsUpdate=!0,rt.instanceColor&&(rt.instanceColor.needsUpdate=!0)}Je&&(Je.visible=!!L.chase,L.chase&&(Je.position.z=v(L.chase.y),d("virus").uniforms.t.value=w.time))}}}}var fr=Math.PI*2,zs=(n,e,t)=>Math.max(e,Math.min(t,n)),zp=(n,e)=>n+Math.random()*(e-n),ko=(n,e,t)=>n+(e-n)*t,$t=22.8,dt=10,dr=6.2,gh=.82,My=329226,In=3520767,Xn=16735432,Sy=.68,xh=-8,$i=dr-1.25,Ki=n=>n<$i?-gh+.1*(n/$i)**2:n<dr?ko(-gh+.1,0,th.smoothstep(n,$i,dr)*.55+(n-$i)/(dr-$i)*.45):0,zt,xn,On,hi,Qu,Bs,wi=0,Fo=0,Qi=270,ji=470,Gs=1,ma=!1,Hs,jn,Oo,ks,Bn,Bo,Ho,ua,Pp;var tf,nf,da,Go,Tn,mh,mi,_h,by,Ji,kp=[],Fs=[In,Xn],vh=[];function pr(n){return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
  { float l = max(max(reflectedLight.directDiffuse.r, reflectedLight.directDiffuse.g), reflectedLight.directDiffuse.b); float s = l < 0.02 ? 0.0 : (floor(l * 3.0) + smoothstep(0.35, 0.65, fract(l * 3.0))) / 3.0; reflectedLight.directDiffuse *= mix(1.0, s / max(l, 0.001), 0.8); }`)},n}function Lp(n,e,t,i,s,r=0){let a=n.onBeforeCompile,o=Object.prototype.hasOwnProperty.call(n,"onBeforeCompile"),l=c=>c.toFixed(4);return n.customProgramCacheKey=()=>["gf",e,t,i,s,o,r].join(),n.onBeforeCompile=c=>{o&&a(c),c.uniforms.gT=Tn.t,c.uniforms.gK=Tn.k,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 gW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
gW = (modelMatrix * vec4(transformed, 1.)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 gW; uniform float gT, gK;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  { float mx = max(max(diffuseColor.r, diffuseColor.g), diffuseColor.b), mn = min(min(diffuseColor.r, diffuseColor.g), diffuseColor.b), sat = smoothstep(.12, .4, mx - mn) * ${l(i)}; vec3 dk = mix(vec3(.34,.27,.80), vec3(1.), sat); diffuseColor.rgb *= dk; totalEmissiveRadiance *= dk;
    vec2 p = gW.xz / ${l(e)}, f = fwidth(p) * 1.1, d = abs(fract(p - .5) - .5), w = vec2(.016), l = smoothstep(w + f, w, d) * min(vec2(1.), (w * 2. + f) / max(f * 2., vec2(1e-4))); float run = pow(1. - fract(gW.z / 26. + gT * .5), 10.), g = max(l.x, l.y);
    vec3 c = mix(vec3(.16,.62,1.), vec3(1.,.27,.74), smoothstep(-${l(t)}, ${l(t)}, gW.x)); totalEmissiveRadiance += c * (g * (.36 + .9 * run) + (exp(-d.x * 11.) + exp(-d.y * 11.)) * .055) * ${l(s)} * gK * (1. - sat * .8); ${r?`{ float q = length(gW.xz), sl = smoothstep(${l($i-.15)}, ${l($i+.1)}, q) * (1. - smoothstep(${l(dr-.12)}, ${l(dr)}, q)), fr = .5 - .5 * gW.z / max(q, .01), sh = mix(1., mix(.30, .62, fr), sl) * mix(.80, 1., smoothstep(${l($i-2.2)}, ${l($i+.4)}, q)); diffuseColor.rgb *= sh; totalEmissiveRadiance *= sh; // the slope falls into shade, darkest on the near side; ribs of light run down it
    float an = atan(gW.z, gW.x) * 5.7296, rb = abs(fract(an) - .5), rw = fwidth(an) * .9; if (rw < .4) totalEmissiveRadiance += c * sl * smoothstep(.045 + rw, .045, rb) * .55; }`:""} }`)},n}var Dp={},qn=(n,e)=>Dp[n]||(Dp[n]=e()),Hn=(n,e={})=>qn("p"+n+JSON.stringify(e),()=>pr(new fn(Object.assign({color:n,metalness:.45,roughness:.34},e)))),sf=(n=12175060,e=.2)=>Hn(n,{metalness:.95,roughness:e}),Yi=(n,e=2.4)=>new mt({color:new Oe(n).multiplyScalar(e)}),yh=qn("ink",()=>{let n=new mt({color:My,side:Ln});return n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normal * 0.042;")},n}),af=n=>{let e=n.clone();for(let t of Object.keys(e.attributes))t!=="position"&&e.deleteAttribute(t);return e=uh(e,.001),e.computeVertexNormals(),e};function cn(n,e,t,i=!0){let s=new Ze(n,e);return s.castShadow=i,s.receiveShadow=!0,t.add(s),s.add(new Ze(af(n),yh)),s}var fa=(n,e=48)=>new ir(n.map(t=>new me(t[0],t[1])),e);function es(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new Es(i);return s.colorSpace=un,s}var qo=()=>qn("gt",()=>es(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)})),Ey=()=>qn("bt",()=>es(256,256,n=>{n.translate(128,128);for(let e=0;e<26;e++){n.strokeStyle=`rgba(255,255,255,${.15+Math.random()*.6})`,n.lineWidth=1+Math.random()*3;let t=74+Math.random()*52,i=Math.random()*fr;n.beginPath(),n.arc(0,0,t,i,i+.5+Math.random()*1.5),n.stroke()}})),ts=(n,e,t=1)=>new mt({map:n,color:e,transparent:!0,opacity:t,depthWrite:!1,side:Bt,blending:An}),ju={},mr=n=>{if(ju[n])return ju[n];let e=new Oe(16777215);try{let t=/(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(n);t?e.setRGB(t[1]/255,t[2]/255,t[3]/255,un):e.set(n)}catch{}return ju[n]=e},Np={};function zo(n,e){return Np[n+e]||(Np[n+e]=(()=>{let t=n==="crown"?$u("crown",e,1.24,1.36,.2,.2):$u("ring",e,1.66,1.12,.2,0);return t.capM=pr(new fn({map:t.map,metalness:.3,roughness:.36,envMapIntensity:.9,emissive:16777215,emissiveMap:t.map,emissiveIntensity:.1})),t.sideM=pr(new fn({vertexColors:!0,metalness:.55,roughness:.3})),t.neonM=new mt({vertexColors:!0,color:new Oe(1.2,1.2,1.2)}),t})())}var Up=(n,e,t)=>qn("boss"+n+t,()=>{let i=e.clone();return i.onBeforeCompile=e.onBeforeCompile,i.color=new Oe(1,.36,.4),i.emissive=new Oe(9043992),i.emissiveMap=null,i.emissiveIntensity=.55,i});function Fp(n,e,t){for(let[i,s,r]of[[n.cap,t?Up(t,n.capM,0):n.capM,!0],[n.side,t?Up(t,n.sideM,1):n.sideM,!0],[n.neon,n.neonM,!1]])if(i){let a=new Ze(i,s);a.castShadow=r,a.receiveShadow=r,e.add(a)}e.add(new Ze(n.ink,yh))}var Op=n=>(n=n.toNonIndexed(),n.computeVertexNormals(),n),Ty=()=>qn("base",()=>({tip:fa([[0,0],[.09,.03],[.16,.16],[.2,.42],[.42,.5],[.42,.6],[0,.6]],20),hull:Op(fa([[.42,.5],[.72,.56],[1.14,.84],[1,.96],[.4,.98]],7)),core:new Pn(1.1,.07,8,28).rotateX(Math.PI/2).translate(0,.93,0),neck:Op(fa([[.3,.96],[1.06,.96],[.92,1.36],[.3,1.38]],9)),collar:fa([[.43,1.5],[.61,1.5],[.61,1.88],[.55,1.96],[.45,1.94],[.43,1.84]],40),pic:new us(.44,40).rotateX(-Math.PI/2),glass:new Fn(.47,28,10,0,fr,0,Math.PI/2).scale(1,.42,1),pool:new Yt(6.8,6.8).rotateX(-Math.PI/2),blur:new bi(1.4,2.3,64,1).rotateX(-Math.PI/2),shield:new Fn(2.55,32,20)})),Zi={},dh=0;function Vo(n,e=xn){let t=Ty(),i=new st,s=new st,r=new st,a=new st,o=new st,l=new st,c=new st;i.add(s),s.add(r,c),r.add(l,o,a);let f=n.side?16722517:61695;cn(t.tip,sf(14674160,.14),l),cn(t.hull,Hn(2304568,{metalness:.8,roughness:.3}),l),l.add(new Ze(t.core,Yi(n.glow,2.4))),cn(t.neck,sf(5858679,.28),l),cn(t.collar,Hn(new Oe(n.color).getHex(),{metalness:.75,roughness:.2}),a),Fp(zo("ring",n.w),o);{let E=qn("bl"+n.w,()=>{let C=Rp(n.w);return C.ink=af(C.body),C.edgeM=new mt({color:new Oe(C.col).multiplyScalar(1.5),side:Bt}),C}),D=new Ze(E.body,qn("bladeM",()=>pr(new fn({vertexColors:!0,flatShading:!0,metalness:.45,roughness:.28}))));D.castShadow=D.receiveShadow=!0,o.add(D,new Ze(E.ink,yh),new Ze(E.edge,E.edgeM))}Fp(zo("crown",n.c),a,n.boss&&n.c);let p=new Mn(n.img);p.colorSpace=un,p.needsUpdate=!0,p.anisotropy=4;let[u,d,g]=n.face;p.repeat.set(2*g/256,2*g/256),p.offset.set((u-g)/256,1-(d+g)/256);let S=new Ze(t.pic,new mt({map:p,toneMapped:!1}));S.position.y=1.9,c.add(S);let x=new Ze(t.glass,qn("glass",()=>new fn({color:16777215,transparent:!0,opacity:.16,roughness:.02,metalness:.2,envMapIntensity:2.4,depthWrite:!1})));x.position.y=1.92,c.add(x);let h=new Ze(t.pool,ts(qo(),f,.42)),M=new Ze(t.blur,ts(Ey(),f,.3));i.add(h),M.position.y=1.32,s.add(M);let T=new Ze(t.shield,new en({transparent:!0,depthWrite:!1,side:Bt,blending:An,uniforms:{t:{value:0}},vertexShader:"varying vec3 n, v, p; void main(){ vec4 q = modelViewMatrix * vec4(position,1.); n = normalMatrix * normal; v = -q.xyz; p = position; gl_Position = projectionMatrix * q; }",fragmentShader:"uniform float t; varying vec3 n, v, p; void main(){ float f = pow(1. - abs(dot(normalize(n), normalize(v))), 2.); float h = step(.92, fract(p.y * 2.2 - t * 1.4)); gl_FragColor = vec4(vec3(.35,.72,1.) * (f * 1.1 + h * .18 + .03), 1.); }"}));T.position.y=1,T.visible=!1,i.add(T);let _=16,v=new It;v.setAttribute("position",new an(new Float32Array(_*6),3)),v.setAttribute("color",new an(new Float32Array(_*6),3));let b=[];for(let E=0;E<_-1;E++)b.push(E*2,E*2+1,E*2+2,E*2+1,E*2+3,E*2+2);v.setIndex(b);let m=new Ze(v,qn("tr",()=>new mt({vertexColors:!0,transparent:!0,depthWrite:!1,side:Bt,blending:An})));return m.frustumCulled=!1,e.add(m),e.add(i),{root:i,tilt:s,spin:r,cg:a,rg:o,bg:l,pg:c,pic:S,pool:h,blur:M,shield:T,trail:m,lx:0,lz:0,img:n.img,f:p}}function wy(n){let e=Zi[n];xn.remove(e.root,e.trail),e.f.dispose(),e.trail.geometry.dispose(),delete Zi[n]}function Ay(n){dh++;let e=n.time;for(let t of n.tops){let i=Zi[t.key];if(i||(i=Zi[t.key]=Vo(t)),i.stamp=dh,i.img!==t.img&&t.img.complete&&(i.img=i.f.image=t.img,i.f.needsUpdate=!0),i.root.visible=!t.hide,i.trail.visible=!t.hide,t.hide)continue;let s=(t.x-Qi)/$t,r=(t.y-ji)/$t,a=Math.hypot(s,r),o=a>dt?0:Ki(a),l=o+t.h,c=t.vx/$t,f=t.vy/$t;i.root.position.set(s,l,r);let p=zs(t.spin,0,1),u=t.stop?0:.02+(1-p)*.2+t.wob,d=e*(9-4*p)+t.side*2,g=1-Math.exp(-9*n.dt);i.lx=ko(i.lx,zs(f*.018,-.3,.3)+Math.sin(d)*u,g),i.lz=ko(i.lz,zs(-c*.018,-.3,.3)+Math.cos(d)*u,g),i.pic.rotation.y=n.yaw||0,i.tilt.rotation.set(i.lx+t.tumble*.8,0,i.lz+t.tumble),i.spin.rotation.y=-t.ang,i.blur.rotation.y=t.ang*.31,i.blur.material.opacity=.42*p;let S=t.h-(t.fz||0);i.pool.position.y=.06-S,i.pool.material.opacity=.42*zs(1-S/5,0,1),i.pool.visible=a<dt+1||!!t.road,i.root.scale.setScalar((t.s||1)*Sy);{let v=t.burst||0,b=(m,E,D,C,U,O)=>{if(!v){m.userData.b&&(m.position.set(0,0,0),m.rotation.set(0,0,0),m.userData.b=0);return}m.userData.b=1,m.position.set(E*v,Math.max(-1.1,D*v-7*v*v),C*v),m.rotation.set(U*v,0,O*v)};b(i.cg,2.6,8.5,.8,5,7),b(i.pg,.4,9.5,-.6,.6,.4),b(i.rg,-3.2,5.5,1.6,4,-6),b(i.bg,.8,3,-2.4,-7,3),v?(i.blur.visible=i.pool.visible=!1,i.trail.visible=!1):i.blur.visible=!0}i.shield.visible=!!t.shield&&!t.burst,i.shield.material.uniforms.t.value=e;let x=i.trail.geometry.attributes.position,h=i.trail.geometry.attributes.color,M=t.trail,T=M.length,_=mr(t.trailCol);if(i.trail.visible=T>2,t.burst&&(i.trail.visible=!1),T>2){for(let v=0;v<16;v++){let b=Math.min(v,T-1),m=M[Math.max(0,b-1)],E=M[Math.min(T-1,b+1)],D=Math.hypot(E.x-m.x,E.y-m.y)||1,C=b/T,U=(3+17*C*C)/$t,O=-(E.y-m.y)/D*U,H=(E.x-m.x)/D*U,P=(M[b].x-Qi)/$t,B=(M[b].y-ji)/$t,Z=Ki(Math.min(dt,Math.hypot(P,B)))+.12+(t.fz||0);x.setXYZ(v*2,P+O,Z,B+H),x.setXYZ(v*2+1,P-O,Z,B-H);let J=.75*C;h.setXYZ(v*2,_.r*J,_.g*J,_.b*J),h.setXYZ(v*2+1,_.r*J,_.g*J,_.b*J)}x.needsUpdate=h.needsUpdate=!0}}for(let t in Zi)Zi[t].stamp!==dh&&(Zi[t].root.visible=Zi[t].trail.visible=!1,dh-Zi[t].stamp>1200&&wy(t))}var Bp=n=>{for(;n.children.length;)n.children.pop().traverse(t=>{t.geometry&&t.geometry.dispose()})},ph=(n,e,t,i,s,r,a=.05)=>{let o=new Vn,l=Math.max(2,Math.ceil((i-t)/.09));for(let c=0;c<=l;c++){let f=t+(i-t)*c/l;o[c?"lineTo":"moveTo"](Math.cos(f)*e,Math.sin(f)*e)}for(let c=l;c>=0;c--){let f=t+(i-t)*c/l;o.lineTo(Math.cos(f)*n,Math.sin(f)*n)}return new Jn(o,{depth:s,bevelEnabled:a>0,bevelSize:a,bevelThickness:a,bevelSegments:1}).rotateX(Math.PI/2).translate(0,r+s,0)};function Ry(n,e,t,i,s){let r=[],a=Math.max(4,Math.ceil((i-t)/.06));for(let o=0;o<=a;o++){let l=t+(i-t)*o/a;r.push(new k(Math.cos(l)*n,e,Math.sin(l)*n))}return new $n(new Si(r),a,s,6)}function Cy(n,e,t){let i=[],s=[],r=[],a=0;n.forEach((l,c)=>{let f=n[Math.max(0,c-1)],p=n[Math.min(n.length-1,c+1)],u=Math.hypot(p.x-f.x,p.z-f.z)||1,d=-(p.z-f.z)/u*e,g=(p.x-f.x)/u*e;c&&(a+=Math.hypot(l.x-n[c-1].x,l.z-n[c-1].z));let S=Ki(Math.hypot(l.x,l.z))+t;i.push(l.x+d,S,l.z+g,l.x-d,S,l.z-g),s.push(a,0,a,1),c&&r.push(c*2-2,c*2,c*2-1,c*2-1,c*2,c*2+1)});let o=new It;return o.setAttribute("position",new at(i,3)),o.setAttribute("uv",new at(s,2)),o.setIndex(r),o.computeVertexNormals(),o}var Wo=(n,e,t,i)=>new Jn(n.reduce((s,[r,a],o)=>(s[o?"lineTo":"moveTo"](Math.cos(a)*r,Math.sin(a)*r),s),new Vn),{depth:e,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:1}).rotateX(Math.PI/2).translate(0,t+e,0),Xo=(n,e)=>{let t=n.attributes.position;for(let i=0;i<t.count;i++){let s=e(t.getX(i),t.getY(i),t.getZ(i));t.setXYZ(i,s[0],s[1],s[2])}return n.computeVertexNormals(),n};function Iy(n,e,t,i){let s=(e-n)/2,r=dt/Math.cos(s)+.05,a=(e-n)*.2;return Xo(Wo([[r,n],[r,e],[dt+.85,e],[dt+1.3,e-a],[dt+1.3,n+a],[dt+.85,n]],t,i,.05),(o,l,c)=>{let f=Math.hypot(o,c),p=Math.max(0,l-i)*.2+f,u=p/f;return[o*u,l-Math.max(0,f-dt-.45)*.42*(l>i+t*.5?1:0),c*u]})}function Hp(n,e,t,i,s,r){let a=n+(i-.12)*.2,o=1/Math.cos((t-e)/2),l=c=>new k(Math.cos(c)*a*o,i,Math.sin(c)*a*o);return new $n(new Hi(l(e),l(t)),1,r,5)}function Py(n,e,t){let i=e-n,s=dt+1.32,r=[[s,n],[s,e],[s+t*.34,e],[s+t*.5,n+i*.8],[s+t,n+i*.2],[s+t*.62,n-.01]],a=(u,d)=>d-Math.max(0,u-s)*.3-(d<-.1?-.25*Math.max(0,u-s)/t:0),o=Xo(Wo(r,.42,-.36,.05),(u,d,g)=>[u,a(Math.hypot(u,g),d),g]),l=r.slice(2).map(([u,d])=>new k(Math.cos(d)*(u+.03),a(u,.06)+.03,Math.sin(d)*(u+.03))),c=[],f=[[s+.14,n+i*.14],[s+.14,e-i*.14],[s+t*.28,e-i*.14],[s+t*.4,n+i*.68],[s+t*.72,n+i*.24],[s+t*.5,n+i*.12]],p=Xo(Wo(f,.1,.06,.03),(u,d,g)=>[u,a(Math.hypot(u,g),d),g]);for(let u=0;u+1<l.length;u++)c.push(new $n(new Hi(l[u],l[u+1]),1,.06,5));return{body:o,inlay:p,edge:Ut(c)}}function Ly(n,e,t){let i=(e-n)*.22;return Xo(Wo([[dt+.22,n],[dt+.22,e],[dt+.62,e],[dt+.9,e-i],[dt+.9,n+i],[dt+.62,n]],.07,.12+t+.03,.03),(s,r,a)=>{let o=Math.hypot(s,a),l=(o+t*.2)/o;return[s*l,r-Math.max(0,o-dt-.45+0)*.42,a*l]})}function Dy(n,e,t){return Xo(Wo([[dt+1.24,n],[dt+1.24,e],[dt+1.42,e-.02],[dt+1.42,n+.02]],t*.3,.12+t*.08,.03),(i,s,r)=>[i,s,r])}function Ny(n,e){let t=new Vn;return[[0,0],[1.1,0],[1.75,e],[.75,e*.62],[.62,e*.34]].forEach(([i,s],r)=>t[r?"lineTo":"moveTo"](i,s)),new Jn(t,{depth:.16,bevelEnabled:!0,bevelSize:.06,bevelThickness:.1,bevelSegments:1}).translate(0,0,-.08).rotateY(-n).translate(Math.cos(n)*(dt+1.35),-.1,Math.sin(n)*(dt+1.35))}function Uy(n){let e=new Vn;return[[-.42,0],[.5,0],[.62,n*.55],[.34,n*1.12],[-.2,n*.92]].forEach(([t,i],s)=>e[s?"lineTo":"moveTo"](t,i)),new Jn(e,{depth:.34,bevelEnabled:!0,bevelSize:.08,bevelThickness:.1,bevelSegments:1}).translate(0,0,-.17)}var Os;function Fy(n){let e=zs((n.wallH||24)/24,.45,2.2)*.8;Ji=null,Fs=n.lit||[In,Xn],kp.forEach(v=>{v.visible=!n.road}),Bo.color.set(Fs[0]),Ho.color.set(Fs[1]),Bp(jn),Bp(Oo),Hs.map&&Hs.map.dispose();let t=new Es(n.floor);t.colorSpace=un,t.anisotropy=8,Hs.map=Hs.emissiveMap=t,Hs.needsUpdate=!0;let i=n.gates.slice().sort((v,b)=>v.a-b.a),s=[],r=[],a=i.length?i.map((v,b)=>[v.a+v.half,b+1<i.length?i[b+1].a-i[b+1].half:i[0].a-i[0].half+fr]):[[0,fr]],o=[],l=[],c=[],f=[],p=[],u=[],d=[],g=[],S=[],x=[],h=[1,1.28,.92,1.12,1.42,.98,1.2],M=v=>Math.sin(v)>.35,T=v=>Math.sin(v)<-.72,_=0;for(let[v,b]of a){let m=Math.max(1,Math.round((b-v)/.3)),E=(b-v)/m,D=.012;for(let C=0;C<m;C++,_++){let U=v+E*C,O=U+E,H=U+E/2,P=e*(M(H)?.86+.14*(_%2):h[_%7]);(_%5===2?r:s).push(Iy(U+D,O-D,P,.12)),(Math.cos(H)<0?o:l).push(Hp(dt-.07,U+.04,O-.04,.12+P*.86,P,.05),Hp(dt+1.4,U+.09,O-.09,.12+P*.36,P,.05)),g.push(Ly(U+.045,O-.045,P)),_%2&&S.push(Dy(U+.1,O-.1,P))}jn.add(new Ze(ph(dt+.06,dt+1.1,v,b,.4,-.2,0),Hn(1053727,{})));for(let C=v+.02,U=_;C<b-.1;U++){let O=Math.min([.42,.26,.52,.32,.38][U%5],b-.02-C),H=C+O/2;if(!(n.road&&M(H))&&O>.12){let P=T(H)?1.1:[2.9,1.5,3.6,1.9,2.4][U%5]*Math.min(1,O/.3),B=Py(C,C+O-.03,P);(U%2?c:f).push(B.body),(Math.cos(H)<0?p:u).push(B.edge),x.push(B.inlay),!M(H)&&!T(H)&&U%2&&d.push(Ny(H,1.5+e*.7))}C+=O}}cn(Ut(s),Hn(4872830,{metalness:.6,roughness:.36}),jn),r.length&&cn(Ut(r),Hn(16576010,{roughness:.4}),jn);for(let[v,b,m]of[[o,Fs[0],2.4],[l,Fs[1],2.4],[p,Fs[0],1.7],[u,Fs[1],1.7]])v.length&&jn.add(new Ze(Ut(v),Yi(b,m)));for(let[v,b]of[[c,3819112],[f,5662092],[d,10466002],[g,8886717],[S,2305095],[x,8228790]])v.length&&cn(Ut(v),Hn(b,{metalness:.55,roughness:.34,flatShading:!0}),jn);for(let v of i){let b=mr(v.col);for(let C of[-1,1]){let U=v.a+C*(v.half+.035),O=v.goal?2.6:1.9,H=Uy(O),P=new st;P.position.set(Math.cos(U)*(dt+.62),0,Math.sin(U)*(dt+.62)),P.rotation.y=-U,cn(H,Hn(2831698,{metalness:.6,flatShading:!0}),P);let B=new Ze(new wn(.1,O*.62,.16).rotateZ(-.16).translate(-.36+O*.03,O*.5,0),new mt({color:b.clone().multiplyScalar(2.6)}));P.add(B);let Z=B.clone();Z.position.set(.98+O*.06,0,0),P.add(Z),jn.add(P)}if(v.goal){Ji=new st;let C=3;for(let U=0;U<C;U++){let O=2*v.half/C,H=ph(dt+.15,dt+.75,v.a-v.half+O*U+.004,v.a-v.half+O*(U+1)-.004,2,0,.05),P=H.attributes.uv,B=H.attributes.position;for(let Z=0;Z<B.count;Z++)P.setXY(Z,(B.getX(Z)+B.getY(Z))*.8,0);cn(H,pr(new fn({map:qn("hzG",()=>{let Z=es(64,4,J=>{J.fillStyle="#fcee0a",J.fillRect(0,0,64,4),J.fillStyle="#0b0b0f",J.fillRect(0,0,30,4)});return Z.wrapS=Di,Z}),metalness:.35,roughness:.4,emissive:16719936,emissiveIntensity:0})),Ji)}jn.add(Ji)}if((v.door||v.goal)&&(jn.add(new Ze(ph(dt-.1,dt+1.3,v.a-v.half,v.a+v.half,.04,-.02,0),Hn(2765648))),v.door))continue;let m=new Ze(ph(dt,dt+1.5,v.a-v.half,v.a+v.half,.05,-.7,0),new mt({color:b.clone().multiplyScalar(.9)}));jn.add(m);let E=new Ze(Ry(dt-.02,.05,v.a-v.half,v.a+v.half,.08),new mt({color:b.clone().multiplyScalar(2.6)}));jn.add(E);let D=new Ze(new Yt(v.half*dt*2.6,3.2).translate(0,1.2,0),ts(qn("beam",()=>es(8,64,C=>{let U=C.createLinearGradient(0,64,0,0);U.addColorStop(0,"rgba(255,255,255,.9)"),U.addColorStop(1,"rgba(255,255,255,0)"),C.fillStyle=U,C.fillRect(0,0,8,64)})),b.clone(),.4));D.position.set(Math.cos(v.a)*(dt+.9),-.5,Math.sin(v.a)*(dt+.9)),D.rotation.y=Math.PI/2-v.a,D.userData.beam=1,jn.add(D)}n.rails.length&&!Os&&(Os=es(64,64,v=>{v.fillStyle="#0f3d47",v.fillRect(0,0,64,64),v.strokeStyle="#00f0ff",v.lineWidth=9,v.beginPath(),v.moveTo(16,8),v.lineTo(44,32),v.lineTo(16,56),v.stroke()}),Os.wrapS=Di,Os.repeat.x=1);for(let v of n.rails){let b=v.filter((E,D)=>D%4===0||D===v.length-1).map(E=>({x:(E.x-Qi)/$t,z:(E.y-ji)/$t})),m=Cy(b,.5,.1);Oo.add(new Ze(m,qn("chev",()=>new fn({map:Os,emissive:16777215,emissiveMap:Os,emissiveIntensity:.85,roughness:.4,side:Bt}))));for(let E of[-1,1]){let D=b.map((C,U)=>{let O=b[Math.max(0,U-1)],H=b[Math.min(b.length-1,U+1)],P=Math.hypot(H.x-O.x,H.z-O.z)||1,B=C.x-(H.z-O.z)/P*.5*E,Z=C.z+(H.x-O.x)/P*.5*E;return new k(B,Ki(Math.hypot(B,Z))+.17,Z)});cn(new $n(new Si(D),D.length*2,.085,6),Hn(16576010,{roughness:.3}),Oo)}}n.goalOnly&&(ks.visible=!1),ks.visible=n.core>0,ks.scale.set((n.core||.3)*dt,1,(n.core||.3)*dt)}var rf=420,pa,Gp=[],Vp=[],Nb=new k;function Oy(n){let e=0,t=pa.geometry.attributes.position,i=pa.geometry.attributes.color;for(let s of n.particles){if(e>=rf)break;s.z3==null&&(s.f3=n.zAt?n.zAt(s.x,s.y)/$t:0,s.z3=.9,s.vz3=zp(1,7.5),s.at3=n.time);let r=Math.min(.05,Math.max(0,n.time-s.at3));s.at3=n.time,s.vz3-=16*r,s.z3+=s.vz3*r,s.z3<.06&&(s.z3=.06,s.vz3=Math.abs(s.vz3)*.4);let a=(s.x-Qi)/$t,o=(s.y-ji)/$t,l=Ki(Math.min(dt,Math.hypot(a,o)))+s.f3,c=Math.min(1,s.t*2.5)*1.9,f=mr(s.color),p=s.streak?.055:.03,u=(s.vx||0)/$t,d=(s.vy||0)/$t,g=s.streak?0:.08;t.setXYZ(e*2,a,l+s.z3,o),t.setXYZ(e*2+1,a-u*p-g,l+s.z3-s.vz3*p*.6-g,o-d*p),i.setXYZ(e*2,f.r*c,f.g*c,f.b*c),i.setXYZ(e*2+1,f.r*c*.2,f.g*c*.2,f.b*c*.2),e++}pa.geometry.setDrawRange(0,e*2),t.needsUpdate=i.needsUpdate=!0,Gp.forEach((s,r)=>{let a=n.waves[r];if(s.visible=!!a,!a)return;let o=a.t/a.max,l=(8+(1-o)*a.R1)/$t,c=(a.x-Qi)/$t,f=(a.y-ji)/$t;s.position.set(c,Ki(Math.min(dt,Math.hypot(c,f)))+.3+(n.zAt?n.zAt(a.x,a.y)/$t:0),f),s.scale.set(l,1,l),s.material.color.copy(mr(a.col)),s.material.opacity=o*.9}),Vp.forEach((s,r)=>{let a=n.decals[r];if(s.visible=!!a,!a)return;let o=(a.x-Qi)/$t,l=(a.y-ji)/$t;s.position.set(o,Ki(Math.min(dt,Math.hypot(o,l)))+.03+r*.001,l),s.rotation.y=-a.a,s.scale.setScalar(a.r/$t*1.1),s.material.opacity=Math.min(1,a.life/2)*.8})}function By(n){zt=new ah({canvas:n,alpha:!0,antialias:!1,powerPreference:"high-performance"}),zt.toneMapping=lr,zt.toneMappingExposure=.98,zt.shadowMap.enabled=!0,zt.shadowMap.type=ar,xn=new Fi,On=new En(46,1,1,400),On.matrixAutoUpdate=!0,mi=new st,xn.add(mi),xn.fog=new ka(2888816,60,170);{let s=new Fi,r=(o,l,c,f,p,u,d,g)=>{let S=new Ze(new wn(o,l,c),new mt({color:new Oe(d).multiplyScalar(g)}));S.position.set(f,p,u),s.add(S)};s.background=new Oe(789024),r(16,.5,5,0,12,0,16777215,7),r(1,10,14,-14,5,0,In,5),r(1,10,14,14,5,0,Xn,5),r(12,2,1,0,3,14,10479871,4),r(12,2,1,0,3,-14,16748508,4),r(30,1,30,0,-8,0,1709632,1);let a=new ia(zt);xn.environment=a.fromScene(s,.03).texture,xn.environmentIntensity=.55,a.dispose()}{let s=[];for(let c=0;c<=60;c++){let f=c/60*dt;s.push([Math.max(f,1e-4),Ki(f)])}let r=fa(s,96),a=r.attributes.position,o=r.attributes.uv;for(let c=0;c<a.count;c++)o.setXY(c,.5+a.getX(c)/dt*.5,.5-a.getZ(c)/dt*.5);r.computeVertexNormals(),Hs=new fn({color:16777215,roughness:.4,metalness:.2,envMapIntensity:.8,side:Bt,emissive:16777215,emissiveIntensity:.42}),Lp(Hs,dt/6,dt,1,.8,1);let l=new Ze(r,Hs);l.receiveShadow=!0,mi.add(l),mi.add(by=new Ze(new Pn(dr+.02,.05,6,96).rotateX(Math.PI/2).translate(0,.03,0),Yi(Xn,2.2))),mi.add(new Ze(new Pn($i,.026,6,96).rotateX(Math.PI/2).translate(0,-gh+.13,0),Yi(In,1.5)))}jn=new st,Oo=new st,mi.add(jn,Oo);{let r=[0,.7,-.4,.5,-.7,.3,.9,-.2,.6,-.5,.2,.8,-.6,.4],a=[[dt+.35,-.12,0],[dt+1.2,-.62,.35],[dt-1.6,-1.9,1],[4.6,-3.6,1],[.01,-6.4,0]],o=[],l=(u,d)=>{let[g,S,x]=a[u],h=(d%14+u%2*.5)*fr/14,M=g+x*r[(d+u*5)%14];return[Math.cos(h)*M,S-x*.25*r[(d*3+u)%14],Math.sin(h)*M]};for(let u=0;u<4;u++)for(let d=0;d<14;d++){let g=l(u,d),S=l(u,d+1),x=l(u+1,d),h=l(u+1,d+1);u%2?o.push(...g,...h,...x,...g,...S,...h):o.push(...g,...S,...x,...S,...h,...x)}let c=new It;c.setAttribute("position",new at(o,3)),c.computeVertexNormals(),mi.add(new Ze(c,Hn(2765398,{side:Bt,metalness:.5,roughness:.4,flatShading:!0})));let f=[],p=(u,d)=>new k(...l(u,d));for(let u=0;u<14;u+=2)f.push(new $n(new Hi(p(1,u),p(2,u+1)),1,.04,5));mi.add(new Ze(Ut(f),Yi(Xn,1.5)))}ks=new Ze(new bi(.955,1,72).rotateX(-Math.PI/2),Yi(16576010,1.6)),ks.material.transparent=!0,ks.position.y=-gh+.06,mi.add(ks);{tf=Yi(In,1.2),nf=Yi(Xn,1.2);let s=[[14.4,-1.4,.07],[18.4,-3.4,.09],[23.4,-5.6,.11]];for(let r of[0,1])for(let a of[0,1]){let o=[];for(let[c,f,p]of s)for(let u=0;u<8;u++){let d=(u+.5)*fr/8,g=Math.abs(d-Math.PI/2)<.8?1:0,S=Math.cos(d)<0?1:0;if(!(g!==r||S!==a)){let x=.1+.05*((u*3+(c|0))%3),h=f+.5*((u*5+(c|0))%3-1),M=(T,_)=>new k(Math.cos(T)*(c+_),h,Math.sin(T)*(c+_));o.push(new $n(new Hi(M(d-x,.9),M(d+x*.6,0)),1,p,5),new $n(new Hi(M(d+x*.6,0),M(d+x,1.1)),1,p,5))}}let l=new Ze(Ut(o),a?tf:nf);mi.add(l),r&&kp.push(l)}}Tn={t:{value:0},k:{value:1},c:{value:new me},tint:{value:new Oe(Xn)},far:{value:72},hz:{value:0}},da=new Ze(new Fn(190,32,20),new en({side:Ln,fog:!1,depthWrite:!1,uniforms:Tn,vertexShader:"varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying vec3 v; uniform float t, k, hz;
    float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
    float stars(vec2 q, float n, float cut){ q *= n; vec2 i = floor(q), f = fract(q) - .5; float a = h1(i); vec2 o = vec2(h1(i + 7.3), h1(i + 3.1)) * .7 - .35; float w = max(fwidth(q.y), .04), d = length(f - o); return step(cut, a) * smoothstep(w * (1. + 1.6 * h1(i + 1.7)), 0., d) * (.6 + .4 * sin(t * (1. + 3. * a) + a * 90.)); }
    void main(){ vec3 d = normalize(v); float h = d.y - hz; vec3 c = mix(vec3(.10,.035,.46), vec3(.004,.003,.022), smoothstep(0., .20, h)); c += vec3(.40,.10,.56) * exp(-abs(h) * 34.) * k + vec3(.9,.5,.9) * exp(-abs(h) * 260.); vec2 q = vec2(atan(d.x, -d.z) * 1.6, h * 2.); c += vec3(1.,.9,.95) * (stars(q, 16., .72) + .65 * stars(q + 4.7, 34., .7)) * smoothstep(.0, .06, h) * 1.4; gl_FragColor = vec4(c, 1.); }`})),da.renderOrder=-2,xn.add(da),Go=new Ze(new us(72,64).rotateX(-Math.PI/2).translate(0,xh,0),new en({fog:!1,uniforms:Tn,vertexShader:"varying vec3 w; void main(){ vec4 q = modelMatrix * vec4(position,1.); w = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }",fragmentShader:`varying vec3 w; uniform float t, k, far; uniform vec2 c; uniform vec3 tint;
    float ln(float x, float wd, float f){ float d = abs(fract(x - .5) - .5); return smoothstep(wd + f, wd, d) * min(1., .5 * (wd * 2. + f) / max(f, 1e-4)); }
    void main(){ vec2 p = w.xz / vec2(6., 6.), f = fwidth(p) * 1.2; float r = length(w.xz - c), fade = 1. - pow(clamp((r - 24.) / (far - 24.), 0., 1.), 1.8);
      vec2 d = abs(fract(p - .5) - .5); float a = ln(p.x, .012, f.x), b = ln(p.y, .007, f.y), ha = exp(-d.x * 13.), hb = exp(-d.y * 17.);
      float run = pow(max(0., 1. - fract(w.z / 90. + t * .16) * 1.0), 14.); // a pulse of light runs toward the horizon
      vec3 base = mix(vec3(.006,.004,.040), vec3(.030,.020,.26), .6 * (1. - d.x * 2.) * (1. - d.y)), pk = mix(vec3(1.,.30,.78), tint, .3);
      vec3 col = base + pk * (ha * .13 + hb * .05) * (.8 + 1.1 * run) + (mix(pk, vec3(1.), .3) * a * .85 + pk * b * .5) * (.75 + 1.1 * run) * k;
      col = mix(vec3(.40,.10,.56) * k + vec3(.10,.035,.46), col, clamp(fade, 0., 1.)); gl_FragColor = vec4(col, 1.); }`})),xn.add(Go);{let r=new It,a=new Float32Array(420*3),o=new Float32Array(420);for(let l=0;l<420;l++)a[l*3]=Math.random(),a[l*3+1]=Math.random(),a[l*3+2]=Math.random(),o[l]=Math.random();r.setAttribute("position",new an(a,3)),r.setAttribute("s",new an(o,1)),mh=new Ya(r,new en({transparent:!0,depthWrite:!1,blending:An,uniforms:{...Tn,px:{value:900}},vertexShader:`attribute float s; uniform float t, px; uniform vec2 c; varying float o; void main(){ vec3 b = vec3(80., 6.5, 80.), q = position * b; q.y = mod(q.y + t * (.15 + .35 * s), b.y); q.xz = mod(q.xz - c, b.xz) - b.xz * .5 + c; vec4 e = viewMatrix * vec4(q.x, ${xh.toFixed(1)} + q.y, q.z, 1.); o = (.35 + .65 * s) * sin(3.14159 * q.y / b.y) * (.65 + .35 * sin(t * (1. + 2. * s) + s * 50.)); gl_PointSize = clamp((.08 + .22 * s * s * s) * px / -e.z, 1.8, 11.); gl_Position = projectionMatrix * e; }`,fragmentShader:"varying float o; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1.,.82,.95) * o * (smoothstep(1., 0., d) + smoothstep(.45, .1, d)), 1.); }"})),mh.frustumCulled=!1,xn.add(mh)}vh=[0,1].map(s=>{let r=new st,a=es(512,288,()=>{}),o=new Ze(new Yt(7.6,4.28),new mt({map:a}));return cn(new wn(8.2,4.9,.5).translate(0,0,-.32),Hn(2765640,{metalness:.8}),r,!1),r.add(o),r.position.set(s?5.2:-5.2,1.5,-13.4),r.lookAt(s?1:-1,24,14),mi.add(r),a.userData={G0:r},a}),Bn=new fs(16773856,2.5),Bn.position.set(-7,17,7),Bn.castShadow=!0,Object.assign(Bn.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:4,far:40}),Bn.shadow.bias=-6e-4,Bn.shadow.normalBias=.03,xn.add(Bn,Bn.target),Bo=new ei(In,95,30),Ho=new ei(Xn,95,30),Bo.position.set(-11,6,-3),Ho.position.set(11,6,-3),Pp=new Rs(11122431,3810656,.9),ua=new ei(16769162,0,16),xn.add(Bo,Ho,Pp,ua);{let s=new It;s.setAttribute("position",new an(new Float32Array(rf*6),3)),s.setAttribute("color",new an(new Float32Array(rf*6),3)),pa=new qa(s,new Yr({vertexColors:!0,transparent:!0,blending:An,depthWrite:!1})),pa.frustumCulled=!1,xn.add(pa)}let e=new bi(.88,1,56).rotateX(-Math.PI/2);Gp=Array.from({length:8},()=>{let s=new Ze(e,ts(null,16777215));return s.visible=!1,xn.add(s),s});let t=es(128,128,s=>{let r=s.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,"rgba(6,5,10,.95)"),r.addColorStop(1,"rgba(6,5,10,0)"),s.fillStyle=r,s.fillRect(0,0,128,128),s.strokeStyle="#05060a",s.lineWidth=3;for(let a=0;a<9;a++){let o=a/9*fr,l=6;for(s.beginPath(),s.moveTo(64,64);l<56;)l+=14,o+=zp(-.25,.25),s.lineTo(64+Math.cos(o)*l,64+Math.sin(o)*l);s.stroke()}s.strokeStyle="rgba(255,160,60,.8)",s.lineWidth=3;for(let a of[54,66,76])s.beginPath(),s.moveTo(20,a),s.lineTo(108,a+4),s.stroke()}),i=new Yt(2,2).rotateX(-Math.PI/2);Vp=Array.from({length:24},()=>{let s=new Ze(i,new mt({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return s.visible=!1,xn.add(s),s}),_h=Ip({bowl:Ki,gridFloor:Lp,scene:xn,U:$t,paint:Hn,steel:sf,neon:Yi,inkMat:yh,inkOf:af,cvTex:es,add:ts,glowTex:qo,colOf:mr,once:qn,cel:pr,CYAN:In,PINK:Xn}),hi=null}function Hy(n,e,t){wi=n,Fo=e;let i=Math.min(t,[1,1.5,2][Gs]);zt.setPixelRatio(i),zt.setSize(n,e,!1),On.aspect=n/e,hi&&(hi.renderTarget1.dispose(),hi.renderTarget2.dispose(),hi.passes.forEach(r=>r.dispose&&r.dispose()));let s=[512,1024,1536][Gs];Bn.shadow.mapSize.x!==s&&(Bn.shadow.mapSize.set(s,s),Bn.shadow.map&&(Bn.shadow.map.dispose(),Bn.shadow.map=null)),hi=new la(zt,new gn(4,4,{type:Sn,samples:[0,2,4][Gs]})),hi.addPass(new ca(xn,On)),Qu=new Ds(new me(n,e),.3,.35,1.05),hi.addPass(Qu),hi.addPass(of()),Bs=new oa({uniforms:{tDiffuse:{value:null},inv:{value:0},sh:{value:0},dim:{value:0},foc:{value:new me(.5,.5)},asp:{value:1}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float inv, sh, dim, asp; uniform vec2 foc; varying vec2 u; void main(){ vec3 c = vec3(texture2D(tDiffuse, u + vec2(sh,0.)).r, texture2D(tDiffuse, u).g, texture2D(tDiffuse, u - vec2(sh,0.)).b); c = mix(c, 1. - c, inv); float d = length((u - foc) * vec2(1., asp)); c *= 1. - dim * smoothstep(.16, .42, d); gl_FragColor = vec4(c, 1.); }"}),hi.addPass(Bs),hi.setPixelRatio(i),hi.setSize(n,e),Qu.setSize(n*i/2,e*i/2),Bs.uniforms.asp.value=e/n}var ef="";function zy(n){let e=n.map(t=>t.name+t.score+(t.tag||"")+t.img.src.length).join("|");e!==ef&&(ef=e,n.forEach((t,i)=>{if(!t.img.complete||!t.img.naturalWidth){ef="";return}let s=vh[i].image.getContext("2d"),r=i?"#ff5c9a":"#35d6ff";s.setTransform(1,0,0,1,0,0),s.fillStyle="#0a0d1c",s.fillRect(0,0,512,288),s.fillStyle=r,s.globalAlpha=.3;for(let o=-200;o<512;o+=60)s.beginPath(),s.moveTo(o,288),s.lineTo(o+160,0),s.lineTo(o+190,0),s.lineTo(o+30,288),s.fill();s.globalAlpha=1,s.drawImage(t.img,i?226:10,6,276,276);let a=i?16:496;s.textAlign=i?"left":"right",s.lineJoin="round",s.strokeStyle="#05060a",s.lineWidth=12,s.font='italic 900 46px Rajdhani, "Arial Black", sans-serif',s.strokeText(t.tag||(i?"RIVAL":"YOU"),a,76),s.fillStyle=r,s.fillText(t.tag||(i?"RIVAL":"YOU"),a,76),s.lineWidth=20,s.font='italic 900 150px Rajdhani, "Arial Black", sans-serif',t.score!==""&&(s.strokeText(t.score,a,220),s.fillStyle="#fcee0a",s.fillText(t.score,a,220)),vh[i].needsUpdate=!0}))}function ky(n){if(ma)return;Qi=n.CX,ji=n.CY,(n.vw!==wi||n.vh!==Fo)&&Hy(n.vw,n.vh,n.dpr);let e=Math.min(.97,n.K),t=Math.sqrt(1-e*e),i=t/n.P/$t,s=n.zs*$t*i,r=(n.camx-Qi)/$t,a=(n.camy-ji)/$t,o=n.yaw||0;On.position.set(r+Math.sin(o)*t*i,e*i,a+Math.cos(o)*t*i),On.up.set(0,1,0),On.lookAt(r,0,a),On.fov=2*Math.atan(Fo/2/s)*180/Math.PI,On.near=Math.max(i*.25,i-33),On.far=i+260,On.updateProjectionMatrix();{let u=On.projectionMatrix.elements;u[8]=-(n.cx-wi/2)/(wi/2),u[9]=(n.cy-Fo/2)/(Fo/2),On.projectionMatrixInverse.copy(On.projectionMatrix).invert()}Ay(n),Oy(n);{let u=.9+n.cheer*1.6*(.6+.4*Math.sin(n.time*18));tf.color.set(In).multiplyScalar(u),nf.color.set(Xn).multiplyScalar(u)}let l=n.tr&&n.tr.road,c=l&&a>62;mi.visible=!c,c||zy(n.board),vh.forEach(u=>{u.userData.G0.visible=!n.noScreens});{let u=l?r:0,d=l?Math.round((a-4)*4)/4:0,g=l?17:12;da.position.copy(On.position),Tn.hz.value=-Math.sin(Math.atan2(On.position.y-xh,72+t*i)),Go.position.set(r,0,a),Bn.position.set(u-7,17,d+7),Bn.target.position.set(u,0,d),Bn.target.updateMatrixWorld();let S=Bn.shadow.camera;S.right!==g&&(S.left=S.bottom=-g,S.right=S.top=g,S.updateProjectionMatrix()),Tn.c.value.set(r,a),Tn.t.value=n.time%1e3,Tn.k.value=1+n.cheer*.9*(.6+.4*Math.sin(n.time*18)),Tn.tint.value.set(Fs[1]),mh.material.uniforms.px.value=s*Math.min(n.dpr,[1,1.5,2][Gs]),Bo.position.set(-11,6,d-3),Ho.position.set(11,6,d-3)}if(_h.frame(n),Ji&&n.gate){let u=n.gate;Ji.userData.y=ko(Ji.userData.y||0,u.open?-2.3:0,.18),Ji.position.y=Ji.userData.y,Ji.children.forEach((d,g)=>{d.material.emissive&&(d.material.emissiveIntensity=u.flash>0?2.2:(1-u.f)*.55*(.7+.3*Math.sin(n.time*8)),d.position.y=Math.sin(g*7+1)*(1-u.f)*.18,d.rotation.x=Math.sin(g*5)*(1-u.f)*.1)})}xn.fog.near=i+8,xn.fog.far=i+120,Os&&(Os.offset.x=-n.time*1.4);let f=.5+.5*Math.sin(n.time*4);for(let u of jn.children)u.userData.beam&&(u.material.opacity=.28+.25*f);ks.material.color.copy(mr(n.coreCol)).multiplyScalar(n.coreOn?2.6+f:1.1),n.hit?(ua.position.set((n.hit.x-Qi)/$t,2.6,(n.hit.y-ji)/$t),ua.intensity=Math.max(ua.intensity,75*n.hit.k)):ua.intensity*=Math.exp(-14*n.dt);let p=Bs.uniforms.dim;p.value=ko(p.value,n.focus?.72:0,1-Math.exp(-14*n.dt)),n.focus&&Bs.uniforms.foc.value.set(n.focus.x,1-n.focus.y),Bs.uniforms.inv.value=n.inv?1:0,Bs.uniforms.sh.value=n.rgb*.012,Bs.enabled=n.inv||n.rgb>0||p.value>.01,hi.render(n.dt)}function of(){let n=new hh;return n.material.fragmentShader=n.material.fragmentShader.replace(/\}\s*$/,"gl_FragColor.a = 1.; }"),n}function Wp(n,e){n.cg.visible=n.pg.visible=!e||e==="c",n.rg.visible=!e||e==="w",n.bg.visible=e!=="w";let t=e==="c"?1.5:e==="a"?1.7:1;n.root.scale.setScalar(t)}var dn=null;function Gy(n,e){if(ma||!n.length)return!1;let t=n.length;if(!dn){let s=new Fi;s.environment=xn.environment,s.environmentIntensity=.7;let r=new fs(16773856,2.4),a=new ei(In,30,20),o=new ei(Xn,30,20);r.position.set(-4,8,6),a.position.set(-5,2,1),o.position.set(5,2,1),s.add(r,a,o,new Rs(12635391,4862064,1));let l=new En(24,1,1,60);dn={sc:s,cam:l,m:new Map,w:0,h:0}}(wi!==-3||dn.w!==t*e||dn.h!==e)&&(wi=-3,dn.w=t*e,dn.h=e,zt.setPixelRatio(1),zt.setSize(dn.w,dn.h,!1));for(let s of dn.m.values())s.root.visible=!1;zt.setRenderTarget(null),zt.setClearColor(0,0),zt.setScissorTest(!1),zt.setViewport(0,0,dn.w,dn.h),zt.clear(),zt.setScissorTest(!0);let i=zt.autoClear;return zt.autoClear=!1,n.forEach((s,r)=>{let a=s.top.key+(s.mode||""),o=dn.m.get(a);if(!o){if(dn.m.size>9){let[l,c]=dn.m.entries().next().value;dn.sc.remove(c.root,c.trail),c.f.dispose(),c.trail.geometry.dispose(),dn.m.delete(l)}o=Vo(s.top,dn.sc),dn.m.set(a,o),o.pool.visible=o.blur.visible=o.trail.visible=o.shield.visible=!1,Wp(o,s.mode)}o.img!==s.top.img&&s.top.img.complete&&(o.img=o.f.image=s.top.img,o.f.needsUpdate=!0),o.root.visible=!0,o.root.rotation.y=-s.ang,dn.cam.position.set(0,10.6,9.4),dn.cam.lookAt(0,s.mode==="c"?1.7:.85,0),zt.setViewport(r*e,0,e,e),zt.setScissor(r*e,0,e,e),zt.clearDepth(),zt.render(dn.sc,dn.cam),o.root.visible=!1}),zt.autoClear=i,zt.setScissorTest(!1),zt.setClearColor(0,1),zt.setViewport(0,0,dn.w,dn.h),!0}function Xp(n){let e=fa([[0,-.8],[3.15,-.8],[3.15,-.5],[2.85,-.42],[2.85,-.12],[2.75,-.02],[0,-.02]],72);cn(e,Hn(3424362,{metalness:.35,roughness:.5}),n);for(let[t,i,s]of[[2.6,0,In],[2.9,-.27,Xn],[3.18,-.66,In]])n.add(new Ze(new Pn(t,.022,6,96).rotateX(Math.PI/2).translate(0,i,0),Yi(s,2.2)))}var Nt=null;function Vy(n){if(ma)return!1;let e=Math.min(n.dpr,2),t=Math.max(2,Math.round(n.w)),i=Math.max(2,Math.round(n.h));if(!Nt){let p=new Fi;p.environment=xn.environment,p.environmentIntensity=.6,p.background=new Oe(263694),Nt={sc:p,cam:new En(30,1,.5,60),key:"",w:0,h:0};let u=new fs(16773856,2.1),d=new ei(In,38,20),g=new ei(Xn,38,20);u.position.set(-4,8,5),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),Object.assign(u.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20}),u.shadow.bias=-6e-4,u.shadow.normalBias=.02,d.position.set(-5,2.4,-2),g.position.set(5,2.4,-2),p.add(u,d,g,new Rs(11122431,3810656,.8)),Xp(p);let S=new Ze(new Yt(13,13).rotateX(-Math.PI/2).translate(0,-.82,0),ts(qo(),4865279,.5));p.add(S)}let s=n.top,r=s.key+(n.mode||"");if(Nt.key!==r){Nt.t&&(Nt.sc.remove(Nt.t.root,Nt.t.trail),Nt.t.f.dispose(),Nt.t.trail.geometry.dispose());let p=Nt.t=Vo(s,Nt.sc);Nt.key=r,p.pool.visible=p.blur.visible=p.trail.visible=p.shield.visible=!1,Wp(p,n.mode)}let a=Nt.t;if(a.img!==s.img&&s.img.complete&&(a.img=a.f.image=s.img,a.f.needsUpdate=!0),Nt.w!==t||Nt.h!==i||Nt.pr!==e||wi!==-1){Nt.w=t,Nt.h=i,Nt.pr=e,wi=-1,zt.setPixelRatio(e),zt.setSize(t,i,!1),Nt.comp&&(Nt.comp.renderTarget1.dispose(),Nt.comp.renderTarget2.dispose(),Nt.comp.passes.forEach(u=>u.dispose&&u.dispose())),Nt.comp=new la(zt,new gn(4,4,{type:Sn,samples:4})),Nt.comp.addPass(new ca(Nt.sc,Nt.cam));let p=new Ds(new me(t,i),.3,.35,1.05);Nt.comp.addPass(p),Nt.comp.addPass(of()),Nt.comp.setPixelRatio(e),Nt.comp.setSize(t,i),p.setSize(t*e/2,i*e/2),Nt.cam.aspect=t/i}a.root.rotation.y=-n.ang,a.root.position.y=n.mode==="w"?.1+.08*Math.sin(n.time*2):0;let o=zs(n.tilt,.12,.985),l=12.8*Math.max(1,i/t>1.25?1.12:.8*i/t+.12)/n.zoom,c=l*(t<i?Math.max(1,i/t*.82):1),f=n.mode==="c"?1.5:.55;return Nt.cam.position.set(0,f+o*c,Math.sqrt(1-o*o)*c),Nt.cam.lookAt(0,f,0),Nt.cam.updateProjectionMatrix(),Nt.comp.render(.016),!0}function Wy(){let n=new st,e=4.5,t=3.1,i=(M,T,_)=>{let v=new Vn;return[[-M+_,-T],[M-_,-T],[M,-T+_],[M,T-_],[M-_,T],[-M+_,T],[-M,T-_],[-M,-T+_]].forEach(([b,m],E)=>v[E?"lineTo":"moveTo"](b,m)),v.closePath(),v},s=(M,T,_,v,b,m)=>new Jn(i(M/2-m,T/2-m,_),{depth:v-2*m,bevelEnabled:!0,bevelSize:m,bevelThickness:m,bevelSegments:1}).rotateX(-Math.PI/2).translate(0,b+m,0),r=(M,T,_,v,b,m)=>new wn(M,T,_).translate(v,b,m),a=Hn(8884902,{metalness:.35,roughness:.5}),o=Hn(2304828,{metalness:.7,roughness:.4}),l=Hn(9675965,{metalness:.75,roughness:.3}),c=qn("hzC",()=>{let M=es(64,64,T=>{T.fillStyle="#fcee0a",T.fillRect(0,0,64,64),T.fillStyle="#0b0b0f";for(let _=-1;_<3;_++)T.beginPath(),T.moveTo(_*32,64),T.lineTo(_*32+16,64),T.lineTo(_*32+80,0),T.lineTo(_*32+64,0),T.fill()});return M.wrapS=M.wrapT=Di,pr(new fn({map:M,metalness:.2,roughness:.45,emissive:16777215,emissiveMap:M,emissiveIntensity:.12}))}),f=new mt({color:In}),p=1.95;cn(s(e,t,.42,p,0,.09),a,n),n.add(new Ze(s(e+.02,t+.02,.42,.13,p-.03,.02),f));for(let M of[-1,1])cn(r(.62,1.35,.1,M*1.62,.95,t/2),c,n),cn(r(.1,1.3,1.5,M*e/2,.95,0),o,n),cn(new Pn(.34,.07,8,16,Math.PI).rotateZ(Math.PI).rotateY(Math.PI/2).translate(M*(e/2+.1),1.15,0),l,n);cn(r(2.2,.5,.1,0,.42,t/2),o,n),cn(new on(.36,.36,.1,6).rotateX(Math.PI/2).translate(0,1.02,t/2+.03),l,n);let u=new Ze(new Yt(e-.5,t-.5).rotateX(-Math.PI/2).translate(0,p+.11,0),f);n.add(u);let d=new st;d.position.set(0,p+.1,-t/2+.1),n.add(d);let g=new st;g.position.z=t/2-.1,d.add(g),cn(s(e,t,.42,.86,0,.2),a,g),cn(r(e-.9,.1,t-1,0,.87,0),o,g);for(let M of[-1,1])cn(r(.5,.1,t-1.1,M*1.72,.94,0),c,g);g.add(new Ze(Ut([r(2.5,.05,.07,0,.94,.8),r(2.5,.05,.07,0,.94,-.8),r(.07,.05,1.6,-1.25,.94,0),r(.07,.05,1.6,1.25,.94,0)]),f));let S=[-.95,0,.95].map(M=>{cn(r(.4,.42,.2,M,p-.35,t/2+.05),l,n);let T=new st;T.position.set(M,p-.25,t/2+.2),cn(r(.32,.92,.14,0,.4,0),l,T),cn(new on(.11,.11,.46,10).rotateZ(Math.PI/2),o,T),cn(r(.44,.16,.22,0,.84,0),o,T),n.add(T);let _=new Ze(new Yt(1.7,1.7),ts(qo(),In,0));return _.position.set(M,p+.05,t/2+.36),n.add(_),{g:T,f:_,k:0}}),x=new Ze(new on(4.6,1.5,9,24,1,!0).translate(0,p+4.5,0),ts(qn("beam",()=>es(8,64,M=>{let T=M.createLinearGradient(0,64,0,0);T.addColorStop(0,"rgba(255,255,255,.9)"),T.addColorStop(1,"rgba(255,255,255,0)"),M.fillStyle=T,M.fillRect(0,0,8,64)})),In,0));n.add(x);let h=new ei(In,0,14);return h.position.set(0,p+1.2,.3),n.add(h),{C:n,lid:d,cl:S,seam:f,beam:x,lp:h,col:new Oe(In),a:0}}var Me=null;function Xy(n){if(ma)return!1;let e=Math.round(n.w),t=Math.round(n.h),i=Math.min(n.dpr,[1,1.5,2][Gs]);if(!Me){let u=new Fi;u.environment=xn.environment,u.environmentIntensity=.6,Me={sc:u,cam:new En(30,1,1,400),key:"",w:0,h:0},Me.sky=new Ze(da.geometry,da.material),Me.sky.renderOrder=-2,Me.gr=new Ze(Go.geometry,Go.material),u.add(Me.sky,Me.gr);let d=new fs(16773856,2.2),g=new ei(In,45,22),S=new ei(Xn,45,22);d.position.set(-4,8,7),d.castShadow=!0,d.shadow.mapSize.set(1024,1024),Object.assign(d.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:22}),d.shadow.bias=-6e-4,d.shadow.normalBias=.02,g.position.set(-5,2.6,1),S.position.set(5,2.6,1),Me.la=g,Me.lb=S,u.add(d,g,S,new Rs(11122431,3810656,.8)),Me.pod=new st,u.add(Me.pod),Xp(Me.pod),Me.cr=Wy(),Me.pod.add(Me.cr.C),Me.ring=new Ze(new Pn(1,.03,6,72).rotateX(Math.PI/2),ts(null,16777215,0)),Me.ring.position.y=.06,u.add(Me.ring);let x=new Yt(5.7,5.7,24,1),h=x.attributes.position;for(let _=0;_<h.count;_++)h.setZ(_,h.getX(_)**2*.075);Me.hm=new en({transparent:!0,depthWrite:!1,side:Bt,uniforms:{map:{value:null},t:Tn.t,red:{value:0}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform sampler2D map; uniform float t, red; varying vec2 u;
      void main(){ vec2 q = abs(u - .5); float cut = max(max(q.x, q.y) - .5, (q.x + q.y - .93) * .7071), e = -cut; if (e < 0.) discard; vec3 c = texture2D(map, clamp((u - .5) * .97 + .5, 0., 1.)).rgb; float lum = dot(c, vec3(.3,.6,.1)); vec3 n = mix(vec3(.16,.62,1.), vec3(1.,.27,.74), u.x); n = mix(n, vec3(1.,.05,.12), red); c = mix(c, vec3(lum * 1.1, lum * .28, lum * .34), red * .6);
        float sw = fract(u.y * .8 - t * .12), scan = .93 + .07 * sin(u.y * 620.); c = c * scan + n * (smoothstep(.97, 1., sw) * .35 + smoothstep(.10, 0., e) * .22); float ln = smoothstep(.013, .007, e); c = mix(c, n * 2.2, ln); float a = mix(.95, 1., lum) * smoothstep(-.02, .20, u.y); gl_FragColor = vec4(c, max(a, ln * smoothstep(0., .1, u.y))); }`}),Me.holo=new Ze(x,Me.hm),Me.holo.position.set(0,3.95,-1.9),u.add(Me.holo);let M=Me.gw=new Ze(new Yt(11,11),ts(qo(),8011007,.5));M.position.set(0,3.9,-2.6),M.renderOrder=-1,u.add(M);let T=new It;T.setAttribute("position",new at([-.9,0,-1.3,.9,0,-1.3,-2.8,2.4,-1.75,2.8,2.4,-1.75],3)),T.setAttribute("color",new at([.25,.55,1,1,.35,.8,0,0,0,0,0,0],3)),T.setIndex([0,1,2,1,3,2]),Me.beam=new Ze(T,new mt({vertexColors:!0,transparent:!0,opacity:.6,depthWrite:!1,side:Bt,blending:An})),u.add(Me.beam)}{let u=n.duel,d=u?u.a.key+"|"+u.b.key:"";if(Me.pod.scale.set(u?1.62:1,1,u?1.25:1),u&&Me.dk!==d){for(let g of Me.d||[])Me.sc.remove(g.root,g.trail),g.f.dispose(),g.trail.geometry.dispose();Me.d=[u.a,u.b].map(g=>{let S=Vo(g,Me.sc);return S.trail.visible=S.shield.visible=!1,S}),Me.dk=d}Me.d&&Me.d.forEach((g,S)=>{if(g.root.visible=!!u,!u)return;let x=S?u.b:u.a;g.img!==x.img&&x.img.complete&&(g.img=g.f.image=x.img,g.f.needsUpdate=!0);let h=u.t%1.6/1.6,M=b=>1-(1-b)**3,T=h<.55?(1-M(h/.55))*3.1:h<.7?0:M((h-.7)/.3)*1.5,_=S?1:-1,v=h>.53&&h<.8?1-(h-.53)/.27:0;g.root.position.set(_*(2.05+T),.12+(v?Math.sin((1-v)*Math.PI)*.35:0),S?-.25:.25),g.root.rotation.y=-_*u.t*14,g.tilt.rotation.z=-_*.1-_*v*.28,g.pool.position.y=.02-g.root.position.y,g.blur.material.opacity=.2,S&&(Me.hitK=v)})}let s=n.top,r=n.crate,a=n.fit||{w:6.9,h:8.3,ty:2.85};if(Me.cr.C.visible=!!r,s&&Me.key!==s.key){Me.t&&(Me.sc.remove(Me.t.root,Me.t.trail),Me.t.f.dispose(),Me.t.trail.geometry.dispose());let u=Me.t=Vo(s,Me.sc);Me.key=s.key,u.trail.visible=u.shield.visible=!1,u.root.scale.setScalar(.86),u.root.position.z=.75}let o=Me.t;if(o&&(o.root.visible=!!s),s&&o.img!==s.img&&s.img.complete&&(o.img=o.f.image=s.img,o.f.needsUpdate=!0),n.face&&Me.src!==n.face&&n.face.complete&&n.face.naturalWidth){Me.src=n.face,Me.hm.uniforms.map.value&&Me.hm.uniforms.map.value.dispose();let u=new Mn(n.face);u.colorSpace=un,u.anisotropy=4,u.needsUpdate=!0,Me.hm.uniforms.map.value=u}Me.holo.visible=Me.gw.visible=Me.beam.visible=!!n.face&&!!Me.src;{let u=n.red?1:0;Me.hm.uniforms.red.value=u,Me.la.color.set(u?16722517:In),Me.lb.color.set(u?16722517:Xn),Me.la.intensity=Me.lb.intensity=r?16:45}if(Me.w!==e||Me.h!==t||Me.pr!==i||wi!==-2){Me.w=e,Me.h=t,Me.pr=i,wi=-2,zt.setPixelRatio(i),zt.setSize(e,t,!1),Me.comp&&(Me.comp.renderTarget1.dispose(),Me.comp.renderTarget2.dispose(),Me.comp.passes.forEach(d=>d.dispose&&d.dispose())),Me.comp=new la(zt,new gn(4,4,{type:Sn,samples:[0,2,4][Gs]})),Me.comp.addPass(new ca(Me.sc,Me.cam));let u=new Ds(new me(e,t),.3,.35,1.05);Me.comp.addPass(u),Me.comp.addPass(of()),Me.comp.setPixelRatio(i),Me.comp.setSize(e,t),u.setSize(e*i/2,t*i/2),Me.cam.aspect=e/t}let l=17,c=a.ty,f=Math.min(n.box.w/a.w,n.box.h/a.h)*(.82+.18*n.in),p=Me.cam;p.position.set(n.px*2.6,c+l*.22+n.py*1.4,l*.975),p.lookAt(0,c,0),p.fov=2*Math.atan(t/2/(f*l))*180/Math.PI,p.updateProjectionMatrix();{let u=p.projectionMatrix.elements;u[8]=-(n.box.x+n.box.w*(a.cx||.5)-e/2)/(e/2),u[9]=(n.box.y+n.box.h/2-t/2)/(t/2),p.projectionMatrixInverse.copy(p.projectionMatrix).invert()}if(Me.sky.position.copy(p.position),Me.gr.position.set(0,0,0),Tn.c.value.set(0,0),Tn.t.value=n.time%1e3,Tn.k.value=1+.8*(1-n.in),Tn.tint.value.set(n.red?16722517:Xn),Tn.hz.value=-Math.sin(Math.atan2(p.position.y-xh,72+l)),Me.pod.position.y=0,Me.ring.material.opacity=0,Me.ring.position.y=.06,n.duel&&Me.hitK>0&&(Me.ring.position.y=1.2,Me.ring.scale.setScalar(.4+(1-Me.hitK)*6),Me.ring.material.color.set(16774048),Me.ring.material.opacity=Me.hitK,Tn.k.value+=Me.hitK*.9),s){let u=n.fall?1:0,d=n.drop==null?1:zs(n.drop/.42,0,1),g=(1-d*d)*9,S=n.drop==null?1:zs((n.drop-.42)/.7,0,1);o.root.rotation.y=u?.5:-n.ang,o.tilt.rotation.z=u*.95,o.root.position.set(u*-.3,u?.9+g:.12+.09*Math.sin(n.time*1.8)+g,.75-.75*(n.face?0:1)),o.pool.position.y=.02-o.root.position.y,o.pool.visible=!u,o.blur.visible=!u,o.blur.material.opacity=.12,S>0&&S<1&&(Me.ring.scale.setScalar(1.5+S*5),Me.ring.material.color.set(n.red?16722517:16761072),Me.ring.material.opacity=(1-S)*.9)}if(r){let u=Me.cr,d=1-Math.exp(-14*n.dt),g=mr("rgb("+r.glow+")");u.col.lerp(g,1-Math.exp(-9*n.dt)),u.a+=(r.lid-u.a)*(r.lid<u.a?1:1-Math.exp(-11*n.dt)),u.lid.rotation.x=-u.a*1.95-(r.rattle?Math.random()*.06*r.rattle:0),u.cl.forEach((x,h)=>{let M=h<r.open?1:0;x.k=M?x.k+(M-x.k)*d:0,x.g.rotation.x=x.k*2.3,x.f.material.color.copy(u.col),x.f.material.opacity=x.k*(.65+.2*Math.sin(n.time*9+h))*(1-u.a)});let S=.5+.16*Math.sin(n.time*3)+r.open*.5+u.a*1.6;u.seam.color.copy(u.col).multiplyScalar(1+S),u.beam.material.color.copy(u.col),u.beam.material.opacity=Math.min(1,u.a*1.2)*.85,u.beam.visible=u.a>.02,u.lp.color.copy(u.col),u.lp.intensity=u.a*260+r.open*3,u.C.position.set(r.shake*(Math.random()-.5)*.5,r.y+(r.y>.01?0:.04+.04*Math.sin(n.time*2)),r.shake*(Math.random()-.5)*.3),u.C.rotation.set(r.shake*(Math.random()-.5)*.08,-.52+.1*Math.sin(n.time*.7)+r.y*.12,r.shake*(Math.random()-.5)*.08),Me.pod.position.y=-r.sink,Me.pod.visible=r.sink<13,Tn.tint.value.copy(u.col),Tn.k.value=1+u.a*.7+r.open*.08}else Me.pod.visible=!0;return Me.holo.position.y=3.95+.06*Math.sin(n.time*1.1+1),Me.beam.material.opacity=.5+.1*Math.sin(n.time*7),Me.comp.render(.016),!0}window.SPIN3D={init(n,e){try{By(n)}catch(t){return console.warn("3D off:",t.message),ma=!0,!1}return n.addEventListener("webglcontextlost",t=>{t.preventDefault(),ma=!0,e()}),!0},arena(n){Qi=n.CX,ji=n.CY,Fy(n)},view:Vy,stage:Xy,minis:Gy,track(n){_h.set(n)},frame:ky,quality(n){n!==Gs&&(Gs=n,wi=0)},warm(n){for(let e of n)zo("ring",e.w),zo("crown",e.c)},part:zo,dbg:()=>({trk:_h,THREE:{Scene:Fi,PerspectiveCamera:En,DirectionalLight:fs},scene:xn,cam:On,renderer:zt,tops:Zi,bowl:Ki,U:$t})};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
