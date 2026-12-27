(()=>{var Du=0,El=1,Nu=2;var xs=1,Uu=2,or=3,Gn=0,Qt=1,Lt=2,si=0,as=1,ca=2,Cl=3,Rl=4,Fu=5;var Bi=100,Ou=101,Bu=102,zu=103,ku=104,Vu=200,Gu=201,Hu=202,Wu=203,eo=204,to=205,Xu=206,qu=207,Yu=208,Ku=209,Zu=210,Ju=211,$u=212,ju=213,Qu=214,no=0,io=1,so=2,os=3,ro=4,ao=5,oo=6,co=7,Ro=0,ef=1,tf=2,Hn=0,Il=1,Pl=2,Ll=3,Dl=4,Nl=5,Ul=6,la=7,pl="attached",nf="detached",Fl=300,qi=301,_s=302,Io=303,Po=304,ha=306,Sn=1e3,Rn=1001,Zs=1002,Nt=1003,Lo=1004;var vs=1005;var Ut=1006,cr=1007;var Wn=1008;var gn=1009,Ol=1010,Bl=1011,lr=1012,Do=1013,Xn=1014,An=1015,ri=1016,No=1017,Uo=1018,hr=1020,zl=35902,kl=35899,Vl=1021,Gl=1022,En=1023,jn=1026,Yi=1027,Fo=1028,Oo=1029,ys=1030,Bo=1031;var zo=1033,ua=33776,fa=33777,da=33778,pa=33779,ko=35840,Vo=35841,Go=35842,Ho=35843,Wo=36196,Xo=37492,qo=37496,Yo=37488,Ko=37489,Zo=37490,Jo=37491,$o=37808,jo=37809,Qo=37810,ec=37811,tc=37812,nc=37813,ic=37814,sc=37815,rc=37816,ac=37817,oc=37818,cc=37819,lc=37820,hc=37821,uc=36492,fc=36494,dc=36495,pc=36283,mc=36284,gc=36285,xc=36286;var cs=2300,ls=2301,Qa=2302,ml=2303,gl=2400,xl=2401,_l=2402,sf=2500;var Hl=0,ma=1,ur=2,rf=3200;var _c=0,af=1,Ti="",Rt="srgb",Zt="srgb-linear",Dr="linear",_t="srgb";var rs=7680;var vl=519,of=512,cf=513,lf=514,vc=515,hf=516,uf=517,yc=518,ff=519,lo=35044;var Wl="300 es",kn=2e3,Js=2001;function Cd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Rd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function $s(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function df(){let s=$s("canvas");return s.style.display="block",s}var Yh={},js=null;function Nr(...s){let e="THREE."+s.shift();js?js("log",e,...s):console.log(e,...s)}function pf(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ve(...s){s=pf(s);let e="THREE."+s.shift();if(js)js("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function qe(...s){s=pf(s);let e="THREE."+s.shift();if(js)js("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Ur(...s){let e=s.join(" ");e in Yh||(Yh[e]=!0,Ve(...s))}function mf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var gf={[no]:io,[so]:oo,[ro]:co,[os]:ao,[io]:no,[oo]:so,[co]:ro,[ao]:os},_i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kh=1234567,Pr=Math.PI/180,hs=180/Math.PI;function Vn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[s&255]+tn[s>>8&255]+tn[s>>16&255]+tn[s>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function lt(s,e,t){return Math.max(e,Math.min(t,s))}function Xl(s,e){return(s%e+e)%e}function Id(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Pd(s,e,t){return s!==e?(t-s)/(e-s):0}function Lr(s,e,t){return(1-t)*s+t*e}function Ld(s,e,t,n){return Lr(s,e,1-Math.exp(-t*n))}function Dd(s,e=1){return e-Math.abs(Xl(s,e*2)-e)}function Nd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Ud(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Fd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Od(s,e){return s+Math.random()*(e-s)}function Bd(s){return s*(.5-Math.random())}function zd(s){s!==void 0&&(Kh=s);let e=Kh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kd(s){return s*Pr}function Vd(s){return s*hs}function Gd(s){return(s&s-1)===0&&s!==0}function Hd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Wd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Xd(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),f=r((e-n)/2),h=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*u,l*f,l*h,o*c);break;case"YZY":s.set(l*h,o*u,l*f,o*c);break;case"ZXZ":s.set(l*f,l*h,o*u,o*c);break;case"XZX":s.set(o*u,l*g,l*d,o*c);break;case"YXY":s.set(l*d,o*u,l*g,o*c);break;case"ZYZ":s.set(l*g,l*d,o*u,o*c);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function zn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function yt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var zt={DEG2RAD:Pr,RAD2DEG:hs,generateUUID:Vn,clamp:lt,euclideanModulo:Xl,mapLinear:Id,inverseLerp:Pd,lerp:Lr,damp:Ld,pingpong:Dd,smoothstep:Nd,smootherstep:Ud,randInt:Fd,randFloat:Od,randFloatSpread:Bd,seededRandom:zd,degToRad:kd,radToDeg:Vd,isPowerOfTwo:Gd,ceilPowerOfTwo:Hd,floorPowerOfTwo:Wd,setQuaternionFromProperEuler:Xd,normalize:yt,denormalize:zn},We=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},un=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],f=n[i+3],h=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(f!==_||l!==h||c!==d||u!==g){let m=l*h+c*d+u*g+f*_;m<0&&(h=-h,d=-d,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let x=Math.acos(m),v=Math.sin(x);p=Math.sin(p*x)/v,o=Math.sin(o*x)/v,l=l*p+h*o,c=c*p+d*o,u=u*p+g*o,f=f*p+_*o}else{l=l*p+h*o,c=c*p+d*o,u=u*p+g*o,f=f*p+_*o;let x=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=x,c*=x,u*=x,f*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],f=r[a],h=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+u*f+l*d-c*h,e[t+1]=l*g+u*h+c*f-o*d,e[t+2]=c*g+u*d+o*h-l*f,e[t+3]=u*g-o*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),f=o(r/2),h=l(n/2),d=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"YZX":this._x=h*u*f+c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f-h*d*g;break;case"XZY":this._x=h*u*f-c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f+h*d*g;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-r*i),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=i+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vc.copy(this).projectOnVector(e),this.sub(Vc)}reflect(e){return this.sub(Vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vc=new V,Zh=new un,it=class s{constructor(e,t,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],g=n[8],_=i[0],m=i[3],p=i[6],x=i[1],v=i[4],M=i[7],w=i[2],T=i[5],R=i[8];return r[0]=a*_+o*x+l*w,r[3]=a*m+o*v+l*T,r[6]=a*p+o*M+l*R,r[1]=c*_+u*x+f*w,r[4]=c*m+u*v+f*T,r[7]=c*p+u*M+f*R,r[2]=h*_+d*x+g*w,r[5]=h*m+d*v+g*T,r[8]=h*p+d*M+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,g=t*f+n*h+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=f*_,e[1]=(i*c-u*n)*_,e[2]=(o*n-i*a)*_,e[3]=h*_,e[4]=(u*t-i*l)*_,e[5]=(i*r-o*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Gc.makeScale(e,t)),this}rotate(e){return this.premultiply(Gc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gc=new it,Jh=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$h=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qd(){let s={enabled:!0,workingColorSpace:Zt,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(i.r=xi(i.r),i.g=xi(i.g),i.b=xi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(i.r=Ks(i.r),i.g=Ks(i.g),i.b=Ks(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ti?Dr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ur("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ur("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Zt]:{primaries:e,whitePoint:n,transfer:Dr,toXYZ:Jh,fromXYZ:$h,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:Jh,fromXYZ:$h,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),s}var ct=qd();function xi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ks(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Is,ho=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Is===void 0&&(Is=$s("canvas")),Is.width=e.width,Is.height=e.height;let i=Is.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$s("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=xi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xi(t[n]/255)*255):t[n]=xi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yd=0,Qs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Vn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Hc(i[a].image)):r.push(Hc(i[a]))}else r=Hc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Hc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ho.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var Kd=0,Wc=new V,kt=class s extends _i{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Rn,i=Rn,r=Ut,a=Wn,o=En,l=gn,c=s.DEFAULT_ANISOTROPY,u=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Vn(),this.name="",this.source=new Qs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wc).x}get height(){return this.source.getSize(Wc).y}get depth(){return this.source.getSize(Wc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sn:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case Zs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sn:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case Zs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=Fl;kt.DEFAULT_ANISOTROPY=1;var At=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,M=(d+1)/2,w=(p+1)/2,T=(u+h)/4,R=(f+_)/4,y=(g+m)/4;return v>M&&v>w?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=T/n,r=R/n):M>w?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=T/i,r=y/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=R/r,i=y/r),this.set(n,i,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(f-_)/x,this.z=(h-u)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uo=class extends _i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let i={width:e,height:t,depth:n.depth},r=new kt(i),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Qs(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends uo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fr=class extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fo=class extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tt=class s{constructor(e,t,n,i,r,a,o,l,c,u,f,h,d,g,_,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,u,f,h,d,g,_,m)}set(e,t,n,i,r,a,o,l,c,u,f,h,d,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Ps.setFromMatrixColumn(e,0).length(),r=1/Ps.setFromMatrixColumn(e,1).length(),a=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,d=a*f,g=o*u,_=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,g=c*u,_=c*f;t[0]=h+_*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-g,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,g=c*u,_=c*f;t[0]=h-_*o,t[4]=-a*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,d=a*f,g=o*u,_=o*f;t[0]=l*u,t[4]=g*c-d,t[8]=h*c+_,t[1]=l*f,t[5]=_*c+h,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,d=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-h*f,t[8]=g*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*f+g,t[10]=h-_*f}else if(e.order==="XZY"){let h=a*l,d=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+_,t[5]=a*u,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*u,t[10]=_*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zd,e,Jd)}lookAt(e,t,n){let i=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Li.crossVectors(n,Mn),Li.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Li.crossVectors(n,Mn)),Li.normalize(),Ta.crossVectors(Mn,Li),i[0]=Li.x,i[4]=Ta.x,i[8]=Mn.x,i[1]=Li.y,i[5]=Ta.y,i[9]=Mn.y,i[2]=Li.z,i[6]=Ta.z,i[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],v=n[7],M=n[11],w=n[15],T=i[0],R=i[4],y=i[8],b=i[12],I=i[1],A=i[5],N=i[9],B=i[13],L=i[2],U=i[6],F=i[10],D=i[14],H=i[3],C=i[7],W=i[11],$=i[15];return r[0]=a*T+o*I+l*L+c*H,r[4]=a*R+o*A+l*U+c*C,r[8]=a*y+o*N+l*F+c*W,r[12]=a*b+o*B+l*D+c*$,r[1]=u*T+f*I+h*L+d*H,r[5]=u*R+f*A+h*U+d*C,r[9]=u*y+f*N+h*F+d*W,r[13]=u*b+f*B+h*D+d*$,r[2]=g*T+_*I+m*L+p*H,r[6]=g*R+_*A+m*U+p*C,r[10]=g*y+_*N+m*F+p*W,r[14]=g*b+_*B+m*D+p*$,r[3]=x*T+v*I+M*L+w*H,r[7]=x*R+v*A+M*U+w*C,r[11]=x*y+v*N+M*F+w*W,r[15]=x*b+v*B+M*D+w*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15],x=l*d-c*h,v=o*d-c*f,M=o*h-l*f,w=a*d-c*u,T=a*h-l*u,R=a*f-o*u;return t*(_*x-m*v+p*M)-n*(g*x-m*w+p*T)+i*(g*v-_*w+p*R)-r*(g*M-_*T+m*R)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],x=t*o-n*a,v=t*l-i*a,M=t*c-r*a,w=n*l-i*o,T=n*c-r*o,R=i*c-r*l,y=u*_-f*g,b=u*m-h*g,I=u*p-d*g,A=f*m-h*_,N=f*p-d*_,B=h*p-d*m,L=x*B-v*N+M*A+w*I-T*b+R*y;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return e[0]=(o*B-l*N+c*A)*U,e[1]=(i*N-n*B-r*A)*U,e[2]=(_*R-m*T+p*w)*U,e[3]=(h*T-f*R-d*w)*U,e[4]=(l*I-a*B-c*b)*U,e[5]=(t*B-i*I+r*b)*U,e[6]=(m*M-g*R-p*v)*U,e[7]=(u*R-h*M+d*v)*U,e[8]=(a*N-o*I+c*y)*U,e[9]=(n*I-t*N-r*y)*U,e[10]=(g*T-_*M+p*x)*U,e[11]=(f*M-u*T-d*x)*U,e[12]=(o*b-a*A-l*y)*U,e[13]=(t*A-n*b+i*y)*U,e[14]=(_*v-g*w-m*x)*U,e[15]=(u*w-f*v+h*x)*U,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,g=r*f,_=a*u,m=a*f,p=o*f,x=l*c,v=l*u,M=l*f,w=n.x,T=n.y,R=n.z;return i[0]=(1-(_+p))*w,i[1]=(d+M)*w,i[2]=(g-v)*w,i[3]=0,i[4]=(d-M)*T,i[5]=(1-(h+p))*T,i[6]=(m+x)*T,i[7]=0,i[8]=(g+v)*R,i[9]=(m-x)*R,i[10]=(1-(h+_))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ps.set(i[0],i[1],i[2]).length(),o=Ps.set(i[4],i[5],i[6]).length(),l=Ps.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Fn.copy(this);let c=1/a,u=1/o,f=1/l;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=u,Fn.elements[5]*=u,Fn.elements[6]*=u,Fn.elements[8]*=f,Fn.elements[9]*=f,Fn.elements[10]*=f,t.setFromRotationMatrix(Fn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=kn,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===kn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Js)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=kn,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-i),h=-(t+e)/(t-e),d=-(n+i)/(n-i),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===kn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Js)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ps=new V,Fn=new tt,Zd=new V(0,0,0),Jd=new V(1,1,1),Li=new V,Ta=new V,Mn=new V,jh=new tt,Qh=new un,In=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],f=i[2],h=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return jh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qh.setFromEuler(this),this.setFromQuaternion(Qh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$d=0,eu=new V,Ls=new un,hi=new tt,wa=new V,Mr=new V,jd=new V,Qd=new un,tu=new V(1,0,0),nu=new V(0,1,0),iu=new V(0,0,1),su={type:"added"},ep={type:"removed"},Ds={type:"childadded",child:null},Xc={type:"childremoved",child:null},xt=class s extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new V,t=new In,n=new un,i=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new tt},normalMatrix:{value:new it}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(tu,e)}rotateY(e){return this.rotateOnAxis(nu,e)}rotateZ(e){return this.rotateOnAxis(iu,e)}translateOnAxis(e,t){return eu.copy(e).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tu,e)}translateY(e){return this.translateOnAxis(nu,e)}translateZ(e){return this.translateOnAxis(iu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wa.copy(e):wa.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Mr,wa,this.up):hi.lookAt(wa,Mr,this.up),this.quaternion.setFromRotationMatrix(hi),i&&(hi.extractRotation(i.matrixWorld),Ls.setFromRotationMatrix(hi),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(su),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ep),Xc.child=e,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(su),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,e,jd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,Qd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};xt.DEFAULT_UP=new V(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mt=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},tp={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Aa={h:0,s:0,l:0};function qc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Se=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ct.workingColorSpace){if(e=Xl(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=qc(a,r,e+1/3),this.g=qc(a,r,e),this.b=qc(a,r,e-1/3)}return ct.colorSpaceToWorking(this,i),this}setStyle(e,t=Rt){function n(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let n=xf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return ct.workingToColorSpace(nn.copy(this),e),Math.round(lt(nn.r*255,0,255))*65536+Math.round(lt(nn.g*255,0,255))*256+Math.round(lt(nn.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(nn.copy(this),t);let n=nn.r,i=nn.g,r=nn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=Rt){ct.workingToColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,i=nn.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(Aa);let n=Lr(Di.h,Aa.h,t),i=Lr(Di.s,Aa.s,t),r=Lr(Di.l,Aa.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Se;Se.NAMES=xf;var Or=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Se(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Br=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},On=new V,ui=new V,Yc=new V,fi=new V,Ns=new V,Us=new V,ru=new V,Kc=new V,Zc=new V,Jc=new V,$c=new At,jc=new At,Qc=new At,gi=class s{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),On.subVectors(e,t),i.cross(On);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){On.subVectors(i,t),ui.subVectors(n,t),Yc.subVectors(e,t);let a=On.dot(On),o=On.dot(ui),l=On.dot(Yc),c=ui.dot(ui),u=ui.dot(Yc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(a,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return $c.setScalar(0),jc.setScalar(0),Qc.setScalar(0),$c.fromBufferAttribute(e,t),jc.fromBufferAttribute(e,n),Qc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector($c,r.x),a.addScaledVector(jc,r.y),a.addScaledVector(Qc,r.z),a}static isFrontFacing(e,t,n,i){return On.subVectors(n,t),ui.subVectors(e,t),On.cross(ui).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),On.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Ns.subVectors(i,n),Us.subVectors(r,n),Kc.subVectors(e,n);let l=Ns.dot(Kc),c=Us.dot(Kc);if(l<=0&&c<=0)return t.copy(n);Zc.subVectors(e,i);let u=Ns.dot(Zc),f=Us.dot(Zc);if(u>=0&&f<=u)return t.copy(i);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Ns,a);Jc.subVectors(e,r);let d=Ns.dot(Jc),g=Us.dot(Jc);if(g>=0&&d<=g)return t.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Us,o);let m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return ru.subVectors(r,i),o=(f-u)/(f-u+(d-g)),t.copy(i).addScaledVector(ru,o);let p=1/(m+_+h);return a=_*p,o=h*p,t.copy(n).addScaledVector(Ns,a).addScaledVector(Us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ea.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ea.copy(n.boundingBox)),Ea.applyMatrix4(e.matrixWorld),this.union(Ea)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(br),Ca.subVectors(this.max,br),Fs.subVectors(e.a,br),Os.subVectors(e.b,br),Bs.subVectors(e.c,br),Ni.subVectors(Os,Fs),Ui.subVectors(Bs,Os),ts.subVectors(Fs,Bs);let t=[0,-Ni.z,Ni.y,0,-Ui.z,Ui.y,0,-ts.z,ts.y,Ni.z,0,-Ni.x,Ui.z,0,-Ui.x,ts.z,0,-ts.x,-Ni.y,Ni.x,0,-Ui.y,Ui.x,0,-ts.y,ts.x,0];return!el(t,Fs,Os,Bs,Ca)||(t=[1,0,0,0,1,0,0,0,1],!el(t,Fs,Os,Bs,Ca))?!1:(Ra.crossVectors(Ni,Ui),t=[Ra.x,Ra.y,Ra.z],el(t,Fs,Os,Bs,Ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},di=[new V,new V,new V,new V,new V,new V,new V,new V],Bn=new V,Ea=new fn,Fs=new V,Os=new V,Bs=new V,Ni=new V,Ui=new V,ts=new V,br=new V,Ca=new V,Ra=new V,ns=new V;function el(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ns.fromArray(s,r);let o=i.x*Math.abs(ns.x)+i.y*Math.abs(ns.y)+i.z*Math.abs(ns.z),l=e.dot(ns),c=t.dot(ns),u=n.dot(ns);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ot=new V,Ia=new We,np=0,Et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:np++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lo,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ia.fromBufferAttribute(this,t),Ia.applyMatrix3(e),this.setXY(t,Ia.x,Ia.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lo&&(e.usage=this.usage),e}};var zr=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var kr=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},ip=new fn,Sr=new V,tl=new V,dn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ip.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sr.subVectors(e,this.center);let t=Sr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Sr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sr.copy(e.center).add(tl)),this.expandByPoint(Sr.copy(e.center).sub(tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sp=0,Cn=new tt,nl=new xt,zs=new V,bn=new fn,Tr=new fn,Xt=new V,pt=class s extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cd(e)?kr:zr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return nl.lookAt(e),nl.updateMatrix(),this.applyMatrix4(nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Tr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(bn.min,Tr.min),bn.expandByPoint(Xt),Xt.addVectors(bn.max,Tr.max),bn.expandByPoint(Xt)):(bn.expandByPoint(Tr.min),bn.expandByPoint(Tr.max))}bn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Xt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Xt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Xt.fromBufferAttribute(o,c),l&&(zs.fromBufferAttribute(e,c),Xt.add(zs)),i=Math.max(i,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let y=0;y<n.count;y++)o[y]=new V,l[y]=new V;let c=new V,u=new V,f=new V,h=new We,d=new We,g=new We,_=new V,m=new V;function p(y,b,I){c.fromBufferAttribute(n,y),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,I),h.fromBufferAttribute(r,y),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,I),u.sub(c),f.sub(c),d.sub(h),g.sub(h);let A=1/(d.x*g.y-g.x*d.y);isFinite(A)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(A),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(A),o[y].add(_),o[b].add(_),o[I].add(_),l[y].add(m),l[b].add(m),l[I].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let y=0,b=x.length;y<b;++y){let I=x[y],A=I.start,N=I.count;for(let B=A,L=A+N;B<L;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let v=new V,M=new V,w=new V,T=new V;function R(y){w.fromBufferAttribute(i,y),T.copy(w);let b=o[y];v.copy(b),v.sub(w.multiplyScalar(w.dot(b))).normalize(),M.crossVectors(T,b);let A=M.dot(l[y])<0?-1:1;a.setXYZW(y,v.x,v.y,v.z,A)}for(let y=0,b=x.length;y<b;++y){let I=x[y],A=I.start,N=I.count;for(let B=A,L=A+N;B<L;B+=3)R(e.getX(B+0)),R(e.getX(B+1)),R(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let i=new V,r=new V,a=new V,o=new V,l=new V,c=new V,u=new V,f=new V;if(e)for(let h=0,d=e.count;h<d;h+=3){let g=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),f.subVectors(i,r),u.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(i,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*u;for(let p=0;p<u;p++)h[g++]=c[d++]}return new Et(h,u,f)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},us=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lo,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hn=new V,zi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=zn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Nr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Nr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},rp=0,sn=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Vn(),this.name="",this.type="Material",this.blending=as,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eo,this.blendDst=to,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==eo&&(n.blendSrc=this.blendSrc),this.blendDst!==to&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},nr=class extends sn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ks,wr=new V,Vs=new V,Gs=new V,Hs=new We,Ar=new We,_f=new tt,Pa=new V,Er=new V,La=new V,au=new We,il=new We,ou=new We,Vr=class extends xt{constructor(e=new nr){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new us(t,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new zi(n,3,0,!1)),ks.setAttribute("uv",new zi(n,2,3,!1))}this.geometry=ks,this.material=e,this.center=new We(.5,.5),this.count=1}raycast(e,t){e.camera===null&&qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vs.setFromMatrixScale(this.matrixWorld),_f.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Gs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vs.multiplyScalar(-Gs.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Da(Pa.set(-.5,-.5,0),Gs,a,Vs,i,r),Da(Er.set(.5,-.5,0),Gs,a,Vs,i,r),Da(La.set(.5,.5,0),Gs,a,Vs,i,r),au.set(0,0),il.set(1,0),ou.set(1,1);let o=e.ray.intersectTriangle(Pa,Er,La,!1,wr);if(o===null&&(Da(Er.set(-.5,.5,0),Gs,a,Vs,i,r),il.set(0,1),o=e.ray.intersectTriangle(Pa,La,Er,!1,wr),o===null))return;let l=e.ray.origin.distanceTo(wr);l<e.near||l>e.far||t.push({distance:l,point:wr.clone(),uv:gi.getInterpolation(wr,Pa,Er,La,au,il,ou,new We),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Da(s,e,t,n,i,r){Hs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Ar.x=r*Hs.x-i*Hs.y,Ar.y=i*Hs.x+r*Hs.y):Ar.copy(Hs),s.copy(e),s.x+=Ar.x,s.y+=Ar.y,s.applyMatrix4(_f)}var pi=new V,sl=new V,Na=new V,Fi=new V,rl=new V,Ua=new V,al=new V,ki=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){sl.copy(e).add(t).multiplyScalar(.5),Na.copy(t).sub(e).normalize(),Fi.copy(this.origin).sub(sl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Na),o=Fi.dot(this.direction),l=-Fi.dot(Na),c=Fi.lengthSq(),u=Math.abs(1-a*a),f,h,d,g;if(u>0)if(f=a*l-o,h=a*o-l,g=r*u,f>=0)if(h>=-g)if(h<=g){let _=1/u;f*=_,h*=_,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(sl).addScaledVector(Na,h),d}intersectSphere(e,t){pi.subVectors(e.center,this.origin);let n=pi.dot(this.direction),i=pi.dot(pi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,i,r){rl.subVectors(t,e),Ua.subVectors(n,e),al.crossVectors(rl,Ua);let a=this.direction.dot(al),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fi.subVectors(this.origin,e);let l=o*this.direction.dot(Ua.crossVectors(Fi,Ua));if(l<0)return null;let c=o*this.direction.dot(rl.cross(Fi));if(c<0||l+c>a)return null;let u=-o*Fi.dot(al);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class extends sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cu=new tt,is=new ki,Fa=new dn,lu=new V,Oa=new V,Ba=new V,za=new V,ol=new V,ka=new V,hu=new V,Va=new V,ht=class extends xt{constructor(e=new pt,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){ka.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(ol.fromBufferAttribute(f,e),a?ka.addScaledVector(ol,u):ka.addScaledVector(ol.sub(t),u))}t.add(ka)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(r),is.copy(e.ray).recast(e.near),!(Fa.containsPoint(is.origin)===!1&&(is.intersectSphere(Fa,lu)===null||is.origin.distanceToSquared(lu)>(e.far-e.near)**2))&&(cu.copy(r).invert(),is.copy(e.ray).applyMatrix4(cu),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),v=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=x,w=v;M<w;M+=3){let T=o.getX(M),R=o.getX(M+1),y=o.getX(M+2);i=Ga(this,p,e,n,c,u,f,T,R,y),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let x=o.getX(m),v=o.getX(m+1),M=o.getX(m+2);i=Ga(this,a,e,n,c,u,f,x,v,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=x,w=v;M<w;M+=3){let T=M,R=M+1,y=M+2;i=Ga(this,p,e,n,c,u,f,T,R,y),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let x=m,v=m+1,M=m+2;i=Ga(this,a,e,n,c,u,f,x,v,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function ap(s,e,t,n,i,r,a,o){let l;if(e.side===Qt?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Gn,o),l===null)return null;Va.copy(o),Va.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Va);return c<t.near||c>t.far?null:{distance:c,point:Va.clone(),object:s}}function Ga(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Oa),s.getVertexPosition(l,Ba),s.getVertexPosition(c,za);let u=ap(s,e,t,n,Oa,Ba,za,hu);if(u){let f=new V;gi.getBarycoord(hu,Oa,Ba,za,f),i&&(u.uv=gi.getInterpolatedAttribute(i,o,l,c,f,new We)),r&&(u.uv1=gi.getInterpolatedAttribute(r,o,l,c,f,new We)),a&&(u.normal=gi.getInterpolatedAttribute(a,o,l,c,f,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new V,materialIndex:0};gi.getNormal(Oa,Ba,za,h.normal),u.face=h,u.barycoord=f}return u}var uu=new V,fu=new At,du=new At,op=new V,pu=new tt,Ha=new V,cl=new dn,mu=new tt,ll=new ki,Gr=class extends ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=pl,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new fn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ha),this.boundingBox.expandByPoint(Ha)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ha),this.boundingSphere.expandByPoint(Ha)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cl.copy(this.boundingSphere),cl.applyMatrix4(i),e.ray.intersectsSphere(cl)!==!1&&(mu.copy(i).invert(),ll.copy(e.ray).applyMatrix4(mu),!(this.boundingBox!==null&&ll.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ll)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new At,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===pl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ve("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;fu.fromBufferAttribute(i.attributes.skinIndex,e),du.fromBufferAttribute(i.attributes.skinWeight,e),uu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=du.getComponent(r);if(a!==0){let o=fu.getComponent(r);pu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(op.copy(uu).applyMatrix4(pu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},ir=class extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vi=class extends kt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Nt,u=Nt,f,h){super(null,a,o,l,c,u,i,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gu=new tt,cp=new tt,Hr=class s{constructor(e=[],t=[]){this.uuid=Vn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ve("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new tt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:cp;gu.multiplyMatrices(o,t[r]),gu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Vi(t,e,e,En,An);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ve("Skeleton: No bone found with UUID:",r),a=new ir),this.bones.push(a),this.boneInverses.push(new tt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Gi=class extends Et{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ws=new tt,xu=new tt,Wa=[],_u=new fn,lp=new tt,Cr=new ht,Rr=new dn,Jt=class extends ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gi(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,lp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),_u.copy(e.boundingBox).applyMatrix4(Ws),this.boundingBox.union(_u)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),Rr.copy(e.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),e.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ws),xu.multiplyMatrices(n,Ws),Cr.matrixWorld=xu,Cr.raycast(e,Wa);for(let a=0,o=Wa.length;a<o;a++){let l=Wa[a];l.instanceId=r,l.object=this,t.push(l)}Wa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vi(new Float32Array(i*this.count),i,this.count,Fo,An));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hl=new V,hp=new V,up=new it,Jn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=hl.subVectors(n,t).cross(hp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(hl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||up.getNormalMatrix(e),i=this.coplanarPoint(hl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new dn,fp=new We(.5,.5),Xa=new V,sr=class{constructor(e=new Jn,t=new Jn,n=new Jn,i=new Jn,r=new Jn,a=new Jn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],x=r[12],v=r[13],M=r[14],w=r[15];if(i[0].setComponents(c-a,d-u,p-g,w-x).normalize(),i[1].setComponents(c+a,d+u,p+g,w+x).normalize(),i[2].setComponents(c+o,d+f,p+_,w+v).normalize(),i[3].setComponents(c-o,d-f,p-_,w-v).normalize(),n)i[4].setComponents(l,h,m,M).normalize(),i[5].setComponents(c-l,d-h,p-m,w-M).normalize();else if(i[4].setComponents(c-l,d-h,p-m,w-M).normalize(),t===kn)i[5].setComponents(c+l,d+h,p+m,w+M).normalize();else if(t===Js)i[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){ss.center.set(0,0,0);let t=fp.distanceTo(e.center);return ss.radius=.7071067811865476+t,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Xa.x=i.normal.x>0?e.max.x:e.min.x,Xa.y=i.normal.y>0?e.max.y:e.min.y,Xa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Hi=class extends sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},po=new V,mo=new V,vu=new tt,Ir=new ki,qa=new dn,ul=new V,yu=new V,vi=class extends xt{constructor(e=new pt,t=new Hi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)po.fromBufferAttribute(t,i-1),mo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=po.distanceTo(mo);e.setAttribute("lineDistance",new je(n,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(i),qa.radius+=r,e.ray.intersectsSphere(qa)===!1)return;vu.copy(i).invert(),Ir.copy(e.ray).applyMatrix4(vu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=d,m=g-1;_<m;_+=c){let p=u.getX(_),x=u.getX(_+1),v=Ya(this,e,Ir,l,p,x,_);v&&t.push(v)}if(this.isLineLoop){let _=u.getX(g-1),m=u.getX(d),p=Ya(this,e,Ir,l,_,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=d,m=g-1;_<m;_+=c){let p=Ya(this,e,Ir,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Ya(this,e,Ir,l,g-1,d,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ya(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(po.fromBufferAttribute(o,i),mo.fromBufferAttribute(o,r),t.distanceSqToSegment(po,mo,ul,yu)>n)return;ul.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ul);if(!(c<e.near||c>e.far))return{distance:c,point:yu.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Mu=new V,bu=new V,Wr=class extends vi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Mu.fromBufferAttribute(t,i),bu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Mu.distanceTo(bu);e.setAttribute("lineDistance",new je(n,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Xr=class extends vi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},rr=class extends sn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Su=new tt,yl=new ki,Ka=new dn,Za=new V,fs=class extends xt{constructor(e=new pt,t=new rr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(i),Ka.radius+=r,e.ray.intersectsSphere(Ka)===!1)return;Su.copy(i).invert(),yl.copy(e.ray).applyMatrix4(Su);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=h,_=d;g<_;g++){let m=c.getX(g);Za.fromBufferAttribute(f,m),Tu(Za,m,l,i,e,t,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=h,_=d;g<_;g++)Za.fromBufferAttribute(f,g),Tu(Za,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Tu(s,e,t,n,i,r,a){let o=yl.distanceSqToPoint(s);if(o<t){let l=new V;yl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var qr=class extends kt{constructor(e=[],t=qi,n,i,r,a,o,l,c,u){super(e,t,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rn=class extends kt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wi=class extends kt{constructor(e,t,n=Xn,i,r,a,o=Nt,l=Nt,c,u=jn,f=1){if(u!==jn&&u!==Yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},go=class extends Wi{constructor(e,t=Xn,n=qi,i,r,a=Nt,o=Nt,l,c=jn){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,i,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Yr=class extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wn=class s extends pt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(f,2));function g(_,m,p,x,v,M,w,T,R,y,b){let I=M/R,A=w/y,N=M/2,B=w/2,L=T/2,U=R+1,F=y+1,D=0,H=0,C=new V;for(let W=0;W<F;W++){let $=W*A-B;for(let j=0;j<U;j++){let re=j*I-N;C[_]=re*x,C[m]=$*v,C[p]=L,c.push(C.x,C.y,C.z),C[_]=0,C[m]=0,C[p]=T>0?1:-1,u.push(C.x,C.y,C.z),f.push(j/R),f.push(1-W/y),D+=1}}for(let W=0;W<y;W++)for(let $=0;$<R;$++){let j=h+$+U*W,re=h+$+U*(W+1),xe=h+($+1)+U*(W+1),ie=h+($+1)+U*W;l.push(j,re,ie),l.push(re,xe,ie),H+=6}o.addGroup(d,H,b),d+=H,h+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Kr=class s extends pt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,f=Math.PI/2*e,h=t,d=2*f+h,g=n*2+r,_=i+1,m=new V,p=new V;for(let x=0;x<=g;x++){let v=0,M=0,w=0,T=0;if(x<=n){let b=x/n,I=b*Math.PI/2;M=-u-e*Math.cos(I),w=e*Math.sin(I),T=-e*Math.cos(I),v=b*f}else if(x<=n+r){let b=(x-n)/r;M=-u+b*t,w=e,T=0,v=f+b*h}else{let b=(x-n-r)/n,I=b*Math.PI/2;M=u+e*Math.sin(I),w=e*Math.cos(I),T=e*Math.sin(I),v=f+h+b*f}let R=Math.max(0,Math.min(1,v/d)),y=0;x===0?y=.5/i:x===g&&(y=-.5/i);for(let b=0;b<=i;b++){let I=b/i,A=I*Math.PI*2,N=Math.sin(A),B=Math.cos(A);p.x=-w*B,p.y=M,p.z=w*N,o.push(p.x,p.y,p.z),m.set(-w*B,T,w*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(I+y,R)}if(x>0){let b=(x-1)*_;for(let I=0;I<i;I++){let A=b+I,N=b+I+1,B=x*_+I,L=x*_+I+1;a.push(A,N,B),a.push(N,L,B)}}}this.setIndex(a),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Zr=class s extends pt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new V,u=new We;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=n+f/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(o,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pn=class s extends pt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],f=[],h=[],d=[],g=0,_=[],m=n/2,p=0;x(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(d,2));function x(){let M=new V,w=new V,T=0,R=(t-e)/n;for(let y=0;y<=r;y++){let b=[],I=y/r,A=I*(t-e)+e;for(let N=0;N<=i;N++){let B=N/i,L=B*l+o,U=Math.sin(L),F=Math.cos(L);w.x=A*U,w.y=-I*n+m,w.z=A*F,f.push(w.x,w.y,w.z),M.set(U,R,F).normalize(),h.push(M.x,M.y,M.z),d.push(B,1-I),b.push(g++)}_.push(b)}for(let y=0;y<i;y++)for(let b=0;b<r;b++){let I=_[b][y],A=_[b+1][y],N=_[b+1][y+1],B=_[b][y+1];(e>0||b!==0)&&(u.push(I,A,B),T+=3),(t>0||b!==r-1)&&(u.push(A,N,B),T+=3)}c.addGroup(p,T,0),p+=T}function v(M){let w=g,T=new We,R=new V,y=0,b=M===!0?e:t,I=M===!0?1:-1;for(let N=1;N<=i;N++)f.push(0,m*I,0),h.push(0,I,0),d.push(.5,.5),g++;let A=g;for(let N=0;N<=i;N++){let L=N/i*l+o,U=Math.cos(L),F=Math.sin(L);R.x=b*F,R.y=m*I,R.z=b*U,f.push(R.x,R.y,R.z),h.push(0,I,0),T.x=U*.5+.5,T.y=F*.5*I+.5,d.push(T.x,T.y),g++}for(let N=0;N<i;N++){let B=w+N,L=A+N;M===!0?u.push(L,L+1,B):u.push(L+1,L,B),y+=3}c.addGroup(p,y,M===!0?1:2),p+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jr=class s extends Pn{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$r=class s extends pt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),u(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let v=new V,M=new V,w=new V;for(let T=0;T<t.length;T+=3)d(t[T+0],v),d(t[T+1],M),d(t[T+2],w),l(v,M,w,x)}function l(x,v,M,w){let T=w+1,R=[];for(let y=0;y<=T;y++){R[y]=[];let b=x.clone().lerp(M,y/T),I=v.clone().lerp(M,y/T),A=T-y;for(let N=0;N<=A;N++)N===0&&y===T?R[y][N]=b:R[y][N]=b.clone().lerp(I,N/A)}for(let y=0;y<T;y++)for(let b=0;b<2*(T-y)-1;b++){let I=Math.floor(b/2);b%2===0?(h(R[y][I+1]),h(R[y+1][I]),h(R[y][I])):(h(R[y][I+1]),h(R[y+1][I+1]),h(R[y+1][I]))}}function c(x){let v=new V;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(x),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function u(){let x=new V;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];let M=m(x)/2/Math.PI+.5,w=p(x)/Math.PI+.5;a.push(M,1-w)}g(),f()}function f(){for(let x=0;x<a.length;x+=6){let v=a[x+0],M=a[x+2],w=a[x+4],T=Math.max(v,M,w),R=Math.min(v,M,w);T>.9&&R<.1&&(v<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),w<.2&&(a[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function d(x,v){let M=x*3;v.x=e[M+0],v.y=e[M+1],v.z=e[M+2]}function g(){let x=new V,v=new V,M=new V,w=new V,T=new We,R=new We,y=new We;for(let b=0,I=0;b<r.length;b+=9,I+=6){x.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),M.set(r[b+6],r[b+7],r[b+8]),T.set(a[I+0],a[I+1]),R.set(a[I+2],a[I+3]),y.set(a[I+4],a[I+5]),w.copy(x).add(v).add(M).divideScalar(3);let A=m(w);_(T,I+0,x,A),_(R,I+2,v,A),_(y,I+4,M,A)}}function _(x,v,M,w){w<0&&x.x===1&&(a[v]=x.x-1),M.x===0&&M.z===0&&(a[v]=w/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},jr=class s extends $r{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Qr=class s extends $r{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Vt=class s extends pt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,f=e/o,h=t/l,d=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let x=p*h-a;for(let v=0;v<c;v++){let M=v*f-r;g.push(M,-x,0),_.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let v=x+c*p,M=x+c*(p+1),w=x+1+c*(p+1),T=x+1+c*p;d.push(v,M,T),d.push(M,w,T)}this.setIndex(d),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(_,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ln=class s extends pt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new V,h=new V,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let x=[],v=p/n,M=0;p===0&&a===0?M=.5/t:p===n&&l===Math.PI&&(M=-.5/t);for(let w=0;w<=t;w++){let T=w/t;f.x=-e*Math.cos(i+T*r)*Math.sin(a+v*o),f.y=e*Math.cos(a+v*o),f.z=e*Math.sin(i+T*r)*Math.sin(a+v*o),g.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),m.push(T+M,1-v),x.push(c++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let v=u[p][x+1],M=u[p][x],w=u[p+1][x],T=u[p+1][x+1];(p!==0||a>0)&&d.push(v,M,T),(p!==n-1||l<Math.PI)&&d.push(M,w,T)}this.setIndex(d),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(_,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ea=class s extends pt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],f=[],h=new V,d=new V,g=new V;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let p=0;p<=i;p++){let x=p/i*r;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),g.subVectors(d,h).normalize(),u.push(g.x,g.y,g.z),f.push(p/i),f.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=i;m++){let p=(i+1)*_+m-1,x=(i+1)*(_-1)+m-1,v=(i+1)*(_-1)+m,M=(i+1)*_+m;l.push(p,x,M),l.push(x,v,M)}this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};function Ms(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function an(s){let e={};for(let t=0;t<s.length;t++){let n=Ms(s[t]);for(let i in n)e[i]=n[i]}return e}function dp(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function ql(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var vf={clone:Ms,merge:an},pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pp,this.fragmentShader=mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ms(e.uniforms),this.uniformsGroups=dp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},xo=class extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},jt=class extends sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pn=class extends jt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new We(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var qt=class extends sn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Ro,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_o=class extends sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vo=class extends sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ja(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function gp(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function wu(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function yf(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Qn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yo=class extends Qn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gl,endingEnd:gl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case xl:r=e,o=2*t-n;break;case _l:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xl:a=e,l=2*n-t;break;case _l:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-h*m+2*h*_-h*g,x=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*g+1,v=(-1-d)*m+(1.5+d)*_+.5*g,M=d*m-d*_;for(let w=0;w!==o;++w)r[w]=p*a[u+w]+x*a[c+w]+v*a[l+w]+M*a[f+w];return r}},Mo=class extends Qn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(i-t),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},bo=class extends Qn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},So=class extends Qn{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.settings||this.DefaultSettings_,f=u.inTangents,h=u.outTangents;if(!f||!h){let _=(n-t)/(i-t),m=1-_;for(let p=0;p!==o;++p)r[p]=a[c+p]*m+a[l+p]*_;return r}let d=o*2,g=e-1;for(let _=0;_!==o;++_){let m=a[c+_],p=a[l+_],x=g*d+_*2,v=h[x],M=h[x+1],w=e*d+_*2,T=f[w],R=f[w+1],y=(n-t)/(i-t),b,I,A,N,B;for(let L=0;L<8;L++){b=y*y,I=b*y,A=1-y,N=A*A,B=N*A;let F=B*t+3*N*y*v+3*A*b*T+I*i-n;if(Math.abs(F)<1e-10)break;let D=3*N*(v-t)+6*A*y*(T-v)+3*b*(i-T);if(Math.abs(D)<1e-10)break;y=y-F/D,y=Math.max(0,Math.min(1,y))}r[_]=B*m+3*N*y*M+3*A*b*R+I*p}return r}},mn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ja(t,this.TimeBufferType),this.values=Ja(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ja(e.times,Array),values:Ja(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new So(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case cs:t=this.InterpolantFactoryMethodDiscrete;break;case ls:t=this.InterpolantFactoryMethodLinear;break;case Qa:t=this.InterpolantFactoryMethodSmooth;break;case ml:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cs;case this.InterpolantFactoryMethodLinear:return ls;case this.InterpolantFactoryMethodSmooth:return Qa;case this.InterpolantFactoryMethodBezier:return ml}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Rd(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Qa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(i)l=!0;else{let f=o*n,h=f-n,d=f+n;for(let g=0;g!==n;++g){let _=t[f+g];if(_!==t[h+g]||_!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=ls;var yi=class extends mn{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=cs;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ta=class extends mn{constructor(e,t,n,i){super(e,t,n,i)}};ta.prototype.ValueTypeName="color";var ei=class extends mn{constructor(e,t,n,i){super(e,t,n,i)}};ei.prototype.ValueTypeName="number";var To=class extends Qn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let u=c+o;c!==u;c+=4)un.slerpFlat(r,0,a,c-o,a,c,l);return r}},ti=class extends mn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new To(this.times,this.values,this.getValueSize(),e)}};ti.prototype.ValueTypeName="quaternion";ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends mn{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=cs;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends mn{constructor(e,t,n,i){super(e,t,n,i)}};ni.prototype.ValueTypeName="vector";var na=class{constructor(e="",t=-1,n=[],i=sf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Vn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(_p(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(mn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=gp(l);l=wu(l,1,u),c=wu(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ei(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let f=u[1],h=i[f];h||(i[f]=h=[]),h.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(Ve("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return qe("AnimationClip: No animation in JSONLoader data."),null;let n=function(f,h,d,g,_){if(d.length!==0){let m=[],p=[];yf(d,m,p,g),m.length!==0&&_.push(new f(h,m,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let f=0;f<c.length;f++){let h=c[f].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let d={},g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let _=0;_<h[g].morphTargets.length;_++)d[h[g].morphTargets[_]]=-1;for(let _ in d){let m=[],p=[];for(let x=0;x!==h[g].morphTargets.length;++x){let v=h[g];m.push(v.time),p.push(v.morphTarget===_?1:0)}i.push(new ei(".morphTargetInfluence["+_+"]",m,p))}l=d.length*a}else{let d=".bones["+t[f].name+"]";n(ni,d+".position",h,"pos",i),n(ti,d+".quaternion",h,"rot",i),n(ni,d+".scale",h,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function xp(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ei;case"vector":case"vector2":case"vector3":case"vector4":return ni;case"color":return ta;case"quaternion":return ti;case"bool":case"boolean":return yi;case"string":return Mi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function _p(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=xp(s.type);if(s.times===void 0){let t=[],n=[];yf(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var $n={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Au(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Au(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Au(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var wo=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mf=new wo,ii=class{constructor(e){this.manager=e!==void 0?e:Mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ii.DEFAULT_MATERIAL_NAME="__DEFAULT";var mi={},Ml=class extends Error{constructor(e,t){super(e),this.response=t}},ar=class extends ii{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=$n.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(mi[e]!==void 0){mi[e].push({onLoad:t,onProgress:n,onError:i});return}mi[e]=[],mi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ve("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=mi[e],f=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=h?parseInt(h):0,g=d!==0,_=0,m=new ReadableStream({start(p){x();function x(){f.read().then(({done:v,value:M})=>{if(v)p.close();else{_+=M.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:d});for(let T=0,R=u.length;T<R;T++){let y=u[T];y.onProgress&&y.onProgress(w)}p.enqueue(M),x()}},v=>{p.error(v)})}}});return new Response(m)}else throw new Ml(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{$n.add(`file:${e}`,c);let u=mi[e];delete mi[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=mi[e];if(u===void 0)throw this.manager.itemError(e),c;delete mi[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Xs=new WeakMap,Ao=class extends ii{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=$n.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Xs.get(a);f===void 0&&(f=[],Xs.set(a,f)),f.push({onLoad:t,onError:i})}return a}let o=$s("img");function l(){u(),t&&t(this);let f=Xs.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}Xs.delete(this),r.manager.itemEnd(e)}function c(f){u(),i&&i(f),$n.remove(`image:${e}`);let h=Xs.get(this)||[];for(let d=0;d<h.length;d++){let g=h[d];g.onError&&g.onError(f)}Xs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),$n.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var bi=class extends ii{constructor(e){super(e)}load(e,t,n,i){let r=new kt,a=new Ao(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ds=class extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ps=class extends ds{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fl=new tt,Eu=new V,Cu=new V,ia=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eu),Cu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cu),t.updateMatrixWorld(),fl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fl,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Js||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$a=new V,ja=new un,Zn=new V,sa=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($a,ja,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,ja,Zn.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose($a,ja,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,ja,Zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Oi=new V,Ru=new We,Iu=new We,Bt=class extends sa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hs*2*Math.atan(Math.tan(Pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,Ru,Iu),t.subVectors(Iu,Ru)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bl=class extends ia{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=hs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ra=class extends ds{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new bl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Sl=class extends ia{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0}},ms=class extends ds{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Sl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Xi=class extends sa{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Tl=class extends ia{constructor(){super(new Xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gs=class extends ds{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Tl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Si=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var dl=new WeakMap,aa=class extends ii{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ve("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ve("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=$n.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(dl.has(a)===!0)i&&i(dl.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return $n.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),dl.set(l,c),$n.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});$n.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var qs=-90,Ys=1,Eo=class extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Bt(qs,Ys,e,t);i.layers=this.layers,this.add(i);let r=new Bt(qs,Ys,e,t);r.layers=this.layers,this.add(r);let a=new Bt(qs,Ys,e,t);a.layers=this.layers,this.add(a);let o=new Bt(qs,Ys,e,t);o.layers=this.layers,this.add(o);let l=new Bt(qs,Ys,e,t);l.layers=this.layers,this.add(l);let c=new Bt(qs,Ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Js)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Co=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Yl="\\[\\]\\.:\\/",vp=new RegExp("["+Yl+"]","g"),Kl="[^"+Yl+"]",yp="[^"+Yl.replace("\\.","")+"]",Mp=/((?:WC+[\/:])*)/.source.replace("WC",Kl),bp=/(WCOD+)?/.source.replace("WCOD",yp),Sp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl),Tp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl),wp=new RegExp("^"+Mp+bp+Sp+Tp+"$"),Ap=["material","materials","bones","map"],wl=class{constructor(e,t,n){let i=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vp,"")}static parseTrackName(e){let t=wp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Ap.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=wl;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yx=new Float32Array(1);var Pu=new tt,oa=class{constructor(e,t,n=0,i=1/0){this.ray=new ki(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pu),this}intersectObject(e,t=!0,n=[]){return Al(e,this,n,t),n.sort(Lu),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Al(e[i],this,n,t);return n.sort(Lu),n}};function Lu(s,e){return s.distance-e.distance}function Al(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Al(r[a],e,t,!0)}}function Zl(s,e,t,n){let i=Ep(n);switch(t){case Vl:return s*e;case Fo:return s*e/i.components*i.byteLength;case Oo:return s*e/i.components*i.byteLength;case ys:return s*e*2/i.components*i.byteLength;case Bo:return s*e*2/i.components*i.byteLength;case Gl:return s*e*3/i.components*i.byteLength;case En:return s*e*4/i.components*i.byteLength;case zo:return s*e*4/i.components*i.byteLength;case ua:case fa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case da:case pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Vo:case Ho:return Math.max(s,16)*Math.max(e,8)/4;case ko:case Go:return Math.max(s,8)*Math.max(e,8)/2;case Wo:case Xo:case Yo:case Ko:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case qo:case Zo:case Jo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $o:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case jo:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ec:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case tc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case nc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ic:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case sc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case rc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ac:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case oc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case cc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case lc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case hc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case uc:case fc:case dc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case pc:case mc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case gc:case xc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ep(s){switch(s){case gn:case Ol:return{byteLength:1,components:1};case lr:case Bl:case ri:return{byteLength:2,components:1};case No:case Uo:return{byteLength:2,components:4};case Xn:case Do:case An:return{byteLength:4,components:1};case zl:case kl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Wf(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Rp(s){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,f=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let u=l.array,f=l.updateRanges;if(s.bindBuffer(c,o),f.length===0)s.bufferSubData(c,0,u);else{f.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<f.length;d++){let g=f[h],_=f[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,f[h]=_)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){let _=f[d];s.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pp=`#ifdef USE_ALPHAHASH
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
#endif`,Lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bp=`#ifdef USE_BATCHING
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
#endif`,zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hp=`#ifdef USE_IRIDESCENCE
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
#endif`,Wp=`#ifdef USE_BUMPMAP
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,em=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,tm=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,am="gl_FragColor = linearToOutputTexel( gl_FragColor );",om=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,bm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Em=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,Cm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float v = 0.5 / ( gv + gl );
		return v;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Rm=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Im=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zm=`#if defined( USE_POINTS_UV )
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
#endif`,km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xm=`#ifdef USE_MORPHTARGETS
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
#endif`,qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jm=`#ifdef USE_NORMALMAP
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
#endif`,Qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,d0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,p0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,m0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g0=`#ifdef USE_SKINNING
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
#endif`,x0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,v0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I0=`uniform sampler2D t2D;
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`#include <common>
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
}`,F0=`#if DEPTH_PACKING == 3200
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
}`,O0=`#define DISTANCE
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
}`,B0=`#define DISTANCE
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
void main () {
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`uniform float scale;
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
}`,G0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#define LAMBERT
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
}`,q0=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Y0=`#define MATCAP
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
}`,K0=`#define MATCAP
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
}`,Z0=`#define NORMAL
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
}`,J0=`#define NORMAL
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
}`,$0=`#define PHONG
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
}`,j0=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Q0=`#define STANDARD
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
}`,e1=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,t1=`#define TOON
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
}`,n1=`#define TOON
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
}`,i1=`uniform float size;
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
}`,s1=`uniform vec3 diffuse;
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
}`,r1=`#include <common>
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
}`,a1=`uniform vec3 color;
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
}`,o1=`uniform float rotation;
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
}`,c1=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Ip,alphahash_pars_fragment:Pp,alphamap_fragment:Lp,alphamap_pars_fragment:Dp,alphatest_fragment:Np,alphatest_pars_fragment:Up,aomap_fragment:Fp,aomap_pars_fragment:Op,batching_pars_vertex:Bp,batching_vertex:zp,begin_vertex:kp,beginnormal_vertex:Vp,bsdfs:Gp,iridescence_fragment:Hp,bumpmap_pars_fragment:Wp,clipping_planes_fragment:Xp,clipping_planes_pars_fragment:qp,clipping_planes_pars_vertex:Yp,clipping_planes_vertex:Kp,color_fragment:Zp,color_pars_fragment:Jp,color_pars_vertex:$p,color_vertex:jp,common:Qp,cube_uv_reflection_fragment:em,defaultnormal_vertex:tm,displacementmap_pars_vertex:nm,displacementmap_vertex:im,emissivemap_fragment:sm,emissivemap_pars_fragment:rm,colorspace_fragment:am,colorspace_pars_fragment:om,envmap_fragment:cm,envmap_common_pars_fragment:lm,envmap_pars_fragment:hm,envmap_pars_vertex:um,envmap_physical_pars_fragment:bm,envmap_vertex:fm,fog_vertex:dm,fog_pars_vertex:pm,fog_fragment:mm,fog_pars_fragment:gm,gradientmap_pars_fragment:xm,lightmap_pars_fragment:_m,lights_lambert_fragment:vm,lights_lambert_pars_fragment:ym,lights_pars_begin:Mm,lights_toon_fragment:Sm,lights_toon_pars_fragment:Tm,lights_phong_fragment:wm,lights_phong_pars_fragment:Am,lights_physical_fragment:Em,lights_physical_pars_fragment:Cm,lights_fragment_begin:Rm,lights_fragment_maps:Im,lights_fragment_end:Pm,logdepthbuf_fragment:Lm,logdepthbuf_pars_fragment:Dm,logdepthbuf_pars_vertex:Nm,logdepthbuf_vertex:Um,map_fragment:Fm,map_pars_fragment:Om,map_particle_fragment:Bm,map_particle_pars_fragment:zm,metalnessmap_fragment:km,metalnessmap_pars_fragment:Vm,morphinstance_vertex:Gm,morphcolor_vertex:Hm,morphnormal_vertex:Wm,morphtarget_pars_vertex:Xm,morphtarget_vertex:qm,normal_fragment_begin:Ym,normal_fragment_maps:Km,normal_pars_fragment:Zm,normal_pars_vertex:Jm,normal_vertex:$m,normalmap_pars_fragment:jm,clearcoat_normal_fragment_begin:Qm,clearcoat_normal_fragment_maps:e0,clearcoat_pars_fragment:t0,iridescence_pars_fragment:n0,opaque_fragment:i0,packing:s0,premultiplied_alpha_fragment:r0,project_vertex:a0,dithering_fragment:o0,dithering_pars_fragment:c0,roughnessmap_fragment:l0,roughnessmap_pars_fragment:h0,shadowmap_pars_fragment:u0,shadowmap_pars_vertex:f0,shadowmap_vertex:d0,shadowmask_pars_fragment:p0,skinbase_vertex:m0,skinning_pars_vertex:g0,skinning_vertex:x0,skinnormal_vertex:_0,specularmap_fragment:v0,specularmap_pars_fragment:y0,tonemapping_fragment:M0,tonemapping_pars_fragment:b0,transmission_fragment:S0,transmission_pars_fragment:T0,uv_pars_fragment:w0,uv_pars_vertex:A0,uv_vertex:E0,worldpos_vertex:C0,background_vert:R0,background_frag:I0,backgroundCube_vert:P0,backgroundCube_frag:L0,cube_vert:D0,cube_frag:N0,depth_vert:U0,depth_frag:F0,distance_vert:O0,distance_frag:B0,equirect_vert:z0,equirect_frag:k0,linedashed_vert:V0,linedashed_frag:G0,meshbasic_vert:H0,meshbasic_frag:W0,meshlambert_vert:X0,meshlambert_frag:q0,meshmatcap_vert:Y0,meshmatcap_frag:K0,meshnormal_vert:Z0,meshnormal_frag:J0,meshphong_vert:$0,meshphong_frag:j0,meshphysical_vert:Q0,meshphysical_frag:e1,meshtoon_vert:t1,meshtoon_frag:n1,points_vert:i1,points_frag:s1,shadow_vert:r1,shadow_frag:a1,sprite_vert:o1,sprite_frag:c1},we={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},oi={basic:{uniforms:an([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:an([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:an([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:an([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:an([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Se(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:an([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:an([we.points,we.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:an([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:an([we.common,we.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:an([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:an([we.sprite,we.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:an([we.common,we.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:an([we.lights,we.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};oi.physical={uniforms:an([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Mc={r:0,b:0,g:0},bs=new In,l1=new tt;function h1(s,e,t,n,i,r){let a=new Se(0),o=i===!0?0:1,l,c,u=null,f=0,h=null;function d(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){let M=x.backgroundBlurriness>0;v=e.get(v,M)}return v}function g(x){let v=!1,M=d(x);M===null?m(a,o):M&&M.isColor&&(m(M,1),v=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(x,v){let M=d(v);M&&(M.isCubeTexture||M.mapping===ha)?(c===void 0&&(c=new ht(new wn(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:Ms(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),bs.copy(v.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),c.material.uniforms.envMap.value=M,c.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(l1.makeRotationFromEuler(bs)),c.material.toneMapped=ct.getTransfer(M.colorSpace)!==_t,(u!==M||f!==M.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,h=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ht(new Vt(2,2),new $t({name:"BackgroundMaterial",uniforms:Ms(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ct.getTransfer(M.colorSpace)!==_t,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,h=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,v){x.getRGB(Mc,ql(s)),t.buffers.color.setClear(Mc.r,Mc.g,Mc.b,v,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),o=v,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:g,addToRenderList:_,dispose:p}}function u1(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,a=!1;function o(A,N,B,L,U){let F=!1,D=f(A,L,B,N);r!==D&&(r=D,c(r.object)),F=d(A,L,B,U),F&&g(A,L,B,U),U!==null&&e.update(U,s.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,M(A,N,B,L),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return s.createVertexArray()}function c(A){return s.bindVertexArray(A)}function u(A){return s.deleteVertexArray(A)}function f(A,N,B,L){let U=L.wireframe===!0,F=n[N.id];F===void 0&&(F={},n[N.id]=F);let D=A.isInstancedMesh===!0?A.id:0,H=F[D];H===void 0&&(H={},F[D]=H);let C=H[B.id];C===void 0&&(C={},H[B.id]=C);let W=C[U];return W===void 0&&(W=h(l()),C[U]=W),W}function h(A){let N=[],B=[],L=[];for(let U=0;U<t;U++)N[U]=0,B[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:B,attributeDivisors:L,object:A,attributes:{},index:null}}function d(A,N,B,L){let U=r.attributes,F=N.attributes,D=0,H=B.getAttributes();for(let C in H)if(H[C].location>=0){let $=U[C],j=F[C];if(j===void 0&&(C==="instanceMatrix"&&A.instanceMatrix&&(j=A.instanceMatrix),C==="instanceColor"&&A.instanceColor&&(j=A.instanceColor)),$===void 0||$.attribute!==j||j&&$.data!==j.data)return!0;D++}return r.attributesNum!==D||r.index!==L}function g(A,N,B,L){let U={},F=N.attributes,D=0,H=B.getAttributes();for(let C in H)if(H[C].location>=0){let $=F[C];$===void 0&&(C==="instanceMatrix"&&A.instanceMatrix&&($=A.instanceMatrix),C==="instanceColor"&&A.instanceColor&&($=A.instanceColor));let j={};j.attribute=$,$&&$.data&&(j.data=$.data),U[C]=j,D++}r.attributes=U,r.attributesNum=D,r.index=L}function _(){let A=r.newAttributes;for(let N=0,B=A.length;N<B;N++)A[N]=0}function m(A){p(A,0)}function p(A,N){let B=r.newAttributes,L=r.enabledAttributes,U=r.attributeDivisors;B[A]=1,L[A]===0&&(s.enableVertexAttribArray(A),L[A]=1),U[A]!==N&&(s.vertexAttribDivisor(A,N),U[A]=N)}function x(){let A=r.newAttributes,N=r.enabledAttributes;for(let B=0,L=N.length;B<L;B++)N[B]!==A[B]&&(s.disableVertexAttribArray(B),N[B]=0)}function v(A,N,B,L,U,F,D){D===!0?s.vertexAttribIPointer(A,N,B,U,F):s.vertexAttribPointer(A,N,B,L,U,F)}function M(A,N,B,L){_();let U=L.attributes,F=B.getAttributes(),D=N.defaultAttributeValues;for(let H in F){let C=F[H];if(C.location>=0){let W=U[H];if(W===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(W=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(W=A.instanceColor)),W!==void 0){let $=W.normalized,j=W.itemSize,re=e.get(W);if(re===void 0)continue;let xe=re.buffer,ie=re.type,k=re.bytesPerElement,G=ie===s.INT||ie===s.UNSIGNED_INT||W.gpuType===Do;if(W.isInterleavedBufferAttribute){let K=W.data,ae=K.stride,se=W.offset;if(K.isInstancedInterleavedBuffer){for(let de=0;de<C.locationSize;de++)p(C.location+de,K.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let de=0;de<C.locationSize;de++)m(C.location+de);s.bindBuffer(s.ARRAY_BUFFER,xe);for(let de=0;de<C.locationSize;de++)v(C.location+de,j/C.locationSize,ie,$,ae*k,(se+j/C.locationSize*de)*k,G)}else{if(W.isInstancedBufferAttribute){for(let K=0;K<C.locationSize;K++)p(C.location+K,W.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let K=0;K<C.locationSize;K++)m(C.location+K);s.bindBuffer(s.ARRAY_BUFFER,xe);for(let K=0;K<C.locationSize;K++)v(C.location+K,j/C.locationSize,ie,$,j*k,j/C.locationSize*K*k,G)}}else if(D!==void 0){let $=D[H];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(C.location,$);break;case 3:s.vertexAttrib3fv(C.location,$);break;case 4:s.vertexAttrib4fv(C.location,$);break;default:s.vertexAttrib1fv(C.location,$)}}}}x()}function w(){b();for(let A in n){let N=n[A];for(let B in N){let L=N[B];for(let U in L){let F=L[U];for(let D in F)u(F[D].object),delete F[D];delete L[U]}}delete n[A]}}function T(A){if(n[A.id]===void 0)return;let N=n[A.id];for(let B in N){let L=N[B];for(let U in L){let F=L[U];for(let D in F)u(F[D].object),delete F[D];delete L[U]}}delete n[A.id]}function R(A){for(let N in n){let B=n[N];for(let L in B){let U=B[L];if(U[A.id]===void 0)continue;let F=U[A.id];for(let D in F)u(F[D].object),delete F[D];delete U[A.id]}}}function y(A){for(let N in n){let B=n[N],L=A.isInstancedMesh===!0?A.id:0,U=B[L];if(U!==void 0){for(let F in U){let D=U[F];for(let H in D)u(D[H].object),delete D[H];delete U[F]}delete B[L],Object.keys(B).length===0&&delete n[N]}}}function b(){I(),a=!0,r!==i&&(r=i,c(r.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:b,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function f1(s,e,t){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,f){f!==0&&(s.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function o(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let d=0;for(let g=0;g<f;g++)d+=u[g];t.update(d,n,1)}function l(c,u,f,h){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],u[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_]*h[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function d1(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(R){return!(R!==En&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let y=R===ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==gn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==An&&!y)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ve("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:M,maxSamples:w,samples:T}}function p1(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Jn,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||i;return i=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,p=s.get(f);if(!i||g===null||g.length===0||r&&!m)r?u(null):c();else{let x=r?0:n,v=x*4,M=p.clippingState||null;l.value=M,M=u(g,h,v,d);for(let w=0;w!==v;++w)M[w]=t[w];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,g){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,M=d;v!==_;++v,M+=4)a.copy(f[v]).applyMatrix4(x,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Ki=4,bf=[.125,.215,.35,.446,.526,.582],Ts=20,m1=256,ga=new Xi,Sf=new Se,Jl=null,$l=0,jl=0,Ql=!1,g1=new V,Sc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=g1}=r;Jl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Af(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Jl,$l,jl),this._renderer.xr.enabled=Ql,e.scissorTest=!1,fr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qi||e.mapping===_s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:ri,format:En,colorSpace:Zt,depthBuffer:!1},i=Tf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tf(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=x1(r)),this._blurMaterial=v1(r,e,t),this._ggxMaterial=_1(r,e,t)}return i}_compileMaterial(e){let t=new ht(new pt,e);this._renderer.compile(t,ga)}_sceneToCubeUV(e,t,n,i,r){let l=new Bt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(Sf),f.toneMapping=Hn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(i),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ht(new wn,new Ct({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,m=_.material,p=!1,x=e.background;x?x.isColor&&(m.color.copy(x),e.background=null,p=!0):(m.color.copy(Sf),p=!0);for(let v=0;v<6;v++){let M=v%3;M===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[v],r.y,r.z)):M===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[v]));let w=this._cubeSize;fr(i,M*w,v>2?w:0,w,w),f.setRenderTarget(i),p&&f.render(_,l),f.render(e,l)}f.toneMapping=d,f.autoClear=h,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===qi||e.mapping===_s;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Af()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wf());let r=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;fr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ga)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-u*u),h=0+c*1.25,d=f*h,{_lodMax:g}=this,_=this._sizeLods[n],m=3*_*(n>g-Ki?n-g+Ki:0),p=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=g-t,fr(r,m,p,3*_,2*_),i.setRenderTarget(r),i.render(o,ga),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,fr(e,m,p,3*_,2*_),i.setRenderTarget(e),i.render(o,ga)}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&qe("blur direction must be either latitudinal or longitudinal!");let u=3,f=this._lodMeshes[i];f.material=c;let h=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ts-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):Ts;m>Ts&&Ve(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ts}`);let p=[],x=0;for(let R=0;R<Ts;++R){let y=R/_,b=Math.exp(-y*y/2);p.push(b),R===0?x+=b:R<m&&(x+=2*b)}for(let R=0;R<p.length;R++)p[R]=p[R]/x;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:v}=this;h.dTheta.value=g,h.mipInt.value=v-n;let M=this._sizeLods[i],w=3*M*(i>v-Ki?i-v+Ki:0),T=4*(this._cubeSize-M);fr(t,w,T,3*M,2*M),l.setRenderTarget(t),l.render(f,ga)}};function x1(s){let e=[],t=[],n=[],i=s,r=s-Ki+1+bf.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Ki?l=bf[a-s+Ki-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*d),v=new Float32Array(m*g*d),M=new Float32Array(p*g*d);for(let T=0;T<d;T++){let R=T%3*2/3-1,y=T>2?0:-1,b=[R,y,0,R+2/3,y,0,R+2/3,y+1,0,R,y,0,R+2/3,y+1,0,R,y+1,0];x.set(b,_*g*T),v.set(h,m*g*T);let I=[T,T,T,T,T,T];M.set(I,p*g*T)}let w=new pt;w.setAttribute("position",new Et(x,_)),w.setAttribute("uv",new Et(v,m)),w.setAttribute("faceIndex",new Et(M,p)),n.push(new ht(w,null)),i>Ki&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Tf(s,e,t){let n=new Tn(s,e,t);return n.texture.mapping=ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function _1(s,e,t){return new $t({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:m1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ac(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function v1(s,e,t){let n=new Float32Array(Ts),i=new V(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function wf(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Af(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Ac(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var Tc=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new qr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new wn(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:si});r.uniforms.tEquirect.value=t;let a=new ht(i,r),o=t.minFilter;return t.minFilter===Wn&&(t.minFilter=Ut),new Eo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}};function y1(s){let e=new WeakMap,t=new WeakMap,n=null;function i(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Io||d===Po)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let _=new Tc(g.height);return _.fromEquirectangularTexture(s,h),e.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let d=h.mapping,g=d===Io||d===Po,_=d===qi||d===_s;if(g||_){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Sc(s)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let x=h.image;return g&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new Sc(s)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,d){return d===Io?h.mapping=qi:d===Po&&(h.mapping=_s),h}function l(h){let d=0,g=6;for(let _=0;_<g;_++)h[_]!==void 0&&d++;return d===g}function c(h){let d=h.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function M1(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ur("WebGLRenderer: "+n+" extension not supported."),i}}}function b1(s,e,t,n){let i={},r=new WeakMap;function a(f){let h=f.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete i[h.id];let d=r.get(h);d&&(e.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(f,h){return i[h.id]===!0||(h.addEventListener("dispose",a),i[h.id]=!0,t.memory.geometries++),h}function l(f){let h=f.attributes;for(let d in h)e.update(h[d],s.ARRAY_BUFFER)}function c(f){let h=[],d=f.index,g=f.attributes.position,_=0;if(g===void 0)return;if(d!==null){let x=d.array;_=d.version;for(let v=0,M=x.length;v<M;v+=3){let w=x[v+0],T=x[v+1],R=x[v+2];h.push(w,T,T,R,R,w)}}else{let x=g.array;_=g.version;for(let v=0,M=x.length/3-1;v<M;v+=3){let w=v+0,T=v+1,R=v+2;h.push(w,T,T,R,R,w)}}let m=new(g.count>=65535?kr:zr)(h,1);m.version=_;let p=r.get(f);p&&e.remove(p),r.set(f,m)}function u(f){let h=r.get(f);if(h){let d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function S1(s,e,t){let n;function i(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){s.drawElements(n,d,r,h*a),t.update(d,n,1)}function c(h,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,h*a,g),t.update(d,n,g))}function u(h,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function f(h,d,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/a,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,h,0,_,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*_[x];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function T1(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function w1(s,e,t){let n=new WeakMap,i=new At;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let b=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let M=o.attributes.position.count*v,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*w*4*f),R=new Fr(T,M,w,f);R.type=An,R.needsUpdate=!0;let y=v*4;for(let I=0;I<f;I++){let A=m[I],N=p[I],B=x[I],L=M*w*4*I;for(let U=0;U<A.count;U++){let F=U*y;d===!0&&(i.fromBufferAttribute(A,U),T[L+F+0]=i.x,T[L+F+1]=i.y,T[L+F+2]=i.z,T[L+F+3]=0),g===!0&&(i.fromBufferAttribute(N,U),T[L+F+4]=i.x,T[L+F+5]=i.y,T[L+F+6]=i.z,T[L+F+7]=0),_===!0&&(i.fromBufferAttribute(B,U),T[L+F+8]=i.x,T[L+F+9]=i.y,T[L+F+10]=i.z,T[L+F+11]=B.itemSize===4?i.w:1)}}h={count:f,texture:R,size:new We(M,w)},n.set(o,h),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function A1(s,e,t,n,i){let r=new WeakMap;function a(c){let u=i.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var E1={[Il]:"LINEAR_TONE_MAPPING",[Pl]:"REINHARD_TONE_MAPPING",[Ll]:"CINEON_TONE_MAPPING",[Dl]:"ACES_FILMIC_TONE_MAPPING",[Ul]:"AGX_TONE_MAPPING",[la]:"NEUTRAL_TONE_MAPPING",[Nl]:"CUSTOM_TONE_MAPPING"};function C1(s,e,t,n,i){let r=new Tn(e,t,{type:s,depthBuffer:n,stencilBuffer:i}),a=new Tn(e,t,{type:ri,depthBuffer:!1,stencilBuffer:!1}),o=new pt;o.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new je([0,2,0,0,2,0],2));let l=new xo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new ht(o,l),u=new Xi(-1,1,1,-1,0,1),f=null,h=null,d=!1,g,_=null,m=[],p=!1;this.setSize=function(x,v){r.setSize(x,v),a.setSize(x,v);for(let M=0;M<m.length;M++){let w=m[M];w.setSize&&w.setSize(x,v)}},this.setEffects=function(x){m=x,p=m.length>0&&m[0].isRenderPass===!0;let v=r.width,M=r.height;for(let w=0;w<m.length;w++){let T=m[w];T.setSize&&T.setSize(v,M)}},this.begin=function(x,v){if(d||x.toneMapping===Hn&&m.length===0)return!1;if(_=v,v!==null){let M=v.width,w=v.height;(r.width!==M||r.height!==w)&&this.setSize(M,w)}return p===!1&&x.setRenderTarget(r),g=x.toneMapping,x.toneMapping=Hn,!0},this.hasRenderPass=function(){return p},this.end=function(x,v){x.toneMapping=g,d=!0;let M=r,w=a;for(let T=0;T<m.length;T++){let R=m[T];if(R.enabled!==!1&&(R.render(x,w,M,v),R.needsSwap!==!1)){let y=M;M=w,w=y}}if(f!==x.outputColorSpace||h!==x.toneMapping){f=x.outputColorSpace,h=x.toneMapping,l.defines={},ct.getTransfer(f)===_t&&(l.defines.SRGB_TRANSFER="");let T=E1[h];T&&(l.defines[T]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,x.setRenderTarget(_),x.render(c,u),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Xf=new kt,nh=new Wi(1,1),qf=new Fr,Yf=new fo,Kf=new qr,Ef=[],Cf=[],Rf=new Float32Array(16),If=new Float32Array(9),Pf=new Float32Array(4);function pr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Ef[i];if(r===void 0&&(r=new Float32Array(i),Ef[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Gt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ht(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ec(s,e){let t=Cf[e];t===void 0&&(t=new Int32Array(e),Cf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function R1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function I1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2fv(this.addr,e),Ht(t,e)}}function P1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;s.uniform3fv(this.addr,e),Ht(t,e)}}function L1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4fv(this.addr,e),Ht(t,e)}}function D1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;Pf.set(n),s.uniformMatrix2fv(this.addr,!1,Pf),Ht(t,n)}}function N1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;If.set(n),s.uniformMatrix3fv(this.addr,!1,If),Ht(t,n)}}function U1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;Rf.set(n),s.uniformMatrix4fv(this.addr,!1,Rf),Ht(t,n)}}function F1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function O1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2iv(this.addr,e),Ht(t,e)}}function B1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;s.uniform3iv(this.addr,e),Ht(t,e)}}function z1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4iv(this.addr,e),Ht(t,e)}}function k1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function V1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2uiv(this.addr,e),Ht(t,e)}}function G1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;s.uniform3uiv(this.addr,e),Ht(t,e)}}function H1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4uiv(this.addr,e),Ht(t,e)}}function W1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(nh.compareFunction=t.isReversedDepthBuffer()?yc:vc,r=nh):r=Xf,t.setTexture2D(e||r,i)}function X1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Yf,i)}function q1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Kf,i)}function Y1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||qf,i)}function K1(s){switch(s){case 5126:return R1;case 35664:return I1;case 35665:return P1;case 35666:return L1;case 35674:return D1;case 35675:return N1;case 35676:return U1;case 5124:case 35670:return F1;case 35667:case 35671:return O1;case 35668:case 35672:return B1;case 35669:case 35673:return z1;case 5125:return k1;case 36294:return V1;case 36295:return G1;case 36296:return H1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return Y1}}function Z1(s,e){s.uniform1fv(this.addr,e)}function J1(s,e){let t=pr(e,this.size,2);s.uniform2fv(this.addr,t)}function $1(s,e){let t=pr(e,this.size,3);s.uniform3fv(this.addr,t)}function j1(s,e){let t=pr(e,this.size,4);s.uniform4fv(this.addr,t)}function Q1(s,e){let t=pr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function eg(s,e){let t=pr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function tg(s,e){let t=pr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function ng(s,e){s.uniform1iv(this.addr,e)}function ig(s,e){s.uniform2iv(this.addr,e)}function sg(s,e){s.uniform3iv(this.addr,e)}function rg(s,e){s.uniform4iv(this.addr,e)}function ag(s,e){s.uniform1uiv(this.addr,e)}function og(s,e){s.uniform2uiv(this.addr,e)}function cg(s,e){s.uniform3uiv(this.addr,e)}function lg(s,e){s.uniform4uiv(this.addr,e)}function hg(s,e,t){let n=this.cache,i=e.length,r=Ec(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=nh:a=Xf;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function ug(s,e,t){let n=this.cache,i=e.length,r=Ec(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Yf,r[a])}function fg(s,e,t){let n=this.cache,i=e.length,r=Ec(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Kf,r[a])}function dg(s,e,t){let n=this.cache,i=e.length,r=Ec(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||qf,r[a])}function pg(s){switch(s){case 5126:return Z1;case 35664:return J1;case 35665:return $1;case 35666:return j1;case 35674:return Q1;case 35675:return eg;case 35676:return tg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return sg;case 35669:case 35673:return rg;case 5125:return ag;case 36294:return og;case 36295:return cg;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return dg}}var ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=K1(t.type)}},sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pg(t.type)}},rh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},eh=/(\w+)(\])?(\[|\.)?/g;function Lf(s,e){s.seq.push(e),s.map[e.id]=e}function mg(s,e,t){let n=s.name,i=n.length;for(eh.lastIndex=0;;){let r=eh.exec(n),a=eh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Lf(t,c===void 0?new ih(o,s,e):new sh(o,s,e));break}else{let f=t.map[o];f===void 0&&(f=new rh(o),Lf(t,f)),t=f}}}var dr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);mg(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Df(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var gg=37297,xg=0;function _g(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Nf=new it;function vg(s){ct._getMatrix(Nf,ct.workingColorSpace,s);let e=`mat3( ${Nf.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(s)){case Dr:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Uf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+_g(s.getShaderSource(e),o)}else return r}function yg(s,e){let t=vg(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Mg={[Il]:"Linear",[Pl]:"Reinhard",[Ll]:"Cineon",[Dl]:"ACESFilmic",[Ul]:"AgX",[la]:"Neutral",[Nl]:"Custom"};function bg(s,e){let t=Mg[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bc=new V;function Sg(){ct.getLuminanceCoefficients(bc);let s=bc.x.toFixed(4),e=bc.y.toFixed(4),t=bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function wg(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ag(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function _a(s){return s!==""}function Ff(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Of(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Eg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(s){return s.replace(Eg,Rg)}var Cg=new Map;function Rg(s,e){let t=st[e];if(t===void 0){let n=Cg.get(e);if(n!==void 0)t=st[n],Ve('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ah(t)}var Ig=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bf(s){return s.replace(Ig,Pg)}function Pg(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function zf(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Lg={[xs]:"SHADOWMAP_TYPE_PCF",[or]:"SHADOWMAP_TYPE_VSM"};function Dg(s){return Lg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ng={[qi]:"ENVMAP_TYPE_CUBE",[_s]:"ENVMAP_TYPE_CUBE",[ha]:"ENVMAP_TYPE_CUBE_UV"};function Ug(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":Ng[s.envMapMode]||"ENVMAP_TYPE_CUBE"}var Fg={[_s]:"ENVMAP_MODE_REFRACTION"};function Og(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Fg[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bg={[Ro]:"ENVMAP_BLENDING_MULTIPLY",[ef]:"ENVMAP_BLENDING_MIX",[tf]:"ENVMAP_BLENDING_ADD"};function zg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Bg[s.combine]||"ENVMAP_BLENDING_NONE"}function kg(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Vg(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Dg(t),c=Ug(t),u=Og(t),f=zg(t),h=kg(t),d=Tg(t),g=wg(r),_=i.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_a).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_a).join(`
`),p.length>0&&(p+=`
`)):(m=[zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),p=[zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hn?"#define TONE_MAPPING":"",t.toneMapping!==Hn?st.tonemapping_pars_fragment:"",t.toneMapping!==Hn?bg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,yg("linearToOutputTexel",t.outputColorSpace),Sg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_a).join(`
`)),a=ah(a),a=Ff(a,t),a=Of(a,t),o=ah(o),o=Ff(o,t),o=Of(o,t),a=Bf(a),o=Bf(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=x+m+a,M=x+p+o,w=Df(i,i.VERTEX_SHADER,v),T=Df(i,i.FRAGMENT_SHADER,M);i.attachShader(_,w),i.attachShader(_,T),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function R(A){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(_)||"",B=i.getShaderInfoLog(w)||"",L=i.getShaderInfoLog(T)||"",U=N.trim(),F=B.trim(),D=L.trim(),H=!0,C=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,w,T);else{let W=Uf(i,w,"vertex"),$=Uf(i,T,"fragment");qe("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+U+`
`+W+`
`+$)}else U!==""?Ve("WebGLProgram: Program Info Log:",U):(F===""||D==="")&&(C=!1);C&&(A.diagnostics={runnable:H,programLog:U,vertexShader:{log:F,prefix:m},fragmentShader:{log:D,prefix:p}})}i.deleteShader(w),i.deleteShader(T),y=new dr(i,_),b=Ag(i,_)}let y;this.getUniforms=function(){return y===void 0&&R(this),y};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(_,gg)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=T,this}var Gg=0,oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ch(e),t.set(e,n)),n}},ch=class{constructor(e){this.id=Gg++,this.code=e,this.usedTimes=0}};function Hg(s,e,t,n,i,r){let a=new er,o=new oh,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function _(y,b,I,A,N){let B=A.fog,L=N.geometry,U=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,F=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,D=e.get(y.envMap||U,F),H=D&&D.mapping===ha?D.image.height:null,C=d[y.type];y.precision!==null&&(h=n.getMaxPrecision(y.precision),h!==y.precision&&Ve("WebGLProgram.getParameters:",y.precision,"not supported, using",h,"instead."));let W=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,$=W!==void 0?W.length:0,j=0;L.morphAttributes.position!==void 0&&(j=1),L.morphAttributes.normal!==void 0&&(j=2),L.morphAttributes.color!==void 0&&(j=3);let re,xe,ie,k;if(C){let ot=oi[C];re=ot.vertexShader,xe=ot.fragmentShader}else re=y.vertexShader,xe=y.fragmentShader,o.update(y),ie=o.getVertexShaderID(y),k=o.getFragmentShaderID(y);let G=s.getRenderTarget(),K=s.state.buffers.depth.getReversed(),ae=N.isInstancedMesh===!0,se=N.isBatchedMesh===!0,de=!!y.map,ge=!!y.matcap,he=!!D,Ue=!!y.aoMap,ue=!!y.lightMap,le=!!y.bumpMap,fe=!!y.normalMap,O=!!y.displacementMap,ft=!!y.emissiveMap,Fe=!!y.metalnessMap,ut=!!y.roughnessMap,Ie=y.anisotropy>0,P=y.clearcoat>0,S=y.dispersion>0,q=y.iridescence>0,te=y.sheen>0,oe=y.transmission>0,ee=Ie&&!!y.anisotropyMap,Te=P&&!!y.clearcoatMap,Me=P&&!!y.clearcoatNormalMap,Re=P&&!!y.clearcoatRoughnessMap,He=q&&!!y.iridescenceMap,pe=q&&!!y.iridescenceThicknessMap,ve=te&&!!y.sheenColorMap,Pe=te&&!!y.sheenRoughnessMap,De=!!y.specularMap,Ae=!!y.specularColorMap,Qe=!!y.specularIntensityMap,X=oe&&!!y.transmissionMap,ye=oe&&!!y.thicknessMap,_e=!!y.gradientMap,be=!!y.alphaMap,me=y.alphaTest>0,ne=!!y.alphaHash,Le=!!y.extensions,Ye=Hn;y.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ye=s.toneMapping);let mt={shaderID:C,shaderType:y.type,shaderName:y.name,vertexShader:re,fragmentShader:xe,defines:y.defines,customVertexShaderID:ie,customFragmentShaderID:k,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:h,batching:se,batchingColor:se&&N._colorsTexture!==null,instancing:ae,instancingColor:ae&&N.instanceColor!==null,instancingMorph:ae&&N.morphTexture!==null,outputColorSpace:G===null?s.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Zt,alphaToCoverage:!!y.alphaToCoverage,map:de,matcap:ge,envMap:he,envMapMode:he&&D.mapping,envMapCubeUVHeight:H,aoMap:Ue,lightMap:ue,bumpMap:le,normalMap:fe,displacementMap:O,emissiveMap:ft,normalMapObjectSpace:fe&&y.normalMapType===af,normalMapTangentSpace:fe&&y.normalMapType===_c,metalnessMap:Fe,roughnessMap:ut,anisotropy:Ie,anisotropyMap:ee,clearcoat:P,clearcoatMap:Te,clearcoatNormalMap:Me,clearcoatRoughnessMap:Re,dispersion:S,iridescence:q,iridescenceMap:He,iridescenceThicknessMap:pe,sheen:te,sheenColorMap:ve,sheenRoughnessMap:Pe,specularMap:De,specularColorMap:Ae,specularIntensityMap:Qe,transmission:oe,transmissionMap:X,thicknessMap:ye,gradientMap:_e,opaque:y.transparent===!1&&y.blending===as&&y.alphaToCoverage===!1,alphaMap:be,alphaTest:me,alphaHash:ne,combine:y.combine,mapUv:de&&g(y.map.channel),aoMapUv:Ue&&g(y.aoMap.channel),lightMapUv:ue&&g(y.lightMap.channel),bumpMapUv:le&&g(y.bumpMap.channel),normalMapUv:fe&&g(y.normalMap.channel),displacementMapUv:O&&g(y.displacementMap.channel),emissiveMapUv:ft&&g(y.emissiveMap.channel),metalnessMapUv:Fe&&g(y.metalnessMap.channel),roughnessMapUv:ut&&g(y.roughnessMap.channel),anisotropyMapUv:ee&&g(y.anisotropyMap.channel),clearcoatMapUv:Te&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:Me&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:He&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&g(y.sheenRoughnessMap.channel),specularMapUv:De&&g(y.specularMap.channel),specularColorMapUv:Ae&&g(y.specularColorMap.channel),specularIntensityMapUv:Qe&&g(y.specularIntensityMap.channel),transmissionMapUv:X&&g(y.transmissionMap.channel),thicknessMapUv:ye&&g(y.thicknessMap.channel),alphaMapUv:be&&g(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(fe||Ie),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(de||be),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&fe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:K,skinning:N.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:j,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ye,decodeVideoTexture:de&&y.map.isVideoTexture===!0&&ct.getTransfer(y.map.colorSpace)===_t,decodeVideoTextureEmissive:ft&&y.emissiveMap.isVideoTexture===!0&&ct.getTransfer(y.emissiveMap.colorSpace)===_t,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Lt,flipSided:y.side===Qt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Le&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&y.extensions.multiDraw===!0||se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return mt.vertexUv1s=l.has(1),mt.vertexUv2s=l.has(2),mt.vertexUv3s=l.has(3),l.clear(),mt}function m(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)b.push(I),b.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(p(b,y),x(b,y),b.push(s.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function p(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function x(y,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){let b=d[y.type],I;if(b){let A=oi[b];I=vf.clone(A.uniforms)}else I=y.uniforms;return I}function M(y,b){let I=u.get(b);return I!==void 0?++I.usedTimes:(I=new Vg(s,b,y,i),c.push(I),u.set(b,I)),I}function w(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function T(y){o.remove(y)}function R(){o.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:v,acquireProgram:M,releaseProgram:w,releaseShaderCache:T,programs:c,dispose:R}}function Wg(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Xg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function kf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Vf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,g,_,m,p){let x=s[e];return x===void 0?(x={id:h.id,object:h,geometry:d,material:g,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:p},s[e]=x):(x.id=h.id,x.object=h,x.geometry=d,x.material=g,x.materialVariant=a(h),x.groupOrder=_,x.renderOrder=h.renderOrder,x.z=m,x.group=p),e++,x}function l(h,d,g,_,m,p){let x=o(h,d,g,_,m,p);g.transmission>0?n.push(x):g.transparent===!0?i.push(x):t.push(x)}function c(h,d,g,_,m,p){let x=o(h,d,g,_,m,p);g.transmission>0?n.unshift(x):g.transparent===!0?i.unshift(x):t.unshift(x)}function u(h,d){t.length>1&&t.sort(h||Xg),n.length>1&&n.sort(d||kf),i.length>1&&i.sort(d||kf)}function f(){for(let h=e,d=s.length;h<d;h++){let g=s[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:u}}function qg(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Vf,s.set(n,[a])):i>=r.length?(a=new Vf,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Yg(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Se};break;case"SpotLight":t={position:new V,direction:new V,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new V,halfWidth:new V,halfHeight:new V};break}return s[e.id]=t,t}}}function Kg(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Zg=0;function Jg(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function $g(s){let e=new Yg,t=Kg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let i=new V,r=new tt,a=new tt;function o(c){let u=0,f=0,h=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,x=0,v=0,M=0,w=0,T=0,R=0;c.sort(Jg);for(let b=0,I=c.length;b<I;b++){let A=c[b],N=A.color,B=A.intensity,L=A.distance,U=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===ys?U=A.shadow.map.texture:U=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=N.r*B,f+=N.g*B,h+=N.b*B;else if(A.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(A.sh.coefficients[F],B);R++}else if(A.isDirectionalLight){let F=e.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let D=A.shadow,H=t.get(A);H.shadowIntensity=D.intensity,H.shadowBias=D.bias,H.shadowNormalBias=D.normalBias,H.shadowRadius=D.radius,H.shadowMapSize=D.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=A.shadow.matrix,x++}n.directional[d]=F,d++}else if(A.isSpotLight){let F=e.get(A);F.position.setFromMatrixPosition(A.matrixWorld),F.color.copy(N).multiplyScalar(B),F.distance=L,F.coneCos=Math.cos(A.angle),F.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),F.decay=A.decay,n.spot[_]=F;let D=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,D.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[_]=D.matrix,A.castShadow){let H=t.get(A);H.shadowIntensity=D.intensity,H.shadowBias=D.bias,H.shadowNormalBias=D.normalBias,H.shadowRadius=D.radius,H.shadowMapSize=D.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=U,M++}_++}else if(A.isRectAreaLight){let F=e.get(A);F.color.copy(N).multiplyScalar(B),F.halfWidth.set(A.width*.5,0,0),F.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=F,m++}else if(A.isPointLight){let F=e.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),F.distance=A.distance,F.decay=A.decay,A.castShadow){let D=A.shadow,H=t.get(A);H.shadowIntensity=D.intensity,H.shadowBias=D.bias,H.shadowNormalBias=D.normalBias,H.shadowRadius=D.radius,H.shadowMapSize=D.mapSize,H.shadowCameraNear=D.camera.near,H.shadowCameraFar=D.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=A.shadow.matrix,v++}n.point[g]=F,g++}else if(A.isHemisphereLight){let F=e.get(A);F.skyColor.copy(A.color).multiplyScalar(B),F.groundColor.copy(A.groundColor).multiplyScalar(B),n.hemi[p]=F,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let y=n.hash;(y.directionalLength!==d||y.pointLength!==g||y.spotLength!==_||y.rectAreaLength!==m||y.hemiLength!==p||y.numDirectionalShadows!==x||y.numPointShadows!==v||y.numSpotShadows!==M||y.numSpotMaps!==w||y.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=M+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,y.directionalLength=d,y.pointLength=g,y.spotLength=_,y.rectAreaLength=m,y.hemiLength=p,y.numDirectionalShadows=x,y.numPointShadows=v,y.numSpotShadows=M,y.numSpotMaps=w,y.numLightProbes=R,n.version=Zg++)}function l(c,u){let f=0,h=0,d=0,g=0,_=0,m=u.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let v=c[p];if(v.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),f++}else if(v.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let M=n.point[h];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Gf(s){let e=new $g(s),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function jg(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Gf(s),e.set(i,[o])):r>=a.length?(o=new Gf(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ex=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,tx=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],nx=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Hf=new tt,xa=new V,th=new V;function ix(s,e,t){let n=new sr,i=new We,r=new We,a=new At,o=new _o,l=new vo,c={},u=t.maxTextureSize,f={[Gn]:Qt,[Qt]:Gn,[Lt]:Lt},h=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:Qg,fragmentShader:ex}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new pt;g.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ht(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xs;let p=this.type;this.render=function(T,R,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Uu&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=xs);let b=s.getRenderTarget(),I=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),N=s.state;N.setBlending(si),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=p!==this.type;B&&R.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=T.length;L<U;L++){let F=T[L],D=F.shadow;if(D===void 0){Ve("WebGLShadowMap:",F,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);let H=D.getFrameExtents();i.multiply(H),r.copy(D.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/H.x),i.x=r.x*H.x,D.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/H.y),i.y=r.y*H.y,D.mapSize.y=r.y));let C=s.state.buffers.depth.getReversed();if(D.camera._reversedDepth=C,D.map===null||B===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===or){if(F.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Tn(i.x,i.y,{format:ys,type:ri,minFilter:Ut,magFilter:Ut,generateMipmaps:!1}),D.map.texture.name=F.name+".shadowMap",D.map.depthTexture=new Wi(i.x,i.y,An),D.map.depthTexture.name=F.name+".shadowMapDepth",D.map.depthTexture.format=jn,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Nt,D.map.depthTexture.magFilter=Nt}else F.isPointLight?(D.map=new Tc(i.x),D.map.depthTexture=new go(i.x,Xn)):(D.map=new Tn(i.x,i.y),D.map.depthTexture=new Wi(i.x,i.y,Xn)),D.map.depthTexture.name=F.name+".shadowMap",D.map.depthTexture.format=jn,this.type===xs?(D.map.depthTexture.compareFunction=C?yc:vc,D.map.depthTexture.minFilter=Ut,D.map.depthTexture.magFilter=Ut):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Nt,D.map.depthTexture.magFilter=Nt);D.camera.updateProjectionMatrix()}let W=D.map.isWebGLCubeRenderTarget?6:1;for(let $=0;$<W;$++){if(D.map.isWebGLCubeRenderTarget)s.setRenderTarget(D.map,$),s.clear();else{$===0&&(s.setRenderTarget(D.map),s.clear());let j=D.getViewport($);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),N.viewport(a)}if(F.isPointLight){let j=D.camera,re=D.matrix,xe=F.distance||j.far;xe!==j.far&&(j.far=xe,j.updateProjectionMatrix()),xa.setFromMatrixPosition(F.matrixWorld),j.position.copy(xa),th.copy(j.position),th.add(tx[$]),j.up.copy(nx[$]),j.lookAt(th),j.updateMatrixWorld(),re.makeTranslation(-xa.x,-xa.y,-xa.z),Hf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Hf,j.coordinateSystem,j.reversedDepth)}else D.updateMatrices(F);n=D.getFrustum(),M(R,y,D.camera,F,this.type)}D.isPointLightShadow!==!0&&this.type===or&&x(D,y),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(b,I,A)};function x(T,R){let y=e.update(_);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Tn(i.x,i.y,{format:ys,type:ri})),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(R,null,y,h,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(R,null,y,d,_,null)}function v(T,R,y,b){let I=null,A=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)I=A;else if(I=y.isPointLight===!0?l:o,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let N=I.uuid,B=R.uuid,L=c[N];L===void 0&&(L={},c[N]=L);let U=L[B];U===void 0&&(U=I.clone(),L[B]=U,R.addEventListener("dispose",w)),I=U}if(I.visible=R.visible,I.wireframe=R.wireframe,b===or?I.side=R.shadowSide!==null?R.shadowSide:R.side:I.side=R.shadowSide!==null?R.shadowSide:f[R.side],I.alphaMap=R.alphaMap,I.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,I.map=R.map,I.clipShadows=R.clipShadows,I.clippingPlanes=R.clippingPlanes,I.clipIntersection=R.clipIntersection,I.displacementMap=R.displacementMap,I.displacementScale=R.displacementScale,I.displacementBias=R.displacementBias,I.wireframeLinewidth=R.wireframeLinewidth,I.linewidth=R.linewidth,y.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let N=s.properties.get(I);N.light=y}return I}function M(T,R,y,b,I){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===or)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let B=e.update(T),L=T.material;if(Array.isArray(L)){let U=B.groups;for(let F=0,D=U.length;F<D;F++){let H=U[F],C=L[H.materialIndex];if(C&&C.visible){let W=v(T,C,b,I);T.onBeforeShadow(s,T,R,y,B,W,H),s.renderBufferDirect(y,null,B,W,T,H),T.onAfterShadow(s,T,R,y,B,W,H)}}}else if(L.visible){let U=v(T,L,b,I);T.onBeforeShadow(s,T,R,y,B,U,null),s.renderBufferDirect(y,null,B,U,T,null),T.onAfterShadow(s,T,R,y,B,U,null)}}let N=T.children;for(let B=0,L=N.length;B<L;B++)M(N[B],R,y,b,I)}function w(T){T.target.removeEventListener("dispose",w);for(let y in c){let b=c[y],I=T.target.uuid;I in b&&(b[I].dispose(),delete b[I])}}}function sx(s,e){function t(){let X=!1,ye=new At,_e=null,be=new At(0,0,0,0);return{setMask:function(me){_e!==me&&!X&&(s.colorMask(me,me,me,me),_e=me)},setLocked:function(me){X=me},setClear:function(me,ne,Le,Ye,mt){mt===!0&&(me*=Ye,ne*=Ye,Le*=Ye),ye.set(me,ne,Le,Ye),be.equals(ye)===!1&&(s.clearColor(me,ne,Le,Ye),be.copy(ye))},reset:function(){X=!1,_e=null,be.set(-1,0,0,0)}}}function n(){let X=!1,ye=!1,_e=null,be=null,me=null;return{setReversed:function(ne){if(ye!==ne){let Le=e.get("EXT_clip_control");ne?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),ye=ne;let Ye=me;me=null,this.setClear(Ye)}},getReversed:function(){return ye},setTest:function(ne){ne?G(s.DEPTH_TEST):K(s.DEPTH_TEST)},setMask:function(ne){_e!==ne&&!X&&(s.depthMask(ne),_e=ne)},setFunc:function(ne){if(ye&&(ne=gf[ne]),be!==ne){switch(ne){case no:s.depthFunc(s.NEVER);break;case io:s.depthFunc(s.ALWAYS);break;case so:s.depthFunc(s.LESS);break;case os:s.depthFunc(s.LEQUAL);break;case ro:s.depthFunc(s.EQUAL);break;case ao:s.depthFunc(s.GEQUAL);break;case oo:s.depthFunc(s.GREATER);break;case co:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}be=ne}},setLocked:function(ne){X=ne},setClear:function(ne){me!==ne&&(me=ne,ye&&(ne=1-ne),s.clearDepth(ne))},reset:function(){X=!1,_e=null,be=null,me=null,ye=!1}}}function i(){let X=!1,ye=null,_e=null,be=null,me=null,ne=null,Le=null,Ye=null,mt=null;return{setTest:function(ot){X||(ot?G(s.STENCIL_TEST):K(s.STENCIL_TEST))},setMask:function(ot){ye!==ot&&!X&&(s.stencilMask(ot),ye=ot)},setFunc:function(ot,on,z){(_e!==ot||be!==on||me!==z)&&(s.stencilFunc(ot,on,z),_e=ot,be=on,me=z)},setOp:function(ot,on,z){(ne!==ot||Le!==on||Ye!==z)&&(s.stencilOp(ot,on,z),ne=ot,Le=on,Ye=z)},setLocked:function(ot){X=ot},setClear:function(ot){mt!==ot&&(s.clearStencil(ot),mt=ot)},reset:function(){X=!1,ye=null,_e=null,be=null,me=null,ne=null,Le=null,Ye=null,mt=null}}}let r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap,u={},f={},h=new WeakMap,d=[],g=null,_=!1,m=null,p=null,x=null,v=null,M=null,w=null,T=null,R=new Se(0,0,0),y=0,b=!1,I=null,A=null,N=null,B=null,L=null,U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,D=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=D>=1):H.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=D>=2);let C=null,W={},$=s.getParameter(s.SCISSOR_BOX),j=s.getParameter(s.VIEWPORT),re=new At().fromArray($),xe=new At().fromArray(j);function ie(X,ye,_e,be){let me=new Uint8Array(4),ne=s.createTexture();s.bindTexture(X,ne),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Le=0;Le<_e;Le++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(ye,0,s.RGBA,1,1,be,0,s.RGBA,s.UNSIGNED_BYTE,me):s.texImage2D(ye+Le,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,me);return ne}let k={};k[s.TEXTURE_2D]=ie(s.TEXTURE_2D,s.TEXTURE_2D,1),k[s.TEXTURE_CUBE_MAP]=ie(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[s.TEXTURE_2D_ARRAY]=ie(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),k[s.TEXTURE_3D]=ie(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),G(s.DEPTH_TEST),a.setFunc(os),le(!1),fe(El),G(s.CULL_FACE),Ue(si);function G(X){u[X]!==!0&&(s.enable(X),u[X]=!0)}function K(X){u[X]!==!1&&(s.disable(X),u[X]=!1)}function ae(X,ye){return f[X]!==ye?(s.bindFramebuffer(X,ye),f[X]=ye,X===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=ye),X===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=ye),!0):!1}function se(X,ye){let _e=d,be=!1;if(X){_e=h.get(ye),_e===void 0&&(_e=[],h.set(ye,_e));let me=X.textures;if(_e.length!==me.length||_e[0]!==s.COLOR_ATTACHMENT0){for(let ne=0,Le=me.length;ne<Le;ne++)_e[ne]=s.COLOR_ATTACHMENT0+ne;_e.length=me.length,be=!0}}else _e[0]!==s.BACK&&(_e[0]=s.BACK,be=!0);be&&s.drawBuffers(_e)}function de(X){return g!==X?(s.useProgram(X),g=X,!0):!1}let ge={[Bi]:s.FUNC_ADD,[Ou]:s.FUNC_SUBTRACT,[Bu]:s.FUNC_REVERSE_SUBTRACT};ge[zu]=s.MIN,ge[ku]=s.MAX;let he={[Vu]:s.ZERO,[Gu]:s.ONE,[Hu]:s.SRC_COLOR,[eo]:s.SRC_ALPHA,[Zu]:s.SRC_ALPHA_SATURATE,[Yu]:s.DST_COLOR,[Xu]:s.DST_ALPHA,[Wu]:s.ONE_MINUS_SRC_COLOR,[to]:s.ONE_MINUS_SRC_ALPHA,[Ku]:s.ONE_MINUS_DST_COLOR,[qu]:s.ONE_MINUS_DST_ALPHA,[Ju]:s.CONSTANT_COLOR,[$u]:s.ONE_MINUS_CONSTANT_COLOR,[ju]:s.CONSTANT_ALPHA,[Qu]:s.ONE_MINUS_CONSTANT_ALPHA};function Ue(X,ye,_e,be,me,ne,Le,Ye,mt,ot){if(X===si){_===!0&&(K(s.BLEND),_=!1);return}if(_===!1&&(G(s.BLEND),_=!0),X!==Fu){if(X!==m||ot!==b){if((p!==Bi||M!==Bi)&&(s.blendEquation(s.FUNC_ADD),p=Bi,M=Bi),ot)switch(X){case as:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ca:s.blendFunc(s.ONE,s.ONE);break;case Cl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Rl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:qe("WebGLState: Invalid blending: ",X);break}else switch(X){case as:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ca:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Cl:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rl:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",X);break}x=null,v=null,w=null,T=null,R.set(0,0,0),y=0,m=X,b=ot}return}me=me||ye,ne=ne||_e,Le=Le||be,(ye!==p||me!==M)&&(s.blendEquationSeparate(ge[ye],ge[me]),p=ye,M=me),(_e!==x||be!==v||ne!==w||Le!==T)&&(s.blendFuncSeparate(he[_e],he[be],he[ne],he[Le]),x=_e,v=be,w=ne,T=Le),(Ye.equals(R)===!1||mt!==y)&&(s.blendColor(Ye.r,Ye.g,Ye.b,mt),R.copy(Ye),y=mt),m=X,b=!1}function ue(X,ye){X.side===Lt?K(s.CULL_FACE):G(s.CULL_FACE);let _e=X.side===Qt;ye&&(_e=!_e),le(_e),X.blending===as&&X.transparent===!1?Ue(si):Ue(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),r.setMask(X.colorWrite);let be=X.stencilWrite;o.setTest(be),be&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),ft(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?G(s.SAMPLE_ALPHA_TO_COVERAGE):K(s.SAMPLE_ALPHA_TO_COVERAGE)}function le(X){I!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),I=X)}function fe(X){X!==Du?(G(s.CULL_FACE),X!==A&&(X===El?s.cullFace(s.BACK):X===Nu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):K(s.CULL_FACE),A=X}function O(X){X!==N&&(F&&s.lineWidth(X),N=X)}function ft(X,ye,_e){X?(G(s.POLYGON_OFFSET_FILL),(B!==ye||L!==_e)&&(B=ye,L=_e,a.getReversed()&&(ye=-ye),s.polygonOffset(ye,_e))):K(s.POLYGON_OFFSET_FILL)}function Fe(X){X?G(s.SCISSOR_TEST):K(s.SCISSOR_TEST)}function ut(X){X===void 0&&(X=s.TEXTURE0+U-1),C!==X&&(s.activeTexture(X),C=X)}function Ie(X,ye,_e){_e===void 0&&(C===null?_e=s.TEXTURE0+U-1:_e=C);let be=W[_e];be===void 0&&(be={type:void 0,texture:void 0},W[_e]=be),(be.type!==X||be.texture!==ye)&&(C!==_e&&(s.activeTexture(_e),C=_e),s.bindTexture(X,ye||k[X]),be.type=X,be.texture=ye)}function P(){let X=W[C];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function S(){try{s.compressedTexImage2D(...arguments)}catch(X){qe("WebGLState:",X)}}function q(){try{s.compressedTexImage3D(...arguments)}catch(X){qe("WebGLState:",X)}}function te(){try{s.texSubImage2D(...arguments)}catch(X){qe("WebGLState:",X)}}function oe(){try{s.texSubImage3D(...arguments)}catch(X){qe("WebGLState:",X)}}function ee(){try{s.compressedTexSubImage2D(...arguments)}catch(X){qe("WebGLState:",X)}}function Te(){try{s.compressedTexSubImage3D(...arguments)}catch(X){qe("WebGLState:",X)}}function Me(){try{s.texStorage2D(...arguments)}catch(X){qe("WebGLState:",X)}}function Re(){try{s.texStorage3D(...arguments)}catch(X){qe("WebGLState:",X)}}function He(){try{s.texImage2D(...arguments)}catch(X){qe("WebGLState:",X)}}function pe(){try{s.texImage3D(...arguments)}catch(X){qe("WebGLState:",X)}}function ve(X){re.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),re.copy(X))}function Pe(X){xe.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),xe.copy(X))}function De(X,ye){let _e=c.get(ye);_e===void 0&&(_e=new WeakMap,c.set(ye,_e));let be=_e.get(X);be===void 0&&(be=s.getUniformBlockIndex(ye,X.name),_e.set(X,be))}function Ae(X,ye){let be=c.get(ye).get(X);l.get(ye)!==be&&(s.uniformBlockBinding(ye,be,X.__bindingPointIndex),l.set(ye,be))}function Qe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},C=null,W={},f={},h=new WeakMap,d=[],g=null,_=!1,m=null,p=null,x=null,v=null,M=null,w=null,T=null,R=new Se(0,0,0),y=0,b=!1,I=null,A=null,N=null,B=null,L=null,re.set(0,0,s.canvas.width,s.canvas.height),xe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:G,disable:K,bindFramebuffer:ae,drawBuffers:se,useProgram:de,setBlending:Ue,setMaterial:ue,setFlipSided:le,setCullFace:fe,setLineWidth:O,setPolygonOffset:ft,setScissorTest:Fe,activeTexture:ut,bindTexture:Ie,unbindTexture:P,compressedTexImage2D:S,compressedTexImage3D:q,texImage2D:He,texImage3D:pe,updateUBOMapping:De,uniformBlockBinding:Ae,texStorage2D:Me,texStorage3D:Re,texSubImage2D:te,texSubImage3D:oe,compressedTexSubImage2D:ee,compressedTexSubImage3D:Te,scissor:ve,viewport:Pe,reset:Qe}}function rx(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,u=new WeakMap,f,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return d?new OffscreenCanvas(P,S):$s("canvas")}function _(P,S,q){let te=1,oe=Ie(P);if((oe.width>q||oe.height>q)&&(te=q/Math.max(oe.width,oe.height)),te<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ee=Math.floor(te*oe.width),Te=Math.floor(te*oe.height);f===void 0&&(f=g(ee,Te));let Me=S?g(ee,Te):f;return Me.width=ee,Me.height=Te,Me.getContext("2d").drawImage(P,0,0,ee,Te),Ve("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ee+"x"+Te+")."),Me}else return"data"in P&&Ve("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){s.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(P,S,q,te,oe=!1){if(P!==null){if(s[P]!==void 0)return s[P];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ee=S;if(S===s.RED&&(q===s.FLOAT&&(ee=s.R32F),q===s.HALF_FLOAT&&(ee=s.R16F),q===s.UNSIGNED_BYTE&&(ee=s.R8)),S===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(ee=s.R8UI),q===s.UNSIGNED_SHORT&&(ee=s.R16UI),q===s.UNSIGNED_INT&&(ee=s.R32UI),q===s.BYTE&&(ee=s.R8I),q===s.SHORT&&(ee=s.R16I),q===s.INT&&(ee=s.R32I)),S===s.RG&&(q===s.FLOAT&&(ee=s.RG32F),q===s.HALF_FLOAT&&(ee=s.RG16F),q===s.UNSIGNED_BYTE&&(ee=s.RG8)),S===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(ee=s.RG8UI),q===s.UNSIGNED_SHORT&&(ee=s.RG16UI),q===s.UNSIGNED_INT&&(ee=s.RG32UI),q===s.BYTE&&(ee=s.RG8I),q===s.SHORT&&(ee=s.RG16I),q===s.INT&&(ee=s.RG32I)),S===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(ee=s.RGB8UI),q===s.UNSIGNED_SHORT&&(ee=s.RGB16UI),q===s.UNSIGNED_INT&&(ee=s.RGB32UI),q===s.BYTE&&(ee=s.RGB8I),q===s.SHORT&&(ee=s.RGB16I),q===s.INT&&(ee=s.RGB32I)),S===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(ee=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(ee=s.RGBA16UI),q===s.UNSIGNED_INT&&(ee=s.RGBA32UI),q===s.BYTE&&(ee=s.RGBA8I),q===s.SHORT&&(ee=s.RGBA16I),q===s.INT&&(ee=s.RGBA32I)),S===s.RGB&&(q===s.UNSIGNED_INT_5_9_9_9_REV&&(ee=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(ee=s.R11F_G11F_B10F)),S===s.RGBA){let Te=oe?Dr:ct.getTransfer(te);q===s.FLOAT&&(ee=s.RGBA32F),q===s.HALF_FLOAT&&(ee=s.RGBA16F),q===s.UNSIGNED_BYTE&&(ee=Te===_t?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT_4_4_4_4&&(ee=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(ee=s.RGB5_A1)}return(ee===s.R16F||ee===s.R32F||ee===s.RG16F||ee===s.RG32F||ee===s.RGBA16F||ee===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function M(P,S){let q;return P?S===null||S===Xn||S===hr?q=s.DEPTH24_STENCIL8:S===An?q=s.DEPTH32F_STENCIL8:S===lr&&(q=s.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Xn||S===hr?q=s.DEPTH_COMPONENT24:S===An?q=s.DEPTH_COMPONENT32F:S===lr&&(q=s.DEPTH_COMPONENT16),q}function w(P,S){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Nt&&P.minFilter!==Ut?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function T(P){let S=P.target;S.removeEventListener("dispose",T),y(S),S.isVideoTexture&&u.delete(S)}function R(P){let S=P.target;S.removeEventListener("dispose",R),I(S)}function y(P){let S=n.get(P);if(S.__webglInit===void 0)return;let q=P.source,te=h.get(q);if(te){let oe=te[S.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&b(P),Object.keys(te).length===0&&h.delete(q)}n.remove(P)}function b(P){let S=n.get(P);s.deleteTexture(S.__webglTexture);let q=P.source,te=h.get(q);delete te[S.__cacheKey],a.memory.textures--}function I(P){let S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(S.__webglFramebuffer[te]))for(let oe=0;oe<S.__webglFramebuffer[te].length;oe++)s.deleteFramebuffer(S.__webglFramebuffer[te][oe]);else s.deleteFramebuffer(S.__webglFramebuffer[te]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[te])}else{if(Array.isArray(S.__webglFramebuffer))for(let te=0;te<S.__webglFramebuffer.length;te++)s.deleteFramebuffer(S.__webglFramebuffer[te]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let te=0;te<S.__webglColorRenderbuffer.length;te++)S.__webglColorRenderbuffer[te]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[te]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let q=P.textures;for(let te=0,oe=q.length;te<oe;te++){let ee=n.get(q[te]);ee.__webglTexture&&(s.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(q[te])}n.remove(P)}let A=0;function N(){A=0}function B(){let P=A;return P>=i.maxTextures&&Ve("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),A+=1,P}function L(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function U(P,S){let q=n.get(P);if(P.isVideoTexture&&Fe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let te=P.image;if(te===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{k(q,P,S);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+S)}function F(P,S){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){k(q,P,S);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+S)}function D(P,S){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){k(q,P,S);return}t.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+S)}function H(P,S){let q=n.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&q.__version!==P.version){G(q,P,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+S)}let C={[Sn]:s.REPEAT,[Rn]:s.CLAMP_TO_EDGE,[Zs]:s.MIRRORED_REPEAT},W={[Nt]:s.NEAREST,[Lo]:s.NEAREST_MIPMAP_NEAREST,[vs]:s.NEAREST_MIPMAP_LINEAR,[Ut]:s.LINEAR,[cr]:s.LINEAR_MIPMAP_NEAREST,[Wn]:s.LINEAR_MIPMAP_LINEAR},$={[of]:s.NEVER,[ff]:s.ALWAYS,[cf]:s.LESS,[vc]:s.LEQUAL,[lf]:s.EQUAL,[yc]:s.GEQUAL,[hf]:s.GREATER,[uf]:s.NOTEQUAL};function j(P,S){if(S.type===An&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Ut||S.magFilter===cr||S.magFilter===vs||S.magFilter===Wn||S.minFilter===Ut||S.minFilter===cr||S.minFilter===vs||S.minFilter===Wn)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,C[S.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,C[S.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,C[S.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,W[S.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,W[S.minFilter]),S.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,$[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Nt||S.minFilter!==vs&&S.minFilter!==Wn||S.type===An&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function re(P,S){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",T));let te=S.source,oe=h.get(te);oe===void 0&&(oe={},h.set(te,oe));let ee=L(S);if(ee!==P.__cacheKey){oe[ee]===void 0&&(oe[ee]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,q=!0),oe[ee].usedTimes++;let Te=oe[P.__cacheKey];Te!==void 0&&(oe[P.__cacheKey].usedTimes--,Te.usedTimes===0&&b(S)),P.__cacheKey=ee,P.__webglTexture=oe[ee].texture}return q}function xe(P,S,q){return Math.floor(Math.floor(P/q)/S)}function ie(P,S,q,te){let ee=P.updateRanges;if(ee.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,q,te,S.data);else{ee.sort((pe,ve)=>pe.start-ve.start);let Te=0;for(let pe=1;pe<ee.length;pe++){let ve=ee[Te],Pe=ee[pe],De=ve.start+ve.count,Ae=xe(Pe.start,S.width,4),Qe=xe(ve.start,S.width,4);Pe.start<=De+1&&Ae===Qe&&xe(Pe.start+Pe.count-1,S.width,4)===Ae?ve.count=Math.max(ve.count,Pe.start+Pe.count-ve.start):(++Te,ee[Te]=Pe)}ee.length=Te+1;let Me=s.getParameter(s.UNPACK_ROW_LENGTH),Re=s.getParameter(s.UNPACK_SKIP_PIXELS),He=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let pe=0,ve=ee.length;pe<ve;pe++){let Pe=ee[pe],De=Math.floor(Pe.start/4),Ae=Math.ceil(Pe.count/4),Qe=De%S.width,X=Math.floor(De/S.width),ye=Ae,_e=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Qe),s.pixelStorei(s.UNPACK_SKIP_ROWS,X),t.texSubImage2D(s.TEXTURE_2D,0,Qe,X,ye,_e,q,te,S.data)}P.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Me),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Re),s.pixelStorei(s.UNPACK_SKIP_ROWS,He)}}function k(P,S,q){let te=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(te=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(te=s.TEXTURE_3D);let oe=re(P,S),ee=S.source;t.bindTexture(te,P.__webglTexture,s.TEXTURE0+q);let Te=n.get(ee);if(ee.version!==Te.__version||oe===!0){t.activeTexture(s.TEXTURE0+q);let Me=ct.getPrimaries(ct.workingColorSpace),Re=S.colorSpace===Ti?null:ct.getPrimaries(S.colorSpace),He=S.colorSpace===Ti||Me===Re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let pe=_(S.image,!1,i.maxTextureSize);pe=ut(S,pe);let ve=r.convert(S.format,S.colorSpace),Pe=r.convert(S.type),De=v(S.internalFormat,ve,Pe,S.colorSpace,S.isVideoTexture);j(te,S);let Ae,Qe=S.mipmaps,X=S.isVideoTexture!==!0,ye=Te.__version===void 0||oe===!0,_e=ee.dataReady,be=w(S,pe);if(S.isDepthTexture)De=M(S.format===Yi,S.type),ye&&(X?t.texStorage2D(s.TEXTURE_2D,1,De,pe.width,pe.height):t.texImage2D(s.TEXTURE_2D,0,De,pe.width,pe.height,0,ve,Pe,null));else if(S.isDataTexture)if(Qe.length>0){X&&ye&&t.texStorage2D(s.TEXTURE_2D,be,De,Qe[0].width,Qe[0].height);for(let me=0,ne=Qe.length;me<ne;me++)Ae=Qe[me],X?_e&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,Ae.width,Ae.height,ve,Pe,Ae.data):t.texImage2D(s.TEXTURE_2D,me,De,Ae.width,Ae.height,0,ve,Pe,Ae.data);S.generateMipmaps=!1}else X?(ye&&t.texStorage2D(s.TEXTURE_2D,be,De,pe.width,pe.height),_e&&ie(S,pe,ve,Pe)):t.texImage2D(s.TEXTURE_2D,0,De,pe.width,pe.height,0,ve,Pe,pe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){X&&ye&&t.texStorage3D(s.TEXTURE_2D_ARRAY,be,De,Qe[0].width,Qe[0].height,pe.depth);for(let me=0,ne=Qe.length;me<ne;me++)if(Ae=Qe[me],S.format!==En)if(ve!==null)if(X){if(_e)if(S.layerUpdates.size>0){let Le=Zl(Ae.width,Ae.height,S.format,S.type);for(let Ye of S.layerUpdates){let mt=Ae.data.subarray(Ye*Le/Ae.data.BYTES_PER_ELEMENT,(Ye+1)*Le/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,Ye,Ae.width,Ae.height,1,ve,mt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,Ae.width,Ae.height,pe.depth,ve,Ae.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,me,De,Ae.width,Ae.height,pe.depth,0,Ae.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?_e&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,Ae.width,Ae.height,pe.depth,ve,Pe,Ae.data):t.texImage3D(s.TEXTURE_2D_ARRAY,me,De,Ae.width,Ae.height,pe.depth,0,ve,Pe,Ae.data)}else{X&&ye&&t.texStorage2D(s.TEXTURE_2D,be,De,Qe[0].width,Qe[0].height);for(let me=0,ne=Qe.length;me<ne;me++)Ae=Qe[me],S.format!==En?ve!==null?X?_e&&t.compressedTexSubImage2D(s.TEXTURE_2D,me,0,0,Ae.width,Ae.height,ve,Ae.data):t.compressedTexImage2D(s.TEXTURE_2D,me,De,Ae.width,Ae.height,0,Ae.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?_e&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,Ae.width,Ae.height,ve,Pe,Ae.data):t.texImage2D(s.TEXTURE_2D,me,De,Ae.width,Ae.height,0,ve,Pe,Ae.data)}else if(S.isDataArrayTexture)if(X){if(ye&&t.texStorage3D(s.TEXTURE_2D_ARRAY,be,De,pe.width,pe.height,pe.depth),_e)if(S.layerUpdates.size>0){let me=Zl(pe.width,pe.height,S.format,S.type);for(let ne of S.layerUpdates){let Le=pe.data.subarray(ne*me/pe.data.BYTES_PER_ELEMENT,(ne+1)*me/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ne,pe.width,pe.height,1,ve,Pe,Le)}S.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,ve,Pe,pe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,De,pe.width,pe.height,pe.depth,0,ve,Pe,pe.data);else if(S.isData3DTexture)X?(ye&&t.texStorage3D(s.TEXTURE_3D,be,De,pe.width,pe.height,pe.depth),_e&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,ve,Pe,pe.data)):t.texImage3D(s.TEXTURE_3D,0,De,pe.width,pe.height,pe.depth,0,ve,Pe,pe.data);else if(S.isFramebufferTexture){if(ye)if(X)t.texStorage2D(s.TEXTURE_2D,be,De,pe.width,pe.height);else{let me=pe.width,ne=pe.height;for(let Le=0;Le<be;Le++)t.texImage2D(s.TEXTURE_2D,Le,De,me,ne,0,ve,Pe,null),me>>=1,ne>>=1}}else if(Qe.length>0){if(X&&ye){let me=Ie(Qe[0]);t.texStorage2D(s.TEXTURE_2D,be,De,me.width,me.height)}for(let me=0,ne=Qe.length;me<ne;me++)Ae=Qe[me],X?_e&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,ve,Pe,Ae):t.texImage2D(s.TEXTURE_2D,me,De,ve,Pe,Ae);S.generateMipmaps=!1}else if(X){if(ye){let me=Ie(pe);t.texStorage2D(s.TEXTURE_2D,be,De,me.width,me.height)}_e&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ve,Pe,pe)}else t.texImage2D(s.TEXTURE_2D,0,De,ve,Pe,pe);m(S)&&p(te),Te.__version=ee.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function G(P,S,q){if(S.image.length!==6)return;let te=re(P,S),oe=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+q);let ee=n.get(oe);if(oe.version!==ee.__version||te===!0){t.activeTexture(s.TEXTURE0+q);let Te=ct.getPrimaries(ct.workingColorSpace),Me=S.colorSpace===Ti?null:ct.getPrimaries(S.colorSpace),Re=S.colorSpace===Ti||Te===Me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let He=S.isCompressedTexture||S.image[0].isCompressedTexture,pe=S.image[0]&&S.image[0].isDataTexture,ve=[];for(let ne=0;ne<6;ne++)!He&&!pe?ve[ne]=_(S.image[ne],!0,i.maxCubemapSize):ve[ne]=pe?S.image[ne].image:S.image[ne],ve[ne]=ut(S,ve[ne]);let Pe=ve[0],De=r.convert(S.format,S.colorSpace),Ae=r.convert(S.type),Qe=v(S.internalFormat,De,Ae,S.colorSpace),X=S.isVideoTexture!==!0,ye=ee.__version===void 0||te===!0,_e=oe.dataReady,be=w(S,Pe);j(s.TEXTURE_CUBE_MAP,S);let me;if(He){X&&ye&&t.texStorage2D(s.TEXTURE_CUBE_MAP,be,Qe,Pe.width,Pe.height);for(let ne=0;ne<6;ne++){me=ve[ne].mipmaps;for(let Le=0;Le<me.length;Le++){let Ye=me[Le];S.format!==En?De!==null?X?_e&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le,0,0,Ye.width,Ye.height,De,Ye.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le,Qe,Ye.width,Ye.height,0,Ye.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le,0,0,Ye.width,Ye.height,De,Ae,Ye.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le,Qe,Ye.width,Ye.height,0,De,Ae,Ye.data)}}}else{if(me=S.mipmaps,X&&ye){me.length>0&&be++;let ne=Ie(ve[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,be,Qe,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(pe){X?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ve[ne].width,ve[ne].height,De,Ae,ve[ne].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Qe,ve[ne].width,ve[ne].height,0,De,Ae,ve[ne].data);for(let Le=0;Le<me.length;Le++){let mt=me[Le].image[ne].image;X?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le+1,0,0,mt.width,mt.height,De,Ae,mt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le+1,Qe,mt.width,mt.height,0,De,Ae,mt.data)}}else{X?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,De,Ae,ve[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Qe,De,Ae,ve[ne]);for(let Le=0;Le<me.length;Le++){let Ye=me[Le];X?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le+1,0,0,De,Ae,Ye.image[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le+1,Qe,De,Ae,Ye.image[ne])}}}m(S)&&p(s.TEXTURE_CUBE_MAP),ee.__version=oe.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function K(P,S,q,te,oe,ee){let Te=r.convert(q.format,q.colorSpace),Me=r.convert(q.type),Re=v(q.internalFormat,Te,Me,q.colorSpace),He=n.get(S),pe=n.get(q);if(pe.__renderTarget=S,!He.__hasExternalTextures){let ve=Math.max(1,S.width>>ee),Pe=Math.max(1,S.height>>ee);oe===s.TEXTURE_3D||oe===s.TEXTURE_2D_ARRAY?t.texImage3D(oe,ee,Re,ve,Pe,S.depth,0,Te,Me,null):t.texImage2D(oe,ee,Re,ve,Pe,0,Te,Me,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),ft(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,te,oe,pe.__webglTexture,0,O(S)):(oe===s.TEXTURE_2D||oe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,te,oe,pe.__webglTexture,ee),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ae(P,S,q){if(s.bindRenderbuffer(s.RENDERBUFFER,P),S.depthBuffer){let te=S.depthTexture,oe=te&&te.isDepthTexture?te.type:null,ee=M(S.stencilBuffer,oe),Te=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ft(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,O(S),ee,S.width,S.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,O(S),ee,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ee,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Te,s.RENDERBUFFER,P)}else{let te=S.textures;for(let oe=0;oe<te.length;oe++){let ee=te[oe],Te=r.convert(ee.format,ee.colorSpace),Me=r.convert(ee.type),Re=v(ee.internalFormat,Te,Me,ee.colorSpace);ft(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,O(S),Re,S.width,S.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,O(S),Re,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Re,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function se(P,S,q){let te=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let oe=n.get(S.depthTexture);if(oe.__renderTarget=S,(!oe.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),te){if(oe.__webglInit===void 0&&(oe.__webglInit=!0,S.depthTexture.addEventListener("dispose",T)),oe.__webglTexture===void 0){oe.__webglTexture=s.createTexture(),t.bindTexture(s.TEXTURE_CUBE_MAP,oe.__webglTexture),j(s.TEXTURE_CUBE_MAP,S.depthTexture);let He=r.convert(S.depthTexture.format),pe=r.convert(S.depthTexture.type),ve;S.depthTexture.format===jn?ve=s.DEPTH_COMPONENT24:S.depthTexture.format===Yi&&(ve=s.DEPTH24_STENCIL8);for(let Pe=0;Pe<6;Pe++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ve,S.width,S.height,0,He,pe,null)}}else U(S.depthTexture,0);let ee=oe.__webglTexture,Te=O(S),Me=te?s.TEXTURE_CUBE_MAP_POSITIVE_X+q:s.TEXTURE_2D,Re=S.depthTexture.format===Yi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===jn)ft(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Re,Me,ee,0,Te):s.framebufferTexture2D(s.FRAMEBUFFER,Re,Me,ee,0);else if(S.depthTexture.format===Yi)ft(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Re,Me,ee,0,Te):s.framebufferTexture2D(s.FRAMEBUFFER,Re,Me,ee,0);else throw new Error("Unknown depthTexture format")}function de(P){let S=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let te=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),te){let oe=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,te.removeEventListener("dispose",oe)};te.addEventListener("dispose",oe),S.__depthDisposeCallback=oe}S.__boundDepthTexture=te}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(q)for(let te=0;te<6;te++)se(S.__webglFramebuffer[te],P,te);else{let te=P.texture.mipmaps;te&&te.length>0?se(S.__webglFramebuffer[0],P,0):se(S.__webglFramebuffer,P,0)}else if(q){S.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[te]),S.__webglDepthbuffer[te]===void 0)S.__webglDepthbuffer[te]=s.createRenderbuffer(),ae(S.__webglDepthbuffer[te],P,!1);else{let oe=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=S.__webglDepthbuffer[te];s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,ee)}}else{let te=P.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),ae(S.__webglDepthbuffer,P,!1);else{let oe=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,ee)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ge(P,S,q){let te=n.get(P);S!==void 0&&K(te.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&de(P)}function he(P){let S=P.texture,q=n.get(P),te=n.get(S);P.addEventListener("dispose",R);let oe=P.textures,ee=P.isWebGLCubeRenderTarget===!0,Te=oe.length>1;if(Te||(te.__webglTexture===void 0&&(te.__webglTexture=s.createTexture()),te.__version=S.version,a.memory.textures++),ee){q.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer[Me]=[];for(let Re=0;Re<S.mipmaps.length;Re++)q.__webglFramebuffer[Me][Re]=s.createFramebuffer()}else q.__webglFramebuffer[Me]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer=[];for(let Me=0;Me<S.mipmaps.length;Me++)q.__webglFramebuffer[Me]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(Te)for(let Me=0,Re=oe.length;Me<Re;Me++){let He=n.get(oe[Me]);He.__webglTexture===void 0&&(He.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&ft(P)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Me=0;Me<oe.length;Me++){let Re=oe[Me];q.__webglColorRenderbuffer[Me]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[Me]);let He=r.convert(Re.format,Re.colorSpace),pe=r.convert(Re.type),ve=v(Re.internalFormat,He,pe,Re.colorSpace,P.isXRRenderTarget===!0),Pe=O(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,ve,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,q.__webglColorRenderbuffer[Me])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),ae(q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ee){t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture),j(s.TEXTURE_CUBE_MAP,S);for(let Me=0;Me<6;Me++)if(S.mipmaps&&S.mipmaps.length>0)for(let Re=0;Re<S.mipmaps.length;Re++)K(q.__webglFramebuffer[Me][Re],P,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Re);else K(q.__webglFramebuffer[Me],P,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);m(S)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let Me=0,Re=oe.length;Me<Re;Me++){let He=oe[Me],pe=n.get(He),ve=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ve=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ve,pe.__webglTexture),j(ve,He),K(q.__webglFramebuffer,P,He,s.COLOR_ATTACHMENT0+Me,ve,0),m(He)&&p(ve)}t.unbindTexture()}else{let Me=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Me=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Me,te.__webglTexture),j(Me,S),S.mipmaps&&S.mipmaps.length>0)for(let Re=0;Re<S.mipmaps.length;Re++)K(q.__webglFramebuffer[Re],P,S,s.COLOR_ATTACHMENT0,Me,Re);else K(q.__webglFramebuffer,P,S,s.COLOR_ATTACHMENT0,Me,0);m(S)&&p(Me),t.unbindTexture()}P.depthBuffer&&de(P)}function Ue(P){let S=P.textures;for(let q=0,te=S.length;q<te;q++){let oe=S[q];if(m(oe)){let ee=x(P),Te=n.get(oe).__webglTexture;t.bindTexture(ee,Te),p(ee),t.unbindTexture()}}}let ue=[],le=[];function fe(P){if(P.samples>0){if(ft(P)===!1){let S=P.textures,q=P.width,te=P.height,oe=s.COLOR_BUFFER_BIT,ee=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=n.get(P),Me=S.length>1;if(Me)for(let He=0;He<S.length;He++)t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+He,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+He,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let Re=P.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let He=0;He<S.length;He++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(oe|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(oe|=s.STENCIL_BUFFER_BIT)),Me){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Te.__webglColorRenderbuffer[He]);let pe=n.get(S[He]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,pe,0)}s.blitFramebuffer(0,0,q,te,0,0,q,te,oe,s.NEAREST),l===!0&&(ue.length=0,le.length=0,ue.push(s.COLOR_ATTACHMENT0+He),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ue.push(ee),le.push(ee),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,le)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Me)for(let He=0;He<S.length;He++){t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+He,s.RENDERBUFFER,Te.__webglColorRenderbuffer[He]);let pe=n.get(S[He]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+He,s.TEXTURE_2D,pe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let S=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function O(P){return Math.min(i.maxSamples,P.samples)}function ft(P){let S=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Fe(P){let S=a.render.frame;u.get(P)!==S&&(u.set(P,S),P.update())}function ut(P,S){let q=P.colorSpace,te=P.format,oe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Zt&&q!==Ti&&(ct.getTransfer(q)===_t?(te!==En||oe!==gn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",q)),S}function Ie(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=U,this.setTexture2DArray=F,this.setTexture3D=D,this.setTextureCube=H,this.rebindTextures=ge,this.setupRenderTarget=he,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=K,this.useMultisampledRTT=ft,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function ax(s,e){function t(n,i=Ti){let r,a=ct.getTransfer(i);if(n===gn)return s.UNSIGNED_BYTE;if(n===No)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Uo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===zl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===kl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ol)return s.BYTE;if(n===Bl)return s.SHORT;if(n===lr)return s.UNSIGNED_SHORT;if(n===Do)return s.INT;if(n===Xn)return s.UNSIGNED_INT;if(n===An)return s.FLOAT;if(n===ri)return s.HALF_FLOAT;if(n===Vl)return s.ALPHA;if(n===Gl)return s.RGB;if(n===En)return s.RGBA;if(n===jn)return s.DEPTH_COMPONENT;if(n===Yi)return s.DEPTH_STENCIL;if(n===Fo)return s.RED;if(n===Oo)return s.RED_INTEGER;if(n===ys)return s.RG;if(n===Bo)return s.RG_INTEGER;if(n===zo)return s.RGBA_INTEGER;if(n===ua||n===fa||n===da||n===pa)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ko||n===Vo||n===Go||n===Ho)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wo||n===Xo||n===qo||n===Yo||n===Ko||n===Zo||n===Jo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wo||n===Xo)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yo)return r.COMPRESSED_R11_EAC;if(n===Ko)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Zo)return r.COMPRESSED_RG11_EAC;if(n===Jo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$o||n===jo||n===Qo||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===cc||n===lc||n===hc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$o)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ec)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ic)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ac)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uc||n===fc||n===dc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===uc)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pc||n===mc||n===gc||n===xc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===pc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cx=`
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

}`,lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Yr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $t({vertexShader:ox,fragmentShader:cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hh=class extends _i{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new lh,p={},x=t.getContextAttributes(),v=null,M=null,w=[],T=[],R=new We,y=null,b=new Bt;b.viewport=new At;let I=new Bt;I.viewport=new At;let A=[b,I],N=new Co,B=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let G=w[k];return G===void 0&&(G=new tr,w[k]=G),G.getTargetRaySpace()},this.getControllerGrip=function(k){let G=w[k];return G===void 0&&(G=new tr,w[k]=G),G.getGripSpace()},this.getHand=function(k){let G=w[k];return G===void 0&&(G=new tr,w[k]=G),G.getHandSpace()};function U(k){let G=T.indexOf(k.inputSource);if(G===-1)return;let K=w[G];K!==void 0&&(K.update(k.inputSource,k.frame,c||a),K.dispatchEvent({type:k.type,data:k.inputSource}))}function F(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",D);for(let k=0;k<w.length;k++){let G=T[k];G!==null&&(T[k]=null,w[k].disconnect(G))}B=null,L=null,m.reset();for(let k in p)delete p[k];e.setRenderTarget(v),d=null,h=null,f=null,i=null,M=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(k){if(i=k,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",F),i.addEventListener("inputsourceschange",D),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,ae=null,se=null;x.depth&&(se=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=x.stencil?Yi:jn,ae=x.stencil?hr:Xn);let de={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(de),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Tn(h.textureWidth,h.textureHeight,{format:En,type:gn,depthTexture:new Wi(h.textureWidth,h.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let K={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,K),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Tn(d.framebufferWidth,d.framebufferHeight,{format:En,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ie.setContext(i),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function D(k){for(let G=0;G<k.removed.length;G++){let K=k.removed[G],ae=T.indexOf(K);ae>=0&&(T[ae]=null,w[ae].disconnect(K))}for(let G=0;G<k.added.length;G++){let K=k.added[G],ae=T.indexOf(K);if(ae===-1){for(let de=0;de<w.length;de++)if(de>=T.length){T.push(K),ae=de;break}else if(T[de]===null){T[de]=K,ae=de;break}if(ae===-1)break}let se=w[ae];se&&se.connect(K)}}let H=new V,C=new V;function W(k,G,K){H.setFromMatrixPosition(G.matrixWorld),C.setFromMatrixPosition(K.matrixWorld);let ae=H.distanceTo(C),se=G.projectionMatrix.elements,de=K.projectionMatrix.elements,ge=se[14]/(se[10]-1),he=se[14]/(se[10]+1),Ue=(se[9]+1)/se[5],ue=(se[9]-1)/se[5],le=(se[8]-1)/se[0],fe=(de[8]+1)/de[0],O=ge*le,ft=ge*fe,Fe=ae/(-le+fe),ut=Fe*-le;if(G.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(ut),k.translateZ(Fe),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),se[10]===-1)k.projectionMatrix.copy(G.projectionMatrix),k.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let Ie=ge+Fe,P=he+Fe,S=O-ut,q=ft+(ae-ut),te=Ue*he/P*Ie,oe=ue*he/P*Ie;k.projectionMatrix.makePerspective(S,q,te,oe,Ie,P),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function $(k,G){G===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(G.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(i===null)return;let G=k.near,K=k.far;m.texture!==null&&(m.depthNear>0&&(G=m.depthNear),m.depthFar>0&&(K=m.depthFar)),N.near=I.near=b.near=G,N.far=I.far=b.far=K,(B!==N.near||L!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,L=N.far),N.layers.mask=k.layers.mask|6,b.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;let ae=k.parent,se=N.cameras;$(N,ae);for(let de=0;de<se.length;de++)$(se[de],ae);se.length===2?W(N,b,I):N.projectionMatrix.copy(b.projectionMatrix),j(k,N,ae)};function j(k,G,K){K===null?k.matrix.copy(G.matrixWorld):(k.matrix.copy(K.matrixWorld),k.matrix.invert(),k.matrix.multiply(G.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(G.projectionMatrix),k.projectionMatrixInverse.copy(G.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=hs*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(k){l=k,h!==null&&(h.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(k){return p[k]};let re=null;function xe(k,G){if(u=G.getViewerPose(c||a),g=G,u!==null){let K=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let ae=!1;K.length!==N.cameras.length&&(N.cameras.length=0,ae=!0);for(let he=0;he<K.length;he++){let Ue=K[he],ue=null;if(d!==null)ue=d.getViewport(Ue);else{let fe=f.getViewSubImage(h,Ue);ue=fe.viewport,he===0&&(e.setRenderTargetTextures(M,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(M))}let le=A[he];le===void 0&&(le=new Bt,le.layers.enable(he),le.viewport=new At,A[he]=le),le.matrix.fromArray(Ue.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Ue.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(ue.x,ue.y,ue.width,ue.height),he===0&&(N.matrix.copy(le.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ae===!0&&N.cameras.push(le)}let se=i.enabledFeatures;if(se&&se.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let he=f.getDepthInformation(K[0]);he&&he.isValid&&he.texture&&m.init(he,i.renderState)}if(se&&se.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let he=0;he<K.length;he++){let Ue=K[he].camera;if(Ue){let ue=p[Ue];ue||(ue=new Yr,p[Ue]=ue);let le=f.getCameraImage(Ue);ue.sourceTexture=le}}}}for(let K=0;K<w.length;K++){let ae=T[K],se=w[K];ae!==null&&se!==void 0&&se.update(ae,G,c||a)}re&&re(k,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),g=null}let ie=new Wf;ie.setAnimationLoop(xe),this.setAnimationLoop=function(k){re=k},this.dispose=function(){}}},Ss=new In,lx=new tt;function hx(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ql(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,v,M){p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),v=x.envMap,M=x.envMapRotation;v&&(m.envMap.value=v,Ss.copy(M),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),m.envMapRotation.value.setFromMatrix4(lx.makeRotationFromEuler(Ss)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ux(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,v){let M=v.program;n.uniformBlockBinding(x,M)}function c(x,v){let M=i[x.id];M===void 0&&(g(x),M=u(x),i[x.id]=M,x.addEventListener("dispose",m));let w=v.program;n.updateUBOMapping(x,w);let T=e.render.frame;r[x.id]!==T&&(h(x),r[x.id]=T)}function u(x){let v=f();x.__bindingPointIndex=v;let M=s.createBuffer(),w=x.__size,T=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,w,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,M),M}function f(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){let v=i[x.id],M=x.uniforms,w=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let T=0,R=M.length;T<R;T++){let y=Array.isArray(M[T])?M[T]:[M[T]];for(let b=0,I=y.length;b<I;b++){let A=y[b];if(d(A,T,b,w)===!0){let N=A.__offset,B=Array.isArray(A.value)?A.value:[A.value],L=0;for(let U=0;U<B.length;U++){let F=B[U],D=_(F);typeof F=="number"||typeof F=="boolean"?(A.__data[0]=F,s.bufferSubData(s.UNIFORM_BUFFER,N+L,A.__data)):F.isMatrix3?(A.__data[0]=F.elements[0],A.__data[1]=F.elements[1],A.__data[2]=F.elements[2],A.__data[3]=0,A.__data[4]=F.elements[3],A.__data[5]=F.elements[4],A.__data[6]=F.elements[5],A.__data[7]=0,A.__data[8]=F.elements[6],A.__data[9]=F.elements[7],A.__data[10]=F.elements[8],A.__data[11]=0):(F.toArray(A.__data,L),L+=D.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(x,v,M,w){let T=x.value,R=v+"_"+M;if(w[R]===void 0)return typeof T=="number"||typeof T=="boolean"?w[R]=T:w[R]=T.clone(),!0;{let y=w[R];if(typeof T=="number"||typeof T=="boolean"){if(y!==T)return w[R]=T,!0}else if(y.equals(T)===!1)return y.copy(T),!0}return!1}function g(x){let v=x.uniforms,M=0,w=16;for(let R=0,y=v.length;R<y;R++){let b=Array.isArray(v[R])?v[R]:[v[R]];for(let I=0,A=b.length;I<A;I++){let N=b[I],B=Array.isArray(N.value)?N.value:[N.value];for(let L=0,U=B.length;L<U;L++){let F=B[L],D=_(F),H=M%w,C=H%D.boundary,W=H+C;M+=C,W!==0&&w-W<D.storage&&(M+=w-W),N.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=D.storage}}}let T=M%w;return T>0&&(M+=w-T),x.__size=M,x.__cache={},this}function _(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ve("WebGLRenderer: Unsupported uniform value type.",x),v}function m(x){let v=x.target;v.removeEventListener("dispose",m);let M=a.indexOf(v.__bindingPointIndex);a.splice(M,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let x in i)s.deleteBuffer(i[x]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}var fx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ai=null;function dx(){return ai===null&&(ai=new Vi(fx,16,16,ys,ri),ai.name="DFG_LUT",ai.minFilter=Ut,ai.magFilter=Ut,ai.wrapS=Rn,ai.wrapT=Rn,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}var wc=class{constructor(e={}){let{canvas:t=df(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=gn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=d,m=new Set([zo,Bo,Oo]),p=new Set([gn,Xn,lr,hr,No,Uo]),x=new Uint32Array(4),v=new Int32Array(4),M=null,w=null,T=[],R=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,I=!1;this._outputColorSpace=Rt;let A=0,N=0,B=null,L=-1,U=null,F=new At,D=new At,H=null,C=new Se(0),W=0,$=t.width,j=t.height,re=1,xe=null,ie=null,k=new At(0,0,$,j),G=new At(0,0,$,j),K=!1,ae=new sr,se=!1,de=!1,ge=new tt,he=new V,Ue=new At,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function fe(){return B===null?re:1}let O=n;function ft(E,Y){return t.getContext(E,Y)}try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",mt,!1),O===null){let Y="webgl2";if(O=ft(Y,E),O===null)throw ft(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw qe("WebGLRenderer: "+E.message),E}let Fe,ut,Ie,P,S,q,te,oe,ee,Te,Me,Re,He,pe,ve,Pe,De,Ae,Qe,X,ye,_e,be;function me(){Fe=new M1(O),Fe.init(),ye=new ax(O,Fe),ut=new d1(O,Fe,e,ye),Ie=new sx(O,Fe),ut.reversedDepthBuffer&&h&&Ie.buffers.depth.setReversed(!0),P=new T1(O),S=new Wg,q=new rx(O,Fe,Ie,S,ut,ye,P),te=new y1(b),oe=new Rp(O),_e=new u1(O,oe),ee=new b1(O,oe,P,_e),Te=new A1(O,ee,oe,_e,P),Ae=new w1(O,ut,q),ve=new p1(S),Me=new Hg(b,te,Fe,ut,_e,ve),Re=new hx(b,S),He=new qg,pe=new jg(Fe),De=new h1(b,te,Ie,Te,g,l),Pe=new ix(b,Te,ut),be=new ux(O,P,ut,Ie),Qe=new f1(O,Fe,P),X=new S1(O,Fe,P),P.programs=Me.programs,b.capabilities=ut,b.extensions=Fe,b.properties=S,b.renderLists=He,b.shadowMap=Pe,b.state=Ie,b.info=P}me(),_!==gn&&(y=new C1(_,t.width,t.height,i,r));let ne=new hh(b,O);this.xr=ne,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=Fe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Fe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(E){E!==void 0&&(re=E,this.setSize($,j,!1))},this.getSize=function(E){return E.set($,j)},this.setSize=function(E,Y,Q=!0){if(ne.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}$=E,j=Y,t.width=Math.floor(E*re),t.height=Math.floor(Y*re),Q===!0&&(t.style.width=E+"px",t.style.height=Y+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,E,Y)},this.getDrawingBufferSize=function(E){return E.set($*re,j*re).floor()},this.setDrawingBufferSize=function(E,Y,Q){$=E,j=Y,re=Q,t.width=Math.floor(E*Q),t.height=Math.floor(Y*Q),this.setViewport(0,0,E,Y)},this.setEffects=function(E){if(_===gn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let Y=0;Y<E.length;Y++)if(E[Y].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(F)},this.getViewport=function(E){return E.copy(k)},this.setViewport=function(E,Y,Q,J){E.isVector4?k.set(E.x,E.y,E.z,E.w):k.set(E,Y,Q,J),Ie.viewport(F.copy(k).multiplyScalar(re).round())},this.getScissor=function(E){return E.copy(G)},this.setScissor=function(E,Y,Q,J){E.isVector4?G.set(E.x,E.y,E.z,E.w):G.set(E,Y,Q,J),Ie.scissor(D.copy(G).multiplyScalar(re).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(E){Ie.setScissorTest(K=E)},this.setOpaqueSort=function(E){xe=E},this.setTransparentSort=function(E){ie=E},this.getClearColor=function(E){return E.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(E=!0,Y=!0,Q=!0){let J=0;if(E){let Z=!1;if(B!==null){let Ee=B.texture.format;Z=m.has(Ee)}if(Z){let Ee=B.texture.type,Ne=p.has(Ee),Ce=De.getClearColor(),Be=De.getClearAlpha(),ke=Ce.r,nt=Ce.g,rt=Ce.b;Ne?(x[0]=ke,x[1]=nt,x[2]=rt,x[3]=Be,O.clearBufferuiv(O.COLOR,0,x)):(v[0]=ke,v[1]=nt,v[2]=rt,v[3]=Be,O.clearBufferiv(O.COLOR,0,v))}else J|=O.COLOR_BUFFER_BIT}Y&&(J|=O.DEPTH_BUFFER_BIT),Q&&(J|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&O.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",mt,!1),De.dispose(),He.dispose(),pe.dispose(),S.dispose(),te.dispose(),Te.dispose(),_e.dispose(),be.dispose(),Me.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Ke),ne.removeEventListener("sessionend",Je),vt.stop()};function Le(E){E.preventDefault(),Nr("WebGLRenderer: Context Lost."),I=!0}function Ye(){Nr("WebGLRenderer: Context Restored."),I=!1;let E=P.autoReset,Y=Pe.enabled,Q=Pe.autoUpdate,J=Pe.needsUpdate,Z=Pe.type;me(),P.autoReset=E,Pe.enabled=Y,Pe.autoUpdate=Q,Pe.needsUpdate=J,Pe.type=Z}function mt(E){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ot(E){let Y=E.target;Y.removeEventListener("dispose",ot),on(Y)}function on(E){z(E),S.remove(E)}function z(E){let Y=S.get(E).programs;Y!==void 0&&(Y.forEach(function(Q){Me.releaseProgram(Q)}),E.isShaderMaterial&&Me.releaseShaderCache(E))}this.renderBufferDirect=function(E,Y,Q,J,Z,Ee){Y===null&&(Y=ue);let Ne=Z.isMesh&&Z.matrixWorld.determinant()<0,Ce=kc(E,Y,Q,J,Z);Ie.setMaterial(J,Ne);let Be=Q.index,ke=1;if(J.wireframe===!0){if(Be=ee.getWireframeAttribute(Q),Be===void 0)return;ke=2}let nt=Q.drawRange,rt=Q.attributes.position,Ge=nt.start*ke,bt=(nt.start+nt.count)*ke;Ee!==null&&(Ge=Math.max(Ge,Ee.start*ke),bt=Math.min(bt,(Ee.start+Ee.count)*ke)),Be!==null?(Ge=Math.max(Ge,0),bt=Math.min(bt,Be.count)):rt!=null&&(Ge=Math.max(Ge,0),bt=Math.min(bt,rt.count));let Dt=bt-Ge;if(Dt<0||Dt===1/0)return;_e.setup(Z,J,Ce,Q,Be);let Pt,St=Qe;if(Be!==null&&(Pt=oe.get(Be),St=X,St.setIndex(Pt)),Z.isMesh)J.wireframe===!0?(Ie.setLineWidth(J.wireframeLinewidth*fe()),St.setMode(O.LINES)):St.setMode(O.TRIANGLES);else if(Z.isLine){let en=J.linewidth;en===void 0&&(en=1),Ie.setLineWidth(en*fe()),Z.isLineSegments?St.setMode(O.LINES):Z.isLineLoop?St.setMode(O.LINE_LOOP):St.setMode(O.LINE_STRIP)}else Z.isPoints?St.setMode(O.POINTS):Z.isSprite&&St.setMode(O.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Ur("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))St.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let en=Z._multiDrawStarts,ze=Z._multiDrawCounts,yn=Z._multiDrawCount,gt=Be?oe.get(Be).bytesPerElement:1,Un=S.get(J).currentProgram.getUniforms();for(let Kn=0;Kn<yn;Kn++)Un.setValue(O,"_gl_DrawID",Kn),St.render(en[Kn]/gt,ze[Kn])}else if(Z.isInstancedMesh)St.renderInstances(Ge,Dt,Z.count);else if(Q.isInstancedBufferGeometry){let en=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ze=Math.min(Q.instanceCount,en);St.renderInstances(Ge,Dt,ze)}else St.render(Ge,Dt)};function ce(E,Y,Q){E.transparent===!0&&E.side===Lt&&E.forceSinglePass===!1?(E.side=Qt,E.needsUpdate=!0,ln(E,Y,Q),E.side=Gn,E.needsUpdate=!0,ln(E,Y,Q),E.side=Lt):ln(E,Y,Q)}this.compile=function(E,Y,Q=null){Q===null&&(Q=E),w=pe.get(Q),w.init(Y),R.push(w),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),E!==Q&&E.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),w.setupLights();let J=new Set;return E.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ee=Z.material;if(Ee)if(Array.isArray(Ee))for(let Ne=0;Ne<Ee.length;Ne++){let Ce=Ee[Ne];ce(Ce,Q,Z),J.add(Ce)}else ce(Ee,Q,Z),J.add(Ee)}),w=R.pop(),J},this.compileAsync=function(E,Y,Q=null){let J=this.compile(E,Y,Q);return new Promise(Z=>{function Ee(){if(J.forEach(function(Ne){S.get(Ne).currentProgram.isReady()&&J.delete(Ne)}),J.size===0){Z(E);return}setTimeout(Ee,10)}Fe.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Oe=null;function Ze(E){Oe&&Oe(E)}function Ke(){vt.stop()}function Je(){vt.start()}let vt=new Wf;vt.setAnimationLoop(Ze),typeof self<"u"&&vt.setContext(self),this.setAnimationLoop=function(E){Oe=E,ne.setAnimationLoop(E),E===null?vt.stop():vt.start()},ne.addEventListener("sessionstart",Ke),ne.addEventListener("sessionend",Je),this.render=function(E,Y){if(Y!==void 0&&Y.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;let Q=ne.enabled===!0&&ne.isPresenting===!0,J=y!==null&&(B===null||Q)&&y.begin(b,B);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(Y),Y=ne.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,Y,B),w=pe.get(E,R.length),w.init(Y),R.push(w),ge.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),ae.setFromProjectionMatrix(ge,kn,Y.reversedDepth),de=this.localClippingEnabled,se=ve.init(this.clippingPlanes,de),M=He.get(E,T.length),M.init(),T.push(M),ne.enabled===!0&&ne.isPresenting===!0){let Ne=b.xr.getDepthSensingMesh();Ne!==null&&et(Ne,Y,-1/0,b.sortObjects)}et(E,Y,0,b.sortObjects),M.finish(),b.sortObjects===!0&&M.sort(xe,ie),le=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,le&&De.addToRenderList(M,E),this.info.render.frame++,se===!0&&ve.beginShadows();let Z=w.state.shadowsArray;if(Pe.render(Z,E,Y),se===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset(),(J&&y.hasRenderPass())===!1){let Ne=M.opaque,Ce=M.transmissive;if(w.setupLights(),Y.isArrayCamera){let Be=Y.cameras;if(Ce.length>0)for(let ke=0,nt=Be.length;ke<nt;ke++){let rt=Be[ke];cn(Ne,Ce,E,rt)}le&&De.render(E);for(let ke=0,nt=Be.length;ke<nt;ke++){let rt=Be[ke];_n(M,E,rt,rt.viewport)}}else Ce.length>0&&cn(Ne,Ce,E,Y),le&&De.render(E),_n(M,E,Y)}B!==null&&N===0&&(q.updateMultisampleRenderTarget(B),q.updateRenderTargetMipmap(B)),J&&y.end(b),E.isScene===!0&&E.onAfterRender(b,E,Y),_e.resetDefaultState(),L=-1,U=null,R.pop(),R.length>0?(w=R[R.length-1],se===!0&&ve.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,T.pop(),T.length>0?M=T[T.length-1]:M=null};function et(E,Y,Q,J){if(E.visible===!1)return;if(E.layers.test(Y.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Y);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ae.intersectsSprite(E)){J&&Ue.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ge);let Ne=Te.update(E),Ce=E.material;Ce.visible&&M.push(E,Ne,Ce,Q,Ue.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ae.intersectsObject(E))){let Ne=Te.update(E),Ce=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ue.copy(E.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Ue.copy(Ne.boundingSphere.center)),Ue.applyMatrix4(E.matrixWorld).applyMatrix4(ge)),Array.isArray(Ce)){let Be=Ne.groups;for(let ke=0,nt=Be.length;ke<nt;ke++){let rt=Be[ke],Ge=Ce[rt.materialIndex];Ge&&Ge.visible&&M.push(E,Ne,Ge,Q,Ue.z,rt)}}else Ce.visible&&M.push(E,Ne,Ce,Q,Ue.z,null)}}let Ee=E.children;for(let Ne=0,Ce=Ee.length;Ne<Ce;Ne++)et(Ee[Ne],Y,Q,J)}function _n(E,Y,Q,J){let{opaque:Z,transmissive:Ee,transparent:Ne}=E;w.setupLightsView(Q),se===!0&&ve.setGlobalState(b.clippingPlanes,Q),J&&Ie.viewport(F.copy(J)),Z.length>0&&It(Z,Y,Q),Ee.length>0&&It(Ee,Y,Q),Ne.length>0&&It(Ne,Y,Q),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function cn(E,Y,Q,J){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[J.id]===void 0){let Ge=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[J.id]=new Tn(1,1,{generateMipmaps:!0,type:Ge?ri:gn,minFilter:Wn,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let Ee=w.state.transmissionRenderTarget[J.id],Ne=J.viewport||F;Ee.setSize(Ne.z*b.transmissionResolutionScale,Ne.w*b.transmissionResolutionScale);let Ce=b.getRenderTarget(),Be=b.getActiveCubeFace(),ke=b.getActiveMipmapLevel();b.setRenderTarget(Ee),b.getClearColor(C),W=b.getClearAlpha(),W<1&&b.setClearColor(16777215,.5),b.clear(),le&&De.render(Q);let nt=b.toneMapping;b.toneMapping=Hn;let rt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),w.setupLightsView(J),se===!0&&ve.setGlobalState(b.clippingPlanes,J),It(E,Q,J),q.updateMultisampleRenderTarget(Ee),q.updateRenderTargetMipmap(Ee),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let bt=0,Dt=Y.length;bt<Dt;bt++){let Pt=Y[bt],{object:St,geometry:en,material:ze,group:yn}=Pt;if(ze.side===Lt&&St.layers.test(J.layers)){let gt=ze.side;ze.side=Qt,ze.needsUpdate=!0,Nn(St,Q,J,en,ze,yn),ze.side=gt,ze.needsUpdate=!0,Ge=!0}}Ge===!0&&(q.updateMultisampleRenderTarget(Ee),q.updateRenderTargetMipmap(Ee))}b.setRenderTarget(Ce,Be,ke),b.setClearColor(C,W),rt!==void 0&&(J.viewport=rt),b.toneMapping=nt}function It(E,Y,Q){let J=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,Ee=E.length;Z<Ee;Z++){let Ne=E[Z],{object:Ce,geometry:Be,group:ke}=Ne,nt=Ne.material;nt.allowOverride===!0&&J!==null&&(nt=J),Ce.layers.test(Q.layers)&&Nn(Ce,Y,Q,Be,nt,ke)}}function Nn(E,Y,Q,J,Z,Ee){E.onBeforeRender(b,Y,Q,J,Z,Ee),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Z.onBeforeRender(b,Y,Q,J,E,Ee),Z.transparent===!0&&Z.side===Lt&&Z.forceSinglePass===!1?(Z.side=Qt,Z.needsUpdate=!0,b.renderBufferDirect(Q,Y,J,Z,E,Ee),Z.side=Gn,Z.needsUpdate=!0,b.renderBufferDirect(Q,Y,J,Z,E,Ee),Z.side=Lt):b.renderBufferDirect(Q,Y,J,Z,E,Ee),E.onAfterRender(b,Y,Q,J,Z,Ee)}function ln(E,Y,Q){Y.isScene!==!0&&(Y=ue);let J=S.get(E),Z=w.state.lights,Ee=w.state.shadowsArray,Ne=Z.state.version,Ce=Me.getParameters(E,Z.state,Ee,Y,Q),Be=Me.getProgramCacheKey(Ce),ke=J.programs;J.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?Y.environment:null,J.fog=Y.fog;let nt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;J.envMap=te.get(E.envMap||J.environment,nt),J.envMapRotation=J.environment!==null&&E.envMap===null?Y.environmentRotation:E.envMapRotation,ke===void 0&&(E.addEventListener("dispose",ot),ke=new Map,J.programs=ke);let rt=ke.get(Be);if(rt!==void 0){if(J.currentProgram===rt&&J.lightsStateVersion===Ne)return Ri(E,Ce),rt}else Ce.uniforms=Me.getUniforms(E),E.onBeforeCompile(Ce,b),rt=Me.acquireProgram(Ce,Be),ke.set(Be,rt),J.uniforms=Ce.uniforms;let Ge=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ge.clippingPlanes=ve.uniform),Ri(E,Ce),J.needsLights=Sa(E),J.lightsStateVersion=Ne,J.needsLights&&(Ge.ambientLightColor.value=Z.state.ambient,Ge.lightProbe.value=Z.state.probe,Ge.directionalLights.value=Z.state.directional,Ge.directionalLightShadows.value=Z.state.directionalShadow,Ge.spotLights.value=Z.state.spot,Ge.spotLightShadows.value=Z.state.spotShadow,Ge.rectAreaLights.value=Z.state.rectArea,Ge.ltc_1.value=Z.state.rectAreaLTC1,Ge.ltc_2.value=Z.state.rectAreaLTC2,Ge.pointLights.value=Z.state.point,Ge.pointLightShadows.value=Z.state.pointShadow,Ge.hemisphereLights.value=Z.state.hemi,Ge.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ge.spotLightMatrix.value=Z.state.spotLightMatrix,Ge.spotLightMap.value=Z.state.spotLightMap,Ge.pointShadowMatrix.value=Z.state.pointShadowMatrix),J.currentProgram=rt,J.uniformsList=null,rt}function vn(E){if(E.uniformsList===null){let Y=E.currentProgram.getUniforms();E.uniformsList=dr.seqWithValue(Y.seq,E.uniforms)}return E.uniformsList}function Ri(E,Y){let Q=S.get(E);Q.outputColorSpace=Y.outputColorSpace,Q.batching=Y.batching,Q.batchingColor=Y.batchingColor,Q.instancing=Y.instancing,Q.instancingColor=Y.instancingColor,Q.instancingMorph=Y.instancingMorph,Q.skinning=Y.skinning,Q.morphTargets=Y.morphTargets,Q.morphNormals=Y.morphNormals,Q.morphColors=Y.morphColors,Q.morphTargetsCount=Y.morphTargetsCount,Q.numClippingPlanes=Y.numClippingPlanes,Q.numIntersection=Y.numClipIntersection,Q.vertexAlphas=Y.vertexAlphas,Q.vertexTangents=Y.vertexTangents,Q.toneMapping=Y.toneMapping}function kc(E,Y,Q,J,Z){Y.isScene!==!0&&(Y=ue),q.resetTextureUnits();let Ee=Y.fog,Ne=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?Y.environment:null,Ce=B===null?b.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Zt,Be=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,ke=te.get(J.envMap||Ne,Be),nt=J.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,rt=!!Q.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ge=!!Q.morphAttributes.position,bt=!!Q.morphAttributes.normal,Dt=!!Q.morphAttributes.color,Pt=Hn;J.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Pt=b.toneMapping);let St=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,en=St!==void 0?St.length:0,ze=S.get(J),yn=w.state.lights;if(se===!0&&(de===!0||E!==U)){let Wt=E===U&&J.id===L;ve.setState(J,E,Wt)}let gt=!1;J.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==yn.state.version||ze.outputColorSpace!==Ce||Z.isBatchedMesh&&ze.batching===!1||!Z.isBatchedMesh&&ze.batching===!0||Z.isBatchedMesh&&ze.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&ze.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&ze.instancing===!1||!Z.isInstancedMesh&&ze.instancing===!0||Z.isSkinnedMesh&&ze.skinning===!1||!Z.isSkinnedMesh&&ze.skinning===!0||Z.isInstancedMesh&&ze.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&ze.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&ze.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&ze.instancingMorph===!1&&Z.morphTexture!==null||ze.envMap!==ke||J.fog===!0&&ze.fog!==Ee||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ve.numPlanes||ze.numIntersection!==ve.numIntersection)||ze.vertexAlphas!==nt||ze.vertexTangents!==rt||ze.morphTargets!==Ge||ze.morphNormals!==bt||ze.morphColors!==Dt||ze.toneMapping!==Pt||ze.morphTargetsCount!==en)&&(gt=!0):(gt=!0,ze.__version=J.version);let Un=ze.currentProgram;gt===!0&&(Un=ln(J,Y,Z));let Kn=!1,es=!1,Cs=!1,Tt=Un.getUniforms(),Kt=ze.uniforms;if(Ie.useProgram(Un.program)&&(Kn=!0,es=!0,Cs=!0),J.id!==L&&(L=J.id,es=!0),Kn||U!==E){Ie.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Tt.setValue(O,"projectionMatrix",E.projectionMatrix),Tt.setValue(O,"viewMatrix",E.matrixWorldInverse);let Pi=Tt.map.cameraPosition;Pi!==void 0&&Pi.setValue(O,he.setFromMatrixPosition(E.matrixWorld)),ut.logarithmicDepthBuffer&&Tt.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Tt.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),U!==E&&(U=E,es=!0,Cs=!0)}if(ze.needsLights&&(yn.state.directionalShadowMap.length>0&&Tt.setValue(O,"directionalShadowMap",yn.state.directionalShadowMap,q),yn.state.spotShadowMap.length>0&&Tt.setValue(O,"spotShadowMap",yn.state.spotShadowMap,q),yn.state.pointShadowMap.length>0&&Tt.setValue(O,"pointShadowMap",yn.state.pointShadowMap,q)),Z.isSkinnedMesh){Tt.setOptional(O,Z,"bindMatrix"),Tt.setOptional(O,Z,"bindMatrixInverse");let Wt=Z.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Tt.setValue(O,"boneTexture",Wt.boneTexture,q))}Z.isBatchedMesh&&(Tt.setOptional(O,Z,"batchingTexture"),Tt.setValue(O,"batchingTexture",Z._matricesTexture,q),Tt.setOptional(O,Z,"batchingIdTexture"),Tt.setValue(O,"batchingIdTexture",Z._indirectTexture,q),Tt.setOptional(O,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Tt.setValue(O,"batchingColorTexture",Z._colorsTexture,q));let Ii=Q.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&Ae.update(Z,Q,Un),(es||ze.receiveShadow!==Z.receiveShadow)&&(ze.receiveShadow=Z.receiveShadow,Tt.setValue(O,"receiveShadow",Z.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&Y.environment!==null&&(Kt.envMapIntensity.value=Y.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=dx()),es&&(Tt.setValue(O,"toneMappingExposure",b.toneMappingExposure),ze.needsLights&&ba(Kt,Cs),Ee&&J.fog===!0&&Re.refreshFogUniforms(Kt,Ee),Re.refreshMaterialUniforms(Kt,J,re,j,w.state.transmissionRenderTarget[E.id]),dr.upload(O,vn(ze),Kt,q)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(dr.upload(O,vn(ze),Kt,q),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Tt.setValue(O,"center",Z.center),Tt.setValue(O,"modelViewMatrix",Z.modelViewMatrix),Tt.setValue(O,"normalMatrix",Z.normalMatrix),Tt.setValue(O,"modelMatrix",Z.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Wt=J.uniformsGroups;for(let Pi=0,Rs=Wt.length;Pi<Rs;Pi++){let qh=Wt[Pi];be.update(qh,Un),be.bind(qh,Un)}}return Un}function ba(E,Y){E.ambientLightColor.needsUpdate=Y,E.lightProbe.needsUpdate=Y,E.directionalLights.needsUpdate=Y,E.directionalLightShadows.needsUpdate=Y,E.pointLights.needsUpdate=Y,E.pointLightShadows.needsUpdate=Y,E.spotLights.needsUpdate=Y,E.spotLightShadows.needsUpdate=Y,E.rectAreaLights.needsUpdate=Y,E.hemisphereLights.needsUpdate=Y}function Sa(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(E,Y,Q){let J=S.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),S.get(E.texture).__webglTexture=Y,S.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Q,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,Y){let Q=S.get(E);Q.__webglFramebuffer=Y,Q.__useDefaultFramebuffer=Y===void 0};let wd=O.createFramebuffer();this.setRenderTarget=function(E,Y=0,Q=0){B=E,A=Y,N=Q;let J=null,Z=!1,Ee=!1;if(E){let Ce=S.get(E);if(Ce.__useDefaultFramebuffer!==void 0){Ie.bindFramebuffer(O.FRAMEBUFFER,Ce.__webglFramebuffer),F.copy(E.viewport),D.copy(E.scissor),H=E.scissorTest,Ie.viewport(F),Ie.scissor(D),Ie.setScissorTest(H),L=-1;return}else if(Ce.__webglFramebuffer===void 0)q.setupRenderTarget(E);else if(Ce.__hasExternalTextures)q.rebindTextures(E,S.get(E.texture).__webglTexture,S.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let nt=E.depthTexture;if(Ce.__boundDepthTexture!==nt){if(nt!==null&&S.has(nt)&&(E.width!==nt.image.width||E.height!==nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(E)}}let Be=E.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ee=!0);let ke=S.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ke[Y])?J=ke[Y][Q]:J=ke[Y],Z=!0):E.samples>0&&q.useMultisampledRTT(E)===!1?J=S.get(E).__webglMultisampledFramebuffer:Array.isArray(ke)?J=ke[Q]:J=ke,F.copy(E.viewport),D.copy(E.scissor),H=E.scissorTest}else F.copy(k).multiplyScalar(re).floor(),D.copy(G).multiplyScalar(re).floor(),H=K;if(Q!==0&&(J=wd),Ie.bindFramebuffer(O.FRAMEBUFFER,J)&&Ie.drawBuffers(E,J),Ie.viewport(F),Ie.scissor(D),Ie.setScissorTest(H),Z){let Ce=S.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ce.__webglTexture,Q)}else if(Ee){let Ce=Y;for(let Be=0;Be<E.textures.length;Be++){let ke=S.get(E.textures[Be]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Be,ke.__webglTexture,Q,Ce)}}else if(E!==null&&Q!==0){let Ce=S.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ce.__webglTexture,Q)}L=-1},this.readRenderTargetPixels=function(E,Y,Q,J,Z,Ee,Ne,Ce=0){if(!(E&&E.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=S.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ne!==void 0&&(Be=Be[Ne]),Be){Ie.bindFramebuffer(O.FRAMEBUFFER,Be);try{let ke=E.textures[Ce],nt=ke.format,rt=ke.type;if(E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ce),!ut.textureFormatReadable(nt)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(rt)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=E.width-J&&Q>=0&&Q<=E.height-Z&&O.readPixels(Y,Q,J,Z,ye.convert(nt),ye.convert(rt),Ee)}finally{let ke=B!==null?S.get(B).__webglFramebuffer:null;Ie.bindFramebuffer(O.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(E,Y,Q,J,Z,Ee,Ne,Ce=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=S.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ne!==void 0&&(Be=Be[Ne]),Be)if(Y>=0&&Y<=E.width-J&&Q>=0&&Q<=E.height-Z){Ie.bindFramebuffer(O.FRAMEBUFFER,Be);let ke=E.textures[Ce],nt=ke.format,rt=ke.type;if(E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ce),!ut.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ge),O.bufferData(O.PIXEL_PACK_BUFFER,Ee.byteLength,O.STREAM_READ),O.readPixels(Y,Q,J,Z,ye.convert(nt),ye.convert(rt),0);let bt=B!==null?S.get(B).__webglFramebuffer:null;Ie.bindFramebuffer(O.FRAMEBUFFER,bt);let Dt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await mf(O,Dt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ge),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ee),O.deleteBuffer(Ge),O.deleteSync(Dt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,Y=null,Q=0){let J=Math.pow(2,-Q),Z=Math.floor(E.image.width*J),Ee=Math.floor(E.image.height*J),Ne=Y!==null?Y.x:0,Ce=Y!==null?Y.y:0;q.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,Q,0,0,Ne,Ce,Z,Ee),Ie.unbindTexture()};let Ad=O.createFramebuffer(),Ed=O.createFramebuffer();this.copyTextureToTexture=function(E,Y,Q=null,J=null,Z=0,Ee=0){let Ne,Ce,Be,ke,nt,rt,Ge,bt,Dt,Pt=E.isCompressedTexture?E.mipmaps[Ee]:E.image;if(Q!==null)Ne=Q.max.x-Q.min.x,Ce=Q.max.y-Q.min.y,Be=Q.isBox3?Q.max.z-Q.min.z:1,ke=Q.min.x,nt=Q.min.y,rt=Q.isBox3?Q.min.z:0;else{let Kt=Math.pow(2,-Z);Ne=Math.floor(Pt.width*Kt),Ce=Math.floor(Pt.height*Kt),E.isDataArrayTexture?Be=Pt.depth:E.isData3DTexture?Be=Math.floor(Pt.depth*Kt):Be=1,ke=0,nt=0,rt=0}J!==null?(Ge=J.x,bt=J.y,Dt=J.z):(Ge=0,bt=0,Dt=0);let St=ye.convert(Y.format),en=ye.convert(Y.type),ze;Y.isData3DTexture?(q.setTexture3D(Y,0),ze=O.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(q.setTexture2DArray(Y,0),ze=O.TEXTURE_2D_ARRAY):(q.setTexture2D(Y,0),ze=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Y.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,Y.unpackAlignment);let yn=O.getParameter(O.UNPACK_ROW_LENGTH),gt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Un=O.getParameter(O.UNPACK_SKIP_PIXELS),Kn=O.getParameter(O.UNPACK_SKIP_ROWS),es=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Pt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Pt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ke),O.pixelStorei(O.UNPACK_SKIP_ROWS,nt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,rt);let Cs=E.isDataArrayTexture||E.isData3DTexture,Tt=Y.isDataArrayTexture||Y.isData3DTexture;if(E.isDepthTexture){let Kt=S.get(E),Ii=S.get(Y),Wt=S.get(Kt.__renderTarget),Pi=S.get(Ii.__renderTarget);Ie.bindFramebuffer(O.READ_FRAMEBUFFER,Wt.__webglFramebuffer),Ie.bindFramebuffer(O.DRAW_FRAMEBUFFER,Pi.__webglFramebuffer);for(let Rs=0;Rs<Be;Rs++)Cs&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,S.get(E).__webglTexture,Z,rt+Rs),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,S.get(Y).__webglTexture,Ee,Dt+Rs)),O.blitFramebuffer(ke,nt,Ne,Ce,Ge,bt,Ne,Ce,O.DEPTH_BUFFER_BIT,O.NEAREST);Ie.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Z!==0||E.isRenderTargetTexture||S.has(E)){let Kt=S.get(E),Ii=S.get(Y);Ie.bindFramebuffer(O.READ_FRAMEBUFFER,Ad),Ie.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ed);for(let Wt=0;Wt<Be;Wt++)Cs?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Kt.__webglTexture,Z,rt+Wt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Kt.__webglTexture,Z),Tt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ii.__webglTexture,Ee,Dt+Wt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ii.__webglTexture,Ee),Z!==0?O.blitFramebuffer(ke,nt,Ne,Ce,Ge,bt,Ne,Ce,O.COLOR_BUFFER_BIT,O.NEAREST):Tt?O.copyTexSubImage3D(ze,Ee,Ge,bt,Dt+Wt,ke,nt,Ne,Ce):O.copyTexSubImage2D(ze,Ee,Ge,bt,ke,nt,Ne,Ce);Ie.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Tt?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(ze,Ee,Ge,bt,Dt,Ne,Ce,Be,St,en,Pt.data):Y.isCompressedArrayTexture?O.compressedTexSubImage3D(ze,Ee,Ge,bt,Dt,Ne,Ce,Be,St,Pt.data):O.texSubImage3D(ze,Ee,Ge,bt,Dt,Ne,Ce,Be,St,en,Pt):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ee,Ge,bt,Ne,Ce,St,en,Pt.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ee,Ge,bt,Pt.width,Pt.height,St,Pt.data):O.texSubImage2D(O.TEXTURE_2D,Ee,Ge,bt,Ne,Ce,St,en,Pt);O.pixelStorei(O.UNPACK_ROW_LENGTH,yn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,gt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Un),O.pixelStorei(O.UNPACK_SKIP_ROWS,Kn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,es),Ee===0&&Y.generateMipmaps&&O.generateMipmap(ze),Ie.unbindTexture()},this.initRenderTarget=function(E){S.get(E).__webglFramebuffer===void 0&&q.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?q.setTextureCube(E,0):E.isData3DTexture?q.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?q.setTexture2DArray(E,0):q.setTexture2D(E,0),Ie.unbindTexture()},this.resetState=function(){A=0,N=0,B=null,Ie.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var mr=[[154.6,348,1,1.06,3.14],[154.45,339.5,1,1.04,6.2],[154.31,331,0,.87,4.89],[154.16,322.5,0,1.14,3.18],[154.02,314,1,1.19,.03],[153.87,305.5,0,1.04,1.44],[153.44,280,0,1.07,4.53],[153.3,271.5,1,.9,5.08],[153.15,263,1,1.09,3.06],[153.01,254.5,1,.91,5.46],[152.86,246,1,1.17,.63],[152.72,237.5,1,.93,4.72],[152.57,229,0,1.17,4.28],[157.4,357,4,.94,3.84],[157.36,354.95,4,1.1,4.72],[157.33,352.9,4,.97,3.63],[157.29,350.85,4,.95,4.84],[157.26,348.8,3,1.03,6.09],[157.22,346.75,3,1.08,.03],[157.19,344.7,3,.97,.12],[157.16,342.65,3,.98,2.36],[157.12,340.6,3,.96,3.53],[157.09,338.55,3,.89,5.21],[157.05,336.5,3,.92,2.3],[157.02,334.45,5,.89,2.9],[156.98,332.4,5,1.05,1.24],[156.95,330.35,5,1.07,1.84],[156.91,328.3,5,.83,6.18],[156.88,326.25,5,1.09,4.27],[156.84,324.2,5,.91,4.63],[156.81,322.15,5,.98,4.09],[156.77,320.1,4,1.08,.71],[156.74,318.05,4,1.08,4.22],[156.7,316,4,.82,4.74],[156.67,313.95,4,.92,3.76],[156.63,311.9,4,1.06,5.08],[156.6,309.85,4,.99,5.32],[156.56,307.8,3,1.11,1.59],[156.53,305.75,3,1.08,.33],[156.49,303.7,3,.95,5.88],[156.14,283.2,5,1.01,4.39],[156.11,281.15,5,1.1,2.82],[156.07,279.1,4,1.07,3.31],[156.04,277.05,4,1.09,1.52],[156,275,4,1.04,4.43],[155.97,272.95,4,1.02,3.88],[155.94,270.9,4,1.02,.31],[155.9,268.85,4,1.11,3.01],[155.87,266.8,4,.88,4.93],[155.83,264.75,3,.83,.02],[155.8,262.7,3,.98,4.07],[155.76,260.65,3,.89,3.74],[155.73,258.6,3,.96,1.94],[155.69,256.55,3,.84,4.96],[155.66,254.5,3,1.07,2.53],[155.62,252.45,3,1.05,6.18],[155.59,250.4,5,.94,4.3],[155.55,248.35,5,1.02,.83],[155.52,246.3,5,1.05,.34],[155.48,244.25,5,.85,5.04],[155.45,242.2,5,.95,3.13],[155.41,240.15,5,.97,1.56],[155.38,238.1,5,.96,1.12],[155.34,236.05,4,.96,2.18],[155.31,234,4,.9,1.38],[155.27,231.95,4,1.08,3.71],[155.24,229.9,4,.85,5.81],[154.99,215.55,3,.95,3.08],[154.96,213.5,3,1.05,2.95],[145.3,128,4,.8,5.93],[145.3,125.7,4,.8,.57],[145.3,123.4,4,.8,.55],[145.3,121.1,4,.8,.21],[145.3,118.8,3,.8,6.06],[145.3,116.5,3,.8,2.11],[145.3,114.2,3,.8,.83],[145.3,111.9,3,.8,5.61],[145.3,109.6,3,.8,3.27],[145.3,100.4,5,.8,1.05],[145.3,98.1,5,.8,4.67],[145.3,95.8,5,.8,5.67],[145.3,93.5,5,.8,4.37],[145.3,91.2,5,.8,1.45],[145.3,88.9,5,.8,4.01],[145.3,86.6,5,.8,.98],[145.3,84.3,4,.8,3.3],[145.3,82,4,.8,3.71],[145.3,72.8,4,.8,1.18],[145.3,70.5,4,.8,3.91],[145.3,68.2,4,.8,2.65],[145.3,65.9,3,.8,4.29],[145.3,63.6,3,.8,5],[145.3,61.3,3,.8,1.12],[145.3,59,3,.8,3.42],[145.3,56.7,3,.8,.64],[145.3,40.6,5,.8,5.33],[145.3,38.3,5,.8,4.63],[145.3,36,5,.8,4.39],[177.6,348,1,1.19,3.66],[177.45,339.5,1,.94,2.66],[177.31,331,0,1.05,.88],[177.16,322.5,0,.89,5.48],[177.02,314,0,1.09,5.31],[176.87,305.5,1,.93,.12],[176.44,280,0,.96,1.24],[176.3,271.5,0,.91,2.41],[176.15,263,1,.96,3.68],[176.01,254.5,1,1.2,5.64],[175.86,246,0,.97,1.01],[175.72,237.5,1,1.09,5.84],[175.57,229,1,1.13,.39],[175.1,357,4,.98,4.35],[175.06,354.95,4,1.02,3.87],[175.03,352.9,4,1.06,4.31],[174.99,350.85,4,1.08,1.13],[174.96,348.8,3,1.09,5.46],[174.92,346.75,3,1.1,5.94],[174.89,344.7,3,1.02,.39],[174.86,342.65,3,1.05,1.49],[174.82,340.6,3,.97,5.49],[174.79,338.55,3,1.11,5.05],[174.75,336.5,3,.85,1.71],[174.72,334.45,5,1.07,4.25],[174.68,332.4,5,.99,3.38],[174.65,330.35,5,1.1,3.16],[174.61,328.3,5,1.09,5.67],[174.58,326.25,5,1.09,1.76],[174.54,324.2,5,1.03,2.22],[174.51,322.15,5,.85,3.89],[174.47,320.1,4,.96,2.45],[174.44,318.05,4,1.06,5.89],[174.4,316,4,.97,4.69],[174.37,313.95,4,.84,1.28],[174.33,311.9,4,.93,2.06],[174.3,309.85,4,.86,.94],[174.26,307.8,3,.84,5.69],[174.23,305.75,3,1.06,.42],[174.19,303.7,3,.88,1.99],[173.84,283.2,5,.96,3.73],[173.81,281.15,5,.95,1.1],[173.77,279.1,4,1,.81],[173.74,277.05,4,1.11,2.5],[173.7,275,4,.83,4.72],[173.67,272.95,4,1.02,.05],[173.64,270.9,4,.98,5.16],[173.6,268.85,4,1,.22],[173.57,266.8,4,.89,3.74],[173.53,264.75,3,1.04,3.04],[173.5,262.7,3,.86,3.54],[173.46,260.65,3,1.07,4.18],[173.43,258.6,3,.85,2.14],[173.39,256.55,3,.98,2.46],[173.36,254.5,3,.97,1.84],[173.32,252.45,3,.9,5.08],[173.29,250.4,5,.98,1.65],[173.25,248.35,5,.87,5.47],[173.22,246.3,5,1.01,.38],[173.18,244.25,5,.84,4.65],[173.15,242.2,5,.86,3.61],[173.11,240.15,5,.98,3.85],[173.08,238.1,5,.86,4.33],[173.04,236.05,4,.97,4.61],[173.01,234,4,.9,2.26],[172.97,231.95,4,.99,3.99],[172.94,229.9,4,.84,3.13],[172.69,215.55,3,.95,5.34],[172.66,213.5,3,.95,3.66],[172.62,211.45,3,.86,3.83],[172.52,205.3,5,.93,1.94],[172.31,193,4,.82,.92],[172.28,190.95,4,1.09,4.69],[172.24,188.9,4,.92,.96],[172.21,186.85,4,.95,2.53],[172.17,184.8,4,.86,.16],[172.14,182.75,4,.86,1.66],[176.7,123.4,4,.8,5.23],[176.7,121.1,4,.8,2.89],[176.7,118.8,3,.8,2.47],[176.7,116.5,3,.8,6.23],[176.7,114.2,3,.8,1.58],[176.7,111.9,3,.8,2.83],[176.7,109.6,3,.8,6.11],[176.7,100.4,5,.8,2.49],[176.7,98.1,5,.8,.32],[176.7,95.8,5,.8,4.7],[176.7,93.5,5,.8,5.91],[176.7,91.2,5,.8,3.44],[176.7,88.9,5,.8,3.27],[176.7,86.6,5,.8,1.01],[176.7,84.3,4,.8,4.63],[176.7,82,4,.8,6.12],[176.7,72.8,4,.8,2.73],[176.7,70.5,4,.8,5.03],[176.7,68.2,4,.8,2.68],[176.7,65.9,3,.8,4.81],[176.7,63.6,3,.8,5.65],[176.7,61.3,3,.8,4.54],[176.7,59,3,.8,.79],[176.7,45.2,5,.8,3.58],[176.7,38.3,5,.8,2.35],[176.7,36,5,.8,3.33],[176.7,33.7,4,.8,5.95],[176.7,31.4,4,.8,4.66],[176.7,29.1,4,.8,2.24],[-56.61,-360.52,1,1.18,5.73],[-56.61,-357.12,3,1.06,3.23],[-54.51,-357.12,4,.96,4.25],[-52.41,-357.12,5,.74,5.82],[-46.01,-359.64,0,1.12,3.2],[-46.01,-356.24,5,1.05,5.45],[-43.91,-356.24,4,.94,2.18],[-41.81,-356.24,4,.77,.1],[-35.02,-358.61,4,1.09,.07],[-32.92,-358.61,3,.8,.12],[-30.82,-358.61,4,.95,4.51],[-23.51,-358.32,5,.74,2.95],[-21.41,-358.32,5,.72,1.06],[-19.31,-358.32,4,1.19,.64],[-.44,-354.4,5,1.06,.89],[1.66,-354.4,3,.82,4.07],[3.76,-354.4,4,.81,4.51],[20.42,-359.92,2,.8,2.63],[20.42,-356.52,5,.86,5.86],[22.52,-356.52,4,1.08,.33],[24.62,-356.52,5,.93,.82],[37.56,-357.69,2,1.06,2.85],[37.56,-354.29,3,.87,4.64],[39.66,-354.29,4,.84,5.83],[41.76,-354.29,4,.82,3.42],[48.55,-358.63,0,.91,5.24],[-368.62,-347.57,0,.86,5.27],[-368.62,-344.17,3,.92,.1],[-366.52,-344.17,4,.88,.88],[-364.42,-344.17,5,.94,2.71],[-358.68,-347.53,2,1.09,3.43],[-338.96,-347.81,3,1.16,1.19],[-336.86,-347.81,3,1.14,4.87],[-334.76,-347.81,5,.86,1.36],[-327.29,-348.42,4,1.18,5.9],[-325.19,-348.42,3,1.1,6.07],[-323.09,-348.42,4,.76,4.75],[-296.16,-348.59,5,1.02,1.99],[-294.06,-348.59,3,1.03,3.11],[-291.96,-348.59,5,1,3.84],[-288.12,-349.95,1,.97,6.2],[-276.68,-347.73,3,1.04,4.42],[-274.58,-347.73,5,1,2.05],[-272.48,-347.73,5,.84,3.19],[-265.27,-349.27,4,.99,4.24],[-263.17,-349.27,4,.79,3.58],[-261.07,-349.27,5,.86,5.93],[-253.45,-347.44,1,1.16,2.08],[-253.45,-344.04,5,1.15,.15],[-251.35,-344.04,5,1.18,.73],[-249.25,-344.04,3,1.13,5.69],[-243.14,-349.06,2,1.14,3.12],[-65.36,-349.35,5,1.18,5.17],[-63.26,-349.35,5,.88,4.98],[-61.16,-349.35,4,1.04,5.86],[7.64,-351.26,1,.92,2.47],[7.64,-347.86,4,.84,.59],[9.74,-347.86,5,.74,4.15],[11.84,-347.86,4,.76,5.8],[16.71,-349.72,1,1.07,6.26],[40.48,-349.08,1,1.05,2.29],[48.73,-348.7,3,.96,1.95],[50.83,-348.7,5,.94,1.67],[52.93,-348.7,3,.97,4.89],[60.76,-348.55,0,.87,1.56],[60.76,-345.15,4,.92,3.15],[62.86,-345.15,4,.84,2.34],[64.96,-345.15,5,1.18,2.33],[-361.51,-329.55,0,1.08,1.06],[-361.51,-326.15,5,.91,3.94],[-359.41,-326.15,5,1.1,.71],[-357.31,-326.15,3,1.07,1.25],[-350.34,-330.43,1,1.1,4.2],[-350.34,-327.03,4,1.15,3.86],[-348.24,-327.03,4,.85,2.3],[-346.14,-327.03,4,1.01,6.24],[-338.24,-331.6,0,1.14,5.97],[-338.24,-328.2,4,.95,1.3],[-336.14,-328.2,3,.99,3.12],[-334.04,-328.2,5,1.02,2.25],[-326.91,-331.68,1,.91,2.53],[-326.91,-328.28,3,.95,5.84],[-324.81,-328.28,3,.94,1.94],[-241.55,-329.4,1,.84,3.69],[-241.55,-326,5,1.13,3.27],[-239.45,-326,5,1.09,5.42],[-237.35,-326,4,1.03,3.41],[-235.43,-326.46,1,.93,4.61],[-235.43,-323.06,5,1.05,.08],[-63.12,-326.08,2,1.1,5.38],[-63.12,-322.68,5,.79,1.49],[-61.02,-322.68,5,.95,5.52],[-58.92,-322.68,4,1.06,6.08],[-55.38,-330.78,1,.94,5.55],[-55.38,-327.38,5,.88,2.1],[-53.28,-327.38,3,1.04,.59],[-51.18,-327.38,5,1.13,1.25],[-22.42,-331.38,1,.78,2.88],[-22.42,-327.98,4,1.17,4.03],[-20.32,-327.98,3,.71,3.16],[63.9,-323.57,4,1.16,.04],[66,-323.57,4,.85,2.51],[69.93,-327.41,4,.83,.33],[-389.05,-319.97,1,1.16,1.24],[-389.05,-316.57,5,.75,5.82],[-386.95,-316.57,4,.72,5.84],[-384.85,-316.57,4,.8,4.52],[-382.33,-312.89,5,.82,4.77],[-380.23,-312.89,3,.87,2.96],[-378.13,-312.89,5,.74,4.1],[-372.42,-318.08,0,.91,2.33],[-372.42,-314.68,5,1.1,2.8],[-370.32,-314.68,3,.75,6.26],[-368.22,-314.68,4,1.12,1.2],[-307.32,-313.26,5,1.08,2.82],[-52.51,-316.41,0,.87,5.38],[-52.51,-313.01,5,1.11,5.63],[-50.41,-313.01,4,1.07,4.73],[-48.31,-313.01,5,.91,5.63],[-47.44,-316.58,1,1.18,.79],[-23.21,-312.52,3,1.19,1.57],[62.53,-315.35,4,.83,1.57],[64.63,-315.35,4,1.03,2.92],[66.73,-315.35,4,.93,.53],[70.6,-315.55,5,.74,2.81],[-380.05,-305.64,0,.75,4.28],[-359.21,-308.7,1,.99,1.69],[-359.21,-305.3,3,.94,4.07],[-357.11,-305.3,5,1.11,4.36],[-355.01,-305.3,5,.76,2.11],[-347.58,-309.43,1,.9,.17],[62.03,-310.38,1,.97,5.68],[62.03,-306.98,5,1.01,3.84],[64.13,-306.98,3,1.01,1.69],[66.23,-306.98,3,.87,3.82],[70.48,-302.9,3,.77,3.03],[-391.28,-292.2,5,1.17,6.14],[-297.69,-294.78,3,.77,2.46],[-295.59,-294.78,3,1.09,5.88],[-293.49,-294.78,5,.76,.5],[-267.93,-296.91,2,.76,4.09],[-267.93,-293.51,5,.83,1.62],[-265.83,-293.51,4,.89,4.2],[-263.73,-293.51,5,.88,5.57],[-57.03,-295.13,1,1.09,2.2],[-57.03,-291.73,5,1.11,4.54],[-54.93,-291.73,4,.75,.36],[-52.83,-291.73,4,.91,4.56],[-45.64,-291.98,5,1.18,1.36],[-43.54,-291.98,5,.85,4.76],[-41.44,-291.98,5,.87,2.66],[-31.92,-296.51,0,.98,2.44],[-273.05,-289.03,0,.97,5.21],[-273.05,-285.63,3,.84,3.16],[-270.95,-285.63,4,1.01,.36],[-268.85,-285.63,4,1.1,1.5],[-236.25,-283.67,5,1.15,5.82],[-234.15,-283.67,3,.85,4.93],[-62.63,-285.42,1,1.2,5.7],[-62.63,-282.02,4,.89,5.02],[-60.53,-282.02,5,.8,3.99],[-58.43,-282.02,5,.83,4.41],[-36.64,-286.57,4,.78,.08],[-34.54,-286.57,3,1.04,3.04],[-32.44,-286.57,3,.79,2.85],[-12.22,-281.88,4,.88,4.42],[-10.12,-281.88,4,.8,5.06],[-8.02,-281.88,4,1.09,1.8],[63.39,-284.67,4,1.01,4.72],[65.49,-284.67,3,1.16,1.05],[67.59,-284.67,3,.85,4.09],[-390.94,-273.47,3,.87,3.68],[-388.84,-273.47,3,.93,3.2],[-386.74,-273.47,5,.77,.62],[-306.68,-272.9,3,.77,5.27],[-244.22,-276.05,3,1.12,4.51],[-242.12,-276.05,5,1.13,4.64],[-240.02,-276.05,4,.87,5.34],[-232.95,-275.85,3,1.18,1.61],[-65.67,-272.92,3,1.02,4.81],[-63.57,-272.92,5,1.03,5.87],[-61.47,-272.92,4,.93,4.03],[-47.28,-279.44,0,1.1,5.94],[-10.65,-278.5,1,.84,.62],[5.23,-271.56,4,.88,3.75],[7.33,-271.56,4,.75,3.23],[9.43,-271.56,4,.96,5.64],[15.73,-270.16,3,1.19,3.8],[17.83,-270.16,5,.89,.65],[19.93,-270.16,4,.93,3.03],[58.3,-274.56,4,1.08,.41],[60.4,-274.56,4,1.05,3.39],[62.5,-274.56,5,.98,2.71],[69.96,-275.27,2,1.11,2.36],[69.96,-271.87,5,1.11,.8],[-382.84,-261.24,3,1.06,5.76],[-242.62,-267.25,1,.9,3.5],[-242.62,-263.85,5,.95,3.05],[-240.52,-263.85,5,.92,6.12],[-238.42,-263.85,3,.88,3.88],[9.01,-264.04,0,.81,.37],[20.93,-266.11,1,.92,2.05],[30.63,-263.87,2,.83,4.41],[30.63,-260.47,5,.78,2.3],[32.73,-260.47,4,.74,.96],[34.83,-260.47,3,.96,5],[38.96,-260.13,5,.94,1.37],[41.06,-260.13,4,1.11,1.99],[43.16,-260.13,5,1.17,4.29],[52.94,-264.87,0,1.04,4.12],[52.94,-261.47,3,1.06,3.44],[55.04,-261.47,3,1.04,.18],[57.14,-261.47,5,1.12,4.11],[58.51,-266.65,0,1.05,2.4],[58.51,-263.25,3,1.12,5.1],[60.61,-263.25,3,1.11,4.04],[62.71,-263.25,5,.95,2.89],[-233.87,-258.32,1,.91,1.25],[-233.87,-254.92,3,1.03,4.37],[-62.74,-249.36,5,.86,5.06],[-60.64,-249.36,3,1.03,2.6],[-58.54,-249.36,5,1.06,2.45],[-45.1,-252.81,0,.91,.5],[-45.1,-249.41,3,.77,4.94],[-43,-249.41,4,1.17,4.37],[-40.9,-249.41,3,.71,4.52],[-23.61,-249.27,3,1.05,.05],[-21.51,-249.27,3,.97,5],[-19.41,-249.27,4,1.11,3.73],[-12.02,-253.78,3,1.11,.94],[-9.92,-253.78,3,.97,5.71],[-7.82,-253.78,3,.88,.28],[-382.61,-246.04,1,.84,.23],[-382.61,-242.64,5,.8,4.37],[-296.32,-242.8,5,.72,1.65],[-294.22,-242.8,4,.87,3.07],[-287.84,-247.84,0,.74,5.27],[-287.84,-244.44,5,1.13,4.47],[-285.74,-244.44,4,.81,3.15],[-283.64,-244.44,4,1.03,5.09],[-275.55,-245.22,2,.82,2.66],[-275.55,-241.82,3,.76,5.94],[-273.45,-241.82,5,.71,.47],[-271.35,-241.82,3,.71,.54],[-265.64,-243.64,1,1,.92],[-257.37,-244.37,5,.75,4.54],[-255.27,-244.37,4,.75,1.67],[-253.17,-244.37,5,1.09,3.06],[-243.61,-246.82,0,1.06,4.76],[-235.22,-244.25,1,1.11,3.11],[-235.22,-240.85,4,.75,4.83],[-233.12,-240.85,4,1.19,2.18],[-52.44,-246.83,0,.99,3.35],[-12.03,-242.15,1,1.07,4.48],[-12.03,-238.75,3,.84,2.08],[-9.93,-238.75,5,1,3.76],[-7.83,-238.75,4,.74,.17],[-4.23,-245.77,2,.86,3.61],[-4.23,-242.37,3,1.1,3.66],[-2.13,-242.37,3,.78,1.48],[-.03,-242.37,3,.78,4.94],[10.43,-242.84,0,.82,.97],[31.27,-245.73,1,.93,2.9],[-388.41,-235.89,0,.97,2.72],[-388.41,-232.49,4,.76,2.72],[-386.31,-232.49,4,.98,6.14],[-384.21,-232.49,5,.77,1.68],[-241.19,-231.85,3,1,3.68],[-239.09,-231.85,4,.87,4.24],[-236.99,-231.85,4,.93,1.23],[-42.98,-231.58,5,.81,.29],[-40.88,-231.58,4,.87,4.35],[-38.78,-231.58,4,1.18,6.11],[-36.69,-234.73,2,.74,6.02],[9.81,-237.23,0,1.13,3.67],[26.5,-234.93,0,.89,5.39],[-388.55,-222.02,0,.82,1.89],[-388.55,-218.62,4,.81,2.08],[-386.45,-218.62,4,1,6],[-384.35,-218.62,3,.85,2.96],[-378.9,-223.98,2,1.09,1.3],[-378.9,-220.58,4,1.08,1.69],[-376.8,-220.58,5,.94,5.49],[-374.7,-220.58,4,.87,6.24],[-356.57,-222.06,5,.74,4.42],[-354.47,-222.06,4,1.06,1],[-352.37,-222.06,5,.75,3.19],[-351.74,-221.46,4,1.18,.82],[-349.64,-221.46,5,.88,.9],[-347.54,-221.46,4,.8,4.8],[-338.41,-221.59,3,1.05,4.9],[-336.31,-221.59,3,.83,2.93],[-334.21,-221.59,3,.72,1.28],[-326.81,-222.41,0,1,2.14],[-326.81,-219.01,5,1.15,3.46],[-324.71,-219.01,5,1.06,.3],[-322.61,-219.01,3,.89,2.11],[-243,-225.2,1,.88,3.67],[-243,-221.8,4,.79,4.4],[-240.9,-221.8,4,.93,4.9],[-238.8,-221.8,4,.7,3.07],[-231.52,-219.09,4,1.08,3.62],[-63.85,-223.95,0,1.04,2.54],[-63.85,-220.55,5,.81,5.87],[-61.75,-220.55,5,1.12,4.96],[-59.65,-220.55,4,.9,1.95],[-57.9,-226.76,1,.98,3.4],[63.02,-219.86,4,.73,2.97],[65.12,-219.86,4,.92,1.88],[67.22,-219.86,4,.76,5.6],[72.08,-219.13,5,.93,5.73],[-381.84,-210.56,1,.82,5.96],[-243.62,-212.19,0,1.18,5.12],[-235.3,-207.42,4,.8,5.07],[-233.2,-207.42,4,1.14,1.87],[-231.1,-207.42,5,1.14,4.4],[-63.68,-212.24,3,.75,4.6],[-61.58,-212.24,4,1.03,4.66],[-59.48,-212.24,4,.99,5.35],[-20.63,-215.55,0,1.14,1.89],[-20.63,-212.15,4,.78,2.34],[-18.53,-212.15,5,1.13,3.26],[70.21,-211.35,1,.97,2.06],[70.21,-207.95,3,.97,4.46],[-380.62,-201.44,3,.78,1.58],[-284.66,-202.42,1,1.05,5.62],[-284.66,-199.02,3,.94,.12],[-282.56,-199.02,3,.8,3.86],[-280.46,-199.02,4,1.06,4.21],[-276.93,-200.5,4,.91,2.66],[-255.13,-200.16,1,1.18,2.44],[-255.13,-196.76,5,.95,.43],[-253.03,-196.76,4,.9,3.26],[-250.93,-196.76,5,1.14,5.6],[-232.62,-201.21,3,1.03,.67],[-63.9,-201.81,1,.89,4.67],[-63.9,-198.41,3,.85,1.13],[-61.8,-198.41,3,1.19,2.78],[-59.7,-198.41,5,.72,3.77],[59.97,-204.7,2,.74,4.82],[59.97,-201.3,4,1.14,1.5],[62.07,-201.3,5,.89,.76],[64.17,-201.3,3,.71,3.02],[-295.3,-193.31,0,.77,4.78],[-287.96,-194.4,1,.85,2.83],[-287.96,-191,5,.94,4.78],[-285.86,-191,4,.94,4.43],[-283.76,-191,5,1.07,3.81],[-265.25,-192.76,1,.82,1.79],[-265.25,-189.36,3,.82,2.57],[-263.15,-189.36,3,1.08,3.37],[-261.05,-189.36,3,.92,1.5],[-257.08,-189.76,4,.85,4.04],[-254.98,-189.76,3,1.18,.52],[-252.88,-189.76,4,.88,6.05],[-56.8,-192.6,1,.99,4.49],[-56.8,-189.2,4,.86,4.9],[-54.7,-189.2,5,1.01,3.13],[-52.6,-189.2,5,.82,6.26],[-32.92,-192.94,0,1.19,1.26],[-32.92,-189.54,5,1.16,3.54],[-380.52,-183.17,1,.89,2.58],[-337.48,-176.36,4,.83,3.34],[-335.38,-176.36,4,1.01,5.8],[-333.28,-176.36,4,1.11,4.31],[-232.8,-181.17,1,.71,3.71],[59.22,-181.87,0,.74,2.45],[-383.27,-174.3,1,.77,4.62],[-383.27,-170.9,5,1.07,2.34],[-381.17,-170.9,5,1.05,.57],[-379.07,-170.9,5,1.14,2.72],[-241.48,-166.15,4,.91,.13],[-239.38,-166.15,5,1.07,4.81],[-237.28,-166.15,5,.78,.8],[-232.52,-168.78,5,1.18,.48],[-230.42,-168.78,3,.83,5.48],[-36.02,-174.41,0,.76,4.75],[57.82,-169.47,0,.74,1.11],[57.82,-166.07,4,1.18,4.74],[59.92,-166.07,5,1.02,6.1],[62.02,-166.07,3,.95,3.62],[-380.96,-156.3,5,1.09,1.8],[-233.57,-161.97,1,.87,2.37],[-233.57,-158.57,3,1.1,2.67],[-231.47,-158.57,4,.82,6.13],[-23.19,-161.03,2,.93,.6],[-23.19,-157.63,5,1.07,1.14],[-21.09,-157.63,4,.78,1.72],[-18.99,-157.63,5,.71,6.05],[-10.48,-156.49,3,.92,3.22],[-8.38,-156.49,4,1.17,5.8],[-6.28,-156.49,5,.8,1.82],[9.92,-158.59,0,.99,1.75],[18.43,-156.96,4,.81,5.14],[20.53,-156.96,3,1,1.93],[22.63,-156.96,5,.88,3.61],[40.39,-160.88,0,.89,3.76],[40.39,-157.48,4,1.09,3.49],[42.49,-157.48,4,1,4.6],[44.59,-157.48,3,.95,1.39],[51.56,-160.36,1,1.15,1.86],[68.52,-160.2,1,.81,6.23],[-382.3,-153.33,1,1.03,2.23],[-57.98,-145.45,5,.73,.89],[-55.88,-145.45,5,1.11,5.87],[-53.78,-145.45,3,1.14,3.18],[-45.84,-150.08,1,.97,5.48],[-45.84,-146.68,5,.88,5.31],[-43.74,-146.68,3,1.08,4.68],[-41.64,-146.68,4,.93,3.46],[-14.47,-149.41,0,1.19,5.52],[-.11,-147.96,1,1.14,3.65],[-.11,-144.56,3,.86,4.38],[1.99,-144.56,5,1.18,5.08],[4.09,-144.56,5,1.13,1.79],[10.69,-149.68,0,1.01,1.21],[10.69,-146.28,3,.88,.14],[12.79,-146.28,3,.95,.48],[14.89,-146.28,4,1.13,1.16],[18.98,-152.87,1,1.01,2.5],[29.85,-150.44,2,.96,1.88],[29.85,-147.04,5,.9,6.13],[31.95,-147.04,5,.74,6.27],[34.05,-147.04,5,.9,5.51],[42.35,-153.4,1,.74,2.05],[42.35,-150,3,1.08,5.2],[44.45,-150,5,1.14,6.2],[46.55,-150,4,1.04,.31],[48.87,-151.33,1,.86,5.34],[62.04,-148.84,1,1.15,5.9],[-380.45,-133.74,3,.94,3.28],[-378.35,-133.74,4,.97,5.64],[-376.25,-133.74,3,.99,5.98],[-325.07,-141.06,1,1.17,3.82],[-64.22,-137.48,5,.93,5.07],[-62.12,-137.48,4,1.11,.72],[-57.32,-140.36,2,.89,4.53],[-57.32,-136.96,3,1.16,5.42],[-55.22,-136.96,4,.81,2.59],[-53.12,-136.96,3,1.13,5.69],[-41.52,-135.12,5,.98,3.79],[-39.42,-135.12,4,1,.69],[-37.32,-135.12,4,.95,3.27],[-35.43,-141.12,1,.77,4.32],[-25.56,-138.21,5,.89,4.53],[-23.46,-138.21,4,.71,1.47],[-21.36,-138.21,5,.78,.98],[-106.56,-128.07,0,1.12,4.43],[-106.56,-124.67,3,.83,.56],[-104.46,-124.67,4,1.05,.08],[-102.36,-124.67,3,.71,.08],[-86.65,-127.69,3,.73,3.45],[-141.58,-116.53,0,.74,3.9],[-141.58,-113.13,4,.91,5.87],[-139.48,-113.13,4,.94,3.59],[-137.38,-113.13,4,1.1,.55],[-115.46,-119.93,2,1.07,6.01],[-106.86,-120.35,0,1.15,3.61],[-106.86,-116.95,4,.93,4.81],[-104.76,-116.95,4,1.06,.74],[-102.66,-116.95,3,.78,.97],[-94.38,-117.5,3,.83,5.07],[-92.28,-117.5,3,.87,3.21],[-90.18,-117.5,4,1.04,1.59],[-87.61,-118.33,4,1.11,2.12],[-234.43,-107.8,1,.77,5.21],[-234.43,-104.4,4,1.05,4.59],[-232.33,-104.4,5,1.19,5.64],[-180.83,-107.21,1,1.13,5.84],[-168.41,-102.92,4,.73,4.48],[-166.31,-102.92,3,.95,4.06],[-164.21,-102.92,4,.72,5.49],[-161.83,-107.65,0,.91,.09],[-139.89,-110.29,0,.79,5.07],[-95.93,-107.12,3,1.04,2.35],[-93.83,-107.12,4,1.19,.56],[-91.73,-107.12,4,.95,.9],[-233.18,-93.08,5,.86,4.94],[-231.08,-93.08,5,.96,6.28],[-204.27,-96.28,1,1.09,4.86],[-204.27,-92.88,3,1.18,1.66],[-202.17,-92.88,3,.9,4.96],[-200.07,-92.88,4,.97,5.17],[-147.33,-99.19,0,.79,6.04],[-147.33,-95.79,4,.99,3.02],[-145.23,-95.79,5,.8,3],[-143.13,-95.79,4,.71,4.62],[-53.91,-97.18,5,1.11,.52],[-51.81,-97.18,3,1.11,5.95],[-49.71,-97.18,5,.73,.67],[-43.01,-98.91,0,.88,1.72],[-43.01,-95.51,3,1.13,3.36],[-40.91,-95.51,3,1.01,1.63],[-38.81,-95.51,4,.76,1.8],[-31.85,-96.6,0,.88,4.63],[-23.96,-96.01,5,.86,3.17],[-21.86,-96.01,5,1.02,4.33],[-19.76,-96.01,4,.86,1.47],[63.16,-95.98,0,.88,4.7],[63.16,-92.58,4,.88,2.36],[65.26,-92.58,4,1.06,4.31],[67.36,-92.58,3,.81,.61],[92.15,-98.21,1,.93,1.88],[92.15,-94.81,5,.76,3.57],[94.25,-94.81,4,1.1,5.23],[96.35,-94.81,3,1,1.26],[99.91,-96.74,5,1.19,5.7],[102.01,-96.74,5,.86,4.16],[104.11,-96.74,4,.9,4.97],[126.3,-97.46,4,.98,.54],[128.4,-97.46,4,1.03,2.84],[130.5,-97.46,4,.91,4.34],[135.15,-98.69,1,.99,.23],[156.43,-96.99,4,.98,2.08],[158.53,-96.99,5,.93,1.62],[160.63,-96.99,4,1.09,4.74],[-231,-82.43,5,.73,4.96],[-190.36,-85.94,1,1,1.98],[-190.36,-82.54,4,.73,.04],[-188.26,-82.54,5,.77,4.72],[-186.16,-82.54,4,.94,6.22],[-168.64,-85.99,1,1.17,4.52],[-168.64,-82.59,3,.84,4.29],[-166.54,-82.59,4,.72,6.24],[-164.44,-82.59,3,.94,2.32],[-128.73,-85.3,2,.88,2.99],[-128.73,-81.9,5,1.02,4.91],[-126.63,-81.9,4,.98,1.21],[-124.53,-81.9,3,.86,6.06],[-105.96,-90.39,0,.71,4.76],[-105.96,-86.99,5,.77,1.09],[-103.86,-86.99,3,.84,6.02],[-101.76,-86.99,4,.78,4.8],[-57.46,-82.37,4,.88,5.04],[-55.36,-82.37,4,.85,2.63],[-53.26,-82.37,4,1.01,2.63],[-25.77,-84.98,2,.95,3.21],[-25.77,-81.58,4,1.01,.71],[-23.67,-81.58,3,.97,6.01],[-21.57,-81.58,3,.7,1.29],[81.84,-84.62,5,.99,2.06],[83.94,-84.62,4,.89,3.83],[162.8,-86.59,0,1.06,3.82],[232.92,-82.84,4,.94,2.1],[235.02,-82.84,5,.78,5.33],[-339.19,-72.23,3,.8,1.56],[-337.09,-72.23,3,1.06,3.86],[-325.96,-77.05,1,.78,4.4],[-168.42,-77.55,1,.8,1.72],[-148.03,-74.43,0,1.11,1.42],[-138.67,-74.99,3,1,5.16],[-136.57,-74.99,5,.95,4.05],[-134.47,-74.99,4,.76,2.76],[-53.17,-78.77,0,.79,.75],[-53.17,-75.37,4,1.12,4.66],[-51.07,-75.37,3,.77,3.46],[-48.97,-75.37,4,1.11,1.36],[-25.23,-74.25,0,.75,1.43],[61.42,-74.26,3,.97,1.1],[63.52,-74.26,3,1.13,3.75],[65.62,-74.26,3,.89,5.32],[81.69,-74.05,3,.99,5.33],[83.79,-74.05,4,.96,2.35],[85.89,-74.05,4,.99,3.27],[152.53,-75.83,2,1.04,.89],[152.53,-72.43,3,.81,.08],[154.63,-72.43,4,.98,5.73],[156.73,-72.43,4,.73,1.42],[237.61,-78.77,0,1.15,5.16],[-379.99,-65.58,0,1.05,2.3],[-369.52,-66.21,1,1.19,5.84],[-369.52,-62.81,4,.97,3.18],[-367.42,-62.81,5,.8,1.9],[-365.32,-62.81,3,.95,5.13],[-360.44,-66.01,1,.83,.51],[-229.53,-65.63,3,.75,3.85],[-193.57,-66.12,1,.89,5.07],[-160.08,-63.86,1,.71,1.5],[-95.93,-64.92,1,.83,5.58],[-53.4,-66.03,0,.8,4.43],[-53.4,-62.63,5,.79,4.06],[-51.3,-62.63,5,.81,3.52],[-49.2,-62.63,4,.87,6.07],[-47.09,-64.74,1,.94,2.07],[-47.09,-61.34,5,1.06,4.49],[-44.99,-61.34,4,.91,1.09],[-42.89,-61.34,3,1.01,5.27],[-25,-64.6,1,.84,1.34],[-25,-61.2,5,1.09,.26],[-22.9,-61.2,4,.91,4.48],[-20.8,-61.2,5,1.03,4.54],[58.07,-65.36,1,.97,2.17],[58.07,-61.96,3,.74,2.76],[60.17,-61.96,5,1.12,3.53],[62.27,-61.96,3,.94,4.39],[83.21,-65.72,1,.74,2.16],[153.2,-69.08,1,1.05,5.81],[164.84,-69.41,1,1.08,3.8],[239.19,-63.58,0,1.1,.31],[239.19,-60.18,3,1.13,2.97],[241.29,-60.18,3,.96,4.39],[243.39,-60.18,3,.74,2.48],[-188.79,-53.5,0,.75,4.66],[-159.69,-53.36,1,.78,5.78],[-159.69,-49.96,4,.9,1.52],[-157.59,-49.96,4,.72,.76],[-155.49,-49.96,4,1.02,.84],[-115.77,-58.21,2,1.14,3.02],[-115.77,-54.81,3,.71,3.53],[-113.67,-54.81,5,.78,2.07],[-111.57,-54.81,5,1.1,.47],[-87.37,-54.76,0,.85,.94],[61.66,-51.72,3,.82,.29],[167.05,-50.58,3,.99,.33],[-370.86,-43.21,1,.9,2.32],[-229.37,-42.31,4,.9,1.1],[-227.27,-42.31,5,1.01,3.23],[-191.95,-41.01,4,.76,3.24],[-189.85,-41.01,3,.76,5.42],[-187.75,-41.01,5,.86,3.87],[-179.01,-40.25,4,1.04,4.95],[-176.91,-40.25,4,1.19,.9],[-174.81,-40.25,5,1.2,5.68],[-157.55,-42.99,5,.97,6.23],[-155.45,-42.99,5,.85,5.03],[-153.35,-42.99,4,1.02,3.03],[-87.06,-45.05,4,1.04,5.83],[-84.96,-45.05,3,1,2],[-52.49,-39.55,4,1.17,5.3],[-50.39,-39.55,4,.8,1.56],[-48.29,-39.55,3,.77,.08],[-42.86,-39.49,5,.97,4.49],[-40.76,-39.49,5,.73,.96],[-38.66,-39.49,3,.88,4.88],[-35.12,-46.9,2,1.16,4.73],[-35.12,-43.5,3,1.11,2.59],[-33.02,-43.5,3,.95,.26],[-30.92,-43.5,5,.86,3.31],[73.61,-44.61,3,.75,2.93],[75.71,-44.61,5,.74,5.06],[77.81,-44.61,4,1.12,.9],[154.54,-44.08,2,1.04,.55],[154.54,-40.68,5,.83,3.35],[156.64,-40.68,5,.89,4.34],[158.74,-40.68,5,.91,1.49],[165.96,-39.56,3,1.12,2.78],[168.06,-39.56,5,.72,5.42],[242.81,-44.3,5,1.09,1.11],[244.91,-44.3,5,.87,3.78],[-372.64,-32.77,1,.75,3.5],[-191,-32.91,5,.99,5.55],[-188.9,-32.91,3,1.09,6.23],[-186.8,-32.91,5,.9,4.53],[-178.98,-33.73,0,.94,.3],[-178.98,-30.33,3,1,2.11],[-173.25,-37.44,0,.95,1.55],[-173.25,-34.04,3,1.03,2.66],[-171.15,-34.04,5,1.13,2.21],[-169.05,-34.04,3,.89,6.21],[-151.3,-35.74,0,.77,3.01],[-151.3,-32.34,4,1.15,5.32],[-149.2,-32.34,4,.96,3.46],[-147.1,-32.34,3,1.14,.64],[-115.01,-33.25,1,.87,1.97],[-115.01,-29.85,4,.81,6.16],[-112.91,-29.85,5,.95,2.41],[-110.81,-29.85,4,1.12,1.78],[-109.26,-33.49,5,1.02,2.66],[-88.69,-28.94,5,.82,2.65],[-86.59,-28.94,4,.91,2.65],[-84.49,-28.94,4,.73,5.47],[-54.53,-33.25,3,.88,4.5],[-52.43,-33.25,4,.74,2.82],[-50.33,-33.25,4,.93,4.87],[-34.65,-34.55,1,.9,5.68],[-15.29,-30.82,5,.8,5.99],[49.8,-30.91,4,1.18,3.19],[51.9,-30.91,3,1.2,3.62],[73.41,-33.76,1,1,2.85],[152.74,-35.41,0,1.16,5.28],[152.74,-32.01,4,1.15,2.28],[154.84,-32.01,4,1.12,2.08],[156.94,-32.01,5,.77,1.55],[164.21,-31.35,5,1.11,3.34],[166.31,-31.35,3,1.11,3.02],[168.41,-31.35,5,.89,3.34],[-346.8,-18.9,4,.84,1.46],[-344.7,-18.9,5,1.15,4.53],[-342.6,-18.9,4,.86,3.82],[-338.61,-20.17,3,1.08,.83],[-336.51,-20.17,3,1.03,5.05],[-334.41,-20.17,3,1.19,.21],[-325.45,-23.94,1,.95,5.68],[-325.45,-20.54,3,.83,1.1],[-323.35,-20.54,5,.89,4.46],[-321.25,-20.54,5,.88,4.98],[-293.18,-22.28,3,.79,1.6],[-232.33,-20.75,4,.73,4.03],[-230.23,-20.75,4,1.08,1.57],[-228.13,-20.75,3,1.1,5.38],[-161.1,-22.72,4,.8,3.5],[-140.8,-22.98,2,.72,5.44],[-116.78,-27.22,2,.78,2.31],[-116.78,-23.82,5,1.18,3.35],[-114.68,-23.82,4,.92,2.17],[-112.58,-23.82,5,.83,2.76],[-99.37,-25.72,0,1.07,6.21],[-87.3,-27.14,1,.8,4.38],[-45.14,-22.59,5,1.18,5.95],[-43.04,-22.59,4,1.05,4.59],[-40.94,-22.59,5,1.05,3.14],[-33.8,-23.39,0,.89,3.83],[-33.8,-19.99,3,.85,1.5],[-31.7,-19.99,3,.93,.19],[-29.6,-19.99,5,.99,4.44],[71.69,-20.77,4,.73,3.71],[73.79,-20.77,4,.78,3.09],[75.89,-20.77,3,.98,3.34],[-379.18,-13.99,2,1.11,1.11],[-348,-11.5,5,.95,1.05],[-345.9,-11.5,4,.74,.5],[-343.8,-11.5,5,.89,3.56],[-336.75,-11.58,1,.87,.92],[-320.36,-14.58,0,.83,2.56],[-288.2,-10.18,5,1.13,2.32],[-286.1,-10.18,3,1.12,4.22],[-284,-10.18,5,1.12,2.9],[-262.43,-11.63,0,1.09,5.79],[-262.43,-8.23,4,.87,4.47],[-260.33,-8.23,5,1.04,4.95],[-258.23,-8.23,3,1.12,4.73],[-246.28,-16.31,0,.91,4.5],[-246.28,-12.91,3,.98,3.94],[-244.18,-12.91,4,.95,2.3],[-242.08,-12.91,5,.71,.84],[-236,-16.81,0,.92,.82],[-236,-13.41,3,1.1,1.03],[-233.9,-13.41,3,.91,3],[-231.8,-13.41,5,1.15,3.68],[-168.77,-11.3,5,1,1.05],[-166.67,-11.3,4,.87,5.72],[-164.57,-11.3,4,.84,.83],[-162.6,-14.3,0,.97,.62],[-162.6,-10.9,3,.73,4.3],[-160.5,-10.9,5,.94,3.57],[-158.4,-10.9,4,1.14,4.98],[-125.4,-12.11,3,.71,5.62],[-104.98,-8.18,3,.79,2.26],[-102.88,-8.18,3,1.17,6.27],[-100.78,-8.18,4,1.17,.5],[-96.99,-11.75,0,1.02,5.22],[-96.99,-8.35,4,1.03,1.22],[-94.89,-8.35,4,1.18,3.32],[-92.79,-8.35,5,.87,.15],[73.9,-12.04,3,1.08,.22],[76,-12.04,5,1.03,.83],[78.1,-12.04,3,1.16,2.77],[79.1,-12.22,4,1.09,4.06],[81.2,-12.22,4,1.09,1.01],[83.3,-12.22,5,.79,.89],[155.87,-12.55,4,1.08,2.93],[157.97,-12.55,3,.99,3.33],[160.07,-12.55,5,1,2.69],[162.57,-12.14,2,1.03,1.42],[162.57,-8.74,5,1.09,1.14],[164.67,-8.74,5,1.19,3.99],[166.77,-8.74,3,.91,5.4],[250.28,-12.18,0,1.17,3.07],[250.28,-8.78,4,1.05,4.54],[252.38,-8.78,4,1.16,.17],[254.48,-8.78,4,.7,1.69],[-378.46,-1.62,5,.86,5.75],[-376.36,-1.62,4,.74,5.39],[-341.17,-5.43,0,1.04,2.02],[-284.59,-5.77,0,.82,5.26],[-265.59,-2.39,1,1.01,3.22],[-232.83,-4,0,.9,4.99],[-232.83,-.6,3,.74,3.43],[-230.73,-.6,3,.81,3.12],[-228.63,-.6,4,1.1,4.73],[-181.98,-2.02,3,1.02,4.1],[-179.88,-2.02,5,1.01,1.73],[-177.78,-2.02,3,1.11,.38],[-157.49,1.65,5,.77,5.72],[-155.39,1.65,4,.93,5.31],[62.17,-.75,3,.95,4.42],[64.27,-.75,3,1.14,.29],[92.57,-3.53,1,.76,2.15],[103.87,2.77,5,.78,3.91],[105.97,2.77,4,.88,4.84],[108.07,2.77,3,1.04,4.38],[155.1,-1.89,4,1.18,4.06],[157.2,-1.89,3,.79,1.33],[159.3,-1.89,4,1.16,5.37],[163.19,-6.36,2,.81,3.19],[163.19,-2.96,3,.77,3.48],[165.29,-2.96,3,.87,5.68],[226.92,.69,4,1.17,2.31],[229.02,.69,4,1.07,.83],[231.12,.69,3,1.03,5.59],[238.16,-2.73,0,.83,1.61],[238.16,.67,3,.74,1.71],[240.26,.67,5,1,2.22],[242.36,.67,3,.81,4.64],[248.02,-2.49,1,.77,2.11],[248.02,.91,3,1.02,1.08],[250.12,.91,4,1.09,3.42],[252.22,.91,3,1.03,5.61],[-369.28,8.74,3,.74,3.09],[-284.76,9.24,2,.94,.72],[-284.76,12.64,3,.79,2.61],[-282.66,12.64,4,.85,5.77],[-280.56,12.64,4,1.01,6.12],[-266.05,6.17,0,.99,1.64],[-251.89,12.48,4,.95,1.47],[-249.79,12.48,5,.86,2.78],[-247.69,12.48,4,1.06,1.82],[-178.66,8.88,5,.92,3.92],[-176.56,8.88,3,1.18,4.57],[-174.46,8.88,3,1.04,2.83],[-173.36,7.21,1,.84,2.95],[-159.39,5.44,1,1.13,2.72],[-159.39,8.84,3,1.07,5.61],[-157.29,8.84,4,.98,4.44],[-141.64,5.14,0,.92,1.18],[-141.64,8.54,4,.92,5.06],[-139.54,8.54,3,.84,4.85],[-137.44,8.54,3,.72,2.87],[-116.75,5.72,1,.77,2.84],[-116.75,9.12,3,.8,6.01],[-114.65,9.12,4,.88,2.32],[-112.55,9.12,5,.86,.37],[-108.42,5.27,1,.77,4.78],[61.04,4.8,0,1.15,4.03],[102.52,4.88,0,1.11,5.56],[106.72,8.28,3,.95,2.18],[198.83,6.29,0,.77,.93],[-292.23,21.53,5,1.03,1.77],[-290.13,21.53,5,.93,5.8],[-286.08,15.77,1,1.17,3.89],[-274.22,16.73,0,.89,2.81],[-274.22,20.13,4,1.06,5.9],[-272.12,20.13,4,1.03,3.87],[-270.02,20.13,3,.85,2.82],[-264.68,15.19,0,.77,3.55],[-264.68,18.59,4,1.12,.15],[-262.58,18.59,3,1.12,3.05],[-260.48,18.59,5,.76,3.37],[-256.19,15.58,0,.72,3.67],[-173.94,18.19,4,.87,3.35],[57.52,23.37,5,1.12,2.03],[59.62,23.37,3,.93,5.27],[61.72,23.37,4,1.19,1.76],[105.17,23.68,5,.95,1.23],[107.27,23.68,4,.78,1.1],[109.37,23.68,5,.95,3.59],[111.31,20.04,4,1.02,4.73],[229.6,20.26,2,.94,2.76],[249.85,22.17,5,.84,5.74],[251.95,22.17,5,1.13,3.24],[254.05,22.17,5,1.19,1.47],[260.8,21.1,3,.8,.01],[262.9,21.1,4,1.19,2.3],[265,21.1,5,.78,3.47],[-378.2,29.94,1,.79,1.49],[-378.2,33.34,4,.98,.2],[-376.1,33.34,5,1.06,4.97],[-374,33.34,3,.82,2.72],[-370.54,25.54,0,.71,5.5],[-287.69,26.13,0,.94,5.6],[-287.69,29.53,4,.82,4.71],[-285.59,29.53,4,.74,2.16],[-149.54,28.62,1,.9,.95],[-149.54,32.02,4,.96,.3],[59.17,29.49,3,.73,1.7],[61.27,29.49,3,1.15,.37],[63.37,29.49,4,.85,3.74],[125.15,31.28,5,1.1,2.85],[210.15,26.83,0,.97,1.13],[210.15,30.23,5,.86,2.32],[212.25,30.23,3,.88,3.19],[227.46,25.98,1,1.05,5.56],[227.46,29.38,4,.85,2.86],[229.56,29.38,3,.89,.58],[231.66,29.38,5,.8,5.86],[249.35,31,0,.97,.48],[249.35,34.4,4,.8,1.47],[251.45,34.4,5,1.19,3.77],[253.55,34.4,3,1.18,1.56],[-370.26,36.2,1,.84,2.48],[-370.26,39.6,3,.88,1.43],[-368.16,39.6,3,.94,5.7],[-366.06,39.6,3,.96,2.13],[-336.79,39.02,1,1.18,3.76],[-336.79,42.42,3,.74,4.27],[-334.69,42.42,5,1.13,3.1],[-332.59,42.42,4,.78,2.48],[-329.48,39.06,5,.88,2.07],[-327.38,39.06,3,1.14,.06],[-325.28,39.06,4,1.18,2.54],[-315.73,39.15,0,.75,.06],[52.62,41.31,0,1.07,4.02],[52.62,44.71,4,.74,5.77],[54.72,44.71,4,.7,3.73],[56.82,44.71,5,.95,.51],[60.97,41.27,5,.91,3.22],[63.07,41.27,5,1.08,5.68],[120.53,40.09,4,.97,5.33],[122.63,40.09,3,1.16,3.96],[154.99,41.64,4,1.13,5.94],[157.09,41.64,4,1.12,5.56],[260.11,37.06,1,1.19,4.56],[260.11,40.46,3,.9,3.38],[262.21,40.46,5,.87,2.76],[264.31,40.46,3,.78,2.68],[270.18,39.03,1,.92,2.53],[270.18,42.43,5,.88,3.23],[-380.94,52.34,4,1.14,3.72],[-378.84,52.34,3,1.09,2.36],[-376.74,52.34,5,.91,1.15],[-362.24,49.24,1,.89,.2],[-362.24,52.64,4,.86,3.08],[-360.14,52.64,5,1,2.48],[-358.04,52.64,3,.98,5.9],[-318.77,55.22,5,.79,3.08],[-316.67,55.22,5,.75,4.55],[48.68,53.46,4,.97,3.3],[50.78,53.46,5,.71,3.89],[52.88,53.46,5,.75,2.83],[261.2,50.84,1,.78,2.59],[261.2,54.24,3,.84,5.34],[263.3,54.24,3,.88,3.52],[265.4,54.24,3,1.03,3.3],[272.92,46.81,1,1.1,2.92],[272.92,50.21,4,1.11,4.31],[-380.68,56.89,0,.99,6.02],[-349.05,60.86,2,.83,1.69],[-349.05,64.26,3,.82,1.88],[-346.95,64.26,4,.78,.2],[-344.85,64.26,3,1.19,4.62],[-337.07,60.15,1,.71,1.68],[-337.07,63.55,4,.8,4.01],[-334.97,63.55,4,.98,3.42],[-332.87,63.55,3,.8,5.96],[-328.02,60.8,1,.86,5.41],[-315.79,61.86,1,.83,4.84],[-315.79,65.26,4,1,1.26],[-313.69,65.26,4,.78,1.33],[50.89,60.45,1,1.14,2.14],[50.89,63.85,5,1.11,.09],[52.99,63.85,4,1.14,4.33],[55.09,63.85,5,.86,2.99],[124.61,64.11,3,.78,2.27],[177.02,64.19,3,1.18,4.96],[181.22,64.19,3,.82,1.53],[262.72,57.77,0,.91,2.6],[271.77,56.57,0,1.05,2.25],[271.77,59.97,3,.83,.03],[273.87,59.97,5,.94,5.21],[275.97,59.97,5,.98,5.79],[279.69,62.3,5,.83,.69],[281.79,62.3,5,1.14,3.03],[-380.3,67.82,2,.89,.5],[43.12,70.63,4,.97,.09],[45.22,70.63,3,.83,1.91],[49.43,76.13,4,.91,5.64],[51.53,76.13,3,.7,2.92],[53.63,76.13,3,1.02,1.43],[124.46,72.14,0,1.06,.69],[165.48,71.7,3,.99,3.46],[167.58,71.7,4,1.12,2.77],[174.9,70.77,4,.75,3.35],[261.78,68.23,1,.76,5.4],[261.78,71.63,5,.95,3.99],[263.88,71.63,3,1.04,2.64],[265.98,71.63,5,1.12,2.12],[-378.29,78.98,1,.93,1.48],[41.71,82.91,5,.76,4.37],[43.81,82.91,5,.89,.79],[45.91,82.91,5,.94,5.65],[52.32,86,4,.81,.51],[262.92,84.86,4,.76,1.36],[265.02,84.86,4,.72,1.64],[267.12,84.86,3,.89,3.24],[271.03,82.49,1,.91,.1],[282.07,81.79,0,.8,2.48],[282.07,85.19,4,.81,1.31],[284.17,85.19,5,1.07,1.73],[286.27,85.19,5,1.12,1.77],[-378.47,92.13,1,.92,1.24],[-378.47,95.53,5,.89,1.86],[-376.37,95.53,5,.98,4.1],[-374.27,95.53,3,.72,1.07],[-368.89,93.15,0,1.05,3.71],[-368.89,96.55,4,.74,5.11],[48.48,92.22,1,.77,4.09],[142.21,94.24,3,1.14,5.18],[144.31,94.24,4,1.03,1.9],[146.41,94.24,3,.92,4.1],[152.58,97.02,3,.91,2.98],[154.68,97.02,3,.92,4.7],[156.78,97.02,3,1.19,1.38],[175.69,96,4,.78,1.93],[177.79,96,5,.75,5.95],[179.89,96,5,.88,5.3],[268.57,96.76,5,.84,4.76],[270.67,96.76,4,.71,.03],[272.77,96.76,5,1.19,.75],[-382.08,102.47,0,1.08,4.54],[41.01,100.68,1,1.03,.67],[41.01,104.08,3,1.17,4.44],[43.11,104.08,3,1.19,1.79],[45.21,104.08,3,.86,5.78],[50.52,107.67,5,.94,5.68],[123.31,102.82,1,1.07,3.2],[271.9,102.19,5,.98,.17],[274,102.19,3,.9,1.12],[276.1,102.19,5,.75,4.71],[292.05,104.09,1,1.03,1.07],[292.05,107.49,5,.74,.76],[31.4,116.16,3,1.14,5.82],[33.5,116.16,4,.96,2.28],[35.6,116.16,5,.7,4.61],[123.33,115.89,5,1.17,2.44],[145.68,113.16,4,.95,5.96],[147.78,113.16,5,1.08,5.8],[149.88,113.16,5,.75,3.25],[177.43,113.43,4,.99,2.1],[293.01,115.42,5,1.16,2.14],[295.11,115.42,5,1.07,1.01],[28.3,126.33,4,1.12,2.7],[30.4,126.33,4,1.2,5.26],[32.5,126.33,3,1.04,1.6],[36.68,127.28,5,.84,3.09],[38.78,127.28,5,.77,4.82],[40.88,127.28,3,.74,.96],[50.54,124.21,1,.76,1.41],[50.54,127.61,3,1.1,1.31],[52.64,127.61,3,.71,1.28],[54.74,127.61,3,.96,5.29],[61.66,127.55,4,.94,.5],[63.76,127.55,4,.71,2.27],[65.86,127.55,4,1.01,2.06],[144.21,123.83,4,1,3.13],[146.31,123.83,3,1,1.64],[148.41,123.83,3,.75,3.39],[152.79,126.63,4,1.14,6.1],[154.89,126.63,4,1.15,4.6],[156.99,126.63,4,.74,3.09],[177.1,124.73,4,1.06,5.93],[179.2,124.73,4,.83,5.57],[181.3,124.73,4,.9,1.95],[260.14,120.68,1,.81,3.07],[260.14,124.08,4,.74,3.8],[262.24,124.08,5,.72,.07],[264.34,124.08,4,.9,6.2],[270.73,123.21,0,.96,3.15],[270.73,126.61,5,.97,1.74],[272.83,126.61,5,1.04,1.58],[274.93,126.61,5,.9,5.27],[282.73,123.16,1,.93,5.24],[282.73,126.56,4,.99,.57],[284.83,126.56,4,1.04,1.66],[286.93,126.56,5,1.16,2.83],[292.56,123.1,2,.72,5.5],[292.56,126.5,5,.85,1.42],[294.66,126.5,5,1.15,5.01],[296.76,126.5,4,.73,2.28],[50.08,133.65,5,1.15,3.34],[52.18,133.65,5,.81,2.93],[54.28,133.65,5,.92,5.32],[61.46,131.54,0,.8,5.22],[103.4,131.89,0,1.01,1.15],[-55.31,165.36,0,.74,3.9],[-42.41,165.81,4,.94,1.53],[-40.31,165.81,4,.79,.82],[-38.21,165.81,3,.82,5.52],[-36.81,166.52,1,.97,4.47],[-14.64,164.23,1,.78,2.06],[-14.64,167.63,5,.88,5.88],[-12.54,167.63,3,.89,4.85],[-10.44,167.63,4,.9,.54],[-4.31,168.2,3,.72,3.26],[-53.21,178.66,3,.83,1.21],[-51.11,178.66,4,1.04,5.24],[-15.65,173.6,0,.95,5.93],[-76.02,183.24,1,.76,1.46],[-54.64,184.9,1,.72,4.42],[-13.33,183.12,1,1.14,4.16],[-13.33,186.52,5,.75,.41],[-11.23,186.52,5,.99,2.47],[-68.91,199.52,5,.77,1.39],[-22.09,193.79,0,1.01,3.55],[-15.53,196.63,4,.91,3.88],[-13.43,196.63,4,.76,1.6],[-285.59,204.3,0,.91,2.81],[-285.59,207.7,5,.98,1.43],[-53.21,211.91,3,.96,5.76],[-51.11,211.91,3,.97,3.54],[-49.01,211.91,5,1.07,1.43],[-309.59,222.38,4,.71,1.8],[-307.49,222.38,3,1,4.23],[-305.39,222.38,3,.79,5.2],[-52.06,214.23,0,1.07,2.55],[-49.96,217.63,4,.7,6.04],[-47.86,217.63,5,1.09,5.36],[-327.43,232.14,5,.93,2.94],[-304.69,228.52,0,1.05,3.01],[-246.05,229.18,1,1.06,4.41],[-35.63,227,1,.98,1.89],[-33.53,230.4,4,.77,.78],[-31.43,230.4,4,1.04,1.71],[-22.07,228.93,3,.93,1.64],[-339.21,239.97,5,.99,1.86],[-337.11,239.97,4,1.06,1.28],[-335.01,239.97,4,.76,3.87],[-327.14,236.07,0,.74,5.18],[-327.14,239.47,5,.8,.98],[-306.67,238.5,4,1.07,5.54],[-304.57,238.5,3,1.13,4.42],[-299.46,238.39,1,.81,6],[-299.46,241.79,3,.9,3.36],[-297.36,241.79,4,.96,2.39],[-295.26,241.79,3,.8,.31],[-255.08,235.86,1,1.06,4.71],[-255.08,239.26,5,1.15,3.43],[-252.98,239.26,5,1.08,.16],[-250.88,239.26,4,.91,4.79],[-245.32,236.7,1,1.07,5.81],[-25.37,235.42,1,1.14,1.71],[-357.08,253.93,5,.82,.79],[-354.98,253.93,3,1.02,.69],[-352.88,253.93,3,.85,3],[-351.99,248.31,1,.78,.07],[-351.99,251.71,5,1.18,4.27],[-349.89,251.71,5,1.11,.48],[-312.61,254.26,4,.96,1.83],[-310.51,254.26,5,.75,4.84],[-295.56,248.78,0,.9,6.06],[-295.56,252.18,5,.99,3.37],[-293.46,252.18,4,.72,1.16],[-291.36,252.18,3,1.01,1.59],[-286.45,250.81,3,.71,5.89],[-284.35,250.81,3,1.12,3.31],[-282.25,250.81,3,1.19,.53],[-276.85,251.69,3,.81,4.52],[-274.75,251.69,5,.95,1.38],[-272.65,251.69,4,1.06,2.31],[-253.08,249.92,4,.82,4.42],[-250.98,249.92,4,.84,2.35],[-248.88,249.92,4,.9,2.33],[115.42,259.42,5,.94,3.63],[117.52,259.42,5,.87,4.49],[119.62,259.42,4,.79,3.09],[146.17,257.99,2,.84,5.22],[146.17,261.39,5,.97,2.55],[148.27,261.39,3,1.04,5.34],[150.37,261.39,4,.78,4.96],[155.44,262.48,5,.99,4.18],[175.8,265.29,3,1.11,6.22],[177.9,265.29,4,.99,.17],[180,265.29,4,1.14,4.14],[185.17,260.5,2,1.08,6.27],[194.01,260.51,5,1.01,5.26],[196.11,260.51,5,.91,.55],[198.21,260.51,5,.83,4.85],[209.67,263.61,4,.84,2.57],[211.77,263.61,5,1.09,6.06],[213.87,263.61,4,.96,1.95],[-315.59,273.55,5,.93,2.96],[-313.49,273.55,5,.8,4.23],[-311.39,273.55,5,.95,1.82],[-307.49,269.97,1,1.12,2.48],[-273.14,273.37,3,1.17,.55],[-271.04,273.37,5,1.03,1.84],[-214.27,267.76,0,.76,5.25],[-214.27,271.16,3,1.15,4.54],[-212.17,271.16,4,.87,2.25],[176.33,273.83,5,.81,3.36],[178.43,273.83,4,.81,4.57],[195.8,271.88,0,.95,5.16],[195.8,275.28,5,1.1,2.72],[197.9,275.28,3,.82,.24],[200,275.28,3,1.2,5.02],[205.99,268.36,0,.86,.65],[-370.96,283.63,3,.96,4.55],[-368.86,283.63,5,1.04,3.66],[-366.76,283.63,4,.83,3.72],[-357.39,281.16,1,.92,1.69],[-357.39,284.56,4,1.1,3.73],[-355.29,284.56,5,1.12,2.08],[-353.19,284.56,5,1.16,1.75],[-328.44,280.68,0,.97,.17],[-328.44,284.08,3,.96,4.03],[-326.34,284.08,4,.9,3.62],[-324.24,284.08,4,.71,3.49],[-318.58,284.18,4,.87,4.03],[-316.48,284.18,3,1.1,5.52],[-314.38,284.18,3,.97,5.25],[-297.64,282.44,0,.81,1.42],[-297.64,285.84,5,1.18,1.72],[-295.54,285.84,4,1.08,.28],[-293.44,285.84,3,1.16,3.31],[-209.89,280.12,1,1.13,1.56],[-3.82,281.18,0,1.18,4.68],[-3.82,284.58,4,.89,2.75],[-1.72,284.58,3,1.13,3.95],[.38,284.58,5,.83,1.98],[114.88,280.8,4,1.05,3.73],[116.98,280.8,4,.97,.78],[119.08,280.8,4,1.01,2.47],[123.23,279.73,2,.79,2.02],[154.18,278.22,0,1.03,5.38],[198.34,277.04,0,.71,2.11],[335.27,285.47,5,.9,2.26],[-346.17,292.67,0,.73,4.17],[-335.85,288.21,1,.77,4.66],[-297.97,287.56,0,1.13,2.97],[-297.97,290.96,3,1.19,5.45],[-295.87,290.96,4,.97,2.61],[-293.77,290.96,3,.99,1.96],[-287.85,291.36,4,.77,3.05],[-264.52,293.44,0,.81,1.96],[-3.34,292.06,1,1.03,3.07],[7.45,290.76,0,.92,.22],[18.29,292.23,5,1.02,4.16],[20.39,292.23,4,1.16,4.52],[22.49,292.23,5,.86,2.02],[304.3,291.01,0,1.15,4.86],[304.3,294.41,5,.95,4.58],[306.4,294.41,5,.9,3.54],[308.5,294.41,3,1.15,3.7],[313.89,296.81,5,1.19,1.77],[315.99,296.81,4,1.16,5.29],[318.09,296.81,4,.78,3.1],[321.65,293.26,1,.9,5.57],[331.07,289.1,1,1.18,.12],[-314.63,299.15,1,.96,5.39],[-314.63,302.55,4,.77,.08],[-312.53,302.55,5,.75,5.82],[-310.43,302.55,3,.8,3.05],[-309.7,301.45,1,1,.98],[-309.7,304.85,3,.97,2.69],[-307.6,304.85,3,1.16,2.64],[-305.5,304.85,5,.74,1.2],[-293.71,299.51,0,.89,.29],[-286.56,298.06,0,1.06,2.2],[-286.56,301.46,5,1.17,2.24],[-284.46,301.46,5,1.09,1.83],[-265.07,301.71,4,.79,3.16],[-262.97,301.71,3,.81,3.53],[-260.87,301.71,3,.9,6.2],[-256.86,299.43,0,1.02,.6],[-244.81,304.92,3,.78,4.43],[-242.71,304.92,3,.96,.35],[-240.61,304.92,4,.8,2.53],[-220.57,300.52,1,.71,2.21],[-220.57,303.92,4,1.03,2.5],[-218.47,303.92,4,.93,1.9],[-216.37,303.92,4,1.16,5.31],[-213.19,301.21,2,.88,1.06],[-213.19,304.61,4,1.03,5.65],[-211.09,304.61,5,.86,3],[-208.99,304.61,5,.8,1.61],[37.43,302.74,0,.87,3.36],[58.34,303.82,3,1.04,5.88],[60.44,303.82,4,.81,4.96],[62.54,303.82,3,1.1,1.45],[178.58,304.5,4,1.03,3.6],[180.68,304.5,4,.76,1.48],[182.78,304.5,5,.94,6.28],[237.28,306.58,3,1.17,1.83],[239.38,306.58,4,.97,3.33],[241.48,306.58,5,.86,6.02],[251.2,303.61,5,1.02,.48],[253.3,303.61,4,.72,5.22],[255.4,303.61,4,.89,.59],[258.38,302.31,3,.75,3.67],[260.48,302.31,5,.89,3.52],[262.58,302.31,4,1.2,2.25],[272.37,298.8,0,1.02,.37],[272.37,302.2,5,.98,.26],[274.47,302.2,3,.82,3.76],[276.57,302.2,3,1.02,3.07],[282.75,298.94,0,1.2,2.81],[294.31,301.98,5,.87,5.85],[296.41,301.98,3,1.06,4.68],[298.51,301.98,3,1.02,5.41],[336.09,300.88,1,1.06,5.52],[-359.7,317.55,3,.99,1.14],[-357.6,317.55,4,1.08,6.2],[-355.5,317.55,4,1.14,.75],[-266.21,311.99,1,.91,5.17],[-266.21,315.39,5,1.15,5.02],[-12.44,313.23,3,.94,.62],[-10.34,313.23,3,1.16,5.38],[-8.24,313.23,5,1.04,1.34],[72.79,312.46,2,.76,.79],[83.87,313.59,3,1,.18],[94.74,311.79,2,.81,5.22],[100.39,313.54,1,.82,.8],[100.39,316.94,3,1.01,2.9],[102.49,316.94,3,.76,2.24],[104.59,316.94,3,.88,1.23],[115.09,313.23,0,1.19,2.66],[115.09,316.63,3,1.12,4.58],[144.88,313.1,0,1.11,.24],[152.53,314.94,4,.87,5.57],[185.17,314.59,5,.86,2.53],[187.27,314.59,5,.88,5.76],[189.37,314.59,3,.81,5.16],[225.73,313.3,3,1.07,2.17],[227.83,313.3,4,1.18,3.36],[229.93,313.3,3,.99,5.31],[236.36,313.34,0,1.01,5.56],[236.36,316.74,4,.96,1.99],[238.46,316.74,5,.76,.61],[240.56,316.74,5,.94,1.82],[271.09,311.83,0,.74,2.76],[-370.72,323.57,4,.92,.38],[-368.62,323.57,5,.97,4.12],[-366.52,323.57,4,1.16,2.34],[-362.13,324.34,2,1.01,1.38],[29.73,319.36,1,.91,2.85],[79.55,323.03,1,.88,.55],[104.03,320.49,2,.71,2.16],[112.62,320.28,1,1.02,.78],[178.65,327.85,4,.98,5.42],[180.75,327.85,5,.79,3.95],[182.85,327.85,4,.95,4.2],[184.01,324.96,0,1.11,6.24],[184.01,328.36,5,.91,5.56],[186.11,328.36,3,.82,2.99],[188.21,328.36,5,1.14,2.13],[229.54,326.11,4,1.18,5.43],[231.64,326.11,3,.74,4.27],[233.74,326.11,3,.79,1.19],[-370.61,334.84,1,.91,3.8],[-350.01,338.29,5,.91,5.4],[-283.43,331.8,2,1.18,4.42],[-283.43,335.2,5,1,.21],[-281.33,335.2,5,1.18,4.53],[-279.23,335.2,3,.74,3.2],[-272.7,329.81,0,.86,4.81],[-272.7,333.21,3,.8,.25],[-270.6,333.21,3,.99,3.99],[-268.5,333.21,3,1.11,5.37],[-15.16,330.02,0,1.15,3.72],[31.31,334.29,1,1.06,2.37],[145.85,334.83,3,.83,1.83],[147.95,334.83,3,.8,3.37],[150.05,334.83,5,1.15,2.9],[153.69,335.67,3,.92,1.04],[199.95,334.27,3,1.04,5.52],[231.32,332.68,0,1.17,1.23],[-381.33,349.39,4,1.16,5.5],[-379.23,349.39,3,.81,4.87],[-338.39,344.37,0,1.03,4.68],[-325.85,348.51,4,.87,.65],[-323.75,348.51,3,.74,3.61],[-321.65,348.51,3,.79,.71],[-317.34,345.99,1,.96,3.72],[-317.34,349.39,5,.77,1.92],[-315.24,349.39,5,.87,5.73],[-313.14,349.39,5,.94,3.41],[-298.97,347.32,3,.87,5.74],[-296.87,347.32,5,1.11,2.37],[-294.77,347.32,3,.99,.42],[-243.26,344.15,0,1.08,6.15],[-243.26,347.55,5,.94,.81],[-241.16,347.55,5,.93,3.32],[-239.06,347.55,5,1,6.15],[-235.41,343.92,0,1.12,1.2],[-235.41,347.32,4,1.05,2.93],[-233.31,347.32,3,.89,1.3],[-231.21,347.32,3,1.18,4.22],[-220.51,343.82,1,.99,2.38],[-15.88,341.34,1,.89,.13],[81.45,342.71,0,1.16,4.21],[103.21,344.58,5,.72,4.14],[105.31,344.58,4,.75,4.78],[107.41,344.58,5,.76,6.15],[136,343.96,0,.72,5.41],[136,347.36,5,1.07,3.01],[138.1,347.36,5,.8,.47],[140.2,347.36,3,.97,2.35],[152.87,348.55,5,.82,2.04],[187.46,343.02,0,.98,2.47],[195.36,344.28,4,1.09,1.19],[197.46,344.28,4,.8,2.58],[199.56,344.28,4,.93,3.14],[228.76,345.84,4,.76,2.48],[230.86,345.84,3,1.11,3.59],[232.96,345.84,4,1.02,1.98],[-380.48,354.15,4,1.14,5.28],[-378.38,354.15,4,1.06,.81],[-361.38,355,2,1.1,5.52],[-340.24,353.1,0,.74,.45],[-340.24,356.5,4,.89,2.23],[-338.14,356.5,4,1.12,1.03],[-336.04,356.5,5,.89,4.44],[-328.48,351.41,1,.89,4.43],[-328.48,354.81,4,1.09,5.71],[-326.38,354.81,4,.82,.18],[-324.28,354.81,4,.76,1.39],[-306.57,355.45,1,1,1.02],[-235.07,354.17,5,.97,3.69],[-232.97,354.17,4,1.2,6.02],[-230.87,354.17,3,.89,1.15],[-22.68,354.51,4,.94,3.48],[-20.58,354.51,3,.83,.53],[-18.48,354.51,3,1.07,5.46],[103.37,352.78,2,.94,4.44],[103.37,356.18,3,.78,.67],[105.47,356.18,4,.78,1.5],[107.57,356.18,4,.96,5.16],[135.12,356.35,4,.94,5.58],[137.22,356.35,5,1.12,3.07],[139.32,356.35,3,.83,1.5],[145.36,352.48,1,.83,.51],[154.33,357.1,4,.76,2.03],[178.58,355.96,3,.97,.59],[180.68,355.96,4,.84,3.23],[205.59,357.57,4,1.02,4.36],[231.32,352.48,1,1.07,.84],[237.87,350.8,0,1.13,3.7],[270.8,352.81,0,.93,5.41],[270.8,356.21,3,1.06,.28],[272.9,356.21,3,.86,6.21],[275,356.21,3,1.09,1.34],[-368.24,363.25,0,1.19,4.27],[-348.79,364.87,5,1.07,4.69],[-288.87,368.34,4,.73,5.09],[-286.77,368.34,5,.74,3.09],[-284.67,368.34,3,.93,4.11],[-274.11,363.85,1,1,6.12],[-210.8,366.85,0,.97,2.54],[-20.65,364.41,1,.94,5.68],[48.9,361.28,1,.94,0],[102.88,366.69,0,.75,3.12],[145.45,362.96,1,.83,5.94],[145.45,366.36,4,.82,.77],[231.93,369.05,4,1.1,2.86],[234.03,369.05,4,1.18,5.24],[236.75,362.87,1,.98,2.27],[236.75,366.27,4,1.07,4.74],[238.85,366.27,5,.98,4.62],[240.95,366.27,5,.96,2.79],[252.27,369.47,4,.84,.16],[254.37,369.47,4,.94,5.55],[256.47,369.47,3,1.18,.18],[268.14,366.47,1,1.13,1.45],[279.64,366.8,2,.87,3.38],[301.34,365.54,1,.88,2.03],[301.34,368.94,3,1.14,2.81],[303.44,368.94,3,.89,2.15],[305.54,368.94,4,.9,3.28],[314.55,363.87,1,1.19,1.54],[314.55,367.27,5,1.13,2.66],[316.65,367.27,3,1.06,2.24],[318.75,367.27,4,1.02,3.21],[323.97,368.44,3,1.17,3.48],[326.07,368.44,3,1.03,.66],[328.17,368.44,5,.84,3.58],[335.31,364.89,1,.87,.7],[346.37,366.29,0,.81,1.73],[352.36,365.11,1,1.07,3.45],[352.36,368.51,4,1.18,3.27],[354.46,368.51,4,.79,.53],[356.56,368.51,4,.99,5.63],[-359.04,372.14,2,1.05,2.82],[-359.04,375.54,3,1.17,5.59],[-356.94,375.54,3,.75,4.07],[-354.84,375.54,4,1.04,2.25],[-286.8,375.26,0,.98,3.74],[-251.95,371.77,0,1.04,3.65],[-25.88,372.05,2,1.04,5.35],[-25.88,375.45,5,.97,2.19],[-23.78,375.45,4,.97,1.16],[-21.68,375.45,3,.97,.63],[-12.48,375.97,5,1.08,6.17],[-10.38,375.97,5,1.05,2.83],[-8.28,375.97,5,.78,1.03],[-4.14,376.91,0,.97,4.38],[5.57,375.05,0,1.06,.7],[19.35,378.79,5,1.18,5.78],[21.45,378.79,5,1.07,5.76],[23.55,378.79,5,.94,2.08],[31.18,378.71,5,.77,3.15],[33.28,378.71,3,.99,3.62],[35.38,378.71,4,1.09,3.13],[50.11,376.42,0,.79,.68],[50.11,379.82,5,1.18,1.6],[52.21,379.82,3,.71,1.87],[54.31,379.82,3,1.05,5.73],[62.11,376.92,0,1.06,3.7],[72.06,374.83,1,.98,5.06],[83.42,373.48,0,.96,2.58],[83.42,376.88,5,1.12,1.99],[85.52,376.88,5,.76,5.65],[87.62,376.88,5,.9,1.75],[94.29,377.09,2,.87,.8],[94.29,380.49,4,.93,5.45],[96.39,380.49,4,1.06,3.9],[98.49,380.49,3,1.02,5.69],[99.94,375.23,0,1.12,6.01],[99.94,378.63,4,1.03,5.94],[102.04,378.63,3,1.02,5.49],[236.85,372.27,1,1.15,1.92],[236.85,375.67,3,.91,5.9],[238.95,375.67,3,.73,4.56],[241.05,375.67,4,.71,4.3],[249.01,373.34,1,.79,.96],[-283.09,383.88,0,1.15,5.77],[-283.09,387.28,3,1.05,4.16],[-280.99,387.28,5,1.08,3.78],[-278.89,387.28,4,.77,1.17],[-274.97,382.96,0,1.16,2.84],[-274.97,386.36,3,1.1,.46],[-272.87,386.36,5,.84,5.45],[-270.77,386.36,4,.8,4.05],[-264.1,384.42,1,.73,3.07],[-264.1,387.82,3,1.01,3.01],[-262,387.82,5,1.11,4.56],[-259.9,387.82,4,.96,5.82],[-233.12,383,1,1.18,1.92],[-233.12,386.4,5,1.14,4.43],[-231.02,386.4,3,.99,1.89],[-228.92,386.4,3,.97,2.93]];var Cc=s=>document.getElementById(s),uh={value:0},Rc={value:1},Jf={value:0};async function $f(){let s={ash_color:"assets/ash_color.png",aspen_color:"assets/aspen_color.png",oak_color:"assets/oak_color.png",pine_color:"assets/pine_color.png",snow:"assets/snow.jpg",normal:"assets/normal.jpg"},e={};return await Promise.all(Object.entries(s).map(async([t,n])=>{let i=await new bi().loadAsync(n);i.wrapS=i.wrapT=Sn,i.anisotropy=2,e[t]=i})),e}function jf(s,e){let t=new qt({side:Lt,alphaTest:.34,map:[s.ash_color,s.aspen_color,s.pine_color][e]});return t.customProgramCacheKey=()=>"sprig"+e,t.onBeforeCompile=n=>{n.uniforms.t=uh,n.uniforms.seas=Rc,n.uniforms.oak={value:s.oak_color},n.vertexShader=`varying vec2 branch;uniform float t;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    branch=vec2(fract(sin(instanceMatrix[3].x*45.+instanceMatrix[3].z)*442.12),position.y);
    transformed.x+=uv.y*.076*sin(1.67*t+position.z+instanceMatrix[3].x);
    transformed.z+=uv.y*.04*cos(2.2*t+position.x+instanceMatrix[3].z);`),n.fragmentShader=`varying vec2 branch;uniform float seas;uniform sampler2D oak;
`+n.fragmentShader.replace("#include <map_fragment>",`vec4 twig=texture2D(map,vMapUv);
   if(branch.x<.33&&${e}<2)twig=texture2D(oak,vMapUv);
   if(${e}<2){
    if(seas<.5&&${e}==0){
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.99,.85,.75),.48*smoothstep(.23,.75,twig.g));
     if(branch.x<.33)diffuseColor.rgb=vec3(.29,.49,.086);
     else diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.72,.79),smoothstep(.14,.54,twig.g)*.64);
    }
    if(seas>1.5&&seas<2.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.63,.07,.015),branch.x*.65);
    if(seas>.5&&seas<1.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.076,.291,.046),branch.x*.49);
    diffuseColor.rgb*=.54+.85*smoothstep(2.,7.,branch.y);
   }
   diffuseColor*=vec4(vec3(.32+twig.g*1.08),twig.a);`)},t}function Ic(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}function Qf(){let s=Ic(41),e=[],t=[],n=[];function i(o,l,c,u){let f=l.clone().sub(o).normalize(),h=new V().crossVectors(f,new V(.01,.02,1)).normalize(),d=f.clone().cross(h),g=e.length/3,_=u===0?7:4;for(let m=0;m<2;m++)for(let p=0;p<_;p++){let x=p*Math.PI*2/_,v=c*(m?.6:1);if(e.push(...(m?l:o).clone().addScaledVector(h,Math.cos(x)*v).addScaledVector(d,Math.sin(x)*v).toArray()),n.push(...o.y<1?[.65,.63,.56]:[.114,.066,.039]),!m){let M=g+p,w=g+(p+1)%_;t.push(M,w,w+_,M,w+_,M+_)}}if(u>0&&u<4)for(let m=0;m<2;m++){let p=Math.PI*2*s();i(l,l.clone().addScaledVector(f,.83/u).add(new V(Math.cos(p)*.68/u,.61/u,Math.sin(p)*.68/u)),c*.57,u+1)}}let r=(o,l,c)=>new V(o,l,c);i(r(0,0,0),r(0,1.22,0),.173,0),i(r(0,1.22,0),r(.055,4.3,.03),.138,0),i(r(.055,4.3,.03),r(-.14,7.83,.28),.068,0);for(let o=0;o<11;o++){let l=o*2.4,c=2.18+o*.39,u=1.14+s()*.61-o*.066;i(r(.01,c,0),r(u*Math.cos(l),c+.83+s()*.77,u*Math.sin(l)),.073-o*.0036,1)}let a=new pt;return a.setAttribute("position",new je(e,3)),a.setAttribute("color",new je(n,3)),a.setIndex(t),a.computeVertexNormals(),a}function Zf(s,e,t){let n=s.onBeforeCompile;s.onBeforeCompile=function(i,r){n.call(this,i,r),Object.assign(i.uniforms,{frost:Jf,snowDiffuse:{value:e.snow},snowNormal:{value:e.normal},quarter:Rc}),i.vertexShader=`varying vec3 outdoorPoint;
`+i.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
    vec4 q=vec4(transformed,1.);
    #ifdef USE_INSTANCING
    q=instanceMatrix*q;
    #endif
    outdoorPoint=(modelMatrix*q).xyz;`),i.fragmentShader=`varying vec3 outdoorPoint;uniform float frost,quarter; uniform sampler2D snowDiffuse,snowNormal;
`+i.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
   vec2 coord=outdoorPoint.xz;
   float top=smoothstep(.15,.83,inverseTransformDirection(normal,viewMatrix).y);
   float grain=texture2D(snowDiffuse,coord/3.8).r;
   float variation=texture2D(snowNormal,coord/5.).g;
   float breakup=texture2D(snowDiffuse,coord/17.).g;
   float amount=frost*top;
   ${t?"amount*=.98;":"amount*=smoothstep(.19,.66,variation);"}
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.7,.806,.93)*clamp(.75+(grain-.67)*1.35+(variation-.5)*.46+(breakup-.7)*.55,.36,1.06),amount);
   `)},s.customProgramCacheKey=()=>t?"snowGround":"snowPlant"}function mx(s,e,t){let n=Ic(891),i=new Map,r=new xt,a=new pt,o=[],l=[],c=[];for(let m=0;m<42;m++){let p=n()*6.28,x=n()*1.9-.95,v=n()*1.46-.73,M=.18+n()*.34,w=o.length/3;o.push(x-.029,0,v,x+.029,0,v,x+.115*Math.cos(p),M,v+.115*Math.sin(p)),l.push(.06,.125,.012,.06,.13,.015,.47,.62,.09),c.push(w,w+1,w+2)}a.setAttribute("position",new je(o,3)),a.setAttribute("color",new je(l,3)),a.setIndex(c),a.computeVertexNormals();let u=new qt({vertexColors:!0,side:Lt}),f=new qt({side:Lt}),h=new qt({side:Lt}),d=new Qr(.065,0),g=new Zr(1,6);g.rotateX(-Math.PI/2);let _=[];for(let[m,p,x,v]of e){let M=Math.floor(m/54)+","+Math.floor(p/54);i.has(M)||i.set(M,[[],[],[]]);let w=i.get(M);if(x>=3){for(let T=0;T<2;T++)w[0].push([m+.2*n(),.025,p+(T?1:-1)*.91,n()*2,v,v,v,16777215]);for(let T=0;T<10;T++){let R=n()*6.28;w[1].push([m+Math.sin(R)*v*(.64+.58*n()),(.55+n()*.26)*v,p+Math.cos(R)*v*.69,R,1.18,.7,1.24,n()<.5?16768440:16750508])}}for(let T=0;T<(x<3?72:5);T++){let R=n()*6.28,y=x<3?1+n()*7:n()*1.9,b=m+Math.sin(R)*y,I=p+Math.cos(R)*y,A=Math.floor(b*5+2500)+5e3*Math.floor(I*5+2500);t[A]<9||w[2].push([b,t[51e6+A]/100+.018+n()*.012,I,R,.075+n()*.068,1,.052+n()*.037,[14582832,10044445,16758328,10172190][T%4]])}}for(let m of i.values())for(let p=0;p<3;p++){let x=m[p];if(!x.length)continue;let v=new Jt([a,d,g][p],[u,f,h][p],x.length);x.forEach(([M,w,T,R,y,b,I,A],N)=>{r.position.set(M,w,T),r.rotation.y=R,r.scale.set(y,b,I),r.updateMatrix(),v.setMatrixAt(N,r.matrix),p&&v.setColorAt(N,new Se(A))}),v.computeBoundingSphere(),s.add(v),_.push([v,p])}return(m,p,x)=>{u.color.set([12316305,11061623,16758347,9991483][p]);for(let[v,M]of _)v.visible=(M===0?p!==3:M===1?p===0:p===2)&&v.boundingSphere.distanceToPoint(m.position)<(x?23:45)}}function gx(s){let e=Ic(134),t=860,n=new pt;n.setAttribute("position",new je(Array.from({length:t*3},()=>e()),3));let i=new $t({uniforms:{t:uh,q:Rc,eye:{value:new V},pixel:{value:1}},transparent:!0,depthWrite:!1,vertexShader:`uniform float t,q,pixel;uniform vec3 eye;varying float phase,fade;varying vec3 tint;
  void main(){
   vec3 seed=position;
   float winter=step(2.5,q);
   phase=seed.z*192.+t*(1.7+seed.y*2.);
   vec3 p=seed*vec3(32.,12.,32.);
   p.y=mod(p.y-t*(.68+seed.x*.48+winter*.76),12.);
   p.x+=sin(phase*.6)*.45+t*.38;
   p.z+=cos(phase*.38)*.39;
   p.xz=mod(p.xz-eye.xz+16.,32.)-16.+eye.xz;
   vec4 v=modelViewMatrix*vec4(p,1.);
   fade=smoothstep(.65,2.,-v.z)*(1.-smoothstep(10.,16.,-v.z))*smoothstep(.02,.62,p.y)*(1.-smoothstep(9.,12.,p.y));
   if(p.z>360.&&p.z<374.&&p.x>136.&&p.x<197.&&p.y<7.5)fade=0.;
   gl_Position=projectionMatrix*v;gl_PointSize=clamp(pixel*(q<.5?29.:q<2.5?49.:14.)/max(.2,-v.z),1.,19.);
   tint=q<.5?vec3(1.,.72,.79):q<2.5?mix(vec3(.78,.24,.03),vec3(1.,.75,.22),seed.x):vec3(.96,.98,1.);
  }`,fragmentShader:`uniform float q;varying float phase,fade;varying vec3 tint;
  void main(){
   float a=sin(phase),b=cos(phase);vec2 p=mat2(a,b,-b,a)*(gl_PointCoord-.5);
   if(q<2.5)p.y*=1.1+abs(sin(phase*.68));
   float opacity=fade*(1.-smoothstep(.24,.5,length(p)));
   gl_FragColor=vec4(tint,opacity*.89);
  }`}),r=new fs(n,i);return r.frustumCulled=!1,s.add(r),(a,o,l,c)=>{r.visible=c&&o!==1,n.setDrawRange(0,Math.floor([370,0,230,t][o]*(l?.6:1))),i.uniforms.eye.value.copy(a.position),i.uniforms.pixel.value=innerHeight/820}}function ed(s,e,t,n){let i=new Set;s.traverse(_=>{let m=_.material;!_.isMesh||i.has(m)||(i.add(m),/^(中轴草地|campus|base|步道方砖|路缘|grass18|校内主路|步道及广场连线)$/.test(m.name)&&Zf(m,e,!0),/^(EZ19_|evergreen18|hedge|sunhedge|winehedge|greenhedge|wineleaf|sunleaf|实拍路段树冠)/.test(m.name)&&Zf(m,e,!1))});let r=mx(s,[...mr,...t],n),a=gx(s),o=[...mr,...t].filter(_=>_[2]<3),l=document.createElement("canvas");l.width=l.height=128;let c=l.getContext("2d"),u=Ic(601);for(let _=0;_<530;_++){let m=u()*6.28,p=Math.pow(u(),.61)*54;c.fillStyle="rgba(15,29,27,"+(.13+u()*.22)+")",c.beginPath(),c.ellipse(64+p*Math.cos(m),64+p*Math.sin(m),3+u()*5,1+u()*3,m,0,6.29),c.fill()}let f=new Jt(new Vt(1,1),new Ct({map:new rn(l),transparent:!0,depthWrite:!1,opacity:.54}),o.length),h=new xt;o.forEach(([_,m,p,x,v],M)=>{let w=n[51e6+Math.floor(_*5+2500)+Math.floor(m*5+2500)*5e3]/100;h.position.set(_+1.82*x,w+.043,m-1.21*x),h.rotation.set(-Math.PI/2,0,v),h.scale.set(7.5*x,6*x,1),h.updateMatrix(),f.setMatrixAt(M,h.matrix)}),s.add(f);let d=0,g="";return{last:0,animated:!0,update(_,m,p){this.last=m;let x=+document.body.dataset.climate,v=x===3&&Cc("snow").checked;this.animated=Cc("wind").checked&&!document.hidden,this.animated&&(uh.value+=Math.min(.08,(m-d)*.001)),d=m,g!==x+":"+v&&(f.material.opacity=[.46,.68,.39,.08][x],g=x+":"+v,Rc.value=x,Jf.value=v?1:0,document.body.style.setProperty("--tint",["#ffd5df","#b4f1d8","#ffce8e","#cae9ff"][x]),Cc("seasonTitle").textContent=["\u6625 \xB7 \u82B1\u5F00\u65B0\u7EFF","\u590F \xB7 \u7EFF\u836B\u957F\u65E5","\u79CB \xB7 \u91D1\u53F6\u843D\u5EAD",v?"\u51AC \xB7 \u521D\u96EA":"\u51AC \xB7 \u6674\u65E5\u67AF\u679D"][x],Cc("seasonHint").textContent=["\u6625","\u590F","\u79CB","\u51AC"][x]),r(_,x,p),a(_,x,p,this.animated&&(x!==3||v)),s.fog&&(s.fog.density*=[1.15,.96,1.08,v?1.68:1.09][x])}}}function td(s,e,t){let n=137,i=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,r=[],a=[],o=[],l=[],c=[],u=document.createElement("canvas");u.width=u.height=128;let f=u.getContext("2d"),h=565;function d(){return h=Math.imul(48271,h)>>>0,h/4294967296}for(let L=0;L<90;L++){let U=6+d()*107,F=64+(d()-.5)*111*Math.sin(U*.024+.2);f.save(),f.translate(F,U),f.rotate(d()*Math.PI);let D=110+Math.floor(d()*145);f.fillStyle="rgb("+D+","+D+","+D+")",f.beginPath(),f.moveTo(-11,0),f.quadraticCurveTo(0,-10,11,0),f.quadraticCurveTo(0,10,-11,0),f.fill(),f.restore()}let g=new rn(u),_=document.createElement("canvas");_.width=_.height=64;let m=_.getContext("2d"),p=m.createRadialGradient(32,32,0,32,32,32);p.addColorStop(0,"#122717a8"),p.addColorStop(.52,"#12271765"),p.addColorStop(1,"#12271700"),m.fillStyle=p,m.fillRect(0,0,64,64);let x=new Jt(new Vt(1,1),new Ct({transparent:!0,map:new rn(_),depthWrite:!1}),mr.length+e.length),v=0,M=[5013301,8166976,2974540,3698756,10526006,8270656];function w(L){let U=new pt,F=[],D=[],H=[],C=L<3;for(let W=0;W<(C?68:31);W++){let $=W*2.4,j=d(),re=Math.sin($),xe=Math.cos($),ie=C?L===2?2.2*(1-j)+.25:(L?2.02:2.4)*Math.sin(j*2.78+.28)*(.48+.64*d()):.89,k=xe*ie*(C?1:1.29),G=re*ie,K=C?2.04+j*5.11+(L===2?0:1.03):.32+j*.29,ae=C?1.01+d()*.47:.36+d()*.23,se=F.length/3,de=(d()-.5)*1.42,ge=Math.cos(de),he=Math.sin(de);for(let[Ue,ue]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let le=ge*Ue+he*ue,fe=ge*ue-he*Ue;F.push(k+ae*(re*le+xe*fe*.45),K+ae*fe*.85,G+ae*(-xe*le+re*fe*.45)),D.push((Ue+1)/2,(ue+1)/2)}H.push(se,se+1,se+2,se,se+2,se+3)}return U.setAttribute("position",new je(F,3)),U.setAttribute("uv",new je(D,2)),U.setIndex(H),U.computeVertexNormals(),U}function T(L,U){let F=[],D=[],H=[],C=L<3;function W(ie,k,G,K,ae,se,de,ge=4,he=7,Ue=!1){let ue=F.length/3;for(let le=0;le<=ge;le++)for(let fe=0;fe<he;fe++){let O=le/ge,ft=fe*6.283185/he+.23*le,Fe=Ue?1-.55*O:Math.sin(O*Math.PI)*(.83+.36*i()),ut=Ue?O*2-1:-Math.cos(Math.PI*O);F.push(ie+K*Fe*Math.cos(ft),k+ae*ut,G+se*Fe*Math.sin(ft));let Ie=new Se(de).multiplyScalar((.52+.69*O)*(.89+.21*i()));if(D.push(Ie.r,Ie.g,Ie.b),le>0){let P=ue+(le-1)*he+fe,S=ue+(le-1)*he+(fe+1)%he;H.push(P,P+he,S,S,P+he,S+he)}}}let $=L===2,j=[5.8,6.45,4.6][L],re=[2.45,2,1.86][L];if(C)if(W(0,j*.46,0,.205,j*.46,.205,7558211,2,7,!0),W(0,.62,0,.218,.62,.218,14998988,1,6,!0),$)for(let ie=0;ie<5;ie++)W(0,2+ie*1.24,0,2.15-ie*.32,1.73,2.15-ie*.32,3565389,3,U?6:10);else{W(0,j,0,re,L?3:2.26,re,L===0?5472308:8759611,5,9);let k=U?5:23;for(let G=0;G<k;G++){let K=G*2.4,ae=(G+.5)/k,se=re*(.58+.31*Math.sin(ae*Math.PI)),de=re*(.34+.24*i()),ge=Math.cos(K)*se,he=Math.sin(K)*se;if(W(ge,j+(ae-.48)*(L?4.3:3.4),he,de,de*(L?1.41:1.08),de,L?9943369:6329151,U?3:4,U?5:7),!U&&G<7)for(let Ue=1;Ue<=4;Ue++)W(ge*Ue/4,2.2+Ue*.4,he*Ue/4,.13,.45,.13,7360825,1,4,!0)}}else{let ie=M[L];W(0,.36,0,1.19,.4,.82,ie);for(let k=0;k<(U?3:13);k++){let G=2*i()-1,K=1.28*i()-.64;W(G,.31+i()*.17,K,.45,.26+i()*.19,.41,ie,4,7)}if(!U)for(let k=0;k<25;k++){let G=i()*2.55-1.27,K=(i()>.5?1:-1)*(.72+.29*i()),ae=.2+i()*.31;for(let se=-1;se<=1;se++){let de=F.length/3;F.push(G-.043,0,K,G+.043,0,K,G+se*.16,ae,K+.09),D.push(.04,.12,.025,.06,.14,.025,.3,.52,.09),H.push(de,de+1,de+2)}}}let xe=new pt;return xe.setAttribute("position",new je(F,3)),xe.setAttribute("color",new je(D,3)),xe.setIndex(H),xe.computeVertexNormals(),xe.computeBoundingSphere(),xe}let R=new Map;for(let[L,U,F,D,H]of[...mr,...e]){let C=[Math.floor(L/70),Math.floor(U/70),F].join("/");R.has(C)||R.set(C,[]),R.get(C).push([L,U,F,D,H])}let y=Qf(),b=new qt({vertexColors:!0}),I=new xt;for(let L of R.values()){let U=L[0][2];o[U]||(o[U]=[T(U,!1),T(U,!0)],l[U]=w(U),c[U]=U<3?jf(t,U):new qt({map:g,alphaTest:.33,side:Lt,color:M[U]}),a[U]=new qt({vertexColors:!0,side:Lt}));let F=new Jt(o[U][0],a[U],L.length),D=U<2?new Jt(y,b,L.length):null;D&&s.add(D);let H=new Jt(l[U],c[U],L.length);H.castShadow=!0,D&&(D.castShadow=!0),L.forEach(([C,W,$,j,re],xe)=>{I.position.set(C,.03,W),I.rotation.y=re,I.scale.setScalar(j),I.updateMatrix(),F.setMatrixAt(xe,I.matrix),H.setMatrixAt(xe,I.matrix),D?.setMatrixAt(xe,I.matrix),H.setColorAt(xe,new Se().setRGB(.76+.44*d(),.85+.24*d(),.79+.3*d())),I.rotation.set(-Math.PI/2,0,0),I.position.y=.047,I.scale.set(j*($<3?6.4:3.7),j*($<3?5.7:3.1),1),I.updateMatrix(),x.setMatrixAt(v++,I.matrix),I.rotation.set(0,0,0)}),F.computeBoundingSphere(),F.castShadow=!0,s.add(F),s.add(H),r.push([F,U,H,D])}s.add(x);let A=[[15706816,7906872,3766615,6788917,11974998,10895449],M,[13063196,16365112,3630412,9671745,15372589,10828329],[8412232,8609868,3298889,6771510,9920053,7482918]],N=o.map(L=>L.map(U=>U.getAttribute("color").array.slice())),B="";return(L,U,F,D,H)=>{let C=+document.body.dataset.climate,W=C===3&&document.getElementById("snow").checked;if(B!==C+"_"+W){B=C+"_"+W;for(let $=0;$<6;$++){let j=new Se(A[C][$]);c[$].color.copy(j),$<3&&c[$].color.multiplyScalar(1.03),W&&$>=2&&c[$].color.lerp(new Se(15397371),.58);for(let re=0;re<2;re++){let xe=o[$][re],ie=xe.attributes.color,k=xe.attributes.position,G=N[$][re],K=xe.attributes.normal;for(let ae=0;ae<ie.count;ae++){if($<3&&(k.getY(ae)<1.43||G[ae*3]>G[ae*3+1]*1.1))continue;let se=.4+.72*Math.min(1,Math.max(G[ae*3],G[ae*3+1],G[ae*3+2])/($===0?.31:$===1?.44:$===2?.14:.25)),de=j.clone().multiplyScalar(se*($>=3?.67:.81));W&&$>=2&&de.lerp(new Se(14477295),zt.smoothstep(K.getY(ae),-.6,.54)),ie.setXYZ(ae,de.r,de.g,de.b)}ie.needsUpdate=!0}}x.material.opacity=W?.44:C===3?.48:.95}for(let[$,j,re,xe]of r){let ie=$.boundingSphere.center.distanceTo(L)-$.boundingSphere.radius,k=D||ie<(H?j<3?105:56:j<3?194:105),G=ie<(H?21:F?30:65);xe&&(xe.visible=k&&ie<(C===3?115:H?24:F?32:72)),re.visible=G&&(j>=2||C!==3)&&!(C===3&&j>=3&&W),$.visible=k&&!(j<2&&(C===3||G)),$.geometry=o[j][G&&(!F||ie<11)?0:1]}}}function Pc(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new pt,c=0;for(let u=0;u<s.length;++u){let f=s[u],h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,f=[];for(let h=0;h<s.length;++h){let d=s[h].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+u);u+=s[h].attributes.position.count}l.setIndex(f)}for(let u in r){let f=nd(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let _=0;_<a[u].length;++_)d.push(a[u][_][h]);let g=nd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function nd(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Et(a,t,n),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let h=0,d=u.count;h<d;h++)for(let g=0;g<t;g++){let _=u.getComponent(h,g);o.setComponent(h+f,g,_)}}else a.set(u.array,l);l+=u.count*t}return i!==void 0&&(o.gpuType=i),o}function fh(s,e){if(e===Hl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===ur||e===ma){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===ur)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function id(s){let e=new Map,t=new Map,n=s.clone();return sd(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function sd(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)sd(s.children[n],e.children[n],t)}var Lc=class extends ii{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new vh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new Dc(t,at.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Dc(t,at.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Lh(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Si.extractUrlBase(e);a=Si.resolveURL(c,this.path)}else a=Si.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ar(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ld){try{a[at.KHR_BINARY_GLTF]=new Dh(e)}catch(f){i&&i(f);return}r=JSON.parse(a[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new kh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case at.KHR_MATERIALS_UNLIT:a[f]=new xh;break;case at.KHR_DRACO_MESH_COMPRESSION:a[f]=new Nh(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:a[f]=new Uh;break;case at.KHR_MESH_QUANTIZATION:a[f]=new Fh;break;default:h.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function xx(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Ft(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},gh=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Se(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Zt);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new gs(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ms(u),c.distance=f;break;case"spot":c=new ra(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ci(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},xh=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return Ct}extendParams(e,t,n){let i=[];e.color=new Se(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Zt),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Rt))}return Promise.all(i)}},_h=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},vh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new We(r,r)}return Promise.all(i)}},yh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Mh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},bh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Se(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Zt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Rt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Sh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Th=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Se().setRGB(r[0],r[1],r[2],Zt),Promise.all(i)}},wh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5),Promise.resolve()}},Ah=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Se().setRGB(r[0],r[1],r[2],Zt),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Rt)),Promise.all(i)}},Eh=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Ch=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Rh=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Ih=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Ph=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Dc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,f=i.byteStride,h=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,f,h,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*f);return a.decodeGltfBuffer(new Uint8Array(d),u,f,h,i.mode,i.filter),d})})}else return null}},Lh=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Dn.TRIANGLES&&c.mode!==Dn.TRIANGLE_STRIP&&c.mode!==Dn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],h=c[0].count,d=[];for(let g of f){let _=new tt,m=new V,p=new un,x=new V(1,1,1),v=new Jt(g.geometry,g.material,h);for(let M=0;M<h;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,M),l.SCALE&&x.fromBufferAttribute(l.SCALE,M),v.setMatrixAt(M,_.compose(m,p,x));for(let M in l)if(M==="_COLOR_0"){let w=l[M];v.instanceColor=new Gi(w.array,w.itemSize,w.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,l[M]);xt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),d.push(v)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},ld="glTF",va=12,rd={JSON:1313821514,BIN:5130562},Dh=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,va),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ld)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-va,r=new DataView(e,va),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===rd.JSON){let c=new Uint8Array(e,va+a,o);this.content=n.decode(c)}else if(l===rd.BIN){let c=va+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Nh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let f=Bh[u]||u.toLowerCase();o[f]=a[u]}for(let u in e.attributes){let f=Bh[u]||u.toLowerCase();if(a[u]!==void 0){let h=n.accessors[e.attributes[u]],d=gr[h.componentType];c[f]=d.name,l[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){i.decodeDracoFile(u,function(d){for(let g in d.attributes){let _=d.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}f(d)},o,c,Zt,h)})})}},Uh=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Fh=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},Nc=class extends Qn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=i-t,f=(n-t)/u,h=f*f,d=h*f,g=e*c,_=g-c,m=-2*d+3*h,p=d-h,x=1-m,v=p-h+f;for(let M=0;M!==o;M++){let w=a[_+M+o],T=a[_+M+l]*u,R=a[g+M+o],y=a[g+M]*u;r[M]=x*w+v*T+m*R+p*y}return r}},_x=new un,Oh=class extends Nc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return _x.fromArray(r).normalize().toArray(r),r}},Dn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},gr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ad={9728:Nt,9729:Ut,9984:Lo,9985:cr,9986:vs,9987:Wn},od={33071:Rn,33648:Zs,10497:Sn},dh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Bh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ji={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},vx={CUBICSPLINE:void 0,LINEAR:ls,STEP:cs},ph={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function yx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new jt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gn})),s.DefaultMaterial}function ws(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ci(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Mx(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;a.push(h)}if(i){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;o.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;l.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],f=c[1],h=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=h),s.morphTargetsRelative=!0,s})}function bx(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Sx(s){let e,t=s.extensions&&s.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+mh(t.attributes):e=s.indices+":"+mh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+mh(s.targets[n]);return e}function mh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function zh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Tx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var wx=new tt,kh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new xx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new bi(this.options.manager):this.textureLoader=new aa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ar(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return ws(r,o,i),ci(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Si.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=dh[i.type],o=gr[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Et(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=dh[i.type],c=gr[i.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,h=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,m;if(d&&d!==f){let p=Math.floor(h/d),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,v=t.cache.get(x);v||(_=new c(o,p*d,i.count*d/u),v=new us(_,d/u),t.cache.add(x,v)),m=new zi(v,l,h%d/u,g)}else o===null?_=new c(i.count*l):_=new c(o,h,i.count*l),m=new Et(_,l,g);if(i.sparse!==void 0){let p=dh.SCALAR,x=gr[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,w=new x(a[1],v,i.sparse.count*p),T=new c(a[2],M,i.sparse.count*l);o!==null&&(m=new Et(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,y=w.length;R<y;R++){let b=w[R];if(m.setX(b,T[R*l]),l>=2&&m.setY(b,T[R*l+1]),l>=3&&m.setZ(b,T[R*l+2]),l>=4&&m.setW(b,T[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let h=(r.samplers||{})[a.sampler]||{};return u.magFilter=ad[h.magFilter]||Ut,u.minFilter=ad[h.minFilter]||Wn,u.wrapS=od[h.wrapS]||Sn,u.wrapT=od[h.wrapT]||Sn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Nt&&u.minFilter!==Ut,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let h=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(h),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(f){return new Promise(function(h,d){let g=h;t.isImageBitmapLoader===!0&&(g=function(_){let m=new kt(_);m.needsUpdate=!0,h(m)}),t.load(Si.resolveURL(f,r.path),g,void 0,d)})}).then(function(f){return c===!0&&o.revokeObjectURL(l),ci(f,a),f.userData.mimeType=a.mimeType||Tx(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new rr,sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Hi,sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return jt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[at.KHR_MATERIALS_UNLIT]){let f=i[at.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),c.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new Se(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],Zt),o.opacity=h[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",f.baseColorTexture,Rt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Lt);let u=r.alphaMode||ph.OPAQUE;if(u===ph.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===ph.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ct&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new We(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==Ct&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ct){let f=r.emissiveFactor;o.emissive=new Se().setRGB(f[0],f[1],f[2],Zt)}return r.emissiveTexture!==void 0&&a!==Ct&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Rt)),Promise.all(c).then(function(){let f=new a(o);return r.name&&(f.name=r.name),ci(f,r),t.associations.set(f,{materials:e}),r.extensions&&ws(i,f,r),f})}createUniqueName(e){let t=wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return cd(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=Sx(c),f=i[u];if(f)a.push(f.promise);else{let h;c.extensions&&c.extensions[at.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=cd(new pt,c,t),i[u]={primitive:c,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?yx(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let d=0,g=u.length;d<g;d++){let _=u[d],m=a[d],p,x=c[d];if(m.mode===Dn.TRIANGLES||m.mode===Dn.TRIANGLE_STRIP||m.mode===Dn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Gr(_,x):new ht(_,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Dn.TRIANGLE_STRIP?p.geometry=fh(p.geometry,ma):m.mode===Dn.TRIANGLE_FAN&&(p.geometry=fh(p.geometry,ur));else if(m.mode===Dn.LINES)p=new Wr(_,x);else if(m.mode===Dn.LINE_STRIP)p=new vi(_,x);else if(m.mode===Dn.LINE_LOOP)p=new Xr(_,x);else if(m.mode===Dn.POINTS)p=new fs(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&bx(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ci(p,r),m.extensions&&ws(i,p,m),t.assignFinalMaterial(p),f.push(p)}for(let d=0,g=f.length;d<g;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&ws(i,f[0],r),f[0];let h=new Mt;r.extensions&&ws(i,h,r),t.associations.set(h,{meshes:e});for(let d=0,g=f.length;d<g;d++)h.add(f[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bt(zt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Xi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let f=a[c];if(f){o.push(f);let h=new tt;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Hr(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let f=0,h=i.channels.length;f<h;f++){let d=i.channels[f],g=i.samplers[d.sampler],_=d.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(g),u.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){let h=f[0],d=f[1],g=f[2],_=f[3],m=f[4],p=[];for(let v=0,M=h.length;v<M;v++){let w=h[v],T=d[v],R=g[v],y=_[v],b=m[v];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let I=n._createAnimationTracks(w,T,R,y,b);if(I)for(let A=0;A<I.length;A++)p.push(I[A])}let x=new na(r,void 0,p);return ci(x,i),x})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],f=c[1],h=c[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,wx)});for(let d=0,g=f.length;d<g;d++)u.add(f[d]);if(u.userData.pivot!==void 0&&f.length>0){let d=u.userData.pivot,g=f[0];u.pivot=new V().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new ir:c.length>1?u=new Mt:c.length===1?u=c[0]:u=new xt,u!==c[0])for(let f=0,h=c.length;f<h;f++)u.add(c[f]);if(r.name&&(u.userData.name=r.name,u.name=a),ci(u,r),r.extensions&&ws(n,u,r),r.matrix!==void 0){let f=new tt;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let f=i.associations.get(u);i.associations.set(u,{...f})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Mt;n.name&&(r.name=i.createUniqueName(n.name)),ci(r,n),n.extensions&&ws(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,f=l.length;u<f;u++){let h=l[u];h.parent!==null?r.add(id(h)):r.add(h)}let c=u=>{let f=new Map;for(let[h,d]of i.associations)(h instanceof sn||h instanceof kt)&&f.set(h,d);return u.traverse(h=>{let d=i.associations.get(h);d!=null&&f.set(h,d)}),f};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];Ji[r.path]===Ji.weights?e.traverse(function(h){h.morphTargetInfluences&&l.push(h.name?h.name:h.uuid)}):l.push(o);let c;switch(Ji[r.path]){case Ji.weights:c=ei;break;case Ji.rotation:c=ti;break;case Ji.translation:case Ji.scale:c=ni;break;default:n.itemSize===1?c=ei:c=ni;break}let u=i.interpolation!==void 0?vx[i.interpolation]:ls,f=this._getArrayFromAccessor(n);for(let h=0,d=l.length;h<d;h++){let g=new c(l[h]+"."+Ji[r.path],t.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=zh(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ti?Oh:Nc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ax(s,e,t){let n=e.attributes,i=new fn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new V(l[0],l[1],l[2]),new V(c[0],c[1],c[2])),o.normalized){let u=zh(gr[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new V,l=new V;for(let c=0,u=r.length;c<u;c++){let f=r[c];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],d=h.min,g=h.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),h.normalized){let _=zh(gr[h.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new dn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function cd(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=Bh[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return ct.workingColorSpace!==Zt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),ci(s,e),Ax(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Mx(s,e.targets,t):s})}var Uc=Math.PI/180,Ex=[100,172,283,355],hd=["4 \u6708 10 \u65E5","6 \u6708 21 \u65E5","10 \u6708 10 \u65E5","12 \u6708 21 \u65E5"];function Vh(s,e){let t=2*Math.PI/365*(Ex[s]-1+e/1440-.5),{sin:n,cos:i,asin:r,atan2:a}=Math,o=229.18*(75e-6+.001868*i(t)-.032077*n(t)-.014615*i(2*t)-.040849*n(2*t)),l=.006918-.399912*i(t)+.070257*n(t)-.006758*i(2*t)+907e-6*n(2*t)-.002697*i(3*t)+.00148*n(3*t),c=37.69*Uc,u=((e+o+4*112.6-480)/4-180)*Uc,f=n(c)*n(l)+i(c)*i(l)*i(u),h=-i(l)*n(u),d=i(c)*n(l)-n(c)*i(l)*i(u);return{alt:r(f)/Uc,az:(a(h,d)/Uc+360)%360}}function ya(s,e,t=6){let n=e?780:0,i=e?1439:720;for(;i-n>1;){let r=n+i>>1;Vh(s,r).alt<t!==e?n=r:i=r}return i}var qn=s=>document.getElementById(s),Ma=Math.PI/180,Fc=(s,e,t)=>{let n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)},xr=(s,e,t)=>new Se(s).lerp(new Se(e),t),Cx=[["#91be60","#ebc6ba","#bddc7a","#689d52","#9bbf68","#adc37b"],["#49854a","#649740","#81a848","#346746","#7cab56","#91af60"],["#cc5426","#f2b82f","#e18a28","#667639","#bd974b","#c4aa60"],["#94a7ac","#f1f6fa","#d3e0e6","#526c70","#e6eef3","#f2f6fb"]];function Rx(s){let t=new Uint8Array(1048576),n=301;for(let r=0;r<t.length;r++)n=Math.imul(n,1664525)+1013904223>>>0,t[r]=n>>>24;let i=new Vi(t,512,512);return i.wrapS=i.wrapT=Sn,i.generateMipmaps=!0,i.anisotropy=Math.min(4,s.capabilities.getMaxAnisotropy()),i.needsUpdate=!0,i}function Ix(s,e,t,n){let i=s.name,r=n?"facade":/^(road|asphalt|校内主路|细粒沥青|楼间通道|review_drive)$/.test(i)?"road":/玻璃|glass|review_turq/i.test(i)?"glass":/^(brick|review_brick2?)$/.test(i)?"brick":/步道|石铺地|^walk$|^plaza$|review_granite|review_tread/.test(i)?"paving":/石材|混凝土|concrete|^stone$|review_stone|review_white|^curb$|^路缘$|^massing$/.test(i)?"stone":/^(base|campus|gravel|review_grit|review_sand)$/.test(i)?"ground":null;if(!r)return;let a=s.onBeforeCompile;s.defines={...s.defines,["SURFACE_"+r.toUpperCase()]:1},s.onBeforeCompile=function(o,l){a.call(this,o,l),o.uniforms.aggregate={value:e},o.uniforms.duskFactor=t,o.vertexShader=`varying vec3 finishPoint;
`+o.vertexShader.replace("#include <worldpos_vertex>",`
      #include <worldpos_vertex>
      vec4 fp=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        fp=instanceMatrix*fp;
      #endif
      finishPoint=(modelMatrix*fp).xyz;`),o.fragmentShader=`
      varying vec3 finishPoint;
      uniform sampler2D aggregate;
      uniform float duskFactor;
      float finishHash(vec2 cell){
        vec3 v=fract(cell.xyx*vec3(.1031,.1030,.0973));
        v+=dot(v,v.yzx+33.33);
        return fract((v.x+v.y)*v.z);
      }
      `+o.fragmentShader.replace("#include <lights_fragment_begin>",`
      vec3 fn=inverseTransformDirection(normal,viewMatrix);
      vec3 aw=abs(fn);
      vec2 surfaceUV=aw.y>.72?finishPoint.xz:vec2(aw.x>aw.z?finishPoint.z:finishPoint.x,finishPoint.y);
      vec4 grainA=texture2D(aggregate,surfaceUV/7.0)-.5;
      float wear=texture2D(aggregate,surfaceUV/124.).g-.5;
      float tint=texture2D(aggregate,surfaceUV/590.).r-.5;
      float brightness=1.;
      #ifdef SURFACE_ROAD
        brightness=.78+.40*grainA.r+.28*grainA.g+.11*wear+.067*tint;
        brightness+=.19*(texture2D(aggregate,surfaceUV/20.).b-.5);
      #elif defined(SURFACE_GROUND)
        brightness=.90+.23*grainA.r+.13*wear+.09*tint;
      #elif defined(SURFACE_GLASS)
        bool glassSurface=true;
      #else
        #if defined(SURFACE_FACADE)
          bool glassSurface=glass;
          vec2 dim=vec2(1.18,.68);
        #elif defined(SURFACE_BRICK)
          vec2 dim=vec2(.27,.097);
        #elif defined(SURFACE_PAVING)
          vec2 dim=vec2(.63,.42);
        #else
          vec2 dim=vec2(1.15,.58);
        #endif
        vec2 tile=surfaceUV/dim;
        vec2 pixel=max(fwidth(tile),vec2(.0001));
        #if defined(SURFACE_BRICK) || defined(SURFACE_PAVING)
          tile.x+=.5*mod(floor(tile.y),2.);
        #endif
        vec2 edge=(.5-abs(fract(tile)-.5))*dim;
        vec2 gap=vec2(.006);
        vec2 aa=pixel*dim;
        vec2 line=(1.-smoothstep(gap-aa*.6,gap+aa*.6,edge))*min(vec2(1.),gap*2./aa);
        float joint=max(line.x,line.y);
        float slab=(finishHash(floor(tile))-.5)*(1.-smoothstep(.16,.75,max(pixel.x,pixel.y)));
        brightness=.97+slab*.117+.14*grainA.r+.085*wear+.052*tint-.37*joint;
        #ifdef SURFACE_BRICK
         brightness+=.42*joint+slab*.13;
        #endif
      #endif
      #if defined(SURFACE_FACADE) || defined(SURFACE_GLASS)
       if(glassSurface){
         vec3 incoming=normalize(finishPoint-cameraPosition);
         vec3 reflected=reflect(incoming,fn);
         float fresnel=pow(1.-clamp(dot(-incoming,fn),0.,1.),3.);
         float horizon=smoothstep(-.10,.21,reflected.y);
         vec3 sky=mix(vec3(.12,.21,.24),vec3(.48,.73,.92),horizon);
         float panel=finishHash(floor(surfaceUV/vec2(1.4,3.5)));
         totalEmissiveRadiance+=sky*(.12+.29*fresnel+.085*panel)*(1.-duskFactor);
         brightness=.75+.3*panel;
       }
      #endif
      material.diffuseColor*=brightness;
      #include <lights_fragment_begin>`)}}function Px(s,e,t){s.onBeforeCompile=n=>{Object.assign(n.uniforms,{night:e,snow:t}),n.vertexShader=`varying vec3 campusPos;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
campusPos = position;`),n.fragmentShader=`varying vec3 campusPos; uniform float night, snow;
`+n.fragmentShader.replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        vec3 code = vColor.rgb*255.;
        bool glass = distance(code,vec3(5,15,22))<0.6 || distance(code,vec3(2,7,10))<0.6 || distance(code,vec3(11,22,30))<0.6;
        vec3 worldN = inverseTransformDirection(normal,viewMatrix);
        if(glass) {
          vec3 cell = floor(campusPos / vec3(5.5,3.55,5.5)+vec3(.3,.05,.3));
          float hash = fract(sin(dot(cell,vec3(17.17,83.1,41.7)))*4375.52);
          vec3 lamp = mix(vec3(1.,.48,.15), vec3(1.,.84,.52),hash);
          totalEmissiveRadiance += lamp * night * smoothstep(.54,.63,hash)*.93;
          totalEmissiveRadiance += vec3(.018,.045,.067)*(1.-night);
        }
        if(campusPos.y>5. && worldN.y>.83 && !glass)
           diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.83,.90,.98),.87*snow);
        if(distance(code,vec3(30,56,14))<.6)
           diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.85,.91),snow);
      `)}}function Lx(s){let e={solarDir:{value:s},horizon:{value:new Se},zenith:{value:new Se},halo:{value:new Se},day:{value:1},gold:{value:0}},t=new $t({side:Qt,depthWrite:!1,uniforms:e,toneMapped:!1,vertexShader:`
      varying vec3 ray;
      void main() {
        ray=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform vec3 solarDir,horizon,zenith,halo;
      uniform float day,gold;
      varying vec3 ray;
      float hash(vec2 p){
        vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float noise(vec2 p) {
        vec2 a=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(a),hash(a+vec2(1,0)),f.x),mix(hash(a+vec2(0,1)),hash(a+1.),f.x),f.y);
      }
      void main(){
        vec3 d=normalize(ray);
        float h=clamp(d.y,0.,1.);
        float r=length(d-solarDir);
        float face=exp(-3.*r);
        vec3 c=mix(horizon,zenith,1.-exp(-5.5*h));
        vec2 p=d.xz/(h+.085)*vec2(2.,4.);
        float clouds=noise(p)*.55+noise(p*2.4)*.24+noise(p*5.)*.14+noise(p*11.)*.07;
        float w=smoothstep(.53,.8,clouds)*smoothstep(.01,.14,h);
        c=mix(c,mix(vec3(.95,.97,1.),halo,gold),w*day*.48);
        c+=halo*(face*.59+exp(-21.*r)*.88)*day*smoothstep(.0,.052,h);
        c=mix(c,vec3(1.,.955,.73),day*(1.-smoothstep(.013,.015,r)));
        vec2 star=d.xz/(.4+h)*290.;
        float pin=smoothstep(.994,1.,hash(floor(star)))*(1.-smoothstep(.06,.28,length(fract(star)-.5)));
        c+=vec3(pin*(1.-day)*smoothstep(.04,.32,h)*.8);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}),n=new ht(new Ln(4100,36,20),t);return n.renderOrder=-10,n.frustumCulled=!1,{mesh:n,uniforms:e}}async function ud(s,e,t,n=!1){let i=await new bi().loadAsync("assets/lawn.jpg");i.wrapS=i.wrapT=Sn,i.anisotropy=Math.min(4,e.capabilities.getMaxAnisotropy());let r=qn("snow"),a=new gs,o=new ps,l=new V,{mesh:c,uniforms:u}=Lx(l),f=new Or("#d0d7da",.0015),h=new ht(new Vt(8500,8500),new jt({roughness:1}));h.rotation.x=-Math.PI/2,h.position.y=-.35,h.receiveShadow=!0;let d={value:0},g={value:0},_=new Map,m=new Set,p=new Map;s.traverse(C=>{if(!C.isMesh)return;let W=C.material;/^(EZ19_|sunhedge|winehedge|sunleaf|wineleaf|greenhedge)/.test(W.name)&&p.set(W,W.color.clone()),W.name.startsWith("leaf18_")&&_.set(W,Number(W.name.slice(-1))),W.name==="grass18"&&_.set(W,7),W.name==="\u4E2D\u8F74\u8349\u5730"&&(W.onBeforeCompile=j=>{j.uniforms.lawn={value:i},j.vertexShader=`varying vec2 surfaceXY;
`+j.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
surfaceXY=position.xz;`),j.fragmentShader=`varying vec2 surfaceXY; uniform sampler2D lawn;
`+j.fragmentShader.replace("#include <color_fragment>",`
          #include <color_fragment>
          vec3 turf=texture2D(lawn,surfaceXY/3.6).rgb;
          float mottling=texture2D(lawn,vec2(-surfaceXY.y,surfaceXY.x)/38.).g;
          diffuseColor.rgb*=clamp(.32+dot(turf,vec3(.36,.65,.14))+.38*mottling,.53,1.36);
        `)});let $=W.name.match(/树冠 (\d)/);$&&_.set(W,Number($[1])-1),["hedge","edge"].includes(W.name)&&_.set(W,3),W.name==="\u4E2D\u8F74\u8349\u5730"&&_.set(W,4),W.name.startsWith("V0.4 grass")&&_.set(W,5),(W.name==="base"||W.name==="campus")&&_.set(W,6),C.userData.role==="supplied_building"&&m.add(W)});for(let C of m)Px(C,d,g);let x=Rx(e),v=new Set;x.magFilter=i.magFilter,x.minFilter=i.minFilter,s.traverse(C=>{!C.isMesh||v.has(C.material)||(v.add(C.material),Ix(C.material,x,d,m.has(C.material)))}),s.add(a,o,c,h),n&&s.add(a.target),a.castShadow=!0;let M=Math.min(e.capabilities.maxTextureSize,n?2048:window.devicePixelRatio>1.1?3072:2048);a.shadow.mapSize.set(M,M),Object.assign(a.shadow.camera,{left:-630,right:630,near:150,far:2250}),a.shadow.bias=-9e-5,a.shadow.normalBias=.42,a.shadow.radius=1.3,n&&(Object.assign(a.shadow.camera,{left:-62,right:62,near:1e3,far:1400}),a.shadow.bias=-12e-5,a.shadow.normalBias=.055,a.shadow.radius=1.8);let w=new V,T=1,R="day",y=!1,b=885,I=qn("clock"),A=qn("az"),N=qn("alt"),B=document.querySelectorAll("[data-moment]"),L=document.querySelectorAll("[data-season]");function U(){let C=Vh(T,b),W=y?+N.value:C.alt,$=y?+A.value:C.az,j=$<180,re=Fc(-7,3,W),xe=Fc(1,29,W),ie=1-xe;l.set(Math.sin($*Ma)*Math.cos(W*Ma),Math.sin(W*Ma),-Math.cos($*Ma)*Math.cos(W*Ma));let k=new V(.55,.69,-.47).normalize();w.copy(W>=0?l:k).multiplyScalar(1200),a.position.copy(w).add(a.target.position),a.color.copy(xr(j?"#ffad72":"#ff823e","#fff7ed",xe)).lerp(new Se("#98bffd"),1-re),a.intensity=W<0?.62*(1-re):(3.75-.86*xe)*Fc(0,4,W);let G=n?62:Math.min(640,Math.abs(a.position.y)*.5+90);Object.assign(a.shadow.camera,{top:G,bottom:-G}),a.shadow.camera.updateProjectionMatrix(),o.color.copy(xr("#738bcb",j?"#c6d5ff":"#efc3ce",re)).lerp(new Se("#e1efff"),xe),o.groundColor.copy(xr("#545b8e",j?"#bd977d":"#d5835a",re)).lerp(new Se("#c7bca1"),xe),o.intensity=.51+re*.96+xe*.42,d.value=1-Fc(-6,4,W),r.disabled=T!==3,g.value=T===3&&r.checked?1:0;for(let[ge,he]of p){ge.color.copy(he);let Ue=/^EZ19_(ash|aspen|young|plum)$/.test(ge.name);ge.visible=!(T===3&&Ue),T===2&&Ue&&ge.color.lerp(new Se("#da8829"),.7),T===3&&ge.color.lerp(new Se(g.value?"#e1e8ee":"#76633a"),g.value?.7:.42)}let K=Cx[T];for(let[ge,he]of _)ge.name.startsWith("leaf18_")&&(ge.visible=T!==3),he===7?ge.color.set(["#769442","#507733","#a28745",g.value?"#dfe4e9":"#b89968"][T]):he===6?ge.color.set(g.value?"#cfdce6":T===3?"#b9af97":"#a6b29e"):he===4?ge.color.set(["#9bb675","#698e42","#aa914d",g.value?"#eef3f7":"#bd9d6e"][T]):he===5?ge.color.set(["#6e963e","#5a883b"][ge.name.endsWith("_b")?1:0]):ge.color.set(K[he]);h.material.color.set(g.value?"#cfdce6":"#a6b29e"),u.horizon.value.copy(xr("#232f54",j?"#ffcea3":"#ffa178",re)).lerp(new Se("#cee5f5"),xe),u.zenith.value.copy(xr("#050c24",j?"#416dab":"#473b82",re)).lerp(new Se("#3074ba"),xe),u.halo.value.copy(xr(j?"#ffa052":"#ff7321","#fff9d6",xe)),u.gold.value=ie,u.day.value=re,s.background=u.horizon.value,f.color.copy(u.horizon.value),f.density=.00125+ie*35e-5,e.shadowMap.needsUpdate=!0;let ae=ge=>String(ge).padStart(2,"0");qn("date").textContent=hd[T]+" \xB7 \u5317\u4EAC\u65F6\u95F4",qn("hour").textContent=y?"\u624B\u52A8":ae(Math.floor(b/60))+":"+ae(b%60),I.value=b;let se=ya(T,!1,0)/14.4,de=ya(T,!0,0)/14.4;I.style.setProperty("--light-track","linear-gradient(to right,#29345b "+(se-6)+"%,#ffa869 "+se+"%,#b9dfe8 "+(se+8)+"%,#b9dfe8 "+(de-8)+"%,#ff915e "+de+"%,#29345b "+(de+6)+"%)"),y||(A.value=Math.round($)%360,N.value=Math.max(0,Math.round(W))),qn("readout").textContent=W<0?"\u592A\u9633\u5728\u5730\u5E73\u7EBF\u4E0B \xB7 \u591C\u95F4\u7167\u660E\u6A21\u62DF":"\u592A\u9633\u65B9\u4F4D "+Math.round($)%360+"\xB0\u3000\u9AD8\u5EA6 "+W.toFixed(1)+"\xB0",qn("sunward").disabled=W<0,qn("follow").disabled=!y;for(let ge of B)ge.setAttribute("aria-pressed",String(!y&&ge.dataset.moment===R));for(let ge of L)ge.setAttribute("aria-pressed",String(+ge.dataset.season===T));document.body.dataset.light=y?"manual":R,document.body.dataset.climate=T,t()}function F(){y=!1,b={dawn:ya(T,!1),day:885,dusk:ya(T,!0),night:1230}[R]??b,U()}for(let C of B)C.onclick=()=>{R=C.dataset.moment,F()};for(let C of L)C.onclick=()=>{T=+C.dataset.season,y?U():F()};let D;function H(C){y=C,y||(b=+I.value,R="time"),cancelAnimationFrame(D),D=requestAnimationFrame(U)}return r.onchange=U,I.oninput=()=>H(!1),N.oninput=A.oninput=()=>H(!0),qn("follow").onclick=F,qn("light-panel").disabled=!1,F(),{direction:()=>l,beforeFrame(C){n&&a.target.position.distanceToSquared(C.position)>324&&(a.target.position.copy(C.position),a.position.copy(w).add(a.target.position),e.shadowMap.needsUpdate=!0),c.visible=h.visible=!!C.isPerspectiveCamera,c.position.copy(C.position),s.fog=c.visible?f:null}}}var xn=[["\u73CD\u73E0\u5976\u8336","\u81EA\u7531\u98DE\u884C",60,4,14986087],["\u67E0\u6AAC\u6C34","\u95EA\u7535\u51B2\u523A",45,3,16768329],["\u51B0\u9C9C\u67E0\u6AAC\u6C34","\u51BB\u7ED3\u5B66\u751F\u548C\u732B\u54AA",30,3,10019839],["\u828B\u5706\u8461\u8404","\u8D85\u7EA7\u8DF3\u8DC3",60,4,11899883],["\u8349\u8393\u6447\u6447\u5976\u6614","\u7F29\u5C0F\u81F3\u5341\u5206\u4E4B\u4E00",60,4,16750514],["\u68D2\u6253\u9C9C\u6A59","\u5DE8\u5927\u5316",30,4,16748322],["\u9690\u85CF\u7279\u8C03","\u80FD\u91CF\u7EF3\u6446\u8361",90,6,4253649]];function fd(s,e,t,n,i){let r=[];for(let R of s.children){if(!["building","supplied_building","massing"].includes(R.userData.role))continue;let y=new fn().setFromObject(R);y.max.y>5&&y.max.x-y.min.x<250&&r.push({box:y,o:R})}let a=new Float32Array(36),o=new pt;o.setAttribute("position",new Et(a,3));let l=new vi(o,new Hi({color:4325366,depthTest:!1,transparent:!0}));l.renderOrder=5,l.frustumCulled=!1,l.visible=!1,s.add(l);let c=new oa(new V,new V(0,-1,0),0,65),u=-1,f=null,h=0,d=0,g=!1,_=null,m=1,p=R=>zt.clamp(R,-438,438);function x(R,y){c.ray.origin.set(R,60,y);let b=r.filter(({box:A})=>R>=A.min.x&&R<=A.max.x&&y>=A.min.z&&y<=A.max.z);return c.intersectObjects(b.map(A=>A.o),!1).find(A=>A.point.y>2&&A.face.normal.y>.3)?.point.y||0}function v(){h&&_&&(e.x=_.x,e.z=_.z),h=d=0,g=!1,f=null,l.visible=!1}function M(R){v(),u=R,m=R===4?.1:R===5?3.6:1,n.root.scale.setScalar(m),R>=0&&i(xn[R][1]+" \xB7 "+xn[R][2]+" \u79D2")}function w(R){if(u===3)return(!h||g)&&(h||(_={...e}),d=31,g=!1),!0;if(u!==6)return!1;if(f)return f=null,d=Math.max(d,7),!0;h||(_={...e});let y=Math.sin(R),b=-Math.cos(R),I=1/0,A=null;for(let{box:N}of r){let B=zt.clamp(e.x+y*21,N.min.x,N.max.x),L=zt.clamp(e.z+b*21,N.min.z,N.max.z),U=B-e.x,F=L-e.z,D=U*y+F*b,H=Math.hypot(U,F),C=Math.abs(H-23)+2*(H-D);D>4&&H<85&&C<I&&(I=C,A={x:B,z:L,y:N.max.y})}return A?(f={anchor:A,x:e.x,z:e.z,t:0,y:h},g=!1,!0):(i("\u8BF7\u9762\u5411\u9644\u8FD1\u7684\u6559\u5B66\u697C\u518D\u53D1\u5C04"),!0)}function T(R,y,b){if(u===1)if(Math.hypot(y,b)>.001){if(l.visible=!0,l.material.color.setHex(16772177),a.copyWithin(3,0,33),a[0]=e.x+Math.random()*.28,a[1]=.8+Math.random()*.35,a[2]=e.z,!a[33]||Math.hypot(a[33]-e.x,a[35]-e.z)>20)for(let L=3;L<36;L+=3)a.set(a.slice(0,3),L);o.attributes.position.needsUpdate=!0}else l.visible=!1;if(f){let L=f,U=L.anchor,F=Math.min(1,(L.t+=R)/1.65),D=Math.sin(F*Math.PI/2);e.x=p(L.x+(U.x-L.x)*(.5-.5*Math.cos(F*Math.PI))),e.z=p(L.z+(U.z-L.z)*(.5-.5*Math.cos(F*Math.PI))),h=L.y+(U.y+2-L.y)*D+5*Math.sin(F*Math.PI),l.visible=!0,l.material.color.setHex(4325366);for(let H=0;H<12;H++){let C=H/11;a.set([e.x+(U.x-e.x)*C,h+1.45+(U.y-h-1.45)*C-.65*Math.sin(C*Math.PI),e.z+(U.z-e.z)*C],3*H)}return o.attributes.position.needsUpdate=!0,F===1&&(f=null,d=5,l.visible=!1),!0}if(u===6&&(l.visible=!1),!h&&!d)return!1;let I=p(e.x+y),A=p(e.z+b);if(x(I,A)<=h+.6)e.x=I,e.z=A;else if(!g&&d<0&&!x(e.x,e.z)&&!t.clearance(e.x,e.z))return v(),!0;let B=x(e.x,e.z);if(g&&B>0)return h=B,!0;if(g=!1,h+=d*R-5.5*R*R,d-=11*R,d<=0&&h<=B&&(h=B,d=0,g=B>0,!g&&t.clearance(e.x,e.z)<.65))try{Object.assign(e,t.spawn(e.x,e.z))}catch{v()}return!0}return{jump:w,set:M,move:T,reset:v,get height(){return h},get scale(){return m},get active(){return u},get swing(){return!!f}}}var Dx=[[-270,-144.8,6],[-216,55.2,3],[-5,-269.1,5.5],[16,-269.3,4.5],[86,128.5,7.2],[179,127.8,5.5],[-211.5,339.18,6.4],[-14.4,-317.3,15.5,1],[185.55,182.65,15,1]],$i=[-290.8,-60.5],Yt=s=>document.getElementById(s),dd=zt.clamp,Gh=new Map;function Nx(s){return Gh.has(s)||Gh.set(s,new jt({color:s,roughness:.56})),Gh.get(s)}function wi(s,e,t,n,i,r){let a=new ht(e,typeof t=="number"?Nx(t):t);return a.position.set(n,i,r),s.add(a),a}function ji(s,e,t,n,i,r,a,o){return wi(s,new wn(r,a,o),e,t,n,i)}function Yn(s,e,t,n,i){let r=new V(...n).sub(new V(...t)),a=wi(s,new Pn(i,i,r.length(),8),e,...t);return a.position.addScaledVector(r,.5),a.quaternion.setFromUnitVectors(new V(0,1,0),r.normalize()),a}function Hh(){let s=new Mt,e=1516845,t=1293775,n=12439251,i=[];for(let l of[-.58,.58]){let c=new Mt;c.position.set(0,.355,l),s.add(c),i.push(c);for(let[u,f,h]of[[.322,.034,e],[.295,.013,n]])wi(c,new ea(u,f,8,36),h,0,0,0).rotation.y=Math.PI/2;for(let u=0;u<6;u++){let f=u*Math.PI/6,h=.295*Math.cos(f),d=.295*Math.sin(f);Yn(c,n,[0,h,d],[0,-h,-d],.004)}Yn(c,e,[-.08,0,0],[.08,0,0],.038);for(let u of[-.065,.065])Yn(s,t,[u,.355,l],[0,.845,l<0?-.4:.145],.023),l>0&&Yn(s,t,[u,.355,l],[u,.34,0],.02)}Yn(s,t,[0,.34,0],[0,.86,.15],.039),Yn(s,t,[0,.34,0],[0,.78,-.42],.046),Yn(s,t,[0,.76,.12],[0,.83,-.4],.031),Yn(s,n,[0,.8,-.41],[0,1.12,-.35],.025),Yn(s,e,[-.32,1.12,-.35],[.32,1.12,-.35],.025),ji(s,e,0,.884,.15,.22,.07,.265),ji(s,15681850,0,.815,.296,.125,.054,.03),wi(s,new Pn(.118,.118,.08,18),e,0,.34,0).rotation.z=Math.PI/2;let r=[-1,1].map(l=>Yn(s,n,[l*.13,0,0],[l*.13,.17,0],.015)),a=[-1,1].map(l=>ji(s,e,l*.15,.34,0,.11,.025,.11));function o(l){for(let c of i)c.rotation.x=-l*2.6;a.forEach((c,u)=>{let f=l+u*Math.PI;c.position.setY(.34+.17*Math.cos(f)),c.position.z=-.17*Math.sin(f),r[u].position.set(c.position.x,.34+.085*Math.cos(f),c.position.z*.5),r[u].rotation.x=-f})}return o(0),{g:s,spin:o}}function Wh(){let s=new Mt;wi(s,new Pn(.061,.046,.165,18),16368772,0,0,0),wi(s,new Pn(.058,.055,.06,18),14035511,0,.01,0),wi(s,new Pn(.067,.068,.021,18),16776429,0,.085,0),Yn(s,13443893,[0,.08,0],[.017,.2,0],.009);for(let e=0;e<10;e++)wi(s,new Ln(.012,6,5),4727060,.046*Math.cos(e*.63),-.066,.046*Math.sin(e*.63));return s}function pd(s,e,t,n,i,r,a,o){let l=document.createElement("canvas");l.width=1024,l.height=Math.round(1024*n/t);let c=l.getContext("2d");c.fillStyle=a,c.fillRect(0,0,l.width,l.height),c.fillStyle=o,c.font="bold "+Math.round(l.height*.61)+"px Microsoft YaHei,sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText(e,512,l.height*.52,965);let u=new rn(l);return u.colorSpace=Rt,wi(s,new Vt(t,n),new Ct({map:u,toneMapped:!1}),0,i,r)}function Ux(s){let e=new Mt;s.add(e),e.position.set($i[0],0,$i[1]),e.rotation.y=-Math.PI/2+.01887;let t=14098486,n=16773080;ji(e,t,0,.64,.5,4.45,1.18,.85),ji(e,n,0,1.26,.5,4.65,.1,1),pd(e,"\u8425\u4E1A\u4E2D    \xB7    \u73B0\u5236\u73CD\u73E0\u5976\u8336",4.26,.54,.76,.94,"#bd1026","#fff8e7"),pd(e,"\u871C \u96EA \u51B0 \u57CE",7.95,.88,3.67,.11,"#d70c24","#ffffff").position.x=2.15;for(let r=-5;r<=5;r++){let a=r*.46,o=r%2?t:n;ji(e,o,a,2.98,.66,.46,.08,1.35).rotation.x=.15,ji(e,o,a,2.78,1.32,.46,.25,.065)}for(let r of[-1.9,1.9])ji(e,n,r,1.97,.79,.09,1.78,.09);for(let r=-2;r<=2;r++){let a=Wh();a.position.set(r*.36,1.43,.73),a.scale.setScalar(1.45),e.add(a)}let i=new ms(16766107,9,5);i.position.set(0,2.6,1.12),e.add(i)}function md(s,e,t,n){Ux(s);let i=Hh().g;s.add(i),i.visible=!1;let r=30,a=0,o=0,l=0,c=!1,u=!1,f=0,h=0,d=0,g=0,_=fd(s,t,e,n,I),m=0,p={label:()=>"",use:()=>{}};for(let[C,[W,$,j,re]]of xn.entries()){let xe=document.createElement("option");xe.value=C,xe.textContent=W+" \xB7 "+re+" \u5E01",Yt("flavour").add(xe)}function x(){m=+Yt("flavour").value,Yt("ability").textContent=xn[m][1]+" \xB7 "+xn[m][2]+" \u79D2",Yt("buy").disabled=r<xn[m][3],Yt("buy").textContent=Yt("buy").disabled?"\u4F59\u989D\u4E0D\u8DB3":xn[m][3]+" \u6821\u56ED\u5E01 \xB7 \u8D2D\u4E70"}Yt("flavour").onchange=x;let v={x:166,z:393},M=null,w=!1,T=(C,W)=>Math.hypot(t.x-C,t.z-W),R=()=>Dx.some(([C,W,$,j])=>Math.hypot(Math.max(0,Math.abs((j?t.z:t.x)-(j?W:C))-$),j?t.x-C:t.z-W)<5.6),y=()=>T(...$i)<6.6&&t.x<$i[0],b=()=>u?"\u4E0B\u8F66":w?"\u559D\u996E\u54C1":y()?"\u4E70\u5976\u8336":p.label()||(i.visible&&T(i.position.x,i.position.z)<3.5||R()?"\u9A91\u8F66":"");function I(C){Yt("notice").textContent=C,g=Date.now()+3e3}function A(){u=!1,i.visible=!0,i.position.copy(n.root.position),i.position.y=n.root.position.y-h,i.rotation.y=n.root.rotation.y,e.move(t,.8*Math.cos(i.rotation.y),-.8*Math.sin(i.rotation.y))}function N(){if(!(d||h||l||c||_.height))switch(b()){case"\u9A91\u8F66":u=!0,i.visible=!1,I("\u5DF2\u4E0A\u8F66 \xB7 \u63A8\u52A8\u6447\u6746\u9A91\u884C");break;case"\u4E0B\u8F66":A();break;case"\u4E70\u5976\u8336":x(),Yt("menu").hidden=!1;break;case"\u559D\u996E\u54C1":w=!1,l=Date.now()+1250;break;default:p.use()}}function B(){Yt("menu").hidden||!y()||w||r<xn[m][3]||(r-=xn[m][3],w=!0,n.tint(xn[m][4]),Yt("menu").hidden=!0,I("\u5DF2\u53D6\u5230"+xn[m][0]+" \xB7 \u70B9\u559D\u996E\u54C1\u4F7F\u7528"))}function L(C){if(!_.jump(C)&&!(l||M)){if(c){c=!1;return}if(_.active===0&&o>Date.now()&&!d){c=!0;return}!d&&!h&&!f&&(f=u?3.1:5.65,h=.001)}}function U(){_.reset(),u&&A(),h=f=d=0,M=null,c=!1,g=0,Yt("menu").hidden=!0}function F(C,W){return e.clearance(C,W)>1.1&&e.clearance(C,W,!0)>1&&!(Math.abs(C-$i[0])<1.9&&Math.abs(W-$i[1])<2.7)}function D(C,W,$){let j=Date.now();if(l&&j>=l&&(l=0,o=j+xn[m][2]*1e3,c=m===0,_.set(m)),o&&j>=o&&(o=0,c=!1,_.set(-1),I("\u996E\u54C1\u6548\u679C\u7ED3\u675F")),!_.move(C,W,$)){if(!c&&d&&!M){try{M=e.spawn(t.x,t.z)}catch{M=null}if(!M||!F(M.x,M.z)){M=v;e:for(let re=2;re<=86;re+=2)for(let xe=0;xe<48;xe++){let ie=t.x+re*Math.cos(xe*Math.PI/24),k=t.z+re*Math.sin(xe*Math.PI/24);if(F(ie,k)){M={x:ie,z:k};break e}}}}if(c||d)if(c)d=Math.min(48,d+C*15),d>=45&&(t.x=dd(t.x+W,-438,438),t.z=dd(t.z+$,-438,438),F(t.x,t.z)&&(v={...t}));else{let re=T(M.x,M.z),xe=Math.min(1,C*28/Math.max(re,.001));t.x+=(M.x-t.x)*xe,t.z+=(M.z-t.z)*xe,re<.2&&(d=Math.max(0,d-17*C)),d||(M=null)}else{let re=t.x,xe=t.z;!l&&Yt("menu").hidden&&e.move(t,W,$),Math.abs(t.x-$i[0])<1.9&&Math.abs(t.z-$i[1])<2.7&&(t.x=re,t.z=xe),F(t.x,t.z)&&(v={...t}),a+=Math.hypot(re-t.x,xe-t.z),a>=80&&(a-=80,r++,I("\u6821\u56ED\u63A2\u7D22 +1 \u5E01")),h&&(f-=12*C,h=Math.max(0,h+f*C),h||(f=0))}}}function H(){let C=Math.max(0,Math.ceil((o-Date.now())/1e3)),W=d||h||c||l||_.height?"":C?p.label():b();Yt("use").hidden=!W,Yt("use").textContent=W,Yt("leap").textContent=M?"\u964D\u843D\u4E2D":c?"\u964D\u843D":_.active===0?"\u8D77\u98DE":_.active===6?_.swing?"\u677E\u7EF3":"\u53D1\u5C04":"\u8DF3\u8DC3",Yt("wallet").textContent=C?xn[m][1]+" "+C+" \u79D2":r+" \u6821\u56ED\u5E01",Yt("notice").hidden=Date.now()>g}return{power:_,extra:p,say:I,earn:C=>{r+=C},move:D,reset:U,hud:H,jump:L,interact:N,buy:B,get riding(){return u},get air(){return d},get lift(){return d+h+_.height},get airborne(){return c||!!d||_.height>0},get cup(){return l?2:w?1:0},get busy(){return!!(h||d||o||l||g>Date.now())},get balance(){return r},get remaining(){return o-Date.now()}}}function _r(){let s=new Mt,e=new Mt;s.add(e);let t=2307405,n=1737086,i=15381646,r=16774361,a=2892843,o=12810296;function l(N,B,L,U,F,D){let H=new ht(B,new jt({color:L,roughness:.86}));return H.userData.fabric=L,H.position.set(U,F,D),N.add(H),H}function c(N,B,L,U,F,D,H,C){let W=l(N,new Ln(1,16,12),B,L,U,F);return W.scale.set(D,H,C),W}function u(N,B,L,U,F=0){return l(N,new Kr(L,U-2*L,6,12),B,0,F-U/2,0)}function f(N,B,L,U){let F=new Mt;return N.add(F),F.position.set(B,L,U),F}let h=f(e,0,.93,0);c(h,n,0,.263,0,.248,.361,.16),c(h,n,0,.056,0,.222,.134,.154),c(h,i,0,.654,0,.14,.175,.139),c(h,a,0,.73,.025,.152,.136,.151),c(h,a,0,.66,.083,.143,.125,.103),c(h,r,0,.51,.042,.228,.084,.179),c(h,t,0,.24,.172,.21,.26,.11),c(h,o,0,.244,.199,.187,.224,.108),c(h,t,0,.17,.27,.163,.108,.052),l(h,new wn(.069,.047,.015),r,0,.316,.3);let d=[];for(let N of[-1,1]){c(h,i,.134*N,.652,0,.024,.042,.029),c(h,a,.055*N,.655,-.13,.011,.014,.01),c(h,t,.149*N,.338,-.097,.036,.2,.047);let B=f(e,.112*N,.91,0),L=f(B,0,-.419,0);u(B,t,.107,.52,.06),u(L,t,.087,.48,.07),c(L,r,0,-.415,-.045,.096,.074,.162),c(L,t,0,-.376,-.026,.088,.066,.126);let U=f(h,.246*N,.442,0),F=f(U,0,-.302,0);u(U,n,.085,.425,.074),u(F,n,.068,.342,.05),c(F,i,0,-.301,0,.058,.084,.063),d.push({side:N,hip:B,knee:L,arm:U,elbow:F})}let g=document.createElement("canvas");g.width=g.height=64;let _=g.getContext("2d"),m=_.createRadialGradient(32,32,1,32,32,32);m.addColorStop(0,"#000a"),m.addColorStop(1,"#0000"),_.fillStyle=m,_.fillRect(0,0,64,64);let p=new ht(new Vt(1.35,.94),new Ct({map:new rn(g),transparent:!0,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.y=.015,s.add(p);let x=Hh(),v=Wh();s.add(x.g),e.add(v);let M=f(e,0,1.735,0);c(M,n,0,0,0,.166,.102,.17),c(M,n,0,-.026,-.145,.152,.025,.118),M.visible=!1;let w=c(e,a,0,1.5,.165,.128,.24,.11);w.visible=!1;let T=[n,o,r,a,t],R=[1737086,16757314,14697808,4154570,10974411,2503497,16774361,6371107,15832497,7777104,2892843,12810296,2307405];function y(N){let B=String(N).padStart(11,"0");M.visible=B[0]==="1",w.visible=B[0]==="2",e.traverse(L=>{let U=T.indexOf(L.userData.fabric);U<0||L.material.color.setHex(R[+B.slice(1+U*2,3+U*2)]??T[U])})}v.children[0].material=v.children[0].material.clone();let b=0,I=0;function A(N,B,L){let U=L.riding,F=L.airborne;x.g.visible=U,v.visible=!!L.cup,p.visible=L.lift<.1,v.position.set(.23,L.cup===2?1.44:1.04,L.cup===2?-.205:-.28),v.rotation.x=L.cup===2?.28:0,U&&(I+=N*B/.92,x.spin(I));let D=Math.min(1,N/1.8),H=Math.min(1,Math.max(0,(N-3)/4));b+=B*(8+5*H)*D,e.position.y=D*(.027+.026*H)*-Math.cos(2*b),h.rotation.x=-.045-.17*H,h.rotation.y=.11*D*Math.sin(b),e.position.z=U?.15:0,(U||F||L.lift)&&(e.position.y=U?.045:0,h.rotation.x=U?-.34:F?-.48:-.16,h.rotation.y=0);for(let{side:C,hip:W,knee:$,arm:j,elbow:re}of d){if(j.rotation.z=0,U){let ie=I+(C>0?Math.PI:0),k=.565-.17*Math.cos(ie),G=.15+.17*Math.sin(ie),K=Math.acos(zt.clamp((k*k+G*G-.3528)/.3528,-1,1));W.rotation.x=Math.atan2(G,k)+K/2,$.rotation.x=-K,j.rotation.x=1.1,re.rotation.x=1.17;continue}if(F||L.lift){W.rotation.x=F?-.28+C*.12:.78+C*.23,$.rotation.x=F?-.17:-1,j.rotation.x=.45,j.rotation.z=C*(F?1.62:1.12),re.rotation.x=.15;continue}let xe=C*Math.sin(b)*D;W.rotation.x=xe*(.56+.34*H)+.12*D,$.rotation.x=-.05-(.68+.68*H)*Math.max(0,C*Math.cos(b))*D,j.rotation.x=-xe*(.55+.34*H)-.17*D,re.rotation.x=.16+D*(.25+.71*H),L.cup&&C>0&&(j.rotation.x=L.cup===2?1.4:.25,re.rotation.x=L.cup===2?1.93:.65)}}return{root:s,pose:A,dress:y,tint:N=>v.children[0].material.color.setHex(N)}}var Es=["\u82B1\u76C6","\u56DE\u6536\u7BB1","\u8DEF\u9525","\u6728\u7BB1","\u77F3\u58A9","\u7EFF\u7BF1"],vr=[[.48,1.15],[.41,1.13],[.34,.86],[.52,.94],[.34,.81],[.68,1.12]],Ai=160,Ei=205,li=25,As=(s,e)=>Math.hypot(s.x-e.x,s.z-e.z),Oc=s=>{for(let e=s.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[s[e],s[t]]=[s[t],s[e]]}return s};function gd(s,e,t=()=>performance.now()){let n=null,i=0,r=new Set,a=[],o="",l=new Map,c=(p,x)=>s.clearance(p,x)>.96&&s.clearance(p,x,!0)>.72;function u(){if(n||a.length<2||a.length>6)return;let p=Oc([...a]).sort((b,I)=>Number(r.has(b.id))-Number(r.has(I.id))),x=p.length>=5?2:1,v=[];for(let b=Ai-23;b<=Ai+23;b+=2)for(let I=Ei-23;I<=Ei+23;I+=2)c(b,I)&&v.push({x:b,z:I});let M=[],w=[],T=Oc(Es.map((b,I)=>I));for(let b=0;b<p.length;b++){let I=b<x,A=v.filter(U=>M.every(F=>As(U,F)>7)&&w.every(F=>I||As(U,F)>19));if(!A.length)return;let N=A[Math.floor(Math.random()*A.length)];M.push(N),I&&w.push(N);let B=p[b];T[0]===l.get(B.id)&&T.push(T.shift());let L=I?-1:T.shift();I||l.set(B.id,L),p[b]={...N,id:B.id,name:B.name,seek:I,type:L,yaw:Math.atan2(Ai-N.x,N.z-Ei),alive:!0,ammo:6,reload:0,shot:0,caught:0,tries:2,change:0,locked:!1,stamp:t(),note:"",notice:0}}let R=[];for(let b of Oc(v))if(!(M.some(I=>As(b,I)<3)||R.some(I=>As(b,I)<3.7))&&(R.push({...b,type:R.length%Es.length}),R.length===42))break;r=new Set(p.slice(0,x).map(b=>b.id));let y=t();n={id:++i,phase:"hide",end:y+22e3,players:p,props:R,headline:"",flash:0}}function f(p){!n||n.phase==="result"||(n.phase="result",n.result=p,n.end=t()+11e3)}function h(){if(!n||n.phase==="result")return;let p=n.players.filter(x=>x.alive);p.some(x=>x.seek)?p.some(x=>!x.seek)||f("\u5168\u90E8\u51FA\u5C40 \xB7 \u641C\u5BFB\u65B9\u80DC"):f("\u641C\u5BFB\u8005\u79BB\u5F00 \xB7 \u8EB2\u85CF\u65B9\u80DC")}function d(p,x){if(!n||x?.id!==n.id||n.phase==="result")return;let v=n.players.find(A=>A.id===p);if(!v?.alive||v.locked||v.seek&&n.phase==="hide"||![x.x,x.z,x.yaw].every(Number.isFinite)||Math.abs(x.yaw)>1e6)return;v.yaw=x.yaw;let M=t(),w=Math.min(.65,(M-v.stamp)/1e3)*(v.seek?6.4:4.6)+.08;v.stamp=M;let T={x:v.x,z:v.z},R=Math.max(-li,Math.min(li,x.x-Ai))+Ai-v.x,y=Math.max(-li,Math.min(li,x.z-Ei))+Ei-v.z,b=Math.min(1,w/(Math.hypot(R,y)||1));s.move(T,R*b,y*b);let I=A=>As(A,T)<vr[A.type][0]+(v.seek?.28:vr[v.type][0])&&As(A,T)<As(A,v);Math.max(Math.abs(T.x-Ai),Math.abs(T.z-Ei))<=li&&!n.props.some(I)&&!n.players.some(A=>A!==v&&A.alive&&!A.seek&&I(A))&&Object.assign(v,T)}function g(p,x){p.note=x,p.notice=t()+1100}function _(p,x){if(!x||typeof x.op!="string")return;if(x.op==="start"&&p===o&&!n){u();return}if(!n||x.id!==n.id)return;if(x.op==="again"&&p===o&&n.phase==="result"){n=null,u();return}if(x.op==="stop"&&p===o){n=null;return}if(n.phase==="result")return;let v=n.players.find(A=>A.id===p);if(!v?.alive)return;let M=t();if(x.op==="out"){v.alive=!1,v.left=!0,h();return}if(!v.seek){if(x.op==="lock"){v.locked=!v.locked,g(v,v.locked?"\u5DF2\u5B9A\u8EAB":"\u53EF\u4EE5\u79FB\u52A8");return}if(x.op==="change"&&v.tries>0&&M>=v.change){let A=Es.map((N,B)=>B).filter(N=>N!==v.type&&!n.players.some(B=>B.alive&&B.type===N));v.type=Oc(A)[0],v.tries--,v.change=M+4500,g(v,"\u53D8\u6210\u4E86"+Es[v.type])}return}if(n.phase!=="hunt"||M>=n.end)return;if(x.op==="reload"&&v.ammo<6&&!v.reload){v.reload=M+2100;return}if(x.op!=="fire"||M<v.shot||v.reload||!v.ammo||![x.yaw,x.pitch].every(Number.isFinite)||Math.abs(x.pitch)>1.21||Math.abs(x.yaw)>1e6)return;v.shot=M+420,v.ammo--,v.yaw=x.yaw,v.ammo||(v.reload=M+2100);let w=Math.sin(x.yaw),T=-Math.cos(x.yaw),R=Math.tan(x.pitch),y=e(v)+1.48,b=null,I=32;for(let A of[...n.props,...n.players.filter(N=>N.alive&&!N.seek)]){let N=A.x-v.x,B=A.z-v.z,L=N*w+B*T;if(L<.1||L>=I)continue;let[U,F]=vr[A.type],D=y-L*R-e(A),H=.06+Math.min(.16,L*.008);Math.abs(N*T-B*w)>U+H||D<-H||D>F+H||(I=L,b=A)}for(let A=.35;A<I-.22;A+=.13)if(s.clearance(v.x+A*w,v.z+A*T,!0)<.12){b=null;break}if(!b?.id){g(v,b?"\u8FD9\u662F\u573A\u666F\u7269\u54C1":"\u672A\u547D\u4E2D");return}b.alive=!1,b.by=v.name,v.caught++,g(v,"\u547D\u4E2D\uFF01"),n.headline=v.name+" \u627E\u5230\u4E86 "+b.name,n.flash=M+2400,h()}function m(p,x){if(a=p,o=x,!n)return null;let v=t();for(let M of n.players)p.some(w=>w.id===M.id)||(M.alive=!1,M.left=!0),M.reload&&M.reload<=v&&(M.reload=0,M.ammo=6);if(h(),v>=n.end){if(n.phase==="result")return n=null,null;n.phase==="hide"?(n.phase="hunt",n.end=v+12e4):f("\u65F6\u95F4\u5230 \xB7 \u8EB2\u85CF\u65B9\u80DC")}return{id:n.id,phase:n.phase,result:n.result,left:Math.max(0,Math.ceil((n.end-v)/1e3)),headline:v<n.flash?n.headline:"",props:n.props,players:n.players.map(M=>({...M,note:v<M.notice?M.note:"",reload:Math.max(0,M.reload-v),change:Math.max(0,M.change-v)}))}}return{tick:m,handle:_,receive:d,reset(){n=null,r.clear(),l.clear(),a=[]},canChat(p){return!n||n.phase==="result"||n.players.some(x=>x.id===p&&x.alive)}}}var dt=s=>document.getElementById(s),Fx=zt.clamp;function Ox(){let s=new qt({vertexColors:!0});function e(t){let n=[];function i(c,u,f,h,d){let g=c.index?c.toNonIndexed():c;g.translate(f,h,d),g.deleteAttribute("uv");let _=new Se(u),m=new Float32Array(g.attributes.position.count*3);for(let p=0;p<m.length;p+=3)_.toArray(m,p);g.setAttribute("color",new Et(m,3)),n.push(g)}t((c,u,f,h,d,g,_)=>i(new wn(d,g,_),c,u,f,h),(c,u,f,h,d)=>i(new Pn(f,h,d,12),c,0,u,0),(c,u,f,h,d)=>i(new jr(h),d,c,u,f));let l=new ht(Pc(n),s);return l.receiveShadow=!0,l}return[e((t,n,i)=>{n(11163193,.27,.33,.23,.54),n(14452577,.51,.36,.36,.09),i(0,.83,0,.37,4815153),i(.18,.75,.13,.23,7444790),i(-.17,.92,-.06,.26,6459710)}),e((t,n)=>{t(3234659,0,.51,0,.69,1,.6),t(1520953,0,1.05,0,.77,.12,.67);for(let i of[-1,1])t(1125942,0,.84,i*.305,.46,.14,.02),t(13823423,0,.59,i*.31,.22,.15,.018)}),e((t,n)=>{t(3422781,0,.048,0,.58,.096,.58),n(15293215,.46,.05,.256,.76),n(16775128,.53,.115,.158,.145)}),e(t=>{t(11893061,0,.45,0,.89,.9,.89);for(let n of[-1,1])for(let i of[-1,1])t(9000503,n*.426,.45,i*.426,.1,.9,.1),t(14326625,0,.45+n*.388,i*.45,.92,.1,.045),t(14326625,i*.45,.45+n*.388,0,.045,.1,.92)}),e((t,n,i)=>{n(8947326,.1,.285,.31,.2),n(12302765,.35,.18,.21,.36),i(0,.57,0,.253,11777198)}),e((t,n,i)=>{t(7562068,0,.2,0,1.13,.4,.64),t(4611885,0,.62,0,1.11,.51,.62);for(let r=-1;r<=1;r++)i(r*.36,.79,0,.35,r?5863219:6916918)})]}function xd(s,e,t,n,i,r,a,o){let l=gd(e,t),c=null,u="",f=!1,h,d,g,_=0,m=0,p=.12,x=0,v=0,M,w=null,T=Ox(),R=new Mt,y=new Map,b=[];s.add(R),R.visible=!1;let I=new Ct({color:5170881,transparent:!0,opacity:.58,side:Lt}),A=new Mt;R.add(A);for(let G of[-1,1])for(let K of[!0,!1]){let ae=new ht(new Vt(2*li,1.18),I);ae.position.set(Ai+(K?G*li:0),.53,Ei+(K?0:G*li)),K&&(ae.rotation.y=Math.PI/2),A.add(ae)}let N=new Mt;function B(G,K,ae,se,de,ge,he){let Ue=new ht(new wn(de,ge,he),new Ct({color:G,depthTest:!1,depthWrite:!1}));Ue.position.set(K,ae,se),Ue.renderOrder=1300+N.children.length,N.add(Ue)}B(1061706,.135,-.128,-.31,.09,.096,.26),B(16749380,.135,-.112,-.45,.077,.08,.114),B(3923664,.135,-.077,-.325,.07,.018,.18),B(2116198,.135,-.17,-.22,.058,.12,.063),B(16766080,.135,-.062,-.4,.012,.019,.015),N.visible=!1;let L=new Mt;R.add(L);function U(){L.clear();for(let G of y.values())G.userData.hunter&&b.push(G);y.clear()}function F(G){let K=T[G.type].clone();return K.position.set(G.x,t(G),G.z),L.add(K),K}function D(){l.reset(),W(null,"",!1)}function H(G,K){return c&&l.receive(K,C()),l.tick(G,K)}function C(){return c?{id:c.id,x:i.x,z:i.z,yaw:m}:null}function W(G,K,ae){if(u=K,f=ae,dt("huntHost").hidden=!f,dt("huntHost").textContent=G?"\u7ED3\u675F\u672C\u5C40":"\u5F00\u59CB\u8EB2\u732B\u732B",dt("huntHost").disabled=!G&&h?.count<2,!G&&f&&h?.count<2&&(dt("huntHost").textContent="\u7B49\u5F85\u961F\u53CB\u52A0\u5165"),!G){c&&(Object.assign(i,d),n.root.position.set(i.x,t(i),i.z),U(),o(),N.visible=R.visible=!1,delete document.body.dataset.hunt,dt("hunt").hidden=!0,dt("drawer").hidden=!0,dt("members").hidden=!1,dt("chatBox").hidden=!h?.active),c=g=null,x=0;return}if(!Array.isArray(G.players)||!Array.isArray(G.props)||G.props.length>50||G.players.length>6)return;if(x!==G.id){a.close(),dt("drawer").hidden=dt("settings").hidden=dt("menu").hidden=!0,c||(d={...i}),o(),U(),x=G.id,_=0,R.visible=!0,dt("hunt").hidden=!1,dt("members").hidden=!0;for(let le of G.props)T[le.type]&&F(le);let ue=G.players.find(le=>le.id===u)||G.players[0];if(!ue)return;i.x=ue.x,i.z=ue.z,m=ue.yaw,p=.12}c=G,g=G.players.find(ue=>ue.id===u),g?.alive&&(g.locked||Math.hypot(g.x-i.x,g.z-i.z)>1.45)&&(i.x=g.x,i.z=g.z);let se=!g?.alive,de=G.phase==="hide"&&(se||g.seek),ge=G.phase==="result",he=G.players.filter(ue=>ue.seek&&ue.alive);w=se?he[_%he.length]:g,document.body.dataset.hunt=ge?"result":de?"blind":se?"watch":g.seek?"seek":"hide",dt("chatBox").hidden=se&&!ge;let Ue=G.players.filter(ue=>ue.alive&&!ue.seek).length;dt("roundInfo").textContent=(G.phase==="hide"?"\u85CF\u8EAB":ge?"\u7ED3\u7B97":"\u641C\u5BFB")+" \xB7 "+G.left+" \u79D2  |  \u5269 "+Ue+" \u4EBA",dt("roleInfo").textContent=se?(g?"\u5DF2\u6DD8\u6C70":"\u4E2D\u9014\u52A0\u5165")+" \xB7 \u89C2\u6218 "+(w?.name||""):g.seek?"\u641C\u5BFB\u8005 \xB7 "+(g.reload?"\u88C5\u586B\u4E2D":g.ammo+" / 6"):"\u8EB2\u85CF\u8005 \xB7 "+Es[g.type]+(g.locked?" \xB7 \u5B9A\u8EAB":""),dt("huntTip").textContent=g?.note||G.headline||(se?"\u4E0B\u5C40\u81EA\u52A8\u590D\u6D3B":g.seek?"\u6ED1\u52A8\u7784\u51C6 \xB7 \u547D\u4E2D\u4E00\u6B21\u6DD8\u6C70":"\u79FB\u52A8\u85CF\u597D \xB7 \u70B9\u51FB\u5B9A\u8EAB\u878D\u5165\u573A\u666F"),dt("huntRotate").textContent=document.body.classList.contains("turned")?"\u8FD8\u539F":"\u6A2A\u5C4F",dt("blindText").textContent=se?"\u4E0B\u4E00\u9636\u6BB5\u5F00\u59CB\u89C2\u6218":"\u4F60\u662F\u641C\u5BFB\u8005 \xB7 \u7B49\u5F85\u8EB2\u85CF",dt("roundResult").textContent=G.result||"",dt("board").textContent=G.players.map(ue=>ue.name+"  \xB7  "+(ue.left?"\u5DF2\u79BB\u573A":ue.seek?"\u627E\u5230 "+ue.caught+" \u4EBA":ue.alive?"\u5E78\u5B58 \xB7 "+Es[ue.type]:"\u88AB "+ue.by+" \u627E\u5230")).join(`
`),dt("huntAct").textContent=se?he.length>1?"\u5207\u6362\u89C2\u6218":"\u89C2\u6218\u4E2D":g.seek?"\u53D1\u5C04":g.locked?"\u79FB\u52A8":"\u5B9A\u8EAB",dt("huntAct").disabled=se&&he.length<=1,dt("huntAlt").hidden=se,dt("huntAlt").textContent=se?"":g.seek?"\u6362\u5F39":g.change?"\u51B7\u5374 "+Math.ceil(g.change/1e3):"\u53D8\u5F62 "+g.tries,dt("huntAlt").disabled=!se&&(g.seek?!!g.reload||g.ammo===6:!!g.change||!g.tries),dt("again").hidden=!f,dt("leaveRound").textContent=f?"\u8FD4\u56DE\u7EC4\u961F":"\u7B49\u5F85\u623F\u4E3B \xB7 "+G.left+" \u79D2",dt("leaveRound").disabled=!f;for(let ue of y.values())ue.visible=!1;for(let ue of G.players){if(!ue.alive||de||ge||ue===w&&ue.seek||se&&!ue.seek)continue;let le=y.get(ue.id);if(!le||le.userData.form!==ue.type){if(le&&L.remove(le),ue.seek){if(le=b.pop(),!le){let fe=_r();fe.pose(0,0,{}),le=fe.root,le.userData.animate=fe.pose}le.userData.hunter=!0,L.add(le),le.traverse(fe=>{fe.userData.fabric===1737086&&fe.material.color.setHex(16741425)})}else if(T[ue.type])le=F(ue);else continue;le.userData.form=ue.type,y.set(ue.id,le)}(!le.userData.target||le.userData.target.id!==ue.id)&&le.position.set(ue.x,t(ue),ue.z),le.visible=!0,le.userData.target=ue,ue.seek&&(le.rotation.y=-ue.yaw)}}function $(G){h.event({op:G,id:c?.id,yaw:m,pitch:p})}function j(){if(!(!c||c.phase==="result")){if(!g?.alive){_++;return}if(!g.seek)return $("lock");c.phase!=="hunt"||g.reload||performance.now()-v<425||(v=performance.now(),$("fire"),dt("reticle").animate([{transform:"translate(-50%,-50%) scale(1.65)",background:"#ffcb7b99"},{transform:"translate(-50%,-50%) scale(1)",background:"transparent"}],{duration:200}))}}function re(){g?.alive&&$(g.seek?"reload":"change")}dt("huntHost").onclick=()=>$(c?"stop":"start"),dt("again").onclick=()=>$("again"),dt("leaveRound").onclick=()=>$("stop");for(let[G,K]of[[dt("huntAct"),j],[dt("huntAlt"),re]])G.onpointerdown=ae=>{ae.button===0&&(ae.preventDefault(),K())},G.onclick=ae=>{ae.detail||K()};function xe(G,K){m+=G*.005,p=Fx(p+K*.004,-.72,1.18)}function ie(G,K,ae,se){M!==K&&(M=K,s.add(M),M.add(N)),n.root.visible=!1;let de=g?.alive&&c.phase!=="result";if(de&&!g.locked&&(!g.seek||c.phase==="hunt")){let fe=(g.seek?5.7:4)*G/Math.max(1,Math.hypot(ae,se)),O={...i};e.move(i,(Math.sin(m)*ae+Math.cos(m)*se)*fe,(Math.sin(m)*se-Math.cos(m)*ae)*fe);let ft=Fe=>Math.hypot(Fe.x-i.x,Fe.z-i.z)<vr[Fe.type][0]+(g.seek?.28:vr[g.type][0])&&Math.hypot(Fe.x-i.x,Fe.z-i.z)<Math.hypot(Fe.x-O.x,Fe.z-O.z);(Math.max(Math.abs(i.x-Ai),Math.abs(i.z-Ei))>li||c.props.some(ft)||c.players.some(Fe=>Fe.id!==u&&Fe.alive&&!Fe.seek&&ft(Fe)))&&Object.assign(i,O)}for(let fe of y.values()){let O=fe.userData.target;if(!fe.visible||!O)continue;let ft=O.id===u?i:O,Fe=Math.hypot(fe.position.x-ft.x,fe.position.z-ft.z);fe.position.lerp(new V(ft.x,t(ft),ft.z),O.id===u?1:1-Math.exp(-G*18)),O.seek&&fe.userData.animate(Math.min(6,Fe*13),G,{})}let ge=de?i:w||i,he=de?m:w?.yaw||0,Ue=g?.seek||!de,ue=de?p:.14,le=Ue?0:e.boom(i.x,i.z,-Math.sin(he),Math.cos(he),4.3);K.position.set(ge.x-Math.sin(he)*le,t(ge)+(Ue?1.48:1.25)+Math.tan(ue)*le,ge.z+Math.cos(he)*le),K.rotation.set(-ue,-he,0,"YXZ"),K.fov=66,K.updateProjectionMatrix(),N.visible=!!(de&&g.seek&&c.phase==="hunt"),N.position.x=Math.min(0,(K.aspect-.95)*.124),N.position.z=Math.max(0,.045-(performance.now()-v)*34e-5)}function k(G){return f?l.canChat(G):!c||c.phase==="result"||!!g?.alive}return{hostTick:H,move:C,receive:l.receive,handle:l.handle,canChat:k,clear:D,sync:W,turn:xe,step:ie,act:j,alt:re,bind(G){h=G},get active(){return!!c},get state(){return c},get self(){return g}}}globalThis.__HSK_HBASE__=Object.freeze({url:"https://hsk-hbase.oray.com",key:"hsk_pub_8G085ha5pXmY1pjj_NnG_ocjm7BZf6vulicQAUJqqYo",projectId:"p_19ievk142dz6i5pl63thlnsf",deployMode:"shared-origin",sdk:"/sdk/v1/hsk-client.js"});var _d=globalThis.__HSK_HBASE__,Bx=new TextEncoder,zx=new TextDecoder,Xh=s=>crypto.getRandomValues(new Uint8Array(s)),Bc=s=>btoa(String.fromCharCode(...s)).replaceAll("+","-").replaceAll("/","_").replaceAll("=",""),vd=s=>Uint8Array.from(atob(s.replaceAll("-","+").replaceAll("_","/")),e=>e.charCodeAt(0));async function kx(s){let e=vd(s);if(e.length!==24)throw Error("\u8BF7\u7C98\u8D34\u5B8C\u6574\u7684 32 \u4F4D\u7EC4\u961F\u7801");let t="hunt1"+Bc(e.slice(0,8)),n=await crypto.subtle.importKey("raw",e.slice(8),"AES-GCM",!1,["encrypt","decrypt"]),i=_d.url+"/v1/data/handshakes";async function r(c,u,f=0){try{let h=await fetch(i+c,{method:u?"POST":"GET",body:u&&JSON.stringify(u),cache:"no-store",credentials:"omit",signal:AbortSignal.timeout(9e3),headers:{"X-HSK-Key":_d.key,...u?{"Content-Type":"application/json",Prefer:"return=representation"}:{}}});if(!h.ok)throw Error("\u8FDE\u63A5\u670D\u52A1\u8BF7\u6C42\u5931\u8D25 "+h.status);let d=await h.json();return Array.isArray(d)?d:d.data}catch(h){if(f||!(h instanceof TypeError||h.name==="TimeoutError"))throw h;return await new Promise(d=>setTimeout(d,650)),r(c,u,1)}}async function a(c){let u=Xh(12),f=await crypto.subtle.encrypt({name:"AES-GCM",iv:u},n,Bx.encode(JSON.stringify({...c,ts:Date.now()})));await r("",{channel:t,packet:Bc([...u,...new Uint8Array(f)])})}let o=new Set;async function l(){let c=await r("?select=packet&channel=eq."+t+"&order=created_at.desc&limit=32"),u=[];for(let{packet:f}of c.reverse())if(!(o.has(f)||f.length>3e4)){o.add(f);try{let h=vd(f),d=JSON.parse(zx.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:h.slice(0,12)},n,h.slice(12))));Math.abs(Date.now()-d.ts)<9e4&&u.push(d)}catch{}}return u}return{send:a,read:l}}function yd(s,e,t,n,i){let r=null,a=d=>String(d??"").replace(/[\x00-\x1f]/g,"").slice(0,100);function o(d="\u5DF2\u9000\u51FA\u961F\u4F0D"){let g=r;if(r=null,g){clearInterval(g.tick),clearTimeout(g.timer);for(let _ of g.peers.values())_.pc.close()}i.clear(),t([]),s(d,"",0)}function l(d,g){d?.readyState==="open"&&d.bufferedAmount<5e4&&d.send(JSON.stringify(g))}function c(d,g){for(let _ of d.peers.values())l(_.dc,g)}function u(d){let g=r;if(!g||!g.connected||!d.trim()||!i.canChat(g.id))return!1;let _={text:a(d.trim())};return g.host?(c(g,{..._,from:g.name}),e(g.name,_.text)):l(g.peers.get("host")?.dc,_),!0}async function f(d,g=""){if(r&&o(),!window.RTCPeerConnection||!crypto.subtle){s("\u8BF7\u7528\u652F\u6301 WebRTC \u7684 HTTPS \u6D4F\u89C8\u5668\u6253\u5F00","",0);return}let _=r={name:a(d).slice(0,10)||"\u540C\u5B66",id:Bc(Xh(8)),host:!g,peers:new Map,connected:!1,invite:g||Bc(Xh(24))},m=()=>r===_;function p(x,v){m()&&s(x,_.host?_.invite:"",v)}p("\u8FDE\u63A5\u4E2D\u2026",0);try{let M=function(){if(m())if(_.host){let y=[v(),...[..._.peers.values()].filter(A=>A.open).map(A=>A.player)];_.total=y.length;let b=i.hostTick(y,_.id),I=b?y.map(({id:A,name:N})=>({id:A,name:N})):y;i.sync(b,_.id,!0),t(I.slice(1));for(let A of _.peers.values()){let N=b?.players.find(U=>U.id===A.player.id),L=b&&b.phase!=="result"&&(!N?.alive||b.phase==="hide"&&N.seek)?{...b,players:b.players.map(U=>U.seek?U:{id:U.id,name:U.name,alive:U.alive,seek:!1,by:U.by,left:U.left})}:b;l(A.dc,{all:I,match:L})}_.count!==y.length&&(_.count=y.length,p("\u623F\u4E3B",_.count))}else l(_.peers.get("host")?.dc,{pos:n(),move:i.move()})},x=await kx(_.invite);if(!m())return;let v=()=>({id:_.id,name:_.name,pos:n()});async function w(y,b){let I=new RTCPeerConnection({iceServers:[{urls:["stun:stun.miwifi.com:3478","stun:stun.l.google.com:19302"]}]}),A={pc:I,player:{id:y,name:a(b?.name).slice(0,10)||"\u540C\u5B66"}};_.peers.set(y,A);function N(){_.peers.get(y)===A&&(_.peers.delete(y),I.close(),m()&&!_.host&&o("\u8FDE\u63A5\u7ED3\u675F\uFF0C\u8BF7\u786E\u8BA4\u623F\u4E3B\u5728\u7EBF\u6216\u66F4\u6362\u7F51\u7EDC"))}I.onconnectionstatechange=()=>{I.connectionState==="failed"&&N()},setTimeout(()=>{A.open||N()},38e3);function B(L){A.dc=L,L.onopen=()=>{if(!m())return I.close();A.open=!0,_.connected=!0,M()},L.onclose=N,L.onmessage=U=>{if(!m()||typeof U.data!="string"||U.data.length>7e3)return;let F;try{F=JSON.parse(U.data)}catch{return}if(F)if(_.host){if(Array.isArray(F.pos)&&F.pos.length===7&&F.pos.every(Number.isFinite)&&(A.player.pos=F.pos),F.move&&i.receive(y,F.move),F.event&&i.handle(y,F.event),i.canChat(y)&&typeof F.text=="string"&&Date.now()-(A.sent||0)>380){A.sent=Date.now();let D=a(F.text);c(_,{text:D,from:A.player.name}),e(A.player.name,D)}}else Array.isArray(F.all)&&F.all.length<=6?(i.sync(F.match,_.id,!1),t(F.all.filter(D=>D&&D.id!==_.id)),_.count!==F.all.length&&(_.count=F.all.length,p("\u5DF2\u7EC4\u961F",_.count))):typeof F.text=="string"&&e(a(F.from),a(F.text))}}_.host?(I.ondatachannel=L=>B(L.channel),await I.setRemoteDescription({type:"offer",sdp:b.sdp})):B(I.createDataChannel("campus")),await I.setLocalDescription(_.host?await I.createAnswer():await I.createOffer()),I.iceGatheringState!=="complete"&&await new Promise(L=>{I.onicegatheringstatechange=()=>{I.iceGatheringState==="complete"&&L()},setTimeout(L,2600)}),m()&&I.localDescription&&await x.send({type:_.host?"answer":"join",id:_.host?y:_.id,name:_.name,sdp:I.localDescription.sdp})}let T=new Set;async function R(){if(!(!m()||!_.host&&_.connected)){try{let y=await x.read();if(!m())return;for(let b of y)if(_.host&&b.type==="join"&&typeof b.id=="string"&&!T.has(b.id))T.add(b.id),_.peers.size>=5?await x.send({type:"full",id:b.id}):w(b.id,b).catch(()=>{_.peers.get(b.id)?.pc.close(),_.peers.delete(b.id)});else if(!_.host&&b.id===_.id){if(b.type==="full")return o("\u961F\u4F0D\u5DF2\u6EE1\uFF0C\u6700\u591A 6 \u4EBA");b.type==="answer"&&await _.peers.get("host").pc.setRemoteDescription({type:"answer",sdp:b.sdp})}_.fail>=3&&p("\u623F\u4E3B",_.count),_.fail=0}catch{if(!m())return;if(_.fail=(_.fail||0)+1,_.fail>=3&&!_.connected)return o("\u7EC4\u961F\u670D\u52A1\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");_.fail===3&&p("\u9080\u8BF7\u6682\u65F6\u4E0D\u53EF\u7528",_.count||0)}m()&&(_.timer=setTimeout(R,_.host?2400:1300))}}if(_.host){if(await x.read(),!m())return;_.connected=!0,M()}else await w("host");if(!m())return;_.tick=setInterval(M,100),R()}catch{m()&&o("\u7EC4\u961F\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7EC4\u961F\u7801\u6216\u7F51\u7EDC")}}addEventListener("pagehide",()=>{r&&o()});function h(d){r&&(r.host?i.handle(r.id,d):l(r.peers.get("host")?.dc,{move:i.move(),event:d}))}return{connect:f,leave:o,chat:u,event:h,get count(){return r?.total||0},get host(){return!!r?.host},get active(){return!!r}}}var Qi=(s,e,t)=>Math.min(t,Math.max(e,s));function Md(s){let e=document.getElementById("arena"),t=e.querySelector("canvas"),n=t.getContext("2d",{alpha:!1}),i,r,a,o,l,c,u,f,h,d,g,_,m,p,x,v,M,w,T,R,y,b,I=Math.PI;function A(){i=t.clientWidth,r=t.clientHeight,a=Math.min(2,devicePixelRatio,1350/Math.max(i,r)),t.width=Math.round(i*a),t.height=Math.round(r*a),n.setTransform(a,0,0,a,0,0)}function N(ie){let k=t.getBoundingClientRect();return document.body.classList.contains("turned")?[(ie.clientY-k.top)/k.height,1-(ie.clientX-k.left)/k.width]:[(ie.clientX-k.left)/k.width,(ie.clientY-k.top)/k.height]}function B(ie){o=ie,e.hidden=!1,A(),c=performance.now(),u=f=h=d=g=m=0,p=v=x=null,M=w=.5,T=.5,R=!0,b="",_=["\u5DE6\u53F3\u6ED1\u52A8\u7403\u62CD\u63A5\u7403 \xB7 \u8F7B\u89E6\u53D1\u7403","\u4ECE\u7403\u5411\u7403\u95E8\u6ED1\u52A8\u5C04\u95E8 \xB7 \u907F\u5F00\u95E8\u5C06","\u4ECE\u7403\u5411\u7BEE\u7B50\u6ED1\u52A8\u6295\u7BEE \xB7 \u5BF9\u51C6\u865A\u7EBF"][ie],e.querySelector("b").textContent=["\u4E52\u4E53\u7403 \xB7 \u5148\u5F97 7 \u5206","\u8DB3\u7403 \xB7 \u70B9\u7403\u6311\u6218","\u7BEE\u7403 \xB7 \u5B9A\u70B9\u6295\u7BEE"][ie],l=requestAnimationFrame(xe)}function L(){cancelAnimationFrame(l),e.hidden=!0,p=null}e.querySelector("button").onclick=L,addEventListener("resize",()=>{e.hidden||A()});function U(ie){if(p!==null||f<m)return;t.setPointerCapture(ie.pointerId),p=ie.pointerId;let[k,G]=N(ie);if(!o)R&&((h>=7||d>=7)&&(h=d=0),x={x:.5,z:0,v:.91,u:(Math.random()-.5)*.34},R=!1,b=""),M=Qi(k,.1,.9);else{if(x){p=null;return}v={x:k,y:G,tx:.5,ty:.82}}}function F(ie){if(ie.pointerId!==p)return;let[k,G]=N(ie);o?v&&(v.tx=Qi(.5+k-v.x,.02,.98),v.ty=Qi(.82+G-v.y,.06,.86)):M=Qi(k,.09,.91)}t.onpointerdown=U,t.onpointermove=F,t.onlostpointercapture=t.onpointercancel=ie=>{p===ie.pointerId&&(p=v=null)},t.onpointerup=ie=>{ie.pointerId===p&&(F(ie),p=null,v&&(v.ty<.7&&(d++,b="",x={x:v.tx,y:v.ty,age:0,duration:o===1?.52:.83}),v=null))};function D(ie,k){ie?(h++,g++,s(1)):(g=0,o||d++),b=k+(ie?"  +1 \u5E01":""),m=f+.76,x=null,R=!0,!o&&(h>=7||d>=7)&&(b=(h>=7?"\u672C\u5C40\u83B7\u80DC":"\u672C\u5C40\u7ED3\u675F")+" \xB7 \u70B9\u6309\u518D\u6765"),o===2&&(T=.24+Math.random()*.52)}function H(ie){if(f+=ie,o===1&&(w=.5+.244*Math.sin(2.58*f)),!!x)if(o){if(x.age+=ie,x.age<x.duration)return;if(o===1){let k=x.x>.14&&x.x<.86&&x.y>.215&&x.y<.526,G=Math.abs(x.x-w)<.095&&x.y>.28;D(k&&!G,k?G?"\u88AB\u95E8\u5C06\u6251\u51FA":"\u8FDB\u7403\uFF01":"\u504F\u51FA\u7403\u95E8")}else{let k=Math.hypot((x.x-T)*i,(x.y-.35)*r)<Math.min(i*.095,r*.088);D(k,k?"\u7A7A\u5FC3\u5165\u7F51\uFF01":"\u5DEE\u4E00\u70B9")}}else{let k=x;k.z+=ie*k.v,k.x+=ie*k.u;let G=.055+.128*Qi(k.z,0,1);if((k.x<G||k.x>1-G)&&(k.u=(k.x<G?1:-1)*Math.max(.24,Math.abs(k.u)),k.x=Qi(k.x,G,1-G)),w+=Qi(k.x-w,-ie*.56,ie*.56),k.z>=1||k.z<=0){let K=k.z>=1,ae=k.x-(K?w:M);if(Math.abs(ae)>(K?.115:.138))return D(K,K?"\u5F97\u5206\uFF01":"\u6CA1\u63A5\u5230");k.z=K?1:0,k.v=(K?-1:1)*Math.min(2.08,Math.abs(k.v)+.085),k.u=K?(.13+Math.random()*.74-k.x)*Math.abs(k.v):Qi(ae*9.2,-1.25,1.25)}}}function C(ie,k,...G){n.strokeStyle=ie,n.lineWidth=k,n.beginPath(),n.moveTo(G[0]*i,G[1]*r);for(let K=2;K<G.length;K+=2)n.lineTo(G[K]*i,G[K+1]*r);n.stroke()}function W(ie,k,G,K,ae){n.fillStyle=ie,n.fillRect(k*i,G*r,K*i,ae*r)}function $(ie,k,G,K,ae=K){n.fillStyle=ie,n.beginPath(),n.ellipse(k*i,G*r,K,ae,0,0,2*I),n.fill()}function j(ie,k,G){n.save(),n.translate(ie*i,k*r),n.beginPath(),n.arc(0,0,G,0,I*2),n.clip();let K=n.createRadialGradient(-G*.4,-G*.45,0,0,0,G);if(K.addColorStop(0,o===2?"#ffcf6a":"#fff"),K.addColorStop(1,o===2?"#da501d":o?"#abbfd2":"#ffad34"),n.fillStyle=K,n.fillRect(-G,-G,2*G,2*G),n.rotate((x?.age||0)*7),o===1)for(let ae=0;ae<6;ae++){n.rotate(I*.4),n.fillStyle="#1f3146",n.beginPath();for(let se=0;se<5;se++)n.lineTo(.34*G*Math.cos(se*1.257),(ae?.94:0)*G+.34*G*Math.sin(se*1.257));n.fill()}if(o===2){n.strokeStyle="#63311e",n.lineWidth=G*.085;for(let ae=0;ae<2;ae++){n.rotate(I/2),n.beginPath(),n.moveTo(0,-G),n.lineTo(0,G),n.stroke();for(let se of[-1,1])n.beginPath(),n.arc(se*G*1.28,0,G*.88,0,I*2),n.stroke()}}n.restore()}function re(){let ie=Math.min(i,r),k="#f2ffff",G="#ffdb82",K=n.createLinearGradient(0,0,0,r);if(K.addColorStop(0,o?"#10345a":"#092b37"),K.addColorStop(1,o?"#83c4db":"#246468"),n.fillStyle=K,n.fillRect(0,0,i,r),o){let ue=function(fe){return[.5+(ge-.5)*fe,.82+(he-.82)*fe-Ue*4*fe*(1-fe)]};for(let fe=0;fe<23;fe++)W("#24495d",fe/22,.29+.045*Math.sin(fe*4),.05,.31);for(let fe=0;fe<12;fe++)W(o===1?fe%2?"#33865b":"#3b9361":fe%2?"#b57748":"#c68854",fe/12,.47,1/12+.001,.53);if(o===1){for(let fe=0;fe<=26;fe++)C("#ffffff55",1,.14+.72*fe/26,.215,.14+.72*fe/26,.526);for(let fe=0;fe<10;fe++)C("#ffffff66",1,.14,.215+.034*fe,.86,.215+.034*fe);C(k,5,.14,.526,.14,.215,.86,.215,.86,.526),C(k,2,.01,.53,.99,.53),C(k,2,.19,.53,.08,.71,.92,.71,.81,.53);for(let fe of[-1,1])C("#132841",ie*.025,w,.431,w+fe*.044,.518),C(G,ie*.025,w,.37,w+fe*.083,.316),$(k,w+fe*.083,.316,ie*.018);W("#ffab39",w-.029,.355,.058,.098),$("#f2bb91",w,.327,ie*.034)}else{C(k,3,.31,.47,.1,.9,.9,.9,.69,.47),W("#162b3a",T-.009,.28,.018,.235),W(k,T-.164,.161,.328,.19),W("#bbd8df",T-.155,.17,.31,.17),W(k,T-.076,.241,.152,.107),W("#97b9ce",T-.067,.251,.134,.088);for(let fe=0;fe<11;fe++)C(k,1.5,T-.106+fe*.0212,.35,T-.066+fe*.0132,.44);$("#ff5820",T,.35,i*.113,ie*.026),$("#723620",T,.35,i*.098,ie*.012)}let de=x||v,ge=x?x.x:v?.tx??.5,he=x?x.y:v?.ty??.82,Ue=o===1?.07:.212;if(v)for(let fe=1;fe<=14;fe++)$("#fff8cecc",...ue(fe/14),fe===14?7:2.6);let le=x?Math.min(1,x.age/x.duration):0;$("#12252655",.5+(ge-.5)*le,.897-.37*le,ie*(.077-.048*le),ie*.014),j(...ue(le),ie*(.074-.044*le))}else{let de=function(ue,le,fe,O){C("#ffcb80",ie*.028,ue,le,ue,le+.09*O),$("#10313a",ue,le+.008,i*.104,ie*.042),$(fe,ue,le,i*.098,ie*.037)};C("#defff8",3,.18,.19,.82,.19,.98,.87,.02,.87,.18,.19),n.fillStyle="#117b92",n.fill(),C("#ffffffaa",2,.5,.19,.5,.87),W("#082435bc",.09,.47,.82,.078);for(let ue=0;ue<=68;ue++)W("#ffffff48",.09+ue*.012,.47,.001,.079);C(k,3,.09,.47,.91,.47),de(w,.18,"#ec5e51",-1),de(M,.83,"#8dffcc",1);let ge=x?.z||0,he=x?.x??M,Ue=.81-.6*ge;$("#07242f88",he,Ue,ie*.028,ie*.009),j(he,Ue-.018-.07*Math.abs(Math.sin(I*ge*2)),ie*(.029-ge*.009))}n.textAlign="center",n.fillStyle=k,n.font="bold "+Math.min(22,ie*.047)+"px sans-serif",n.fillText(o?"\u547D\u4E2D "+h+" / "+d+"   \u8FDE\u4E2D "+g:h+"    :    "+d,i*.5,r*.106),n.font="bold "+Math.min(16,ie*.038)+"px sans-serif";let ae=f<m?b:!o&&!R?"\u8DDF\u4F4F\u843D\u70B9\uFF0C\u504F\u62CD\u53EF\u53D8\u7EBF":_,se=n.measureText(ae).width+30;W("#082537d9",.5-se/i/2,.917,se/i,.072),n.fillStyle=f<m?G:k,n.fillText(ae,i/2,r*.955+5)}function xe(ie){for(u+=Math.min(.08,(ie-c)/1e3),c=ie;u>=1/120;)H(1/120),u-=1/120;re(),l=requestAnimationFrame(xe)}return{start:B,close:L,get active(){return!e.hidden},get stats(){return{kind:o,score:h,shots:d,t:f,hoop:T,ai:w,ball:x}}}}var Xe=s=>document.getElementById(s),Vx=zt.clamp,Gx=["\u6D77\u677E\u7EFF","\u67D1\u6A58\u9EC4","\u73CA\u745A\u7EA2","\u5B66\u9662\u84DD","\u9999\u828B\u7D2B","\u58A8\u7070","\u5976\u6CB9\u767D","\u6817\u5B50\u68D5","\u6A31\u82B1\u7C89","\u9752\u82F9\u679C","\u9ED1\u8336","\u7126\u7CD6","\u85CF\u9752"],Hx=[1737086,16757314,14697808,4154570,10974411,2503497,16774361,6371107,15832497,7777104,2892843,12810296,2307405],Ci=(s,e)=>Math.hypot(s.x-e.x,s.z-e.z);function Wx(s,e,t,n){let i=new Mt,r=new jt({color:t}),a=new jt({color:16774363}),o=new jt({color:2891033}),l=new Ln(1,10,8);function c(h,d,g,_,m,p,x){let v=new ht(l,h);return v.position.set(d,g,_),v.scale.set(m,p,x),i.add(v),v}c(r,0,.24,0,.155,.153,.265),c(r,0,.39,-.193,.186,.169,.152),c(a,0,.343,-.301,.116,.077,.061),c(o,0,.366,-.365,.025,.017,.014);let u=[];for(let h of[-1,1]){let d=new ht(new Jr(.082,.178,5),r);i.add(d),d.position.set(.106*h,.548,-.185),d.rotation.z=-h*.2,c(o,.079*h,.41,-.332,.024,.031,.017);for(let g of[-1,1])u.push(c(a,h*.085,.102,g*.14,.053,.112,.057))}let f=c(r,0,.394,.291,.038,.215,.039);return f.rotation.x=.48,s.add(i),i.scale.setScalar(1.32),{g:i,pos:n,feet:u,tail:f,name:e,love:0,follow:!1,pet:0,dir:Math.PI*2*Math.random(),time:1,home:{...n}}}function Xx(s,e,t,n){let i=[];for(let[c,u]of[[0,7],[1,7],[3,7],[5,4],[6,5],[8,5],[10,6],[11,8],[13,8],[16,9],[17,4],[20,4]]){let[,f,h]=e[c];for(let d=0;d<u;d++)try{let g=(d+.6)*2.4,_=4+d*2.2,m=t.spawn(f+Math.cos(g)*_,h+Math.sin(g)*_);i.push({...m,x0:f,z0:h,dir:g,time:d%4,color:Hx[(c+d*3)%10],speed:1.1+d%4*.21})}catch{}}let r=new Jt(new Ln(1,8,6),new qt,i.length*13);r.frustumCulled=!1,s.add(r);let a=new xt,o=new Se,l=0;return(c,u)=>{let f=0;l+=c;for(let h of i){let v=function(M,w,T,R,y,b,I,A=0){a.position.set(h.x+g*w+d*R,p+T,h.z-d*w+g*R),a.rotation.set(A,h.dir,0,"YXZ"),a.scale.set(y,b,I),a.updateMatrix(),r.setMatrixAt(f,a.matrix),r.setColorAt(f++,o.setHex(M))};if(Ci(h,u)>84)continue;c&&(h.time-=c)<=0&&(h.dir=Math.hypot(h.x-h.x0,h.z-h.z0)>19?Math.atan2(h.x0-h.x,h.z0-h.z):h.dir+Math.random()*2.6-1.3,h.time=2+Math.random()*5);let d=Math.sin(h.dir),g=Math.cos(h.dir),_=h.x,m=h.z;c&&(t.move(h,d*h.speed*c,g*h.speed*c),Math.hypot(h.x-_,h.z-m)<c*.3&&(h.dir+=1.9));let p=n(h),x=Math.sin(l*h.speed*5+h.x0);v(h.color,0,1.14,0,.25,.39,.17),v(15314308,0,1.63,.015,.15,.18,.15),v(3287347,0,1.71,-.025,.163,.138,.16),v(3424856,0,1.15,-.18,.195,.25,.115);for(let M of[-1,1])v(2503497,M*.11,.48,M*x*.13,.098,.415,.107,-M*x*.33),v(16775138,M*.11,.085,.05+M*x*.25,.095,.077,.158),v(h.color,M*.25,1.14,-M*x*.13,.081,.322,.086,M*x*.44),v(15381646,M*.25,.85,-M*x*.23,.063,.092,.068)}r.count=f,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0)}}function bd(s,e,t,n,i,r,a,o){let l=Md(r.earn),c=Xx(s,i,n,a),u=[["\u6A58\u5B50",15240503,167.3,390.6],["\u5976\u76D6",16772827,159,131],["\u829D\u9EBB",6845313,-162,214],["\u6817\u5B50",13205850,161,204]].map(([D,H,C,W])=>Wx(s,D,H,n.spawn(C,W))),f=null,h=0,d=[0,0,11,6,10,12],g,_=[],m=0;try{let D=JSON.parse(localStorage.getItem("fendong-wear"));Array.isArray(D)&&D.length===6&&D.every((H,C)=>Number.isInteger(H)&&H>=0&&H<(C?13:3))&&(d=D)}catch{}function p(){g=Number(d.map((D,H)=>H?String(D).padStart(2,"0"):D).join("")),e.dress(g);try{localStorage.setItem("fendong-wear",JSON.stringify(d))}catch{}}p(),["\u53D1\u578B","\u4E0A\u8863","\u80CC\u5305","\u978B\u5B50","\u53D1\u8272","\u957F\u88E4"].forEach((D,H)=>{let C=document.createElement("label"),W=document.createElement("select");C.textContent=D,C.append(W),Xe("clothes").append(C),(H?Gx:["\u77ED\u53D1","\u68D2\u7403\u5E3D","\u9A6C\u5C3E"]).forEach(($,j)=>W.add(new Option($,j))),W.value=d[H],W.onchange=()=>{d[H]=+W.value,p()}});function x(){Xe("drawer").hidden=!0,o()}function v(D){o(),Xe("settings").hidden=!0,Xe("drawer").hidden=!1;for(let H of Xe("drawer").querySelectorAll("section"))H.hidden=H.id!==D;for(let H of document.querySelectorAll("[data-tab]"))H.classList.toggle("active",H.dataset.tab===D);D==="party"&&(Xe("friends").textContent=I.active?"\u961F\u804A":"\u7EC4\u961F",Xe("feedLog").scrollTop=Xe("feedLog").scrollHeight)}for(let D of document.querySelectorAll("[data-tab]"))D.onclick=()=>v(D.dataset.tab);Xe("friends").onclick=()=>v("party"),Xe("closet").onclick=()=>v("dress"),Xe("closeHub").onclick=x;let M=new Map,w=[];function T(D,H,C){Xe("net").textContent=D+(C?" \xB7 "+C+"/6":""),Xe("connectBox").hidden=I.active,Xe("exitTeam").hidden=!I.active,Xe("chatBox").hidden=!C||b.active&&!b.self?.alive,Xe("huntBox").hidden=!C,Xe("invite").hidden=!H,Xe("code").value!==H&&(Xe("copyCode").textContent="\u590D\u5236\u7EC4\u961F\u7801"),Xe("code").value=H,Xe("friends").textContent=C?"\u961F\u804A "+C:"\u7EC4\u961F",I.active||Xe("feedLog").replaceChildren()}function R(D,H){let C=document.createElement("div");C.textContent=D+"  \xB7  "+H;let W=Xe("feedLog");W.append(C),W.children.length>45&&W.firstElementChild.remove(),W.scrollTop=W.scrollHeight,(Xe("drawer").hidden||Xe("party").hidden)&&(Xe("friends").textContent="\u65B0\u6D88\u606F",r.say(D+"\uFF1A"+H.slice(0,20)))}function y(D){if(_=D.filter(H=>typeof H.id=="string"&&typeof H.name=="string"&&H.pos?.length===7&&Array.isArray(H.pos)&&H.pos.every(Number.isFinite)&&Math.abs(H.pos[0])<480&&Math.abs(H.pos[2])<480&&Math.abs(H.pos[1])<150).slice(0,5),Xe("members").dataset.ids!==_.map(H=>H.id).join(",")){Xe("members").dataset.ids=_.map(H=>H.id).join(","),Xe("members").replaceChildren();for(let H of _){let C=document.createElement("button");C.textContent="\u53BB\u627E "+H.name.slice(0,10),C.onclick=()=>{let W=_.find($=>$.id===H.id)?.pos;if(W)try{let $=n.spawn(W[0]+1.6,W[2]+2.3);r.reset(),Object.assign(t,$),e.root.position.set(t.x,a(t),t.z),x(),r.say("\u5DF2\u5230\u8FBE\u961F\u53CB\u9644\u8FD1")}catch{x(),r.say("\u961F\u53CB\u9644\u8FD1\u6682\u65F6\u6CA1\u6709\u53EF\u843D\u811A\u7684\u4F4D\u7F6E")}},Xe("members").append(C)}}for(let[H,C]of M)_.some(W=>W.id===H)||(C.root.visible=!1,w.push(C),M.delete(H));for(let H of _){let C=M.get(H.id);if(!C){if(C=w.pop()||_r(),!C.tag){let j=document.createElement("canvas");j.width=256,j.height=52;let re=new rn(j);re.colorSpace=Rt,C.tag=new Vr(new nr({map:re,depthTest:!1})),C.tag.position.y=2.16,C.tag.scale.set(1.99,.4,1),C.root.add(C.tag),s.add(C.root)}let W=C.tag.material.map,$=W.image.getContext("2d");$.fillStyle="#143e48",$.fillRect(0,0,256,52),$.fillStyle="#c0ffdd",$.font="bold 29px sans-serif",$.textAlign="center",$.fillText(H.name.slice(0,10),128,37,238),W.needsUpdate=!0,C.root.position.fromArray(H.pos),M.set(H.id,C)}C.wear!==H.pos[4]&&(C.wear=H.pos[4],C.dress(C.wear)),C.target=H.pos}}let b=xd(s,n,a,e,t,r,l,o),I=yd(T,R,y,()=>[t.x,e.root.position.y,t.z,e.root.rotation.y,g,r.riding?1:r.airborne?2:0,r.power.scale],b);b.bind(I),Xe("create").onclick=()=>I.connect(Xe("nickname").value),Xe("join").onclick=()=>{let D=Xe("pin").value.trim();if(D.length!==32){Xe("net").textContent="\u8BF7\u8F93\u5165 32 \u4F4D\u7EC4\u961F\u7801";return}I.connect(Xe("nickname").value,D)},Xe("exitTeam").onclick=()=>I.leave(),Xe("copyCode").onclick=async()=>{try{await navigator.clipboard.writeText(Xe("code").value),Xe("copyCode").textContent="\u5DF2\u590D\u5236"}catch{Xe("code").select()}},Xe("chatBox").onsubmit=D=>{D.preventDefault(),I.chat(Xe("msg").value)&&(Xe("msg").value="")};function A(){f&&(Xe("catTitle").textContent=f.name+" \xB7 \u597D\u611F "+f.love+"/3",Xe("catFollow").textContent=f.follow?"\u7559\u5728\u8FD9\u91CC":"\u8DDF\u6211\u8D70",Xe("catFollow").disabled=f.love<2,v("catPane"))}function N(D){if(f){if(D&&r.balance<1){r.say("\u6821\u56ED\u5E01\u4E0D\u8DB3"),x();return}D&&r.earn(-1),f.love=Math.min(3,f.love+(D?2:1)),f.pet=1.6,f.g.rotation.y=Math.atan2(f.pos.x-t.x,f.pos.z-t.z),x(),r.say(f.name+(D?" \u5403\u9971\u5566\uFF01":" \u8E6D\u4E86\u8E6D\u4F60")+"  \u2665 "+f.love+"/3")}}Xe("pet").onclick=()=>N(!1),Xe("feed").onclick=()=>N(!0),Xe("catFollow").onclick=()=>{!f||f.love<2||(f.follow=!f.follow,f.home={...f.pos},x(),r.say(f.name+(f.follow?" \u5F00\u59CB\u8DDF\u968F":" \u7559\u5728\u539F\u5730")))};function B(){return Ci(t,{x:-281,z:-118})<16?0:Ci(t,{x:29,z:95})<54?1:Ci(t,{x:-154,z:-122})<35?2:-1}let L=()=>u.find(D=>Ci(D.pos,t)<4.4);r.extra.label=()=>["\u6253\u4E52\u4E53","\u8E22\u8DB3\u7403","\u6253\u7BEE\u7403"][B()]||(L()?"\u9017\u732B":""),r.extra.use=()=>{let D=B();D>=0?(o(),Xe("settings").hidden=!0,l.start(D)):(f=L(),A())};function U(D){if(b.active){c(0,{x:1e3,z:1e3});for(let C of u)C.g.visible=!1;for(let C of M.values())C.root.visible=!1;return}let H=r.power.active===2?0:D;h+=H,c(H,t);for(let C of u){let W=Ci(C.pos,t);if(C.follow&&W>32&&H&&!r.airborne)try{C.pos=n.spawn(t.x+1,t.z+1)}catch{}if(C.g.visible=W<55,!C.g.visible)continue;C.pet=Math.max(0,C.pet-H),C.time-=H,C.time<0&&(C.time=2+Math.random()*4,C.dir=Ci(C.home,C.pos)>4?Math.atan2(C.home.x-C.pos.x,C.home.z-C.pos.z):Math.random()*6.28);let $=C.pet<=0&&(C.follow?W>1.6:W>3.8),j=C.follow?Math.atan2(t.x-C.pos.x,t.z-C.pos.z):C.dir;$&&H&&n.move(C.pos,Math.sin(j)*H*(C.follow?4:.65),Math.cos(j)*H*(C.follow?4:.65)),H&&(C.g.rotation.y=$?j+Math.PI:Math.atan2(C.pos.x-t.x,C.pos.z-t.z)),C.g.position.set(C.pos.x,a(C.pos)+.02+Math.sin(C.pet*Math.PI*4)**2*C.pet*.1,C.pos.z),C.tail.rotation.z=Math.sin(h*4)*.52,C.feet.forEach((re,xe)=>re.rotation.x=$?Math.sin(h*10)*.6*(xe===0||xe===3?1:-1):0)}for(let C of M.values()){let[W,$,j,re,,xe,ie]=C.target,k=Ci(C.root.position,{x:W,z:j});C.root.position.lerp(new V(W,$,j),k>10?1:1-Math.exp(-D*12)),C.root.rotation.y=re,C.root.visible=Ci(C.root.position,t)<155,C.root.scale.setScalar(Vx(ie,.1,3.6)),C.root.visible&&C.pose(Math.min(9,k*9),D,{riding:xe===1,airborne:xe===2,lift:xe===2?1:0})}}function F(D){for(let H of _)D.fillStyle="#7eeeff",D.beginPath(),D.arc(185+(H.pos[0]-t.x)*1.56,153+(H.pos[2]-t.z)*1.56,7,0,7),D.fill()}return{games:l,hunt:b,team:I,update:U,markers:F,hide:x,cats:u,get open(){return!Xe("drawer").hidden},get players(){return M.size}}}function Sd(s){function t(a,o,l=!1){let c=a*5+2499.5,u=o*5+2499.5;if(c<1||u<1||c>=4998||u>=4998)return 0;let f=c|0,h=u|0,d=(l?25e6:0)+f+h*5e3,g=c-f,_=u-h;return((s[d]*(1-g)+s[d+1]*g)*(1-_)+(s[d+5e3]*(1-g)+s[d+5001]*g)*_)*.02}function n(a,o,l){let c=Math.max(1,Math.ceil(Math.hypot(o,l)/.075));o/=c,l/=c;for(let u=0;u<c;u++){let f=a.x+o,h=a.z+l;if(t(f,h)<.49){let d=t(f+.18,h)-t(f-.18,h),g=t(f,h+.18)-t(f,h-.18),_=Math.hypot(d,g)||1,m=d/_,p=g/_,x=Math.min(0,o*m+l*p);f-=m*x,h-=p*x;let v=Math.max(0,.49+.004-t(f,h));if(f+=m*v,h+=p*v,t(f,h)<.49||Math.hypot(f-a.x,h-a.z)>.091)continue}a.x=f,a.z=h}}function i(a,o,l,c,u){for(let f=0;f<=u+.08;f+=.08)if(t(a+f*l,o+f*c,!0)<.27)return Math.max(.09,f-.09);return u}function r(a,o){for(let l=0;l<20;l+=.4)for(let c=0;c<32;c++){let u=a+l*Math.cos(c*.19635),f=o+l*Math.sin(c*.19635);if(t(u,f)>1.35&&t(u,f,!0)>1)return{x:u,z:f}}throw Error("\u65E0\u5B89\u5168\u843D\u70B9")}return{clearance:t,move:n,boom:i,spawn:r}}var $e=s=>document.getElementById(s),zc=zt.clamp;async function Td(s){let e=await fetch("assets/"+s+".bin");if(!e.ok)throw Error("\u8D44\u6E90\u8BF7\u6C42\u5931\u8D25 "+e.status);if(!window.DecompressionStream)throw Error("\u8BF7\u4F7F\u7528\u65B0\u7248 Safari\u3001Chrome \u6216 Edge");let t=e.body;if(s==="data"){let n=0;t=t.pipeThrough(new TransformStream({transform(i,r){n+=i.byteLength,$e("step").textContent="\u6B63\u5728\u4E0B\u8F7D\u6821\u56ED\u6A21\u578B \xB7 "+Math.round(100*n/18797814)+"%",r.enqueue(i)}}))}return new Response(t.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}var yr=[["\u5357\u95E8",166,393,0],["\u56FE\u4E66\u9986",157,162,2.16],["\u62A5\u544A\u5385",191,231,1.57],["\u4E2D\u8F74\u82B1\u56ED",160,130,0],["\u884C\u653F\u697C",163,158,-2.21],["\u8DB3\u7403\u573A",29,95,-1.57],["\u7BEE\u7403\u573A",-154,-122,0],["\u5317\u64CD\u573A",-140,-190,0],["\u4E03\u53F7\u6559\u5B66\u697C",-51,-309,1.57],["\u516D\u53F7\u6559\u5B66\u697C",23,-129,0],["\u5BBF\u820D\u533A",-300,-120,.2],["\u65B0\u98DF\u5802",-162,211,0],["\u5341\u53F7\u6559\u5B66\u697C",-124,307,3.14],["\u5357\u95E8\u6797\u836B\u9053",166,331,0],["\u56FE\u4E66\u9986\u5357\u95E8",233,204,0],["\u884C\u653F\u697C\u53F0\u9636",141,184.2,-1.5708],["\u4E2D\u8F74\u5E7F\u573A",160,205,0]];yr.push(["\u871C\u96EA\u51B0\u57CE",-295,-60.5,Math.PI/2],["\u56FE\u4E66\u9986\u5355\u8F66\u70B9",181,195,Math.PI/2],["\u56DB\u53F7\u516C\u5BD3\u5355\u8F66\u70B9",-270,-140,0]);yr.push(["\u4E52\u4E53\u7403\u573A",-281,-110,0],["\u5357\u95E8\u732B\u54AA",166,393,0]);async function qx(){let s=$e("view"),e=new Br,t=new Bt(58,1,.06,5200),n=new wc({canvas:s,antialias:!0,powerPreference:"high-performance"});n.toneMapping=la,n.shadowMap.enabled=!0,n.shadowMap.autoUpdate=!1,n.shadowMap.type=xs;let i=matchMedia("(any-pointer: coarse)").matches,r=!1,a=!1,o=!1;try{r=localStorage.getItem("campus-quality")==="lite"}catch{}function l(){a=o&&innerWidth<innerHeight,document.body.classList.toggle("turned",a),$e("rotate").textContent=o?"\u8FD8\u539F":"\u6A2A\u5C4F",$e("rotate").setAttribute("aria-pressed",String(o));let z=s.clientWidth||1,ce=s.clientHeight||1;t.aspect=z/ce,t.updateProjectionMatrix();let Oe=r?62e4:i?165e4:31e5;n.setPixelRatio(Math.min(r?1:2,devicePixelRatio,Math.sqrt(Oe/(z*ce)))),n.setSize(z,ce,!1)}l(),addEventListener("resize",l),new ResizeObserver(l).observe(s);let[c,u,f]=await Promise.all(["data","street","field"].map(Td)),h=new Uint8Array(f),d=Sd(h);$e("step").textContent="\u6B63\u5728\u51C6\u5907\u9053\u8DEF\u3001\u5EFA\u7B51\u548C\u6811\u6728";let g=await Promise.all([c,u].map(z=>new Lc().parseAsync(z,""))),_=await $f(),m=[];for(let{scene:z}of g)z.updateMatrixWorld(!0),z.traverse(ce=>{if(ce.userData.canopy_style!=="deciduous")return;let Oe=new V,Ze=new un,Ke=new V;ce.matrixWorld.decompose(Oe,Ze,Ke),!(ce.userData.role!=="street_tree"&&!["garden_detail","perimeter_tree"].includes(ce.userData.role))&&(m.push([Oe.x,Oe.z,m.length%2,Math.min(1.42,Ke.y*1.07),m.length*2.4]),ce.traverse(Je=>Je.userData.swapped=!0))});let p=new Map,x=new Map,v=[],M=[],w=[];for(let{scene:z}of g)z.updateMatrixWorld(!0),z.traverse(ce=>{if(!ce.isMesh||ce.userData.swapped)return;let Oe=ce.userData.role?ce.userData:ce.parent.userData,Ze=Oe.role;if(["sport","library","boundary"].includes(Ze))return;if(["garden_detail","perimeter_tree","street_tree","supplied_building","photo18","video_site_detail","gate_detail","street"].includes(Ze)){let et=ce.material;if(!p.has(et)){let _n=new qt({name:et.name,color:et.color,side:et.side,map:et.map,vertexColors:et.vertexColors,transparent:et.transparent,opacity:et.opacity,emissive:et.emissive,emissiveIntensity:et.emissiveIntensity});p.set(et,_n)}ce.material=p.get(et)}let Ke=ce.geometry,Je=ce.material;Ke.attributes.normal||Ke.computeVertexNormals();let vt=new V().setFromMatrixPosition(ce.matrixWorld);if(["street","decor","street_tree"].includes(Ze)&&Je.emissiveIntensity>1&&!w.some(([et])=>et===Je)&&w.push([Je,Je.emissiveIntensity]),["street","decor","street_tree","garden_detail","perimeter_tree","photo18","video_site_detail","gate_detail","stand_rear_photo","stadium_detail"].includes(Ze)){let et=[Je.uuid,Math.floor(vt.x/48),Math.floor(vt.z/48),Object.keys(Ke.attributes).sort().join(),!!Ke.index].join("/");x.has(et)||x.set(et,[]),x.get(et).push(ce)}else v.push(ce)});let T=new Map;function R(z,ce){if(T.has(z))return T.get(z);let Oe=z.getAttribute("position"),Ze=z.getIndex()?.array,Ke=new Map,Je=new Uint32Array(Oe.count),vt=[],et=[],_n=ce?.105:.18;for(let It=0;It<Oe.count;It++){let Nn=Oe.getX(It),ln=Oe.getY(It),vn=Oe.getZ(It),Ri=Math.round(Nn/_n)*1e8+Math.round(ln/_n)*1e4+Math.round(vn/_n);Ke.has(Ri)||(Ke.set(Ri,et.length/3),et.push(Nn,ln,vn)),Je[It]=Ke.get(Ri)}for(let It=0;It<(Ze?.length||Oe.count);It+=3){let Nn=Je[Ze?Ze[It]:It],ln=Je[Ze?Ze[It+1]:It+1],vn=Je[Ze?Ze[It+2]:It+2];Nn!==ln&&ln!==vn&&Nn!==vn&&vt.push(Nn,ln,vn)}if(!vt.length)return z;let cn=new pt;return cn.setAttribute("position",new je(et,3)),cn.setIndex(vt),cn.computeVertexNormals(),cn.computeBoundingSphere(),T.set(z,cn),cn}function y(z,ce){z.userData.role=ce,z.receiveShadow=!/^(EZ19_|leaf18|gardenstem|bark18|grass18)/.test(z.material.name),z.castShadow=!["campus","base","road","campus_route","stadium_pitch","roof_outline"].includes(ce),z.matrixAutoUpdate=!1,z.updateMatrix(),z.isInstancedMesh||z.geometry.computeBoundingSphere();let Oe=(z.isInstancedMesh?z.boundingSphere:z.geometry.boundingSphere).clone().applyMatrix4(z.matrix),Ke=/^(gardenstem|grass18|bark18|leaf18|EZ19_|evergreen18)/.test(z.material.name)&&z.geometry.attributes.position.count>350?R(z.geometry,/stem|bark/.test(z.material.name)):null;Oe.radius<250&&M.push([z,Oe,z.isInstancedMesh||ce==="garden_detail"||ce==="perimeter_tree"?178:345,z.geometry,Ke]),e.add(z)}for(let z of v){let ce=new ht(z.geometry,z.material);z.matrixWorld.decompose(ce.position,ce.quaternion,ce.scale),y(ce,z.userData.role||z.parent.userData.role)}for(let z of x.values()){let ce=z[0],Oe=ce.geometry,Ze=ce.material,Ke=ce.userData.role||ce.parent.userData.role;if(z.length>1&&z.every(Je=>Je.geometry===Oe)){let Je=new Jt(Oe,Ze,z.length);z.forEach((vt,et)=>Je.setMatrixAt(et,vt.matrixWorld)),Je.computeBoundingSphere(),y(Je,Ke)}else{let Je=z.map(et=>et.geometry.clone().applyMatrix4(et.matrixWorld)),vt=Je.length===1?Je[0]:Pc(Je);if(vt)y(new ht(vt,Ze),Ke);else for(let et of Je)y(new ht(et,Ze),Ke)}}x.clear(),v.length=0,g.length=0;let b=td(e,m,_),I=_r();e.add(I.root);let A=!0,N=await ud(e,n,()=>{A=!0},!0);function B(z){r=z,n.shadowMap.enabled=!r,n.shadowMap.needsUpdate=!r,$e("lite").setAttribute("aria-pressed",String(r)),$e("hd").setAttribute("aria-pressed",String(!r)),l(),A=!0}B(r);for(let z of["hd","lite"])$e(z).onclick=()=>{B(z==="lite");try{localStorage.setItem("campus-quality",z)}catch{}};e.traverse(z=>{z.material?.isShaderMaterial&&z.renderOrder===-10&&(z.renderOrder=1e3)});let L=ed(e,_,m,h),U=new ps(12640255,16764848,0);e.add(U);let F=new Mt,D=document.createElement("canvas");D.width=D.height=128;let H=D.getContext("2d"),C=H.createRadialGradient(64,64,0,64,64,64);C.addColorStop(0,"#ffffff"),C.addColorStop(.45,"#ffffff85"),C.addColorStop(1,"#ffffff00"),H.fillStyle=C,H.fillRect(0,0,128,128);let W=new Vt(1,1),$=new rn(D);function j(z,ce,Oe,Ze,Ke,Je=16764810,vt=.26){let et=new ht(W,new Ct({color:Je,map:$,transparent:!0,opacity:vt,depthWrite:!1,blending:ca}));et.rotation.x=-Math.PI/2,et.scale.set(Oe,Ze,1),et.position.set(z,Ke,ce),F.add(et)}for(let z of[352,330,308,278,256,234,211,187])for(let ce of[-1,1])j(166.3-.017*(360-z)+ce*4.2,z,13,17,.177);for(let z=142;z<196;z+=9)j(z,370,14,17,.06);for(let z=-199;z<-90;z+=19)for(let ce of[-162,-150])j(z,ce,33,24,.143,12246783,.22);for(let z=-60;z<20;z+=26)for(let ce=50;ce<150;ce+=29)j(z,ce,50,52,.13,13823482,.18);for(let z=-165;z<-92;z+=32)for(let ce=-325;ce<-188;ce+=40)j(z,ce,60,66,.21,13823482,.17);e.add(F);let re=$e("mini").getContext("2d"),xe=document.createElement("canvas");xe.width=xe.height=1e3;let ie=xe.getContext("2d"),k=ie.createImageData(1e3,1e3),G=[[20,44,52],[36,76,75],[45,86,85],[99,147,136],[177,211,194]];for(let z=0;z<1e6;z++){let ce=G[h[5e7+z]],Oe=z*4;k.data[Oe]=ce[0],k.data[Oe+1]=ce[1],k.data[Oe+2]=ce[2],k.data[Oe+3]=255}ie.putImageData(k,0,0);let K=()=>.012+h[51e6+Math.floor(se.x*5+2500)+5e3*Math.floor(se.z*5+2500)]/100,ae=new Set,se={x:0,z:0},de=new We,ge=md(e,d,se,I),he=bd(e,I,se,d,yr,ge,z=>.012+(h[51e6+Math.floor(z.x*5+2500)+5e3*Math.floor(z.z*5+2500)]||0)/100,()=>X());$e("use").onclick=()=>{ge.interact(),ge.hud(),$e("menu").hidden||(O(),ae.clear(),$e("settings").hidden=!0)};function Ue(){ge.jump(Fe),ge.hud(),A=!0,ot=0}$e("leap").onclick=z=>{z.detail||Ue()},$e("leap").onpointerdown=z=>{z.button===0&&(z.preventDefault(),Ue())},$e("buy").onclick=()=>{ge.buy(),ge.hud()},$e("cancel").onclick=()=>$e("menu").hidden=!0;let ue=$e("stick"),le=new We,fe=null;function O(){fe=null,le.set(0,0),ue.firstElementChild.style.transform=""}function ft(z){if(z.pointerId!==fe)return;let ce=ue.getBoundingClientRect(),Oe=ce.width*.32,Ze=z.clientX-ce.left-ce.width/2,Ke=z.clientY-ce.top-ce.height/2;le.set(a?Ke:Ze,a?-Ze:Ke).divideScalar(Oe).clampLength(0,1),le.length()<.12&&le.set(0,0),ue.firstElementChild.style.transform="translate("+le.x*Oe+"px,"+le.y*Oe+"px)"}ue.onpointerdown=z=>{fe===null&&(fe=z.pointerId,ue.setPointerCapture(fe),$e("settings").hidden=!0,ft(z))},ue.onpointermove=ft,ue.onpointerup=ue.onpointercancel=ue.onlostpointercapture=z=>{z.pointerId===fe&&O()};let Fe=0,ut=.21,Ie=0,P=.21,S=5.1,q=5,te,oe=0,ee=0,Te=0,Me="",Re=!1,He=$e("original"),pe;function ve(){return pe||(pe=Td("legacy").then(z=>{window.attachCampus=ce=>{ce.defaultView.campusBuffer=c,ce.addEventListener("keydown",Ze=>{Re&&Ze.code==="KeyM"&&!Ze.repeat&&!Ze.ctrlKey&&!Ze.altKey&&!Ze.metaKey&&!/INPUT|TEXTAREA|SELECT/.test(Ze.target.tagName)&&(Ze.preventDefault(),Pe())});let Oe=new MutationObserver(()=>{if(ce.body.dataset.ready){Oe.disconnect();for(let Ze of["glb-bytes","before-bytes","compare-bytes"])ce.getElementById(Ze).textContent="";Re&&ce.getElementById("viewport").focus({preventScroll:!0})}});Oe.observe(ce.body,{attributes:!0,attributeFilter:["data-ready"]})},He.srcdoc=new TextDecoder().decode(z).replace('src="viewer.js"','src="viewer.js?v=26hd"')}))}function Pe(){$e("menu").hidden=!0,O(),Re=!Re,ae.clear(),de.set(0,0),Te=0,te=null,Ie=Fe,P=ut,$e("switchLabel").textContent=Re?"\u8FD4\u56DE\u7B2C\u4E09\u4EBA\u79F0":"3D \u6A21\u578B",$e("switch").setAttribute("aria-pressed",String(Re)),$e("settings").hidden=!0,document.body.dataset.mode=Re?"map":"walk",He.hidden=!Re,Re?(ve().catch(()=>{pe=null,Re&&(Pe(),alert("\u6A21\u578B\u4E0B\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002"))}),He.contentDocument?.getElementById("viewport")?.focus({preventScroll:!0})):s.focus(),A=!0,ot=0,ee=0,mt=performance.now()}$e("switch").onclick=Pe;function De(z){ge.reset(),O(),Re&&Pe(),he.hide(),oe=z;let[,ce,Oe,Ze]=yr[z];Object.assign(se,d.spawn(ce,Oe)),ae.clear(),de.set(0,0),Fe=Ie=Ze,ut=P=[1,2,4,8,9].includes(z)?.044:z>=14?.11:.21,I.root.rotation.y=-Fe,Te=0,I.root.position.y=K(),q=S,s.focus(),$e("settings").hidden=!0}for(let z of[20,5,6,21,17,18,19,...Array.from({length:17},(ce,Oe)=>Oe).filter(ce=>ce!==5&&ce!==6)])$e("jump").add(new Option(yr[z][0],z));$e("jump").onchange=z=>{z.target.value!==""&&De(+z.target.value),z.target.value=""},$e("reset").onclick=()=>De(0),$e("env").onclick=()=>{$e("settings").hidden=!$e("settings").hidden,ae.clear(),O()};let Ae,Qe=document.querySelector(".ui");Qe.addEventListener("touchstart",z=>{if(z.target.closest("#drawer,#hunt")){Ae=null;return}let ce=z.target.closest("button");Ae=ce&&ce!==$e("leap")&&z.touches.length===1?ce:null},{passive:!0}),Qe.addEventListener("touchcancel",()=>Ae=null),Qe.addEventListener("touchend",z=>{let ce=Ae;if(Ae=null,!ce||z.touches.length||!z.cancelable)return;let Oe=z.changedTouches[0];ce.contains(document.elementFromPoint(Oe.clientX,Oe.clientY))&&(z.preventDefault(),ce.click())},{passive:!1}),addEventListener("keydown",z=>{if(!(z.ctrlKey||z.metaKey||z.altKey)){if(he.games.active){z.code==="Escape"&&he.games.close();return}if(he.open){z.code==="Escape"&&he.hide();return}if(z.target.tagName!=="INPUT"){if(!$e("menu").hidden){z.code==="Escape"&&($e("menu").hidden=!0);return}if(z.code==="Escape"){$e("settings").hidden=!0,s.focus(),ae.clear();return}if(!/INPUT|SELECT/.test(z.target.tagName)){if(he.hunt.active&&["KeyM","KeyR","Space","KeyF","KeyE"].includes(z.code)){z.preventDefault(),!z.repeat&&["Space","KeyF"].includes(z.code)&&he.hunt.act(),!z.repeat&&z.code==="KeyR"&&he.hunt.alt();return}if(z.code==="KeyM"&&!z.repeat){Pe();return}if(!Re){if(z.code==="Space"||z.code==="KeyF"){z.preventDefault(),!z.repeat&&$e("menu").hidden&&(z.code==="Space"?Ue():$e("use").hidden||$e("use").click());return}if(z.code==="KeyR"){De(oe);return}["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","KeyQ","KeyE"].includes(z.code)&&(z.preventDefault(),ae.add(z.code))}}}}}),addEventListener("keyup",z=>ae.delete(z.code));let X=()=>{ae.clear(),de.set(0,0),te=null,O()};$e("rotate").onclick=()=>{X(),o=!o,l(),A=!0,ot=0},addEventListener("resize",X),addEventListener("blur",X),document.addEventListener("visibilitychange",X);let ye,_e;s.onpointerdown=z=>{Re||te!=null||(he.open&&he.hide(),s.focus(),$e("settings").hidden=!0,s.setPointerCapture(z.pointerId),te=z.pointerId,ye=z.clientX,_e=z.clientY)},s.onpointermove=z=>{if(z.pointerId===te){let ce=z.clientX-ye,Oe=z.clientY-_e;if(he.hunt.active){he.hunt.turn(a?Oe:ce,a?-ce:Oe),ye=z.clientX,_e=z.clientY;return}Ie+=(a?Oe:ce)*(z.pointerType==="touch"?.008:.004),P=zc(P+(a?-ce:Oe)*.003,-.11,.56),ye=z.clientX,_e=z.clientY}},s.onlostpointercapture=s.onpointerup=s.onpointercancel=z=>{te===z.pointerId&&(te=null)},s.oncontextmenu=z=>z.preventDefault(),s.onwheel=z=>{Re||(z.preventDefault(),S=zc(S+Math.sign(z.deltaY)*.45,2.2,8))};let be=(...z)=>Number(z.some(ce=>ae.has(ce)));function me(z){Ie+=z*1.95*(be("KeyE","ArrowRight")-be("KeyQ","ArrowLeft"));let ce=1-Math.exp(-z*20);Fe+=(Ie-Fe)*ce,ut+=(P-ut)*ce;let Oe=Math.sin(Fe),Ze=Math.cos(Fe),Ke=be("KeyW","ArrowUp")-be("KeyS","ArrowDown"),Je=be("KeyD")-be("KeyA");Ke-=le.y,Je+=le.x,he.open&&(Ke=0,Je=0);let vt=(ge.power.active===1?19:ge.airborne?17:ge.riding?8.5:be("ShiftLeft","ShiftRight")||le.length()>.92?7:2.65)/Math.max(1,Math.hypot(Ke,Je)),et=ge.riding?1-Math.exp(-z*(Ke||Je?2.3:5)):ce;de.x+=((Oe*Ke+Ze*Je)*vt-de.x)*et,de.y+=((Oe*Je-Ze*Ke)*vt-de.y)*et;let _n=se.x,cn=se.z;ge.move(z,de.x*z,de.y*z);let It=Math.hypot(se.x-_n,se.z-cn)/z;if(Te+=(It-Te)*(1-Math.exp(-z*16)),Ke||Je){let Sa=Math.atan2(-de.x,-de.y)-I.root.rotation.y;I.root.rotation.y+=Math.atan2(Math.sin(Sa),Math.cos(Sa))*(1-Math.exp(-z*15))}let Nn=K()+ge.lift;I.root.position.set(se.x,zt.lerp(I.root.position.y,Nn,1-Math.exp(-z*38)),se.z),I.pose(Te,z,ge);let ln=ge.power.scale,vn=S*(ln<1?.3:ln>1?2.15:1),Ri=ge.lift>4?vn:d.boom(se.x,se.z,-Oe,Ze,Math.max(q,vn));q=Math.min(Ri,q+(vn-q)*(1-Math.exp(-z*8))),I.root.visible=q>.52;let kc=I.root.position.y+1.42*ln,ba=ut+.52*Math.min(ge.lift/28,1);t.position.set(se.x-Oe*q,kc+Math.tan(ba)*q,se.z+Ze*q),t.rotation.order="YXZ",t.rotation.set(-ba,-Fe,0),t.fov=58+zc((Te-3)*1.4,0,5),t.updateProjectionMatrix()}function ne(){re.fillStyle="#142c34",re.fillRect(0,0,370,306),re.drawImage(xe,500+se.x-118,500+se.z-98,236,196,0,0,370,306),he.markers(re),re.save(),re.translate(185,153),re.rotate(Fe),re.fillStyle="#a5f9d437",re.beginPath(),re.moveTo(0,0),re.arc(0,0,68,-2.12,-1.02),re.fill(),re.fillStyle="#f7d17e",re.strokeStyle="#10272e",re.lineWidth=3,re.beginPath(),re.moveTo(0,-17),re.lineTo(12,13),re.lineTo(0,8),re.lineTo(-12,13),re.closePath(),re.stroke(),re.fill(),re.restore();let z=120,ce="\u6821\u56ED\u6B65\u9053";for(let[Oe,Ze,Ke]of yr){let Je=Math.hypot(se.x-Ze,se.z-Ke);Je<z&&(z=Je,ce=Oe)}$e("place").textContent=(a?"":"\u6C7E\u4E1C\u6821\u533A \xB7 ")+ce,ge.hud(),$e("speed").textContent=ge.airborne?"\u9AD8\u5EA6 "+Math.round(ge.lift)+" m":ge.riding?"\u9A91\u884C "+(Te*3.6).toFixed(1)+" km/h":Te<.08?"\u7B2C\u4E09\u4EBA\u79F0":(Te>3?"\u8DD1\u6B65  ":"\u6B65\u884C  ")+Te.toFixed(1)+" m/s"}De(0);let Le=performance.now(),Ye=0,mt=Le,ot=0;for(let z of["keydown","pointermove","pointerdown","wheel","resize","change","input","focus"])addEventListener(z,()=>{A=!0,ot=0});function on(z){let ce=zc((z-Le)/1e3,.001,.16);if(he.hunt.active&&Re&&Pe(),Re||he.games.active){Le=z,requestAnimationFrame(on);return}if(!he.hunt.active&&L.animated&&!ae.size&&fe===null&&!te&&!A&&Te<.01&&de.lengthSq()<1e-4&&Math.abs(Fe-Ie)<1e-4&&Math.abs(ut-P)<1e-4&&z-L.last<33){requestAnimationFrame(on);return}if(!he.team.active&&!ge.busy&&!L.animated&&!ae.size&&fe===null&&Te<.01&&de.lengthSq()<1e-4&&Math.abs(Fe-Ie)<1e-4&&Math.abs(ut-P)<1e-4&&!A){if(ot+=ce,ot>4){Le=z,ee=0,mt=z,requestAnimationFrame(on);return}}else ot=0;if(Le=z,A=!1,he.hunt.active){let Ke=be("KeyW","ArrowUp")-be("KeyS","ArrowDown")-le.y,Je=be("KeyD")-be("KeyA")+le.x;he.hunt.turn(300*ce*(be("ArrowRight")-be("ArrowLeft")),0),he.hunt.step(ce,t,he.open?0:Ke,he.open?0:Je)}else me(ce);he.update(ce),N.beforeFrame(t),e.fog&&(e.fog.density=r?.009:.0041);let Oe=document.body.dataset.light+$e("hour").textContent;if(Oe!==Me){Me=Oe;let Ke=$e("readout").textContent.includes("\u591C\u95F4");for(let[Je,vt]of w)Je.emissiveIntensity=Ke?vt:.15;F.visible=Ke,U.intensity=Ke?.46:0,n.toneMappingExposure=Ke?1.58:1.01}r&&(n.shadowMap.needsUpdate=!1);let Ze=n.shadowMap.needsUpdate;for(let[Ke,Je,vt,et,_n]of M){_n&&(Ke.geometry=Je.center.distanceToSquared(t.position)>(r?31:54)**2?_n:et);let cn=vt===178?125:275;r&&(cn=vt===178?92:150),r&&/^(gardenstem|grass18|bark18|EZ19_trim|EZ19_shrub)/.test(Ke.material.name)&&(cn=36),Ke.visible=Je.center.distanceToSquared(t.position)<(cn+Je.radius)**2}if(b(t.position,Re,r,!1,r),L.update(t,z,r),n.render(e,t),!he.hunt.active&&(z-Ye>80||!Ye)&&(ne(),Ye=z),Ze||ee++,ee<=1&&(mt=z),z-mt>1150&&ee>5){let Ke=ee*1e3/(z-mt);$e("fps").textContent=Math.round(Ke)+" FPS",mt=z,ee=0}document.body.dataset.ready!=="true"&&(document.body.dataset.ready="true"),requestAnimationFrame(on)}location.hash==="#qa"&&(window.qa={club:he,life:ge,jump:De,p:se,v:de,nav:d,step:me,keys:ae,camera:t,renderer:n,hero:I,info:()=>({x:se.x,z:se.z,dist:q,yaw:Fe,avg:Te,draws:n.info.render.calls,tris:n.info.render.triangles})}),requestAnimationFrame(on)}qx().catch(s=>{$e("step").textContent="\u8F7D\u5165\u5931\u8D25 \xB7 "+s.message,document.body.dataset.ready="error",console.error(s)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
