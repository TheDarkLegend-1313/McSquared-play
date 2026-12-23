var el=0,Ho=1,nl=2;var Wo=1,il=2,en=3,yn=0,we=1,nn=2,gn=0,qn=1,Xo=2,qo=3,Yo=4,sl=5,In=100,rl=101,ol=102,al=103,ll=104,hl=200,cl=201,ul=202,pl=203,Bs=204,Gs=205,dl=206,fl=207,yl=208,ml=209,xl=210,bl=211,gl=212,wl=213,Sl=214,lr=0,hr=1,cr=2,Yn=3,ur=4,pr=5,dr=6,fr=7,Zo=0,_l=1,vl=2,wn=0,Ml=1,Tl=2,El=3,Al=4,Cl=5,Rl=6,Il=7;var Jo=300,Kn=301,Qn=302,yr=303,mr=304,rs=306,ks=1e3,Rn=1001,zs=1002,Ge=1003,Pl=1004;var os=1005;var Ze=1006,xr=1007;var Fn=1008;var Ke=1009,$o=1010,Ko=1011,Ti=1012,br=1013,On=1014,sn=1015,Ei=1016,gr=1017,wr=1018,Ai=1020,Qo=35902,jo=35899,ta=1021,ea=1022,ke=1023,bi=1026,Ci=1027,na=1028,Sr=1029,ia=1030,_r=1031;var vr=1033,as=33776,ls=33777,hs=33778,cs=33779,Mr=35840,Tr=35841,Er=35842,Ar=35843,Cr=36196,Rr=37492,Ir=37496,Pr=37808,Lr=37809,Dr=37810,Ur=37811,Nr=37812,Fr=37813,Or=37814,Br=37815,Gr=37816,kr=37817,zr=37818,Vr=37819,Hr=37820,Wr=37821,Xr=36492,qr=36494,Yr=36495,Zr=36283,Jr=36284,$r=36285,Kr=36286;var Gi=2300,Vs=2301,Os=2302,No=2400,Fo=2401,Oo=2402;var Ll=3200,Dl=3201;var sa=0,Ul=1,Sn="",Ie="srgb",Zn="srgb-linear",ki="linear",Kt="srgb";var Xn=7680;var Bo=519,Nl=512,Fl=513,Ol=514,ra=515,Bl=516,Gl=517,kl=518,zl=519,Go=35044;var oa="300 es",Ye=2e3,zi=2001;var mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var co=Math.PI/180,Hs=180/Math.PI;function us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ye[i&255]+ye[i>>8&255]+ye[i>>16&255]+ye[i>>24&255]+"-"+ye[t&255]+ye[t>>8&255]+"-"+ye[t>>16&15|64]+ye[t>>24&255]+"-"+ye[e&63|128]+ye[e>>8&255]+"-"+ye[e>>16&255]+ye[e>>24&255]+ye[n&255]+ye[n>>8&255]+ye[n>>16&255]+ye[n>>24&255]).toLowerCase()}function Wt(i,t,e){return Math.max(t,Math.min(e,i))}function Lh(i,t){return(i%t+t)%t}function uo(i,t,e){return(1-e)*i+e*t}function Ui(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _e(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Jt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let h=n[s+0],l=n[s+1],u=n[s+2],p=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],g=r[o+3];if(a===0){t[e+0]=h,t[e+1]=l,t[e+2]=u,t[e+3]=p;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=g;return}if(p!==g||h!==d||l!==f||u!==m){let y=1-a,c=h*d+l*f+u*m+p*g,E=c>=0?1:-1,T=1-c*c;if(T>Number.EPSILON){let A=Math.sqrt(T),R=Math.atan2(A,c*E);y=Math.sin(y*R)/A,a=Math.sin(a*R)/A}let _=a*E;if(h=h*y+d*_,l=l*y+f*_,u=u*y+m*_,p=p*y+g*_,y===1-a){let A=1/Math.sqrt(h*h+l*l+u*u+p*p);h*=A,l*=A,u*=A,p*=A}}t[e]=h,t[e+1]=l,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],h=n[s+1],l=n[s+2],u=n[s+3],p=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+u*p+h*f-l*d,t[e+1]=h*m+u*d+l*p-a*f,t[e+2]=l*m+u*f+a*d-h*p,t[e+3]=u*m-a*p-h*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,h=Math.sin,l=a(n/2),u=a(s/2),p=a(r/2),d=h(n/2),f=h(s/2),m=h(r/2);switch(o){case"XYZ":this._x=d*u*p+l*f*m,this._y=l*f*p-d*u*m,this._z=l*u*m+d*f*p,this._w=l*u*p-d*f*m;break;case"YXZ":this._x=d*u*p+l*f*m,this._y=l*f*p-d*u*m,this._z=l*u*m-d*f*p,this._w=l*u*p+d*f*m;break;case"ZXY":this._x=d*u*p-l*f*m,this._y=l*f*p+d*u*m,this._z=l*u*m+d*f*p,this._w=l*u*p-d*f*m;break;case"ZYX":this._x=d*u*p-l*f*m,this._y=l*f*p+d*u*m,this._z=l*u*m-d*f*p,this._w=l*u*p+d*f*m;break;case"YZX":this._x=d*u*p+l*f*m,this._y=l*f*p+d*u*m,this._z=l*u*m-d*f*p,this._w=l*u*p-d*f*m;break;case"XZY":this._x=d*u*p-l*f*m,this._y=l*f*p-d*u*m,this._z=l*u*m+d*f*p,this._w=l*u*p+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],h=e[9],l=e[2],u=e[6],p=e[10],d=n+a+p;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-h)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>p){let f=2*Math.sqrt(1+n-a-p);this._w=(u-h)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>p){let f=2*Math.sqrt(1+a-n-p);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(h+u)/f}else{let f=2*Math.sqrt(1+p-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(h+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,h=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*h,this._y=s*u+o*h+r*a-n*l,this._z=r*u+o*l+n*h-s*a,this._w=o*u-n*a-s*h-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let h=1-a*a;if(h<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(h),u=Math.atan2(l,a),p=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=o*p+this._w*d,this._x=n*p+this._x*d,this._y=s*p+this._y*d,this._z=r*p+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fa.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fa.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,h=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+h*l+o*p-a*u,this.y=n+h*u+a*l-r*p,this.z=s+h*p+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,h=e.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return po.copy(this).projectOnVector(t),this.sub(po)}reflect(t){return this.sub(po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},po=new G,Fa=new xn,Bt=class i{constructor(t,e,n,s,r,o,a,h,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,h,l)}set(t,e,n,s,r,o,a,h,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=h,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],h=n[6],l=n[1],u=n[4],p=n[7],d=n[2],f=n[5],m=n[8],g=s[0],y=s[3],c=s[6],E=s[1],T=s[4],_=s[7],A=s[2],R=s[5],P=s[8];return r[0]=o*g+a*E+h*A,r[3]=o*y+a*T+h*R,r[6]=o*c+a*_+h*P,r[1]=l*g+u*E+p*A,r[4]=l*y+u*T+p*R,r[7]=l*c+u*_+p*P,r[2]=d*g+f*E+m*A,r[5]=d*y+f*T+m*R,r[8]=d*c+f*_+m*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*h+s*r*l-s*o*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],l=t[7],u=t[8],p=u*o-a*l,d=a*h-u*r,f=l*r-o*h,m=e*p+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=p*g,t[1]=(s*l-u*n)*g,t[2]=(a*n-s*o)*g,t[3]=d*g,t[4]=(u*e-s*h)*g,t[5]=(s*r-a*e)*g,t[6]=f*g,t[7]=(n*h-l*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let h=Math.cos(r),l=Math.sin(r);return this.set(n*h,n*l,-n*(h*o+l*a)+o+t,-s*l,s*h,-s*(-l*o+h*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(fo.makeScale(t,e)),this}rotate(t){return this.premultiply(fo.makeRotation(-t)),this}translate(t,e){return this.premultiply(fo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fo=new Bt;function aa(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Vi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vl(){let i=Vi("canvas");return i.style.display="block",i}var Oa={};function gi(i){i in Oa||(Oa[i]=!0,console.warn(i))}function Hl(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ba=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ga=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dh(){let i={enabled:!0,workingColorSpace:Zn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Kt&&(s.r=fn(s.r),s.g=fn(s.g),s.b=fn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Kt&&(s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Sn?ki:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return gi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return gi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zn]:{primaries:t,whitePoint:n,transfer:ki,toXYZ:Ba,fromXYZ:Ga,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:n,transfer:Kt,toXYZ:Ba,fromXYZ:Ga,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),i}var qt=Dh();function fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ri,Ws=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ri===void 0&&(ri=Vi("canvas")),ri.width=t.width,ri.height=t.height;let s=ri.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ri}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fn(e[n]/255)*255):e[n]=fn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Uh=0,wi=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uh++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yo(s[o].image)):r.push(yo(s[o]))}else r=yo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function yo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ws.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Nh=0,mo=new G,De=class i extends mn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Rn,s=Rn,r=Ze,o=Fn,a=ke,h=Ke,l=i.DEFAULT_ANISOTROPY,u=Sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=us(),this.name="",this.source=new wi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(mo).x}get height(){return this.source.getSize(mo).y}get depth(){return this.source.getSize(mo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ks:t.x=t.x-Math.floor(t.x);break;case Rn:t.x=t.x<0?0:1;break;case zs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ks:t.y=t.y-Math.floor(t.y);break;case Rn:t.y=t.y<0?0:1;break;case zs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=Jo;De.DEFAULT_ANISOTROPY=1;var le=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,l=h[0],u=h[4],p=h[8],d=h[1],f=h[5],m=h[9],g=h[2],y=h[6],c=h[10];if(Math.abs(u-d)<.01&&Math.abs(p-g)<.01&&Math.abs(m-y)<.01){if(Math.abs(u+d)<.1&&Math.abs(p+g)<.1&&Math.abs(m+y)<.1&&Math.abs(l+f+c-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,_=(f+1)/2,A=(c+1)/2,R=(u+d)/4,P=(p+g)/4,B=(m+y)/4;return T>_&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=R/n,r=P/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=R/s,r=B/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=P/r,s=B/r),this.set(n,s,r,e),this}let E=Math.sqrt((y-m)*(y-m)+(p-g)*(p-g)+(d-u)*(d-u));return Math.abs(E)<.001&&(E=1),this.x=(y-m)/E,this.y=(p-g)/E,this.z=(d-u)/E,this.w=Math.acos((l+f+c-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xs=class extends mn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new De(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new wi(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends Xs{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hi=class extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qs=class extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(We.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(We.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=We.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,We):We.fromBufferAttribute(r,o),We.applyMatrix4(t.matrixWorld),this.expandByPoint(We);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gs.copy(n.boundingBox)),gs.applyMatrix4(t.matrixWorld),this.union(gs)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,We),We.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ni),ws.subVectors(this.max,Ni),oi.subVectors(t.a,Ni),ai.subVectors(t.b,Ni),li.subVectors(t.c,Ni),_n.subVectors(ai,oi),vn.subVectors(li,ai),zn.subVectors(oi,li);let e=[0,-_n.z,_n.y,0,-vn.z,vn.y,0,-zn.z,zn.y,_n.z,0,-_n.x,vn.z,0,-vn.x,zn.z,0,-zn.x,-_n.y,_n.x,0,-vn.y,vn.x,0,-zn.y,zn.x,0];return!xo(e,oi,ai,li,ws)||(e=[1,0,0,0,1,0,0,0,1],!xo(e,oi,ai,li,ws))?!1:(Ss.crossVectors(_n,vn),e=[Ss.x,Ss.y,Ss.z],xo(e,oi,ai,li,ws))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,We).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(We).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ln=[new G,new G,new G,new G,new G,new G,new G,new G],We=new G,gs=new Pn,oi=new G,ai=new G,li=new G,_n=new G,vn=new G,zn=new G,Ni=new G,ws=new G,Ss=new G,Vn=new G;function xo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vn.fromArray(i,r);let a=s.x*Math.abs(Vn.x)+s.y*Math.abs(Vn.y)+s.z*Math.abs(Vn.z),h=t.dot(Vn),l=e.dot(Vn),u=n.dot(Vn);if(Math.max(-Math.max(h,l,u),Math.min(h,l,u))>a)return!1}return!0}var Fh=new Pn,Fi=new G,bo=new G,Si=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Fh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fi.subVectors(t,this.center);let e=Fi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Fi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fi.copy(t.center).add(bo)),this.expandByPoint(Fi.copy(t.center).sub(bo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hn=new G,go=new G,_s=new G,Mn=new G,wo=new G,vs=new G,So=new G,Ys=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hn.copy(this.origin).addScaledVector(this.direction,e),hn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){go.copy(t).add(e).multiplyScalar(.5),_s.copy(e).sub(t).normalize(),Mn.copy(this.origin).sub(go);let r=t.distanceTo(e)*.5,o=-this.direction.dot(_s),a=Mn.dot(this.direction),h=-Mn.dot(_s),l=Mn.lengthSq(),u=Math.abs(1-o*o),p,d,f,m;if(u>0)if(p=o*h-a,d=o*a-h,m=r*u,p>=0)if(d>=-m)if(d<=m){let g=1/u;p*=g,d*=g,f=p*(p+o*d+2*a)+d*(o*p+d+2*h)+l}else d=r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*h)+l;else d=-r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*h)+l;else d<=-m?(p=Math.max(0,-(-o*r+a)),d=p>0?-r:Math.min(Math.max(-r,-h),r),f=-p*p+d*(d+2*h)+l):d<=m?(p=0,d=Math.min(Math.max(-r,-h),r),f=d*(d+2*h)+l):(p=Math.max(0,-(o*r+a)),d=p>0?r:Math.min(Math.max(-r,-h),r),f=-p*p+d*(d+2*h)+l);else d=o>0?-r:r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*h)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(go).addScaledVector(_s,d),f}intersectSphere(t,e){hn.subVectors(t.center,this.origin);let n=hn.dot(this.direction),s=hn.dot(hn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,h,l=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-d.z)*p,h=(t.max.z-d.z)*p):(a=(t.max.z-d.z)*p,h=(t.min.z-d.z)*p),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hn)!==null}intersectTriangle(t,e,n,s,r){wo.subVectors(e,t),vs.subVectors(n,t),So.crossVectors(wo,vs);let o=this.direction.dot(So),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mn.subVectors(this.origin,t);let h=a*this.direction.dot(vs.crossVectors(Mn,vs));if(h<0)return null;let l=a*this.direction.dot(wo.cross(Mn));if(l<0||h+l>o)return null;let u=-a*Mn.dot(So);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class i{constructor(t,e,n,s,r,o,a,h,l,u,p,d,f,m,g,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,h,l,u,p,d,f,m,g,y)}set(t,e,n,s,r,o,a,h,l,u,p,d,f,m,g,y){let c=this.elements;return c[0]=t,c[4]=e,c[8]=n,c[12]=s,c[1]=r,c[5]=o,c[9]=a,c[13]=h,c[2]=l,c[6]=u,c[10]=p,c[14]=d,c[3]=f,c[7]=m,c[11]=g,c[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/hi.setFromMatrixColumn(t,0).length(),r=1/hi.setFromMatrixColumn(t,1).length(),o=1/hi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),l=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let d=o*u,f=o*p,m=a*u,g=a*p;e[0]=h*u,e[4]=-h*p,e[8]=l,e[1]=f+m*l,e[5]=d-g*l,e[9]=-a*h,e[2]=g-d*l,e[6]=m+f*l,e[10]=o*h}else if(t.order==="YXZ"){let d=h*u,f=h*p,m=l*u,g=l*p;e[0]=d+g*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*p,e[5]=o*u,e[9]=-a,e[2]=f*a-m,e[6]=g+d*a,e[10]=o*h}else if(t.order==="ZXY"){let d=h*u,f=h*p,m=l*u,g=l*p;e[0]=d-g*a,e[4]=-o*p,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*u,e[9]=g-d*a,e[2]=-o*l,e[6]=a,e[10]=o*h}else if(t.order==="ZYX"){let d=o*u,f=o*p,m=a*u,g=a*p;e[0]=h*u,e[4]=m*l-f,e[8]=d*l+g,e[1]=h*p,e[5]=g*l+d,e[9]=f*l-m,e[2]=-l,e[6]=a*h,e[10]=o*h}else if(t.order==="YZX"){let d=o*h,f=o*l,m=a*h,g=a*l;e[0]=h*u,e[4]=g-d*p,e[8]=m*p+f,e[1]=p,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*p+m,e[10]=d-g*p}else if(t.order==="XZY"){let d=o*h,f=o*l,m=a*h,g=a*l;e[0]=h*u,e[4]=-p,e[8]=l*u,e[1]=d*p+g,e[5]=o*u,e[9]=f*p-m,e[2]=m*p-f,e[6]=a*u,e[10]=g*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Oh,t,Bh)}lookAt(t,e,n){let s=this.elements;return Ce.subVectors(t,e),Ce.lengthSq()===0&&(Ce.z=1),Ce.normalize(),Tn.crossVectors(n,Ce),Tn.lengthSq()===0&&(Math.abs(n.z)===1?Ce.x+=1e-4:Ce.z+=1e-4,Ce.normalize(),Tn.crossVectors(n,Ce)),Tn.normalize(),Ms.crossVectors(Ce,Tn),s[0]=Tn.x,s[4]=Ms.x,s[8]=Ce.x,s[1]=Tn.y,s[5]=Ms.y,s[9]=Ce.y,s[2]=Tn.z,s[6]=Ms.z,s[10]=Ce.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],h=n[8],l=n[12],u=n[1],p=n[5],d=n[9],f=n[13],m=n[2],g=n[6],y=n[10],c=n[14],E=n[3],T=n[7],_=n[11],A=n[15],R=s[0],P=s[4],B=s[8],S=s[12],w=s[1],I=s[5],k=s[9],X=s[13],Z=s[2],$=s[6],F=s[10],K=s[14],L=s[3],et=s[7],it=s[11],mt=s[15];return r[0]=o*R+a*w+h*Z+l*L,r[4]=o*P+a*I+h*$+l*et,r[8]=o*B+a*k+h*F+l*it,r[12]=o*S+a*X+h*K+l*mt,r[1]=u*R+p*w+d*Z+f*L,r[5]=u*P+p*I+d*$+f*et,r[9]=u*B+p*k+d*F+f*it,r[13]=u*S+p*X+d*K+f*mt,r[2]=m*R+g*w+y*Z+c*L,r[6]=m*P+g*I+y*$+c*et,r[10]=m*B+g*k+y*F+c*it,r[14]=m*S+g*X+y*K+c*mt,r[3]=E*R+T*w+_*Z+A*L,r[7]=E*P+T*I+_*$+A*et,r[11]=E*B+T*k+_*F+A*it,r[15]=E*S+T*X+_*K+A*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],h=t[9],l=t[13],u=t[2],p=t[6],d=t[10],f=t[14],m=t[3],g=t[7],y=t[11],c=t[15];return m*(+r*h*p-s*l*p-r*a*d+n*l*d+s*a*f-n*h*f)+g*(+e*h*f-e*l*d+r*o*d-s*o*f+s*l*u-r*h*u)+y*(+e*l*p-e*a*f-r*o*p+n*o*f+r*a*u-n*l*u)+c*(-s*a*u-e*h*p+e*a*d+s*o*p-n*o*d+n*h*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],l=t[7],u=t[8],p=t[9],d=t[10],f=t[11],m=t[12],g=t[13],y=t[14],c=t[15],E=p*y*l-g*d*l+g*h*f-a*y*f-p*h*c+a*d*c,T=m*d*l-u*y*l-m*h*f+o*y*f+u*h*c-o*d*c,_=u*g*l-m*p*l+m*a*f-o*g*f-u*a*c+o*p*c,A=m*p*h-u*g*h-m*a*d+o*g*d+u*a*y-o*p*y,R=e*E+n*T+s*_+r*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/R;return t[0]=E*P,t[1]=(g*d*r-p*y*r-g*s*f+n*y*f+p*s*c-n*d*c)*P,t[2]=(a*y*r-g*h*r+g*s*l-n*y*l-a*s*c+n*h*c)*P,t[3]=(p*h*r-a*d*r-p*s*l+n*d*l+a*s*f-n*h*f)*P,t[4]=T*P,t[5]=(u*y*r-m*d*r+m*s*f-e*y*f-u*s*c+e*d*c)*P,t[6]=(m*h*r-o*y*r-m*s*l+e*y*l+o*s*c-e*h*c)*P,t[7]=(o*d*r-u*h*r+u*s*l-e*d*l-o*s*f+e*h*f)*P,t[8]=_*P,t[9]=(m*p*r-u*g*r-m*n*f+e*g*f+u*n*c-e*p*c)*P,t[10]=(o*g*r-m*a*r+m*n*l-e*g*l-o*n*c+e*a*c)*P,t[11]=(u*a*r-o*p*r-u*n*l+e*p*l+o*n*f-e*a*f)*P,t[12]=A*P,t[13]=(u*g*s-m*p*s+m*n*d-e*g*d-u*n*y+e*p*y)*P,t[14]=(m*a*s-o*g*s-m*n*h+e*g*h+o*n*y-e*a*y)*P,t[15]=(o*p*s-u*a*s+u*n*h-e*p*h-o*n*d+e*a*d)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,h=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*h,l*h+s*a,0,l*a+s*h,u*a+n,u*h-s*o,0,l*h-s*a,u*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,h=e._w,l=r+r,u=o+o,p=a+a,d=r*l,f=r*u,m=r*p,g=o*u,y=o*p,c=a*p,E=h*l,T=h*u,_=h*p,A=n.x,R=n.y,P=n.z;return s[0]=(1-(g+c))*A,s[1]=(f+_)*A,s[2]=(m-T)*A,s[3]=0,s[4]=(f-_)*R,s[5]=(1-(d+c))*R,s[6]=(y+E)*R,s[7]=0,s[8]=(m+T)*P,s[9]=(y-E)*P,s[10]=(1-(d+g))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=hi.set(s[0],s[1],s[2]).length(),o=hi.set(s[4],s[5],s[6]).length(),a=hi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Xe.copy(this);let l=1/r,u=1/o,p=1/a;return Xe.elements[0]*=l,Xe.elements[1]*=l,Xe.elements[2]*=l,Xe.elements[4]*=u,Xe.elements[5]*=u,Xe.elements[6]*=u,Xe.elements[8]*=p,Xe.elements[9]*=p,Xe.elements[10]*=p,e.setFromRotationMatrix(Xe),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ye,h=!1){let l=this.elements,u=2*r/(e-t),p=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,g;if(h)m=r/(o-r),g=o*r/(o-r);else if(a===Ye)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===zi)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=p,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ye,h=!1){let l=this.elements,u=2/(e-t),p=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,g;if(h)m=1/(o-r),g=o/(o-r);else if(a===Ye)m=-2/(o-r),g=-(o+r)/(o-r);else if(a===zi)m=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=p,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},hi=new G,Xe=new ce,Oh=new G(0,0,0),Bh=new G(1,1,1),Tn=new G,Ms=new G,Ce=new G,ka=new ce,za=new xn,Je=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],h=s[1],l=s[5],u=s[9],p=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Wt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Wt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ka.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ka,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return za.setFromEuler(this),this.setFromQuaternion(za,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Je.DEFAULT_ORDER="XYZ";var Wi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gh=0,Va=new G,ci=new xn,cn=new ce,Ts=new G,Oi=new G,kh=new G,zh=new xn,Ha=new G(1,0,0),Wa=new G(0,1,0),Xa=new G(0,0,1),qa={type:"added"},Vh={type:"removed"},ui={type:"childadded",child:null},_o={type:"childremoved",child:null},xe=class i extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Je,n=new xn,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Bt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ci.setFromAxisAngle(t,e),this.quaternion.multiply(ci),this}rotateOnWorldAxis(t,e){return ci.setFromAxisAngle(t,e),this.quaternion.premultiply(ci),this}rotateX(t){return this.rotateOnAxis(Ha,t)}rotateY(t){return this.rotateOnAxis(Wa,t)}rotateZ(t){return this.rotateOnAxis(Xa,t)}translateOnAxis(t,e){return Va.copy(t).applyQuaternion(this.quaternion),this.position.add(Va.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ha,t)}translateY(t){return this.translateOnAxis(Wa,t)}translateZ(t){return this.translateOnAxis(Xa,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ts.copy(t):Ts.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Oi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cn.lookAt(Oi,Ts,this.up):cn.lookAt(Ts,Oi,this.up),this.quaternion.setFromRotationMatrix(cn),s&&(cn.extractRotation(s.matrixWorld),ci.setFromRotationMatrix(cn),this.quaternion.premultiply(ci.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qa),ui.child=t,this.dispatchEvent(ui),ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vh),_o.child=t,this.dispatchEvent(_o),_o.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qa),ui.child=t,this.dispatchEvent(ui),ui.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,t,kh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,zh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let l=0,u=h.length;l<u;l++){let p=h[l];r(t.shapes,p)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,l=this.material.length;h<l;h++)a.push(r(t.materials,this.material[h]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];s.animations.push(r(t.animations,h))}}if(e){let a=o(t.geometries),h=o(t.materials),l=o(t.textures),u=o(t.images),p=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let h=[];for(let l in a){let u=a[l];delete u.metadata,h.push(u)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};xe.DEFAULT_UP=new G(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qe=new G,un=new G,vo=new G,pn=new G,pi=new G,di=new G,Ya=new G,Mo=new G,To=new G,Eo=new G,Ao=new le,Co=new le,Ro=new le,Cn=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qe.subVectors(t,e),s.cross(qe);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qe.subVectors(s,e),un.subVectors(n,e),vo.subVectors(t,e);let o=qe.dot(qe),a=qe.dot(un),h=qe.dot(vo),l=un.dot(un),u=un.dot(vo),p=o*l-a*a;if(p===0)return r.set(0,0,0),null;let d=1/p,f=(l*h-a*u)*d,m=(o*u-a*h)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,pn)===null?!1:pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getInterpolation(t,e,n,s,r,o,a,h){return this.getBarycoord(t,e,n,s,pn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,pn.x),h.addScaledVector(o,pn.y),h.addScaledVector(a,pn.z),h)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ao.setScalar(0),Co.setScalar(0),Ro.setScalar(0),Ao.fromBufferAttribute(t,e),Co.fromBufferAttribute(t,n),Ro.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ao,r.x),o.addScaledVector(Co,r.y),o.addScaledVector(Ro,r.z),o}static isFrontFacing(t,e,n,s){return qe.subVectors(n,e),un.subVectors(t,e),qe.cross(un).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qe.subVectors(this.c,this.b),un.subVectors(this.a,this.b),qe.cross(un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;pi.subVectors(s,n),di.subVectors(r,n),Mo.subVectors(t,n);let h=pi.dot(Mo),l=di.dot(Mo);if(h<=0&&l<=0)return e.copy(n);To.subVectors(t,s);let u=pi.dot(To),p=di.dot(To);if(u>=0&&p<=u)return e.copy(s);let d=h*p-u*l;if(d<=0&&h>=0&&u<=0)return o=h/(h-u),e.copy(n).addScaledVector(pi,o);Eo.subVectors(t,r);let f=pi.dot(Eo),m=di.dot(Eo);if(m>=0&&f<=m)return e.copy(r);let g=f*l-h*m;if(g<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(di,a);let y=u*m-f*p;if(y<=0&&p-u>=0&&f-m>=0)return Ya.subVectors(r,s),a=(p-u)/(p-u+(f-m)),e.copy(s).addScaledVector(Ya,a);let c=1/(y+g+d);return o=g*c,a=d*c,e.copy(n).addScaledVector(pi,o).addScaledVector(di,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},Es={h:0,s:0,l:0};function Io(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=qt.workingColorSpace){if(t=Lh(t,1),e=Wt(e,0,1),n=Wt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Io(o,r,t+1/3),this.g=Io(o,r,t),this.b=Io(o,r,t-1/3)}return qt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=Wl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fn(t.r),this.g=fn(t.g),this.b=fn(t.b),this}copyLinearToSRGB(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return qt.workingToColorSpace(me.copy(this),t),Math.round(Wt(me.r*255,0,255))*65536+Math.round(Wt(me.g*255,0,255))*256+Math.round(Wt(me.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.workingToColorSpace(me.copy(this),e);let n=me.r,s=me.g,r=me.b,o=Math.max(n,s,r),a=Math.min(n,s,r),h,l,u=(a+o)/2;if(a===o)h=0,l=0;else{let p=o-a;switch(l=u<=.5?p/(o+a):p/(2-o-a),o){case n:h=(s-r)/p+(s<r?6:0);break;case s:h=(r-n)/p+2;break;case r:h=(n-s)/p+4;break}h/=6}return t.h=h,t.s=l,t.l=u,t}getRGB(t,e=qt.workingColorSpace){return qt.workingToColorSpace(me.copy(this),e),t.r=me.r,t.g=me.g,t.b=me.b,t}getStyle(t=Ie){qt.workingToColorSpace(me.copy(this),t);let e=me.r,n=me.g,s=me.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(En),this.setHSL(En.h+t,En.s+e,En.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(En),t.getHSL(Es);let n=uo(En.h,Es.h,e),s=uo(En.s,Es.s,e),r=uo(En.l,Es.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},me=new zt;zt.NAMES=Wl;var Hh=0,Ln=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=us(),this.name="",this.type="Material",this.blending=qn,this.side=yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bs,this.blendDst=Gs,this.blendEquation=In,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Yn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xn,this.stencilZFail=Xn,this.stencilZPass=Xn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qn&&(n.blending=this.blending),this.side!==yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Bs&&(n.blendSrc=this.blendSrc),this.blendDst!==Gs&&(n.blendDst=this.blendDst),this.blendEquation!==In&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let h=r[a];delete h.metadata,o.push(h)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Xi=class extends Ln{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=Zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ue=new G,As=new Jt,Wh=0,Pe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Go,this.updateRanges=[],this.gpuType=sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)As.fromBufferAttribute(this,e),As.applyMatrix3(t),this.setXY(e,As.x,As.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix3(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix4(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyNormalMatrix(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.transformDirection(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),s=_e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),s=_e(s,this.array),r=_e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Go&&(t.usage=this.usage),t}};var qi=class extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Yi=class extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Le=class extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xh=0,Be=new ce,Po=new xe,fi=new G,Re=new Pn,Bi=new Pn,fe=new G,bn=class i extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(aa(t)?Yi:qi)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Be.makeRotationFromQuaternion(t),this.applyMatrix4(Be),this}rotateX(t){return Be.makeRotationX(t),this.applyMatrix4(Be),this}rotateY(t){return Be.makeRotationY(t),this.applyMatrix4(Be),this}rotateZ(t){return Be.makeRotationZ(t),this.applyMatrix4(Be),this}translate(t,e,n){return Be.makeTranslation(t,e,n),this.applyMatrix4(Be),this}scale(t,e,n){return Be.makeScale(t,e,n),this.applyMatrix4(Be),this}lookAt(t){return Po.lookAt(t),Po.updateMatrix(),this.applyMatrix4(Po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fi).negate(),this.translate(fi.x,fi.y,fi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Re.setFromBufferAttribute(r),this.morphTargetsRelative?(fe.addVectors(this.boundingBox.min,Re.min),this.boundingBox.expandByPoint(fe),fe.addVectors(this.boundingBox.max,Re.max),this.boundingBox.expandByPoint(fe)):(this.boundingBox.expandByPoint(Re.min),this.boundingBox.expandByPoint(Re.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Re.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Bi.setFromBufferAttribute(a),this.morphTargetsRelative?(fe.addVectors(Re.min,Bi.min),Re.expandByPoint(fe),fe.addVectors(Re.max,Bi.max),Re.expandByPoint(fe)):(Re.expandByPoint(Bi.min),Re.expandByPoint(Bi.max))}Re.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)fe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(fe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],h=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)fe.fromBufferAttribute(a,l),h&&(fi.fromBufferAttribute(t,l),fe.add(fi)),s=Math.max(s,n.distanceToSquared(fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],h=[];for(let B=0;B<n.count;B++)a[B]=new G,h[B]=new G;let l=new G,u=new G,p=new G,d=new Jt,f=new Jt,m=new Jt,g=new G,y=new G;function c(B,S,w){l.fromBufferAttribute(n,B),u.fromBufferAttribute(n,S),p.fromBufferAttribute(n,w),d.fromBufferAttribute(r,B),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,w),u.sub(l),p.sub(l),f.sub(d),m.sub(d);let I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(g.copy(u).multiplyScalar(m.y).addScaledVector(p,-f.y).multiplyScalar(I),y.copy(p).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(I),a[B].add(g),a[S].add(g),a[w].add(g),h[B].add(y),h[S].add(y),h[w].add(y))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let B=0,S=E.length;B<S;++B){let w=E[B],I=w.start,k=w.count;for(let X=I,Z=I+k;X<Z;X+=3)c(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let T=new G,_=new G,A=new G,R=new G;function P(B){A.fromBufferAttribute(s,B),R.copy(A);let S=a[B];T.copy(S),T.sub(A.multiplyScalar(A.dot(S))).normalize(),_.crossVectors(R,S);let I=_.dot(h[B])<0?-1:1;o.setXYZW(B,T.x,T.y,T.z,I)}for(let B=0,S=E.length;B<S;++B){let w=E[B],I=w.start,k=w.count;for(let X=I,Z=I+k;X<Z;X+=3)P(t.getX(X+0)),P(t.getX(X+1)),P(t.getX(X+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,a=new G,h=new G,l=new G,u=new G,p=new G;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),g=t.getX(d+1),y=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,y),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),a.fromBufferAttribute(n,m),h.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),a.add(u),h.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,h.x,h.y,h.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)fe.fromBufferAttribute(t,e),fe.normalize(),t.setXYZ(e,fe.x,fe.y,fe.z)}toNonIndexed(){function t(a,h){let l=a.array,u=a.itemSize,p=a.normalized,d=new l.constructor(h.length*u),f=0,m=0;for(let g=0,y=h.length;g<y;g++){a.isInterleavedBufferAttribute?f=h[g]*a.data.stride+a.offset:f=h[g]*u;for(let c=0;c<u;c++)d[m++]=l[f++]}return new Pe(d,u,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let h=s[a],l=t(h,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let h=[],l=r[a];for(let u=0,p=l.length;u<p;u++){let d=l[u],f=t(d,n);h.push(f)}e.morphAttributes[a]=h}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(t[l]=h[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let l=n[h];t.data.attributes[h]=l.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],u=[];for(let p=0,d=l.length;p<d;p++){let f=l[p];u.push(f.toJSON(t.data))}u.length>0&&(s[h]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],p=r[l];for(let d=0,f=p.length;d<f;d++)u.push(p[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Za=new ce,Hn=new Ys,Cs=new Si,Ja=new G,Rs=new G,Is=new G,Ps=new G,Lo=new G,Ls=new G,$a=new G,Ds=new G,Me=class extends xe{constructor(t=new bn,e=new Xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ls.set(0,0,0);for(let h=0,l=r.length;h<l;h++){let u=a[h],p=r[h];u!==0&&(Lo.fromBufferAttribute(p,t),o?Ls.addScaledVector(Lo,u):Ls.addScaledVector(Lo.sub(e),u))}e.add(Ls)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(r),Hn.copy(t.ray).recast(t.near),!(Cs.containsPoint(Hn.origin)===!1&&(Hn.intersectSphere(Cs,Ja)===null||Hn.origin.distanceToSquared(Ja)>(t.far-t.near)**2))&&(Za.copy(r).invert(),Hn.copy(t.ray).applyMatrix4(Za),!(n.boundingBox!==null&&Hn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hn)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){let y=d[m],c=o[y.materialIndex],E=Math.max(y.start,f.start),T=Math.min(a.count,Math.min(y.start+y.count,f.start+f.count));for(let _=E,A=T;_<A;_+=3){let R=a.getX(_),P=a.getX(_+1),B=a.getX(_+2);s=Us(this,c,t,n,l,u,p,R,P,B),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let y=m,c=g;y<c;y+=3){let E=a.getX(y),T=a.getX(y+1),_=a.getX(y+2);s=Us(this,o,t,n,l,u,p,E,T,_),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){let y=d[m],c=o[y.materialIndex],E=Math.max(y.start,f.start),T=Math.min(h.count,Math.min(y.start+y.count,f.start+f.count));for(let _=E,A=T;_<A;_+=3){let R=_,P=_+1,B=_+2;s=Us(this,c,t,n,l,u,p,R,P,B),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(h.count,f.start+f.count);for(let y=m,c=g;y<c;y+=3){let E=y,T=y+1,_=y+2;s=Us(this,o,t,n,l,u,p,E,T,_),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};function qh(i,t,e,n,s,r,o,a){let h;if(t.side===we?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,t.side===yn,a),h===null)return null;Ds.copy(a),Ds.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ds);return l<e.near||l>e.far?null:{distance:l,point:Ds.clone(),object:i}}function Us(i,t,e,n,s,r,o,a,h,l){i.getVertexPosition(a,Rs),i.getVertexPosition(h,Is),i.getVertexPosition(l,Ps);let u=qh(i,t,e,n,Rs,Is,Ps,$a);if(u){let p=new G;Cn.getBarycoord($a,Rs,Is,Ps,p),s&&(u.uv=Cn.getInterpolatedAttribute(s,a,h,l,p,new Jt)),r&&(u.uv1=Cn.getInterpolatedAttribute(r,a,h,l,p,new Jt)),o&&(u.normal=Cn.getInterpolatedAttribute(o,a,h,l,p,new G),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:h,c:l,normal:new G,materialIndex:0};Cn.getNormal(Rs,Is,Ps,d.normal),u.face=d,u.barycoord=p}return u}var Dn=class i extends bn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],l=[],u=[],p=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(u,3)),this.setAttribute("uv",new Le(p,2));function m(g,y,c,E,T,_,A,R,P,B,S){let w=_/P,I=A/B,k=_/2,X=A/2,Z=R/2,$=P+1,F=B+1,K=0,L=0,et=new G;for(let it=0;it<F;it++){let mt=it*I-X;for(let Ct=0;Ct<$;Ct++){let Nt=Ct*w-k;et[g]=Nt*E,et[y]=mt*T,et[c]=Z,l.push(et.x,et.y,et.z),et[g]=0,et[y]=0,et[c]=R>0?1:-1,u.push(et.x,et.y,et.z),p.push(Ct/P),p.push(1-it/B),K+=1}}for(let it=0;it<B;it++)for(let mt=0;mt<P;mt++){let Ct=d+mt+$*it,Nt=d+mt+$*(it+1),Xt=d+(mt+1)+$*(it+1),Tt=d+(mt+1)+$*it;h.push(Ct,Nt,Tt),h.push(Nt,Xt,Tt),L+=6}a.addGroup(f,L,S),f+=L,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function jn(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function be(i){let t={};for(let e=0;e<i.length;e++){let n=jn(i[e]);for(let s in n)t[s]=n[s]}return t}function Yh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function la(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}var Xl={clone:jn,merge:be},Zh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends Ln{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zh,this.fragmentShader=Jh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=jn(t.uniforms),this.uniformsGroups=Yh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Zi=class extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Ye,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},An=new G,Ka=new Jt,Qa=new Jt,ve=class extends Zi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Hs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){An.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(An.x,An.y).multiplyScalar(-t/An.z),An.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(An.x,An.y).multiplyScalar(-t/An.z)}getViewSize(t,e){return this.getViewBounds(t,Ka,Qa),e.subVectors(Qa,Ka)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(co*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/h,e-=o.offsetY*n/l,s*=o.width/h,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},yi=-90,mi=1,Zs=class extends xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ve(yi,mi,t,e);s.layers=this.layers,this.add(s);let r=new ve(yi,mi,t,e);r.layers=this.layers,this.add(r);let o=new ve(yi,mi,t,e);o.layers=this.layers,this.add(o);let a=new ve(yi,mi,t,e);a.layers=this.layers,this.add(a);let h=new ve(yi,mi,t,e);h.layers=this.layers,this.add(h);let l=new ve(yi,mi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,h]=e;for(let l of e)this.remove(l);if(t===Ye)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===zi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,h,l,u]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,h),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(p,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ji=class extends De{constructor(t=[],e=Kn,n,s,r,o,a,h,l,u){super(t,e,n,s,r,o,a,h,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Js=class extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ji(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dn(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:jn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:we,blending:gn});r.uniforms.tEquirect.value=e;let o=new Me(s,r),a=e.minFilter;return e.minFilter===Fn&&(e.minFilter=Ze),new Zs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},dn=class extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},$h={type:"move"},_i=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,h=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let y=e.getJointPose(g,n),c=this._getHandJoint(l,g);y!==null&&(c.matrix.fromArray(y.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=y.radius),c.visible=y!==null}let u=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],d=u.position.distanceTo(p.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($h)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var $i=class extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Je,this.environmentIntensity=1,this.environmentRotation=new Je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Do=new G,Kh=new G,Qh=new Bt,je=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Do.subVectors(n,e).cross(Kh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Do),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Qh.getNormalMatrix(t),s=this.coplanarPoint(Do).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wn=new Si,jh=new Jt(.5,.5),Ns=new G,vi=class{constructor(t=new je,e=new je,n=new je,s=new je,r=new je,o=new je){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ye,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],h=r[2],l=r[3],u=r[4],p=r[5],d=r[6],f=r[7],m=r[8],g=r[9],y=r[10],c=r[11],E=r[12],T=r[13],_=r[14],A=r[15];if(s[0].setComponents(l-o,f-u,c-m,A-E).normalize(),s[1].setComponents(l+o,f+u,c+m,A+E).normalize(),s[2].setComponents(l+a,f+p,c+g,A+T).normalize(),s[3].setComponents(l-a,f-p,c-g,A-T).normalize(),n)s[4].setComponents(h,d,y,_).normalize(),s[5].setComponents(l-h,f-d,c-y,A-_).normalize();else if(s[4].setComponents(l-h,f-d,c-y,A-_).normalize(),e===Ye)s[5].setComponents(l+h,f+d,c+y,A+_).normalize();else if(e===zi)s[5].setComponents(h,d,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wn)}intersectsSprite(t){Wn.center.set(0,0,0);let e=jh.distanceTo(t.center);return Wn.radius=.7071067811865476+e,Wn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ns.x=s.normal.x>0?t.max.x:t.min.x,Ns.y=s.normal.y>0?t.max.y:t.min.y,Ns.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ns)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ki=class extends De{constructor(t,e,n=On,s,r,o,a=Ge,h=Ge,l,u=bi,p=1){if(u!==bi&&u!==Ci)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:p};super(d,s,r,o,a,h,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Qi=class extends De{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ji=class i extends bn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),h=Math.floor(s),l=a+1,u=h+1,p=t/a,d=e/h,f=[],m=[],g=[],y=[];for(let c=0;c<u;c++){let E=c*d-o;for(let T=0;T<l;T++){let _=T*p-r;m.push(_,-E,0),g.push(0,0,1),y.push(T/a),y.push(1-c/h)}}for(let c=0;c<h;c++)for(let E=0;E<a;E++){let T=E+l*c,_=E+l*(c+1),A=E+1+l*(c+1),R=E+1+l*c;f.push(T,_,R),f.push(_,A,R)}this.setIndex(f),this.setAttribute("position",new Le(m,3)),this.setAttribute("normal",new Le(g,3)),this.setAttribute("uv",new Le(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ts=class i extends bn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(o+a,Math.PI),l=0,u=[],p=new G,d=new G,f=[],m=[],g=[],y=[];for(let c=0;c<=n;c++){let E=[],T=c/n,_=0;c===0&&o===0?_=.5/e:c===n&&h===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){let R=A/e;p.x=-t*Math.cos(s+R*r)*Math.sin(o+T*a),p.y=t*Math.cos(o+T*a),p.z=t*Math.sin(s+R*r)*Math.sin(o+T*a),m.push(p.x,p.y,p.z),d.copy(p).normalize(),g.push(d.x,d.y,d.z),y.push(R+_,1-T),E.push(l++)}u.push(E)}for(let c=0;c<n;c++)for(let E=0;E<e;E++){let T=u[c][E+1],_=u[c][E],A=u[c+1][E],R=u[c+1][E+1];(c!==0||o>0)&&f.push(T,_,R),(c!==n-1||h<Math.PI)&&f.push(_,A,R)}this.setIndex(f),this.setAttribute("position",new Le(m,3)),this.setAttribute("normal",new Le(g,3)),this.setAttribute("uv",new Le(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var es=class extends Ln{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sa,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var $s=class extends Ln{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ll,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ks=class extends Ln{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function tc(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Jn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qs=class extends Jn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:No,endingEnd:No}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],h=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fo:r=t,a=2*e-n;break;case Oo:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Fo:o=t,h=2*n-e;break;case Oo:o=1,h=n+s[1]-s[0];break;default:o=t-1,h=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(h-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,l=h-a,u=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),g=m*m,y=g*m,c=-d*y+2*d*g-d*m,E=(1+d)*y+(-1.5-2*d)*g+(-.5+d)*m+1,T=(-1-f)*y+(1.5+f)*g+.5*m,_=f*y-f*g;for(let A=0;A!==a;++A)r[A]=c*o[u+A]+E*o[l+A]+T*o[h+A]+_*o[p+A];return r}},js=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,l=h-a,u=(n-e)/(s-e),p=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*p+o[h+d]*u;return r}},tr=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ue=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fs(e,this.TimeBufferType),this.values=Fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fs(t.times,Array),values:Fs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new tr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new js(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qs(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Gi:e=this.InterpolantFactoryMethodDiscrete;break;case Vs:e=this.InterpolantFactoryMethodLinear;break;case Os:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gi;case this.InterpolantFactoryMethodLinear:return Vs;case this.InterpolantFactoryMethodSmooth:return Os}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,h),t=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,h,o),t=!1;break}o=h}if(s!==void 0&&tc(s))for(let a=0,h=s.length;a!==h;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Os,r=t.length-1,o=1;for(let a=1;a<r;++a){let h=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)h=!0;else{let p=a*n,d=p-n,f=p+n;for(let m=0;m!==n;++m){let g=e[p+m];if(g!==e[d+m]||g!==e[f+m]){h=!0;break}}}if(h){if(a!==o){t[o]=t[a];let p=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[p+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,h=o*n,l=0;l!==n;++l)e[h+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ue.prototype.ValueTypeName="";Ue.prototype.TimeBufferType=Float32Array;Ue.prototype.ValueBufferType=Float32Array;Ue.prototype.DefaultInterpolation=Vs;var Un=class extends Ue{constructor(t,e,n){super(t,e,n)}};Un.prototype.ValueTypeName="bool";Un.prototype.ValueBufferType=Array;Un.prototype.DefaultInterpolation=Gi;Un.prototype.InterpolantFactoryMethodLinear=void 0;Un.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends Ue{constructor(t,e,n,s){super(t,e,n,s)}};er.prototype.ValueTypeName="color";var nr=class extends Ue{constructor(t,e,n,s){super(t,e,n,s)}};nr.prototype.ValueTypeName="number";var ir=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)xn.slerpFlat(r,0,o,l-a,o,l,h);return r}},ns=class extends Ue{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ir(this.times,this.values,this.getValueSize(),t)}};ns.prototype.ValueTypeName="quaternion";ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Nn=class extends Ue{constructor(t,e,n){super(t,e,n)}};Nn.prototype.ValueTypeName="string";Nn.prototype.ValueBufferType=Array;Nn.prototype.DefaultInterpolation=Gi;Nn.prototype.InterpolantFactoryMethodLinear=void 0;Nn.prototype.InterpolantFactoryMethodSmooth=void 0;var sr=class extends Ue{constructor(t,e,n,s){super(t,e,n,s)}};sr.prototype.ValueTypeName="vector";var rr=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,h,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return h?h(u):u},this.setURLModifier=function(u){return h=u,this},this.addHandler=function(u,p){return l.push(u,p),this},this.removeHandler=function(u){let p=l.indexOf(u);return p!==-1&&l.splice(p,2),this},this.getHandler=function(u){for(let p=0,d=l.length;p<d;p+=2){let f=l[p],m=l[p+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ql=new rr,or=class{constructor(t){this.manager=t!==void 0?t:ql,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};or.DEFAULT_MATERIAL_NAME="__DEFAULT";var is=class extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ss=class extends is{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Uo=new ce,ja=new G,tl=new G,ko=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=Ke,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vi,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ja.setFromMatrixPosition(t.matrixWorld),e.position.copy(ja),tl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tl),e.updateMatrixWorld(),Uo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Uo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var $n=class extends Zi{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,h=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zo=class extends ko{constructor(){super(new $n(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mi=class extends is{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new zo}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ar=class extends ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ha="\\[\\]\\.:\\/",ec=new RegExp("["+ha+"]","g"),ca="[^"+ha+"]",nc="[^"+ha.replace("\\.","")+"]",ic=/((?:WC+[\/:])*)/.source.replace("WC",ca),sc=/(WCOD+)?/.source.replace("WCOD",nc),rc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ca),oc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ca),ac=new RegExp("^"+ic+sc+rc+oc+"$"),lc=["material","materials","bones","map"],Vo=class{constructor(t,e,n){let s=n||ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ec,"")}static parseTrackName(t){let e=ac.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lc.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let h=n(a.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ie.Composite=Vo;ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ie.prototype.GetterByBindingType=[ie.prototype._getValue_direct,ie.prototype._getValue_array,ie.prototype._getValue_arrayElement,ie.prototype._getValue_toArray];ie.prototype.SetterByBindingTypeAndVersioning=[[ie.prototype._setValue_direct,ie.prototype._setValue_direct_setNeedsUpdate,ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_array,ie.prototype._setValue_array_setNeedsUpdate,ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_arrayElement,ie.prototype._setValue_arrayElement_setNeedsUpdate,ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_fromArray,ie.prototype._setValue_fromArray_setNeedsUpdate,ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qf=new Float32Array(1);function ua(i,t,e,n){let s=hc(n);switch(e){case ta:return i*t;case na:return i*t/s.components*s.byteLength;case Sr:return i*t/s.components*s.byteLength;case ia:return i*t*2/s.components*s.byteLength;case _r:return i*t*2/s.components*s.byteLength;case ea:return i*t*3/s.components*s.byteLength;case ke:return i*t*4/s.components*s.byteLength;case vr:return i*t*4/s.components*s.byteLength;case as:case ls:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hs:case cs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tr:case Ar:return Math.max(i,16)*Math.max(t,8)/4;case Mr:case Er:return Math.max(i,8)*Math.max(t,8)/2;case Cr:case Rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Dr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ur:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Nr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Or:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Br:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Gr:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case kr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Vr:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Hr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wr:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xr:case qr:case Yr:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zr:case Jr:return Math.ceil(i/4)*Math.ceil(t/4)*8;case $r:case Kr:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hc(i){switch(i){case Ke:case $o:return{byteLength:1,components:1};case Ti:case Ko:case Ei:return{byteLength:2,components:1};case gr:case wr:return{byteLength:2,components:4};case On:case br:case sn:return{byteLength:4,components:1};case Qo:case jo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function mh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function uc(i){let t=new WeakMap;function e(a,h){let l=a.array,u=a.usage,p=l.byteLength,d=i.createBuffer();i.bindBuffer(h,d),i.bufferData(h,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,h,l){let u=h.array,p=h.updateRanges;if(i.bindBuffer(l,a),p.length===0)i.bufferSubData(l,0,u);else{p.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<p.length;f++){let m=p[d],g=p[f];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++d,p[d]=g)}p.length=d+1;for(let f=0,m=p.length;f<m;f++){let g=p[f];i.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=t.get(a);h&&(i.deleteBuffer(h.buffer),t.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,h));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,h),l.version=a.version}}return{get:s,remove:r,update:o}}var pc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dc=`#ifdef USE_ALPHAHASH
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
#endif`,fc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bc=`#ifdef USE_AOMAP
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
#endif`,gc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wc=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Sc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_c=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tc=`#ifdef USE_IRIDESCENCE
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
#endif`,Ec=`#ifdef USE_BUMPMAP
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
#endif`,Ac=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ic=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Uc=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Nc=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Fc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Oc=`vec3 transformedNormal = objectNormal;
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
#endif`,Bc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wc=`#ifdef USE_ENVMAP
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
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Xc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qc=`#ifdef USE_ENVMAP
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
#endif`,Yc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zc=`#ifdef USE_ENVMAP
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
#endif`,Jc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$c=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jc=`#ifdef USE_GRADIENTMAP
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
}`,tu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,iu=`uniform bool receiveShadow;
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
#endif`,su=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,ru=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ou=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,au=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,cu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,uu=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif`,pu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,du=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Su=`#if defined( USE_POINTS_UV )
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
#endif`,_u=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Eu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Au=`#ifdef USE_MORPHTARGETS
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
#endif`,Cu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ru=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Iu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Du=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Uu=`#ifdef USE_NORMALMAP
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
#endif`,Nu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ou=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ku=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,zu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yu=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Zu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ju=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$u=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Ku=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qu=`#ifdef USE_SKINNING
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
#endif`,ju=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tp=`#ifdef USE_SKINNING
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
#endif`,ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rp=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,op=`#ifdef USE_TRANSMISSION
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pp=`uniform sampler2D t2D;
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`#include <common>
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
}`,bp=`#if DEPTH_PACKING == 3200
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
}`,gp=`#define DISTANCE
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
}`,wp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_p=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vp=`uniform float scale;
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
}`,Mp=`uniform vec3 diffuse;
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
}`,Tp=`#include <common>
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Ap=`#define LAMBERT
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
}`,Cp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Rp=`#define MATCAP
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
}`,Ip=`#define MATCAP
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
}`,Pp=`#define NORMAL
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
}`,Lp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Dp=`#define PHONG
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
}`,Up=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Np=`#define STANDARD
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
}`,Fp=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Op=`#define TOON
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
}`,Bp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Gp=`uniform float size;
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
}`,kp=`uniform vec3 diffuse;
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
}`,zp=`#include <common>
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
}`,Vp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Hp=`uniform float rotation;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:pc,alphahash_pars_fragment:dc,alphamap_fragment:fc,alphamap_pars_fragment:yc,alphatest_fragment:mc,alphatest_pars_fragment:xc,aomap_fragment:bc,aomap_pars_fragment:gc,batching_pars_vertex:wc,batching_vertex:Sc,begin_vertex:_c,beginnormal_vertex:vc,bsdfs:Mc,iridescence_fragment:Tc,bumpmap_pars_fragment:Ec,clipping_planes_fragment:Ac,clipping_planes_pars_fragment:Cc,clipping_planes_pars_vertex:Rc,clipping_planes_vertex:Ic,color_fragment:Pc,color_pars_fragment:Lc,color_pars_vertex:Dc,color_vertex:Uc,common:Nc,cube_uv_reflection_fragment:Fc,defaultnormal_vertex:Oc,displacementmap_pars_vertex:Bc,displacementmap_vertex:Gc,emissivemap_fragment:kc,emissivemap_pars_fragment:zc,colorspace_fragment:Vc,colorspace_pars_fragment:Hc,envmap_fragment:Wc,envmap_common_pars_fragment:Xc,envmap_pars_fragment:qc,envmap_pars_vertex:Yc,envmap_physical_pars_fragment:su,envmap_vertex:Zc,fog_vertex:Jc,fog_pars_vertex:$c,fog_fragment:Kc,fog_pars_fragment:Qc,gradientmap_pars_fragment:jc,lightmap_pars_fragment:tu,lights_lambert_fragment:eu,lights_lambert_pars_fragment:nu,lights_pars_begin:iu,lights_toon_fragment:ru,lights_toon_pars_fragment:ou,lights_phong_fragment:au,lights_phong_pars_fragment:lu,lights_physical_fragment:hu,lights_physical_pars_fragment:cu,lights_fragment_begin:uu,lights_fragment_maps:pu,lights_fragment_end:du,logdepthbuf_fragment:fu,logdepthbuf_pars_fragment:yu,logdepthbuf_pars_vertex:mu,logdepthbuf_vertex:xu,map_fragment:bu,map_pars_fragment:gu,map_particle_fragment:wu,map_particle_pars_fragment:Su,metalnessmap_fragment:_u,metalnessmap_pars_fragment:vu,morphinstance_vertex:Mu,morphcolor_vertex:Tu,morphnormal_vertex:Eu,morphtarget_pars_vertex:Au,morphtarget_vertex:Cu,normal_fragment_begin:Ru,normal_fragment_maps:Iu,normal_pars_fragment:Pu,normal_pars_vertex:Lu,normal_vertex:Du,normalmap_pars_fragment:Uu,clearcoat_normal_fragment_begin:Nu,clearcoat_normal_fragment_maps:Fu,clearcoat_pars_fragment:Ou,iridescence_pars_fragment:Bu,opaque_fragment:Gu,packing:ku,premultiplied_alpha_fragment:zu,project_vertex:Vu,dithering_fragment:Hu,dithering_pars_fragment:Wu,roughnessmap_fragment:Xu,roughnessmap_pars_fragment:qu,shadowmap_pars_fragment:Yu,shadowmap_pars_vertex:Zu,shadowmap_vertex:Ju,shadowmask_pars_fragment:$u,skinbase_vertex:Ku,skinning_pars_vertex:Qu,skinning_vertex:ju,skinnormal_vertex:tp,specularmap_fragment:ep,specularmap_pars_fragment:np,tonemapping_fragment:ip,tonemapping_pars_fragment:sp,transmission_fragment:rp,transmission_pars_fragment:op,uv_pars_fragment:ap,uv_pars_vertex:lp,uv_vertex:hp,worldpos_vertex:cp,background_vert:up,background_frag:pp,backgroundCube_vert:dp,backgroundCube_frag:fp,cube_vert:yp,cube_frag:mp,depth_vert:xp,depth_frag:bp,distanceRGBA_vert:gp,distanceRGBA_frag:wp,equirect_vert:Sp,equirect_frag:_p,linedashed_vert:vp,linedashed_frag:Mp,meshbasic_vert:Tp,meshbasic_frag:Ep,meshlambert_vert:Ap,meshlambert_frag:Cp,meshmatcap_vert:Rp,meshmatcap_frag:Ip,meshnormal_vert:Pp,meshnormal_frag:Lp,meshphong_vert:Dp,meshphong_frag:Up,meshphysical_vert:Np,meshphysical_frag:Fp,meshtoon_vert:Op,meshtoon_frag:Bp,points_vert:Gp,points_frag:kp,shadow_vert:zp,shadow_frag:Vp,sprite_vert:Hp,sprite_frag:Wp},pt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},rn={basic:{uniforms:be([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:be([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new zt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:be([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:be([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:be([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new zt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:be([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:be([pt.points,pt.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:be([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:be([pt.common,pt.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:be([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:be([pt.sprite,pt.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:be([pt.common,pt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:be([pt.lights,pt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};rn.physical={uniforms:be([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var Qr={r:0,b:0,g:0},ti=new Je,Xp=new ce;function qp(i,t,e,n,s,r,o){let a=new zt(0),h=r===!0?0:1,l,u,p=null,d=0,f=null;function m(T){let _=T.isScene===!0?T.background:null;return _&&_.isTexture&&(_=(T.backgroundBlurriness>0?e:t).get(_)),_}function g(T){let _=!1,A=m(T);A===null?c(a,h):A&&A.isColor&&(c(A,1),_=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(T,_){let A=m(_);A&&(A.isCubeTexture||A.mapping===rs)?(u===void 0&&(u=new Me(new Dn(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:jn(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:we,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,P,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ti.copy(_.backgroundRotation),ti.x*=-1,ti.y*=-1,ti.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Xp.makeRotationFromEuler(ti)),u.material.toneMapped=qt.getTransfer(A.colorSpace)!==Kt,(p!==A||d!==A.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,p=A,d=A.version,f=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Me(new ji(2,2),new $e({name:"BackgroundMaterial",uniforms:jn(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=qt.getTransfer(A.colorSpace)!==Kt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(p!==A||d!==A.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,p=A,d=A.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function c(T,_){T.getRGB(Qr,la(i)),n.buffers.color.setClear(Qr.r,Qr.g,Qr.b,_,o)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,_=1){a.set(T),h=_,c(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(T){h=T,c(a,h)},render:g,addToRenderList:y,dispose:E}}function Yp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(w,I,k,X,Z){let $=!1,F=p(X,k,I);r!==F&&(r=F,l(r.object)),$=f(w,X,k,Z),$&&m(w,X,k,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,_(w,I,k,X),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function h(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function p(w,I,k){let X=k.wireframe===!0,Z=n[w.id];Z===void 0&&(Z={},n[w.id]=Z);let $=Z[I.id];$===void 0&&($={},Z[I.id]=$);let F=$[X];return F===void 0&&(F=d(h()),$[X]=F),F}function d(w){let I=[],k=[],X=[];for(let Z=0;Z<e;Z++)I[Z]=0,k[Z]=0,X[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:X,object:w,attributes:{},index:null}}function f(w,I,k,X){let Z=r.attributes,$=I.attributes,F=0,K=k.getAttributes();for(let L in K)if(K[L].location>=0){let it=Z[L],mt=$[L];if(mt===void 0&&(L==="instanceMatrix"&&w.instanceMatrix&&(mt=w.instanceMatrix),L==="instanceColor"&&w.instanceColor&&(mt=w.instanceColor)),it===void 0||it.attribute!==mt||mt&&it.data!==mt.data)return!0;F++}return r.attributesNum!==F||r.index!==X}function m(w,I,k,X){let Z={},$=I.attributes,F=0,K=k.getAttributes();for(let L in K)if(K[L].location>=0){let it=$[L];it===void 0&&(L==="instanceMatrix"&&w.instanceMatrix&&(it=w.instanceMatrix),L==="instanceColor"&&w.instanceColor&&(it=w.instanceColor));let mt={};mt.attribute=it,it&&it.data&&(mt.data=it.data),Z[L]=mt,F++}r.attributes=Z,r.attributesNum=F,r.index=X}function g(){let w=r.newAttributes;for(let I=0,k=w.length;I<k;I++)w[I]=0}function y(w){c(w,0)}function c(w,I){let k=r.newAttributes,X=r.enabledAttributes,Z=r.attributeDivisors;k[w]=1,X[w]===0&&(i.enableVertexAttribArray(w),X[w]=1),Z[w]!==I&&(i.vertexAttribDivisor(w,I),Z[w]=I)}function E(){let w=r.newAttributes,I=r.enabledAttributes;for(let k=0,X=I.length;k<X;k++)I[k]!==w[k]&&(i.disableVertexAttribArray(k),I[k]=0)}function T(w,I,k,X,Z,$,F){F===!0?i.vertexAttribIPointer(w,I,k,Z,$):i.vertexAttribPointer(w,I,k,X,Z,$)}function _(w,I,k,X){g();let Z=X.attributes,$=k.getAttributes(),F=I.defaultAttributeValues;for(let K in $){let L=$[K];if(L.location>=0){let et=Z[K];if(et===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(et=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(et=w.instanceColor)),et!==void 0){let it=et.normalized,mt=et.itemSize,Ct=t.get(et);if(Ct===void 0)continue;let Nt=Ct.buffer,Xt=Ct.type,Tt=Ct.bytesPerElement,W=Xt===i.INT||Xt===i.UNSIGNED_INT||et.gpuType===br;if(et.isInterleavedBufferAttribute){let H=et.data,ot=H.stride,lt=et.offset;if(H.isInstancedInterleavedBuffer){for(let ht=0;ht<L.locationSize;ht++)c(L.location+ht,H.meshPerAttribute);w.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ht=0;ht<L.locationSize;ht++)y(L.location+ht);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let ht=0;ht<L.locationSize;ht++)T(L.location+ht,mt/L.locationSize,Xt,it,ot*Tt,(lt+mt/L.locationSize*ht)*Tt,W)}else{if(et.isInstancedBufferAttribute){for(let H=0;H<L.locationSize;H++)c(L.location+H,et.meshPerAttribute);w.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let H=0;H<L.locationSize;H++)y(L.location+H);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let H=0;H<L.locationSize;H++)T(L.location+H,mt/L.locationSize,Xt,it,mt*Tt,mt/L.locationSize*H*Tt,W)}}else if(F!==void 0){let it=F[K];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(L.location,it);break;case 3:i.vertexAttrib3fv(L.location,it);break;case 4:i.vertexAttrib4fv(L.location,it);break;default:i.vertexAttrib1fv(L.location,it)}}}}E()}function A(){B();for(let w in n){let I=n[w];for(let k in I){let X=I[k];for(let Z in X)u(X[Z].object),delete X[Z];delete I[k]}delete n[w]}}function R(w){if(n[w.id]===void 0)return;let I=n[w.id];for(let k in I){let X=I[k];for(let Z in X)u(X[Z].object),delete X[Z];delete I[k]}delete n[w.id]}function P(w){for(let I in n){let k=n[I];if(k[w.id]===void 0)continue;let X=k[w.id];for(let Z in X)u(X[Z].object),delete X[Z];delete k[w.id]}}function B(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:g,enableAttribute:y,disableUnusedAttributes:E}}function Zp(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,p){p!==0&&(i.drawArraysInstanced(n,l,u,p),e.update(u,n,p))}function a(l,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,p);let f=0;for(let m=0;m<p;m++)f+=u[m];e.update(f,n,1)}function h(l,u,p,d){if(p===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,p);let m=0;for(let g=0;g<p;g++)m+=u[g]*d[g];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function Jp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==ke&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let B=P===Ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Ke&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==sn&&!B)}function h(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=h(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let p=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),c=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:y,maxAttributes:c,maxVertexUniforms:E,maxVaryings:T,maxFragmentUniforms:_,vertexTextures:A,maxSamples:R}}function $p(i){let t=this,e=null,n=0,s=!1,r=!1,o=new je,a=new Bt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let f=p.length!==0||d||n!==0||s;return s=d,n=p.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){e=u(p,d,0)},this.setState=function(p,d,f){let m=p.clippingPlanes,g=p.clipIntersection,y=p.clipShadows,c=i.get(p);if(!s||m===null||m.length===0||r&&!y)r?u(null):l();else{let E=r?0:n,T=E*4,_=c.clippingState||null;h.value=_,_=u(m,d,T,f);for(let A=0;A!==T;++A)_[A]=e[A];c.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=E}};function l(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(p,d,f,m){let g=p!==null?p.length:0,y=null;if(g!==0){if(y=h.value,m!==!0||y===null){let c=f+g*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(y===null||y.length<c)&&(y=new Float32Array(c));for(let T=0,_=f;T!==g;++T,_+=4)o.copy(p[T]).applyMatrix4(E,a),o.normal.toArray(y,_),y[_+3]=o.constant}h.value=y,h.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,y}}function Kp(i){let t=new WeakMap;function e(o,a){return a===yr?o.mapping=Kn:a===mr&&(o.mapping=Qn),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===yr||a===mr)if(t.has(o)){let h=t.get(o).texture;return e(h,o.mapping)}else{let h=o.image;if(h&&h.height>0){let l=new Js(h.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let h=t.get(a);h!==void 0&&(t.delete(a),h.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ii=4,Yl=[.125,.215,.35,.446,.526,.582],ii=20,pa=new $n,Zl=new zt,da=null,fa=0,ya=0,ma=!1,ni=(1+Math.sqrt(5))/2,Ri=1/ni,Jl=[new G(-ni,Ri,0),new G(ni,Ri,0),new G(-Ri,0,ni),new G(Ri,0,ni),new G(0,ni,-Ri),new G(0,ni,Ri),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Qp=new G,eo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Qp}=r;da=this._renderer.getRenderTarget(),fa=this._renderer.getActiveCubeFace(),ya=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,n,s,h,a),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ql(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(da,fa,ya),this._renderer.xr.enabled=ma,t.scissorTest=!1,jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Kn||t.mapping===Qn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),da=this._renderer.getRenderTarget(),fa=this._renderer.getActiveCubeFace(),ya=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ze,minFilter:Ze,generateMipmaps:!1,type:Ei,format:ke,colorSpace:Zn,depthBuffer:!1},s=$l(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$l(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jp(r)),this._blurMaterial=td(r,t,e)}return s}_compileMaterial(t){let e=new Me(this._lodPlanes[0],t);this._renderer.compile(e,pa)}_sceneToCubeUV(t,e,n,s,r){let h=new ve(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],p=this._renderer,d=p.autoClear,f=p.toneMapping;p.getClearColor(Zl),p.toneMapping=wn,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(s),p.clearDepth(),p.setRenderTarget(null));let g=new Xi({name:"PMREM.Background",side:we,depthWrite:!1,depthTest:!1}),y=new Me(new Dn,g),c=!1,E=t.background;E?E.isColor&&(g.color.copy(E),t.background=null,c=!0):(g.color.copy(Zl),c=!0);for(let T=0;T<6;T++){let _=T%3;_===0?(h.up.set(0,l[T],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+u[T],r.y,r.z)):_===1?(h.up.set(0,0,l[T]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+u[T],r.z)):(h.up.set(0,l[T],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+u[T]));let A=this._cubeSize;jr(s,_*A,T>2?A:0,A,A),p.setRenderTarget(s),c&&p.render(y,h),p.render(t,h)}y.geometry.dispose(),y.material.dispose(),p.toneMapping=f,p.autoClear=d,t.background=E}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Kn||t.mapping===Qn;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ql()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kl());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Me(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let h=this._cubeSize;jr(e,0,0,3*h,2*h),n.setRenderTarget(e),n.render(o,pa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jl[(s-r-1)%Jl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let h=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,p=new Me(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ii-1),g=r/m,y=isFinite(r)?1+Math.floor(u*g):ii;y>ii&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${ii}`);let c=[],E=0;for(let P=0;P<ii;++P){let B=P/g,S=Math.exp(-B*B/2);c.push(S),P===0?E+=S:P<y&&(E+=2*S)}for(let P=0;P<c.length;P++)c[P]=c[P]/E;d.envMap.value=t.texture,d.samples.value=y,d.weights.value=c,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:T}=this;d.dTheta.value=m,d.mipInt.value=T-n;let _=this._sizeLods[s],A=3*_*(s>T-Ii?s-T+Ii:0),R=4*(this._cubeSize-_);jr(e,A,R,3*_,2*_),h.setRenderTarget(e),h.render(p,pa)}};function jp(i){let t=[],e=[],n=[],s=i,r=i-Ii+1+Yl.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let h=1/a;o>i-Ii?h=Yl[o-i+Ii-1]:o===0&&(h=0),n.push(h);let l=1/(a-2),u=-l,p=1+l,d=[u,u,p,u,p,p,u,u,p,p,u,p],f=6,m=6,g=3,y=2,c=1,E=new Float32Array(g*m*f),T=new Float32Array(y*m*f),_=new Float32Array(c*m*f);for(let R=0;R<f;R++){let P=R%3*2/3-1,B=R>2?0:-1,S=[P,B,0,P+2/3,B,0,P+2/3,B+1,0,P,B,0,P+2/3,B+1,0,P,B+1,0];E.set(S,g*m*R),T.set(d,y*m*R);let w=[R,R,R,R,R,R];_.set(w,c*m*R)}let A=new bn;A.setAttribute("position",new Pe(E,g)),A.setAttribute("uv",new Pe(T,y)),A.setAttribute("faceIndex",new Pe(_,c)),t.push(A),s>Ii&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $l(i,t,e){let n=new tn(i,t,e);return n.texture.mapping=rs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function td(i,t,e){let n=new Float32Array(ii),s=new G(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:ii,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ea(),fragmentShader:`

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
		`,blending:gn,depthTest:!1,depthWrite:!1})}function Kl(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ea(),fragmentShader:`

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
		`,blending:gn,depthTest:!1,depthWrite:!1})}function Ql(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ea(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gn,depthTest:!1,depthWrite:!1})}function Ea(){return`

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
	`}function ed(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let h=a.mapping,l=h===yr||h===mr,u=h===Kn||h===Qn;if(l||u){let p=t.get(a),d=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new eo(i)),p=l?e.fromEquirectangular(a,p):e.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),p.texture;if(p!==void 0)return p.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new eo(i)),p=l?e.fromEquirectangular(a):e.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),a.addEventListener("dispose",r),p.texture):null}}}return a}function s(a){let h=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&h++;return h===l}function r(a){let h=a.target;h.removeEventListener("dispose",r);let l=t.get(h);l!==void 0&&(t.delete(h),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function nd(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&gi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function id(i,t,e,n){let s={},r=new WeakMap;function o(p){let d=p.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(p,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function h(p){let d=p.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(p){let d=[],f=p.index,m=p.attributes.position,g=0;if(f!==null){let E=f.array;g=f.version;for(let T=0,_=E.length;T<_;T+=3){let A=E[T+0],R=E[T+1],P=E[T+2];d.push(A,R,R,P,P,A)}}else if(m!==void 0){let E=m.array;g=m.version;for(let T=0,_=E.length/3-1;T<_;T+=3){let A=T+0,R=T+1,P=T+2;d.push(A,R,R,P,P,A)}}else return;let y=new(aa(d)?Yi:qi)(d,1);y.version=g;let c=r.get(p);c&&t.remove(c),r.set(p,y)}function u(p){let d=r.get(p);if(d){let f=p.index;f!==null&&d.version<f.version&&l(p)}else l(p);return r.get(p)}return{get:a,update:h,getWireframeAttribute:u}}function sd(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function h(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function u(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let y=0;for(let c=0;c<m;c++)y+=f[c];e.update(y,n,1)}function p(d,f,m,g){if(m===0)return;let y=t.get("WEBGL_multi_draw");if(y===null)for(let c=0;c<d.length;c++)l(d[c]/o,f[c],g[c]);else{y.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,m);let c=0;for(let E=0;E<m;E++)c+=f[E]*g[E];e.update(c,n,1)}}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=p}function rd(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function od(i,t,e){let n=new WeakMap,s=new le;function r(o,a,h){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==p){let S=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],c=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],T=0;f===!0&&(T=1),m===!0&&(T=2),g===!0&&(T=3);let _=a.attributes.position.count*T,A=1;_>t.maxTextureSize&&(A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let R=new Float32Array(_*A*4*p),P=new Hi(R,_,A,p);P.type=sn,P.needsUpdate=!0;let B=T*4;for(let w=0;w<p;w++){let I=y[w],k=c[w],X=E[w],Z=_*A*4*w;for(let $=0;$<I.count;$++){let F=$*B;f===!0&&(s.fromBufferAttribute(I,$),R[Z+F+0]=s.x,R[Z+F+1]=s.y,R[Z+F+2]=s.z,R[Z+F+3]=0),m===!0&&(s.fromBufferAttribute(k,$),R[Z+F+4]=s.x,R[Z+F+5]=s.y,R[Z+F+6]=s.z,R[Z+F+7]=0),g===!0&&(s.fromBufferAttribute(X,$),R[Z+F+8]=s.x,R[Z+F+9]=s.y,R[Z+F+10]=s.z,R[Z+F+11]=X.itemSize===4?s.w:1)}}d={count:p,texture:P,size:new Jt(_,A)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];let m=a.morphTargetsRelative?1:1-f;h.getUniforms().setValue(i,"morphTargetBaseInfluence",m),h.getUniforms().setValue(i,"morphTargetInfluences",l)}h.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function ad(i,t,e,n){let s=new WeakMap;function r(h){let l=n.render.frame,u=h.geometry,p=t.get(h,u);if(s.get(p)!==l&&(t.update(p),s.set(p,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),s.get(h)!==l&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,l))),h.isSkinnedMesh){let d=h.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return p}function o(){s=new WeakMap}function a(h){let l=h.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var xh=new De,jl=new Ki(1,1),bh=new Hi,gh=new qs,wh=new Ji,th=[],eh=[],nh=new Float32Array(16),ih=new Float32Array(9),sh=new Float32Array(4);function Li(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=th[s];if(r===void 0&&(r=new Float32Array(s),th[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function de(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function io(i,t){let e=eh[t];e===void 0&&(e=new Int32Array(t),eh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ld(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function hd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2fv(this.addr,t),de(e,t)}}function cd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pe(e,t))return;i.uniform3fv(this.addr,t),de(e,t)}}function ud(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4fv(this.addr,t),de(e,t)}}function pd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),de(e,t)}else{if(pe(e,n))return;sh.set(n),i.uniformMatrix2fv(this.addr,!1,sh),de(e,n)}}function dd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),de(e,t)}else{if(pe(e,n))return;ih.set(n),i.uniformMatrix3fv(this.addr,!1,ih),de(e,n)}}function fd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),de(e,t)}else{if(pe(e,n))return;nh.set(n),i.uniformMatrix4fv(this.addr,!1,nh),de(e,n)}}function yd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function md(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2iv(this.addr,t),de(e,t)}}function xd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3iv(this.addr,t),de(e,t)}}function bd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4iv(this.addr,t),de(e,t)}}function gd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function wd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2uiv(this.addr,t),de(e,t)}}function Sd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3uiv(this.addr,t),de(e,t)}}function _d(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4uiv(this.addr,t),de(e,t)}}function vd(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(jl.compareFunction=ra,r=jl):r=xh,e.setTexture2D(t||r,s)}function Md(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gh,s)}function Td(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||wh,s)}function Ed(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bh,s)}function Ad(i){switch(i){case 5126:return ld;case 35664:return hd;case 35665:return cd;case 35666:return ud;case 35674:return pd;case 35675:return dd;case 35676:return fd;case 5124:case 35670:return yd;case 35667:case 35671:return md;case 35668:case 35672:return xd;case 35669:case 35673:return bd;case 5125:return gd;case 36294:return wd;case 36295:return Sd;case 36296:return _d;case 35678:case 36198:case 36298:case 36306:case 35682:return vd;case 35679:case 36299:case 36307:return Md;case 35680:case 36300:case 36308:case 36293:return Td;case 36289:case 36303:case 36311:case 36292:return Ed}}function Cd(i,t){i.uniform1fv(this.addr,t)}function Rd(i,t){let e=Li(t,this.size,2);i.uniform2fv(this.addr,e)}function Id(i,t){let e=Li(t,this.size,3);i.uniform3fv(this.addr,e)}function Pd(i,t){let e=Li(t,this.size,4);i.uniform4fv(this.addr,e)}function Ld(i,t){let e=Li(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dd(i,t){let e=Li(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ud(i,t){let e=Li(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Nd(i,t){i.uniform1iv(this.addr,t)}function Fd(i,t){i.uniform2iv(this.addr,t)}function Od(i,t){i.uniform3iv(this.addr,t)}function Bd(i,t){i.uniform4iv(this.addr,t)}function Gd(i,t){i.uniform1uiv(this.addr,t)}function kd(i,t){i.uniform2uiv(this.addr,t)}function zd(i,t){i.uniform3uiv(this.addr,t)}function Vd(i,t){i.uniform4uiv(this.addr,t)}function Hd(i,t,e){let n=this.cache,s=t.length,r=io(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),de(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||xh,r[o])}function Wd(i,t,e){let n=this.cache,s=t.length,r=io(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),de(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gh,r[o])}function Xd(i,t,e){let n=this.cache,s=t.length,r=io(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),de(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||wh,r[o])}function qd(i,t,e){let n=this.cache,s=t.length,r=io(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),de(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||bh,r[o])}function Yd(i){switch(i){case 5126:return Cd;case 35664:return Rd;case 35665:return Id;case 35666:return Pd;case 35674:return Ld;case 35675:return Dd;case 35676:return Ud;case 5124:case 35670:return Nd;case 35667:case 35671:return Fd;case 35668:case 35672:return Od;case 35669:case 35673:return Bd;case 5125:return Gd;case 36294:return kd;case 36295:return zd;case 36296:return Vd;case 35678:case 36198:case 36298:case 36306:case 35682:return Hd;case 35679:case 36299:case 36307:return Wd;case 35680:case 36300:case 36308:case 36293:return Xd;case 36289:case 36303:case 36311:case 36292:return qd}}var ba=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ad(e.type)}},ga=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yd(e.type)}},wa=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},xa=/(\w+)(\])?(\[|\.)?/g;function rh(i,t){i.seq.push(t),i.map[t.id]=t}function Zd(i,t,e){let n=i.name,s=n.length;for(xa.lastIndex=0;;){let r=xa.exec(n),o=xa.lastIndex,a=r[1],h=r[2]==="]",l=r[3];if(h&&(a=a|0),l===void 0||l==="["&&o+2===s){rh(e,l===void 0?new ba(a,i,t):new ga(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new wa(a),rh(e,p)),e=p}}}var Pi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Zd(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function oh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Jd=37297,$d=0;function Kd(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ah=new Bt;function Qd(i){qt._getMatrix(ah,qt.workingColorSpace,i);let t=`mat3( ${ah.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(i)){case ki:return[t,"LinearTransferOETF"];case Kt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function lh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Kd(i.getShaderSource(t),a)}else return r}function jd(i,t){let e=Qd(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function tf(i,t){let e;switch(t){case Ml:e="Linear";break;case Tl:e="Reinhard";break;case El:e="Cineon";break;case Al:e="ACESFilmic";break;case Rl:e="AgX";break;case Il:e="Neutral";break;case Cl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var to=new G;function ef(){qt.getLuminanceCoefficients(to);let i=to.x.toFixed(4),t=to.y.toFixed(4),e=to.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nf(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ps).join(`
`)}function sf(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function rf(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ps(i){return i!==""}function hh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ch(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var of=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sa(i){return i.replace(of,lf)}var af=new Map;function lf(i,t){let e=kt[t];if(e===void 0){let n=af.get(t);if(n!==void 0)e=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Sa(e)}var hf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uh(i){return i.replace(hf,cf)}function cf(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ph(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function uf(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===il?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===en&&(t="SHADOWMAP_TYPE_VSM"),t}function pf(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Kn:case Qn:t="ENVMAP_TYPE_CUBE";break;case rs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function df(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Qn:t="ENVMAP_MODE_REFRACTION";break}return t}function ff(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Zo:t="ENVMAP_BLENDING_MULTIPLY";break;case _l:t="ENVMAP_BLENDING_MIX";break;case vl:t="ENVMAP_BLENDING_ADD";break}return t}function yf(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function mf(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,h=uf(e),l=pf(e),u=df(e),p=ff(e),d=yf(e),f=nf(e),m=sf(r),g=s.createProgram(),y,c,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ps).join(`
`),y.length>0&&(y+=`
`),c=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ps).join(`
`),c.length>0&&(c+=`
`)):(y=[ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ps).join(`
`),c=[ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wn?"#define TONE_MAPPING":"",e.toneMapping!==wn?kt.tonemapping_pars_fragment:"",e.toneMapping!==wn?tf("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,jd("linearToOutputTexel",e.outputColorSpace),ef(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ps).join(`
`)),o=Sa(o),o=hh(o,e),o=ch(o,e),a=Sa(a),a=hh(a,e),a=ch(a,e),o=uh(o),a=uh(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,c=["#define varying in",e.glslVersion===oa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);let T=E+y+o,_=E+c+a,A=oh(s,s.VERTEX_SHADER,T),R=oh(s,s.FRAGMENT_SHADER,_);s.attachShader(g,A),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function P(I){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(g)||"",X=s.getShaderInfoLog(A)||"",Z=s.getShaderInfoLog(R)||"",$=k.trim(),F=X.trim(),K=Z.trim(),L=!0,et=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,A,R);else{let it=lh(s,A,"vertex"),mt=lh(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+$+`
`+it+`
`+mt)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(F===""||K==="")&&(et=!1);et&&(I.diagnostics={runnable:L,programLog:$,vertexShader:{log:F,prefix:y},fragmentShader:{log:K,prefix:c}})}s.deleteShader(A),s.deleteShader(R),B=new Pi(s,g),S=rf(s,g)}let B;this.getUniforms=function(){return B===void 0&&P(this),B};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(g,Jd)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$d++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=R,this}var xf=0,_a=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new va(t),e.set(t,n)),n}},va=class{constructor(t){this.id=xf++,this.code=t,this.usedTimes=0}};function bf(i,t,e,n,s,r,o){let a=new Wi,h=new _a,l=new Set,u=[],p=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return l.add(S),S===0?"uv":`uv${S}`}function y(S,w,I,k,X){let Z=k.fog,$=X.geometry,F=S.isMeshStandardMaterial?k.environment:null,K=(S.isMeshStandardMaterial?e:t).get(S.envMap||F),L=K&&K.mapping===rs?K.image.height:null,et=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let it=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,mt=it!==void 0?it.length:0,Ct=0;$.morphAttributes.position!==void 0&&(Ct=1),$.morphAttributes.normal!==void 0&&(Ct=2),$.morphAttributes.color!==void 0&&(Ct=3);let Nt,Xt,Tt,W;if(et){let $t=rn[et];Nt=$t.vertexShader,Xt=$t.fragmentShader}else Nt=S.vertexShader,Xt=S.fragmentShader,h.update(S),Tt=h.getVertexShaderID(S),W=h.getFragmentShaderID(S);let H=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),lt=X.isInstancedMesh===!0,ht=X.isBatchedMesh===!0,Ft=!!S.map,se=!!S.matcap,C=!!K,Yt=!!S.aoMap,Dt=!!S.lightMap,Et=!!S.bumpMap,dt=!!S.normalMap,Gt=!!S.displacementMap,bt=!!S.emissiveMap,Pt=!!S.metalnessMap,ee=!!S.roughnessMap,re=S.anisotropy>0,v=S.clearcoat>0,x=S.dispersion>0,O=S.iridescence>0,J=S.sheen>0,nt=S.transmission>0,q=re&&!!S.anisotropyMap,vt=v&&!!S.clearcoatMap,ct=v&&!!S.clearcoatNormalMap,xt=v&&!!S.clearcoatRoughnessMap,gt=O&&!!S.iridescenceMap,rt=O&&!!S.iridescenceThicknessMap,ft=J&&!!S.sheenColorMap,Rt=J&&!!S.sheenRoughnessMap,Mt=!!S.specularMap,ut=!!S.specularColorMap,N=!!S.specularIntensityMap,M=nt&&!!S.transmissionMap,Y=nt&&!!S.thicknessMap,tt=!!S.gradientMap,st=!!S.alphaMap,j=S.alphaTest>0,Q=!!S.alphaHash,St=!!S.extensions,Ot=wn;S.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ot=i.toneMapping);let te={shaderID:et,shaderType:S.type,shaderName:S.name,vertexShader:Nt,fragmentShader:Xt,defines:S.defines,customVertexShaderID:Tt,customFragmentShaderID:W,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ht,batchingColor:ht&&X._colorsTexture!==null,instancing:lt,instancingColor:lt&&X.instanceColor!==null,instancingMorph:lt&&X.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Zn,alphaToCoverage:!!S.alphaToCoverage,map:Ft,matcap:se,envMap:C,envMapMode:C&&K.mapping,envMapCubeUVHeight:L,aoMap:Yt,lightMap:Dt,bumpMap:Et,normalMap:dt,displacementMap:d&&Gt,emissiveMap:bt,normalMapObjectSpace:dt&&S.normalMapType===Ul,normalMapTangentSpace:dt&&S.normalMapType===sa,metalnessMap:Pt,roughnessMap:ee,anisotropy:re,anisotropyMap:q,clearcoat:v,clearcoatMap:vt,clearcoatNormalMap:ct,clearcoatRoughnessMap:xt,dispersion:x,iridescence:O,iridescenceMap:gt,iridescenceThicknessMap:rt,sheen:J,sheenColorMap:ft,sheenRoughnessMap:Rt,specularMap:Mt,specularColorMap:ut,specularIntensityMap:N,transmission:nt,transmissionMap:M,thicknessMap:Y,gradientMap:tt,opaque:S.transparent===!1&&S.blending===qn&&S.alphaToCoverage===!1,alphaMap:st,alphaTest:j,alphaHash:Q,combine:S.combine,mapUv:Ft&&g(S.map.channel),aoMapUv:Yt&&g(S.aoMap.channel),lightMapUv:Dt&&g(S.lightMap.channel),bumpMapUv:Et&&g(S.bumpMap.channel),normalMapUv:dt&&g(S.normalMap.channel),displacementMapUv:Gt&&g(S.displacementMap.channel),emissiveMapUv:bt&&g(S.emissiveMap.channel),metalnessMapUv:Pt&&g(S.metalnessMap.channel),roughnessMapUv:ee&&g(S.roughnessMap.channel),anisotropyMapUv:q&&g(S.anisotropyMap.channel),clearcoatMapUv:vt&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:ct&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&g(S.sheenRoughnessMap.channel),specularMapUv:Mt&&g(S.specularMap.channel),specularColorMapUv:ut&&g(S.specularColorMap.channel),specularIntensityMapUv:N&&g(S.specularIntensityMap.channel),transmissionMapUv:M&&g(S.transmissionMap.channel),thicknessMapUv:Y&&g(S.thicknessMap.channel),alphaMapUv:st&&g(S.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(dt||re),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!$.attributes.uv&&(Ft||st),fog:!!Z,useFog:S.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ot,skinning:X.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Ct,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Ft&&S.map.isVideoTexture===!0&&qt.getTransfer(S.map.colorSpace)===Kt,decodeVideoTextureEmissive:bt&&S.emissiveMap.isVideoTexture===!0&&qt.getTransfer(S.emissiveMap.colorSpace)===Kt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===nn,flipSided:S.side===we,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:St&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&S.extensions.multiDraw===!0||ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return te.vertexUv1s=l.has(1),te.vertexUv2s=l.has(2),te.vertexUv3s=l.has(3),l.clear(),te}function c(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)w.push(I),w.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(E(w,S),T(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function E(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function T(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let w=m[S.type],I;if(w){let k=rn[w];I=Xl.clone(k.uniforms)}else I=S.uniforms;return I}function A(S,w){let I;for(let k=0,X=u.length;k<X;k++){let Z=u[k];if(Z.cacheKey===w){I=Z,++I.usedTimes;break}}return I===void 0&&(I=new mf(i,w,S,r),u.push(I)),I}function R(S){if(--S.usedTimes===0){let w=u.indexOf(S);u[w]=u[u.length-1],u.pop(),S.destroy()}}function P(S){h.remove(S)}function B(){h.dispose()}return{getParameters:y,getProgramCacheKey:c,getUniforms:_,acquireProgram:A,releaseProgram:R,releaseShaderCache:P,programs:u,dispose:B}}function gf(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function wf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function dh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function fh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p,d,f,m,g,y){let c=i[t];return c===void 0?(c={id:p.id,object:p,geometry:d,material:f,groupOrder:m,renderOrder:p.renderOrder,z:g,group:y},i[t]=c):(c.id=p.id,c.object=p,c.geometry=d,c.material=f,c.groupOrder=m,c.renderOrder=p.renderOrder,c.z=g,c.group=y),t++,c}function a(p,d,f,m,g,y){let c=o(p,d,f,m,g,y);f.transmission>0?n.push(c):f.transparent===!0?s.push(c):e.push(c)}function h(p,d,f,m,g,y){let c=o(p,d,f,m,g,y);f.transmission>0?n.unshift(c):f.transparent===!0?s.unshift(c):e.unshift(c)}function l(p,d){e.length>1&&e.sort(p||wf),n.length>1&&n.sort(d||dh),s.length>1&&s.sort(d||dh)}function u(){for(let p=t,d=i.length;p<d;p++){let f=i[p];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:h,finish:u,sort:l}}function Sf(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new fh,i.set(n,[o])):s>=r.length?(o=new fh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function _f(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new zt};break;case"SpotLight":e={position:new G,direction:new G,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function vf(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Mf=0;function Tf(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ef(i){let t=new _f,e=vf(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let s=new G,r=new ce,o=new ce;function a(l){let u=0,p=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,g=0,y=0,c=0,E=0,T=0,_=0,A=0,R=0,P=0;l.sort(Tf);for(let S=0,w=l.length;S<w;S++){let I=l[S],k=I.color,X=I.intensity,Z=I.distance,$=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=k.r*X,p+=k.g*X,d+=k.b*X;else if(I.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(I.sh.coefficients[F],X);P++}else if(I.isDirectionalLight){let F=t.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,L=e.get(I);L.shadowIntensity=K.intensity,L.shadowBias=K.bias,L.shadowNormalBias=K.normalBias,L.shadowRadius=K.radius,L.shadowMapSize=K.mapSize,n.directionalShadow[f]=L,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=I.shadow.matrix,E++}n.directional[f]=F,f++}else if(I.isSpotLight){let F=t.get(I);F.position.setFromMatrixPosition(I.matrixWorld),F.color.copy(k).multiplyScalar(X),F.distance=Z,F.coneCos=Math.cos(I.angle),F.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),F.decay=I.decay,n.spot[g]=F;let K=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,K.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[g]=K.matrix,I.castShadow){let L=e.get(I);L.shadowIntensity=K.intensity,L.shadowBias=K.bias,L.shadowNormalBias=K.normalBias,L.shadowRadius=K.radius,L.shadowMapSize=K.mapSize,n.spotShadow[g]=L,n.spotShadowMap[g]=$,_++}g++}else if(I.isRectAreaLight){let F=t.get(I);F.color.copy(k).multiplyScalar(X),F.halfWidth.set(I.width*.5,0,0),F.halfHeight.set(0,I.height*.5,0),n.rectArea[y]=F,y++}else if(I.isPointLight){let F=t.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),F.distance=I.distance,F.decay=I.decay,I.castShadow){let K=I.shadow,L=e.get(I);L.shadowIntensity=K.intensity,L.shadowBias=K.bias,L.shadowNormalBias=K.normalBias,L.shadowRadius=K.radius,L.shadowMapSize=K.mapSize,L.shadowCameraNear=K.camera.near,L.shadowCameraFar=K.camera.far,n.pointShadow[m]=L,n.pointShadowMap[m]=$,n.pointShadowMatrix[m]=I.shadow.matrix,T++}n.point[m]=F,m++}else if(I.isHemisphereLight){let F=t.get(I);F.skyColor.copy(I.color).multiplyScalar(X),F.groundColor.copy(I.groundColor).multiplyScalar(X),n.hemi[c]=F,c++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=d;let B=n.hash;(B.directionalLength!==f||B.pointLength!==m||B.spotLength!==g||B.rectAreaLength!==y||B.hemiLength!==c||B.numDirectionalShadows!==E||B.numPointShadows!==T||B.numSpotShadows!==_||B.numSpotMaps!==A||B.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=y,n.point.length=m,n.hemi.length=c,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=_+A-R,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=P,B.directionalLength=f,B.pointLength=m,B.spotLength=g,B.rectAreaLength=y,B.hemiLength=c,B.numDirectionalShadows=E,B.numPointShadows=T,B.numSpotShadows=_,B.numSpotMaps=A,B.numLightProbes=P,n.version=Mf++)}function h(l,u){let p=0,d=0,f=0,m=0,g=0,y=u.matrixWorldInverse;for(let c=0,E=l.length;c<E;c++){let T=l[c];if(T.isDirectionalLight){let _=n.directional[p];_.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(y),p++}else if(T.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(y),_.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(y),f++}else if(T.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(y),o.identity(),r.copy(T.matrixWorld),r.premultiply(y),o.extractRotation(r),_.halfWidth.set(T.width*.5,0,0),_.halfHeight.set(0,T.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(T.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(y),d++}else if(T.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(T.matrixWorld),_.direction.transformDirection(y),g++}}}return{setup:a,setupView:h,state:n}}function yh(i){let t=new Ef(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function h(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:h,pushLight:r,pushShadow:o}}function Af(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new yh(i),t.set(s,[a])):r>=o.length?(a=new yh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Cf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rf=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function If(i,t,e){let n=new vi,s=new Jt,r=new Jt,o=new le,a=new $s({depthPacking:Dl}),h=new Ks,l={},u=e.maxTextureSize,p={[yn]:we,[we]:yn,[nn]:nn},d=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:Cf,fragmentShader:Rf}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new bn;m.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Me(m,d),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wo;let c=this.type;this.render=function(R,P,B){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||R.length===0)return;let S=i.getRenderTarget(),w=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),k=i.state;k.setBlending(gn),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let X=c!==en&&this.type===en,Z=c===en&&this.type!==en;for(let $=0,F=R.length;$<F;$++){let K=R[$],L=K.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let et=L.getFrameExtents();if(s.multiply(et),r.copy(L.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/et.x),s.x=r.x*et.x,L.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/et.y),s.y=r.y*et.y,L.mapSize.y=r.y)),L.map===null||X===!0||Z===!0){let mt=this.type!==en?{minFilter:Ge,magFilter:Ge}:{};L.map!==null&&L.map.dispose(),L.map=new tn(s.x,s.y,mt),L.map.texture.name=K.name+".shadowMap",L.camera.updateProjectionMatrix()}i.setRenderTarget(L.map),i.clear();let it=L.getViewportCount();for(let mt=0;mt<it;mt++){let Ct=L.getViewport(mt);o.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),k.viewport(o),L.updateMatrices(K,mt),n=L.getFrustum(),_(P,B,L.camera,K,this.type)}L.isPointLightShadow!==!0&&this.type===en&&E(L,B),L.needsUpdate=!1}c=this.type,y.needsUpdate=!1,i.setRenderTarget(S,w,I)};function E(R,P){let B=t.update(g);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new tn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(P,null,B,d,g,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(P,null,B,f,g,null)}function T(R,P,B,S){let w=null,I=B.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(I!==void 0)w=I;else if(w=B.isPointLight===!0?h:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let k=w.uuid,X=P.uuid,Z=l[k];Z===void 0&&(Z={},l[k]=Z);let $=Z[X];$===void 0&&($=w.clone(),Z[X]=$,P.addEventListener("dispose",A)),w=$}if(w.visible=P.visible,w.wireframe=P.wireframe,S===en?w.side=P.shadowSide!==null?P.shadowSide:P.side:w.side=P.shadowSide!==null?P.shadowSide:p[P.side],w.alphaMap=P.alphaMap,w.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,w.map=P.map,w.clipShadows=P.clipShadows,w.clippingPlanes=P.clippingPlanes,w.clipIntersection=P.clipIntersection,w.displacementMap=P.displacementMap,w.displacementScale=P.displacementScale,w.displacementBias=P.displacementBias,w.wireframeLinewidth=P.wireframeLinewidth,w.linewidth=P.linewidth,B.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let k=i.properties.get(w);k.light=B}return w}function _(R,P,B,S,w){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&w===en)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,R.matrixWorld);let X=t.update(R),Z=R.material;if(Array.isArray(Z)){let $=X.groups;for(let F=0,K=$.length;F<K;F++){let L=$[F],et=Z[L.materialIndex];if(et&&et.visible){let it=T(R,et,S,w);R.onBeforeShadow(i,R,P,B,X,it,L),i.renderBufferDirect(B,null,X,it,R,L),R.onAfterShadow(i,R,P,B,X,it,L)}}}else if(Z.visible){let $=T(R,Z,S,w);R.onBeforeShadow(i,R,P,B,X,$,null),i.renderBufferDirect(B,null,X,$,R,null),R.onAfterShadow(i,R,P,B,X,$,null)}}let k=R.children;for(let X=0,Z=k.length;X<Z;X++)_(k[X],P,B,S,w)}function A(R){R.target.removeEventListener("dispose",A);for(let B in l){let S=l[B],w=R.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var Pf={[lr]:hr,[cr]:dr,[ur]:fr,[Yn]:pr,[hr]:lr,[dr]:cr,[fr]:ur,[pr]:Yn};function Lf(i,t){function e(){let M=!1,Y=new le,tt=null,st=new le(0,0,0,0);return{setMask:function(j){tt!==j&&!M&&(i.colorMask(j,j,j,j),tt=j)},setLocked:function(j){M=j},setClear:function(j,Q,St,Ot,te){te===!0&&(j*=Ot,Q*=Ot,St*=Ot),Y.set(j,Q,St,Ot),st.equals(Y)===!1&&(i.clearColor(j,Q,St,Ot),st.copy(Y))},reset:function(){M=!1,tt=null,st.set(-1,0,0,0)}}}function n(){let M=!1,Y=!1,tt=null,st=null,j=null;return{setReversed:function(Q){if(Y!==Q){let St=t.get("EXT_clip_control");Q?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),Y=Q;let Ot=j;j=null,this.setClear(Ot)}},getReversed:function(){return Y},setTest:function(Q){Q?H(i.DEPTH_TEST):ot(i.DEPTH_TEST)},setMask:function(Q){tt!==Q&&!M&&(i.depthMask(Q),tt=Q)},setFunc:function(Q){if(Y&&(Q=Pf[Q]),st!==Q){switch(Q){case lr:i.depthFunc(i.NEVER);break;case hr:i.depthFunc(i.ALWAYS);break;case cr:i.depthFunc(i.LESS);break;case Yn:i.depthFunc(i.LEQUAL);break;case ur:i.depthFunc(i.EQUAL);break;case pr:i.depthFunc(i.GEQUAL);break;case dr:i.depthFunc(i.GREATER);break;case fr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=Q}},setLocked:function(Q){M=Q},setClear:function(Q){j!==Q&&(Y&&(Q=1-Q),i.clearDepth(Q),j=Q)},reset:function(){M=!1,tt=null,st=null,j=null,Y=!1}}}function s(){let M=!1,Y=null,tt=null,st=null,j=null,Q=null,St=null,Ot=null,te=null;return{setTest:function($t){M||($t?H(i.STENCIL_TEST):ot(i.STENCIL_TEST))},setMask:function($t){Y!==$t&&!M&&(i.stencilMask($t),Y=$t)},setFunc:function($t,an,Qe){(tt!==$t||st!==an||j!==Qe)&&(i.stencilFunc($t,an,Qe),tt=$t,st=an,j=Qe)},setOp:function($t,an,Qe){(Q!==$t||St!==an||Ot!==Qe)&&(i.stencilOp($t,an,Qe),Q=$t,St=an,Ot=Qe)},setLocked:function($t){M=$t},setClear:function($t){te!==$t&&(i.clearStencil($t),te=$t)},reset:function(){M=!1,Y=null,tt=null,st=null,j=null,Q=null,St=null,Ot=null,te=null}}}let r=new e,o=new n,a=new s,h=new WeakMap,l=new WeakMap,u={},p={},d=new WeakMap,f=[],m=null,g=!1,y=null,c=null,E=null,T=null,_=null,A=null,R=null,P=new zt(0,0,0),B=0,S=!1,w=null,I=null,k=null,X=null,Z=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,K=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(L)[1]),F=K>=1):L.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),F=K>=2);let et=null,it={},mt=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),Nt=new le().fromArray(mt),Xt=new le().fromArray(Ct);function Tt(M,Y,tt,st){let j=new Uint8Array(4),Q=i.createTexture();i.bindTexture(M,Q),i.texParameteri(M,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(M,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let St=0;St<tt;St++)M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,j):i.texImage2D(Y+St,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,j);return Q}let W={};W[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(i.DEPTH_TEST),o.setFunc(Yn),Et(!1),dt(Ho),H(i.CULL_FACE),Yt(gn);function H(M){u[M]!==!0&&(i.enable(M),u[M]=!0)}function ot(M){u[M]!==!1&&(i.disable(M),u[M]=!1)}function lt(M,Y){return p[M]!==Y?(i.bindFramebuffer(M,Y),p[M]=Y,M===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=Y),M===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=Y),!0):!1}function ht(M,Y){let tt=f,st=!1;if(M){tt=d.get(Y),tt===void 0&&(tt=[],d.set(Y,tt));let j=M.textures;if(tt.length!==j.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,St=j.length;Q<St;Q++)tt[Q]=i.COLOR_ATTACHMENT0+Q;tt.length=j.length,st=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,st=!0);st&&i.drawBuffers(tt)}function Ft(M){return m!==M?(i.useProgram(M),m=M,!0):!1}let se={[In]:i.FUNC_ADD,[rl]:i.FUNC_SUBTRACT,[ol]:i.FUNC_REVERSE_SUBTRACT};se[al]=i.MIN,se[ll]=i.MAX;let C={[hl]:i.ZERO,[cl]:i.ONE,[ul]:i.SRC_COLOR,[Bs]:i.SRC_ALPHA,[xl]:i.SRC_ALPHA_SATURATE,[yl]:i.DST_COLOR,[dl]:i.DST_ALPHA,[pl]:i.ONE_MINUS_SRC_COLOR,[Gs]:i.ONE_MINUS_SRC_ALPHA,[ml]:i.ONE_MINUS_DST_COLOR,[fl]:i.ONE_MINUS_DST_ALPHA,[bl]:i.CONSTANT_COLOR,[gl]:i.ONE_MINUS_CONSTANT_COLOR,[wl]:i.CONSTANT_ALPHA,[Sl]:i.ONE_MINUS_CONSTANT_ALPHA};function Yt(M,Y,tt,st,j,Q,St,Ot,te,$t){if(M===gn){g===!0&&(ot(i.BLEND),g=!1);return}if(g===!1&&(H(i.BLEND),g=!0),M!==sl){if(M!==y||$t!==S){if((c!==In||_!==In)&&(i.blendEquation(i.FUNC_ADD),c=In,_=In),$t)switch(M){case qn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xo:i.blendFunc(i.ONE,i.ONE);break;case qo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",M);break}else switch(M){case qn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",M);break}E=null,T=null,A=null,R=null,P.set(0,0,0),B=0,y=M,S=$t}return}j=j||Y,Q=Q||tt,St=St||st,(Y!==c||j!==_)&&(i.blendEquationSeparate(se[Y],se[j]),c=Y,_=j),(tt!==E||st!==T||Q!==A||St!==R)&&(i.blendFuncSeparate(C[tt],C[st],C[Q],C[St]),E=tt,T=st,A=Q,R=St),(Ot.equals(P)===!1||te!==B)&&(i.blendColor(Ot.r,Ot.g,Ot.b,te),P.copy(Ot),B=te),y=M,S=!1}function Dt(M,Y){M.side===nn?ot(i.CULL_FACE):H(i.CULL_FACE);let tt=M.side===we;Y&&(tt=!tt),Et(tt),M.blending===qn&&M.transparent===!1?Yt(gn):Yt(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),o.setFunc(M.depthFunc),o.setTest(M.depthTest),o.setMask(M.depthWrite),r.setMask(M.colorWrite);let st=M.stencilWrite;a.setTest(st),st&&(a.setMask(M.stencilWriteMask),a.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),a.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),bt(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(M){w!==M&&(M?i.frontFace(i.CW):i.frontFace(i.CCW),w=M)}function dt(M){M!==el?(H(i.CULL_FACE),M!==I&&(M===Ho?i.cullFace(i.BACK):M===nl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ot(i.CULL_FACE),I=M}function Gt(M){M!==k&&(F&&i.lineWidth(M),k=M)}function bt(M,Y,tt){M?(H(i.POLYGON_OFFSET_FILL),(X!==Y||Z!==tt)&&(i.polygonOffset(Y,tt),X=Y,Z=tt)):ot(i.POLYGON_OFFSET_FILL)}function Pt(M){M?H(i.SCISSOR_TEST):ot(i.SCISSOR_TEST)}function ee(M){M===void 0&&(M=i.TEXTURE0+$-1),et!==M&&(i.activeTexture(M),et=M)}function re(M,Y,tt){tt===void 0&&(et===null?tt=i.TEXTURE0+$-1:tt=et);let st=it[tt];st===void 0&&(st={type:void 0,texture:void 0},it[tt]=st),(st.type!==M||st.texture!==Y)&&(et!==tt&&(i.activeTexture(tt),et=tt),i.bindTexture(M,Y||W[M]),st.type=M,st.texture=Y)}function v(){let M=it[et];M!==void 0&&M.type!==void 0&&(i.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function J(){try{i.texSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function nt(){try{i.texSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function vt(){try{i.compressedTexSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function ct(){try{i.texStorage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function xt(){try{i.texStorage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function gt(){try{i.texImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function rt(){try{i.texImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function ft(M){Nt.equals(M)===!1&&(i.scissor(M.x,M.y,M.z,M.w),Nt.copy(M))}function Rt(M){Xt.equals(M)===!1&&(i.viewport(M.x,M.y,M.z,M.w),Xt.copy(M))}function Mt(M,Y){let tt=l.get(Y);tt===void 0&&(tt=new WeakMap,l.set(Y,tt));let st=tt.get(M);st===void 0&&(st=i.getUniformBlockIndex(Y,M.name),tt.set(M,st))}function ut(M,Y){let st=l.get(Y).get(M);h.get(Y)!==st&&(i.uniformBlockBinding(Y,st,M.__bindingPointIndex),h.set(Y,st))}function N(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},et=null,it={},p={},d=new WeakMap,f=[],m=null,g=!1,y=null,c=null,E=null,T=null,_=null,A=null,R=null,P=new zt(0,0,0),B=0,S=!1,w=null,I=null,k=null,X=null,Z=null,Nt.set(0,0,i.canvas.width,i.canvas.height),Xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:ot,bindFramebuffer:lt,drawBuffers:ht,useProgram:Ft,setBlending:Yt,setMaterial:Dt,setFlipSided:Et,setCullFace:dt,setLineWidth:Gt,setPolygonOffset:bt,setScissorTest:Pt,activeTexture:ee,bindTexture:re,unbindTexture:v,compressedTexImage2D:x,compressedTexImage3D:O,texImage2D:gt,texImage3D:rt,updateUBOMapping:Mt,uniformBlockBinding:ut,texStorage2D:ct,texStorage3D:xt,texSubImage2D:J,texSubImage3D:nt,compressedTexSubImage2D:q,compressedTexSubImage3D:vt,scissor:ft,viewport:Rt,reset:N}}function Df(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Jt,u=new WeakMap,p,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(v,x){return f?new OffscreenCanvas(v,x):Vi("canvas")}function g(v,x,O){let J=1,nt=re(v);if((nt.width>O||nt.height>O)&&(J=O/Math.max(nt.width,nt.height)),J<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){let q=Math.floor(J*nt.width),vt=Math.floor(J*nt.height);p===void 0&&(p=m(q,vt));let ct=x?m(q,vt):p;return ct.width=q,ct.height=vt,ct.getContext("2d").drawImage(v,0,0,q,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+q+"x"+vt+")."),ct}else return"data"in v&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),v;return v}function y(v){return v.generateMipmaps}function c(v){i.generateMipmap(v)}function E(v){return v.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?i.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(v,x,O,J,nt=!1){if(v!==null){if(i[v]!==void 0)return i[v];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let q=x;if(x===i.RED&&(O===i.FLOAT&&(q=i.R32F),O===i.HALF_FLOAT&&(q=i.R16F),O===i.UNSIGNED_BYTE&&(q=i.R8)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.R8UI),O===i.UNSIGNED_SHORT&&(q=i.R16UI),O===i.UNSIGNED_INT&&(q=i.R32UI),O===i.BYTE&&(q=i.R8I),O===i.SHORT&&(q=i.R16I),O===i.INT&&(q=i.R32I)),x===i.RG&&(O===i.FLOAT&&(q=i.RG32F),O===i.HALF_FLOAT&&(q=i.RG16F),O===i.UNSIGNED_BYTE&&(q=i.RG8)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RG8UI),O===i.UNSIGNED_SHORT&&(q=i.RG16UI),O===i.UNSIGNED_INT&&(q=i.RG32UI),O===i.BYTE&&(q=i.RG8I),O===i.SHORT&&(q=i.RG16I),O===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGB8UI),O===i.UNSIGNED_SHORT&&(q=i.RGB16UI),O===i.UNSIGNED_INT&&(q=i.RGB32UI),O===i.BYTE&&(q=i.RGB8I),O===i.SHORT&&(q=i.RGB16I),O===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),O===i.UNSIGNED_INT&&(q=i.RGBA32UI),O===i.BYTE&&(q=i.RGBA8I),O===i.SHORT&&(q=i.RGBA16I),O===i.INT&&(q=i.RGBA32I)),x===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),x===i.RGBA){let vt=nt?ki:qt.getTransfer(J);O===i.FLOAT&&(q=i.RGBA32F),O===i.HALF_FLOAT&&(q=i.RGBA16F),O===i.UNSIGNED_BYTE&&(q=vt===Kt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function _(v,x){let O;return v?x===null||x===On||x===Ai?O=i.DEPTH24_STENCIL8:x===sn?O=i.DEPTH32F_STENCIL8:x===Ti&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===On||x===Ai?O=i.DEPTH_COMPONENT24:x===sn?O=i.DEPTH_COMPONENT32F:x===Ti&&(O=i.DEPTH_COMPONENT16),O}function A(v,x){return y(v)===!0||v.isFramebufferTexture&&v.minFilter!==Ge&&v.minFilter!==Ze?Math.log2(Math.max(x.width,x.height))+1:v.mipmaps!==void 0&&v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?x.mipmaps.length:1}function R(v){let x=v.target;x.removeEventListener("dispose",R),B(x),x.isVideoTexture&&u.delete(x)}function P(v){let x=v.target;x.removeEventListener("dispose",P),w(x)}function B(v){let x=n.get(v);if(x.__webglInit===void 0)return;let O=v.source,J=d.get(O);if(J){let nt=J[x.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&S(v),Object.keys(J).length===0&&d.delete(O)}n.remove(v)}function S(v){let x=n.get(v);i.deleteTexture(x.__webglTexture);let O=v.source,J=d.get(O);delete J[x.__cacheKey],o.memory.textures--}function w(v){let x=n.get(v);if(v.depthTexture&&(v.depthTexture.dispose(),n.remove(v.depthTexture)),v.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(x.__webglFramebuffer[J]))for(let nt=0;nt<x.__webglFramebuffer[J].length;nt++)i.deleteFramebuffer(x.__webglFramebuffer[J][nt]);else i.deleteFramebuffer(x.__webglFramebuffer[J]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[J])}else{if(Array.isArray(x.__webglFramebuffer))for(let J=0;J<x.__webglFramebuffer.length;J++)i.deleteFramebuffer(x.__webglFramebuffer[J]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let J=0;J<x.__webglColorRenderbuffer.length;J++)x.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[J]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let O=v.textures;for(let J=0,nt=O.length;J<nt;J++){let q=n.get(O[J]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(O[J])}n.remove(v)}let I=0;function k(){I=0}function X(){let v=I;return v>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+s.maxTextures),I+=1,v}function Z(v){let x=[];return x.push(v.wrapS),x.push(v.wrapT),x.push(v.wrapR||0),x.push(v.magFilter),x.push(v.minFilter),x.push(v.anisotropy),x.push(v.internalFormat),x.push(v.format),x.push(v.type),x.push(v.generateMipmaps),x.push(v.premultiplyAlpha),x.push(v.flipY),x.push(v.unpackAlignment),x.push(v.colorSpace),x.join()}function $(v,x){let O=n.get(v);if(v.isVideoTexture&&Pt(v),v.isRenderTargetTexture===!1&&v.isExternalTexture!==!0&&v.version>0&&O.__version!==v.version){let J=v.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(O,v,x);return}}else v.isExternalTexture&&(O.__webglTexture=v.sourceTexture?v.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function F(v,x){let O=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&O.__version!==v.version){W(O,v,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function K(v,x){let O=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&O.__version!==v.version){W(O,v,x);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function L(v,x){let O=n.get(v);if(v.version>0&&O.__version!==v.version){H(O,v,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}let et={[ks]:i.REPEAT,[Rn]:i.CLAMP_TO_EDGE,[zs]:i.MIRRORED_REPEAT},it={[Ge]:i.NEAREST,[Pl]:i.NEAREST_MIPMAP_NEAREST,[os]:i.NEAREST_MIPMAP_LINEAR,[Ze]:i.LINEAR,[xr]:i.LINEAR_MIPMAP_NEAREST,[Fn]:i.LINEAR_MIPMAP_LINEAR},mt={[Nl]:i.NEVER,[zl]:i.ALWAYS,[Fl]:i.LESS,[ra]:i.LEQUAL,[Ol]:i.EQUAL,[kl]:i.GEQUAL,[Bl]:i.GREATER,[Gl]:i.NOTEQUAL};function Ct(v,x){if(x.type===sn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Ze||x.magFilter===xr||x.magFilter===os||x.magFilter===Fn||x.minFilter===Ze||x.minFilter===xr||x.minFilter===os||x.minFilter===Fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(v,i.TEXTURE_WRAP_S,et[x.wrapS]),i.texParameteri(v,i.TEXTURE_WRAP_T,et[x.wrapT]),(v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY)&&i.texParameteri(v,i.TEXTURE_WRAP_R,et[x.wrapR]),i.texParameteri(v,i.TEXTURE_MAG_FILTER,it[x.magFilter]),i.texParameteri(v,i.TEXTURE_MIN_FILTER,it[x.minFilter]),x.compareFunction&&(i.texParameteri(v,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(v,i.TEXTURE_COMPARE_FUNC,mt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ge||x.minFilter!==os&&x.minFilter!==Fn||x.type===sn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(v,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Nt(v,x){let O=!1;v.__webglInit===void 0&&(v.__webglInit=!0,x.addEventListener("dispose",R));let J=x.source,nt=d.get(J);nt===void 0&&(nt={},d.set(J,nt));let q=Z(x);if(q!==v.__cacheKey){nt[q]===void 0&&(nt[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),nt[q].usedTimes++;let vt=nt[v.__cacheKey];vt!==void 0&&(nt[v.__cacheKey].usedTimes--,vt.usedTimes===0&&S(x)),v.__cacheKey=q,v.__webglTexture=nt[q].texture}return O}function Xt(v,x,O){return Math.floor(Math.floor(v/O)/x)}function Tt(v,x,O,J){let q=v.updateRanges;if(q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,O,J,x.data);else{q.sort((rt,ft)=>rt.start-ft.start);let vt=0;for(let rt=1;rt<q.length;rt++){let ft=q[vt],Rt=q[rt],Mt=ft.start+ft.count,ut=Xt(Rt.start,x.width,4),N=Xt(ft.start,x.width,4);Rt.start<=Mt+1&&ut===N&&Xt(Rt.start+Rt.count-1,x.width,4)===ut?ft.count=Math.max(ft.count,Rt.start+Rt.count-ft.start):(++vt,q[vt]=Rt)}q.length=vt+1;let ct=i.getParameter(i.UNPACK_ROW_LENGTH),xt=i.getParameter(i.UNPACK_SKIP_PIXELS),gt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let rt=0,ft=q.length;rt<ft;rt++){let Rt=q[rt],Mt=Math.floor(Rt.start/4),ut=Math.ceil(Rt.count/4),N=Mt%x.width,M=Math.floor(Mt/x.width),Y=ut,tt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,N),i.pixelStorei(i.UNPACK_SKIP_ROWS,M),e.texSubImage2D(i.TEXTURE_2D,0,N,M,Y,tt,O,J,x.data)}v.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ct),i.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),i.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function W(v,x,O){let J=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(J=i.TEXTURE_3D);let nt=Nt(v,x),q=x.source;e.bindTexture(J,v.__webglTexture,i.TEXTURE0+O);let vt=n.get(q);if(q.version!==vt.__version||nt===!0){e.activeTexture(i.TEXTURE0+O);let ct=qt.getPrimaries(qt.workingColorSpace),xt=x.colorSpace===Sn?null:qt.getPrimaries(x.colorSpace),gt=x.colorSpace===Sn||ct===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let rt=g(x.image,!1,s.maxTextureSize);rt=ee(x,rt);let ft=r.convert(x.format,x.colorSpace),Rt=r.convert(x.type),Mt=T(x.internalFormat,ft,Rt,x.colorSpace,x.isVideoTexture);Ct(J,x);let ut,N=x.mipmaps,M=x.isVideoTexture!==!0,Y=vt.__version===void 0||nt===!0,tt=q.dataReady,st=A(x,rt);if(x.isDepthTexture)Mt=_(x.format===Ci,x.type),Y&&(M?e.texStorage2D(i.TEXTURE_2D,1,Mt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,Mt,rt.width,rt.height,0,ft,Rt,null));else if(x.isDataTexture)if(N.length>0){M&&Y&&e.texStorage2D(i.TEXTURE_2D,st,Mt,N[0].width,N[0].height);for(let j=0,Q=N.length;j<Q;j++)ut=N[j],M?tt&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,ut.width,ut.height,ft,Rt,ut.data):e.texImage2D(i.TEXTURE_2D,j,Mt,ut.width,ut.height,0,ft,Rt,ut.data);x.generateMipmaps=!1}else M?(Y&&e.texStorage2D(i.TEXTURE_2D,st,Mt,rt.width,rt.height),tt&&Tt(x,rt,ft,Rt)):e.texImage2D(i.TEXTURE_2D,0,Mt,rt.width,rt.height,0,ft,Rt,rt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){M&&Y&&e.texStorage3D(i.TEXTURE_2D_ARRAY,st,Mt,N[0].width,N[0].height,rt.depth);for(let j=0,Q=N.length;j<Q;j++)if(ut=N[j],x.format!==ke)if(ft!==null)if(M){if(tt)if(x.layerUpdates.size>0){let St=ua(ut.width,ut.height,x.format,x.type);for(let Ot of x.layerUpdates){let te=ut.data.subarray(Ot*St/ut.data.BYTES_PER_ELEMENT,(Ot+1)*St/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,Ot,ut.width,ut.height,1,ft,te)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,ut.width,ut.height,rt.depth,ft,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Mt,ut.width,ut.height,rt.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else M?tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,ut.width,ut.height,rt.depth,ft,Rt,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,Mt,ut.width,ut.height,rt.depth,0,ft,Rt,ut.data)}else{M&&Y&&e.texStorage2D(i.TEXTURE_2D,st,Mt,N[0].width,N[0].height);for(let j=0,Q=N.length;j<Q;j++)ut=N[j],x.format!==ke?ft!==null?M?tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,ut.width,ut.height,ft,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,j,Mt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):M?tt&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,ut.width,ut.height,ft,Rt,ut.data):e.texImage2D(i.TEXTURE_2D,j,Mt,ut.width,ut.height,0,ft,Rt,ut.data)}else if(x.isDataArrayTexture)if(M){if(Y&&e.texStorage3D(i.TEXTURE_2D_ARRAY,st,Mt,rt.width,rt.height,rt.depth),tt)if(x.layerUpdates.size>0){let j=ua(rt.width,rt.height,x.format,x.type);for(let Q of x.layerUpdates){let St=rt.data.subarray(Q*j/rt.data.BYTES_PER_ELEMENT,(Q+1)*j/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,rt.width,rt.height,1,ft,Rt,St)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,ft,Rt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Mt,rt.width,rt.height,rt.depth,0,ft,Rt,rt.data);else if(x.isData3DTexture)M?(Y&&e.texStorage3D(i.TEXTURE_3D,st,Mt,rt.width,rt.height,rt.depth),tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,ft,Rt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,Mt,rt.width,rt.height,rt.depth,0,ft,Rt,rt.data);else if(x.isFramebufferTexture){if(Y)if(M)e.texStorage2D(i.TEXTURE_2D,st,Mt,rt.width,rt.height);else{let j=rt.width,Q=rt.height;for(let St=0;St<st;St++)e.texImage2D(i.TEXTURE_2D,St,Mt,j,Q,0,ft,Rt,null),j>>=1,Q>>=1}}else if(N.length>0){if(M&&Y){let j=re(N[0]);e.texStorage2D(i.TEXTURE_2D,st,Mt,j.width,j.height)}for(let j=0,Q=N.length;j<Q;j++)ut=N[j],M?tt&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,ft,Rt,ut):e.texImage2D(i.TEXTURE_2D,j,Mt,ft,Rt,ut);x.generateMipmaps=!1}else if(M){if(Y){let j=re(rt);e.texStorage2D(i.TEXTURE_2D,st,Mt,j.width,j.height)}tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Rt,rt)}else e.texImage2D(i.TEXTURE_2D,0,Mt,ft,Rt,rt);y(x)&&c(J),vt.__version=q.version,x.onUpdate&&x.onUpdate(x)}v.__version=x.version}function H(v,x,O){if(x.image.length!==6)return;let J=Nt(v,x),nt=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+O);let q=n.get(nt);if(nt.version!==q.__version||J===!0){e.activeTexture(i.TEXTURE0+O);let vt=qt.getPrimaries(qt.workingColorSpace),ct=x.colorSpace===Sn?null:qt.getPrimaries(x.colorSpace),xt=x.colorSpace===Sn||vt===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let gt=x.isCompressedTexture||x.image[0].isCompressedTexture,rt=x.image[0]&&x.image[0].isDataTexture,ft=[];for(let Q=0;Q<6;Q++)!gt&&!rt?ft[Q]=g(x.image[Q],!0,s.maxCubemapSize):ft[Q]=rt?x.image[Q].image:x.image[Q],ft[Q]=ee(x,ft[Q]);let Rt=ft[0],Mt=r.convert(x.format,x.colorSpace),ut=r.convert(x.type),N=T(x.internalFormat,Mt,ut,x.colorSpace),M=x.isVideoTexture!==!0,Y=q.__version===void 0||J===!0,tt=nt.dataReady,st=A(x,Rt);Ct(i.TEXTURE_CUBE_MAP,x);let j;if(gt){M&&Y&&e.texStorage2D(i.TEXTURE_CUBE_MAP,st,N,Rt.width,Rt.height);for(let Q=0;Q<6;Q++){j=ft[Q].mipmaps;for(let St=0;St<j.length;St++){let Ot=j[St];x.format!==ke?Mt!==null?M?tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St,0,0,Ot.width,Ot.height,Mt,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St,N,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):M?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St,0,0,Ot.width,Ot.height,Mt,ut,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St,N,Ot.width,Ot.height,0,Mt,ut,Ot.data)}}}else{if(j=x.mipmaps,M&&Y){j.length>0&&st++;let Q=re(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,st,N,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(rt){M?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ft[Q].width,ft[Q].height,Mt,ut,ft[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,N,ft[Q].width,ft[Q].height,0,Mt,ut,ft[Q].data);for(let St=0;St<j.length;St++){let te=j[St].image[Q].image;M?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St+1,0,0,te.width,te.height,Mt,ut,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St+1,N,te.width,te.height,0,Mt,ut,te.data)}}else{M?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Mt,ut,ft[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,N,Mt,ut,ft[Q]);for(let St=0;St<j.length;St++){let Ot=j[St];M?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St+1,0,0,Mt,ut,Ot.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St+1,N,Mt,ut,Ot.image[Q])}}}y(x)&&c(i.TEXTURE_CUBE_MAP),q.__version=nt.version,x.onUpdate&&x.onUpdate(x)}v.__version=x.version}function ot(v,x,O,J,nt,q){let vt=r.convert(O.format,O.colorSpace),ct=r.convert(O.type),xt=T(O.internalFormat,vt,ct,O.colorSpace),gt=n.get(x),rt=n.get(O);if(rt.__renderTarget=x,!gt.__hasExternalTextures){let ft=Math.max(1,x.width>>q),Rt=Math.max(1,x.height>>q);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,q,xt,ft,Rt,x.depth,0,vt,ct,null):e.texImage2D(nt,q,xt,ft,Rt,0,vt,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,v),bt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,nt,rt.__webglTexture,0,Gt(x)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,nt,rt.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(v,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,v),x.depthBuffer){let J=x.depthTexture,nt=J&&J.isDepthTexture?J.type:null,q=_(x.stencilBuffer,nt),vt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=Gt(x);bt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,q,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,q,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,v)}else{let J=x.textures;for(let nt=0;nt<J.length;nt++){let q=J[nt],vt=r.convert(q.format,q.colorSpace),ct=r.convert(q.type),xt=T(q.internalFormat,vt,ct,q.colorSpace),gt=Gt(x);O&&bt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,xt,x.width,x.height):bt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,xt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,xt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(v,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,v),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(x.depthTexture);J.__renderTarget=x,(!J.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),$(x.depthTexture,0);let nt=J.__webglTexture,q=Gt(x);if(x.depthTexture.format===bi)bt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(x.depthTexture.format===Ci)bt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Ft(v){let x=n.get(v),O=v.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==v.depthTexture){let J=v.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),J){let nt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,J.removeEventListener("dispose",nt)};J.addEventListener("dispose",nt),x.__depthDisposeCallback=nt}x.__boundDepthTexture=J}if(v.depthTexture&&!x.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let J=v.texture.mipmaps;J&&J.length>0?ht(x.__webglFramebuffer[0],v):ht(x.__webglFramebuffer,v)}else if(O){x.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[J]),x.__webglDepthbuffer[J]===void 0)x.__webglDepthbuffer[J]=i.createRenderbuffer(),lt(x.__webglDepthbuffer[J],v,!1);else{let nt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,q)}}else{let J=v.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),lt(x.__webglDepthbuffer,v,!1);else{let nt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(v,x,O){let J=n.get(v);x!==void 0&&ot(J.__webglFramebuffer,v,v.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Ft(v)}function C(v){let x=v.texture,O=n.get(v),J=n.get(x);v.addEventListener("dispose",P);let nt=v.textures,q=v.isWebGLCubeRenderTarget===!0,vt=nt.length>1;if(vt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=x.version,o.memory.textures++),q){O.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer[ct]=[];for(let xt=0;xt<x.mipmaps.length;xt++)O.__webglFramebuffer[ct][xt]=i.createFramebuffer()}else O.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer=[];for(let ct=0;ct<x.mipmaps.length;ct++)O.__webglFramebuffer[ct]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(vt)for(let ct=0,xt=nt.length;ct<xt;ct++){let gt=n.get(nt[ct]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),o.memory.textures++)}if(v.samples>0&&bt(v)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ct=0;ct<nt.length;ct++){let xt=nt[ct];O.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ct]);let gt=r.convert(xt.format,xt.colorSpace),rt=r.convert(xt.type),ft=T(xt.internalFormat,gt,rt,xt.colorSpace,v.isXRRenderTarget===!0),Rt=Gt(v);i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,ft,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,O.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),v.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(O.__webglDepthRenderbuffer,v,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,x);for(let ct=0;ct<6;ct++)if(x.mipmaps&&x.mipmaps.length>0)for(let xt=0;xt<x.mipmaps.length;xt++)ot(O.__webglFramebuffer[ct][xt],v,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,xt);else ot(O.__webglFramebuffer[ct],v,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);y(x)&&c(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let ct=0,xt=nt.length;ct<xt;ct++){let gt=nt[ct],rt=n.get(gt),ft=i.TEXTURE_2D;(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(ft=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,rt.__webglTexture),Ct(ft,gt),ot(O.__webglFramebuffer,v,gt,i.COLOR_ATTACHMENT0+ct,ft,0),y(gt)&&c(ft)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(ct=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,J.__webglTexture),Ct(ct,x),x.mipmaps&&x.mipmaps.length>0)for(let xt=0;xt<x.mipmaps.length;xt++)ot(O.__webglFramebuffer[xt],v,x,i.COLOR_ATTACHMENT0,ct,xt);else ot(O.__webglFramebuffer,v,x,i.COLOR_ATTACHMENT0,ct,0);y(x)&&c(ct),e.unbindTexture()}v.depthBuffer&&Ft(v)}function Yt(v){let x=v.textures;for(let O=0,J=x.length;O<J;O++){let nt=x[O];if(y(nt)){let q=E(v),vt=n.get(nt).__webglTexture;e.bindTexture(q,vt),c(q),e.unbindTexture()}}}let Dt=[],Et=[];function dt(v){if(v.samples>0){if(bt(v)===!1){let x=v.textures,O=v.width,J=v.height,nt=i.COLOR_BUFFER_BIT,q=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(v),ct=x.length>1;if(ct)for(let gt=0;gt<x.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer);let xt=v.texture.mipmaps;xt&&xt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let gt=0;gt<x.length;gt++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[gt]);let rt=n.get(x[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,O,J,0,0,O,J,nt,i.NEAREST),h===!0&&(Dt.length=0,Et.length=0,Dt.push(i.COLOR_ATTACHMENT0+gt),v.depthBuffer&&v.resolveDepthBuffer===!1&&(Dt.push(q),Et.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Et)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let gt=0;gt<x.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[gt]);let rt=n.get(x[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.resolveDepthBuffer===!1&&h){let x=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Gt(v){return Math.min(s.maxSamples,v.samples)}function bt(v){let x=n.get(v);return v.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Pt(v){let x=o.render.frame;u.get(v)!==x&&(u.set(v,x),v.update())}function ee(v,x){let O=v.colorSpace,J=v.format,nt=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||O!==Zn&&O!==Sn&&(qt.getTransfer(O)===Kt?(J!==ke||nt!==Ke)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),x}function re(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(l.width=v.naturalWidth||v.width,l.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(l.width=v.displayWidth,l.height=v.displayHeight):(l.width=v.width,l.height=v.height),l}this.allocateTextureUnit=X,this.resetTextureUnits=k,this.setTexture2D=$,this.setTexture2DArray=F,this.setTexture3D=K,this.setTextureCube=L,this.rebindTextures=se,this.setupRenderTarget=C,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=bt}function Uf(i,t){function e(n,s=Sn){let r,o=qt.getTransfer(s);if(n===Ke)return i.UNSIGNED_BYTE;if(n===gr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$o)return i.BYTE;if(n===Ko)return i.SHORT;if(n===Ti)return i.UNSIGNED_SHORT;if(n===br)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===Ei)return i.HALF_FLOAT;if(n===ta)return i.ALPHA;if(n===ea)return i.RGB;if(n===ke)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===Ci)return i.DEPTH_STENCIL;if(n===na)return i.RED;if(n===Sr)return i.RED_INTEGER;if(n===ia)return i.RG;if(n===_r)return i.RG_INTEGER;if(n===vr)return i.RGBA_INTEGER;if(n===as||n===ls||n===hs||n===cs)if(o===Kt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===as)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ls)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===as)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ls)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mr||n===Tr||n===Er||n===Ar)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Er)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ar)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cr||n===Rr||n===Ir)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cr||n===Rr)return o===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ir)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pr||n===Lr||n===Dr||n===Ur||n===Nr||n===Fr||n===Or||n===Br||n===Gr||n===kr||n===zr||n===Vr||n===Hr||n===Wr)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pr)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lr)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dr)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ur)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nr)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fr)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Or)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Br)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gr)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kr)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zr)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vr)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hr)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wr)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xr||n===qr||n===Yr)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xr)return o===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zr||n===Jr||n===$r||n===Kr)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$r)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ai?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Nf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ff=`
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

}`,Ma=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qi(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $e({vertexShader:Nf,fragmentShader:Ff,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new ji(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ta=class extends mn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",h=1,l=null,u=null,p=null,d=null,f=null,m=null,g=typeof XRWebGLBinding<"u",y=new Ma,c={},E=e.getContextAttributes(),T=null,_=null,A=[],R=[],P=new Jt,B=null,S=new ve;S.viewport=new le;let w=new ve;w.viewport=new le;let I=[S,w],k=new ar,X=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let H=A[W];return H===void 0&&(H=new _i,A[W]=H),H.getTargetRaySpace()},this.getControllerGrip=function(W){let H=A[W];return H===void 0&&(H=new _i,A[W]=H),H.getGripSpace()},this.getHand=function(W){let H=A[W];return H===void 0&&(H=new _i,A[W]=H),H.getHandSpace()};function $(W){let H=R.indexOf(W.inputSource);if(H===-1)return;let ot=A[H];ot!==void 0&&(ot.update(W.inputSource,W.frame,l||o),ot.dispatchEvent({type:W.type,data:W.inputSource}))}function F(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",K);for(let W=0;W<A.length;W++){let H=R[W];H!==null&&(R[W]=null,A[W].disconnect(H))}X=null,Z=null,y.reset();for(let W in c)delete c[W];t.setRenderTarget(T),f=null,d=null,p=null,s=null,_=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(B),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return p===null&&g&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",F),s.addEventListener("inputsourceschange",K),E.xrCompatible!==!0&&await e.makeXRCompatible(),B=t.getPixelRatio(),t.getSize(P),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,lt=null,ht=null;E.depth&&(ht=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=E.stencil?Ci:bi,lt=E.stencil?Ai:On);let Ft={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new tn(d.textureWidth,d.textureHeight,{format:ke,type:Ke,depthTexture:new Ki(d.textureWidth,d.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ot={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new tn(f.framebufferWidth,f.framebufferHeight,{format:ke,type:Ke,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(h),l=null,o=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function K(W){for(let H=0;H<W.removed.length;H++){let ot=W.removed[H],lt=R.indexOf(ot);lt>=0&&(R[lt]=null,A[lt].disconnect(ot))}for(let H=0;H<W.added.length;H++){let ot=W.added[H],lt=R.indexOf(ot);if(lt===-1){for(let Ft=0;Ft<A.length;Ft++)if(Ft>=R.length){R.push(ot),lt=Ft;break}else if(R[Ft]===null){R[Ft]=ot,lt=Ft;break}if(lt===-1)break}let ht=A[lt];ht&&ht.connect(ot)}}let L=new G,et=new G;function it(W,H,ot){L.setFromMatrixPosition(H.matrixWorld),et.setFromMatrixPosition(ot.matrixWorld);let lt=L.distanceTo(et),ht=H.projectionMatrix.elements,Ft=ot.projectionMatrix.elements,se=ht[14]/(ht[10]-1),C=ht[14]/(ht[10]+1),Yt=(ht[9]+1)/ht[5],Dt=(ht[9]-1)/ht[5],Et=(ht[8]-1)/ht[0],dt=(Ft[8]+1)/Ft[0],Gt=se*Et,bt=se*dt,Pt=lt/(-Et+dt),ee=Pt*-Et;if(H.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ee),W.translateZ(Pt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),ht[10]===-1)W.projectionMatrix.copy(H.projectionMatrix),W.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let re=se+Pt,v=C+Pt,x=Gt-ee,O=bt+(lt-ee),J=Yt*C/v*re,nt=Dt*C/v*re;W.projectionMatrix.makePerspective(x,O,J,nt,re,v),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function mt(W,H){H===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(H.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let H=W.near,ot=W.far;y.texture!==null&&(y.depthNear>0&&(H=y.depthNear),y.depthFar>0&&(ot=y.depthFar)),k.near=w.near=S.near=H,k.far=w.far=S.far=ot,(X!==k.near||Z!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),X=k.near,Z=k.far),k.layers.mask=W.layers.mask|6,S.layers.mask=k.layers.mask&3,w.layers.mask=k.layers.mask&5;let lt=W.parent,ht=k.cameras;mt(k,lt);for(let Ft=0;Ft<ht.length;Ft++)mt(ht[Ft],lt);ht.length===2?it(k,S,w):k.projectionMatrix.copy(S.projectionMatrix),Ct(W,k,lt)};function Ct(W,H,ot){ot===null?W.matrix.copy(H.matrixWorld):(W.matrix.copy(ot.matrixWorld),W.matrix.invert(),W.matrix.multiply(H.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(H.projectionMatrix),W.projectionMatrixInverse.copy(H.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Hs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return h},this.setFoveation=function(W){h=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(k)},this.getCameraTexture=function(W){return c[W]};let Nt=null;function Xt(W,H){if(u=H.getViewerPose(l||o),m=H,u!==null){let ot=u.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let lt=!1;ot.length!==k.cameras.length&&(k.cameras.length=0,lt=!0);for(let C=0;C<ot.length;C++){let Yt=ot[C],Dt=null;if(f!==null)Dt=f.getViewport(Yt);else{let dt=p.getViewSubImage(d,Yt);Dt=dt.viewport,C===0&&(t.setRenderTargetTextures(_,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(_))}let Et=I[C];Et===void 0&&(Et=new ve,Et.layers.enable(C),Et.viewport=new le,I[C]=Et),Et.matrix.fromArray(Yt.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(Yt.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),C===0&&(k.matrix.copy(Et.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),lt===!0&&k.cameras.push(Et)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){p=n.getBinding();let C=p.getDepthInformation(ot[0]);C&&C.isValid&&C.texture&&y.init(C,s.renderState)}if(ht&&ht.includes("camera-access")&&g){t.state.unbindTexture(),p=n.getBinding();for(let C=0;C<ot.length;C++){let Yt=ot[C].camera;if(Yt){let Dt=c[Yt];Dt||(Dt=new Qi,c[Yt]=Dt);let Et=p.getCameraImage(Yt);Dt.sourceTexture=Et}}}}for(let ot=0;ot<A.length;ot++){let lt=R[ot],ht=A[ot];lt!==null&&ht!==void 0&&ht.update(lt,H,l||o)}Nt&&Nt(W,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),m=null}let Tt=new mh;Tt.setAnimationLoop(Xt),this.setAnimationLoop=function(W){Nt=W},this.dispose=function(){}}},ei=new Je,Of=new ce;function Bf(i,t){function e(y,c){y.matrixAutoUpdate===!0&&y.updateMatrix(),c.value.copy(y.matrix)}function n(y,c){c.color.getRGB(y.fogColor.value,la(i)),c.isFog?(y.fogNear.value=c.near,y.fogFar.value=c.far):c.isFogExp2&&(y.fogDensity.value=c.density)}function s(y,c,E,T,_){c.isMeshBasicMaterial||c.isMeshLambertMaterial?r(y,c):c.isMeshToonMaterial?(r(y,c),p(y,c)):c.isMeshPhongMaterial?(r(y,c),u(y,c)):c.isMeshStandardMaterial?(r(y,c),d(y,c),c.isMeshPhysicalMaterial&&f(y,c,_)):c.isMeshMatcapMaterial?(r(y,c),m(y,c)):c.isMeshDepthMaterial?r(y,c):c.isMeshDistanceMaterial?(r(y,c),g(y,c)):c.isMeshNormalMaterial?r(y,c):c.isLineBasicMaterial?(o(y,c),c.isLineDashedMaterial&&a(y,c)):c.isPointsMaterial?h(y,c,E,T):c.isSpriteMaterial?l(y,c):c.isShadowMaterial?(y.color.value.copy(c.color),y.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function r(y,c){y.opacity.value=c.opacity,c.color&&y.diffuse.value.copy(c.color),c.emissive&&y.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(y.map.value=c.map,e(c.map,y.mapTransform)),c.alphaMap&&(y.alphaMap.value=c.alphaMap,e(c.alphaMap,y.alphaMapTransform)),c.bumpMap&&(y.bumpMap.value=c.bumpMap,e(c.bumpMap,y.bumpMapTransform),y.bumpScale.value=c.bumpScale,c.side===we&&(y.bumpScale.value*=-1)),c.normalMap&&(y.normalMap.value=c.normalMap,e(c.normalMap,y.normalMapTransform),y.normalScale.value.copy(c.normalScale),c.side===we&&y.normalScale.value.negate()),c.displacementMap&&(y.displacementMap.value=c.displacementMap,e(c.displacementMap,y.displacementMapTransform),y.displacementScale.value=c.displacementScale,y.displacementBias.value=c.displacementBias),c.emissiveMap&&(y.emissiveMap.value=c.emissiveMap,e(c.emissiveMap,y.emissiveMapTransform)),c.specularMap&&(y.specularMap.value=c.specularMap,e(c.specularMap,y.specularMapTransform)),c.alphaTest>0&&(y.alphaTest.value=c.alphaTest);let E=t.get(c),T=E.envMap,_=E.envMapRotation;T&&(y.envMap.value=T,ei.copy(_),ei.x*=-1,ei.y*=-1,ei.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),y.envMapRotation.value.setFromMatrix4(Of.makeRotationFromEuler(ei)),y.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=c.reflectivity,y.ior.value=c.ior,y.refractionRatio.value=c.refractionRatio),c.lightMap&&(y.lightMap.value=c.lightMap,y.lightMapIntensity.value=c.lightMapIntensity,e(c.lightMap,y.lightMapTransform)),c.aoMap&&(y.aoMap.value=c.aoMap,y.aoMapIntensity.value=c.aoMapIntensity,e(c.aoMap,y.aoMapTransform))}function o(y,c){y.diffuse.value.copy(c.color),y.opacity.value=c.opacity,c.map&&(y.map.value=c.map,e(c.map,y.mapTransform))}function a(y,c){y.dashSize.value=c.dashSize,y.totalSize.value=c.dashSize+c.gapSize,y.scale.value=c.scale}function h(y,c,E,T){y.diffuse.value.copy(c.color),y.opacity.value=c.opacity,y.size.value=c.size*E,y.scale.value=T*.5,c.map&&(y.map.value=c.map,e(c.map,y.uvTransform)),c.alphaMap&&(y.alphaMap.value=c.alphaMap,e(c.alphaMap,y.alphaMapTransform)),c.alphaTest>0&&(y.alphaTest.value=c.alphaTest)}function l(y,c){y.diffuse.value.copy(c.color),y.opacity.value=c.opacity,y.rotation.value=c.rotation,c.map&&(y.map.value=c.map,e(c.map,y.mapTransform)),c.alphaMap&&(y.alphaMap.value=c.alphaMap,e(c.alphaMap,y.alphaMapTransform)),c.alphaTest>0&&(y.alphaTest.value=c.alphaTest)}function u(y,c){y.specular.value.copy(c.specular),y.shininess.value=Math.max(c.shininess,1e-4)}function p(y,c){c.gradientMap&&(y.gradientMap.value=c.gradientMap)}function d(y,c){y.metalness.value=c.metalness,c.metalnessMap&&(y.metalnessMap.value=c.metalnessMap,e(c.metalnessMap,y.metalnessMapTransform)),y.roughness.value=c.roughness,c.roughnessMap&&(y.roughnessMap.value=c.roughnessMap,e(c.roughnessMap,y.roughnessMapTransform)),c.envMap&&(y.envMapIntensity.value=c.envMapIntensity)}function f(y,c,E){y.ior.value=c.ior,c.sheen>0&&(y.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),y.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(y.sheenColorMap.value=c.sheenColorMap,e(c.sheenColorMap,y.sheenColorMapTransform)),c.sheenRoughnessMap&&(y.sheenRoughnessMap.value=c.sheenRoughnessMap,e(c.sheenRoughnessMap,y.sheenRoughnessMapTransform))),c.clearcoat>0&&(y.clearcoat.value=c.clearcoat,y.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(y.clearcoatMap.value=c.clearcoatMap,e(c.clearcoatMap,y.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,e(c.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(y.clearcoatNormalMap.value=c.clearcoatNormalMap,e(c.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===we&&y.clearcoatNormalScale.value.negate())),c.dispersion>0&&(y.dispersion.value=c.dispersion),c.iridescence>0&&(y.iridescence.value=c.iridescence,y.iridescenceIOR.value=c.iridescenceIOR,y.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(y.iridescenceMap.value=c.iridescenceMap,e(c.iridescenceMap,y.iridescenceMapTransform)),c.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=c.iridescenceThicknessMap,e(c.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),c.transmission>0&&(y.transmission.value=c.transmission,y.transmissionSamplerMap.value=E.texture,y.transmissionSamplerSize.value.set(E.width,E.height),c.transmissionMap&&(y.transmissionMap.value=c.transmissionMap,e(c.transmissionMap,y.transmissionMapTransform)),y.thickness.value=c.thickness,c.thicknessMap&&(y.thicknessMap.value=c.thicknessMap,e(c.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=c.attenuationDistance,y.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(y.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(y.anisotropyMap.value=c.anisotropyMap,e(c.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=c.specularIntensity,y.specularColor.value.copy(c.specularColor),c.specularColorMap&&(y.specularColorMap.value=c.specularColorMap,e(c.specularColorMap,y.specularColorMapTransform)),c.specularIntensityMap&&(y.specularIntensityMap.value=c.specularIntensityMap,e(c.specularIntensityMap,y.specularIntensityMapTransform))}function m(y,c){c.matcap&&(y.matcap.value=c.matcap)}function g(y,c){let E=t.get(c).light;y.referencePosition.value.setFromMatrixPosition(E.matrixWorld),y.nearDistance.value=E.shadow.camera.near,y.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gf(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(E,T){let _=T.program;n.uniformBlockBinding(E,_)}function l(E,T){let _=s[E.id];_===void 0&&(m(E),_=u(E),s[E.id]=_,E.addEventListener("dispose",y));let A=T.program;n.updateUBOMapping(E,A);let R=t.render.frame;r[E.id]!==R&&(d(E),r[E.id]=R)}function u(E){let T=p();E.__bindingPointIndex=T;let _=i.createBuffer(),A=E.__size,R=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,_),_}function p(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let T=s[E.id],_=E.uniforms,A=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let R=0,P=_.length;R<P;R++){let B=Array.isArray(_[R])?_[R]:[_[R]];for(let S=0,w=B.length;S<w;S++){let I=B[S];if(f(I,R,S,A)===!0){let k=I.__offset,X=Array.isArray(I.value)?I.value:[I.value],Z=0;for(let $=0;$<X.length;$++){let F=X[$],K=g(F);typeof F=="number"||typeof F=="boolean"?(I.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,k+Z,I.__data)):F.isMatrix3?(I.__data[0]=F.elements[0],I.__data[1]=F.elements[1],I.__data[2]=F.elements[2],I.__data[3]=0,I.__data[4]=F.elements[3],I.__data[5]=F.elements[4],I.__data[6]=F.elements[5],I.__data[7]=0,I.__data[8]=F.elements[6],I.__data[9]=F.elements[7],I.__data[10]=F.elements[8],I.__data[11]=0):(F.toArray(I.__data,Z),Z+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(E,T,_,A){let R=E.value,P=T+"_"+_;if(A[P]===void 0)return typeof R=="number"||typeof R=="boolean"?A[P]=R:A[P]=R.clone(),!0;{let B=A[P];if(typeof R=="number"||typeof R=="boolean"){if(B!==R)return A[P]=R,!0}else if(B.equals(R)===!1)return B.copy(R),!0}return!1}function m(E){let T=E.uniforms,_=0,A=16;for(let P=0,B=T.length;P<B;P++){let S=Array.isArray(T[P])?T[P]:[T[P]];for(let w=0,I=S.length;w<I;w++){let k=S[w],X=Array.isArray(k.value)?k.value:[k.value];for(let Z=0,$=X.length;Z<$;Z++){let F=X[Z],K=g(F),L=_%A,et=L%K.boundary,it=L+et;_+=et,it!==0&&A-it<K.storage&&(_+=A-it),k.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=K.storage}}}let R=_%A;return R>0&&(_+=A-R),E.__size=_,E.__cache={},this}function g(E){let T={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(T.boundary=4,T.storage=4):E.isVector2?(T.boundary=8,T.storage=8):E.isVector3||E.isColor?(T.boundary=16,T.storage=12):E.isVector4?(T.boundary=16,T.storage=16):E.isMatrix3?(T.boundary=48,T.storage=48):E.isMatrix4?(T.boundary=64,T.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),T}function y(E){let T=E.target;T.removeEventListener("dispose",y);let _=o.indexOf(T.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function c(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:h,update:l,dispose:c}}var no=class{constructor(t={}){let{canvas:e=Vl(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),g=new Int32Array(4),y=null,c=null,E=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,A=!1;this._outputColorSpace=Ie;let R=0,P=0,B=null,S=-1,w=null,I=new le,k=new le,X=null,Z=new zt(0),$=0,F=e.width,K=e.height,L=1,et=null,it=null,mt=new le(0,0,F,K),Ct=new le(0,0,F,K),Nt=!1,Xt=new vi,Tt=!1,W=!1,H=new ce,ot=new G,lt=new le,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ft=!1;function se(){return B===null?L:1}let C=n;function Yt(b,D){return e.getContext(b,D)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",st,!1),e.addEventListener("webglcontextcreationerror",j,!1),C===null){let D="webgl2";if(C=Yt(D,b),C===null)throw Yt(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Dt,Et,dt,Gt,bt,Pt,ee,re,v,x,O,J,nt,q,vt,ct,xt,gt,rt,ft,Rt,Mt,ut,N;function M(){Dt=new nd(C),Dt.init(),Mt=new Uf(C,Dt),Et=new Jp(C,Dt,t,Mt),dt=new Lf(C,Dt),Et.reversedDepthBuffer&&d&&dt.buffers.depth.setReversed(!0),Gt=new rd(C),bt=new gf,Pt=new Df(C,Dt,dt,bt,Et,Mt,Gt),ee=new Kp(_),re=new ed(_),v=new uc(C),ut=new Yp(C,v),x=new id(C,v,Gt,ut),O=new ad(C,x,v,Gt),rt=new od(C,Et,Pt),ct=new $p(bt),J=new bf(_,ee,re,Dt,Et,ut,ct),nt=new Bf(_,bt),q=new Sf,vt=new Af(Dt),gt=new qp(_,ee,re,dt,O,f,h),xt=new If(_,O,Et),N=new Gf(C,Gt,Et,dt),ft=new Zp(C,Dt,Gt),Rt=new sd(C,Dt,Gt),Gt.programs=J.programs,_.capabilities=Et,_.extensions=Dt,_.properties=bt,_.renderLists=q,_.shadowMap=xt,_.state=dt,_.info=Gt}M();let Y=new Ta(_,C);this.xr=Y,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let b=Dt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Dt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(b){b!==void 0&&(L=b,this.setSize(F,K,!1))},this.getSize=function(b){return b.set(F,K)},this.setSize=function(b,D,z=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=b,K=D,e.width=Math.floor(b*L),e.height=Math.floor(D*L),z===!0&&(e.style.width=b+"px",e.style.height=D+"px"),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(F*L,K*L).floor()},this.setDrawingBufferSize=function(b,D,z){F=b,K=D,L=z,e.width=Math.floor(b*z),e.height=Math.floor(D*z),this.setViewport(0,0,b,D)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(mt)},this.setViewport=function(b,D,z,V){b.isVector4?mt.set(b.x,b.y,b.z,b.w):mt.set(b,D,z,V),dt.viewport(I.copy(mt).multiplyScalar(L).round())},this.getScissor=function(b){return b.copy(Ct)},this.setScissor=function(b,D,z,V){b.isVector4?Ct.set(b.x,b.y,b.z,b.w):Ct.set(b,D,z,V),dt.scissor(k.copy(Ct).multiplyScalar(L).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(b){dt.setScissorTest(Nt=b)},this.setOpaqueSort=function(b){et=b},this.setTransparentSort=function(b){it=b},this.getClearColor=function(b){return b.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor(...arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha(...arguments)},this.clear=function(b=!0,D=!0,z=!0){let V=0;if(b){let U=!1;if(B!==null){let at=B.texture.format;U=at===vr||at===_r||at===Sr}if(U){let at=B.texture.type,yt=at===Ke||at===On||at===Ti||at===Ai||at===gr||at===wr,_t=gt.getClearColor(),wt=gt.getClearAlpha(),Lt=_t.r,Ut=_t.g,At=_t.b;yt?(m[0]=Lt,m[1]=Ut,m[2]=At,m[3]=wt,C.clearBufferuiv(C.COLOR,0,m)):(g[0]=Lt,g[1]=Ut,g[2]=At,g[3]=wt,C.clearBufferiv(C.COLOR,0,g))}else V|=C.COLOR_BUFFER_BIT}D&&(V|=C.DEPTH_BUFFER_BIT),z&&(V|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",st,!1),e.removeEventListener("webglcontextcreationerror",j,!1),gt.dispose(),q.dispose(),vt.dispose(),bt.dispose(),ee.dispose(),re.dispose(),O.dispose(),ut.dispose(),N.dispose(),J.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Qe),Y.removeEventListener("sessionend",Ia),Gn.stop()};function tt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function st(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let b=Gt.autoReset,D=xt.enabled,z=xt.autoUpdate,V=xt.needsUpdate,U=xt.type;M(),Gt.autoReset=b,xt.enabled=D,xt.autoUpdate=z,xt.needsUpdate=V,xt.type=U}function j(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Q(b){let D=b.target;D.removeEventListener("dispose",Q),St(D)}function St(b){Ot(b),bt.remove(b)}function Ot(b){let D=bt.get(b).programs;D!==void 0&&(D.forEach(function(z){J.releaseProgram(z)}),b.isShaderMaterial&&J.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,z,V,U,at){D===null&&(D=ht);let yt=U.isMesh&&U.matrixWorld.determinant()<0,_t=Eh(b,D,z,V,U);dt.setMaterial(V,yt);let wt=z.index,Lt=1;if(V.wireframe===!0){if(wt=x.getWireframeAttribute(z),wt===void 0)return;Lt=2}let Ut=z.drawRange,At=z.attributes.position,Ht=Ut.start*Lt,Qt=(Ut.start+Ut.count)*Lt;at!==null&&(Ht=Math.max(Ht,at.start*Lt),Qt=Math.min(Qt,(at.start+at.count)*Lt)),wt!==null?(Ht=Math.max(Ht,0),Qt=Math.min(Qt,wt.count)):At!=null&&(Ht=Math.max(Ht,0),Qt=Math.min(Qt,At.count));let he=Qt-Ht;if(he<0||he===1/0)return;ut.setup(U,V,_t,z,wt);let ne,jt=ft;if(wt!==null&&(ne=v.get(wt),jt=Rt,jt.setIndex(ne)),U.isMesh)V.wireframe===!0?(dt.setLineWidth(V.wireframeLinewidth*se()),jt.setMode(C.LINES)):jt.setMode(C.TRIANGLES);else if(U.isLine){let It=V.linewidth;It===void 0&&(It=1),dt.setLineWidth(It*se()),U.isLineSegments?jt.setMode(C.LINES):U.isLineLoop?jt.setMode(C.LINE_LOOP):jt.setMode(C.LINE_STRIP)}else U.isPoints?jt.setMode(C.POINTS):U.isSprite&&jt.setMode(C.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)gi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),jt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Dt.get("WEBGL_multi_draw"))jt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let It=U._multiDrawStarts,oe=U._multiDrawCounts,Zt=U._multiDrawCount,Ee=wt?v.get(wt).bytesPerElement:1,si=bt.get(V).currentProgram.getUniforms();for(let Ae=0;Ae<Zt;Ae++)si.setValue(C,"_gl_DrawID",Ae),jt.render(It[Ae]/Ee,oe[Ae])}else if(U.isInstancedMesh)jt.renderInstances(Ht,he,U.count);else if(z.isInstancedBufferGeometry){let It=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,oe=Math.min(z.instanceCount,It);jt.renderInstances(Ht,he,oe)}else jt.render(Ht,he)};function te(b,D,z){b.transparent===!0&&b.side===nn&&b.forceSinglePass===!1?(b.side=we,b.needsUpdate=!0,bs(b,D,z),b.side=yn,b.needsUpdate=!0,bs(b,D,z),b.side=nn):bs(b,D,z)}this.compile=function(b,D,z=null){z===null&&(z=b),c=vt.get(z),c.init(D),T.push(c),z.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(c.pushLight(U),U.castShadow&&c.pushShadow(U))}),b!==z&&b.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(c.pushLight(U),U.castShadow&&c.pushShadow(U))}),c.setupLights();let V=new Set;return b.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let at=U.material;if(at)if(Array.isArray(at))for(let yt=0;yt<at.length;yt++){let _t=at[yt];te(_t,z,U),V.add(_t)}else te(at,z,U),V.add(at)}),c=T.pop(),V},this.compileAsync=function(b,D,z=null){let V=this.compile(b,D,z);return new Promise(U=>{function at(){if(V.forEach(function(yt){bt.get(yt).currentProgram.isReady()&&V.delete(yt)}),V.size===0){U(b);return}setTimeout(at,10)}Dt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let $t=null;function an(b){$t&&$t(b)}function Qe(){Gn.stop()}function Ia(){Gn.start()}let Gn=new mh;Gn.setAnimationLoop(an),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(b){$t=b,Y.setAnimationLoop(b),b===null?Gn.stop():Gn.start()},Y.addEventListener("sessionstart",Qe),Y.addEventListener("sessionend",Ia),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(D),D=Y.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,D,B),c=vt.get(b,T.length),c.init(D),T.push(c),H.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Xt.setFromProjectionMatrix(H,Ye,D.reversedDepth),W=this.localClippingEnabled,Tt=ct.init(this.clippingPlanes,W),y=q.get(b,E.length),y.init(),E.push(y),Y.enabled===!0&&Y.isPresenting===!0){let at=_.xr.getDepthSensingMesh();at!==null&&lo(at,D,-1/0,_.sortObjects)}lo(b,D,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(et,it),Ft=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Ft&&gt.addToRenderList(y,b),this.info.render.frame++,Tt===!0&&ct.beginShadows();let z=c.state.shadowsArray;xt.render(z,b,D),Tt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=y.opaque,U=y.transmissive;if(c.setupLights(),D.isArrayCamera){let at=D.cameras;if(U.length>0)for(let yt=0,_t=at.length;yt<_t;yt++){let wt=at[yt];La(V,U,b,wt)}Ft&&gt.render(b);for(let yt=0,_t=at.length;yt<_t;yt++){let wt=at[yt];Pa(y,b,wt,wt.viewport)}}else U.length>0&&La(V,U,b,D),Ft&&gt.render(b),Pa(y,b,D);B!==null&&P===0&&(Pt.updateMultisampleRenderTarget(B),Pt.updateRenderTargetMipmap(B)),b.isScene===!0&&b.onAfterRender(_,b,D),ut.resetDefaultState(),S=-1,w=null,T.pop(),T.length>0?(c=T[T.length-1],Tt===!0&&ct.setGlobalState(_.clippingPlanes,c.state.camera)):c=null,E.pop(),E.length>0?y=E[E.length-1]:y=null};function lo(b,D,z,V){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)c.pushLight(b),b.castShadow&&c.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Xt.intersectsSprite(b)){V&&lt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(H);let yt=O.update(b),_t=b.material;_t.visible&&y.push(b,yt,_t,z,lt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Xt.intersectsObject(b))){let yt=O.update(b),_t=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),lt.copy(b.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),lt.copy(yt.boundingSphere.center)),lt.applyMatrix4(b.matrixWorld).applyMatrix4(H)),Array.isArray(_t)){let wt=yt.groups;for(let Lt=0,Ut=wt.length;Lt<Ut;Lt++){let At=wt[Lt],Ht=_t[At.materialIndex];Ht&&Ht.visible&&y.push(b,yt,Ht,z,lt.z,At)}}else _t.visible&&y.push(b,yt,_t,z,lt.z,null)}}let at=b.children;for(let yt=0,_t=at.length;yt<_t;yt++)lo(at[yt],D,z,V)}function Pa(b,D,z,V){let U=b.opaque,at=b.transmissive,yt=b.transparent;c.setupLightsView(z),Tt===!0&&ct.setGlobalState(_.clippingPlanes,z),V&&dt.viewport(I.copy(V)),U.length>0&&xs(U,D,z),at.length>0&&xs(at,D,z),yt.length>0&&xs(yt,D,z),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function La(b,D,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;c.state.transmissionRenderTarget[V.id]===void 0&&(c.state.transmissionRenderTarget[V.id]=new tn(1,1,{generateMipmaps:!0,type:Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float")?Ei:Ke,minFilter:Fn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace}));let at=c.state.transmissionRenderTarget[V.id],yt=V.viewport||I;at.setSize(yt.z*_.transmissionResolutionScale,yt.w*_.transmissionResolutionScale);let _t=_.getRenderTarget(),wt=_.getActiveCubeFace(),Lt=_.getActiveMipmapLevel();_.setRenderTarget(at),_.getClearColor(Z),$=_.getClearAlpha(),$<1&&_.setClearColor(16777215,.5),_.clear(),Ft&&gt.render(z);let Ut=_.toneMapping;_.toneMapping=wn;let At=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),c.setupLightsView(V),Tt===!0&&ct.setGlobalState(_.clippingPlanes,V),xs(b,z,V),Pt.updateMultisampleRenderTarget(at),Pt.updateRenderTargetMipmap(at),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Qt=0,he=D.length;Qt<he;Qt++){let ne=D[Qt],jt=ne.object,It=ne.geometry,oe=ne.material,Zt=ne.group;if(oe.side===nn&&jt.layers.test(V.layers)){let Ee=oe.side;oe.side=we,oe.needsUpdate=!0,Da(jt,z,V,It,oe,Zt),oe.side=Ee,oe.needsUpdate=!0,Ht=!0}}Ht===!0&&(Pt.updateMultisampleRenderTarget(at),Pt.updateRenderTargetMipmap(at))}_.setRenderTarget(_t,wt,Lt),_.setClearColor(Z,$),At!==void 0&&(V.viewport=At),_.toneMapping=Ut}function xs(b,D,z){let V=D.isScene===!0?D.overrideMaterial:null;for(let U=0,at=b.length;U<at;U++){let yt=b[U],_t=yt.object,wt=yt.geometry,Lt=yt.group,Ut=yt.material;Ut.allowOverride===!0&&V!==null&&(Ut=V),_t.layers.test(z.layers)&&Da(_t,D,z,wt,Ut,Lt)}}function Da(b,D,z,V,U,at){b.onBeforeRender(_,D,z,V,U,at),b.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),U.onBeforeRender(_,D,z,V,b,at),U.transparent===!0&&U.side===nn&&U.forceSinglePass===!1?(U.side=we,U.needsUpdate=!0,_.renderBufferDirect(z,D,V,U,b,at),U.side=yn,U.needsUpdate=!0,_.renderBufferDirect(z,D,V,U,b,at),U.side=nn):_.renderBufferDirect(z,D,V,U,b,at),b.onAfterRender(_,D,z,V,U,at)}function bs(b,D,z){D.isScene!==!0&&(D=ht);let V=bt.get(b),U=c.state.lights,at=c.state.shadowsArray,yt=U.state.version,_t=J.getParameters(b,U.state,at,D,z),wt=J.getProgramCacheKey(_t),Lt=V.programs;V.environment=b.isMeshStandardMaterial?D.environment:null,V.fog=D.fog,V.envMap=(b.isMeshStandardMaterial?re:ee).get(b.envMap||V.environment),V.envMapRotation=V.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,Lt===void 0&&(b.addEventListener("dispose",Q),Lt=new Map,V.programs=Lt);let Ut=Lt.get(wt);if(Ut!==void 0){if(V.currentProgram===Ut&&V.lightsStateVersion===yt)return Na(b,_t),Ut}else _t.uniforms=J.getUniforms(b),b.onBeforeCompile(_t,_),Ut=J.acquireProgram(_t,wt),Lt.set(wt,Ut),V.uniforms=_t.uniforms;let At=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(At.clippingPlanes=ct.uniform),Na(b,_t),V.needsLights=Ch(b),V.lightsStateVersion=yt,V.needsLights&&(At.ambientLightColor.value=U.state.ambient,At.lightProbe.value=U.state.probe,At.directionalLights.value=U.state.directional,At.directionalLightShadows.value=U.state.directionalShadow,At.spotLights.value=U.state.spot,At.spotLightShadows.value=U.state.spotShadow,At.rectAreaLights.value=U.state.rectArea,At.ltc_1.value=U.state.rectAreaLTC1,At.ltc_2.value=U.state.rectAreaLTC2,At.pointLights.value=U.state.point,At.pointLightShadows.value=U.state.pointShadow,At.hemisphereLights.value=U.state.hemi,At.directionalShadowMap.value=U.state.directionalShadowMap,At.directionalShadowMatrix.value=U.state.directionalShadowMatrix,At.spotShadowMap.value=U.state.spotShadowMap,At.spotLightMatrix.value=U.state.spotLightMatrix,At.spotLightMap.value=U.state.spotLightMap,At.pointShadowMap.value=U.state.pointShadowMap,At.pointShadowMatrix.value=U.state.pointShadowMatrix),V.currentProgram=Ut,V.uniformsList=null,Ut}function Ua(b){if(b.uniformsList===null){let D=b.currentProgram.getUniforms();b.uniformsList=Pi.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function Na(b,D){let z=bt.get(b);z.outputColorSpace=D.outputColorSpace,z.batching=D.batching,z.batchingColor=D.batchingColor,z.instancing=D.instancing,z.instancingColor=D.instancingColor,z.instancingMorph=D.instancingMorph,z.skinning=D.skinning,z.morphTargets=D.morphTargets,z.morphNormals=D.morphNormals,z.morphColors=D.morphColors,z.morphTargetsCount=D.morphTargetsCount,z.numClippingPlanes=D.numClippingPlanes,z.numIntersection=D.numClipIntersection,z.vertexAlphas=D.vertexAlphas,z.vertexTangents=D.vertexTangents,z.toneMapping=D.toneMapping}function Eh(b,D,z,V,U){D.isScene!==!0&&(D=ht),Pt.resetTextureUnits();let at=D.fog,yt=V.isMeshStandardMaterial?D.environment:null,_t=B===null?_.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Zn,wt=(V.isMeshStandardMaterial?re:ee).get(V.envMap||yt),Lt=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ut=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),At=!!z.morphAttributes.position,Ht=!!z.morphAttributes.normal,Qt=!!z.morphAttributes.color,he=wn;V.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(he=_.toneMapping);let ne=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,jt=ne!==void 0?ne.length:0,It=bt.get(V),oe=c.state.lights;if(Tt===!0&&(W===!0||b!==w)){let ge=b===w&&V.id===S;ct.setState(V,b,ge)}let Zt=!1;V.version===It.__version?(It.needsLights&&It.lightsStateVersion!==oe.state.version||It.outputColorSpace!==_t||U.isBatchedMesh&&It.batching===!1||!U.isBatchedMesh&&It.batching===!0||U.isBatchedMesh&&It.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&It.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&It.instancing===!1||!U.isInstancedMesh&&It.instancing===!0||U.isSkinnedMesh&&It.skinning===!1||!U.isSkinnedMesh&&It.skinning===!0||U.isInstancedMesh&&It.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&It.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&It.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&It.instancingMorph===!1&&U.morphTexture!==null||It.envMap!==wt||V.fog===!0&&It.fog!==at||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==ct.numPlanes||It.numIntersection!==ct.numIntersection)||It.vertexAlphas!==Lt||It.vertexTangents!==Ut||It.morphTargets!==At||It.morphNormals!==Ht||It.morphColors!==Qt||It.toneMapping!==he||It.morphTargetsCount!==jt)&&(Zt=!0):(Zt=!0,It.__version=V.version);let Ee=It.currentProgram;Zt===!0&&(Ee=bs(V,D,U));let si=!1,Ae=!1,Di=!1,ae=Ee.getUniforms(),Fe=It.uniforms;if(dt.useProgram(Ee.program)&&(si=!0,Ae=!0,Di=!0),V.id!==S&&(S=V.id,Ae=!0),si||w!==b){dt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ae.setValue(C,"projectionMatrix",b.projectionMatrix),ae.setValue(C,"viewMatrix",b.matrixWorldInverse);let Se=ae.map.cameraPosition;Se!==void 0&&Se.setValue(C,ot.setFromMatrixPosition(b.matrixWorld)),Et.logarithmicDepthBuffer&&ae.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ae.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),w!==b&&(w=b,Ae=!0,Di=!0)}if(U.isSkinnedMesh){ae.setOptional(C,U,"bindMatrix"),ae.setOptional(C,U,"bindMatrixInverse");let ge=U.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),ae.setValue(C,"boneTexture",ge.boneTexture,Pt))}U.isBatchedMesh&&(ae.setOptional(C,U,"batchingTexture"),ae.setValue(C,"batchingTexture",U._matricesTexture,Pt),ae.setOptional(C,U,"batchingIdTexture"),ae.setValue(C,"batchingIdTexture",U._indirectTexture,Pt),ae.setOptional(C,U,"batchingColorTexture"),U._colorsTexture!==null&&ae.setValue(C,"batchingColorTexture",U._colorsTexture,Pt));let Oe=z.morphAttributes;if((Oe.position!==void 0||Oe.normal!==void 0||Oe.color!==void 0)&&rt.update(U,z,Ee),(Ae||It.receiveShadow!==U.receiveShadow)&&(It.receiveShadow=U.receiveShadow,ae.setValue(C,"receiveShadow",U.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Fe.envMap.value=wt,Fe.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&D.environment!==null&&(Fe.envMapIntensity.value=D.environmentIntensity),Ae&&(ae.setValue(C,"toneMappingExposure",_.toneMappingExposure),It.needsLights&&Ah(Fe,Di),at&&V.fog===!0&&nt.refreshFogUniforms(Fe,at),nt.refreshMaterialUniforms(Fe,V,L,K,c.state.transmissionRenderTarget[b.id]),Pi.upload(C,Ua(It),Fe,Pt)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Pi.upload(C,Ua(It),Fe,Pt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ae.setValue(C,"center",U.center),ae.setValue(C,"modelViewMatrix",U.modelViewMatrix),ae.setValue(C,"normalMatrix",U.normalMatrix),ae.setValue(C,"modelMatrix",U.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let ge=V.uniformsGroups;for(let Se=0,ho=ge.length;Se<ho;Se++){let kn=ge[Se];N.update(kn,Ee),N.bind(kn,Ee)}}return Ee}function Ah(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function Ch(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(b,D,z){let V=bt.get(b);V.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),bt.get(b.texture).__webglTexture=D,bt.get(b.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,D){let z=bt.get(b);z.__webglFramebuffer=D,z.__useDefaultFramebuffer=D===void 0};let Rh=C.createFramebuffer();this.setRenderTarget=function(b,D=0,z=0){B=b,R=D,P=z;let V=!0,U=null,at=!1,yt=!1;if(b){let wt=bt.get(b);if(wt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(C.FRAMEBUFFER,null),V=!1;else if(wt.__webglFramebuffer===void 0)Pt.setupRenderTarget(b);else if(wt.__hasExternalTextures)Pt.rebindTextures(b,bt.get(b.texture).__webglTexture,bt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let At=b.depthTexture;if(wt.__boundDepthTexture!==At){if(At!==null&&bt.has(At)&&(b.width!==At.image.width||b.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Pt.setupDepthRenderbuffer(b)}}let Lt=b.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(yt=!0);let Ut=bt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ut[D])?U=Ut[D][z]:U=Ut[D],at=!0):b.samples>0&&Pt.useMultisampledRTT(b)===!1?U=bt.get(b).__webglMultisampledFramebuffer:Array.isArray(Ut)?U=Ut[z]:U=Ut,I.copy(b.viewport),k.copy(b.scissor),X=b.scissorTest}else I.copy(mt).multiplyScalar(L).floor(),k.copy(Ct).multiplyScalar(L).floor(),X=Nt;if(z!==0&&(U=Rh),dt.bindFramebuffer(C.FRAMEBUFFER,U)&&V&&dt.drawBuffers(b,U),dt.viewport(I),dt.scissor(k),dt.setScissorTest(X),at){let wt=bt.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+D,wt.__webglTexture,z)}else if(yt){let wt=D;for(let Lt=0;Lt<b.textures.length;Lt++){let Ut=bt.get(b.textures[Lt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Lt,Ut.__webglTexture,z,wt)}}else if(b!==null&&z!==0){let wt=bt.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,wt.__webglTexture,z)}S=-1},this.readRenderTargetPixels=function(b,D,z,V,U,at,yt,_t=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&yt!==void 0&&(wt=wt[yt]),wt){dt.bindFramebuffer(C.FRAMEBUFFER,wt);try{let Lt=b.textures[_t],Ut=Lt.format,At=Lt.type;if(!Et.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-V&&z>=0&&z<=b.height-U&&(b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+_t),C.readPixels(D,z,V,U,Mt.convert(Ut),Mt.convert(At),at))}finally{let Lt=B!==null?bt.get(B).__webglFramebuffer:null;dt.bindFramebuffer(C.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(b,D,z,V,U,at,yt,_t=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&yt!==void 0&&(wt=wt[yt]),wt)if(D>=0&&D<=b.width-V&&z>=0&&z<=b.height-U){dt.bindFramebuffer(C.FRAMEBUFFER,wt);let Lt=b.textures[_t],Ut=Lt.format,At=Lt.type;if(!Et.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ht=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ht),C.bufferData(C.PIXEL_PACK_BUFFER,at.byteLength,C.STREAM_READ),b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+_t),C.readPixels(D,z,V,U,Mt.convert(Ut),Mt.convert(At),0);let Qt=B!==null?bt.get(B).__webglFramebuffer:null;dt.bindFramebuffer(C.FRAMEBUFFER,Qt);let he=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Hl(C,he,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ht),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,at),C.deleteBuffer(Ht),C.deleteSync(he),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,D=null,z=0){let V=Math.pow(2,-z),U=Math.floor(b.image.width*V),at=Math.floor(b.image.height*V),yt=D!==null?D.x:0,_t=D!==null?D.y:0;Pt.setTexture2D(b,0),C.copyTexSubImage2D(C.TEXTURE_2D,z,0,0,yt,_t,U,at),dt.unbindTexture()};let Ih=C.createFramebuffer(),Ph=C.createFramebuffer();this.copyTextureToTexture=function(b,D,z=null,V=null,U=0,at=null){at===null&&(U!==0?(gi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=U,U=0):at=0);let yt,_t,wt,Lt,Ut,At,Ht,Qt,he,ne=b.isCompressedTexture?b.mipmaps[at]:b.image;if(z!==null)yt=z.max.x-z.min.x,_t=z.max.y-z.min.y,wt=z.isBox3?z.max.z-z.min.z:1,Lt=z.min.x,Ut=z.min.y,At=z.isBox3?z.min.z:0;else{let Oe=Math.pow(2,-U);yt=Math.floor(ne.width*Oe),_t=Math.floor(ne.height*Oe),b.isDataArrayTexture?wt=ne.depth:b.isData3DTexture?wt=Math.floor(ne.depth*Oe):wt=1,Lt=0,Ut=0,At=0}V!==null?(Ht=V.x,Qt=V.y,he=V.z):(Ht=0,Qt=0,he=0);let jt=Mt.convert(D.format),It=Mt.convert(D.type),oe;D.isData3DTexture?(Pt.setTexture3D(D,0),oe=C.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Pt.setTexture2DArray(D,0),oe=C.TEXTURE_2D_ARRAY):(Pt.setTexture2D(D,0),oe=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,D.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,D.unpackAlignment);let Zt=C.getParameter(C.UNPACK_ROW_LENGTH),Ee=C.getParameter(C.UNPACK_IMAGE_HEIGHT),si=C.getParameter(C.UNPACK_SKIP_PIXELS),Ae=C.getParameter(C.UNPACK_SKIP_ROWS),Di=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ne.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ne.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Lt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ut),C.pixelStorei(C.UNPACK_SKIP_IMAGES,At);let ae=b.isDataArrayTexture||b.isData3DTexture,Fe=D.isDataArrayTexture||D.isData3DTexture;if(b.isDepthTexture){let Oe=bt.get(b),ge=bt.get(D),Se=bt.get(Oe.__renderTarget),ho=bt.get(ge.__renderTarget);dt.bindFramebuffer(C.READ_FRAMEBUFFER,Se.__webglFramebuffer),dt.bindFramebuffer(C.DRAW_FRAMEBUFFER,ho.__webglFramebuffer);for(let kn=0;kn<wt;kn++)ae&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,bt.get(b).__webglTexture,U,At+kn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,bt.get(D).__webglTexture,at,he+kn)),C.blitFramebuffer(Lt,Ut,yt,_t,Ht,Qt,yt,_t,C.DEPTH_BUFFER_BIT,C.NEAREST);dt.bindFramebuffer(C.READ_FRAMEBUFFER,null),dt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(U!==0||b.isRenderTargetTexture||bt.has(b)){let Oe=bt.get(b),ge=bt.get(D);dt.bindFramebuffer(C.READ_FRAMEBUFFER,Ih),dt.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ph);for(let Se=0;Se<wt;Se++)ae?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Oe.__webglTexture,U,At+Se):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Oe.__webglTexture,U),Fe?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ge.__webglTexture,at,he+Se):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ge.__webglTexture,at),U!==0?C.blitFramebuffer(Lt,Ut,yt,_t,Ht,Qt,yt,_t,C.COLOR_BUFFER_BIT,C.NEAREST):Fe?C.copyTexSubImage3D(oe,at,Ht,Qt,he+Se,Lt,Ut,yt,_t):C.copyTexSubImage2D(oe,at,Ht,Qt,Lt,Ut,yt,_t);dt.bindFramebuffer(C.READ_FRAMEBUFFER,null),dt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Fe?b.isDataTexture||b.isData3DTexture?C.texSubImage3D(oe,at,Ht,Qt,he,yt,_t,wt,jt,It,ne.data):D.isCompressedArrayTexture?C.compressedTexSubImage3D(oe,at,Ht,Qt,he,yt,_t,wt,jt,ne.data):C.texSubImage3D(oe,at,Ht,Qt,he,yt,_t,wt,jt,It,ne):b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,at,Ht,Qt,yt,_t,jt,It,ne.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,at,Ht,Qt,ne.width,ne.height,jt,ne.data):C.texSubImage2D(C.TEXTURE_2D,at,Ht,Qt,yt,_t,jt,It,ne);C.pixelStorei(C.UNPACK_ROW_LENGTH,Zt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ee),C.pixelStorei(C.UNPACK_SKIP_PIXELS,si),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ae),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Di),at===0&&D.generateMipmaps&&C.generateMipmap(oe),dt.unbindTexture()},this.initRenderTarget=function(b){bt.get(b).__webglFramebuffer===void 0&&Pt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Pt.setTextureCube(b,0):b.isData3DTexture?Pt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Pt.setTexture2DArray(b,0):Pt.setTexture2D(b,0),dt.unbindTexture()},this.resetState=function(){R=0,P=0,B=null,dt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ye}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}};var ds=new G;function ze(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),h=Math.PI/4;ds.copy(t),ds[n]=0,ds.normalize();let l=.5*o/(o+a),u=1-ds.angleTo(i)/h;return Math.sign(ds[e])===1?u*l:a/(o+a)+l+l*(1-u)}var so=class i extends Dn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let h=new G,l=new G,u=new G(t,e,n).divideScalar(2).subScalar(r),p=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=p.length/6,g=new G,y=.5/o;for(let c=0,E=0;c<p.length;c+=3,E+=2)switch(h.fromArray(p,c),l.copy(h),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),p[c+0]=u.x*Math.sign(h.x)+l.x*r,p[c+1]=u.y*Math.sign(h.y)+l.y*r,p[c+2]=u.z*Math.sign(h.z)+l.z*r,d[c+0]=l.x,d[c+1]=l.y,d[c+2]=l.z,Math.floor(c/m)){case 0:g.set(1,0,0),f[E+0]=ze(g,l,"z","y",r,n),f[E+1]=1-ze(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),f[E+0]=1-ze(g,l,"z","y",r,n),f[E+1]=1-ze(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),f[E+0]=1-ze(g,l,"x","z",r,t),f[E+1]=ze(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),f[E+0]=1-ze(g,l,"x","z",r,t),f[E+1]=1-ze(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),f[E+0]=1-ze(g,l,"x","y",r,t),f[E+1]=1-ze(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),f[E+0]=ze(g,l,"x","y",r,t),f[E+1]=1-ze(g,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Ve=.008333333333333333,ms=18.4,He=(i,t,e)=>Math.max(t,Math.min(e,i)),ys=new Set(["Lift","Moon","Wind","Weight","Portal","Water","Laser","Vortex"]),Sh=new Set(["Spikes","Mine","Saw"]);function _h(i){return{x:i.start[0],y:i.start[1],a:0,vx:0,vy:0,bits:0,rest:!0,foot:"Stone",ticks:0,bullet:0}}var ro=i=>!i.dead&&!i.win&&!i.bullet&&i.rest;function oo(i,t,e){let n=Math.hypot(t,e);if(!ro(i)||n<.1)return;let s=(i.foot==="Tar"?.74:i.foot==="Turbo"?1.32:1)*Math.min(1,ms/n);Object.assign(i,{bx:i.x,by:i.y,dx:-t/n*23*Ve,dy:-e/n*23*Ve,bullet:155,ticks:0,vx:t*s,vy:e*s,spin:He(-t*s*36,-525,525),rest:!1})}function zf(i,t){i.bx+=i.dx,i.by+=i.dy,i.bullet--;let[e,n,s,r]=t.bounds;(i.bx<e-.5||i.by<n-.5||i.bx>s+.5||i.by>r+.5)&&(i.bullet=0);for(let o of t.tiles){let{x:a,y:h,w:l,h:u,type:p,bit:d}=o;if(!(i.bits&d||ys.has(p)||p==="Cloud")&&!((i.bx-He(i.bx,a,a+l))**2+(i.by-He(i.by,h-u,h))**2>.115**2)){i.bullet=0,d&&(i.bits|=d,i.rest&&i.x>a-.48&&i.x<a+l+.48&&Math.abs(h+.48-i.y)<.001&&(i.rest=!1));return}}}function fs(i){return i.dead=!0,i.bullet=0,"fall"}function ao(i,t){if(i.win||i.dead||(i.bullet&&zf(i,t),i.rest))return;if(++i.ticks>650)return fs(i);let e=26,n;for(let{x:u,y:p,w:d,h:f,type:m}of t.tiles)if(!(i.x<u||i.x>=u+d||i.y<p-f||i.y>=p))switch(m){case"Lift":e=-22;break;case"Moon":e=6;break;case"Wind":i.vx+=30*Ve;break;case"Weight":e=62;break;case"Water":i.vx*=.983,i.vy*=.983,e=9;break;case"Vortex":{let g=u+d/2-i.x,y=p-f/2-i.y,c=Math.hypot(g,y)||1;i.vx+=y/c*32*Ve,i.vy-=g/c*32*Ve;break}case"Portal":i.x=t.exit[0],i.y=t.exit[1],i.vy=Math.max(4,i.vy),n="warp";break;case"Laser":if(i.vy<0)return fs(i)}let s=1e-4;i.vy-=e*Ve,i.a+=i.spin*Ve,i.x+=i.vx*Ve;for(let{x:u,y:p,w:d,h:f,type:m,bit:g}of t.tiles)if(!(g&i.bits||i.y-.48>=p-s||i.y+.48<=p-f+s||i.x+.48<=u||i.x-.48>=u+d||m==="Cloud"||ys.has(m))){if(Sh.has(m))return fs(i);i.x=i.vx>0?u-.48:u+d+.48,m==="Bumper"?(i.vx=-Math.sign(i.vx)*15,i.vy=12):i.vx*=m==="Rubber"?-1.25:-.51,i.spin*=-.68,n="wall"}let r=i.y;i.y+=i.vy*Ve;for(let{x:u,y:p,w:d,h:f,type:m,bit:g}of t.tiles)if(!(g&i.bits||i.x+.48<=u+s||i.x-.48>=u+d-s||i.y-.48>=p||i.y+.48<=p-f||ys.has(m))&&!(m==="Cloud"&&(i.vy>0||r-.48<p-s))){if(Sh.has(m))return fs(i);if(i.vy>0){i.y=p-f-.48,i.vy*=-.34,n="wall";continue}return i.y=p+.48,m==="Spring"||m==="Bumper"?(i.vy=m==="Spring"?22:14,i.vx=m==="Spring"?i.vx*.6:i.x>=u+d/2?12:-12,i.spin*=.8,"spring"):m==="Belt"||m==="Ice"&&Math.abs(i.vx)>.7?(i.vy=0,i.vx=m==="Belt"?7.5:i.vx*.992,n):(i.vx=i.vy=0,i.rest=!0,i.foot=m,i.win=m==="Goal",i.win&&(i.bullet=0),i.win?"win":"ground")}let[o,a,h,l]=t.bounds;return i.y<a-3||i.x<o-6||i.x>h+6||i.y>l+18?fs(i):n}var Ra=["#bbef39","#ff5a51","#ffcc27","#ff9538","#ff83bd","#ed3767","#a788ff","#55caff","#36e4c5","#5fe56a","#b8734e","#526caa"],Bn=2498373,on=16777215,Vf={Belt:2385837,Tar:5257305,Turbo:16743978,Cloud:on,Ice:7858943,Lift:768905,Wind:1219426,Weight:15541075,Moon:10118639,Portal:10760447,Water:1147626,Laser:16716374,Vortex:6433514,Bumper:16725414,Spring:15873170,Rubber:8340476},vh=[2211310,8619775,575161,15172069,4299770,6475622],Aa=new Map,Ca=new Map;function Te(i,t=0,e=0,n=0){let s=new dn;return i.add(s),s.position.set(t,e,n),s}function Vt(i,t,e,n,s,r,o=r,a=r,h=.11,l=0){Ca.has(h)||Ca.set(h,h>=.48?new ts(.5,18,14):new so(1,1,1,h>.18?4:2,h)),Aa.has(t)||Aa.set(t,new es({color:t,roughness:.33}));let u=new Me(Ca.get(h),Aa.get(t));return u.position.set(e,n,s),u.scale.set(r,o,a),u.rotation.z=l,i.add(u),u}function Hf(i){for(let t=-2;t<=2;t++)Vt(i,1476555,t,-.55,0,.995,.9,1.86),Vt(i,4444159,t,-.42,.05,.992,.74,1.86),Vt(i,9172223,t,-.09,0,1,.2,1.95),Vt(i,7924479,t,-.45,1,.22,.22,.055,.17,.785);for(let t of[-1,1]){for(let e=0;e<8;e++)Vt(i,e%2?2209113:7922218,t*(1.36+e*.14),.18,0,.28,.54+e%3*.14,.27,.5,t*(.45-e*.22)),e<4&&Vt(i,e%2?703094:5949488,t*(2.41-e*.16),-.12-.09*e,.97,.21,.4,.18,.5,t*.7);for(let e=0;e<=1;e++){let n=Te(i,t*(1.68+.52*e),.235+e*.18,.64);n.scale.setScalar(e?.68:1);for(let s=0;s<5;s++){let r=s*Math.PI*.4;Vt(n,t===1&&!e?16741261:on,Math.sin(r)*.15,Math.cos(r)*.15,0,.21,.29,.15,.5,-r)}Vt(n,16756499,0,0,.08,.21,.21,.21,.5)}}}function Wf(i,t){let e=Te(i);Vt(e,Ra[t.color],0,0,0,1,1,1,.2);let n=[];for(let r of[-1,1]){let o=Te(e,r*.19,.045,.502);n.push(o),Vt(o,Bn,0,0,0,.114,.234,.07,.49),Vt(o,on,-.018,.049,.035,.034,.034,.034,.49),Vt(e,16748678,r*.284,-.083,.496,.125,.06,.03,.49)}for(let r=-5;r<=5;r++)Vt(e,Bn,r*.014,-.13+r*r*.0014,.505,.036,.036,.028,.49);let s=Te(e,0,.49,0);if(!t.hat)Vt(s,1612857,0,.09,0,.046,.23,.048,.3,-.1),Vt(s,1426517,-.11,.19,0,.33,.16,.15,.49,-.48),Vt(s,5825842,.14,.244,0,.39,.188,.17,.49,.53);else if(t.hat===1)Vt(s,16662581,0,0,0,.88,.48,.88,.49),Vt(s,Bn,.08,0,.31,.87,.077,.64,.32),Vt(s,16766484,0,.25,0,.09,.09,.09,.49);else if(t.hat===2){Vt(s,16757021,0,.047,0,.7,.14,.56);for(let r=-1;r<=1;r++)Vt(s,16767545,r*.22,.13,0,.18,r?.22:.33,.47,.22,-.24*r);Vt(s,16722297,0,.1,.31,.11,.11,.11,.1,.78)}else for(let r of[-1,1])Vt(s,on,r*.18,.22,0,.21,.54,.17,.49,-r*.22),Vt(s,16748467,r*.19,.22,.065,.11,.41,.08,.49,-r*.22);return{a:e,eyes:n,hat:s}}function Mh(i){let t=new no({canvas:i,antialias:!0,alpha:!0}),e=new $i,n=new $n(-6,6,6,-6,.1,100);e.add(new ss(16775935,11913215,1.7));let s=new Mi(16773850,2.2);s.position.set(-5,8,6),e.add(s);let r=new Mi(8642047,1.25);r.position.set(6,2,-3),e.add(r);let o=Te(e),a=Te(e),h=Te(e),l=Te(e);Vt(l,Bn,0,0,0,.34,.34,.34,.49),Vt(l,16751639,0,0,.072,.257,.257,.257,.49);let u=Array.from({length:5},(F,K)=>Vt(l,16768614,0,0,0,.19-K*.03,.19-K*.03,.17,.49)),p,d,f,m=1,g=0,y=[0,0],c=7,E=[],T=[],_=[],A=[],R=0;for(let F=0;F<28;F++)A.push(Vt(h,F===27?16760320:on,0,0,1,.18,.18,.18,.49));function P(F,K,L){let et=Te(o,F,K,.1);E.push(et);for(let it=0;it<12;it++)Vt(et,it%3?L:on,.76*Math.cos(it*.524),.76*Math.sin(it*.524),0,.16,.35,.18,.2,it*.524)}function B(F,K){let{type:L,w:et,h:it,bit:mt}=F,Ct=Te(o,F.x,F.y);mt&&_.push([mt,Ct]);let Nt=Vf[L]||K;(L==="Portal"||L==="Vortex")&&P(F.x+et/2,F.y-it/2,Nt),L==="Portal"&&P(...f.exit,1166229);for(let Xt=0;Xt<et;Xt++)for(let Tt=0;Tt<it;Tt++){let W=Te(Ct,Xt+.5,-Tt-.5),H=(...ot)=>Vt(W,...ot);if(ys.has(L)){if(["Portal","Laser"].includes(L))H(Nt,0,0,-.15,.12,1,.12);else if(L==="Water")H(Nt,0,0,-.15,.85,.16,.1);else if(L!=="Vortex"){let ot=Te(W,0,0,-.4);ot.rotation.z=L==="Weight"?Math.PI:L==="Wind"?-Math.PI/2:0;for(let lt of[-1,1])Vt(ot,Nt,.11*lt,0,0,.33,.09,.07,.22,-lt*.7)}}else if(L==="Goal"){H(572800,0,.14,0,.99,.68,1.33),H(on,0,.27,0,.999,.47,1.38);for(let ot=0;ot<4;ot++)H(Bn,ot*.25-.375,.176+.17*(ot%2),.69,.247,.17,.038,.04)}else if(L==="Glass"){H(16755989,0,0,0,.98,.985,1.16),H(16767836,0,0,.581,.81,.81,.07);for(let ot of[-1,1])H(11948312,0,ot*.2,.64,.086,.49,.056,.1,.52);H(11948312,0,0,.64,.3,.08,.06)}else if(L==="Spikes")H(12067408,0,-.315,0,.995,.38,1),H(16721214,0,0,0,.68,.68,1,.045,.785);else if(L==="Saw"||L==="Mine"){E.push(W);for(let ot=0;ot<4;ot++)H(L==="Mine"?Bn:16458833,0,0,0,.22,1,.56,.1,ot*.785);H(16765715,0,0,.33,.61,.61,.52,.49),H(Bn,0,0,.52,.31,.31,.3,.49)}else if(H(Nt,0,0,0,.995,.992,1.22,L==="Bumper"?.47:.12),Tt||H(L==="Cloud"?10348799:new zt(Nt).lerp(new zt(on),.44).getHex(),0,.402,0,.993,.198,1.25),L!=="Stone")for(let ot of[-1,1]){let lt=L==="Belt"||L==="Turbo";H(on,lt?0:ot*.135,lt?ot*.135:0,.625,lt?.132:.4,lt?.4:.132,.06,.14,ot*(lt?.72:-.72))}}}function S(F,K,L){if(o.clear(),a.clear(),h.visible=l.visible=!1,E=[],T=[],_=[],R=0,f=F,f){for(let it of f.tiles)B(it,vh[Math.floor((L-1)/5)%vh.length]);let et=Te(o,f.finish[0]-.42,f.finish[1],-.38);Vt(et,Bn,0,.99,0,.09,2,.09),Vt(et,16763416,0,2,0,.21,.21,.21,.48);for(let it=0;it<10;it++){let mt=Te(et,.09+it*.114,1.47,0);T.push(mt),Vt(mt,251256,0,0,0,.128,.78,.088),(it===3||it===6)&&Vt(mt,on,0,0,.054,.09,.2,.038)}}else Hf(o);p=Wf(o,K),d=Vt(o,2199473,0,.02,0,1,.03,.95,.49)}function w(F,K,L=8){for(let et=0;et<L;et++){let it=Vt(a,[16764177,16726385,10347823,10048767,3668223][et%5],F,K,1.15,.12,.16,.08);it.userData={vx:Math.random()*10-5,vy:Math.random()*8+2,life:L>15?1.2:.45}}}function I(F,K){if(h.visible=!!K,!K)return;let L={...F};oo(L,...K),A.forEach(et=>et.visible=!1);for(let et=1;et<216&&(ao(L,f),!L.dead);et++){if(L.rest||L.win||et%8===0){let it=A[L.rest?27:et/8-1];it.visible=!0,it.position.set(L.x,L.y,.89),it.scale.setScalar(L.rest?.29:.175)}if(L.rest||L.win)break}}let k=Math.cos(.193);function X(F,K,L){let et=i.clientWidth,it=i.clientHeight;if(!et||!it)return;let mt=Math.min(2,devicePixelRatio);(i.width!==Math.floor(et*mt)||i.height!==Math.floor(it*mt))&&(t.setPixelRatio(mt),t.setSize(et,it,!1)),m=et/it,g+=K;let{a:Ct,hat:Nt,eyes:Xt}=p;if(f){let[Tt,W,H,ot]=f.bounds,lt=(Tt+H)/2,ht=Math.max((H-Tt+2.5)/m,ot-W+7)/2,Ft=Math.max(6.1,Math.min(8,(H-Tt+2.5)/2)/m),se=He((R-.55)*1.6,0,1),C=se*se*(3-2*se),Yt=Math.max(0,(H-Tt)/2+1-Ft*m),Dt=[lt+He(F.x-lt,-Yt,Yt)*C,(W+ot)/2+(Math.max(W,F.y)+.6-(W+ot)/2)*C*He(1-(Ft*1.5-ot+W)/4,0,1)],Et=R===0?1:L?0:1-Math.exp(-11*K);y=y.map((dt,Gt)=>dt+(Dt[Gt]-dt)*Et),c+=(ht+(Ft-ht)*C-c)*Et,L||(R+=K),_.forEach(([dt,Gt])=>Gt.visible=!(dt&F.bits)),E.forEach(dt=>dt.rotation.z+=K*3),T.forEach((dt,Gt)=>{dt.position.y=1.47+.05*Math.sin(g*5-Gt*.45),dt.position.z=.057*Math.sin(g*6-Gt*.5)}),Ct.position.set(F.x,F.y,0),Ct.rotation.z=F.a*Math.PI/180,Ct.visible=!F.dead,Ct.scale.set(L?1.08:1,L?.92:1,1),l.visible=F.bullet>0,F.bullet&&(l.position.set(F.bx,F.by,1.02),u.forEach((dt,Gt)=>dt.position.set(-F.dx*(Gt+1),-F.dy*(Gt+1),0))),d.visible=F.rest,d.position.set(F.x,F.y-.46,0)}else{c=Math.max(3.62/m,6.91),y=[0,.77];let Tt=.04*Math.sin(g*3);Ct.position.y=.9+Tt,Ct.scale.set(1.8-Tt,1.8+Tt*2,1.8),Ct.rotation.y=.23+.08*Math.sin(g*1.7),d.scale.set(2.25,.036,1.74)}Xt.forEach(Tt=>Tt.scale.y=g%3.7<.12?.14:1),Nt.rotation.z=.12*Math.sin(g*4);for(let Tt=a.children.length-1;Tt>=0;Tt--){let W=a.children[Tt],H=W.userData;W.position.x+=H.vx*K,W.position.y+=H.vy*K,H.vy-=18*K,W.rotation.z+=K*6,(H.life-=K)<0&&W.removeFromParent()}n.left=-c*m,n.right=c*m,n.top=c,n.bottom=-c,n.position.set(y[0],y[1]+40*Math.sin(.193),40*k),n.rotation.x=-.193,n.updateProjectionMatrix(),t.render(e,n)}function Z(F,K){let L=i.getBoundingClientRect();return[y[0]+((F-L.left)/L.width-.5)*c*m*2,y[1]+(.5-(K-L.top)/L.height)*2*c/k]}function $(){return[50+(f.finish[0]-y[0])*50/(c*m),50-(f.finish[1]+1-y[1])*k*50/c]}return{draw:X,load:S,burst:w,preview:I,point:Z,target:$}}function Th(i,t){let e=i?.advertisement,n;function s(o,a){if(!(!n||o!==n.kind)&&(a==="rewarded"&&o==="rewarded"&&!n.paid&&(n.paid=!0,n.grant()),a==="closed"||a==="failed")){let h=n;n=null,t(!1),h.finish(h.paid)}}e&&(e.on(i.EVENT_NAME.REWARDED_STATE_CHANGED,o=>s("rewarded",o)),e.on(i.EVENT_NAME.INTERSTITIAL_STATE_CHANGED,o=>s("interstitial",o)));function r(o,a,h){if(!n){if(!(o==="rewarded"?e?.isRewardedSupported:e?.isInterstitialSupported)){h(!1);return}n={kind:o,grant:a,finish:h,paid:!1},t(!0);try{o==="rewarded"?e.showRewarded("double_coins"):e.showInterstitial("level_completed")}catch{s(o,"failed")}}}return{get available(){return!!e?.isRewardedSupported},reward:(o,a)=>r("rewarded",o,a),next:o=>r("interstitial",()=>{},o)}}var Ne=[{start:[0,.48],exit:[0,0],finish:[5.5,0],par:1,lesson:"Shoot down-left to hop right",bounds:[-2,-1,7,2],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:0,w:3,h:1,type:"Goal",bit:0}]},{start:[5,.48],exit:[0,0],finish:[-2.5,2],par:1,lesson:"Shoot down-right to hop left",bounds:[-5,-2,7,5],tiles:[{x:3,y:0,w:4,h:1,type:"Stone",bit:0},{x:-4,y:2,w:3,h:1,type:"Goal",bit:0},{x:-5,y:5,w:1,h:7,type:"Stone",bit:0}]},{start:[1.5,.48],exit:[0,0],finish:[14.5,3],par:2,lesson:"Land on the middle island first",bounds:[0,-1,16,5],tiles:[{x:0,y:0,w:3,h:1,type:"Stone",bit:0},{x:6,y:2,w:3,h:1,type:"Stone",bit:0},{x:13,y:3,w:3,h:1,type:"Goal",bit:0}]},{start:[2,.48],exit:[0,0],finish:[10.5,0],par:1,lesson:"Hold to aim, drag to adjust power",bounds:[0,-1,12,2],tiles:[{x:0,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:2,w:1,h:3,type:"Stone",bit:0},{x:9,y:0,w:3,h:1,type:"Goal",bit:0}]},{start:[3,.48],exit:[0,0],finish:[14.5,0],par:2,lesson:null,bounds:[-1,-2,17,9],tiles:[{x:-1,y:9,w:1,h:11,type:"Stone",bit:0},{x:16,y:9,w:1,h:11,type:"Stone",bit:0},{x:0,y:9,w:16,h:1,type:"Stone",bit:0},{x:0,y:0,w:5,h:1,type:"Stone",bit:0},{x:5,y:0,w:8,h:1,type:"Stone",bit:0},{x:5,y:3,w:1,h:3,type:"Stone",bit:0},{x:13,y:0,w:3,h:1,type:"Goal",bit:0}]},{start:[2.5,.48],exit:[0,0],finish:[12.5,0],par:2,lesson:"Shoot the gold wall to break it",bounds:[-1,-2,15,9],tiles:[{x:-1,y:9,w:1,h:11,type:"Stone",bit:0},{x:14,y:9,w:1,h:11,type:"Stone",bit:0},{x:0,y:9,w:14,h:1,type:"Stone",bit:0},{x:0,y:0,w:9,h:1,type:"Stone",bit:0},{x:7,y:8,w:1,h:8,type:"Glass",bit:1},{x:9,y:-1,w:2,h:1,type:"Stone",bit:0},{x:11,y:0,w:3,h:1,type:"Goal",bit:0}]},{start:[3,.48],exit:[0,0],finish:[13.5,1],par:3,lesson:null,bounds:[-1,-2,18,10],tiles:[{x:-1,y:10,w:1,h:12,type:"Stone",bit:0},{x:17,y:10,w:1,h:12,type:"Stone",bit:0},{x:0,y:10,w:17,h:1,type:"Stone",bit:0},{x:0,y:0,w:6,h:1,type:"Stone",bit:0},{x:6,y:-1,w:3,h:1,type:"Stone",bit:0},{x:9,y:0,w:8,h:1,type:"Stone",bit:0},{x:11,y:3,w:1,h:3,type:"Glass",bit:1},{x:11,y:4,w:5,h:1,type:"Glass",bit:2},{x:15,y:3,w:1,h:3,type:"Glass",bit:4},{x:12,y:1,w:3,h:1,type:"Goal",bit:0}]},{start:[3,.48],exit:[0,0],finish:[9.5,3],par:2,lesson:null,bounds:[-1,-2,13,12],tiles:[{x:-1,y:12,w:1,h:14,type:"Stone",bit:0},{x:12,y:12,w:1,h:14,type:"Stone",bit:0},{x:0,y:12,w:12,h:1,type:"Stone",bit:0},{x:0,y:0,w:12,h:1,type:"Stone",bit:0},{x:7,y:11,w:1,h:6,type:"Stone",bit:0},{x:7,y:5,w:1,h:3,type:"Glass",bit:1},{x:7,y:2,w:1,h:2,type:"Stone",bit:0},{x:8,y:3,w:3,h:1,type:"Goal",bit:0}]},{start:[10.5,.48],exit:[0,0],finish:[16,5],par:2,lesson:null,bounds:[-1,-2,19,12],tiles:[{x:-1,y:12,w:1,h:14,type:"Stone",bit:0},{x:18,y:12,w:1,h:14,type:"Stone",bit:0},{x:0,y:12,w:18,h:1,type:"Stone",bit:0},{x:0,y:0,w:18,h:1,type:"Stone",bit:0},{x:0,y:4,w:8,h:1,type:"Stone",bit:0},{x:8,y:4,w:6,h:1,type:"Glass",bit:1},{x:14,y:4,w:4,h:1,type:"Stone",bit:0},{x:14,y:5,w:4,h:1,type:"Goal",bit:0}]},{start:[1.5,.48],exit:[0,0],finish:[17,-12],par:2,lesson:"Red spikes end your shot",bounds:[0,-13,19,0],tiles:[{x:0,y:0,w:3,h:1,type:"Stone",bit:0},{x:5,y:-4,w:3,h:1,type:"Stone",bit:0},{x:10,y:-8,w:3,h:1,type:"Stone",bit:0},{x:15,y:-12,w:4,h:1,type:"Goal",bit:0},{x:8,y:-5,w:2,h:1,type:"Spikes",bit:0}]},{start:[3,.48],exit:[0,0],finish:[2.5,-8],par:3,lesson:null,bounds:[-1,-10,11,5],tiles:[{x:0,y:0,w:6,h:1,type:"Stone",bit:0},{x:-1,y:5,w:1,h:14,type:"Stone",bit:0},{x:10,y:5,w:1,h:15,type:"Stone",bit:0},{x:0,y:-5,w:7,h:1,type:"Stone",bit:0},{x:7,y:-8,w:3,h:1,type:"Stone",bit:0},{x:4,y:-7,w:1,h:2,type:"Glass",bit:1},{x:1,y:-8,w:3,h:1,type:"Goal",bit:0}]},{start:[2,.48],exit:[0,0],finish:[19.5,3],par:3,lesson:null,bounds:[0,-1,21,5],tiles:[{x:0,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:1,w:3,h:1,type:"Stone",bit:0},{x:12,y:2,w:3,h:1,type:"Stone",bit:0},{x:18,y:3,w:3,h:1,type:"Goal",bit:0}]},{start:[-2,.48],exit:[0,0],finish:[-17.5,1],par:4,lesson:null,bounds:[-20,-2,1,10],tiles:[{x:0,y:10,w:1,h:12,type:"Stone",bit:0},{x:-20,y:10,w:1,h:12,type:"Stone",bit:0},{x:-19,y:10,w:19,h:1,type:"Stone",bit:0},{x:-19,y:0,w:19,h:1,type:"Stone",bit:0},{x:-8,y:9,w:1,h:9,type:"Glass",bit:1},{x:-10,y:1,w:1,h:1,type:"Stone",bit:0},{x:-13,y:9,w:1,h:9,type:"Glass",bit:2},{x:-19,y:1,w:3,h:1,type:"Goal",bit:0}]},{start:[2,.48],exit:[0,0],finish:[2.5,6],par:2,lesson:null,bounds:[0,-1,10,8],tiles:[{x:0,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:3,w:3,h:1,type:"Stone",bit:0},{x:1,y:6,w:3,h:1,type:"Goal",bit:0},{x:9,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[-1.5,.48],exit:[0,0],finish:[-16,3],par:2,lesson:null,bounds:[-19,-1,0,10],tiles:[{x:-3,y:0,w:3,h:1,type:"Stone",bit:0},{x:-10,y:0,w:4,h:1,type:"Stone",bit:0},{x:-18,y:3,w:4,h:1,type:"Goal",bit:0},{x:-19,y:10,w:1,h:11,type:"Stone",bit:0}]},{start:[2.5,.48],exit:[0,0],finish:[9.5,0],par:1,lesson:"Keep clear of the red spikes",bounds:[0,-2,12,5],tiles:[{x:0,y:0,w:5,h:1,type:"Stone",bit:0},{x:5,y:0,w:3,h:1,type:"Spikes",bit:0},{x:8,y:0,w:3,h:1,type:"Goal",bit:0},{x:11,y:5,w:1,h:7,type:"Stone",bit:0}]},{start:[-2.5,8.48],exit:[0,0],finish:[-2.5,1],par:3,lesson:null,bounds:[-14,-2,1,13],tiles:[{x:0,y:13,w:1,h:15,type:"Stone",bit:0},{x:-14,y:13,w:1,h:15,type:"Stone",bit:0},{x:-13,y:13,w:13,h:1,type:"Stone",bit:0},{x:-5,y:8,w:5,h:1,type:"Stone",bit:0},{x:-13,y:4,w:5,h:1,type:"Stone",bit:0},{x:-13,y:0,w:13,h:1,type:"Stone",bit:0},{x:-4,y:3,w:3,h:1,type:"Glass",bit:1},{x:-4,y:1,w:3,h:1,type:"Goal",bit:0}]},{start:[3,.48],exit:[0,0],finish:[14.5,7],par:3,lesson:null,bounds:[-1,-2,16,9],tiles:[{x:0,y:0,w:6,h:1,type:"Stone",bit:0},{x:0,y:4,w:6,h:1,type:"Glass",bit:1},{x:6,y:4,w:4,h:1,type:"Stone",bit:0},{x:13,y:7,w:3,h:1,type:"Goal",bit:0},{x:-1,y:7,w:1,h:9,type:"Stone",bit:0}]},{start:[-2,.48],exit:[0,0],finish:[-15.5,2],par:3,lesson:null,bounds:[-17,-2,0,4],tiles:[{x:-4,y:0,w:4,h:1,type:"Stone",bit:0},{x:-6,y:1,w:2,h:1,type:"Spikes",bit:0},{x:-10,y:2,w:3,h:1,type:"Stone",bit:0},{x:-12,y:4,w:1,h:6,type:"Stone",bit:0},{x:-17,y:2,w:3,h:1,type:"Goal",bit:0}]},{start:[0,.48],exit:[0,0],finish:[20,0],par:4,lesson:"Pink springs bounce you higher",bounds:[-2,-1,22,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:0,w:3,h:1,type:"Spring",bit:0},{x:11,y:5,w:5,h:1,type:"Stone",bit:0},{x:18,y:0,w:4,h:1,type:"Goal",bit:0}]},{start:[-2.5,.48],exit:[0,0],finish:[-9,10],par:4,lesson:null,bounds:[-12,-2,1,12],tiles:[{x:-4,y:0,w:3,h:1,type:"Stone",bit:0},{x:0,y:12,w:1,h:14,type:"Stone",bit:0},{x:-12,y:12,w:1,h:14,type:"Stone",bit:0},{x:-11,y:3,w:4,h:1,type:"Stone",bit:0},{x:-7,y:7,w:3,h:1,type:"Glass",bit:1},{x:-4,y:7,w:4,h:1,type:"Stone",bit:0},{x:-11,y:10,w:4,h:1,type:"Goal",bit:0}]},{start:[2,.48],exit:[0,0],finish:[17.5,5],par:4,lesson:null,bounds:[0,-4,19,7],tiles:[{x:0,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:-3,w:4,h:1,type:"Spring",bit:0},{x:7,y:4,w:3,h:1,type:"Stone",bit:0},{x:12,y:7,w:1,h:11,type:"Glass",bit:1},{x:16,y:5,w:3,h:1,type:"Goal",bit:0}]},{start:[-2,.48],exit:[0,0],finish:[-22.5,3],par:4,lesson:null,bounds:[-24,-1,0,5],tiles:[{x:-4,y:0,w:4,h:1,type:"Stone",bit:0},{x:-8,y:3,w:2,h:1,type:"Stone",bit:0},{x:-12,y:1,w:2,h:1,type:"Stone",bit:0},{x:-18,y:4,w:2,h:1,type:"Stone",bit:0},{x:-20,y:0,w:2,h:1,type:"Stone",bit:0},{x:-24,y:3,w:3,h:1,type:"Goal",bit:0}]},{start:[3.5,.48],exit:[0,0],finish:[14.5,1],par:4,lesson:null,bounds:[-1,-2,17,9],tiles:[{x:-1,y:9,w:1,h:11,type:"Stone",bit:0},{x:16,y:9,w:1,h:11,type:"Stone",bit:0},{x:0,y:9,w:16,h:1,type:"Stone",bit:0},{x:0,y:0,w:7,h:1,type:"Stone",bit:0},{x:7,y:-1,w:3,h:1,type:"Stone",bit:0},{x:10,y:0,w:6,h:1,type:"Stone",bit:0},{x:7,y:8,w:2,h:4,type:"Stone",bit:0},{x:9,y:4,w:1,h:5,type:"Glass",bit:1},{x:13,y:1,w:3,h:1,type:"Goal",bit:0}]},{start:[-1.5,.48],exit:[0,0],finish:[-22.5,8],par:4,lesson:null,bounds:[-24,-1,0,10],tiles:[{x:-3,y:0,w:3,h:1,type:"Stone",bit:0},{x:-10,y:0,w:4,h:1,type:"Spring",bit:0},{x:-15,y:7,w:4,h:1,type:"Stone",bit:0},{x:-16,y:10,w:1,h:4,type:"Glass",bit:1},{x:-24,y:8,w:3,h:1,type:"Goal",bit:0}]},{start:[2,.48],exit:[0,0],finish:[14.5,12],par:5,lesson:null,bounds:[0,-1,16,14],tiles:[{x:0,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:3,w:3,h:1,type:"Stone",bit:0},{x:6,y:6,w:3,h:1,type:"Glass",bit:1},{x:1,y:7,w:3,h:1,type:"Stone",bit:0},{x:7,y:10,w:3,h:1,type:"Stone",bit:0},{x:13,y:12,w:3,h:1,type:"Goal",bit:0}]},{start:[-2,.48],exit:[0,0],finish:[-19.5,5],par:3,lesson:null,bounds:[-21,-1,0,7],tiles:[{x:-4,y:0,w:4,h:1,type:"Stone",bit:0},{x:-9,y:2,w:3,h:1,type:"Stone",bit:0},{x:-15,y:4,w:3,h:1,type:"Stone",bit:0},{x:-21,y:5,w:3,h:1,type:"Goal",bit:0}]},{start:[2,.48],exit:[0,0],finish:[17.5,2],par:4,lesson:null,bounds:[-1,-2,20,10],tiles:[{x:-1,y:10,w:1,h:12,type:"Stone",bit:0},{x:19,y:10,w:1,h:12,type:"Stone",bit:0},{x:0,y:10,w:19,h:1,type:"Stone",bit:0},{x:0,y:0,w:19,h:1,type:"Stone",bit:0},{x:7,y:9,w:1,h:9,type:"Glass",bit:1},{x:9,y:1,w:1,h:1,type:"Stone",bit:0},{x:13,y:9,w:1,h:9,type:"Glass",bit:2},{x:16,y:2,w:3,h:1,type:"Goal",bit:0}]},{start:[-2,.48],exit:[0,0],finish:[-2.5,7],par:2,lesson:null,bounds:[-10,-1,0,9],tiles:[{x:-4,y:0,w:4,h:1,type:"Stone",bit:0},{x:-9,y:3,w:3,h:1,type:"Stone",bit:0},{x:-4,y:7,w:3,h:1,type:"Goal",bit:0},{x:-10,y:7,w:1,h:7,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[15,0],par:4,lesson:"Wind vents lift you up",bounds:[-2,-1,17,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Lift",bit:0},{x:6,y:0,w:4,h:1,type:"Stone",bit:0},{x:13,y:0,w:4,h:1,type:"Goal",bit:0}]},{start:[-2.5,.48],exit:[0,0],finish:[-10.5,1],par:1,lesson:null,bounds:[-13,-2,0,5],tiles:[{x:-5,y:0,w:5,h:1,type:"Stone",bit:0},{x:-9,y:0,w:4,h:1,type:"Spikes",bit:0},{x:-12,y:1,w:3,h:1,type:"Goal",bit:0},{x:-13,y:5,w:1,h:7,type:"Stone",bit:0}]},{start:[2.5,8.48],exit:[0,0],finish:[2.5,1],par:3,lesson:null,bounds:[-1,-2,14,13],tiles:[{x:-1,y:13,w:1,h:15,type:"Stone",bit:0},{x:13,y:13,w:1,h:15,type:"Stone",bit:0},{x:0,y:13,w:13,h:1,type:"Stone",bit:0},{x:0,y:8,w:5,h:1,type:"Stone",bit:0},{x:8,y:4,w:5,h:1,type:"Stone",bit:0},{x:0,y:0,w:13,h:1,type:"Stone",bit:0},{x:1,y:3,w:3,h:1,type:"Glass",bit:1},{x:1,y:1,w:3,h:1,type:"Goal",bit:0}]},{start:[-3,.48],exit:[0,0],finish:[-15.5,7],par:3,lesson:null,bounds:[-17,-2,1,9],tiles:[{x:-6,y:0,w:6,h:1,type:"Stone",bit:0},{x:-6,y:4,w:6,h:1,type:"Glass",bit:1},{x:-10,y:4,w:4,h:1,type:"Stone",bit:0},{x:-17,y:7,w:3,h:1,type:"Goal",bit:0},{x:0,y:7,w:1,h:9,type:"Stone",bit:0}]},{start:[2,.48],exit:[0,0],finish:[16.5,2],par:3,lesson:null,bounds:[0,-2,18,4],tiles:[{x:0,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:1,w:2,h:1,type:"Spikes",bit:0},{x:7,y:2,w:3,h:1,type:"Stone",bit:0},{x:11,y:4,w:1,h:6,type:"Stone",bit:0},{x:15,y:2,w:3,h:1,type:"Goal",bit:0}]},{start:[-2,.48],exit:[0,0],finish:[-18.5,3],par:5,lesson:null,bounds:[-21,-2,1,11],tiles:[{x:0,y:11,w:1,h:13,type:"Stone",bit:0},{x:-21,y:11,w:1,h:13,type:"Stone",bit:0},{x:-20,y:11,w:20,h:1,type:"Stone",bit:0},{x:-20,y:0,w:20,h:1,type:"Stone",bit:0},{x:-7,y:3,w:1,h:3,type:"Stone",bit:0},{x:-7,y:7,w:1,h:4,type:"Glass",bit:1},{x:-7,y:10,w:1,h:3,type:"Stone",bit:0},{x:-14,y:4,w:1,h:4,type:"Stone",bit:0},{x:-14,y:8,w:1,h:4,type:"Glass",bit:2},{x:-14,y:10,w:1,h:2,type:"Stone",bit:0},{x:-20,y:3,w:3,h:1,type:"Goal",bit:0}]},{start:[2.5,.48],exit:[0,0],finish:[9,11],par:4,lesson:null,bounds:[-1,-2,12,13],tiles:[{x:1,y:0,w:3,h:1,type:"Stone",bit:0},{x:-1,y:12,w:1,h:14,type:"Stone",bit:0},{x:11,y:12,w:1,h:14,type:"Stone",bit:0},{x:7,y:3,w:4,h:1,type:"Stone",bit:0},{x:4,y:7,w:3,h:1,type:"Glass",bit:1},{x:0,y:7,w:4,h:1,type:"Stone",bit:0},{x:7,y:11,w:4,h:1,type:"Goal",bit:0}]},{start:[-2,.48],exit:[0,0],finish:[-17.5,5],par:4,lesson:null,bounds:[-19,-4,0,8],tiles:[{x:-4,y:0,w:4,h:1,type:"Stone",bit:0},{x:-10,y:-3,w:4,h:1,type:"Spring",bit:0},{x:-10,y:4,w:3,h:1,type:"Stone",bit:0},{x:-13,y:8,w:1,h:12,type:"Glass",bit:1},{x:-19,y:5,w:3,h:1,type:"Goal",bit:0}]},{start:[2,.48],exit:[0,0],finish:[23.5,3],par:4,lesson:null,bounds:[0,-1,25,5],tiles:[{x:0,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:3,w:2,h:1,type:"Stone",bit:0},{x:10,y:1,w:2,h:1,type:"Stone",bit:0},{x:16,y:4,w:2,h:1,type:"Stone",bit:0},{x:18,y:0,w:2,h:1,type:"Stone",bit:0},{x:22,y:3,w:3,h:1,type:"Goal",bit:0}]},{start:[-3.5,.48],exit:[0,0],finish:[-14.5,1],par:4,lesson:null,bounds:[-17,-2,1,9],tiles:[{x:0,y:9,w:1,h:11,type:"Stone",bit:0},{x:-17,y:9,w:1,h:11,type:"Stone",bit:0},{x:-16,y:9,w:16,h:1,type:"Stone",bit:0},{x:-7,y:0,w:7,h:1,type:"Stone",bit:0},{x:-10,y:-1,w:3,h:1,type:"Stone",bit:0},{x:-16,y:0,w:6,h:1,type:"Stone",bit:0},{x:-9,y:8,w:2,h:5,type:"Stone",bit:0},{x:-10,y:4,w:1,h:5,type:"Glass",bit:1},{x:-16,y:1,w:3,h:1,type:"Goal",bit:0}]},{start:[0,.48],exit:[0,0],finish:[17,0],par:4,lesson:"Belts carry you to the right",bounds:[-2,-3,19,2],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:0,w:4,h:1,type:"Belt",bit:0},{x:8,y:-2,w:4,h:1,type:"Stone",bit:0},{x:15,y:0,w:4,h:1,type:"Goal",bit:0}]},{start:[-2,.48],exit:[0,0],finish:[-14.5,13],par:5,lesson:null,bounds:[-16,-1,0,15],tiles:[{x:-4,y:0,w:4,h:1,type:"Stone",bit:0},{x:-9,y:3,w:3,h:1,type:"Stone",bit:0},{x:-9,y:6,w:3,h:1,type:"Glass",bit:1},{x:-4,y:7,w:3,h:1,type:"Stone",bit:0},{x:-10,y:10,w:3,h:1,type:"Stone",bit:0},{x:-16,y:13,w:3,h:1,type:"Goal",bit:0}]},{start:[2,.48],exit:[0,0],finish:[22.5,7],par:3,lesson:null,bounds:[0,-1,24,9],tiles:[{x:0,y:0,w:4,h:1,type:"Stone",bit:0},{x:7,y:3,w:3,h:1,type:"Stone",bit:0},{x:14,y:6,w:3,h:1,type:"Stone",bit:0},{x:21,y:7,w:3,h:1,type:"Goal",bit:0}]},{start:[-2,.48],exit:[0,0],finish:[-17.5,3],par:4,lesson:null,bounds:[-20,-2,1,10],tiles:[{x:0,y:10,w:1,h:12,type:"Stone",bit:0},{x:-20,y:10,w:1,h:12,type:"Stone",bit:0},{x:-19,y:10,w:19,h:1,type:"Stone",bit:0},{x:-19,y:0,w:19,h:1,type:"Stone",bit:0},{x:-8,y:9,w:1,h:9,type:"Glass",bit:1},{x:-10,y:2,w:1,h:2,type:"Stone",bit:0},{x:-15,y:9,w:1,h:9,type:"Glass",bit:2},{x:-19,y:3,w:3,h:1,type:"Goal",bit:0}]},{start:[2,.48],exit:[0,0],finish:[2.5,8],par:2,lesson:null,bounds:[0,-1,11,10],tiles:[{x:0,y:0,w:4,h:1,type:"Stone",bit:0},{x:7,y:3,w:3,h:1,type:"Stone",bit:0},{x:1,y:8,w:3,h:1,type:"Goal",bit:0},{x:10,y:8,w:1,h:8,type:"Stone",bit:0}]},{start:[-1.5,.48],exit:[0,0],finish:[-17,7],par:2,lesson:null,bounds:[-20,-1,0,10],tiles:[{x:-3,y:0,w:3,h:1,type:"Stone",bit:0},{x:-11,y:0,w:4,h:1,type:"Spring",bit:0},{x:-19,y:7,w:4,h:1,type:"Goal",bit:0},{x:-20,y:10,w:1,h:11,type:"Stone",bit:0}]},{start:[2.5,.48],exit:[0,0],finish:[11.5,2],par:1,lesson:null,bounds:[0,-2,14,5],tiles:[{x:0,y:0,w:5,h:1,type:"Stone",bit:0},{x:5,y:0,w:5,h:1,type:"Spikes",bit:0},{x:10,y:2,w:3,h:1,type:"Goal",bit:0},{x:13,y:5,w:1,h:7,type:"Stone",bit:0}]},{start:[-3,8.48],exit:[0,0],finish:[-2.5,1],par:3,lesson:null,bounds:[-14,-2,1,13],tiles:[{x:0,y:13,w:1,h:15,type:"Stone",bit:0},{x:-14,y:13,w:1,h:15,type:"Stone",bit:0},{x:-13,y:13,w:13,h:1,type:"Stone",bit:0},{x:-6,y:8,w:6,h:1,type:"Stone",bit:0},{x:-13,y:4,w:5,h:1,type:"Stone",bit:0},{x:-13,y:0,w:13,h:1,type:"Stone",bit:0},{x:-4,y:3,w:3,h:1,type:"Glass",bit:1},{x:-4,y:1,w:3,h:1,type:"Goal",bit:0}]},{start:[3,.48],exit:[0,0],finish:[16.5,7],par:3,lesson:null,bounds:[-1,-2,18,9],tiles:[{x:0,y:0,w:6,h:1,type:"Stone",bit:0},{x:0,y:4,w:6,h:1,type:"Glass",bit:1},{x:6,y:4,w:4,h:1,type:"Stone",bit:0},{x:15,y:7,w:3,h:1,type:"Goal",bit:0},{x:-1,y:7,w:1,h:9,type:"Stone",bit:0}]},{start:[-2,.48],exit:[0,0],finish:[-17.5,2],par:3,lesson:null,bounds:[-19,-2,0,4],tiles:[{x:-4,y:0,w:4,h:1,type:"Stone",bit:0},{x:-6,y:1,w:2,h:1,type:"Spikes",bit:0},{x:-11,y:2,w:3,h:1,type:"Stone",bit:0},{x:-12,y:4,w:1,h:6,type:"Stone",bit:0},{x:-19,y:2,w:3,h:1,type:"Goal",bit:0}]},{start:[0,.48],exit:[0,0],finish:[14,0],par:4,lesson:"Jump over the spinning saws",bounds:[-2,-1,16,2],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:1,w:1,h:1,type:"Saw",bit:0},{x:5,y:0,w:4,h:1,type:"Stone",bit:0},{x:12,y:0,w:4,h:1,type:"Goal",bit:0}]},{start:[-2.5,.48],exit:[0,0],finish:[-9,10],par:4,lesson:null,bounds:[-12,-2,1,12],tiles:[{x:-4,y:0,w:3,h:1,type:"Stone",bit:0},{x:0,y:12,w:1,h:14,type:"Stone",bit:0},{x:-12,y:12,w:1,h:14,type:"Stone",bit:0},{x:-11,y:3,w:3,h:1,type:"Stone",bit:0},{x:-7,y:7,w:3,h:1,type:"Glass",bit:1},{x:-4,y:7,w:4,h:1,type:"Stone",bit:0},{x:-11,y:10,w:4,h:1,type:"Goal",bit:0}]},{start:[2,.48],exit:[0,0],finish:[17.5,6],par:4,lesson:null,bounds:[0,-4,19,9],tiles:[{x:0,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:-3,w:4,h:1,type:"Spring",bit:0},{x:7,y:4,w:3,h:1,type:"Stone",bit:0},{x:12,y:9,w:1,h:13,type:"Glass",bit:1},{x:16,y:6,w:3,h:1,type:"Goal",bit:0}]},{start:[-2,.48],exit:[0,0],finish:[-24.5,3],par:4,lesson:null,bounds:[-26,-1,0,5],tiles:[{x:-4,y:0,w:4,h:1,type:"Stone",bit:0},{x:-8,y:3,w:2,h:1,type:"Stone",bit:0},{x:-12,y:1,w:2,h:1,type:"Stone",bit:0},{x:-18,y:4,w:2,h:1,type:"Stone",bit:0},{x:-20,y:0,w:2,h:1,type:"Stone",bit:0},{x:-26,y:3,w:3,h:1,type:"Goal",bit:0}]},{start:[3,.48],exit:[0,0],finish:[14.5,1],par:4,lesson:null,bounds:[-1,-2,17,9],tiles:[{x:-1,y:9,w:1,h:11,type:"Stone",bit:0},{x:16,y:9,w:1,h:11,type:"Stone",bit:0},{x:0,y:9,w:16,h:1,type:"Stone",bit:0},{x:0,y:0,w:6,h:1,type:"Stone",bit:0},{x:6,y:-1,w:4,h:1,type:"Stone",bit:0},{x:10,y:0,w:6,h:1,type:"Stone",bit:0},{x:7,y:8,w:2,h:4,type:"Stone",bit:0},{x:9,y:4,w:1,h:5,type:"Glass",bit:1},{x:13,y:1,w:3,h:1,type:"Goal",bit:0}]},{start:[-1.5,.48],exit:[0,0],finish:[-23.5,9],par:4,lesson:null,bounds:[-25,-1,0,11],tiles:[{x:-3,y:0,w:3,h:1,type:"Stone",bit:0},{x:-11,y:0,w:4,h:1,type:"Spring",bit:0},{x:-16,y:7,w:4,h:1,type:"Stone",bit:0},{x:-17,y:10,w:1,h:4,type:"Glass",bit:1},{x:-25,y:9,w:3,h:1,type:"Goal",bit:0}]},{start:[2,.48],exit:[0,0],finish:[14.5,14],par:5,lesson:null,bounds:[0,-1,16,16],tiles:[{x:0,y:0,w:4,h:1,type:"Stone",bit:0},{x:7,y:3,w:3,h:1,type:"Stone",bit:0},{x:7,y:6,w:3,h:1,type:"Glass",bit:1},{x:1,y:7,w:3,h:1,type:"Stone",bit:0},{x:7,y:10,w:3,h:1,type:"Stone",bit:0},{x:13,y:14,w:3,h:1,type:"Goal",bit:0}]},{start:[-2,.48],exit:[0,0],finish:[-22.5,3],par:3,lesson:null,bounds:[-24,-1,0,5],tiles:[{x:-4,y:0,w:4,h:1,type:"Stone",bit:0},{x:-9,y:1,w:2,h:1,type:"Stone",bit:0},{x:-16,y:2,w:2,h:1,type:"Stone",bit:0},{x:-24,y:3,w:3,h:1,type:"Goal",bit:0}]},{start:[2,.48],exit:[0,0],finish:[17.5,1],par:4,lesson:null,bounds:[-1,-2,20,10],tiles:[{x:-1,y:10,w:1,h:12,type:"Stone",bit:0},{x:19,y:10,w:1,h:12,type:"Stone",bit:0},{x:0,y:10,w:19,h:1,type:"Stone",bit:0},{x:0,y:0,w:19,h:1,type:"Stone",bit:0},{x:7,y:9,w:1,h:9,type:"Glass",bit:1},{x:9,y:2,w:1,h:2,type:"Stone",bit:0},{x:12,y:9,w:1,h:9,type:"Glass",bit:2},{x:16,y:1,w:3,h:1,type:"Goal",bit:0}]},{start:[-2,.48],exit:[0,0],finish:[-2.5,6],par:2,lesson:null,bounds:[-10,-1,0,9],tiles:[{x:-4,y:0,w:4,h:1,type:"Stone",bit:0},{x:-9,y:3,w:2,h:1,type:"Stone",bit:0},{x:-4,y:6,w:3,h:1,type:"Goal",bit:0},{x:-10,y:9,w:1,h:9,type:"Stone",bit:0}]},{start:[1.5,.48],exit:[0,0],finish:[17,7],par:2,lesson:null,bounds:[0,-1,20,10],tiles:[{x:0,y:0,w:3,h:1,type:"Stone",bit:0},{x:7,y:0,w:4,h:1,type:"Spring",bit:0},{x:15,y:7,w:4,h:1,type:"Goal",bit:0},{x:19,y:10,w:1,h:11,type:"Stone",bit:0}]},{start:[-2.5,.48],exit:[0,0],finish:[-12.5,0],par:1,lesson:null,bounds:[-15,-2,0,5],tiles:[{x:-5,y:0,w:5,h:1,type:"Stone",bit:0},{x:-11,y:0,w:6,h:1,type:"Spikes",bit:0},{x:-14,y:0,w:3,h:1,type:"Goal",bit:0},{x:-15,y:5,w:1,h:7,type:"Stone",bit:0}]},{start:[3,8.48],exit:[0,0],finish:[2.5,1],par:3,lesson:null,bounds:[-1,-2,14,13],tiles:[{x:-1,y:13,w:1,h:15,type:"Stone",bit:0},{x:13,y:13,w:1,h:15,type:"Stone",bit:0},{x:0,y:13,w:13,h:1,type:"Stone",bit:0},{x:0,y:8,w:6,h:1,type:"Stone",bit:0},{x:8,y:4,w:5,h:1,type:"Stone",bit:0},{x:0,y:0,w:13,h:1,type:"Stone",bit:0},{x:1,y:3,w:3,h:1,type:"Glass",bit:1},{x:1,y:1,w:3,h:1,type:"Goal",bit:0}]},{start:[-3,.48],exit:[0,0],finish:[-17.5,7],par:3,lesson:null,bounds:[-19,-2,1,9],tiles:[{x:-6,y:0,w:6,h:1,type:"Stone",bit:0},{x:-6,y:4,w:6,h:1,type:"Glass",bit:1},{x:-10,y:4,w:4,h:1,type:"Stone",bit:0},{x:-19,y:7,w:3,h:1,type:"Goal",bit:0},{x:0,y:7,w:1,h:9,type:"Stone",bit:0}]},{start:[2,.48],exit:[0,0],finish:[18.5,2],par:3,lesson:null,bounds:[0,-2,20,4],tiles:[{x:0,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:1,w:2,h:1,type:"Spikes",bit:0},{x:8,y:2,w:2,h:1,type:"Stone",bit:0},{x:11,y:4,w:1,h:6,type:"Stone",bit:0},{x:17,y:2,w:3,h:1,type:"Goal",bit:0}]},{start:[-2,.48],exit:[0,0],finish:[-18.5,2],par:5,lesson:null,bounds:[-21,-2,1,11],tiles:[{x:0,y:11,w:1,h:13,type:"Stone",bit:0},{x:-21,y:11,w:1,h:13,type:"Stone",bit:0},{x:-20,y:11,w:20,h:1,type:"Stone",bit:0},{x:-20,y:0,w:20,h:1,type:"Stone",bit:0},{x:-7,y:3,w:1,h:3,type:"Stone",bit:0},{x:-7,y:7,w:1,h:4,type:"Glass",bit:1},{x:-7,y:10,w:1,h:3,type:"Stone",bit:0},{x:-14,y:3,w:1,h:3,type:"Stone",bit:0},{x:-14,y:7,w:1,h:4,type:"Glass",bit:2},{x:-14,y:10,w:1,h:3,type:"Stone",bit:0},{x:-20,y:2,w:3,h:1,type:"Goal",bit:0}]},{start:[2.5,.48],exit:[0,0],finish:[9,11],par:4,lesson:null,bounds:[-1,-2,12,13],tiles:[{x:1,y:0,w:3,h:1,type:"Stone",bit:0},{x:-1,y:12,w:1,h:14,type:"Stone",bit:0},{x:11,y:12,w:1,h:14,type:"Stone",bit:0},{x:8,y:3,w:3,h:1,type:"Stone",bit:0},{x:4,y:7,w:3,h:1,type:"Glass",bit:1},{x:0,y:7,w:4,h:1,type:"Stone",bit:0},{x:7,y:11,w:4,h:1,type:"Goal",bit:0}]},{start:[-2,.48],exit:[0,0],finish:[-17.5,6],par:4,lesson:null,bounds:[-19,-4,0,10],tiles:[{x:-4,y:0,w:4,h:1,type:"Stone",bit:0},{x:-10,y:-3,w:4,h:1,type:"Spring",bit:0},{x:-9,y:4,w:2,h:1,type:"Stone",bit:0},{x:-13,y:10,w:1,h:14,type:"Glass",bit:1},{x:-19,y:6,w:3,h:1,type:"Goal",bit:0}]},{start:[2,.48],exit:[0,0],finish:[25.5,3],par:4,lesson:null,bounds:[0,-1,27,5],tiles:[{x:0,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:3,w:2,h:1,type:"Stone",bit:0},{x:10,y:1,w:2,h:1,type:"Stone",bit:0},{x:16,y:4,w:2,h:1,type:"Stone",bit:0},{x:18,y:0,w:2,h:1,type:"Stone",bit:0},{x:24,y:3,w:3,h:1,type:"Goal",bit:0}]},{start:[-3,.48],exit:[0,0],finish:[-14.5,1],par:4,lesson:null,bounds:[-17,-2,1,9],tiles:[{x:0,y:9,w:1,h:11,type:"Stone",bit:0},{x:-17,y:9,w:1,h:11,type:"Stone",bit:0},{x:-16,y:9,w:16,h:1,type:"Stone",bit:0},{x:-6,y:0,w:6,h:1,type:"Stone",bit:0},{x:-10,y:-1,w:4,h:1,type:"Stone",bit:0},{x:-16,y:0,w:6,h:1,type:"Stone",bit:0},{x:-9,y:8,w:2,h:5,type:"Stone",bit:0},{x:-10,y:4,w:1,h:5,type:"Glass",bit:1},{x:-16,y:1,w:3,h:1,type:"Goal",bit:0}]},{start:[1.5,.48],exit:[0,0],finish:[23.5,9],par:4,lesson:null,bounds:[0,-1,25,11],tiles:[{x:0,y:0,w:3,h:1,type:"Stone",bit:0},{x:7,y:0,w:4,h:1,type:"Spring",bit:0},{x:12,y:7,w:4,h:1,type:"Stone",bit:0},{x:16,y:10,w:1,h:4,type:"Glass",bit:1},{x:22,y:9,w:3,h:1,type:"Goal",bit:0}]},{start:[-2,.48],exit:[0,0],finish:[-14.5,12],par:5,lesson:null,bounds:[-16,-1,0,14],tiles:[{x:-4,y:0,w:4,h:1,type:"Stone",bit:0},{x:-10,y:3,w:3,h:1,type:"Stone",bit:0},{x:-10,y:6,w:3,h:1,type:"Glass",bit:1},{x:-4,y:7,w:3,h:1,type:"Stone",bit:0},{x:-10,y:10,w:3,h:1,type:"Stone",bit:0},{x:-16,y:12,w:3,h:1,type:"Goal",bit:0}]},{start:[2,.48],exit:[0,0],finish:[25.5,5],par:3,lesson:null,bounds:[0,-1,27,7],tiles:[{x:0,y:0,w:4,h:1,type:"Stone",bit:0},{x:8,y:2,w:2,h:1,type:"Stone",bit:0},{x:16,y:4,w:2,h:1,type:"Stone",bit:0},{x:24,y:5,w:3,h:1,type:"Goal",bit:0}]},{start:[-2,.48],exit:[0,0],finish:[-17.5,2],par:4,lesson:null,bounds:[-20,-2,1,10],tiles:[{x:0,y:10,w:1,h:12,type:"Stone",bit:0},{x:-20,y:10,w:1,h:12,type:"Stone",bit:0},{x:-19,y:10,w:19,h:1,type:"Stone",bit:0},{x:-19,y:0,w:19,h:1,type:"Stone",bit:0},{x:-8,y:9,w:1,h:9,type:"Glass",bit:1},{x:-10,y:3,w:1,h:3,type:"Stone",bit:0},{x:-14,y:9,w:1,h:9,type:"Glass",bit:2},{x:-19,y:2,w:3,h:1,type:"Goal",bit:0}]},{start:[2,.48],exit:[0,0],finish:[2.5,7],par:2,lesson:null,bounds:[0,-1,11,10],tiles:[{x:0,y:0,w:4,h:1,type:"Stone",bit:0},{x:8,y:3,w:2,h:1,type:"Stone",bit:0},{x:1,y:7,w:3,h:1,type:"Goal",bit:0},{x:10,y:10,w:1,h:10,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[17,0],par:4,lesson:"Ice keeps you sliding",bounds:[-2,-3,19,2],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:0,w:4,h:1,type:"Ice",bit:0},{x:8,y:-2,w:4,h:1,type:"Stone",bit:0},{x:15,y:0,w:4,h:1,type:"Goal",bit:0}]},{start:[2.5,.48],exit:[0,0],finish:[13.5,1],par:2,lesson:null,bounds:[0,-2,16,5],tiles:[{x:0,y:0,w:5,h:1,type:"Stone",bit:0},{x:5,y:0,w:7,h:1,type:"Spikes",bit:0},{x:12,y:1,w:3,h:1,type:"Goal",bit:0},{x:15,y:5,w:1,h:7,type:"Stone",bit:0}]},{start:[-3.5,8.48],exit:[0,0],finish:[-2.5,1],par:4,lesson:null,bounds:[-14,-2,1,13],tiles:[{x:0,y:13,w:1,h:15,type:"Stone",bit:0},{x:-14,y:13,w:1,h:15,type:"Stone",bit:0},{x:-13,y:13,w:13,h:1,type:"Stone",bit:0},{x:-7,y:8,w:7,h:1,type:"Stone",bit:0},{x:-13,y:4,w:5,h:1,type:"Stone",bit:0},{x:-13,y:0,w:13,h:1,type:"Stone",bit:0},{x:-4,y:3,w:3,h:1,type:"Glass",bit:1},{x:-4,y:1,w:3,h:1,type:"Goal",bit:0},{x:-6,y:4,w:1,h:4,type:"Glass",bit:2}]},{start:[3,.48],exit:[0,0],finish:[18.5,7],par:3,lesson:null,bounds:[-1,-2,20,9],tiles:[{x:0,y:0,w:6,h:1,type:"Stone",bit:0},{x:0,y:4,w:6,h:1,type:"Glass",bit:1},{x:6,y:4,w:4,h:1,type:"Stone",bit:0},{x:17,y:7,w:3,h:1,type:"Goal",bit:0},{x:-1,y:7,w:1,h:9,type:"Stone",bit:0}]},{start:[-2,.48],exit:[0,0],finish:[-19.5,2],par:3,lesson:null,bounds:[-21,-2,0,4],tiles:[{x:-4,y:0,w:4,h:1,type:"Stone",bit:0},{x:-6,y:1,w:2,h:1,type:"Spikes",bit:0},{x:-11,y:2,w:2,h:1,type:"Stone",bit:0},{x:-12,y:4,w:1,h:6,type:"Stone",bit:0},{x:-21,y:2,w:3,h:1,type:"Goal",bit:0}]},{start:[2,.48],exit:[0,0],finish:[18.5,3],par:5,lesson:null,bounds:[-1,-2,21,11],tiles:[{x:-1,y:11,w:1,h:13,type:"Stone",bit:0},{x:20,y:11,w:1,h:13,type:"Stone",bit:0},{x:0,y:11,w:20,h:1,type:"Stone",bit:0},{x:0,y:0,w:20,h:1,type:"Stone",bit:0},{x:6,y:2,w:1,h:2,type:"Stone",bit:0},{x:6,y:6,w:1,h:4,type:"Glass",bit:1},{x:6,y:10,w:1,h:4,type:"Stone",bit:0},{x:13,y:4,w:1,h:4,type:"Stone",bit:0},{x:13,y:8,w:1,h:4,type:"Glass",bit:2},{x:13,y:10,w:1,h:2,type:"Stone",bit:0},{x:17,y:3,w:3,h:1,type:"Goal",bit:0}]},{start:[-2.5,.48],exit:[0,0],finish:[-9,10],par:4,lesson:null,bounds:[-12,-2,1,12],tiles:[{x:-4,y:0,w:3,h:1,type:"Stone",bit:0},{x:0,y:12,w:1,h:14,type:"Stone",bit:0},{x:-12,y:12,w:1,h:14,type:"Stone",bit:0},{x:-11,y:3,w:2,h:1,type:"Stone",bit:0},{x:-7,y:7,w:3,h:1,type:"Glass",bit:1},{x:-4,y:7,w:4,h:1,type:"Stone",bit:0},{x:-11,y:10,w:4,h:1,type:"Goal",bit:0}]},{start:[2,.48],exit:[0,0],finish:[17.5,7],par:4,lesson:null,bounds:[0,-4,19,11],tiles:[{x:0,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:-3,w:4,h:1,type:"Spring",bit:0},{x:7,y:4,w:2,h:1,type:"Stone",bit:0},{x:12,y:11,w:1,h:15,type:"Glass",bit:1},{x:16,y:7,w:3,h:1,type:"Goal",bit:0}]},{start:[-2,.48],exit:[0,0],finish:[-26.5,3],par:4,lesson:null,bounds:[-28,-1,0,5],tiles:[{x:-4,y:0,w:4,h:1,type:"Stone",bit:0},{x:-8,y:3,w:2,h:1,type:"Stone",bit:0},{x:-12,y:1,w:2,h:1,type:"Stone",bit:0},{x:-18,y:4,w:2,h:1,type:"Stone",bit:0},{x:-20,y:0,w:2,h:1,type:"Stone",bit:0},{x:-28,y:3,w:3,h:1,type:"Goal",bit:0}]},{start:[2.5,.48],exit:[0,0],finish:[14.5,1],par:4,lesson:null,bounds:[-1,-2,17,9],tiles:[{x:-1,y:9,w:1,h:11,type:"Stone",bit:0},{x:16,y:9,w:1,h:11,type:"Stone",bit:0},{x:0,y:9,w:16,h:1,type:"Stone",bit:0},{x:0,y:0,w:5,h:1,type:"Stone",bit:0},{x:5,y:-1,w:5,h:1,type:"Stone",bit:0},{x:10,y:0,w:6,h:1,type:"Stone",bit:0},{x:7,y:8,w:2,h:4,type:"Stone",bit:0},{x:9,y:4,w:1,h:5,type:"Glass",bit:1},{x:13,y:1,w:3,h:1,type:"Goal",bit:0}]},{start:[-1.5,.48],exit:[0,0],finish:[-24.5,10],par:4,lesson:null,bounds:[-26,-1,0,12],tiles:[{x:-3,y:0,w:3,h:1,type:"Stone",bit:0},{x:-12,y:0,w:4,h:1,type:"Spring",bit:0},{x:-17,y:7,w:4,h:1,type:"Stone",bit:0},{x:-18,y:10,w:1,h:4,type:"Glass",bit:1},{x:-26,y:10,w:3,h:1,type:"Goal",bit:0}]},{start:[2,.48],exit:[0,0],finish:[14.5,13],par:5,lesson:null,bounds:[0,-1,16,15],tiles:[{x:0,y:0,w:4,h:1,type:"Stone",bit:0},{x:8,y:3,w:3,h:1,type:"Stone",bit:0},{x:8,y:6,w:3,h:1,type:"Glass",bit:1},{x:1,y:7,w:3,h:1,type:"Stone",bit:0},{x:7,y:10,w:3,h:1,type:"Stone",bit:0},{x:13,y:13,w:3,h:1,type:"Goal",bit:0}]},{start:[-2,.48],exit:[0,0],finish:[-25.5,7],par:3,lesson:null,bounds:[-27,-1,0,9],tiles:[{x:-4,y:0,w:4,h:1,type:"Stone",bit:0},{x:-10,y:3,w:2,h:1,type:"Stone",bit:0},{x:-18,y:6,w:2,h:1,type:"Stone",bit:0},{x:-27,y:7,w:3,h:1,type:"Goal",bit:0}]},{start:[2,.48],exit:[0,0],finish:[17.5,3],par:4,lesson:null,bounds:[-1,-2,20,10],tiles:[{x:-1,y:10,w:1,h:12,type:"Stone",bit:0},{x:19,y:10,w:1,h:12,type:"Stone",bit:0},{x:0,y:10,w:19,h:1,type:"Stone",bit:0},{x:0,y:0,w:19,h:1,type:"Stone",bit:0},{x:7,y:9,w:1,h:9,type:"Glass",bit:1},{x:9,y:3,w:1,h:3,type:"Stone",bit:0},{x:14,y:9,w:1,h:9,type:"Glass",bit:2},{x:16,y:3,w:3,h:1,type:"Goal",bit:0}]},{start:[-2,.48],exit:[0,0],finish:[-2.5,8],par:2,lesson:null,bounds:[-11,-1,0,11],tiles:[{x:-4,y:0,w:4,h:1,type:"Stone",bit:0},{x:-10,y:3,w:2,h:1,type:"Stone",bit:0},{x:-4,y:8,w:3,h:1,type:"Goal",bit:0},{x:-11,y:11,w:1,h:11,type:"Stone",bit:0}]},{start:[1.5,.48],exit:[0,0],finish:[18,8],par:2,lesson:null,bounds:[0,-1,21,10],tiles:[{x:0,y:0,w:3,h:1,type:"Stone",bit:0},{x:8,y:0,w:4,h:1,type:"Spring",bit:0},{x:16,y:8,w:4,h:1,type:"Goal",bit:0},{x:20,y:10,w:1,h:11,type:"Stone",bit:0}]},{start:[-2.5,.48],exit:[0,0],finish:[-14.5,2],par:2,lesson:null,bounds:[-17,-2,0,5],tiles:[{x:-5,y:0,w:5,h:1,type:"Stone",bit:0},{x:-13,y:0,w:8,h:1,type:"Spikes",bit:0},{x:-16,y:2,w:3,h:1,type:"Goal",bit:0},{x:-17,y:5,w:1,h:7,type:"Stone",bit:0}]},{start:[3.5,8.48],exit:[0,0],finish:[2.5,1],par:4,lesson:null,bounds:[-1,-2,14,13],tiles:[{x:-1,y:13,w:1,h:15,type:"Stone",bit:0},{x:13,y:13,w:1,h:15,type:"Stone",bit:0},{x:0,y:13,w:13,h:1,type:"Stone",bit:0},{x:0,y:8,w:7,h:1,type:"Stone",bit:0},{x:8,y:4,w:5,h:1,type:"Stone",bit:0},{x:0,y:0,w:13,h:1,type:"Stone",bit:0},{x:1,y:3,w:3,h:1,type:"Glass",bit:1},{x:1,y:1,w:3,h:1,type:"Goal",bit:0},{x:5,y:4,w:1,h:4,type:"Glass",bit:2}]},{start:[-3,.48],exit:[0,0],finish:[-19.5,7],par:3,lesson:null,bounds:[-21,-2,1,9],tiles:[{x:-6,y:0,w:6,h:1,type:"Stone",bit:0},{x:-6,y:4,w:6,h:1,type:"Glass",bit:1},{x:-10,y:4,w:4,h:1,type:"Stone",bit:0},{x:-21,y:7,w:3,h:1,type:"Goal",bit:0},{x:0,y:7,w:1,h:9,type:"Stone",bit:0}]},{start:[2,.48],exit:[0,0],finish:[20.5,2],par:3,lesson:null,bounds:[0,-2,22,4],tiles:[{x:0,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:1,w:2,h:1,type:"Spikes",bit:0},{x:9,y:2,w:2,h:1,type:"Stone",bit:0},{x:11,y:4,w:1,h:6,type:"Stone",bit:0},{x:19,y:2,w:3,h:1,type:"Goal",bit:0}]},{start:[-2,.48],exit:[0,0],finish:[-18.5,4],par:5,lesson:null,bounds:[-21,-2,1,11],tiles:[{x:0,y:11,w:1,h:13,type:"Stone",bit:0},{x:-21,y:11,w:1,h:13,type:"Stone",bit:0},{x:-20,y:11,w:20,h:1,type:"Stone",bit:0},{x:-20,y:0,w:20,h:1,type:"Stone",bit:0},{x:-7,y:3,w:1,h:3,type:"Stone",bit:0},{x:-7,y:7,w:1,h:4,type:"Glass",bit:1},{x:-7,y:10,w:1,h:3,type:"Stone",bit:0},{x:-14,y:5,w:1,h:5,type:"Stone",bit:0},{x:-14,y:9,w:1,h:4,type:"Glass",bit:2},{x:-14,y:10,w:1,h:1,type:"Stone",bit:0},{x:-20,y:4,w:3,h:1,type:"Goal",bit:0}]},{start:[2.5,.48],exit:[0,0],finish:[9,11],par:4,lesson:null,bounds:[-1,-2,12,13],tiles:[{x:1,y:0,w:3,h:1,type:"Stone",bit:0},{x:-1,y:12,w:1,h:14,type:"Stone",bit:0},{x:11,y:12,w:1,h:14,type:"Stone",bit:0},{x:9,y:3,w:2,h:1,type:"Stone",bit:0},{x:4,y:7,w:3,h:1,type:"Glass",bit:1},{x:0,y:7,w:4,h:1,type:"Stone",bit:0},{x:7,y:11,w:4,h:1,type:"Goal",bit:0}]},{start:[-2,.48],exit:[0,0],finish:[-17.5,7],par:4,lesson:null,bounds:[-19,-4,0,12],tiles:[{x:-4,y:0,w:4,h:1,type:"Stone",bit:0},{x:-10,y:-3,w:4,h:1,type:"Spring",bit:0},{x:-9,y:4,w:2,h:1,type:"Stone",bit:0},{x:-13,y:12,w:1,h:16,type:"Glass",bit:1},{x:-19,y:7,w:3,h:1,type:"Goal",bit:0}]},{start:[2,.48],exit:[0,0],finish:[27.5,3],par:4,lesson:null,bounds:[0,-1,29,5],tiles:[{x:0,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:3,w:2,h:1,type:"Stone",bit:0},{x:10,y:1,w:2,h:1,type:"Stone",bit:0},{x:16,y:4,w:2,h:1,type:"Stone",bit:0},{x:18,y:0,w:2,h:1,type:"Stone",bit:0},{x:26,y:3,w:3,h:1,type:"Goal",bit:0}]},{start:[-2.5,.48],exit:[0,0],finish:[-14.5,1],par:4,lesson:null,bounds:[-17,-2,1,9],tiles:[{x:0,y:9,w:1,h:11,type:"Stone",bit:0},{x:-17,y:9,w:1,h:11,type:"Stone",bit:0},{x:-16,y:9,w:16,h:1,type:"Stone",bit:0},{x:-5,y:0,w:5,h:1,type:"Stone",bit:0},{x:-10,y:-1,w:5,h:1,type:"Stone",bit:0},{x:-16,y:0,w:6,h:1,type:"Stone",bit:0},{x:-9,y:8,w:2,h:5,type:"Stone",bit:0},{x:-10,y:4,w:1,h:5,type:"Glass",bit:1},{x:-16,y:1,w:3,h:1,type:"Goal",bit:0}]},{start:[0,.48],exit:[0,0],finish:[15,0],par:4,lesson:"Moon beams lower gravity",bounds:[-2,-1,17,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Moon",bit:0},{x:6,y:0,w:4,h:1,type:"Stone",bit:0},{x:13,y:0,w:4,h:1,type:"Goal",bit:0}]},{start:[-2,.48],exit:[0,0],finish:[-14.5,14],par:5,lesson:null,bounds:[-16,-1,0,16],tiles:[{x:-4,y:0,w:4,h:1,type:"Stone",bit:0},{x:-11,y:3,w:3,h:1,type:"Stone",bit:0},{x:-11,y:6,w:3,h:1,type:"Glass",bit:1},{x:-4,y:7,w:3,h:1,type:"Stone",bit:0},{x:-10,y:10,w:3,h:1,type:"Stone",bit:0},{x:-16,y:14,w:3,h:1,type:"Goal",bit:0}]},{start:[0,.48],exit:[0,0],finish:[16.5,0],par:4,lesson:null,bounds:[-2,-2,19,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Moon",bit:0},{x:8,y:0,w:4,h:1,type:"Stone",bit:0},{x:13,y:0,w:1,h:1,type:"Spikes",bit:0},{x:15,y:0,w:3,h:1,type:"Goal",bit:0},{x:18,y:4,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[16,2],par:4,lesson:null,bounds:[-2,-1,19,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Moon",bit:0},{x:6,y:1,w:4,h:1,type:"Stone",bit:0},{x:12,y:7,w:2,h:2,type:"Stone",bit:0},{x:14,y:2,w:4,h:1,type:"Goal",bit:0},{x:18,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[15.5,1],par:4,lesson:null,bounds:[-2,-1,18,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Moon",bit:0},{x:7,y:1,w:4,h:1,type:"Stone",bit:0},{x:14,y:1,w:3,h:1,type:"Goal",bit:0},{x:17,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25,2],par:6,lesson:null,bounds:[-2,-1,28,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Moon",bit:0},{x:8,y:1,w:4,h:1,type:"Stone",bit:0},{x:15,y:6,w:1,h:6,type:"Glass",bit:1},{x:16,y:1,w:4,h:1,type:"Stone",bit:0},{x:23,y:2,w:4,h:1,type:"Goal",bit:0},{x:27,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[21.5,2],par:5,lesson:null,bounds:[-2,-1,24,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Moon",bit:0},{x:6,y:2,w:4,h:1,type:"Stone",bit:0},{x:11,y:2,w:1,h:1,type:"Spikes",bit:0},{x:13,y:2,w:4,h:1,type:"Stone",bit:0},{x:20,y:2,w:3,h:1,type:"Goal",bit:0},{x:23,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24,3],par:5,lesson:null,bounds:[-2,-1,27,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Moon",bit:0},{x:7,y:2,w:4,h:1,type:"Stone",bit:0},{x:13,y:8,w:2,h:2,type:"Stone",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:22,y:3,w:4,h:1,type:"Goal",bit:0},{x:26,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23.5,2],par:5,lesson:null,bounds:[-2,-1,26,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Moon",bit:0},{x:8,y:2,w:4,h:1,type:"Stone",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:22,y:2,w:3,h:1,type:"Goal",bit:0},{x:25,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23,2],par:6,lesson:null,bounds:[-2,-1,26,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Moon",bit:0},{x:6,y:0,w:4,h:1,type:"Stone",bit:0},{x:13,y:6,w:1,h:6,type:"Glass",bit:1},{x:14,y:1,w:4,h:1,type:"Stone",bit:0},{x:21,y:2,w:4,h:1,type:"Goal",bit:0},{x:25,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23.5,1],par:5,lesson:null,bounds:[-2,-1,26,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Moon",bit:0},{x:7,y:0,w:4,h:1,type:"Stone",bit:0},{x:12,y:1,w:1,h:1,type:"Spikes",bit:0},{x:14,y:1,w:4,h:1,type:"Stone",bit:0},{x:18,y:0,w:4,h:1,type:"Spikes",bit:0},{x:22,y:1,w:3,h:1,type:"Goal",bit:0},{x:25,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[26,2],par:5,lesson:null,bounds:[-2,-1,29,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Moon",bit:0},{x:8,y:0,w:4,h:1,type:"Stone",bit:0},{x:14,y:7,w:2,h:2,type:"Stone",bit:0},{x:16,y:1,w:4,h:1,type:"Stone",bit:0},{x:20,y:0,w:4,h:1,type:"Spikes",bit:0},{x:24,y:2,w:4,h:1,type:"Goal",bit:0},{x:28,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[22.5,2],par:5,lesson:null,bounds:[-2,-1,25,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Moon",bit:0},{x:6,y:1,w:4,h:1,type:"Stone",bit:0},{x:13,y:2,w:4,h:1,type:"Stone",bit:0},{x:17,y:1,w:4,h:1,type:"Spikes",bit:0},{x:21,y:2,w:3,h:1,type:"Goal",bit:0},{x:24,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25,3],par:6,lesson:null,bounds:[-2,-1,28,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Moon",bit:0},{x:7,y:1,w:4,h:1,type:"Stone",bit:0},{x:14,y:7,w:1,h:6,type:"Glass",bit:1},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:1,w:4,h:1,type:"Spikes",bit:0},{x:23,y:3,w:4,h:1,type:"Goal",bit:0},{x:27,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24.5,2],par:5,lesson:null,bounds:[-2,-1,27,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Moon",bit:0},{x:8,y:1,w:4,h:1,type:"Stone",bit:0},{x:13,y:2,w:1,h:1,type:"Spikes",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:1,w:4,h:1,type:"Spikes",bit:0},{x:23,y:2,w:3,h:1,type:"Goal",bit:0},{x:26,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25,4],par:5,lesson:null,bounds:[-2,-1,28,9],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Moon",bit:0},{x:6,y:2,w:4,h:1,type:"Stone",bit:0},{x:12,y:9,w:2,h:2,type:"Stone",bit:0},{x:14,y:3,w:4,h:1,type:"Stone",bit:0},{x:18,y:2,w:5,h:1,type:"Saw",bit:0},{x:23,y:4,w:4,h:1,type:"Goal",bit:0},{x:27,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24.5,3],par:5,lesson:null,bounds:[-2,-1,27,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Moon",bit:0},{x:7,y:2,w:4,h:1,type:"Stone",bit:0},{x:14,y:3,w:4,h:1,type:"Stone",bit:0},{x:18,y:2,w:5,h:1,type:"Saw",bit:0},{x:23,y:3,w:3,h:1,type:"Goal",bit:0},{x:26,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[27,4],par:6,lesson:null,bounds:[-2,-1,30,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Moon",bit:0},{x:8,y:2,w:4,h:1,type:"Stone",bit:0},{x:15,y:8,w:1,h:6,type:"Glass",bit:1},{x:16,y:3,w:4,h:1,type:"Stone",bit:0},{x:20,y:2,w:5,h:1,type:"Saw",bit:0},{x:25,y:4,w:4,h:1,type:"Goal",bit:0},{x:29,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23.5,2],par:5,lesson:null,bounds:[-2,-1,26,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Moon",bit:0},{x:6,y:0,w:4,h:1,type:"Stone",bit:0},{x:11,y:2,w:1,h:1,type:"Spikes",bit:0},{x:13,y:2,w:4,h:1,type:"Stone",bit:0},{x:17,y:1,w:5,h:1,type:"Saw",bit:0},{x:22,y:2,w:3,h:1,type:"Goal",bit:0},{x:25,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[26,3],par:5,lesson:null,bounds:[-2,-1,29,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Moon",bit:0},{x:7,y:0,w:4,h:1,type:"Stone",bit:0},{x:13,y:8,w:2,h:2,type:"Stone",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:1,w:5,h:1,type:"Saw",bit:0},{x:24,y:3,w:4,h:1,type:"Goal",bit:0},{x:28,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[26.5,2],par:6,lesson:null,bounds:[-2,-1,29,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Moon",bit:0},{x:8,y:0,w:4,h:1,type:"Stone",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:1,w:6,h:1,type:"Saw",bit:0},{x:24,y:5,w:1,h:5,type:"Glass",bit:1},{x:25,y:2,w:3,h:1,type:"Goal",bit:0},{x:28,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[26,4],par:7,lesson:null,bounds:[-2,-1,29,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Moon",bit:0},{x:6,y:1,w:4,h:1,type:"Stone",bit:0},{x:13,y:8,w:1,h:6,type:"Glass",bit:1},{x:14,y:3,w:4,h:1,type:"Stone",bit:0},{x:18,y:2,w:6,h:1,type:"Saw",bit:0},{x:23,y:6,w:1,h:5,type:"Glass",bit:2},{x:24,y:4,w:4,h:1,type:"Goal",bit:0},{x:28,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25.5,3],par:6,lesson:null,bounds:[-2,-1,28,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Moon",bit:0},{x:7,y:1,w:4,h:1,type:"Stone",bit:0},{x:12,y:3,w:1,h:1,type:"Spikes",bit:0},{x:14,y:3,w:4,h:1,type:"Stone",bit:0},{x:18,y:2,w:6,h:1,type:"Saw",bit:0},{x:23,y:6,w:1,h:5,type:"Glass",bit:1},{x:24,y:3,w:3,h:1,type:"Goal",bit:0},{x:27,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[28,4],par:6,lesson:null,bounds:[-2,-1,31,9],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Moon",bit:0},{x:8,y:1,w:4,h:1,type:"Stone",bit:0},{x:14,y:9,w:2,h:2,type:"Stone",bit:0},{x:16,y:3,w:4,h:1,type:"Stone",bit:0},{x:20,y:2,w:6,h:1,type:"Saw",bit:0},{x:25,y:6,w:1,h:5,type:"Glass",bit:1},{x:26,y:4,w:4,h:1,type:"Goal",bit:0},{x:30,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24.5,4],par:6,lesson:null,bounds:[-2,-1,27,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Moon",bit:0},{x:6,y:2,w:4,h:1,type:"Stone",bit:0},{x:13,y:4,w:4,h:1,type:"Stone",bit:0},{x:17,y:3,w:6,h:1,type:"Saw",bit:0},{x:22,y:7,w:1,h:5,type:"Glass",bit:1},{x:23,y:4,w:3,h:1,type:"Goal",bit:0},{x:26,y:8,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[15,0],par:4,lesson:"Crosswinds push you right",bounds:[-2,-1,17,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Wind",bit:0},{x:6,y:0,w:4,h:1,type:"Stone",bit:0},{x:13,y:0,w:4,h:1,type:"Goal",bit:0}]},{start:[0,.48],exit:[0,0],finish:[17,1],par:5,lesson:null,bounds:[-2,-2,20,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Wind",bit:0},{x:7,y:0,w:4,h:1,type:"Stone",bit:0},{x:14,y:5,w:1,h:6,type:"Glass",bit:1},{x:15,y:1,w:4,h:1,type:"Goal",bit:0},{x:19,y:4,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[16.5,0],par:4,lesson:null,bounds:[-2,-2,19,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Wind",bit:0},{x:8,y:0,w:4,h:1,type:"Stone",bit:0},{x:13,y:0,w:1,h:1,type:"Spikes",bit:0},{x:15,y:0,w:3,h:1,type:"Goal",bit:0},{x:18,y:4,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[16,2],par:4,lesson:null,bounds:[-2,-1,19,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Wind",bit:0},{x:6,y:1,w:4,h:1,type:"Stone",bit:0},{x:12,y:7,w:2,h:2,type:"Stone",bit:0},{x:14,y:2,w:4,h:1,type:"Goal",bit:0},{x:18,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[15.5,1],par:4,lesson:null,bounds:[-2,-1,18,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Wind",bit:0},{x:7,y:1,w:4,h:1,type:"Stone",bit:0},{x:14,y:1,w:3,h:1,type:"Goal",bit:0},{x:17,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25,2],par:6,lesson:null,bounds:[-2,-1,28,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Wind",bit:0},{x:8,y:1,w:4,h:1,type:"Stone",bit:0},{x:15,y:6,w:1,h:6,type:"Glass",bit:1},{x:16,y:1,w:4,h:1,type:"Stone",bit:0},{x:23,y:2,w:4,h:1,type:"Goal",bit:0},{x:27,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[21.5,2],par:5,lesson:null,bounds:[-2,-1,24,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Wind",bit:0},{x:6,y:2,w:4,h:1,type:"Stone",bit:0},{x:11,y:2,w:1,h:1,type:"Spikes",bit:0},{x:13,y:2,w:4,h:1,type:"Stone",bit:0},{x:20,y:2,w:3,h:1,type:"Goal",bit:0},{x:23,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24,3],par:5,lesson:null,bounds:[-2,-1,27,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Wind",bit:0},{x:7,y:2,w:4,h:1,type:"Stone",bit:0},{x:13,y:8,w:2,h:2,type:"Stone",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:22,y:3,w:4,h:1,type:"Goal",bit:0},{x:26,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23.5,2],par:5,lesson:null,bounds:[-2,-1,26,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Wind",bit:0},{x:8,y:2,w:4,h:1,type:"Stone",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:22,y:2,w:3,h:1,type:"Goal",bit:0},{x:25,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23,2],par:6,lesson:null,bounds:[-2,-1,26,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Wind",bit:0},{x:6,y:0,w:4,h:1,type:"Stone",bit:0},{x:13,y:6,w:1,h:6,type:"Glass",bit:1},{x:14,y:1,w:4,h:1,type:"Stone",bit:0},{x:21,y:2,w:4,h:1,type:"Goal",bit:0},{x:25,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23.5,1],par:5,lesson:null,bounds:[-2,-1,26,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Wind",bit:0},{x:7,y:0,w:4,h:1,type:"Stone",bit:0},{x:12,y:1,w:1,h:1,type:"Spikes",bit:0},{x:14,y:1,w:4,h:1,type:"Stone",bit:0},{x:18,y:0,w:4,h:1,type:"Spikes",bit:0},{x:22,y:1,w:3,h:1,type:"Goal",bit:0},{x:25,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[26,2],par:5,lesson:null,bounds:[-2,-1,29,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Wind",bit:0},{x:8,y:0,w:4,h:1,type:"Stone",bit:0},{x:14,y:7,w:2,h:2,type:"Stone",bit:0},{x:16,y:1,w:4,h:1,type:"Stone",bit:0},{x:20,y:0,w:4,h:1,type:"Spikes",bit:0},{x:24,y:2,w:4,h:1,type:"Goal",bit:0},{x:28,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[22.5,2],par:5,lesson:null,bounds:[-2,-1,25,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Wind",bit:0},{x:6,y:1,w:4,h:1,type:"Stone",bit:0},{x:13,y:2,w:4,h:1,type:"Stone",bit:0},{x:17,y:1,w:4,h:1,type:"Spikes",bit:0},{x:21,y:2,w:3,h:1,type:"Goal",bit:0},{x:24,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25,3],par:6,lesson:null,bounds:[-2,-1,28,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Wind",bit:0},{x:7,y:1,w:4,h:1,type:"Stone",bit:0},{x:14,y:7,w:1,h:6,type:"Glass",bit:1},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:1,w:4,h:1,type:"Spikes",bit:0},{x:23,y:3,w:4,h:1,type:"Goal",bit:0},{x:27,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24.5,2],par:5,lesson:null,bounds:[-2,-1,27,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Wind",bit:0},{x:8,y:1,w:4,h:1,type:"Stone",bit:0},{x:13,y:2,w:1,h:1,type:"Spikes",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:1,w:4,h:1,type:"Spikes",bit:0},{x:23,y:2,w:3,h:1,type:"Goal",bit:0},{x:26,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25,4],par:5,lesson:null,bounds:[-2,-1,28,9],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Wind",bit:0},{x:6,y:2,w:4,h:1,type:"Stone",bit:0},{x:12,y:9,w:2,h:2,type:"Stone",bit:0},{x:14,y:3,w:4,h:1,type:"Stone",bit:0},{x:18,y:2,w:5,h:1,type:"Saw",bit:0},{x:23,y:4,w:4,h:1,type:"Goal",bit:0},{x:27,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24.5,3],par:5,lesson:null,bounds:[-2,-1,27,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Wind",bit:0},{x:7,y:2,w:4,h:1,type:"Stone",bit:0},{x:14,y:3,w:4,h:1,type:"Stone",bit:0},{x:18,y:2,w:5,h:1,type:"Saw",bit:0},{x:23,y:3,w:3,h:1,type:"Goal",bit:0},{x:26,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[27,4],par:6,lesson:null,bounds:[-2,-1,30,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Wind",bit:0},{x:8,y:2,w:4,h:1,type:"Stone",bit:0},{x:15,y:8,w:1,h:6,type:"Glass",bit:1},{x:16,y:3,w:4,h:1,type:"Stone",bit:0},{x:20,y:2,w:5,h:1,type:"Saw",bit:0},{x:25,y:4,w:4,h:1,type:"Goal",bit:0},{x:29,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23.5,2],par:5,lesson:null,bounds:[-2,-1,26,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Wind",bit:0},{x:6,y:0,w:4,h:1,type:"Stone",bit:0},{x:11,y:2,w:1,h:1,type:"Spikes",bit:0},{x:13,y:2,w:4,h:1,type:"Stone",bit:0},{x:17,y:1,w:5,h:1,type:"Saw",bit:0},{x:22,y:2,w:3,h:1,type:"Goal",bit:0},{x:25,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[26,3],par:5,lesson:null,bounds:[-2,-1,29,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Wind",bit:0},{x:7,y:0,w:4,h:1,type:"Stone",bit:0},{x:13,y:8,w:2,h:2,type:"Stone",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:1,w:5,h:1,type:"Saw",bit:0},{x:24,y:3,w:4,h:1,type:"Goal",bit:0},{x:28,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[26.5,2],par:6,lesson:null,bounds:[-2,-1,29,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Wind",bit:0},{x:8,y:0,w:4,h:1,type:"Stone",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:1,w:6,h:1,type:"Saw",bit:0},{x:24,y:5,w:1,h:5,type:"Glass",bit:1},{x:25,y:2,w:3,h:1,type:"Goal",bit:0},{x:28,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[26,4],par:7,lesson:null,bounds:[-2,-1,29,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Wind",bit:0},{x:6,y:1,w:4,h:1,type:"Stone",bit:0},{x:13,y:8,w:1,h:6,type:"Glass",bit:1},{x:14,y:3,w:4,h:1,type:"Stone",bit:0},{x:18,y:2,w:6,h:1,type:"Saw",bit:0},{x:23,y:6,w:1,h:5,type:"Glass",bit:2},{x:24,y:4,w:4,h:1,type:"Goal",bit:0},{x:28,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25.5,3],par:6,lesson:null,bounds:[-2,-1,28,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Wind",bit:0},{x:7,y:1,w:4,h:1,type:"Stone",bit:0},{x:12,y:3,w:1,h:1,type:"Spikes",bit:0},{x:14,y:3,w:4,h:1,type:"Stone",bit:0},{x:18,y:2,w:6,h:1,type:"Saw",bit:0},{x:23,y:6,w:1,h:5,type:"Glass",bit:1},{x:24,y:3,w:3,h:1,type:"Goal",bit:0},{x:27,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[28,4],par:6,lesson:null,bounds:[-2,-1,31,9],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Wind",bit:0},{x:8,y:1,w:4,h:1,type:"Stone",bit:0},{x:14,y:9,w:2,h:2,type:"Stone",bit:0},{x:16,y:3,w:4,h:1,type:"Stone",bit:0},{x:20,y:2,w:6,h:1,type:"Saw",bit:0},{x:25,y:6,w:1,h:5,type:"Glass",bit:1},{x:26,y:4,w:4,h:1,type:"Goal",bit:0},{x:30,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24.5,4],par:6,lesson:null,bounds:[-2,-1,27,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Wind",bit:0},{x:6,y:2,w:4,h:1,type:"Stone",bit:0},{x:13,y:4,w:4,h:1,type:"Stone",bit:0},{x:17,y:3,w:6,h:1,type:"Saw",bit:0},{x:22,y:7,w:1,h:5,type:"Glass",bit:1},{x:23,y:4,w:3,h:1,type:"Goal",bit:0},{x:26,y:8,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[12,0],par:4,lesson:"Tar weakens your next hop",bounds:[-2,-1,14,2],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:0,w:3,h:1,type:"Tar",bit:0},{x:10,y:0,w:4,h:1,type:"Goal",bit:0}]},{start:[0,.48],exit:[0,0],finish:[14,1],par:5,lesson:null,bounds:[-2,-2,17,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:0,w:4,h:1,type:"Tar",bit:0},{x:11,y:5,w:1,h:6,type:"Glass",bit:1},{x:12,y:1,w:4,h:1,type:"Goal",bit:0},{x:16,y:4,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[13.5,0],par:4,lesson:null,bounds:[-2,-2,16,4],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:0,w:3,h:1,type:"Tar",bit:0},{x:10,y:0,w:1,h:1,type:"Spikes",bit:0},{x:12,y:0,w:3,h:1,type:"Goal",bit:0},{x:15,y:4,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[13,2],par:4,lesson:null,bounds:[-2,-1,16,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:1,w:4,h:1,type:"Tar",bit:0},{x:9,y:7,w:2,h:2,type:"Stone",bit:0},{x:11,y:2,w:4,h:1,type:"Goal",bit:0},{x:15,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[12.5,1],par:4,lesson:null,bounds:[-2,-1,15,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:1,w:3,h:1,type:"Tar",bit:0},{x:11,y:1,w:3,h:1,type:"Goal",bit:0},{x:14,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[22,2],par:6,lesson:null,bounds:[-2,-1,25,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:1,w:4,h:1,type:"Tar",bit:0},{x:12,y:6,w:1,h:6,type:"Glass",bit:1},{x:13,y:1,w:4,h:1,type:"Stone",bit:0},{x:20,y:2,w:4,h:1,type:"Goal",bit:0},{x:24,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[18.5,2],par:5,lesson:null,bounds:[-2,-1,21,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:2,w:3,h:1,type:"Tar",bit:0},{x:8,y:2,w:1,h:1,type:"Spikes",bit:0},{x:10,y:2,w:4,h:1,type:"Stone",bit:0},{x:17,y:2,w:3,h:1,type:"Goal",bit:0},{x:20,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[21,3],par:5,lesson:null,bounds:[-2,-1,24,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:2,w:4,h:1,type:"Tar",bit:0},{x:10,y:8,w:2,h:2,type:"Stone",bit:0},{x:12,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:3,w:4,h:1,type:"Goal",bit:0},{x:23,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[20.5,2],par:5,lesson:null,bounds:[-2,-1,23,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:2,w:3,h:1,type:"Tar",bit:0},{x:12,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:2,w:3,h:1,type:"Goal",bit:0},{x:22,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[20,2],par:6,lesson:null,bounds:[-2,-1,23,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:0,w:4,h:1,type:"Tar",bit:0},{x:10,y:6,w:1,h:6,type:"Glass",bit:1},{x:11,y:1,w:4,h:1,type:"Stone",bit:0},{x:18,y:2,w:4,h:1,type:"Goal",bit:0},{x:22,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[20.5,1],par:5,lesson:null,bounds:[-2,-1,23,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:0,w:3,h:1,type:"Tar",bit:0},{x:9,y:1,w:1,h:1,type:"Spikes",bit:0},{x:11,y:1,w:4,h:1,type:"Stone",bit:0},{x:15,y:0,w:4,h:1,type:"Spikes",bit:0},{x:19,y:1,w:3,h:1,type:"Goal",bit:0},{x:22,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23,2],par:5,lesson:null,bounds:[-2,-1,26,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:0,w:4,h:1,type:"Tar",bit:0},{x:11,y:7,w:2,h:2,type:"Stone",bit:0},{x:13,y:1,w:4,h:1,type:"Stone",bit:0},{x:17,y:0,w:4,h:1,type:"Spikes",bit:0},{x:21,y:2,w:4,h:1,type:"Goal",bit:0},{x:25,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[19.5,2],par:5,lesson:null,bounds:[-2,-1,22,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:1,w:3,h:1,type:"Tar",bit:0},{x:10,y:2,w:4,h:1,type:"Stone",bit:0},{x:14,y:1,w:4,h:1,type:"Spikes",bit:0},{x:18,y:2,w:3,h:1,type:"Goal",bit:0},{x:21,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[22,3],par:6,lesson:null,bounds:[-2,-1,25,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:1,w:4,h:1,type:"Tar",bit:0},{x:11,y:7,w:1,h:6,type:"Glass",bit:1},{x:12,y:2,w:4,h:1,type:"Stone",bit:0},{x:16,y:1,w:4,h:1,type:"Spikes",bit:0},{x:20,y:3,w:4,h:1,type:"Goal",bit:0},{x:24,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[21.5,2],par:5,lesson:null,bounds:[-2,-1,24,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:1,w:3,h:1,type:"Tar",bit:0},{x:10,y:2,w:1,h:1,type:"Spikes",bit:0},{x:12,y:2,w:4,h:1,type:"Stone",bit:0},{x:16,y:1,w:4,h:1,type:"Spikes",bit:0},{x:20,y:2,w:3,h:1,type:"Goal",bit:0},{x:23,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[22,4],par:5,lesson:null,bounds:[-2,-1,25,9],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:2,w:4,h:1,type:"Tar",bit:0},{x:9,y:9,w:2,h:2,type:"Stone",bit:0},{x:11,y:3,w:4,h:1,type:"Stone",bit:0},{x:15,y:2,w:5,h:1,type:"Saw",bit:0},{x:20,y:4,w:4,h:1,type:"Goal",bit:0},{x:24,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[21.5,3],par:5,lesson:null,bounds:[-2,-1,24,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:2,w:3,h:1,type:"Tar",bit:0},{x:11,y:3,w:4,h:1,type:"Stone",bit:0},{x:15,y:2,w:5,h:1,type:"Saw",bit:0},{x:20,y:3,w:3,h:1,type:"Goal",bit:0},{x:23,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24,4],par:6,lesson:null,bounds:[-2,-1,27,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:2,w:4,h:1,type:"Tar",bit:0},{x:12,y:8,w:1,h:6,type:"Glass",bit:1},{x:13,y:3,w:4,h:1,type:"Stone",bit:0},{x:17,y:2,w:5,h:1,type:"Saw",bit:0},{x:22,y:4,w:4,h:1,type:"Goal",bit:0},{x:26,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[20.5,2],par:5,lesson:null,bounds:[-2,-1,23,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:0,w:3,h:1,type:"Tar",bit:0},{x:8,y:2,w:1,h:1,type:"Spikes",bit:0},{x:10,y:2,w:4,h:1,type:"Stone",bit:0},{x:14,y:1,w:5,h:1,type:"Saw",bit:0},{x:19,y:2,w:3,h:1,type:"Goal",bit:0},{x:22,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23,3],par:5,lesson:null,bounds:[-2,-1,26,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:0,w:4,h:1,type:"Tar",bit:0},{x:10,y:8,w:2,h:2,type:"Stone",bit:0},{x:12,y:2,w:4,h:1,type:"Stone",bit:0},{x:16,y:1,w:5,h:1,type:"Saw",bit:0},{x:21,y:3,w:4,h:1,type:"Goal",bit:0},{x:25,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23.5,2],par:6,lesson:null,bounds:[-2,-1,26,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:0,w:3,h:1,type:"Tar",bit:0},{x:12,y:2,w:4,h:1,type:"Stone",bit:0},{x:16,y:1,w:6,h:1,type:"Saw",bit:0},{x:21,y:5,w:1,h:5,type:"Glass",bit:1},{x:22,y:2,w:3,h:1,type:"Goal",bit:0},{x:25,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23,4],par:7,lesson:null,bounds:[-2,-1,26,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:1,w:4,h:1,type:"Tar",bit:0},{x:10,y:8,w:1,h:6,type:"Glass",bit:1},{x:11,y:3,w:4,h:1,type:"Stone",bit:0},{x:15,y:2,w:6,h:1,type:"Saw",bit:0},{x:20,y:6,w:1,h:5,type:"Glass",bit:2},{x:21,y:4,w:4,h:1,type:"Goal",bit:0},{x:25,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[22.5,3],par:6,lesson:null,bounds:[-2,-1,25,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:1,w:3,h:1,type:"Tar",bit:0},{x:9,y:3,w:1,h:1,type:"Spikes",bit:0},{x:11,y:3,w:4,h:1,type:"Stone",bit:0},{x:15,y:2,w:6,h:1,type:"Saw",bit:0},{x:20,y:6,w:1,h:5,type:"Glass",bit:1},{x:21,y:3,w:3,h:1,type:"Goal",bit:0},{x:24,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25,4],par:6,lesson:null,bounds:[-2,-1,28,9],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:1,w:4,h:1,type:"Tar",bit:0},{x:11,y:9,w:2,h:2,type:"Stone",bit:0},{x:13,y:3,w:4,h:1,type:"Stone",bit:0},{x:17,y:2,w:6,h:1,type:"Saw",bit:0},{x:22,y:6,w:1,h:5,type:"Glass",bit:1},{x:23,y:4,w:4,h:1,type:"Goal",bit:0},{x:27,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[21.5,4],par:6,lesson:null,bounds:[-2,-1,24,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:2,w:3,h:1,type:"Tar",bit:0},{x:10,y:4,w:4,h:1,type:"Stone",bit:0},{x:14,y:3,w:6,h:1,type:"Saw",bit:0},{x:19,y:7,w:1,h:5,type:"Glass",bit:1},{x:20,y:4,w:3,h:1,type:"Goal",bit:0},{x:23,y:8,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[15,0],par:4,lesson:"Turbo pads power up your shot",bounds:[-2,-1,17,2],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:0,w:3,h:1,type:"Turbo",bit:0},{x:13,y:0,w:4,h:1,type:"Goal",bit:0}]},{start:[0,.48],exit:[0,0],finish:[17,1],par:5,lesson:null,bounds:[-2,-2,20,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:0,w:4,h:1,type:"Turbo",bit:0},{x:14,y:5,w:1,h:6,type:"Glass",bit:1},{x:15,y:1,w:4,h:1,type:"Goal",bit:0},{x:19,y:4,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[16.5,0],par:4,lesson:null,bounds:[-2,-2,19,4],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:0,w:3,h:1,type:"Turbo",bit:0},{x:13,y:0,w:1,h:1,type:"Spikes",bit:0},{x:15,y:0,w:3,h:1,type:"Goal",bit:0},{x:18,y:4,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[16,2],par:4,lesson:null,bounds:[-2,-1,19,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:1,w:4,h:1,type:"Turbo",bit:0},{x:12,y:7,w:2,h:2,type:"Stone",bit:0},{x:14,y:2,w:4,h:1,type:"Goal",bit:0},{x:18,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[15.5,1],par:4,lesson:null,bounds:[-2,-1,18,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:1,w:3,h:1,type:"Turbo",bit:0},{x:14,y:1,w:3,h:1,type:"Goal",bit:0},{x:17,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25,2],par:6,lesson:null,bounds:[-2,-1,28,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:1,w:4,h:1,type:"Turbo",bit:0},{x:15,y:6,w:1,h:6,type:"Glass",bit:1},{x:16,y:1,w:4,h:1,type:"Stone",bit:0},{x:23,y:2,w:4,h:1,type:"Goal",bit:0},{x:27,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[21.5,2],par:5,lesson:null,bounds:[-2,-1,24,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:2,w:3,h:1,type:"Turbo",bit:0},{x:11,y:2,w:1,h:1,type:"Spikes",bit:0},{x:13,y:2,w:4,h:1,type:"Stone",bit:0},{x:20,y:2,w:3,h:1,type:"Goal",bit:0},{x:23,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24,3],par:5,lesson:null,bounds:[-2,-1,27,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:2,w:4,h:1,type:"Turbo",bit:0},{x:13,y:8,w:2,h:2,type:"Stone",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:22,y:3,w:4,h:1,type:"Goal",bit:0},{x:26,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23.5,2],par:5,lesson:null,bounds:[-2,-1,26,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:2,w:3,h:1,type:"Turbo",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:22,y:2,w:3,h:1,type:"Goal",bit:0},{x:25,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23,2],par:6,lesson:null,bounds:[-2,-1,26,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:0,w:4,h:1,type:"Turbo",bit:0},{x:13,y:6,w:1,h:6,type:"Glass",bit:1},{x:14,y:1,w:4,h:1,type:"Stone",bit:0},{x:21,y:2,w:4,h:1,type:"Goal",bit:0},{x:25,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23.5,1],par:5,lesson:null,bounds:[-2,-1,26,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:0,w:3,h:1,type:"Turbo",bit:0},{x:12,y:1,w:1,h:1,type:"Spikes",bit:0},{x:14,y:1,w:4,h:1,type:"Stone",bit:0},{x:18,y:0,w:4,h:1,type:"Spikes",bit:0},{x:22,y:1,w:3,h:1,type:"Goal",bit:0},{x:25,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[26,2],par:5,lesson:null,bounds:[-2,-1,29,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:0,w:4,h:1,type:"Turbo",bit:0},{x:14,y:7,w:2,h:2,type:"Stone",bit:0},{x:16,y:1,w:4,h:1,type:"Stone",bit:0},{x:20,y:0,w:4,h:1,type:"Spikes",bit:0},{x:24,y:2,w:4,h:1,type:"Goal",bit:0},{x:28,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[22.5,2],par:5,lesson:null,bounds:[-2,-1,25,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:1,w:3,h:1,type:"Turbo",bit:0},{x:13,y:2,w:4,h:1,type:"Stone",bit:0},{x:17,y:1,w:4,h:1,type:"Spikes",bit:0},{x:21,y:2,w:3,h:1,type:"Goal",bit:0},{x:24,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25,3],par:6,lesson:null,bounds:[-2,-1,28,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:1,w:4,h:1,type:"Turbo",bit:0},{x:14,y:7,w:1,h:6,type:"Glass",bit:1},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:1,w:4,h:1,type:"Spikes",bit:0},{x:23,y:3,w:4,h:1,type:"Goal",bit:0},{x:27,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24.5,2],par:5,lesson:null,bounds:[-2,-1,27,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:1,w:3,h:1,type:"Turbo",bit:0},{x:13,y:2,w:1,h:1,type:"Spikes",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:1,w:4,h:1,type:"Spikes",bit:0},{x:23,y:2,w:3,h:1,type:"Goal",bit:0},{x:26,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25,4],par:5,lesson:null,bounds:[-2,-1,28,9],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:2,w:4,h:1,type:"Turbo",bit:0},{x:12,y:9,w:2,h:2,type:"Stone",bit:0},{x:14,y:3,w:4,h:1,type:"Stone",bit:0},{x:18,y:2,w:5,h:1,type:"Saw",bit:0},{x:23,y:4,w:4,h:1,type:"Goal",bit:0},{x:27,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24.5,3],par:5,lesson:null,bounds:[-2,-1,27,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:2,w:3,h:1,type:"Turbo",bit:0},{x:14,y:3,w:4,h:1,type:"Stone",bit:0},{x:18,y:2,w:5,h:1,type:"Saw",bit:0},{x:23,y:3,w:3,h:1,type:"Goal",bit:0},{x:26,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[27,4],par:6,lesson:null,bounds:[-2,-1,30,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:2,w:4,h:1,type:"Turbo",bit:0},{x:15,y:8,w:1,h:6,type:"Glass",bit:1},{x:16,y:3,w:4,h:1,type:"Stone",bit:0},{x:20,y:2,w:5,h:1,type:"Saw",bit:0},{x:25,y:4,w:4,h:1,type:"Goal",bit:0},{x:29,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23.5,2],par:5,lesson:null,bounds:[-2,-1,26,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:0,w:3,h:1,type:"Turbo",bit:0},{x:11,y:2,w:1,h:1,type:"Spikes",bit:0},{x:13,y:2,w:4,h:1,type:"Stone",bit:0},{x:17,y:1,w:5,h:1,type:"Saw",bit:0},{x:22,y:2,w:3,h:1,type:"Goal",bit:0},{x:25,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[26,3],par:5,lesson:null,bounds:[-2,-1,29,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:0,w:4,h:1,type:"Turbo",bit:0},{x:13,y:8,w:2,h:2,type:"Stone",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:1,w:5,h:1,type:"Saw",bit:0},{x:24,y:3,w:4,h:1,type:"Goal",bit:0},{x:28,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[26.5,2],par:6,lesson:null,bounds:[-2,-1,29,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:0,w:3,h:1,type:"Turbo",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:1,w:6,h:1,type:"Saw",bit:0},{x:24,y:5,w:1,h:5,type:"Glass",bit:1},{x:25,y:2,w:3,h:1,type:"Goal",bit:0},{x:28,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[26,4],par:7,lesson:null,bounds:[-2,-1,29,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:1,w:4,h:1,type:"Turbo",bit:0},{x:13,y:8,w:1,h:6,type:"Glass",bit:1},{x:14,y:3,w:4,h:1,type:"Stone",bit:0},{x:18,y:2,w:6,h:1,type:"Saw",bit:0},{x:23,y:6,w:1,h:5,type:"Glass",bit:2},{x:24,y:4,w:4,h:1,type:"Goal",bit:0},{x:28,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25.5,3],par:6,lesson:null,bounds:[-2,-1,28,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:1,w:3,h:1,type:"Turbo",bit:0},{x:12,y:3,w:1,h:1,type:"Spikes",bit:0},{x:14,y:3,w:4,h:1,type:"Stone",bit:0},{x:18,y:2,w:6,h:1,type:"Saw",bit:0},{x:23,y:6,w:1,h:5,type:"Glass",bit:1},{x:24,y:3,w:3,h:1,type:"Goal",bit:0},{x:27,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[28,4],par:6,lesson:null,bounds:[-2,-1,31,9],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:1,w:4,h:1,type:"Turbo",bit:0},{x:14,y:9,w:2,h:2,type:"Stone",bit:0},{x:16,y:3,w:4,h:1,type:"Stone",bit:0},{x:20,y:2,w:6,h:1,type:"Saw",bit:0},{x:25,y:6,w:1,h:5,type:"Glass",bit:1},{x:26,y:4,w:4,h:1,type:"Goal",bit:0},{x:30,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24.5,4],par:6,lesson:null,bounds:[-2,-1,27,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:2,w:3,h:1,type:"Turbo",bit:0},{x:13,y:4,w:4,h:1,type:"Stone",bit:0},{x:17,y:3,w:6,h:1,type:"Saw",bit:0},{x:22,y:7,w:1,h:5,type:"Glass",bit:1},{x:23,y:4,w:3,h:1,type:"Goal",bit:0},{x:26,y:8,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[12,0],par:4,lesson:"Jump up through cloud platforms",bounds:[-2,-1,14,3],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:3,w:3,h:1,type:"Cloud",bit:0},{x:10,y:0,w:4,h:1,type:"Goal",bit:0}]},{start:[0,.48],exit:[0,0],finish:[14,1],par:5,lesson:null,bounds:[-2,-2,17,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:3,w:4,h:1,type:"Cloud",bit:0},{x:11,y:5,w:1,h:6,type:"Glass",bit:1},{x:12,y:1,w:4,h:1,type:"Goal",bit:0},{x:16,y:4,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[13.5,0],par:4,lesson:null,bounds:[-2,-2,16,4],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:3,w:3,h:1,type:"Cloud",bit:0},{x:10,y:0,w:1,h:1,type:"Spikes",bit:0},{x:12,y:0,w:3,h:1,type:"Goal",bit:0},{x:15,y:4,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[13,2],par:4,lesson:null,bounds:[-2,-1,16,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:4,w:4,h:1,type:"Cloud",bit:0},{x:9,y:7,w:2,h:2,type:"Stone",bit:0},{x:11,y:2,w:4,h:1,type:"Goal",bit:0},{x:15,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[12.5,1],par:4,lesson:null,bounds:[-2,-1,15,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:4,w:3,h:1,type:"Cloud",bit:0},{x:11,y:1,w:3,h:1,type:"Goal",bit:0},{x:14,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[22,2],par:6,lesson:null,bounds:[-2,-1,25,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:4,w:4,h:1,type:"Cloud",bit:0},{x:12,y:6,w:1,h:6,type:"Glass",bit:1},{x:13,y:1,w:4,h:1,type:"Stone",bit:0},{x:20,y:2,w:4,h:1,type:"Goal",bit:0},{x:24,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[18.5,2],par:5,lesson:null,bounds:[-2,-1,21,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:1,type:"Cloud",bit:0},{x:8,y:2,w:1,h:1,type:"Spikes",bit:0},{x:10,y:2,w:4,h:1,type:"Stone",bit:0},{x:17,y:2,w:3,h:1,type:"Goal",bit:0},{x:20,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[21,3],par:5,lesson:null,bounds:[-2,-1,24,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:5,w:4,h:1,type:"Cloud",bit:0},{x:10,y:8,w:2,h:2,type:"Stone",bit:0},{x:12,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:3,w:4,h:1,type:"Goal",bit:0},{x:23,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[20.5,2],par:5,lesson:null,bounds:[-2,-1,23,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:5,w:3,h:1,type:"Cloud",bit:0},{x:12,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:2,w:3,h:1,type:"Goal",bit:0},{x:22,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[20,2],par:6,lesson:null,bounds:[-2,-1,23,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:3,w:4,h:1,type:"Cloud",bit:0},{x:10,y:6,w:1,h:6,type:"Glass",bit:1},{x:11,y:1,w:4,h:1,type:"Stone",bit:0},{x:18,y:2,w:4,h:1,type:"Goal",bit:0},{x:22,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[20.5,1],par:5,lesson:null,bounds:[-2,-1,23,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:3,w:3,h:1,type:"Cloud",bit:0},{x:9,y:1,w:1,h:1,type:"Spikes",bit:0},{x:11,y:1,w:4,h:1,type:"Stone",bit:0},{x:15,y:0,w:4,h:1,type:"Spikes",bit:0},{x:19,y:1,w:3,h:1,type:"Goal",bit:0},{x:22,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23,2],par:5,lesson:null,bounds:[-2,-1,26,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:3,w:4,h:1,type:"Cloud",bit:0},{x:11,y:7,w:2,h:2,type:"Stone",bit:0},{x:13,y:1,w:4,h:1,type:"Stone",bit:0},{x:17,y:0,w:4,h:1,type:"Spikes",bit:0},{x:21,y:2,w:4,h:1,type:"Goal",bit:0},{x:25,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[19.5,2],par:5,lesson:null,bounds:[-2,-1,22,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:4,w:3,h:1,type:"Cloud",bit:0},{x:10,y:2,w:4,h:1,type:"Stone",bit:0},{x:14,y:1,w:4,h:1,type:"Spikes",bit:0},{x:18,y:2,w:3,h:1,type:"Goal",bit:0},{x:21,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[22,3],par:6,lesson:null,bounds:[-2,-1,25,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:4,w:4,h:1,type:"Cloud",bit:0},{x:11,y:7,w:1,h:6,type:"Glass",bit:1},{x:12,y:2,w:4,h:1,type:"Stone",bit:0},{x:16,y:1,w:4,h:1,type:"Spikes",bit:0},{x:20,y:3,w:4,h:1,type:"Goal",bit:0},{x:24,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[21.5,2],par:5,lesson:null,bounds:[-2,-1,24,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:4,w:3,h:1,type:"Cloud",bit:0},{x:10,y:2,w:1,h:1,type:"Spikes",bit:0},{x:12,y:2,w:4,h:1,type:"Stone",bit:0},{x:16,y:1,w:4,h:1,type:"Spikes",bit:0},{x:20,y:2,w:3,h:1,type:"Goal",bit:0},{x:23,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[22,4],par:5,lesson:null,bounds:[-2,-1,25,9],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:4,h:1,type:"Cloud",bit:0},{x:9,y:9,w:2,h:2,type:"Stone",bit:0},{x:11,y:3,w:4,h:1,type:"Stone",bit:0},{x:15,y:2,w:5,h:1,type:"Saw",bit:0},{x:20,y:4,w:4,h:1,type:"Goal",bit:0},{x:24,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[21.5,3],par:5,lesson:null,bounds:[-2,-1,24,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:5,w:3,h:1,type:"Cloud",bit:0},{x:11,y:3,w:4,h:1,type:"Stone",bit:0},{x:15,y:2,w:5,h:1,type:"Saw",bit:0},{x:20,y:3,w:3,h:1,type:"Goal",bit:0},{x:23,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24,4],par:6,lesson:null,bounds:[-2,-1,27,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:5,w:4,h:1,type:"Cloud",bit:0},{x:12,y:8,w:1,h:6,type:"Glass",bit:1},{x:13,y:3,w:4,h:1,type:"Stone",bit:0},{x:17,y:2,w:5,h:1,type:"Saw",bit:0},{x:22,y:4,w:4,h:1,type:"Goal",bit:0},{x:26,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[20.5,2],par:5,lesson:null,bounds:[-2,-1,23,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:3,w:3,h:1,type:"Cloud",bit:0},{x:8,y:2,w:1,h:1,type:"Spikes",bit:0},{x:10,y:2,w:4,h:1,type:"Stone",bit:0},{x:14,y:1,w:5,h:1,type:"Saw",bit:0},{x:19,y:2,w:3,h:1,type:"Goal",bit:0},{x:22,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23,3],par:5,lesson:null,bounds:[-2,-1,26,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:3,w:4,h:1,type:"Cloud",bit:0},{x:10,y:8,w:2,h:2,type:"Stone",bit:0},{x:12,y:2,w:4,h:1,type:"Stone",bit:0},{x:16,y:1,w:5,h:1,type:"Saw",bit:0},{x:21,y:3,w:4,h:1,type:"Goal",bit:0},{x:25,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23.5,2],par:6,lesson:null,bounds:[-2,-1,26,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:3,w:3,h:1,type:"Cloud",bit:0},{x:12,y:2,w:4,h:1,type:"Stone",bit:0},{x:16,y:1,w:6,h:1,type:"Saw",bit:0},{x:21,y:5,w:1,h:5,type:"Glass",bit:1},{x:22,y:2,w:3,h:1,type:"Goal",bit:0},{x:25,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23,4],par:7,lesson:null,bounds:[-2,-1,26,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:4,w:4,h:1,type:"Cloud",bit:0},{x:10,y:8,w:1,h:6,type:"Glass",bit:1},{x:11,y:3,w:4,h:1,type:"Stone",bit:0},{x:15,y:2,w:6,h:1,type:"Saw",bit:0},{x:20,y:6,w:1,h:5,type:"Glass",bit:2},{x:21,y:4,w:4,h:1,type:"Goal",bit:0},{x:25,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[22.5,3],par:6,lesson:null,bounds:[-2,-1,25,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:4,w:3,h:1,type:"Cloud",bit:0},{x:9,y:3,w:1,h:1,type:"Spikes",bit:0},{x:11,y:3,w:4,h:1,type:"Stone",bit:0},{x:15,y:2,w:6,h:1,type:"Saw",bit:0},{x:20,y:6,w:1,h:5,type:"Glass",bit:1},{x:21,y:3,w:3,h:1,type:"Goal",bit:0},{x:24,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25,4],par:6,lesson:null,bounds:[-2,-1,28,9],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:4,w:4,h:1,type:"Cloud",bit:0},{x:11,y:9,w:2,h:2,type:"Stone",bit:0},{x:13,y:3,w:4,h:1,type:"Stone",bit:0},{x:17,y:2,w:6,h:1,type:"Saw",bit:0},{x:22,y:6,w:1,h:5,type:"Glass",bit:1},{x:23,y:4,w:4,h:1,type:"Goal",bit:0},{x:27,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[21.5,4],par:6,lesson:null,bounds:[-2,-1,24,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:1,type:"Cloud",bit:0},{x:10,y:4,w:4,h:1,type:"Stone",bit:0},{x:14,y:3,w:6,h:1,type:"Saw",bit:0},{x:19,y:7,w:1,h:5,type:"Glass",bit:1},{x:20,y:4,w:3,h:1,type:"Goal",bit:0},{x:23,y:8,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[15,0],par:4,lesson:"Heavy air pulls you down",bounds:[-2,-1,17,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Weight",bit:0},{x:6,y:0,w:4,h:1,type:"Stone",bit:0},{x:13,y:0,w:4,h:1,type:"Goal",bit:0}]},{start:[0,.48],exit:[0,0],finish:[17,1],par:5,lesson:null,bounds:[-2,-2,20,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Weight",bit:0},{x:7,y:0,w:4,h:1,type:"Stone",bit:0},{x:14,y:5,w:1,h:6,type:"Glass",bit:1},{x:15,y:1,w:4,h:1,type:"Goal",bit:0},{x:19,y:4,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[16.5,0],par:4,lesson:null,bounds:[-2,-2,19,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Weight",bit:0},{x:8,y:0,w:4,h:1,type:"Stone",bit:0},{x:13,y:0,w:1,h:1,type:"Spikes",bit:0},{x:15,y:0,w:3,h:1,type:"Goal",bit:0},{x:18,y:4,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[16,2],par:4,lesson:null,bounds:[-2,-1,19,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Weight",bit:0},{x:6,y:1,w:4,h:1,type:"Stone",bit:0},{x:12,y:7,w:2,h:2,type:"Stone",bit:0},{x:14,y:2,w:4,h:1,type:"Goal",bit:0},{x:18,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[15.5,1],par:4,lesson:null,bounds:[-2,-1,18,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Weight",bit:0},{x:7,y:1,w:4,h:1,type:"Stone",bit:0},{x:14,y:1,w:3,h:1,type:"Goal",bit:0},{x:17,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25,2],par:6,lesson:null,bounds:[-2,-1,28,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Weight",bit:0},{x:8,y:1,w:4,h:1,type:"Stone",bit:0},{x:15,y:6,w:1,h:6,type:"Glass",bit:1},{x:16,y:1,w:4,h:1,type:"Stone",bit:0},{x:23,y:2,w:4,h:1,type:"Goal",bit:0},{x:27,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[21.5,2],par:5,lesson:null,bounds:[-2,-1,24,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Weight",bit:0},{x:6,y:2,w:4,h:1,type:"Stone",bit:0},{x:11,y:2,w:1,h:1,type:"Spikes",bit:0},{x:13,y:2,w:4,h:1,type:"Stone",bit:0},{x:20,y:2,w:3,h:1,type:"Goal",bit:0},{x:23,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24,3],par:5,lesson:null,bounds:[-2,-1,27,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Weight",bit:0},{x:7,y:2,w:4,h:1,type:"Stone",bit:0},{x:13,y:8,w:2,h:2,type:"Stone",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:22,y:3,w:4,h:1,type:"Goal",bit:0},{x:26,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23.5,2],par:5,lesson:null,bounds:[-2,-1,26,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Weight",bit:0},{x:8,y:2,w:4,h:1,type:"Stone",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:22,y:2,w:3,h:1,type:"Goal",bit:0},{x:25,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23,2],par:6,lesson:null,bounds:[-2,-1,26,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Weight",bit:0},{x:6,y:0,w:4,h:1,type:"Stone",bit:0},{x:13,y:6,w:1,h:6,type:"Glass",bit:1},{x:14,y:1,w:4,h:1,type:"Stone",bit:0},{x:21,y:2,w:4,h:1,type:"Goal",bit:0},{x:25,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23.5,1],par:5,lesson:null,bounds:[-2,-1,26,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Weight",bit:0},{x:7,y:0,w:4,h:1,type:"Stone",bit:0},{x:12,y:1,w:1,h:1,type:"Spikes",bit:0},{x:14,y:1,w:4,h:1,type:"Stone",bit:0},{x:18,y:0,w:4,h:1,type:"Spikes",bit:0},{x:22,y:1,w:3,h:1,type:"Goal",bit:0},{x:25,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[26,2],par:5,lesson:null,bounds:[-2,-1,29,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Weight",bit:0},{x:8,y:0,w:4,h:1,type:"Stone",bit:0},{x:14,y:7,w:2,h:2,type:"Stone",bit:0},{x:16,y:1,w:4,h:1,type:"Stone",bit:0},{x:20,y:0,w:4,h:1,type:"Spikes",bit:0},{x:24,y:2,w:4,h:1,type:"Goal",bit:0},{x:28,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[22.5,2],par:5,lesson:null,bounds:[-2,-1,25,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Weight",bit:0},{x:6,y:1,w:4,h:1,type:"Stone",bit:0},{x:13,y:2,w:4,h:1,type:"Stone",bit:0},{x:17,y:1,w:4,h:1,type:"Spikes",bit:0},{x:21,y:2,w:3,h:1,type:"Goal",bit:0},{x:24,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25,3],par:6,lesson:null,bounds:[-2,-1,28,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Weight",bit:0},{x:7,y:1,w:4,h:1,type:"Stone",bit:0},{x:14,y:7,w:1,h:6,type:"Glass",bit:1},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:1,w:4,h:1,type:"Spikes",bit:0},{x:23,y:3,w:4,h:1,type:"Goal",bit:0},{x:27,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24.5,2],par:5,lesson:null,bounds:[-2,-1,27,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Weight",bit:0},{x:8,y:1,w:4,h:1,type:"Stone",bit:0},{x:13,y:2,w:1,h:1,type:"Spikes",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:1,w:4,h:1,type:"Spikes",bit:0},{x:23,y:2,w:3,h:1,type:"Goal",bit:0},{x:26,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25,4],par:5,lesson:null,bounds:[-2,-1,28,9],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Weight",bit:0},{x:6,y:2,w:4,h:1,type:"Stone",bit:0},{x:12,y:9,w:2,h:2,type:"Stone",bit:0},{x:14,y:3,w:4,h:1,type:"Stone",bit:0},{x:18,y:2,w:5,h:1,type:"Saw",bit:0},{x:23,y:4,w:4,h:1,type:"Goal",bit:0},{x:27,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24.5,3],par:5,lesson:null,bounds:[-2,-1,27,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Weight",bit:0},{x:7,y:2,w:4,h:1,type:"Stone",bit:0},{x:14,y:3,w:4,h:1,type:"Stone",bit:0},{x:18,y:2,w:5,h:1,type:"Saw",bit:0},{x:23,y:3,w:3,h:1,type:"Goal",bit:0},{x:26,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[27,4],par:6,lesson:null,bounds:[-2,-1,30,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Weight",bit:0},{x:8,y:2,w:4,h:1,type:"Stone",bit:0},{x:15,y:8,w:1,h:6,type:"Glass",bit:1},{x:16,y:3,w:4,h:1,type:"Stone",bit:0},{x:20,y:2,w:5,h:1,type:"Saw",bit:0},{x:25,y:4,w:4,h:1,type:"Goal",bit:0},{x:29,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23.5,2],par:5,lesson:null,bounds:[-2,-1,26,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Weight",bit:0},{x:6,y:0,w:4,h:1,type:"Stone",bit:0},{x:11,y:2,w:1,h:1,type:"Spikes",bit:0},{x:13,y:2,w:4,h:1,type:"Stone",bit:0},{x:17,y:1,w:5,h:1,type:"Saw",bit:0},{x:22,y:2,w:3,h:1,type:"Goal",bit:0},{x:25,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[26,3],par:5,lesson:null,bounds:[-2,-1,29,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Weight",bit:0},{x:7,y:0,w:4,h:1,type:"Stone",bit:0},{x:13,y:8,w:2,h:2,type:"Stone",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:1,w:5,h:1,type:"Saw",bit:0},{x:24,y:3,w:4,h:1,type:"Goal",bit:0},{x:28,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[26.5,2],par:6,lesson:null,bounds:[-2,-1,29,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Weight",bit:0},{x:8,y:0,w:4,h:1,type:"Stone",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:1,w:6,h:1,type:"Saw",bit:0},{x:24,y:5,w:1,h:5,type:"Glass",bit:1},{x:25,y:2,w:3,h:1,type:"Goal",bit:0},{x:28,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[26,4],par:7,lesson:null,bounds:[-2,-1,29,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Weight",bit:0},{x:6,y:1,w:4,h:1,type:"Stone",bit:0},{x:13,y:8,w:1,h:6,type:"Glass",bit:1},{x:14,y:3,w:4,h:1,type:"Stone",bit:0},{x:18,y:2,w:6,h:1,type:"Saw",bit:0},{x:23,y:6,w:1,h:5,type:"Glass",bit:2},{x:24,y:4,w:4,h:1,type:"Goal",bit:0},{x:28,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25.5,3],par:6,lesson:null,bounds:[-2,-1,28,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Weight",bit:0},{x:7,y:1,w:4,h:1,type:"Stone",bit:0},{x:12,y:3,w:1,h:1,type:"Spikes",bit:0},{x:14,y:3,w:4,h:1,type:"Stone",bit:0},{x:18,y:2,w:6,h:1,type:"Saw",bit:0},{x:23,y:6,w:1,h:5,type:"Glass",bit:1},{x:24,y:3,w:3,h:1,type:"Goal",bit:0},{x:27,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[28,4],par:6,lesson:null,bounds:[-2,-1,31,9],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Weight",bit:0},{x:8,y:1,w:4,h:1,type:"Stone",bit:0},{x:14,y:9,w:2,h:2,type:"Stone",bit:0},{x:16,y:3,w:4,h:1,type:"Stone",bit:0},{x:20,y:2,w:6,h:1,type:"Saw",bit:0},{x:25,y:6,w:1,h:5,type:"Glass",bit:1},{x:26,y:4,w:4,h:1,type:"Goal",bit:0},{x:30,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24.5,4],par:6,lesson:null,bounds:[-2,-1,27,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Weight",bit:0},{x:6,y:2,w:4,h:1,type:"Stone",bit:0},{x:13,y:4,w:4,h:1,type:"Stone",bit:0},{x:17,y:3,w:6,h:1,type:"Saw",bit:0},{x:22,y:7,w:1,h:5,type:"Glass",bit:1},{x:23,y:4,w:3,h:1,type:"Goal",bit:0},{x:26,y:8,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[14,0],par:4,lesson:"Shoot the mines before landing",bounds:[-2,-1,16,2],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:1,w:1,h:1,type:"Mine",bit:1},{x:5,y:0,w:4,h:1,type:"Stone",bit:0},{x:12,y:0,w:4,h:1,type:"Goal",bit:0}]},{start:[0,.48],exit:[0,0],finish:[16,1],par:5,lesson:null,bounds:[-2,-2,19,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:1,w:1,h:1,type:"Mine",bit:1},{x:6,y:0,w:4,h:1,type:"Stone",bit:0},{x:13,y:5,w:1,h:6,type:"Glass",bit:2},{x:14,y:1,w:4,h:1,type:"Goal",bit:0},{x:18,y:4,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[15.5,0],par:4,lesson:null,bounds:[-2,-2,18,4],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:1,w:1,h:1,type:"Mine",bit:1},{x:7,y:0,w:4,h:1,type:"Stone",bit:0},{x:12,y:0,w:1,h:1,type:"Spikes",bit:0},{x:14,y:0,w:3,h:1,type:"Goal",bit:0},{x:17,y:4,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[15,2],par:4,lesson:null,bounds:[-2,-1,18,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:2,w:1,h:1,type:"Mine",bit:1},{x:5,y:1,w:4,h:1,type:"Stone",bit:0},{x:11,y:7,w:2,h:2,type:"Stone",bit:0},{x:13,y:2,w:4,h:1,type:"Goal",bit:0},{x:17,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[14.5,1],par:4,lesson:null,bounds:[-2,-1,17,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:2,w:1,h:1,type:"Mine",bit:1},{x:6,y:1,w:4,h:1,type:"Stone",bit:0},{x:13,y:1,w:3,h:1,type:"Goal",bit:0},{x:16,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24,2],par:6,lesson:null,bounds:[-2,-1,27,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:2,w:1,h:1,type:"Mine",bit:1},{x:7,y:1,w:4,h:1,type:"Stone",bit:0},{x:14,y:6,w:1,h:6,type:"Glass",bit:2},{x:15,y:1,w:4,h:1,type:"Stone",bit:0},{x:22,y:2,w:4,h:1,type:"Goal",bit:0},{x:26,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[20.5,2],par:5,lesson:null,bounds:[-2,-1,23,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:3,w:1,h:1,type:"Mine",bit:1},{x:5,y:2,w:4,h:1,type:"Stone",bit:0},{x:10,y:2,w:1,h:1,type:"Spikes",bit:0},{x:12,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:2,w:3,h:1,type:"Goal",bit:0},{x:22,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23,3],par:5,lesson:null,bounds:[-2,-1,26,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:3,w:1,h:1,type:"Mine",bit:1},{x:6,y:2,w:4,h:1,type:"Stone",bit:0},{x:12,y:8,w:2,h:2,type:"Stone",bit:0},{x:14,y:2,w:4,h:1,type:"Stone",bit:0},{x:21,y:3,w:4,h:1,type:"Goal",bit:0},{x:25,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[22.5,2],par:5,lesson:null,bounds:[-2,-1,25,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:3,w:1,h:1,type:"Mine",bit:1},{x:7,y:2,w:4,h:1,type:"Stone",bit:0},{x:14,y:2,w:4,h:1,type:"Stone",bit:0},{x:21,y:2,w:3,h:1,type:"Goal",bit:0},{x:24,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[22,2],par:6,lesson:null,bounds:[-2,-1,25,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:1,w:1,h:1,type:"Mine",bit:1},{x:5,y:0,w:4,h:1,type:"Stone",bit:0},{x:12,y:6,w:1,h:6,type:"Glass",bit:2},{x:13,y:1,w:4,h:1,type:"Stone",bit:0},{x:20,y:2,w:4,h:1,type:"Goal",bit:0},{x:24,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[22.5,1],par:5,lesson:null,bounds:[-2,-1,25,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:1,w:1,h:1,type:"Mine",bit:1},{x:6,y:0,w:4,h:1,type:"Stone",bit:0},{x:11,y:1,w:1,h:1,type:"Spikes",bit:0},{x:13,y:1,w:4,h:1,type:"Stone",bit:0},{x:17,y:0,w:4,h:1,type:"Spikes",bit:0},{x:21,y:1,w:3,h:1,type:"Goal",bit:0},{x:24,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25,2],par:5,lesson:null,bounds:[-2,-1,28,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:1,w:1,h:1,type:"Mine",bit:1},{x:7,y:0,w:4,h:1,type:"Stone",bit:0},{x:13,y:7,w:2,h:2,type:"Stone",bit:0},{x:15,y:1,w:4,h:1,type:"Stone",bit:0},{x:19,y:0,w:4,h:1,type:"Spikes",bit:0},{x:23,y:2,w:4,h:1,type:"Goal",bit:0},{x:27,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[21.5,2],par:5,lesson:null,bounds:[-2,-1,24,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:2,w:1,h:1,type:"Mine",bit:1},{x:5,y:1,w:4,h:1,type:"Stone",bit:0},{x:12,y:2,w:4,h:1,type:"Stone",bit:0},{x:16,y:1,w:4,h:1,type:"Spikes",bit:0},{x:20,y:2,w:3,h:1,type:"Goal",bit:0},{x:23,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24,3],par:6,lesson:null,bounds:[-2,-1,27,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:2,w:1,h:1,type:"Mine",bit:1},{x:6,y:1,w:4,h:1,type:"Stone",bit:0},{x:13,y:7,w:1,h:6,type:"Glass",bit:2},{x:14,y:2,w:4,h:1,type:"Stone",bit:0},{x:18,y:1,w:4,h:1,type:"Spikes",bit:0},{x:22,y:3,w:4,h:1,type:"Goal",bit:0},{x:26,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23.5,2],par:5,lesson:null,bounds:[-2,-1,26,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:2,w:1,h:1,type:"Mine",bit:1},{x:7,y:1,w:4,h:1,type:"Stone",bit:0},{x:12,y:2,w:1,h:1,type:"Spikes",bit:0},{x:14,y:2,w:4,h:1,type:"Stone",bit:0},{x:18,y:1,w:4,h:1,type:"Spikes",bit:0},{x:22,y:2,w:3,h:1,type:"Goal",bit:0},{x:25,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24,4],par:5,lesson:null,bounds:[-2,-1,27,9],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:3,w:1,h:1,type:"Mine",bit:1},{x:5,y:2,w:4,h:1,type:"Stone",bit:0},{x:11,y:9,w:2,h:2,type:"Stone",bit:0},{x:13,y:3,w:4,h:1,type:"Stone",bit:0},{x:17,y:2,w:5,h:1,type:"Saw",bit:0},{x:22,y:4,w:4,h:1,type:"Goal",bit:0},{x:26,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23.5,3],par:5,lesson:null,bounds:[-2,-1,26,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:3,w:1,h:1,type:"Mine",bit:1},{x:6,y:2,w:4,h:1,type:"Stone",bit:0},{x:13,y:3,w:4,h:1,type:"Stone",bit:0},{x:17,y:2,w:5,h:1,type:"Saw",bit:0},{x:22,y:3,w:3,h:1,type:"Goal",bit:0},{x:25,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[26,4],par:6,lesson:null,bounds:[-2,-1,29,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:3,w:1,h:1,type:"Mine",bit:1},{x:7,y:2,w:4,h:1,type:"Stone",bit:0},{x:14,y:8,w:1,h:6,type:"Glass",bit:2},{x:15,y:3,w:4,h:1,type:"Stone",bit:0},{x:19,y:2,w:5,h:1,type:"Saw",bit:0},{x:24,y:4,w:4,h:1,type:"Goal",bit:0},{x:28,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[22.5,2],par:5,lesson:null,bounds:[-2,-1,25,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:1,w:1,h:1,type:"Mine",bit:1},{x:5,y:0,w:4,h:1,type:"Stone",bit:0},{x:10,y:2,w:1,h:1,type:"Spikes",bit:0},{x:12,y:2,w:4,h:1,type:"Stone",bit:0},{x:16,y:1,w:5,h:1,type:"Saw",bit:0},{x:21,y:2,w:3,h:1,type:"Goal",bit:0},{x:24,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25,3],par:5,lesson:null,bounds:[-2,-1,28,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:1,w:1,h:1,type:"Mine",bit:1},{x:6,y:0,w:4,h:1,type:"Stone",bit:0},{x:12,y:8,w:2,h:2,type:"Stone",bit:0},{x:14,y:2,w:4,h:1,type:"Stone",bit:0},{x:18,y:1,w:5,h:1,type:"Saw",bit:0},{x:23,y:3,w:4,h:1,type:"Goal",bit:0},{x:27,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25.5,2],par:6,lesson:null,bounds:[-2,-1,28,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:1,w:1,h:1,type:"Mine",bit:1},{x:7,y:0,w:4,h:1,type:"Stone",bit:0},{x:14,y:2,w:4,h:1,type:"Stone",bit:0},{x:18,y:1,w:6,h:1,type:"Saw",bit:0},{x:23,y:5,w:1,h:5,type:"Glass",bit:2},{x:24,y:2,w:3,h:1,type:"Goal",bit:0},{x:27,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25,4],par:7,lesson:null,bounds:[-2,-1,28,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:2,w:1,h:1,type:"Mine",bit:1},{x:5,y:1,w:4,h:1,type:"Stone",bit:0},{x:12,y:8,w:1,h:6,type:"Glass",bit:2},{x:13,y:3,w:4,h:1,type:"Stone",bit:0},{x:17,y:2,w:6,h:1,type:"Saw",bit:0},{x:22,y:6,w:1,h:5,type:"Glass",bit:4},{x:23,y:4,w:4,h:1,type:"Goal",bit:0},{x:27,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24.5,3],par:6,lesson:null,bounds:[-2,-1,27,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:2,w:1,h:1,type:"Mine",bit:1},{x:6,y:1,w:4,h:1,type:"Stone",bit:0},{x:11,y:3,w:1,h:1,type:"Spikes",bit:0},{x:13,y:3,w:4,h:1,type:"Stone",bit:0},{x:17,y:2,w:6,h:1,type:"Saw",bit:0},{x:22,y:6,w:1,h:5,type:"Glass",bit:2},{x:23,y:3,w:3,h:1,type:"Goal",bit:0},{x:26,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[27,4],par:6,lesson:null,bounds:[-2,-1,30,9],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:2,w:1,h:1,type:"Mine",bit:1},{x:7,y:1,w:4,h:1,type:"Stone",bit:0},{x:13,y:9,w:2,h:2,type:"Stone",bit:0},{x:15,y:3,w:4,h:1,type:"Stone",bit:0},{x:19,y:2,w:6,h:1,type:"Saw",bit:0},{x:24,y:6,w:1,h:5,type:"Glass",bit:2},{x:25,y:4,w:4,h:1,type:"Goal",bit:0},{x:29,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23.5,4],par:6,lesson:null,bounds:[-2,-1,26,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:3,w:1,h:1,type:"Mine",bit:1},{x:5,y:2,w:4,h:1,type:"Stone",bit:0},{x:12,y:4,w:4,h:1,type:"Stone",bit:0},{x:16,y:3,w:6,h:1,type:"Saw",bit:0},{x:21,y:7,w:1,h:5,type:"Glass",bit:2},{x:22,y:4,w:3,h:1,type:"Goal",bit:0},{x:25,y:8,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[20,0],par:4,lesson:"Bumpers throw you sideways",bounds:[-2,-1,22,2],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:0,w:3,h:1,type:"Bumper",bit:0},{x:11,y:0,w:5,h:1,type:"Stone",bit:0},{x:18,y:0,w:4,h:1,type:"Goal",bit:0}]},{start:[0,.48],exit:[0,0],finish:[22,1],par:5,lesson:null,bounds:[-2,-2,25,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:0,w:4,h:1,type:"Bumper",bit:0},{x:13,y:0,w:5,h:1,type:"Stone",bit:0},{x:19,y:5,w:1,h:6,type:"Glass",bit:1},{x:20,y:1,w:4,h:1,type:"Goal",bit:0},{x:24,y:4,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[21.5,0],par:4,lesson:null,bounds:[-2,-2,24,4],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:0,w:3,h:1,type:"Bumper",bit:0},{x:13,y:0,w:5,h:1,type:"Stone",bit:0},{x:18,y:0,w:1,h:1,type:"Spikes",bit:0},{x:20,y:0,w:3,h:1,type:"Goal",bit:0},{x:23,y:4,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[21,2],par:4,lesson:null,bounds:[-2,-1,24,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:1,w:4,h:1,type:"Bumper",bit:0},{x:12,y:1,w:5,h:1,type:"Stone",bit:0},{x:17,y:7,w:2,h:2,type:"Stone",bit:0},{x:19,y:2,w:4,h:1,type:"Goal",bit:0},{x:23,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[20.5,1],par:4,lesson:null,bounds:[-2,-1,23,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:1,w:3,h:1,type:"Bumper",bit:0},{x:12,y:1,w:5,h:1,type:"Stone",bit:0},{x:19,y:1,w:3,h:1,type:"Goal",bit:0},{x:22,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[30,2],par:6,lesson:null,bounds:[-2,-1,33,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:1,w:4,h:1,type:"Bumper",bit:0},{x:14,y:1,w:5,h:1,type:"Stone",bit:0},{x:20,y:6,w:1,h:6,type:"Glass",bit:1},{x:21,y:1,w:4,h:1,type:"Stone",bit:0},{x:28,y:2,w:4,h:1,type:"Goal",bit:0},{x:32,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[26.5,2],par:5,lesson:null,bounds:[-2,-1,29,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:2,w:3,h:1,type:"Bumper",bit:0},{x:11,y:2,w:5,h:1,type:"Stone",bit:0},{x:16,y:2,w:1,h:1,type:"Spikes",bit:0},{x:18,y:2,w:4,h:1,type:"Stone",bit:0},{x:25,y:2,w:3,h:1,type:"Goal",bit:0},{x:28,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[29,3],par:5,lesson:null,bounds:[-2,-1,32,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:2,w:4,h:1,type:"Bumper",bit:0},{x:13,y:2,w:5,h:1,type:"Stone",bit:0},{x:18,y:8,w:2,h:2,type:"Stone",bit:0},{x:20,y:2,w:4,h:1,type:"Stone",bit:0},{x:27,y:3,w:4,h:1,type:"Goal",bit:0},{x:31,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[28.5,2],par:5,lesson:null,bounds:[-2,-1,31,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:2,w:3,h:1,type:"Bumper",bit:0},{x:13,y:2,w:5,h:1,type:"Stone",bit:0},{x:20,y:2,w:4,h:1,type:"Stone",bit:0},{x:27,y:2,w:3,h:1,type:"Goal",bit:0},{x:30,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[28,2],par:6,lesson:null,bounds:[-2,-1,31,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:0,w:4,h:1,type:"Bumper",bit:0},{x:12,y:0,w:5,h:1,type:"Stone",bit:0},{x:18,y:6,w:1,h:6,type:"Glass",bit:1},{x:19,y:1,w:4,h:1,type:"Stone",bit:0},{x:26,y:2,w:4,h:1,type:"Goal",bit:0},{x:30,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[28.5,1],par:5,lesson:null,bounds:[-2,-1,31,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:0,w:3,h:1,type:"Bumper",bit:0},{x:12,y:0,w:5,h:1,type:"Stone",bit:0},{x:17,y:1,w:1,h:1,type:"Spikes",bit:0},{x:19,y:1,w:4,h:1,type:"Stone",bit:0},{x:23,y:0,w:4,h:1,type:"Spikes",bit:0},{x:27,y:1,w:3,h:1,type:"Goal",bit:0},{x:30,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[31,2],par:5,lesson:null,bounds:[-2,-1,34,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:0,w:4,h:1,type:"Bumper",bit:0},{x:14,y:0,w:5,h:1,type:"Stone",bit:0},{x:19,y:7,w:2,h:2,type:"Stone",bit:0},{x:21,y:1,w:4,h:1,type:"Stone",bit:0},{x:25,y:0,w:4,h:1,type:"Spikes",bit:0},{x:29,y:2,w:4,h:1,type:"Goal",bit:0},{x:33,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[27.5,2],par:5,lesson:null,bounds:[-2,-1,30,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:1,w:3,h:1,type:"Bumper",bit:0},{x:11,y:1,w:5,h:1,type:"Stone",bit:0},{x:18,y:2,w:4,h:1,type:"Stone",bit:0},{x:22,y:1,w:4,h:1,type:"Spikes",bit:0},{x:26,y:2,w:3,h:1,type:"Goal",bit:0},{x:29,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[30,3],par:6,lesson:null,bounds:[-2,-1,33,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:1,w:4,h:1,type:"Bumper",bit:0},{x:13,y:1,w:5,h:1,type:"Stone",bit:0},{x:19,y:7,w:1,h:6,type:"Glass",bit:1},{x:20,y:2,w:4,h:1,type:"Stone",bit:0},{x:24,y:1,w:4,h:1,type:"Spikes",bit:0},{x:28,y:3,w:4,h:1,type:"Goal",bit:0},{x:32,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[29.5,2],par:5,lesson:null,bounds:[-2,-1,32,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:1,w:3,h:1,type:"Bumper",bit:0},{x:13,y:1,w:5,h:1,type:"Stone",bit:0},{x:18,y:2,w:1,h:1,type:"Spikes",bit:0},{x:20,y:2,w:4,h:1,type:"Stone",bit:0},{x:24,y:1,w:4,h:1,type:"Spikes",bit:0},{x:28,y:2,w:3,h:1,type:"Goal",bit:0},{x:31,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[30,4],par:5,lesson:null,bounds:[-2,-1,33,9],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:2,w:4,h:1,type:"Bumper",bit:0},{x:12,y:2,w:5,h:1,type:"Stone",bit:0},{x:17,y:9,w:2,h:2,type:"Stone",bit:0},{x:19,y:3,w:4,h:1,type:"Stone",bit:0},{x:23,y:2,w:5,h:1,type:"Saw",bit:0},{x:28,y:4,w:4,h:1,type:"Goal",bit:0},{x:32,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[29.5,3],par:5,lesson:null,bounds:[-2,-1,32,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:2,w:3,h:1,type:"Bumper",bit:0},{x:12,y:2,w:5,h:1,type:"Stone",bit:0},{x:19,y:3,w:4,h:1,type:"Stone",bit:0},{x:23,y:2,w:5,h:1,type:"Saw",bit:0},{x:28,y:3,w:3,h:1,type:"Goal",bit:0},{x:31,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[32,4],par:6,lesson:null,bounds:[-2,-1,35,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:2,w:4,h:1,type:"Bumper",bit:0},{x:14,y:2,w:5,h:1,type:"Stone",bit:0},{x:20,y:8,w:1,h:6,type:"Glass",bit:1},{x:21,y:3,w:4,h:1,type:"Stone",bit:0},{x:25,y:2,w:5,h:1,type:"Saw",bit:0},{x:30,y:4,w:4,h:1,type:"Goal",bit:0},{x:34,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[28.5,2],par:5,lesson:null,bounds:[-2,-1,31,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:0,w:3,h:1,type:"Bumper",bit:0},{x:11,y:0,w:5,h:1,type:"Stone",bit:0},{x:16,y:2,w:1,h:1,type:"Spikes",bit:0},{x:18,y:2,w:4,h:1,type:"Stone",bit:0},{x:22,y:1,w:5,h:1,type:"Saw",bit:0},{x:27,y:2,w:3,h:1,type:"Goal",bit:0},{x:30,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[31,3],par:5,lesson:null,bounds:[-2,-1,34,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:0,w:4,h:1,type:"Bumper",bit:0},{x:13,y:0,w:5,h:1,type:"Stone",bit:0},{x:18,y:8,w:2,h:2,type:"Stone",bit:0},{x:20,y:2,w:4,h:1,type:"Stone",bit:0},{x:24,y:1,w:5,h:1,type:"Saw",bit:0},{x:29,y:3,w:4,h:1,type:"Goal",bit:0},{x:33,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[31.5,2],par:6,lesson:null,bounds:[-2,-1,34,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:0,w:3,h:1,type:"Bumper",bit:0},{x:13,y:0,w:5,h:1,type:"Stone",bit:0},{x:20,y:2,w:4,h:1,type:"Stone",bit:0},{x:24,y:1,w:6,h:1,type:"Saw",bit:0},{x:29,y:5,w:1,h:5,type:"Glass",bit:1},{x:30,y:2,w:3,h:1,type:"Goal",bit:0},{x:33,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[31,4],par:7,lesson:null,bounds:[-2,-1,34,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:1,w:4,h:1,type:"Bumper",bit:0},{x:12,y:1,w:5,h:1,type:"Stone",bit:0},{x:18,y:8,w:1,h:6,type:"Glass",bit:1},{x:19,y:3,w:4,h:1,type:"Stone",bit:0},{x:23,y:2,w:6,h:1,type:"Saw",bit:0},{x:28,y:6,w:1,h:5,type:"Glass",bit:2},{x:29,y:4,w:4,h:1,type:"Goal",bit:0},{x:33,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[30.5,3],par:6,lesson:null,bounds:[-2,-1,33,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:1,w:3,h:1,type:"Bumper",bit:0},{x:12,y:1,w:5,h:1,type:"Stone",bit:0},{x:17,y:3,w:1,h:1,type:"Spikes",bit:0},{x:19,y:3,w:4,h:1,type:"Stone",bit:0},{x:23,y:2,w:6,h:1,type:"Saw",bit:0},{x:28,y:6,w:1,h:5,type:"Glass",bit:1},{x:29,y:3,w:3,h:1,type:"Goal",bit:0},{x:32,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[33,4],par:6,lesson:null,bounds:[-2,-1,36,9],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:1,w:4,h:1,type:"Bumper",bit:0},{x:14,y:1,w:5,h:1,type:"Stone",bit:0},{x:19,y:9,w:2,h:2,type:"Stone",bit:0},{x:21,y:3,w:4,h:1,type:"Stone",bit:0},{x:25,y:2,w:6,h:1,type:"Saw",bit:0},{x:30,y:6,w:1,h:5,type:"Glass",bit:1},{x:31,y:4,w:4,h:1,type:"Goal",bit:0},{x:35,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[29.5,4],par:6,lesson:null,bounds:[-2,-1,32,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:2,w:3,h:1,type:"Bumper",bit:0},{x:11,y:2,w:5,h:1,type:"Stone",bit:0},{x:18,y:4,w:4,h:1,type:"Stone",bit:0},{x:22,y:3,w:6,h:1,type:"Saw",bit:0},{x:27,y:7,w:1,h:5,type:"Glass",bit:1},{x:28,y:4,w:3,h:1,type:"Goal",bit:0},{x:31,y:8,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[9,4],finish:[19,0],par:4,lesson:"Purple gates warp you ahead",bounds:[-2,-2,21,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:4,w:1,h:5,type:"Portal",bit:0},{x:6,y:7,w:1,h:9,type:"Stone",bit:0},{x:8,y:0,w:6,h:1,type:"Stone",bit:0},{x:17,y:0,w:4,h:1,type:"Goal",bit:0}]},{start:[0,.48],exit:[10,4],finish:[21,1],par:5,lesson:null,bounds:[-2,-2,24,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:4,w:1,h:5,type:"Portal",bit:0},{x:7,y:7,w:1,h:9,type:"Stone",bit:0},{x:9,y:0,w:6,h:1,type:"Stone",bit:0},{x:18,y:5,w:1,h:6,type:"Glass",bit:1},{x:19,y:1,w:4,h:1,type:"Goal",bit:0},{x:23,y:4,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[11,4],finish:[20.5,0],par:4,lesson:null,bounds:[-2,-2,23,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:4,w:1,h:5,type:"Portal",bit:0},{x:8,y:7,w:1,h:9,type:"Stone",bit:0},{x:10,y:0,w:6,h:1,type:"Stone",bit:0},{x:17,y:0,w:1,h:1,type:"Spikes",bit:0},{x:19,y:0,w:3,h:1,type:"Goal",bit:0},{x:22,y:4,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[9,5],finish:[20,2],par:4,lesson:null,bounds:[-2,-2,23,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:4,w:1,h:5,type:"Portal",bit:0},{x:6,y:7,w:1,h:9,type:"Stone",bit:0},{x:8,y:1,w:6,h:1,type:"Stone",bit:0},{x:16,y:7,w:2,h:2,type:"Stone",bit:0},{x:18,y:2,w:4,h:1,type:"Goal",bit:0},{x:22,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[10,5],finish:[19.5,1],par:4,lesson:null,bounds:[-2,-2,22,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:4,w:1,h:5,type:"Portal",bit:0},{x:7,y:7,w:1,h:9,type:"Stone",bit:0},{x:9,y:1,w:6,h:1,type:"Stone",bit:0},{x:18,y:1,w:3,h:1,type:"Goal",bit:0},{x:21,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[11,5],finish:[29,2],par:6,lesson:null,bounds:[-2,-2,32,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:4,w:1,h:5,type:"Portal",bit:0},{x:8,y:7,w:1,h:9,type:"Stone",bit:0},{x:10,y:1,w:6,h:1,type:"Stone",bit:0},{x:19,y:6,w:1,h:6,type:"Glass",bit:1},{x:20,y:1,w:4,h:1,type:"Stone",bit:0},{x:27,y:2,w:4,h:1,type:"Goal",bit:0},{x:31,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[9,6],finish:[25.5,2],par:5,lesson:null,bounds:[-2,-2,28,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:4,w:1,h:5,type:"Portal",bit:0},{x:6,y:7,w:1,h:9,type:"Stone",bit:0},{x:8,y:2,w:6,h:1,type:"Stone",bit:0},{x:15,y:2,w:1,h:1,type:"Spikes",bit:0},{x:17,y:2,w:4,h:1,type:"Stone",bit:0},{x:24,y:2,w:3,h:1,type:"Goal",bit:0},{x:27,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[10,6],finish:[28,3],par:5,lesson:null,bounds:[-2,-2,31,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:4,w:1,h:5,type:"Portal",bit:0},{x:7,y:7,w:1,h:9,type:"Stone",bit:0},{x:9,y:2,w:6,h:1,type:"Stone",bit:0},{x:17,y:8,w:2,h:2,type:"Stone",bit:0},{x:19,y:2,w:4,h:1,type:"Stone",bit:0},{x:26,y:3,w:4,h:1,type:"Goal",bit:0},{x:30,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[11,6],finish:[27.5,2],par:5,lesson:null,bounds:[-2,-2,30,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:4,w:1,h:5,type:"Portal",bit:0},{x:8,y:7,w:1,h:9,type:"Stone",bit:0},{x:10,y:2,w:6,h:1,type:"Stone",bit:0},{x:19,y:2,w:4,h:1,type:"Stone",bit:0},{x:26,y:2,w:3,h:1,type:"Goal",bit:0},{x:29,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[9,4],finish:[27,2],par:6,lesson:null,bounds:[-2,-2,30,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:4,w:1,h:5,type:"Portal",bit:0},{x:6,y:7,w:1,h:9,type:"Stone",bit:0},{x:8,y:0,w:6,h:1,type:"Stone",bit:0},{x:17,y:6,w:1,h:6,type:"Glass",bit:1},{x:18,y:1,w:4,h:1,type:"Stone",bit:0},{x:25,y:2,w:4,h:1,type:"Goal",bit:0},{x:29,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[10,4],finish:[27.5,1],par:5,lesson:null,bounds:[-2,-2,30,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:4,w:1,h:5,type:"Portal",bit:0},{x:7,y:7,w:1,h:9,type:"Stone",bit:0},{x:9,y:0,w:6,h:1,type:"Stone",bit:0},{x:16,y:1,w:1,h:1,type:"Spikes",bit:0},{x:18,y:1,w:4,h:1,type:"Stone",bit:0},{x:22,y:0,w:4,h:1,type:"Spikes",bit:0},{x:26,y:1,w:3,h:1,type:"Goal",bit:0},{x:29,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[11,4],finish:[30,2],par:5,lesson:null,bounds:[-2,-2,33,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:4,w:1,h:5,type:"Portal",bit:0},{x:8,y:7,w:1,h:9,type:"Stone",bit:0},{x:10,y:0,w:6,h:1,type:"Stone",bit:0},{x:18,y:7,w:2,h:2,type:"Stone",bit:0},{x:20,y:1,w:4,h:1,type:"Stone",bit:0},{x:24,y:0,w:4,h:1,type:"Spikes",bit:0},{x:28,y:2,w:4,h:1,type:"Goal",bit:0},{x:32,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[9,5],finish:[26.5,2],par:5,lesson:null,bounds:[-2,-2,29,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:4,w:1,h:5,type:"Portal",bit:0},{x:6,y:7,w:1,h:9,type:"Stone",bit:0},{x:8,y:1,w:6,h:1,type:"Stone",bit:0},{x:17,y:2,w:4,h:1,type:"Stone",bit:0},{x:21,y:1,w:4,h:1,type:"Spikes",bit:0},{x:25,y:2,w:3,h:1,type:"Goal",bit:0},{x:28,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[10,5],finish:[29,3],par:6,lesson:null,bounds:[-2,-2,32,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:4,w:1,h:5,type:"Portal",bit:0},{x:7,y:7,w:1,h:9,type:"Stone",bit:0},{x:9,y:1,w:6,h:1,type:"Stone",bit:0},{x:18,y:7,w:1,h:6,type:"Glass",bit:1},{x:19,y:2,w:4,h:1,type:"Stone",bit:0},{x:23,y:1,w:4,h:1,type:"Spikes",bit:0},{x:27,y:3,w:4,h:1,type:"Goal",bit:0},{x:31,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[11,5],finish:[28.5,2],par:5,lesson:null,bounds:[-2,-2,31,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:4,w:1,h:5,type:"Portal",bit:0},{x:8,y:7,w:1,h:9,type:"Stone",bit:0},{x:10,y:1,w:6,h:1,type:"Stone",bit:0},{x:17,y:2,w:1,h:1,type:"Spikes",bit:0},{x:19,y:2,w:4,h:1,type:"Stone",bit:0},{x:23,y:1,w:4,h:1,type:"Spikes",bit:0},{x:27,y:2,w:3,h:1,type:"Goal",bit:0},{x:30,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[9,6],finish:[29,4],par:5,lesson:null,bounds:[-2,-2,32,9],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:4,w:1,h:5,type:"Portal",bit:0},{x:6,y:7,w:1,h:9,type:"Stone",bit:0},{x:8,y:2,w:6,h:1,type:"Stone",bit:0},{x:16,y:9,w:2,h:2,type:"Stone",bit:0},{x:18,y:3,w:4,h:1,type:"Stone",bit:0},{x:22,y:2,w:5,h:1,type:"Saw",bit:0},{x:27,y:4,w:4,h:1,type:"Goal",bit:0},{x:31,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[10,6],finish:[28.5,3],par:5,lesson:null,bounds:[-2,-2,31,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:4,w:1,h:5,type:"Portal",bit:0},{x:7,y:7,w:1,h:9,type:"Stone",bit:0},{x:9,y:2,w:6,h:1,type:"Stone",bit:0},{x:18,y:3,w:4,h:1,type:"Stone",bit:0},{x:22,y:2,w:5,h:1,type:"Saw",bit:0},{x:27,y:3,w:3,h:1,type:"Goal",bit:0},{x:30,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[11,6],finish:[31,4],par:6,lesson:null,bounds:[-2,-2,34,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:4,w:1,h:5,type:"Portal",bit:0},{x:8,y:7,w:1,h:9,type:"Stone",bit:0},{x:10,y:2,w:6,h:1,type:"Stone",bit:0},{x:19,y:8,w:1,h:6,type:"Glass",bit:1},{x:20,y:3,w:4,h:1,type:"Stone",bit:0},{x:24,y:2,w:5,h:1,type:"Saw",bit:0},{x:29,y:4,w:4,h:1,type:"Goal",bit:0},{x:33,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[9,4],finish:[27.5,2],par:5,lesson:null,bounds:[-2,-2,30,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:4,w:1,h:5,type:"Portal",bit:0},{x:6,y:7,w:1,h:9,type:"Stone",bit:0},{x:8,y:0,w:6,h:1,type:"Stone",bit:0},{x:15,y:2,w:1,h:1,type:"Spikes",bit:0},{x:17,y:2,w:4,h:1,type:"Stone",bit:0},{x:21,y:1,w:5,h:1,type:"Saw",bit:0},{x:26,y:2,w:3,h:1,type:"Goal",bit:0},{x:29,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[10,4],finish:[30,3],par:5,lesson:null,bounds:[-2,-2,33,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:4,w:1,h:5,type:"Portal",bit:0},{x:7,y:7,w:1,h:9,type:"Stone",bit:0},{x:9,y:0,w:6,h:1,type:"Stone",bit:0},{x:17,y:8,w:2,h:2,type:"Stone",bit:0},{x:19,y:2,w:4,h:1,type:"Stone",bit:0},{x:23,y:1,w:5,h:1,type:"Saw",bit:0},{x:28,y:3,w:4,h:1,type:"Goal",bit:0},{x:32,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[11,4],finish:[30.5,2],par:6,lesson:null,bounds:[-2,-2,33,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:4,w:1,h:5,type:"Portal",bit:0},{x:8,y:7,w:1,h:9,type:"Stone",bit:0},{x:10,y:0,w:6,h:1,type:"Stone",bit:0},{x:19,y:2,w:4,h:1,type:"Stone",bit:0},{x:23,y:1,w:6,h:1,type:"Saw",bit:0},{x:28,y:5,w:1,h:5,type:"Glass",bit:1},{x:29,y:2,w:3,h:1,type:"Goal",bit:0},{x:32,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[9,5],finish:[30,4],par:7,lesson:null,bounds:[-2,-2,33,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:4,w:1,h:5,type:"Portal",bit:0},{x:6,y:7,w:1,h:9,type:"Stone",bit:0},{x:8,y:1,w:6,h:1,type:"Stone",bit:0},{x:17,y:8,w:1,h:6,type:"Glass",bit:1},{x:18,y:3,w:4,h:1,type:"Stone",bit:0},{x:22,y:2,w:6,h:1,type:"Saw",bit:0},{x:27,y:6,w:1,h:5,type:"Glass",bit:2},{x:28,y:4,w:4,h:1,type:"Goal",bit:0},{x:32,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[10,5],finish:[29.5,3],par:6,lesson:null,bounds:[-2,-2,32,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:4,w:1,h:5,type:"Portal",bit:0},{x:7,y:7,w:1,h:9,type:"Stone",bit:0},{x:9,y:1,w:6,h:1,type:"Stone",bit:0},{x:16,y:3,w:1,h:1,type:"Spikes",bit:0},{x:18,y:3,w:4,h:1,type:"Stone",bit:0},{x:22,y:2,w:6,h:1,type:"Saw",bit:0},{x:27,y:6,w:1,h:5,type:"Glass",bit:1},{x:28,y:3,w:3,h:1,type:"Goal",bit:0},{x:31,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[11,5],finish:[32,4],par:6,lesson:null,bounds:[-2,-2,35,9],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:4,w:1,h:5,type:"Portal",bit:0},{x:8,y:7,w:1,h:9,type:"Stone",bit:0},{x:10,y:1,w:6,h:1,type:"Stone",bit:0},{x:18,y:9,w:2,h:2,type:"Stone",bit:0},{x:20,y:3,w:4,h:1,type:"Stone",bit:0},{x:24,y:2,w:6,h:1,type:"Saw",bit:0},{x:29,y:6,w:1,h:5,type:"Glass",bit:1},{x:30,y:4,w:4,h:1,type:"Goal",bit:0},{x:34,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[9,6],finish:[28.5,4],par:6,lesson:null,bounds:[-2,-2,31,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:4,w:1,h:5,type:"Portal",bit:0},{x:6,y:7,w:1,h:9,type:"Stone",bit:0},{x:8,y:2,w:6,h:1,type:"Stone",bit:0},{x:17,y:4,w:4,h:1,type:"Stone",bit:0},{x:21,y:3,w:6,h:1,type:"Saw",bit:0},{x:26,y:7,w:1,h:5,type:"Glass",bit:1},{x:27,y:4,w:3,h:1,type:"Goal",bit:0},{x:30,y:8,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[15,0],par:4,lesson:"Water slows you down",bounds:[-2,-1,17,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Water",bit:0},{x:6,y:0,w:4,h:1,type:"Stone",bit:0},{x:13,y:0,w:4,h:1,type:"Goal",bit:0}]},{start:[0,.48],exit:[0,0],finish:[17,1],par:5,lesson:null,bounds:[-2,-2,20,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Water",bit:0},{x:7,y:0,w:4,h:1,type:"Stone",bit:0},{x:14,y:5,w:1,h:6,type:"Glass",bit:1},{x:15,y:1,w:4,h:1,type:"Goal",bit:0},{x:19,y:4,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[16.5,0],par:4,lesson:null,bounds:[-2,-2,19,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Water",bit:0},{x:8,y:0,w:4,h:1,type:"Stone",bit:0},{x:13,y:0,w:1,h:1,type:"Spikes",bit:0},{x:15,y:0,w:3,h:1,type:"Goal",bit:0},{x:18,y:4,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[16,2],par:4,lesson:null,bounds:[-2,-1,19,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Water",bit:0},{x:6,y:1,w:4,h:1,type:"Stone",bit:0},{x:12,y:7,w:2,h:2,type:"Stone",bit:0},{x:14,y:2,w:4,h:1,type:"Goal",bit:0},{x:18,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[15.5,1],par:4,lesson:null,bounds:[-2,-1,18,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Water",bit:0},{x:7,y:1,w:4,h:1,type:"Stone",bit:0},{x:14,y:1,w:3,h:1,type:"Goal",bit:0},{x:17,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25,2],par:6,lesson:null,bounds:[-2,-1,28,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Water",bit:0},{x:8,y:1,w:4,h:1,type:"Stone",bit:0},{x:15,y:6,w:1,h:6,type:"Glass",bit:1},{x:16,y:1,w:4,h:1,type:"Stone",bit:0},{x:23,y:2,w:4,h:1,type:"Goal",bit:0},{x:27,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[21.5,2],par:5,lesson:null,bounds:[-2,-1,24,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Water",bit:0},{x:6,y:2,w:4,h:1,type:"Stone",bit:0},{x:11,y:2,w:1,h:1,type:"Spikes",bit:0},{x:13,y:2,w:4,h:1,type:"Stone",bit:0},{x:20,y:2,w:3,h:1,type:"Goal",bit:0},{x:23,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24,3],par:5,lesson:null,bounds:[-2,-1,27,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Water",bit:0},{x:7,y:2,w:4,h:1,type:"Stone",bit:0},{x:13,y:8,w:2,h:2,type:"Stone",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:22,y:3,w:4,h:1,type:"Goal",bit:0},{x:26,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23.5,2],par:5,lesson:null,bounds:[-2,-1,26,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Water",bit:0},{x:8,y:2,w:4,h:1,type:"Stone",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:22,y:2,w:3,h:1,type:"Goal",bit:0},{x:25,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23,2],par:6,lesson:null,bounds:[-2,-1,26,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Water",bit:0},{x:6,y:0,w:4,h:1,type:"Stone",bit:0},{x:13,y:6,w:1,h:6,type:"Glass",bit:1},{x:14,y:1,w:4,h:1,type:"Stone",bit:0},{x:21,y:2,w:4,h:1,type:"Goal",bit:0},{x:25,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23.5,1],par:5,lesson:null,bounds:[-2,-1,26,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Water",bit:0},{x:7,y:0,w:4,h:1,type:"Stone",bit:0},{x:12,y:1,w:1,h:1,type:"Spikes",bit:0},{x:14,y:1,w:4,h:1,type:"Stone",bit:0},{x:18,y:0,w:4,h:1,type:"Spikes",bit:0},{x:22,y:1,w:3,h:1,type:"Goal",bit:0},{x:25,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[26,2],par:5,lesson:null,bounds:[-2,-1,29,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Water",bit:0},{x:8,y:0,w:4,h:1,type:"Stone",bit:0},{x:14,y:7,w:2,h:2,type:"Stone",bit:0},{x:16,y:1,w:4,h:1,type:"Stone",bit:0},{x:20,y:0,w:4,h:1,type:"Spikes",bit:0},{x:24,y:2,w:4,h:1,type:"Goal",bit:0},{x:28,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[22.5,2],par:5,lesson:null,bounds:[-2,-1,25,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Water",bit:0},{x:6,y:1,w:4,h:1,type:"Stone",bit:0},{x:13,y:2,w:4,h:1,type:"Stone",bit:0},{x:17,y:1,w:4,h:1,type:"Spikes",bit:0},{x:21,y:2,w:3,h:1,type:"Goal",bit:0},{x:24,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25,3],par:6,lesson:null,bounds:[-2,-1,28,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Water",bit:0},{x:7,y:1,w:4,h:1,type:"Stone",bit:0},{x:14,y:7,w:1,h:6,type:"Glass",bit:1},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:1,w:4,h:1,type:"Spikes",bit:0},{x:23,y:3,w:4,h:1,type:"Goal",bit:0},{x:27,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24.5,2],par:5,lesson:null,bounds:[-2,-1,27,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Water",bit:0},{x:8,y:1,w:4,h:1,type:"Stone",bit:0},{x:13,y:2,w:1,h:1,type:"Spikes",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:1,w:4,h:1,type:"Spikes",bit:0},{x:23,y:2,w:3,h:1,type:"Goal",bit:0},{x:26,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25,4],par:5,lesson:null,bounds:[-2,-1,28,9],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Water",bit:0},{x:6,y:2,w:4,h:1,type:"Stone",bit:0},{x:12,y:9,w:2,h:2,type:"Stone",bit:0},{x:14,y:3,w:4,h:1,type:"Stone",bit:0},{x:18,y:2,w:5,h:1,type:"Saw",bit:0},{x:23,y:4,w:4,h:1,type:"Goal",bit:0},{x:27,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24.5,3],par:5,lesson:null,bounds:[-2,-1,27,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Water",bit:0},{x:7,y:2,w:4,h:1,type:"Stone",bit:0},{x:14,y:3,w:4,h:1,type:"Stone",bit:0},{x:18,y:2,w:5,h:1,type:"Saw",bit:0},{x:23,y:3,w:3,h:1,type:"Goal",bit:0},{x:26,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[27,4],par:6,lesson:null,bounds:[-2,-1,30,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Water",bit:0},{x:8,y:2,w:4,h:1,type:"Stone",bit:0},{x:15,y:8,w:1,h:6,type:"Glass",bit:1},{x:16,y:3,w:4,h:1,type:"Stone",bit:0},{x:20,y:2,w:5,h:1,type:"Saw",bit:0},{x:25,y:4,w:4,h:1,type:"Goal",bit:0},{x:29,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23.5,2],par:5,lesson:null,bounds:[-2,-1,26,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Water",bit:0},{x:6,y:0,w:4,h:1,type:"Stone",bit:0},{x:11,y:2,w:1,h:1,type:"Spikes",bit:0},{x:13,y:2,w:4,h:1,type:"Stone",bit:0},{x:17,y:1,w:5,h:1,type:"Saw",bit:0},{x:22,y:2,w:3,h:1,type:"Goal",bit:0},{x:25,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[26,3],par:5,lesson:null,bounds:[-2,-1,29,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Water",bit:0},{x:7,y:0,w:4,h:1,type:"Stone",bit:0},{x:13,y:8,w:2,h:2,type:"Stone",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:1,w:5,h:1,type:"Saw",bit:0},{x:24,y:3,w:4,h:1,type:"Goal",bit:0},{x:28,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[26.5,2],par:6,lesson:null,bounds:[-2,-1,29,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Water",bit:0},{x:8,y:0,w:4,h:1,type:"Stone",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:1,w:6,h:1,type:"Saw",bit:0},{x:24,y:5,w:1,h:5,type:"Glass",bit:1},{x:25,y:2,w:3,h:1,type:"Goal",bit:0},{x:28,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[26,4],par:7,lesson:null,bounds:[-2,-1,29,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Water",bit:0},{x:6,y:1,w:4,h:1,type:"Stone",bit:0},{x:13,y:8,w:1,h:6,type:"Glass",bit:1},{x:14,y:3,w:4,h:1,type:"Stone",bit:0},{x:18,y:2,w:6,h:1,type:"Saw",bit:0},{x:23,y:6,w:1,h:5,type:"Glass",bit:2},{x:24,y:4,w:4,h:1,type:"Goal",bit:0},{x:28,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25.5,3],par:6,lesson:null,bounds:[-2,-1,28,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Water",bit:0},{x:7,y:1,w:4,h:1,type:"Stone",bit:0},{x:12,y:3,w:1,h:1,type:"Spikes",bit:0},{x:14,y:3,w:4,h:1,type:"Stone",bit:0},{x:18,y:2,w:6,h:1,type:"Saw",bit:0},{x:23,y:6,w:1,h:5,type:"Glass",bit:1},{x:24,y:3,w:3,h:1,type:"Goal",bit:0},{x:27,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[28,4],par:6,lesson:null,bounds:[-2,-1,31,9],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:5,w:3,h:6,type:"Water",bit:0},{x:8,y:1,w:4,h:1,type:"Stone",bit:0},{x:14,y:9,w:2,h:2,type:"Stone",bit:0},{x:16,y:3,w:4,h:1,type:"Stone",bit:0},{x:20,y:2,w:6,h:1,type:"Saw",bit:0},{x:25,y:6,w:1,h:5,type:"Glass",bit:1},{x:26,y:4,w:4,h:1,type:"Goal",bit:0},{x:30,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24.5,4],par:6,lesson:null,bounds:[-2,-1,27,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Water",bit:0},{x:6,y:2,w:4,h:1,type:"Stone",bit:0},{x:13,y:4,w:4,h:1,type:"Stone",bit:0},{x:17,y:3,w:6,h:1,type:"Saw",bit:0},{x:22,y:7,w:1,h:5,type:"Glass",bit:1},{x:23,y:4,w:3,h:1,type:"Goal",bit:0},{x:26,y:8,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[-8,5],par:5,lesson:"Rubber walls kick you back",bounds:[-11,-2,8,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:2,w:3,h:1,type:"Stone",bit:0},{x:7,y:6,w:1,h:8,type:"Rubber",bit:0},{x:-4,y:5,w:4,h:1,type:"Stone",bit:0},{x:-10,y:5,w:4,h:1,type:"Goal",bit:0},{x:-11,y:8,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[-8,6],par:5,lesson:null,bounds:[-11,-2,9,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:2,w:3,h:1,type:"Stone",bit:0},{x:8,y:6,w:1,h:8,type:"Rubber",bit:0},{x:-4,y:5,w:4,h:1,type:"Stone",bit:0},{x:-10,y:6,w:4,h:1,type:"Goal",bit:0},{x:-11,y:8,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[-8,7],par:5,lesson:null,bounds:[-11,-2,10,9],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:2,w:3,h:1,type:"Stone",bit:0},{x:9,y:6,w:1,h:8,type:"Rubber",bit:0},{x:-4,y:5,w:4,h:1,type:"Stone",bit:0},{x:-10,y:7,w:4,h:1,type:"Goal",bit:0},{x:-11,y:8,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[-8,5],par:5,lesson:null,bounds:[-11,-2,8,9],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:3,w:3,h:1,type:"Stone",bit:0},{x:7,y:7,w:1,h:9,type:"Rubber",bit:0},{x:-4,y:5,w:4,h:1,type:"Stone",bit:0},{x:-10,y:5,w:4,h:1,type:"Goal",bit:0},{x:-11,y:9,w:1,h:7,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[-8,6],par:5,lesson:null,bounds:[-11,-2,9,9],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:3,w:3,h:1,type:"Stone",bit:0},{x:8,y:7,w:1,h:9,type:"Rubber",bit:0},{x:-4,y:5,w:4,h:1,type:"Stone",bit:0},{x:-10,y:6,w:4,h:1,type:"Goal",bit:0},{x:-11,y:9,w:1,h:7,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[-8,7],par:5,lesson:null,bounds:[-11,-2,10,9],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:3,w:3,h:1,type:"Stone",bit:0},{x:9,y:7,w:1,h:9,type:"Rubber",bit:0},{x:-4,y:5,w:4,h:1,type:"Stone",bit:0},{x:-10,y:7,w:4,h:1,type:"Goal",bit:0},{x:-11,y:9,w:1,h:7,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[-8,5],par:5,lesson:null,bounds:[-11,-2,8,10],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:4,w:3,h:1,type:"Stone",bit:0},{x:7,y:8,w:1,h:10,type:"Rubber",bit:0},{x:-4,y:5,w:4,h:1,type:"Stone",bit:0},{x:-10,y:5,w:4,h:1,type:"Goal",bit:0},{x:-11,y:10,w:1,h:8,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[-8,6],par:5,lesson:null,bounds:[-11,-2,9,10],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:4,w:3,h:1,type:"Stone",bit:0},{x:8,y:8,w:1,h:10,type:"Rubber",bit:0},{x:-4,y:5,w:4,h:1,type:"Stone",bit:0},{x:-10,y:6,w:4,h:1,type:"Goal",bit:0},{x:-11,y:10,w:1,h:8,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[-8,7],par:5,lesson:null,bounds:[-11,-2,10,10],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:4,w:3,h:1,type:"Stone",bit:0},{x:9,y:8,w:1,h:10,type:"Rubber",bit:0},{x:-4,y:5,w:4,h:1,type:"Stone",bit:0},{x:-10,y:7,w:4,h:1,type:"Goal",bit:0},{x:-11,y:10,w:1,h:8,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[-8,5],par:5,lesson:null,bounds:[-11,-2,8,11],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:2,w:3,h:1,type:"Stone",bit:0},{x:7,y:6,w:1,h:8,type:"Rubber",bit:0},{x:-4,y:5,w:4,h:1,type:"Stone",bit:0},{x:-10,y:5,w:4,h:1,type:"Goal",bit:0},{x:-11,y:11,w:1,h:9,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[-8,6],par:5,lesson:null,bounds:[-11,-2,9,11],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:2,w:3,h:1,type:"Stone",bit:0},{x:8,y:6,w:1,h:8,type:"Rubber",bit:0},{x:-4,y:5,w:4,h:1,type:"Stone",bit:0},{x:-10,y:6,w:4,h:1,type:"Goal",bit:0},{x:-11,y:11,w:1,h:9,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[-8,7],par:5,lesson:null,bounds:[-11,-2,10,11],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:2,w:3,h:1,type:"Stone",bit:0},{x:9,y:6,w:1,h:8,type:"Rubber",bit:0},{x:-4,y:5,w:4,h:1,type:"Stone",bit:0},{x:-10,y:7,w:4,h:1,type:"Goal",bit:0},{x:-11,y:11,w:1,h:9,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[-8,5],par:5,lesson:null,bounds:[-11,-2,8,12],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:3,w:3,h:1,type:"Stone",bit:0},{x:7,y:7,w:1,h:9,type:"Rubber",bit:0},{x:-4,y:5,w:4,h:1,type:"Stone",bit:0},{x:-10,y:5,w:4,h:1,type:"Goal",bit:0},{x:-11,y:12,w:1,h:10,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[-8,6],par:5,lesson:null,bounds:[-11,-2,9,12],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:3,w:3,h:1,type:"Stone",bit:0},{x:8,y:7,w:1,h:9,type:"Rubber",bit:0},{x:-4,y:5,w:4,h:1,type:"Stone",bit:0},{x:-10,y:6,w:4,h:1,type:"Goal",bit:0},{x:-11,y:12,w:1,h:10,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[-8,7],par:5,lesson:null,bounds:[-11,-2,10,12],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:3,w:3,h:1,type:"Stone",bit:0},{x:9,y:7,w:1,h:9,type:"Rubber",bit:0},{x:-4,y:5,w:4,h:1,type:"Stone",bit:0},{x:-10,y:7,w:4,h:1,type:"Goal",bit:0},{x:-11,y:12,w:1,h:10,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[-8,5],par:5,lesson:null,bounds:[-11,-2,8,13],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:4,w:3,h:1,type:"Stone",bit:0},{x:7,y:8,w:1,h:10,type:"Rubber",bit:0},{x:-4,y:5,w:4,h:1,type:"Stone",bit:0},{x:-10,y:5,w:4,h:1,type:"Goal",bit:0},{x:-11,y:13,w:1,h:11,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[-8,6],par:5,lesson:null,bounds:[-11,-2,9,13],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:4,w:3,h:1,type:"Stone",bit:0},{x:8,y:8,w:1,h:10,type:"Rubber",bit:0},{x:-4,y:5,w:4,h:1,type:"Stone",bit:0},{x:-10,y:6,w:4,h:1,type:"Goal",bit:0},{x:-11,y:13,w:1,h:11,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[-8,7],par:5,lesson:null,bounds:[-11,-2,10,13],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:4,w:3,h:1,type:"Stone",bit:0},{x:9,y:8,w:1,h:10,type:"Rubber",bit:0},{x:-4,y:5,w:4,h:1,type:"Stone",bit:0},{x:-10,y:7,w:4,h:1,type:"Goal",bit:0},{x:-11,y:13,w:1,h:11,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[-8,5],par:5,lesson:null,bounds:[-11,-2,8,14],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:2,w:3,h:1,type:"Stone",bit:0},{x:7,y:6,w:1,h:8,type:"Rubber",bit:0},{x:-4,y:5,w:4,h:1,type:"Stone",bit:0},{x:-10,y:5,w:4,h:1,type:"Goal",bit:0},{x:-11,y:14,w:1,h:12,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[-8,6],par:5,lesson:null,bounds:[-11,-2,9,14],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:2,w:3,h:1,type:"Stone",bit:0},{x:8,y:6,w:1,h:8,type:"Rubber",bit:0},{x:-4,y:5,w:4,h:1,type:"Stone",bit:0},{x:-10,y:6,w:4,h:1,type:"Goal",bit:0},{x:-11,y:14,w:1,h:12,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[-8,7],par:5,lesson:null,bounds:[-11,-2,10,14],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:2,w:3,h:1,type:"Stone",bit:0},{x:9,y:6,w:1,h:8,type:"Rubber",bit:0},{x:-4,y:5,w:4,h:1,type:"Stone",bit:0},{x:-10,y:7,w:4,h:1,type:"Goal",bit:0},{x:-11,y:14,w:1,h:12,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[-8,5],par:5,lesson:null,bounds:[-11,-2,8,15],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:3,w:3,h:1,type:"Stone",bit:0},{x:7,y:7,w:1,h:9,type:"Rubber",bit:0},{x:-4,y:5,w:4,h:1,type:"Stone",bit:0},{x:-10,y:5,w:4,h:1,type:"Goal",bit:0},{x:-11,y:15,w:1,h:13,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[-8,6],par:5,lesson:null,bounds:[-11,-2,9,15],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:5,y:3,w:3,h:1,type:"Stone",bit:0},{x:8,y:7,w:1,h:9,type:"Rubber",bit:0},{x:-4,y:5,w:4,h:1,type:"Stone",bit:0},{x:-10,y:6,w:4,h:1,type:"Goal",bit:0},{x:-11,y:15,w:1,h:13,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[-8,7],par:5,lesson:null,bounds:[-11,-2,10,15],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:6,y:3,w:3,h:1,type:"Stone",bit:0},{x:9,y:7,w:1,h:9,type:"Rubber",bit:0},{x:-4,y:5,w:4,h:1,type:"Stone",bit:0},{x:-10,y:7,w:4,h:1,type:"Goal",bit:0},{x:-11,y:15,w:1,h:13,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[-8,5],par:5,lesson:null,bounds:[-11,-2,8,16],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:4,w:3,h:1,type:"Stone",bit:0},{x:7,y:8,w:1,h:10,type:"Rubber",bit:0},{x:-4,y:5,w:4,h:1,type:"Stone",bit:0},{x:-10,y:5,w:4,h:1,type:"Goal",bit:0},{x:-11,y:16,w:1,h:14,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[15,0],par:4,lesson:"Cross the laser while rising",bounds:[-2,-1,17,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:6,w:1,h:6,type:"Laser",bit:0},{x:6,y:0,w:4,h:1,type:"Stone",bit:0},{x:13,y:0,w:4,h:1,type:"Goal",bit:0}]},{start:[0,.48],exit:[0,0],finish:[17,1],par:5,lesson:null,bounds:[-2,-2,20,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:6,w:1,h:6,type:"Laser",bit:0},{x:7,y:0,w:4,h:1,type:"Stone",bit:0},{x:14,y:5,w:1,h:6,type:"Glass",bit:1},{x:15,y:1,w:4,h:1,type:"Goal",bit:0},{x:19,y:4,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[16.5,0],par:4,lesson:null,bounds:[-2,-2,19,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:6,w:1,h:6,type:"Laser",bit:0},{x:8,y:0,w:4,h:1,type:"Stone",bit:0},{x:13,y:0,w:1,h:1,type:"Spikes",bit:0},{x:15,y:0,w:3,h:1,type:"Goal",bit:0},{x:18,y:4,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[16,2],par:4,lesson:null,bounds:[-2,-1,19,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:6,w:1,h:6,type:"Laser",bit:0},{x:6,y:1,w:4,h:1,type:"Stone",bit:0},{x:12,y:7,w:2,h:2,type:"Stone",bit:0},{x:14,y:2,w:4,h:1,type:"Goal",bit:0},{x:18,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[15.5,1],par:4,lesson:null,bounds:[-2,-1,18,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:6,w:1,h:6,type:"Laser",bit:0},{x:7,y:1,w:4,h:1,type:"Stone",bit:0},{x:14,y:1,w:3,h:1,type:"Goal",bit:0},{x:17,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25,2],par:6,lesson:null,bounds:[-2,-1,28,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:6,w:1,h:6,type:"Laser",bit:0},{x:8,y:1,w:4,h:1,type:"Stone",bit:0},{x:15,y:6,w:1,h:6,type:"Glass",bit:1},{x:16,y:1,w:4,h:1,type:"Stone",bit:0},{x:23,y:2,w:4,h:1,type:"Goal",bit:0},{x:27,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[21.5,2],par:5,lesson:null,bounds:[-2,-1,24,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:6,w:1,h:6,type:"Laser",bit:0},{x:6,y:2,w:4,h:1,type:"Stone",bit:0},{x:11,y:2,w:1,h:1,type:"Spikes",bit:0},{x:13,y:2,w:4,h:1,type:"Stone",bit:0},{x:20,y:2,w:3,h:1,type:"Goal",bit:0},{x:23,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24,3],par:5,lesson:null,bounds:[-2,-1,27,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:6,w:1,h:6,type:"Laser",bit:0},{x:7,y:2,w:4,h:1,type:"Stone",bit:0},{x:13,y:8,w:2,h:2,type:"Stone",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:22,y:3,w:4,h:1,type:"Goal",bit:0},{x:26,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23.5,2],par:5,lesson:null,bounds:[-2,-1,26,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:6,w:1,h:6,type:"Laser",bit:0},{x:8,y:2,w:4,h:1,type:"Stone",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:22,y:2,w:3,h:1,type:"Goal",bit:0},{x:25,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23,2],par:6,lesson:null,bounds:[-2,-1,26,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:6,w:1,h:6,type:"Laser",bit:0},{x:6,y:0,w:4,h:1,type:"Stone",bit:0},{x:13,y:6,w:1,h:6,type:"Glass",bit:1},{x:14,y:1,w:4,h:1,type:"Stone",bit:0},{x:21,y:2,w:4,h:1,type:"Goal",bit:0},{x:25,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23.5,1],par:5,lesson:null,bounds:[-2,-1,26,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:6,w:1,h:6,type:"Laser",bit:0},{x:7,y:0,w:4,h:1,type:"Stone",bit:0},{x:12,y:1,w:1,h:1,type:"Spikes",bit:0},{x:14,y:1,w:4,h:1,type:"Stone",bit:0},{x:18,y:0,w:4,h:1,type:"Spikes",bit:0},{x:22,y:1,w:3,h:1,type:"Goal",bit:0},{x:25,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[26,2],par:5,lesson:null,bounds:[-2,-1,29,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:6,w:1,h:6,type:"Laser",bit:0},{x:8,y:0,w:4,h:1,type:"Stone",bit:0},{x:14,y:7,w:2,h:2,type:"Stone",bit:0},{x:16,y:1,w:4,h:1,type:"Stone",bit:0},{x:20,y:0,w:4,h:1,type:"Spikes",bit:0},{x:24,y:2,w:4,h:1,type:"Goal",bit:0},{x:28,y:5,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[22.5,2],par:5,lesson:null,bounds:[-2,-1,25,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:6,w:1,h:6,type:"Laser",bit:0},{x:6,y:1,w:4,h:1,type:"Stone",bit:0},{x:13,y:2,w:4,h:1,type:"Stone",bit:0},{x:17,y:1,w:4,h:1,type:"Spikes",bit:0},{x:21,y:2,w:3,h:1,type:"Goal",bit:0},{x:24,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25,3],par:6,lesson:null,bounds:[-2,-1,28,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:6,w:1,h:6,type:"Laser",bit:0},{x:7,y:1,w:4,h:1,type:"Stone",bit:0},{x:14,y:7,w:1,h:6,type:"Glass",bit:1},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:1,w:4,h:1,type:"Spikes",bit:0},{x:23,y:3,w:4,h:1,type:"Goal",bit:0},{x:27,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24.5,2],par:5,lesson:null,bounds:[-2,-1,27,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:6,w:1,h:6,type:"Laser",bit:0},{x:8,y:1,w:4,h:1,type:"Stone",bit:0},{x:13,y:2,w:1,h:1,type:"Spikes",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:1,w:4,h:1,type:"Spikes",bit:0},{x:23,y:2,w:3,h:1,type:"Goal",bit:0},{x:26,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25,4],par:5,lesson:null,bounds:[-2,-1,28,9],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:6,w:1,h:6,type:"Laser",bit:0},{x:6,y:2,w:4,h:1,type:"Stone",bit:0},{x:12,y:9,w:2,h:2,type:"Stone",bit:0},{x:14,y:3,w:4,h:1,type:"Stone",bit:0},{x:18,y:2,w:5,h:1,type:"Saw",bit:0},{x:23,y:4,w:4,h:1,type:"Goal",bit:0},{x:27,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24.5,3],par:5,lesson:null,bounds:[-2,-1,27,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:6,w:1,h:6,type:"Laser",bit:0},{x:7,y:2,w:4,h:1,type:"Stone",bit:0},{x:14,y:3,w:4,h:1,type:"Stone",bit:0},{x:18,y:2,w:5,h:1,type:"Saw",bit:0},{x:23,y:3,w:3,h:1,type:"Goal",bit:0},{x:26,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[27,4],par:6,lesson:null,bounds:[-2,-1,30,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:6,w:1,h:6,type:"Laser",bit:0},{x:8,y:2,w:4,h:1,type:"Stone",bit:0},{x:15,y:8,w:1,h:6,type:"Glass",bit:1},{x:16,y:3,w:4,h:1,type:"Stone",bit:0},{x:20,y:2,w:5,h:1,type:"Saw",bit:0},{x:25,y:4,w:4,h:1,type:"Goal",bit:0},{x:29,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[23.5,2],par:5,lesson:null,bounds:[-2,-1,26,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:6,w:1,h:6,type:"Laser",bit:0},{x:6,y:0,w:4,h:1,type:"Stone",bit:0},{x:11,y:2,w:1,h:1,type:"Spikes",bit:0},{x:13,y:2,w:4,h:1,type:"Stone",bit:0},{x:17,y:1,w:5,h:1,type:"Saw",bit:0},{x:22,y:2,w:3,h:1,type:"Goal",bit:0},{x:25,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[26,3],par:5,lesson:null,bounds:[-2,-1,29,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:6,w:1,h:6,type:"Laser",bit:0},{x:7,y:0,w:4,h:1,type:"Stone",bit:0},{x:13,y:8,w:2,h:2,type:"Stone",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:1,w:5,h:1,type:"Saw",bit:0},{x:24,y:3,w:4,h:1,type:"Goal",bit:0},{x:28,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[26.5,2],par:6,lesson:null,bounds:[-2,-1,29,6],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:6,w:1,h:6,type:"Laser",bit:0},{x:8,y:0,w:4,h:1,type:"Stone",bit:0},{x:15,y:2,w:4,h:1,type:"Stone",bit:0},{x:19,y:1,w:6,h:1,type:"Saw",bit:0},{x:24,y:5,w:1,h:5,type:"Glass",bit:1},{x:25,y:2,w:3,h:1,type:"Goal",bit:0},{x:28,y:6,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[26,4],par:7,lesson:null,bounds:[-2,-1,29,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:6,w:1,h:6,type:"Laser",bit:0},{x:6,y:1,w:4,h:1,type:"Stone",bit:0},{x:13,y:8,w:1,h:6,type:"Glass",bit:1},{x:14,y:3,w:4,h:1,type:"Stone",bit:0},{x:18,y:2,w:6,h:1,type:"Saw",bit:0},{x:23,y:6,w:1,h:5,type:"Glass",bit:2},{x:24,y:4,w:4,h:1,type:"Goal",bit:0},{x:28,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[25.5,3],par:6,lesson:null,bounds:[-2,-1,28,7],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:6,w:1,h:6,type:"Laser",bit:0},{x:7,y:1,w:4,h:1,type:"Stone",bit:0},{x:12,y:3,w:1,h:1,type:"Spikes",bit:0},{x:14,y:3,w:4,h:1,type:"Stone",bit:0},{x:18,y:2,w:6,h:1,type:"Saw",bit:0},{x:23,y:6,w:1,h:5,type:"Glass",bit:1},{x:24,y:3,w:3,h:1,type:"Goal",bit:0},{x:27,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[28,4],par:6,lesson:null,bounds:[-2,-1,31,9],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:4,y:6,w:1,h:6,type:"Laser",bit:0},{x:8,y:1,w:4,h:1,type:"Stone",bit:0},{x:14,y:9,w:2,h:2,type:"Stone",bit:0},{x:16,y:3,w:4,h:1,type:"Stone",bit:0},{x:20,y:2,w:6,h:1,type:"Saw",bit:0},{x:25,y:6,w:1,h:5,type:"Glass",bit:1},{x:26,y:4,w:4,h:1,type:"Goal",bit:0},{x:30,y:7,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[24.5,4],par:6,lesson:null,bounds:[-2,-1,27,8],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:6,w:1,h:6,type:"Laser",bit:0},{x:6,y:2,w:4,h:1,type:"Stone",bit:0},{x:13,y:4,w:4,h:1,type:"Stone",bit:0},{x:17,y:3,w:6,h:1,type:"Saw",bit:0},{x:22,y:7,w:1,h:5,type:"Glass",bit:1},{x:23,y:4,w:3,h:1,type:"Goal",bit:0},{x:26,y:8,w:1,h:6,type:"Stone",bit:0}]},{start:[0,.48],exit:[0,0],finish:[15,0],par:4,lesson:"Vortices twist your flight",bounds:[-2,-1,17,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:2,y:5,w:3,h:6,type:"Vortex",bit:0},{x:6,y:0,w:4,h:1,type:"Stone",bit:0},{x:13,y:0,w:4,h:1,type:"Goal",bit:0}]},{start:[0,.48],exit:[0,0],finish:[17,1],par:5,lesson:null,bounds:[-2,-2,20,5],tiles:[{x:-2,y:0,w:4,h:1,type:"Stone",bit:0},{x:3,y:5,w:3,h:6,type:"Vortex",bit:0},{x:7,y:0,w:4,h:1,type:"Stone",bit:0},{x:14,y:5,w:1,h:6,type:"Glass",bit:1},{x:15,y:1,w:4,h:1,type:"Goal",bit:0},{x:19,y:4,w:1,h:6,type:"Stone",bit:0}]}];async function N1(i,t){let e=document.querySelector("#ui"),n=document.querySelector("canvas"),s=i?.platform.language||navigator.language||"en";document.documentElement.lang=s;let r=N=>N.toLocaleString(s),o=s.startsWith("ru"),a=(N,M)=>o?M:N,h=a("Play","\u0418\u0433\u0440\u0430\u0442\u044C"),l=a("Level","\u0423\u0440\u043E\u0432\u0435\u043D\u044C"),u=a("Daily","\u0414\u0435\u043D\u044C"),p=()=>{let N=new Date;return Math.floor(Date.UTC(N.getFullYear(),N.getMonth(),N.getDate())/864e5)},d=Mh(n),f="cube_hop_2",m={medals:[],num:1,coins:0,hat:0,hats:[0],color:0,name:"Sky Hopper",streak:1,sound:!0,music:!0,haptics:!0,reminders:!0};try{let[N]=await i.storage.get([f]);N&&Object.assign(m,typeof N=="string"?JSON.parse(N):N)}catch{console.warn("No save available for this session")}let g=Promise.resolve();function y(){let N=JSON.stringify(m);i&&(g=g.then(()=>i.storage.set([f],[N])).catch(()=>Gt("Could not save progress")))}m.visit!==p()&&(m.streak=m.visit===p()-1?m.streak+1:1,m.visit=p(),y()),t(65),await Promise.allSettled([document.fonts.load("20px Hop"),...["Breeze.png","Title.png","Icons/face.png","Icons/gift.png","Icons/gear.png","Icons/star.png"].map(N=>{let M=new Image;return M.src=N,M.decode()})]);let c="home",E="home",T=m.num,_,A,R,P,B,S,w=0,I,k,X,Z,$,F=0,K=0,L=0,et=0,it=!1,mt=!1,Ct=i?.platform.isAudioEnabled!==!1,Nt,Xt=0,Tt=()=>mt||it||document.hidden;function W(){Nt&&(Tt()||!Ct?Nt.suspend().catch(()=>{}):Nt.resume().catch(()=>{}))}function H(N,M=.15,Y=.065,tt=!1){if(!Nt||Tt()||!Ct||!(tt?m.music:m.sound))return;let st=Nt.createOscillator(),j=Nt.createGain(),Q=Nt.currentTime;st.type="sine",st.frequency.value=N,tt||st.frequency.exponentialRampToValueAtTime(N*.56,Q+M),j.gain.setValueAtTime(Y,Q),j.gain.exponentialRampToValueAtTime(1e-4,Q+M),st.connect(j).connect(Nt.destination),st.start(),st.stop(Q+M)}let ot=Th(i,N=>{it=N,W(),e.inert=N});i?.platform.on(i.EVENT_NAME.AUDIO_STATE_CHANGED,N=>{Ct=N,W()}),i?.platform.on(i.EVENT_NAME.PAUSE_STATE_CHANGED,N=>{mt=N,gt(),W()}),document.addEventListener("visibilitychange",()=>{gt(),W()}),document.addEventListener("pointerdown",()=>{!Nt&&window.AudioContext&&(Nt=new AudioContext),W()},!0);let lt=(N,M="")=>'<img draggable="false" class="'+M+'" src="Icons/'+N+'.png" alt="">',ht=(N,M,Y="")=>'<button class="'+Y+'" data-action="'+N+'" aria-label="'+N+'">'+M+"</button>",Ft=(N,M=N)=>ht(M,lt(N,"ink"),"circle"),se=(...N)=>'<div class="row">'+N.join("")+"</div>",C=(N,M)=>ht(N,lt("play")+M,"primary"),Yt=N=>'<div class="stars">'+[0,1,2].map(M=>lt(M<N?"star":"empty",M<N?"":"empty")).join("")+"</div>",Dt=()=>m.medals.reduce((N,M)=>N+(M||0),0),Et=()=>{let N=0;for(;m.medals[N];)N++;return Math.min(N+1,Ne.length)},dt=N=>N&&m.reminders?"badge":"";function Gt(N){document.querySelector("#toast")?.remove();let M=document.createElement("div");M.id="toast",M.className="center dark tag",M.textContent=N,e.append(M),setTimeout(()=>M.remove(),2200)}function bt(){E=c="home",T=m.num,$=!1,_=A=null,gt(),d.load(null,m,1),e.innerHTML='<div class="top">'+Ft("map")+ht("gift",lt("gift"),"circle "+dt(m.gift!==p()))+ht("streak",lt("flame")+m.streak)+ht("coins",lt("coin")+r(m.coins))+Ft("gear")+'</div><img src="Title.png" class="title center" alt="Cube Hop"><div class="tag center stats">'+lt("star")+Dt()+" / "+Ne.length*3+"<i></i>"+lt("check")+m.medals.filter(Boolean).length+'</div><div id="level" class="dark tag center">'+l.toUpperCase()+" "+T+'</div><button id="play" class="primary center" data-action="play">'+lt("play")+h+'</button><div class="nav">'+ht("closet",lt("face")+a("Wardrobe","\u041D\u0430\u0440\u044F\u0434\u044B"))+ht("discover",lt("compass")+a("Discover","\u041E\u0431\u0437\u043E\u0440"))+ht("daily",lt("crown")+u,dt(m.daily!==p()))+"</div>"+Array.from({length:10},(N,M)=>'<img class="glint" src="Icons/spark.png" style="left:'+(48+(M%2?1:-1)*(33+Math.sin(M)*9))+"%;top:"+(35+M*2)+"%;animation-delay:-"+M*.7+'s">').join("")}function Pt(N,M,Y){gt(),c=N,e.innerHTML='<div class="shade"><section class="sheet">'+ht("close",lt("close","ink"),"circle x")+"<h1>"+M+"</h1>"+Y+"</section></div>"}function ee(N,M=!1){T=N,$=M,_=Ne[N-1],I=_.par,A=_h(_),w=0,K=et=L=0,R=!0,Z=!1,X=0,d.load(_,m,T),E="run",v()}function re(){return w+" "+a(w===1?"SHOT":"SHOTS","\u0425\u041E\u0414\u042B")+" / "+a("PAR","\u0426\u0415\u041B\u042C")+" "+I}function v(){c="play",k=He(3-Math.max(0,w-I),1,3);let N=_.lesson&&o&&T===1?"\u0421\u0442\u0440\u0435\u043B\u044F\u0439 \u0432\u043D\u0438\u0437-\u0432\u043B\u0435\u0432\u043E, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u044B\u0433\u043D\u0443\u0442\u044C \u0432\u043F\u0440\u0430\u0432\u043E":_.lesson;e.innerHTML='<div class="top"><div class="tag" id="stars">'+Yt(k)+'</div><div class="dark tag">'+($?u:l+" "+T)+"</div>"+Ft("retry")+Ft("pause")+'</div><div id="counter" class="tag center">'+re()+'</div><div id="lesson" class="dark tag center" '+(!N||w>0?"hidden":"")+">"+(N||"")+'</div><img id="direction" src="Icons/play.png" hidden>'}function x(){L=1.05;let N=$?m.daily===p()?m.dailyStars:0:m.medals[T-1]||0;X=$?N?0:250:N?20*Math.max(0,k-N):40+20*k,$?(m.daily=p(),m.dailyStars=Math.max(N,k)):(m.medals[T-1]=Math.max(N,k),m.num=Math.min(Ne.length,T+1)),m.coins+=X,y(),d.burst(A.x,A.y,58),H(920,.5),m.haptics&&navigator.vibrate?.(30)}function O(){Pt("result",k===3?a("Perfect!","\u041E\u0442\u043B\u0438\u0447\u043D\u043E!"):a("Level clear!","\u041F\u043E\u0431\u0435\u0434\u0430!"),Yt(k)+"<p>"+re()+'</p><div class="tag">'+lt("coin")+" +"+X+"</div>"+(X&&!Z&&ot.available?ht("reward",a("Watch ad for 2\xD7","\u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u0437\u0430 2\xD7"),"primary gold"):"")+C("continue",$||T===Ne.length?a("Home","\u0414\u043E\u043C\u043E\u0439"):a("Next level","\u0414\u0430\u043B\u044C\u0448\u0435"))+se(ht("retry",lt("retry","ink")),ht("home",lt("home","ink"))))}function J(){let N=()=>$||T===Ne.length?bt():ee(T+1);!$&&T>=5&&T<Ne.length&&!Z?ot.next(N):N()}function nt(N=!1){let M=N?C("resume",a("Resume","\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C"))+se(ht("retry",lt("retry","ink")),ht("home",lt("home","ink"))):ht("name",lt("face")+'<span id="username"></span>'+lt("edit","ink"));for(let[Y,tt,st]of[["sound",a("Sound","\u0417\u0432\u0443\u043A"),"sound"],["music",a("Music","\u041C\u0443\u0437\u044B\u043A\u0430"),"music"],["haptics",a("Haptics","\u0412\u0438\u0431\u0440\u0430\u0446\u0438\u044F"),"haptic"],["reminders",a("Reminders","\u041D\u0430\u043F\u043E\u043C\u0438\u043D\u0430\u043D\u0438\u044F"),"bell"]])N&&Y==="reminders"||Y==="haptics"&&!navigator.vibrate||(M+='<button class="toggle" aria-pressed="'+m[Y]+'" data-action="toggle-'+Y+'">'+lt(st,"ink")+tt+"<span></span></button>");N||(M+=ht("help",a("How to play","\u041A\u0430\u043A \u0438\u0433\u0440\u0430\u0442\u044C")+lt("arrow","ink"))),Pt(N?"pause":"settings",N?a("Paused","\u041F\u0430\u0443\u0437\u0430"):a("Settings","\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438"),M),N||(document.querySelector("#username").textContent=m.name)}function q(){Pt("wardrobe",a("Wardrobe","\u041D\u0430\u0440\u044F\u0434\u044B"),'<div class="tag">'+lt("coin")+r(m.coins)+'</div><div class="grid icon-grid">'+Ra.map((N,M)=>ht("color-"+M,'<span class="cube" style="background:'+N+'"></span>',m.color===M?"chosen":"")).join("")+"</div><p>"+a("Accessories","\u0410\u043A\u0441\u0435\u0441\u0441\u0443\u0430\u0440\u044B")+'</p><div class="grid icon-grid">'+["sprout","hat","crown","ears"].map((N,M)=>ht("hat-"+M,lt(N)+(m.hats.includes(M)?m.hat===M?"On":"Wear":300*M),m.hat===M?"chosen":"")).join("")+"</div>")}function vt(){let N=Math.ceil(Ne.length/15),M="";for(let Y=F*15+1;Y<=Math.min(F*15+15,Ne.length);Y++)M+=ht("stage-"+Y,Y<=Et()?Y+Yt(m.medals[Y-1]||0):lt("lock","ink")+"<small>"+Y+"</small>",Y===m.num?"chosen":"");Pt("levels",a("Levels","\u0423\u0440\u043E\u0432\u043D\u0438"),"<p>"+Dt()+" / "+3*Ne.length+' \u2605</p><div class="grid">'+M+"</div>"+se(ht("prev","\u2039"),'<span style="font-size:5cqw">'+(F+1)+" / "+N+"</span>",ht("more","\u203A")))}function ct(){let N=100+Math.min(m.streak-1,6)*25;Pt("gift",a("Daily gift","\u041F\u043E\u0434\u0430\u0440\u043E\u043A"),lt("gift","big")+"<p>"+m.streak+" days in a row</p>"+(m.gift===p()?"<p>Next gift tomorrow!</p>":C("claim","Claim "+N+" coins")))}function xt(N){if(Tt())return;H(650);let[M,Y]=N.split("-"),tt=Number(Y);switch(M){case"play":ee(m.num);break;case"retry":ee(T,$);break;case"home":bt();break;case"pause":nt(!0);break;case"resume":v();break;case"gear":nt();break;case"close":c==="pause"?v():["name","help"].includes(c)?nt():bt();break;case"continue":J();break;case"reward":if(c!=="result"||Z)return;ot.reward(()=>{Z||(m.coins+=X,X*=2,Z=!0,y())},st=>{O(),st||Gt("Reward unavailable. Base coins kept.")});break;case"help":Pt("help",a("How to hop","\u041A\u0430\u043A \u0438\u0433\u0440\u0430\u0442\u044C"),"<p>Tap to shoot. Recoil pushes you the opposite way.</p><p>Hold to see the path. Drag farther for more power.</p><p>Hit gold walls with a ball. Reach the flag in as few shots as possible.</p><p>Esc pauses. R restarts.</p>");break;case"name":Pt("name",a("Player name","\u0418\u043C\u044F"),'<input maxlength="16" id="player" aria-label="Player name">'+ht("rename","Save","primary")),document.querySelector("input").value=m.name;break;case"rename":m.name=document.querySelector("input").value.trim()||m.name,y(),nt();break;case"toggle":m[Y]=!m[Y],y(),nt(c==="pause");break;case"gift":case"streak":case"coins":ct();break;case"claim":m.gift!==p()&&(m.coins+=100+25*Math.min(m.streak-1,6),m.gift=p(),y()),bt();break;case"daily":Pt("daily",a("Daily hop","\u041F\u0440\u044B\u0436\u043E\u043A \u0434\u043D\u044F"),lt("crown","big")+(m.daily===p()?Yt(m.dailyStars):"<p>Win 250 coins</p>")+C("challenge",h));break;case"challenge":ee(12+(p()-18262)*37%(Ne.length-11),!0);break;case"map":F=Math.floor((m.num-1)/15),vt();break;case"prev":F=Math.max(F-1,0),vt();break;case"more":F=Math.min(F+1,Math.floor((Ne.length-1)/15)),vt();break;case"stage":tt<=Et()?ee(tt):Gt("Complete level "+(tt-1)+" first");break;case"discover":Pt("discover","Discover",lt("compass","big")+ht("stage-1","First flight")+ht("stage-6","Glass gates")+ht("stage-10","Spike valley")+ht("stage-20","Spring garden")+ht("stage-50","Saw canyon")+ht("map","All levels","primary"));break;case"closet":q();break;case"color":m.color=tt,y(),q();break;case"hat":if(!m.hats.includes(tt)){if(m.coins<300*tt){Gt("Earn "+(300*tt-m.coins)+" more coins");return}m.hats.push(tt),m.coins-=300*tt}m.hat=tt,y(),q();break;case"undo":A.dead&&R&&(R=!1,A=P,et=K=0,w--,v(),H(530));break}}e.onclick=N=>{let M=N.target.closest("button");M&&xt(M.dataset.action)};function gt(){S=null,B=null,d.preview(A,null)}function rt(N){if(S?.id!==N.pointerId)return;let M=S.x-N.clientX,Y=N.clientY-S.y,tt=Math.min(n.clientWidth/720,n.clientHeight/1240),st=Math.hypot(M,Y),j;if(st<17*tt){let[Q,St]=d.point(N.clientX,N.clientY);M=A.x-Q,Y=A.y-St,st=Math.hypot(M,Y),j=Math.min(ms,8+st*1.36)}else j=Math.min(ms,st*ms/(164*tt));B=st>.01?[M*j/st,Y*j/st]:null,d.preview(A,B)}n.onpointerdown=N=>{if(N.button===2){gt();return}N.button!==0||S||Tt()||c!=="play"||!ro(A)||(n.setPointerCapture(N.pointerId),S={x:N.clientX,y:N.clientY,id:N.pointerId},rt(N))},n.onpointermove=rt,n.onpointercancel=gt,n.oncontextmenu=N=>N.preventDefault(),n.onpointerup=N=>{S?.id===N.pointerId&&(rt(N),B&&(P={...A},w++,oo(A,...B),v(),H(380,.28),d.burst(A.x,A.y,4)),gt())},window.addEventListener("keydown",N=>{N.repeat||Tt()||N.target.tagName==="INPUT"||N.target.tagName==="BUTTON"&&N.key==="Enter"||(N.key==="Escape"&&xt(c==="play"?"pause":"close"),N.key.toLowerCase()==="r"&&["play","pause"].includes(c)&&xt("retry"),(N.key==="Enter"||N.code==="Space")&&(c==="home"?xt("play"):c==="result"?xt("continue"):c==="pause"?xt("resume"):c==="play"&&A.dead&&xt("undo")))});function ft(N){if(A.dead){(et-=N)<=0&&ee(T,$);return}if(A.win){(L-=N)<=0&&O();return}for(K+=N;K>=Ve&&!ro(A)&&!A.dead&&!A.win;){K-=Ve;let Y=A.bits,tt=ao(A,_);if(A.bits!==Y){let st=_.tiles.find(j=>j.bit===(Y^A.bits));for(let j=0;j<Math.max(st.w,st.h);j++)d.burst(st.x+.5+j*(st.w>1),st.y-.5-j*(st.h>1),6);H(1350,.32)}tt==="win"&&x(),(tt==="ground"||tt==="wall")&&H(197),(tt==="warp"||tt==="spring")&&H(720,.29),A.dead&&(et=R?2.6:.8,H(190,.6),R&&e.insertAdjacentHTML("beforeend",'<button class="center primary" id="undo" data-action="undo">'+lt("rewind")+" Rewind</button>"))}A.rest&&(K=0,A.a+=(Math.round(A.a/90)*90-A.a)*(1-Math.exp(-20*N)));let M=document.querySelector("#direction");if(M){let[Y,tt]=d.target(),st=He(Y,6,94),j=He(tt,16,84);M.hidden=Math.hypot(st-Y,j-tt)<4,M.style.cssText="left:"+st+"%;top:"+j+"%;rotate:"+Math.atan2(tt-j,Y-st)+"rad"}}let Rt=performance.now(),Mt=0;function ut(N){let M=He((N-Rt)/1e3,0,.06);Rt=N,Tt()||(c==="play"&&ft(M),(Xt-=M)<0&&(Xt=.41,H([262,330,392,523,440,330,294,392,262,330,494,440,392,330,294,196][Mt++%16],.76,.025,!0)),d.draw(A,c==="home"||c==="play"?M:0,!!S)),requestAnimationFrame(ut)}bt(),d.draw(null,0,!1),ut(performance.now()),i||Gt("Offline session. Saving unavailable.")}export{N1 as play};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
