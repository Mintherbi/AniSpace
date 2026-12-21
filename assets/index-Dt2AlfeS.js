(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},t={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},n=1e3,r=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,T=1022,E=1023,D=1026,O=1027,k=1028,A=1029,j=1030,ee=1031,M=1033,N=33776,te=33777,P=33778,ne=33779,F=35840,re=35841,ie=35842,ae=35843,I=36196,oe=37492,L=37496,se=37488,ce=37489,le=37490,ue=37491,de=37808,fe=37809,pe=37810,me=37811,he=37812,ge=37813,_e=37814,et=37815,tt=37816,nt=37817,rt=37818,it=37819,at=37820,ot=37821,st=36492,ct=36494,lt=36495,ut=36283,dt=36284,ft=36285,pt=36286,R=2300,mt=2301,ht=2302,gt=2303,z=2400,_t=2401,B=2402,V=3200,en=`srgb`,tn=`srgb-linear`,nn=`linear`,rn=`srgb`,an=7680,on=35044,sn=2e3;function cn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ln(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function un(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function dn(){let e=un(`canvas`);return e.style.display=`block`,e}var fn={};function pn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function mn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=mn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=mn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function hn(...e){let t=e.join(` `);t in fn||(fn[t]=!0,H(...e))}function gn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var _n={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},er=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nr=1234567,rr=Math.PI/180,ir=180/Math.PI;function ar(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(tr[e&255]+tr[e>>8&255]+tr[e>>16&255]+tr[e>>24&255]+`-`+tr[t&255]+tr[t>>8&255]+`-`+tr[t>>16&15|64]+tr[t>>24&255]+`-`+tr[n&63|128]+tr[n>>8&255]+`-`+tr[n>>16&255]+tr[n>>24&255]+tr[r&255]+tr[r>>8&255]+tr[r>>16&255]+tr[r>>24&255]).toLowerCase()}function W(e,t,n){return Math.max(t,Math.min(n,e))}function or(e,t){return(e%t+t)%t}function sr(e,t,n){return(1-n)*e+n*t}function cr(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function lr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ur(e,t){if(t.constructor===Float32Array)return e;let n=lr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function dr(e,t){if(t.constructor===Float32Array)return e;let n=lr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var fr={DEG2RAD:rr,RAD2DEG:ir,generateUUID:ar,clamp:W,euclideanModulo:or,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:sr,damp:function(e,t,n,r){return sr(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(or(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(nr=e);let t=nr+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*rr},radToDeg:function(e){return e*ir},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:cr,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:H(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:dr,denormalize:ur},G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(W(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mr.copy(this).projectOnVector(e),this.sub(mr)}reflect(e){return this.sub(mr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mr=new K,hr=new pr,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return hn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(gr.makeScale(e,t)),this}rotate(e){return hn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(gr.makeRotation(-e)),this}translate(e,t){return hn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(gr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gr=new q,_r=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ei=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),J=function(){let e={enabled:!0,workingColorSpace:tn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ti(e.r),e.g=ti(e.g),e.b=ti(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ni(e.r),e.g=ni(e.g),e.b=ni(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?nn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[tn]:{primaries:t,whitePoint:r,transfer:nn,toXYZ:_r,fromXYZ:ei,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:r,transfer:rn,toXYZ:_r,fromXYZ:ei,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),e}();function ti(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ni(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ri,ii=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ri===void 0&&(ri=un(`canvas`)),ri.width=e.width,ri.height=e.height;let t=ri.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ri}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=un(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ti(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ti(t[e]/255)*255):t[e]=ti(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ai=0,oi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ai++}),this.uuid=ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(si(r[t].image)):e.push(si(r[t]))}else e=si(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function si(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ii.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var ci=0,li=new K,ui=class e extends er{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=r,a=r,o=c,s=u,l=E,f=d,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ci++}),this.uuid=ar(),this.name=``,this.source=new oi(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=l,this.internalFormat=null,this.type=f,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(li).x}get height(){return this.source.getSize(li).y}get depth(){return this.source.getSize(li).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case n:e.x-=Math.floor(e.x);break;case r:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case n:e.y-=Math.floor(e.y);break;case r:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ui.DEFAULT_IMAGE=null,ui.DEFAULT_MAPPING=300,ui.DEFAULT_ANISOTROPY=1;var di=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this.w=W(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this.w=W(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fi=class extends er{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new di(0,0,e,t),this.scissorTest=!1,this.viewport=new di(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ui({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new oi(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},pi=class extends fi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mi=class extends ui{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},hi=class extends ui{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},gi=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/_i.setFromMatrixColumn(e,0).length(),i=1/_i.setFromMatrixColumn(e,1).length(),a=1/_i.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ta,e,na)}lookAt(e,t,n){let r=this.elements;return aa.subVectors(e,t),aa.lengthSq()===0&&(aa.z=1),aa.normalize(),ra.crossVectors(n,aa),ra.lengthSq()===0&&(Math.abs(n.z)===1?aa.x+=1e-4:aa.z+=1e-4,aa.normalize(),ra.crossVectors(n,aa)),ra.normalize(),ia.crossVectors(aa,ra),r[0]=ra.x,r[4]=ia.x,r[8]=aa.x,r[1]=ra.y,r[5]=ia.y,r[9]=aa.y,r[2]=ra.z,r[6]=ia.z,r[10]=aa.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],te=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*ee+c*P,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*ee+f*P,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*ee+g*P,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*ee+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=_i.set(r[0],r[1],r[2]).length(),o=_i.set(r[4],r[5],r[6]).length(),s=_i.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ea.copy(this);let c=1/a,l=1/o,u=1/s;return ea.elements[0]*=c,ea.elements[1]*=c,ea.elements[2]*=c,ea.elements[4]*=l,ea.elements[5]*=l,ea.elements[6]*=l,ea.elements[8]*=u,ea.elements[9]*=u,ea.elements[10]*=u,t.setFromRotationMatrix(ea),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=sn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=sn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_i=new K,ea=new gi,ta=new K(0,0,0),na=new K(1,1,1),ra=new K,ia=new K,aa=new K,oa=new gi,sa=new pr,ca=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(W(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-W(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(W(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-W(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(W(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-W(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return oa.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oa,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sa.setFromEuler(this),this.setFromQuaternion(sa,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ca.DEFAULT_ORDER=`XYZ`;var la=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ua=0,da=new K,fa=new pr,pa=new gi,ma=new K,ha=new K,ga=new K,_a=new pr,eo=new K(1,0,0),to=new K(0,1,0),no=new K(0,0,1),ro={type:`added`},io={type:`removed`},ao={type:`childadded`,child:null},oo={type:`childremoved`,child:null},so=class e extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ua++}),this.uuid=ar(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new ca,r=new pr,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new gi},normalMatrix:{value:new q}}),this.matrix=new gi,this.matrixWorld=new gi,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fa.setFromAxisAngle(e,t),this.quaternion.multiply(fa),this}rotateOnWorldAxis(e,t){return fa.setFromAxisAngle(e,t),this.quaternion.premultiply(fa),this}rotateX(e){return this.rotateOnAxis(eo,e)}rotateY(e){return this.rotateOnAxis(to,e)}rotateZ(e){return this.rotateOnAxis(no,e)}translateOnAxis(e,t){return da.copy(e).applyQuaternion(this.quaternion),this.position.add(da.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eo,e)}translateY(e){return this.translateOnAxis(to,e)}translateZ(e){return this.translateOnAxis(no,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pa.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ma.copy(e):ma.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pa.lookAt(ha,ma,this.up):pa.lookAt(ma,ha,this.up),this.quaternion.setFromRotationMatrix(pa),r&&(pa.extractRotation(r.matrixWorld),fa.setFromRotationMatrix(pa),this.quaternion.premultiply(fa.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(U(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ro),ao.child=e,this.dispatchEvent(ao),ao.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(io),oo.child=e,this.dispatchEvent(oo),oo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pa.multiply(e.parent.matrixWorld)),e.applyMatrix4(pa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ro),ao.child=e,this.dispatchEvent(ao),ao.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,e,ga),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,_a,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};so.DEFAULT_UP=new K(0,1,0),so.DEFAULT_MATRIX_AUTO_UPDATE=!0,so.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var co=class extends so{constructor(){super(),this.isGroup=!0,this.type=`Group`}},lo={type:`move`},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new co,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new co,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new co,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new co;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fo={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},po={h:0,s:0,l:0},mo={h:0,s:0,l:0};function ho(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,J.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=J.workingColorSpace){return this.r=e,this.g=t,this.b=n,J.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=J.workingColorSpace){if(e=or(e,1),t=W(t,0,1),n=W(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ho(i,r,e+1/3),this.g=ho(i,r,e),this.b=ho(i,r,e-1/3)}return J.colorSpaceToWorking(this,r),this}setStyle(e,t=en){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=fo[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return J.workingToColorSpace(go.copy(this),e),Math.round(W(go.r*255,0,255))*65536+Math.round(W(go.g*255,0,255))*256+Math.round(W(go.b*255,0,255))}getHexString(e=en){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=J.workingColorSpace){J.workingToColorSpace(go.copy(this),t);let n=go.r,r=go.g,i=go.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=J.workingColorSpace){return J.workingToColorSpace(go.copy(this),t),e.r=go.r,e.g=go.g,e.b=go.b,e}getStyle(e=en){J.workingToColorSpace(go.copy(this),e);let t=go.r,n=go.g,r=go.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(po),this.setHSL(po.h+e,po.s+t,po.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(po),e.getHSL(mo);let n=sr(po.h,mo.h,t),r=sr(po.s,mo.s,t),i=sr(po.l,mo.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},go=new Y;Y.NAMES=fo;var _o=class extends so{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ca,this.environmentIntensity=1,this.environmentRotation=new ca,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},es=new K,ts=new K,ns=new K,rs=new K,is=new K,as=new K,os=new K,ss=new K,cs=new K,ls=new K,us=new di,ds=new di,fs=new di,ps=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),es.subVectors(e,t),r.cross(es);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){es.subVectors(r,t),ts.subVectors(n,t),ns.subVectors(e,t);let a=es.dot(es),o=es.dot(ts),s=es.dot(ns),c=ts.dot(ts),l=ts.dot(ns),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,rs)!==null&&rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,rs)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,rs.x),s.addScaledVector(a,rs.y),s.addScaledVector(o,rs.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return us.setScalar(0),ds.setScalar(0),fs.setScalar(0),us.fromBufferAttribute(e,t),ds.fromBufferAttribute(e,n),fs.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(us,i.x),a.addScaledVector(ds,i.y),a.addScaledVector(fs,i.z),a}static isFrontFacing(e,t,n,r){return es.subVectors(n,t),ts.subVectors(e,t),es.cross(ts).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return es.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),es.cross(ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;is.subVectors(r,n),as.subVectors(i,n),ss.subVectors(e,n);let s=is.dot(ss),c=as.dot(ss);if(s<=0&&c<=0)return t.copy(n);cs.subVectors(e,r);let l=is.dot(cs),u=as.dot(cs);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(is,a);ls.subVectors(e,i);let f=is.dot(ls),p=as.dot(ls);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(as,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return os.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(os,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(is,a).addScaledVector(as,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ms=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,gs):gs.fromBufferAttribute(r,t),gs.applyMatrix4(e.matrixWorld),this.expandByPoint(gs);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),_s.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),_s.copy(e.boundingBox)),_s.applyMatrix4(e.matrixWorld),this.union(_s)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gs),gs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oc),sc.subVectors(this.max,oc),ec.subVectors(e.a,oc),tc.subVectors(e.b,oc),nc.subVectors(e.c,oc),rc.subVectors(tc,ec),ic.subVectors(nc,tc),ac.subVectors(ec,nc);let t=[0,-rc.z,rc.y,0,-ic.z,ic.y,0,-ac.z,ac.y,rc.z,0,-rc.x,ic.z,0,-ic.x,ac.z,0,-ac.x,-rc.y,rc.x,0,-ic.y,ic.x,0,-ac.y,ac.x,0];return!uc(t,ec,tc,nc,sc)||(t=[1,0,0,0,1,0,0,0,1],!uc(t,ec,tc,nc,sc))?!1:(cc.crossVectors(rc,ic),t=[cc.x,cc.y,cc.z],uc(t,ec,tc,nc,sc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hs=[new K,new K,new K,new K,new K,new K,new K,new K],gs=new K,_s=new ms,ec=new K,tc=new K,nc=new K,rc=new K,ic=new K,ac=new K,oc=new K,sc=new K,cc=new K,lc=new K;function uc(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){lc.fromArray(e,a);let o=i.x*Math.abs(lc.x)+i.y*Math.abs(lc.y)+i.z*Math.abs(lc.z),s=t.dot(lc),c=n.dot(lc),l=r.dot(lc);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var dc=new K,fc=new G,pc=0,mc=class extends er{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pc++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=on,this.updateRanges=[],this.gpuType=_,this.version=0,this._normalizationScale=e===void 0?void 0:lr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fc.fromBufferAttribute(this,t),fc.applyMatrix3(e),this.setXY(t,fc.x,fc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dc.fromBufferAttribute(this,t),dc.applyMatrix3(e),this.setXYZ(t,dc.x,dc.y,dc.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dc.fromBufferAttribute(this,t),dc.applyMatrix4(e),this.setXYZ(t,dc.x,dc.y,dc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dc.fromBufferAttribute(this,t),dc.applyNormalMatrix(e),this.setXYZ(t,dc.x,dc.y,dc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dc.fromBufferAttribute(this,t),dc.transformDirection(e),this.setXYZ(t,dc.x,dc.y,dc.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ur(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?dr(e,this.array):Math.round(e*t)}},hc=class extends mc{constructor(e,t,n){super(new Uint16Array(e),t,n)}},gc=class extends mc{constructor(e,t,n){super(new Uint32Array(e),t,n)}},_c=class extends mc{constructor(e,t,n){super(new Float32Array(e),t,n)}},el=new ms,tl=new K,nl=new K,rl=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?el.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tl.subVectors(e,this.center);let t=tl.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(tl,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tl.copy(e.center).add(nl)),this.expandByPoint(tl.copy(e.center).sub(nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},il=0,al=new gi,ol=new so,sl=new K,cl=new ms,ll=new ms,ul=new K,dl=class e extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:il++}),this.uuid=ar(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(cn(e)?gc:hc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return al.makeRotationFromQuaternion(e),this.applyMatrix4(al),this}rotateX(e){return al.makeRotationX(e),this.applyMatrix4(al),this}rotateY(e){return al.makeRotationY(e),this.applyMatrix4(al),this}rotateZ(e){return al.makeRotationZ(e),this.applyMatrix4(al),this}translate(e,t,n){return al.makeTranslation(e,t,n),this.applyMatrix4(al),this}scale(e,t,n){return al.makeScale(e,t,n),this.applyMatrix4(al),this}lookAt(e){return ol.lookAt(e),ol.updateMatrix(),this.applyMatrix4(ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sl).negate(),this.translate(sl.x,sl.y,sl.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new _c(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];cl.setFromBufferAttribute(n),this.morphTargetsRelative?(ul.addVectors(this.boundingBox.min,cl.min),this.boundingBox.expandByPoint(ul),ul.addVectors(this.boundingBox.max,cl.max),this.boundingBox.expandByPoint(ul)):(this.boundingBox.expandByPoint(cl.min),this.boundingBox.expandByPoint(cl.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(cl.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ll.setFromBufferAttribute(n),this.morphTargetsRelative?(ul.addVectors(cl.min,ll.min),cl.expandByPoint(ul),ul.addVectors(cl.max,ll.max),cl.expandByPoint(ul)):(cl.expandByPoint(ll.min),cl.expandByPoint(ll.max))}cl.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ul.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ul));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ul.fromBufferAttribute(a,t),o&&(sl.fromBufferAttribute(e,t),ul.add(sl)),r=Math.max(r,n.distanceToSquared(ul))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new mc(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new mc(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ul.fromBufferAttribute(e,t),ul.normalize(),e.setXYZ(t,ul.x,ul.y,ul.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new mc(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},fl=new K,pl=new K,ml=new q,hl=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=fl.subVectors(n,t).cross(pl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(fl),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ml.getNormalMatrix(e),r=this.coplanarPoint(fl).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},gl=0,_l=class extends er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gl++}),this.uuid=ar(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=an,this.stencilZFail=an,this.stencilZPass=an,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new hl().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},eu=new K,tu=new K,nu=new K,ru=new K,iu=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,eu)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=eu.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(eu.copy(this.origin).addScaledVector(this.direction,t),eu.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){tu.copy(e).add(t).multiplyScalar(.5),nu.copy(t).sub(e).normalize(),ru.copy(this.origin).sub(tu);let i=e.distanceTo(t)*.5,a=-this.direction.dot(nu),o=ru.dot(this.direction),s=-ru.dot(nu),c=ru.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(tu).addScaledVector(nu,d),f}intersectSphere(e,t){if(e.radius<0)return null;eu.subVectors(e.center,this.origin);let n=eu.dot(this.direction),r=eu.dot(eu)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,eu)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,te=C/w,P=1/w,ne=T-N*D,F=E-te*D,re=O-N*A,ie=k-te*A,ae=j-N*M,I=ee-te*M,oe=ae*ie-I*re,L=ne*I-F*ae,se=re*F-ie*ne;if(r){if(oe<0||L<0||se<0)return null}else if((oe<0||L<0||se<0)&&(oe>0||L>0||se>0))return null;let ce=oe+L+se;if(ce===0)return null;let le=P*(oe*D+L*A+se*M);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},au=class extends _l{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ca,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ou=new gi,su=new iu,cu=new rl,lu=new K,uu=new K,du=new K,fu=new K,pu=new K,mu=new K,hu=new K,gu=new K,_u=class extends so{constructor(e=new dl,t=new au){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){mu.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(pu.fromBufferAttribute(s,e),a?mu.addScaledVector(pu,r):mu.addScaledVector(pu.sub(t),r))}t.add(mu)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cu.copy(n.boundingSphere),cu.applyMatrix4(i),su.copy(e.ray).recast(e.near),cu.containsPoint(su.origin)===!1&&(su.intersectSphere(cu,lu)===null||su.origin.distanceToSquared(lu)>(e.far-e.near)**2)||(ou.copy(i).invert(),su.copy(e.ray).applyMatrix4(ou),(n.boundingBox===null||su.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,su)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=td(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=td(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=td(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=td(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ed(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;gu.copy(s),gu.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(gu);return c<n.near||c>n.far?null:{distance:c,point:gu.clone(),object:e}}function td(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,uu),e.getVertexPosition(c,du),e.getVertexPosition(l,fu);let u=ed(e,t,n,r,uu,du,fu,hu);if(u){let e=new K;ps.getBarycoord(hu,uu,du,fu,e),i&&(u.uv=ps.getInterpolatedAttribute(i,s,c,l,e,new G)),a&&(u.uv1=ps.getInterpolatedAttribute(a,s,c,l,e,new G)),o&&(u.normal=ps.getInterpolatedAttribute(o,s,c,l,e,new K),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new K,materialIndex:0};ps.getNormal(uu,du,fu,t.normal),u.face=t,u.barycoord=e}return u}var nd=class extends ui{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rd=new rl,id=new G(.5,.5),ad=new K,od=class{constructor(e=new hl,t=new hl,n=new hl,r=new hl,i=new hl,a=new hl){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=sn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rd.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rd.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rd)}intersectsSprite(e){return rd.center.set(0,0,0),rd.radius=.7071067811865476+id.distanceTo(e.center),rd.applyMatrix4(e.matrixWorld),this.intersectsSphere(rd)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ad.x=r.normal.x>0?e.max.x:e.min.x,ad.y=r.normal.y>0?e.max.y:e.min.y,ad.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ad)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sd=new gi,cd=class e{constructor(){this.coordinateSystem=sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];sd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new od),n[e].setFromProjectionMatrix(sd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new od),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ld=class extends _l{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ud=new K,dd=new K,fd=new gi,pd=new iu,md=new rl,hd=new K,gd=new K,_d=class extends so{constructor(e=new dl,t=new ld){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ud.fromBufferAttribute(t,e-1),dd.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ud.distanceTo(dd);e.setAttribute(`lineDistance`,new _c(n,1))}else H(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),md.copy(n.boundingSphere),md.applyMatrix4(r),md.radius+=i,e.ray.intersectsSphere(md)===!1)return;fd.copy(r).invert(),pd.copy(e.ray).applyMatrix4(fd);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ef(this,e,pd,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ef(this,e,pd,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ef(this,e,pd,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ef(this,e,pd,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ef(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ud.fromBufferAttribute(s,i),dd.fromBufferAttribute(s,a),n.distanceSqToSegment(ud,dd,hd,gd)>r)return;hd.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(hd);if(!(c<t.near||c>t.far))return{distance:c,point:gd.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var tf=new K,nf=new K,rf=class extends _d{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)tf.fromBufferAttribute(t,e),nf.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+tf.distanceTo(nf);e.setAttribute(`lineDistance`,new _c(n,1))}else H(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},af=class extends _l{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},of=new gi,sf=new iu,cf=new rl,lf=new K,uf=class extends so{constructor(e=new dl,t=new af){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cf.copy(n.boundingSphere),cf.applyMatrix4(r),cf.radius+=i,e.ray.intersectsSphere(cf)===!1)return;of.copy(r).invert(),sf.copy(e.ray).applyMatrix4(of);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);lf.fromBufferAttribute(l,n),df(lf,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)lf.fromBufferAttribute(l,a),df(lf,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function df(e,t,n,r,i,a,o){let s=sf.distanceSqToPoint(e);if(s<n){let n=new K;sf.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ff=class extends ui{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pf=class extends ui{constructor(e,t,n=g,r,i,o,s=a,c=a,l,u=D,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},mf=class extends pf{constructor(e,t=g,n=301,r,i,o=a,s=a,c,l=D){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},hf=class extends ui{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gf=class e extends dl{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new _c(c,3)),this.setAttribute(`normal`,new _c(l,3)),this.setAttribute(`uv`,new _c(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},_f=class e extends dl{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new _c(p,3)),this.setAttribute(`normal`,new _c(m,3)),this.setAttribute(`uv`,new _c(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function ep(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(np(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(np(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function tp(e){let t={};for(let n=0;n<e.length;n++){let r=ep(e[n]);for(let e in r)t[e]=r[e]}return t}function np(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function rp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ip(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:J.workingColorSpace}var ap={clone:ep,merge:tp},op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cp=class extends _l{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=op,this.fragmentShader=sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ep(e.uniforms),this.uniformsGroups=rp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new di().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new gi().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lp=class extends cp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},up=class extends _l{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=V,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dp=class extends _l{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function pp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var mp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},hp=class extends mp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:z,endingEnd:z}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case _t:i=e,o=2*t-n;break;case B:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case _t:a=e,s=2*n-t;break;case B:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},gp=class extends mp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},_p=class extends mp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},em=class extends mp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=rm(n,t,g,y,r);i[p]=tm(x,o,_,b,m)}return i}};function tm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function nm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function rm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=tm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=nm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var im=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=fp(t,this.TimeBufferType),this.values=fp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fp(e.times,Array),values:fp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),pp(e.settings)&&(n.settings={inTangents:fp(e.settings.inTangents,Array),outTangents:fp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _p(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new em(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case R:t=this.InterpolantFactoryMethodDiscrete;break;case mt:t=this.InterpolantFactoryMethodLinear;break;case ht:t=this.InterpolantFactoryMethodSmooth;break;case gt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return R;case this.InterpolantFactoryMethodLinear:return mt;case this.InterpolantFactoryMethodSmooth:return ht;case this.InterpolantFactoryMethodBezier:return gt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;pp(this.settings)&&(am(this.settings.inTangents,e),am(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;pp(this.settings)&&(om(this.settings.inTangents,e),om(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ln(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ht,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,pp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function am(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function om(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}im.prototype.ValueTypeName=``,im.prototype.TimeBufferType=Float32Array,im.prototype.ValueBufferType=Float32Array,im.prototype.DefaultInterpolation=mt;var sm=class extends im{constructor(e,t,n){super(e,t,n)}};sm.prototype.ValueTypeName=`bool`,sm.prototype.ValueBufferType=Array,sm.prototype.DefaultInterpolation=R,sm.prototype.InterpolantFactoryMethodLinear=void 0,sm.prototype.InterpolantFactoryMethodSmooth=void 0;var cm=class extends im{constructor(e,t,n,r){super(e,t,n,r)}};cm.prototype.ValueTypeName=`color`;var lm=class extends im{constructor(e,t,n,r){super(e,t,n,r)}};lm.prototype.ValueTypeName=`number`;var um=class extends mp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)pr.slerpFlat(i,0,a,c-o,a,c,s);return i}},dm=class extends im{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new um(this.times,this.values,this.getValueSize(),e)}};dm.prototype.ValueTypeName=`quaternion`,dm.prototype.InterpolantFactoryMethodSmooth=void 0;var fm=class extends im{constructor(e,t,n){super(e,t,n)}};fm.prototype.ValueTypeName=`string`,fm.prototype.ValueBufferType=Array,fm.prototype.DefaultInterpolation=R,fm.prototype.InterpolantFactoryMethodLinear=void 0,fm.prototype.InterpolantFactoryMethodSmooth=void 0;var pm=class extends im{constructor(e,t,n,r){super(e,t,n,r)}};pm.prototype.ValueTypeName=`vector`;var mm=new K,hm=new pr,gm=new K,_m=class extends so{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new gi,this.projectionMatrix=new gi,this.projectionMatrixInverse=new gi,this.coordinateSystem=sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mm,hm,gm),gm.x===1&&gm.y===1&&gm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mm,hm,gm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(mm,hm,gm),gm.x===1&&gm.y===1&&gm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mm,hm,gm.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},eh=new K,th=new G,nh=new G,rh=class extends _m{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){eh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(eh.x,eh.y).multiplyScalar(-e/eh.z),eh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(eh.x,eh.y).multiplyScalar(-e/eh.z)}getViewSize(e,t){return this.getViewBounds(e,th,nh),t.subVectors(nh,th)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ih=class extends _m{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ah=-90,oh=1,sh=class extends so{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new rh(ah,oh,e,t);r.layers=this.layers,this.add(r);let i=new rh(ah,oh,e,t);i.layers=this.layers,this.add(i);let a=new rh(ah,oh,e,t);a.layers=this.layers,this.add(a);let o=new rh(ah,oh,e,t);o.layers=this.layers,this.add(o);let s=new rh(ah,oh,e,t);s.layers=this.layers,this.add(s);let c=new rh(ah,oh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ch=class extends rh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},lh=RegExp(`[\\[\\]\\.:\\/]`,`g`),uh=`[^\\[\\]\\.:\\/]`,dh=`((?:WC+[\\/:])*)`.replace(`WC`,uh),fh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,uh),ph=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,uh),mh=RegExp(`^`+dh+`([^\\[\\]:\\/]+)?`+fh+ph+`$`),hh=[`material`,`materials`,`bones`,`map`],gh=class{constructor(e,t,n){let r=n||_h.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_h=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(lh,``)}static parseTrackName(e){let t=mh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);hh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_h.Composite=gh,_h.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},_h.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},_h.prototype.GetterByBindingType=[_h.prototype._getValue_direct,_h.prototype._getValue_array,_h.prototype._getValue_arrayElement,_h.prototype._getValue_toArray],_h.prototype.SetterByBindingTypeAndVersioning=[[_h.prototype._setValue_direct,_h.prototype._setValue_direct_setNeedsUpdate,_h.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_h.prototype._setValue_array,_h.prototype._setValue_array_setNeedsUpdate,_h.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_h.prototype._setValue_arrayElement,_h.prototype._setValue_arrayElement_setNeedsUpdate,_h.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_h.prototype._setValue_fromArray,_h.prototype._setValue_fromArray_setNeedsUpdate,_h.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eg=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=W(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(W(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var tg=class extends er{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function ng(e,t,n,r){let i=rg(r);switch(n){case w:return e*t;case k:case A:return e*t/i.components*i.byteLength;case j:case ee:return e*t*2/i.components*i.byteLength;case T:return e*t*3/i.components*i.byteLength;case E:case M:return e*t*4/i.components*i.byteLength;case N:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case F:case ie:return Math.max(e,8)*Math.max(t,8)/2;case I:case oe:case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case L:case le:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case rt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case it:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case at:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ot:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case st:case ct:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ut:case dt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ft:case pt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function rg(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function ig(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ag(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,lights_fragment_begin:`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Z={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},og={basic:{uniforms:tp([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:tp([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:tp([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:tp([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:tp([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new Y(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:tp([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:tp([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:tp([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:tp([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:tp([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:tp([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:tp([Z.common,Z.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:tp([Z.lights,Z.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};og.physical={uniforms:tp([og.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var sg={r:0,b:0,g:0},cg=new gi,lg=new q;lg.set(-1,0,0,0,1,0,0,0,1);function ug(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(sg,ip(e)),n.buffers.color.setClear(sg.r,sg.g,sg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new _u(new gf(1,1,1),new cp({name:`BackgroundCubeMaterial`,uniforms:ep(og.backgroundCube.uniforms),vertexShader:og.backgroundCube.vertexShader,fragmentShader:og.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(cg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(lg),l.material.toneMapped=J.getTransfer(i.colorSpace)!==rn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new _u(new _f(2,2),new cp({name:`BackgroundMaterial`,uniforms:ep(og.background.uniforms),vertexShader:og.background.vertexShader,fragmentShader:og.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=J.getTransfer(i.colorSpace)!==rn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function dg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function fg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function pg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(H(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function mg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new hl,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var hg=class extends pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ff(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new gf(5,5,5),i=new cp({name:`CubemapFromEquirect`,uniforms:ep(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new _u(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new sh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},gg=256,_g=3,e_=20,t_=256,n_=16,r_=3,i_=new K,a_=new Y,o_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new sh(1,10,null),this._boxMesh=new _u(new gf(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=i_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(a_));let h=new sh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=p_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=f_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gg,cr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?gg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=s_(e,!1,!1),n=Math.log2(e)-_g;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=s_(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=p_()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=f_()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=l_(),this._integrationMaterial=u_());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/n_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-r_)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(t_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=d_());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function s_(e,t,n){return new hg(e,{minFilter:u,generateMipmaps:t,type:v,colorSpace:tn,depthBuffer:n})}function c_(e,t,n){return new cp({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function l_(){return c_(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${t_}u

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
	`)}function u_(){return c_(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:n_}},`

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
	`)}function d_(){return c_(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e_}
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
	`)}function f_(){return c_(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function p_(){return c_(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function m_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new hg(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new o_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new o_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function h_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&hn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function g_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?gc:hc)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function __(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function e1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}}}function t1(e,t,n){let r=new WeakMap,i=new di;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new mi(h,p,m,u);g.type=_,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new G(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function n1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var r1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function i1(e,t,n,r,i,a){let o=new pi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new dl;u.setAttribute(`position`,new _c([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new _c([0,2,0,0,2,0],2));let d=new lp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new _u(u,d),p=new ih(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,y=null,b=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,S=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new pi(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new pi(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new pf(t,n),a===!0&&(l.format=O,l.type=x)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},J.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=r1[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var a1=new ui,o1=new pf(1,1),s1=new mf(1),c1=new mi,l1=new hi,u1=new ff,d1=[],f1=[],p1=new Float32Array(16),m1=new Float32Array(9),h1=new Float32Array(4);function g1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=d1[i];if(a===void 0&&(a=new Float32Array(i),d1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function _1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function e0(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function t0(e,t){let n=f1[t];n===void 0&&(n=new Int32Array(t),f1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function n0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function r0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_1(n,t))return;e.uniform2fv(this.addr,t),e0(n,t)}}function i0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(_1(n,t))return;e.uniform3fv(this.addr,t),e0(n,t)}}function a0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_1(n,t))return;e.uniform4fv(this.addr,t),e0(n,t)}}function o0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),e0(n,t)}else{if(_1(n,r))return;h1.set(r),e.uniformMatrix2fv(this.addr,!1,h1),e0(n,r)}}function s0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),e0(n,t)}else{if(_1(n,r))return;m1.set(r),e.uniformMatrix3fv(this.addr,!1,m1),e0(n,r)}}function c0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),e0(n,t)}else{if(_1(n,r))return;p1.set(r),e.uniformMatrix4fv(this.addr,!1,p1),e0(n,r)}}function l0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function u0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_1(n,t))return;e.uniform2iv(this.addr,t),e0(n,t)}}function d0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_1(n,t))return;e.uniform3iv(this.addr,t),e0(n,t)}}function f0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_1(n,t))return;e.uniform4iv(this.addr,t),e0(n,t)}}function p0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function m0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_1(n,t))return;e.uniform2uiv(this.addr,t),e0(n,t)}}function h0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_1(n,t))return;e.uniform3uiv(this.addr,t),e0(n,t)}}function g0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_1(n,t))return;e.uniform4uiv(this.addr,t),e0(n,t)}}function _0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ev(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?_0(o1):a1,n.setTexture2D(t||a,i)}function tv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||l1,i)}function nv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?_0(s1):u1,n.setTextureCube(t||a,i)}function rv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||c1,i)}function iv(e){switch(e){case 5126:return n0;case 35664:return r0;case 35665:return i0;case 35666:return a0;case 35674:return o0;case 35675:return s0;case 35676:return c0;case 5124:case 35670:return l0;case 35667:case 35671:return u0;case 35668:case 35672:return d0;case 35669:case 35673:return f0;case 5125:return p0;case 36294:return m0;case 36295:return h0;case 36296:return g0;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return rv}}function av(e,t){e.uniform1fv(this.addr,t)}function ov(e,t){let n=g1(t,this.size,2);e.uniform2fv(this.addr,n)}function sv(e,t){let n=g1(t,this.size,3);e.uniform3fv(this.addr,n)}function cv(e,t){let n=g1(t,this.size,4);e.uniform4fv(this.addr,n)}function lv(e,t){let n=g1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function uv(e,t){let n=g1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function dv(e,t){let n=g1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function fv(e,t){e.uniform1iv(this.addr,t)}function pv(e,t){e.uniform2iv(this.addr,t)}function mv(e,t){e.uniform3iv(this.addr,t)}function hv(e,t){e.uniform4iv(this.addr,t)}function gv(e,t){e.uniform1uiv(this.addr,t)}function _v(e,t){e.uniform2uiv(this.addr,t)}function ey(e,t){e.uniform3uiv(this.addr,t)}function ty(e,t){e.uniform4uiv(this.addr,t)}function ny(e,t,n){let r=this.cache,i=t.length,a=t0(n,i),o;_1(r,a)||(e.uniform1iv(this.addr,a),e0(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?_0(o1):a1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ry(e,t,n){let r=this.cache,i=t.length,a=t0(n,i);_1(r,a)||(e.uniform1iv(this.addr,a),e0(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||l1,a[e])}function iy(e,t,n){let r=this.cache,i=t.length,a=t0(n,i),o;_1(r,a)||(e.uniform1iv(this.addr,a),e0(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?_0(s1):u1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ay(e,t,n){let r=this.cache,i=t.length,a=t0(n,i);_1(r,a)||(e.uniform1iv(this.addr,a),e0(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||c1,a[e])}function oy(e){switch(e){case 5126:return av;case 35664:return ov;case 35665:return sv;case 35666:return cv;case 35674:return lv;case 35675:return uv;case 35676:return dv;case 5124:case 35670:return fv;case 35667:case 35671:return pv;case 35668:case 35672:return mv;case 35669:case 35673:return hv;case 5125:return gv;case 36294:return _v;case 36295:return ey;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ny;case 35679:case 36299:case 36307:return ry;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return ay}}var sy=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=iv(t.type)}},cy=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=oy(t.type)}},ly=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},uy=/(\w+)(\])?(\[|\.)?/g;function dy(e,t){e.seq.push(t),e.map[t.id]=t}function fy(e,t,n){let r=e.name,i=r.length;for(uy.lastIndex=0;;){let a=uy.exec(r),o=uy.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){dy(n,l===void 0?new sy(s,e,t):new cy(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ly(s),dy(n,e)),n=e}}}var py=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);fy(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function my(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var hy=37297,gy=0;function _y(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var e2=new q;function t2(e){J._getMatrix(e2,J.workingColorSpace,e);let t=`mat3( ${e2.elements.map(e=>e.toFixed(4))} )`;switch(J.getTransfer(e)){case nn:return[t,`LinearTransferOETF`];case rn:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function n2(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+_y(e.getShaderSource(t),r)}return i}var r2={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},i2=new K;function a2(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function o2(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function s2(e){return e!==``}function c2(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function l2(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u2=/^[ \t]*#include +<([\w\d./]+)>/gm;function d2(e){return e.replace(u2,f2)}function f2(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return d2(n)}var p2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function m2(e){return e.replace(p2,h2)}function h2(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function g2(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var _2={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},e4={302:`ENVMAP_MODE_REFRACTION`},t4={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function n4(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return _2[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:e4[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:t4[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(s2).join(`
`),p=a2(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(s2).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(s2).join(`
`)).length>0&&(g+=`
`)):(h=[g2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(s2).join(`
`),g=[g2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=r2[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,function(e,t){let n=t2(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(J.getLuminanceCoefficients(i2),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${i2.x.toFixed(4)}, ${i2.y.toFixed(4)}, ${i2.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(s2).join(`
`)),o=d2(o),o=c2(o,n),o=l2(o,n),s=d2(s),s=c2(s,n),s=l2(s,n),o=m2(o),s=m2(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=my(i,i.VERTEX_SHADER,v),x=my(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=n2(i,b,`vertex`),n=n2(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new py(i,m),w=o2(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,hy)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=gy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var r4=0,i4=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new a4(e),t.set(e,n)),n}},a4=class{constructor(e){this.id=r4++,this.code=e,this.usedTimes=0}};function o4(e,t,n,r,i,a){let o=new la,s=new i4,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=og[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,te=!!i.map,P=!!i.matcap,ne=!!x,F=ne&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,oe=!!i.displacementMap,L=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,et=ue&&!!i.clearcoatMap,tt=ue&&!!i.clearcoatNormalMap,nt=ue&&!!i.clearcoatRoughnessMap,rt=de&&!!i.diffuseRoughnessMap,it=me&&!!i.iridescenceMap,at=me&&!!i.iridescenceThicknessMap,ot=he&&!!i.sheenColorMap,st=he&&!!i.sheenRoughnessMap,ct=!!i.specularMap,lt=!!i.specularColorMap,ut=!!i.specularIntensityMap,dt=ge&&!!i.transmissionMap,ft=ge&&!!i.thicknessMap,pt=!!i.gradientMap,R=!!i.alphaMap,mt=i.alphaTest>0,ht=!!i.alphaHash,gt=!!i.extensions,z=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(z=e.toneMapping);let _t=F?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,B={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:J.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:P,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:F,envMapMaxLod:F?_t.length-1:null,envMapSize:F?_t[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:I,displacementMap:oe,emissiveMap:L,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:et,clearcoatNormalMap:tt,clearcoatRoughnessMap:nt,diffuseRoughness:de,diffuseRoughnessMap:rt,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:it,iridescenceThicknessMap:at,sheen:he,sheenColorMap:ot,sheenRoughnessMap:st,specularMap:ct,specularColorMap:lt,specularIntensityMap:ut,transmission:ge,transmissionMap:dt,thicknessMap:ft,gradientMap:pt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:R,alphaTest:mt,alphaHash:ht,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:I&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:L&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:et&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:tt&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:it&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:at&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:st&&p(i.sheenRoughnessMap.channel),specularMapUv:ct&&p(i.specularMap.channel),specularColorMapUv:lt&&p(i.specularColorMap.channel),specularIntensityMapUv:ut&&p(i.specularIntensityMap.channel),transmissionMapUv:dt&&p(i.transmissionMap.channel),thicknessMapUv:ft&&p(i.thicknessMap.channel),alphaMapUv:R&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(I||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||R),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:z,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&J.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:L&&i.emissiveMap.isVideoTexture===!0&&J.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:gt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(gt&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return B.vertexUv1s=c.has(1),B.vertexUv2s=c.has(2),B.vertexUv3s=c.has(3),c.clear(),B},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=og[t];n=ap.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new n4(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function s4(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function c4(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function l4(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function u4(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||c4),r.length>1&&r.sort(t||l4),i.length>1&&i.sort(t||l4)}}}function d4(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new u4,e.set(t,[i])):n>=r.length?(i=new u4,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function f4(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new Y};break;case`SpotLight`:n={position:new K,direction:new K,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function p4(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var m4=0;function h4(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function g4(e){let t=new f4,n=p4(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new K);let i=new K,a=new gi,o=new gi;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(h4);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=m4++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function _4(e){let t=new g4(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function e3(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new _4(e),t.set(n,[a])):r>=i.length?(a=new _4(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var t3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n3=`uniform sampler2D shadow_pass;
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
}`,r3=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],i3=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],a3=new gi,o3=new K,s3=new K;function c3(e,t,n){let r=new od,i=new G,o=new G,s=new di,l=new up,u=new dp,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new cp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:t3,fragmentShader:n3}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new dl;y.setAttribute(`position`,new mc(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new _u(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){H(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let y=p.getFrameExtents();i.multiply(y),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/y.x),i.x=o.x*y.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/y.y),i.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new pi(i.x,i.y,{format:j,type:v,minFilter:c,magFilter:c,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new pf(i.x,i.y,_),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=D,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else d.isPointLight?(p.map=new hg(i.x),p.map.depthTexture=new mf(i.x,g)):(p.map=new pi(i.x,i.y),p.map.depthTexture=new pf(i.x,i.y,g)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=D,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),o3.setFromMatrixPosition(d.matrixWorld),e.position.copy(o3),s3.copy(e.position),s3.add(r3[t]),e.up.copy(i3[t]),e.lookAt(s3),e.updateMatrixWorld(),n.makeTranslation(-o3.x,-o3.y,-o3.z),a3.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(a3,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new pi(i.x,i.y,{format:j,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function l3(e,t){let n=new function(){let t=!1,n=new di,r=null,i=new di(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=_n[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},te=e.getParameter(e.SCISSOR_BOX),P=e.getParameter(e.VIEWPORT),ne=new di().fromArray(te),F=new di().fromArray(P);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),ae(e.CULL_FACE),se(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function I(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let L={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(I(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(L[r],L[i],L[o],L[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?I(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):I(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:I,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?I(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):I(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function u3(e,t,d,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new G,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):un(`canvas`)}function D(e,t,n){let r=1,i=lt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(t){e.generateMipmap(t)}function j(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ee(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?nn:J.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function P(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ne(e){re(e.target)}function F(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,ne),P(e),ae(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ie(e){e.removeEventListener(`dispose`,F),P(e),oe(e)}function ae(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&I(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function I(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function oe(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&re(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let L=0;function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(t,n){let r=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function le(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?et(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let ue={[n]:e.REPEAT,[r]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},de={[a]:e.NEAREST,[o]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[l]:e.LINEAR_MIPMAP_NEAREST,[u]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&H(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ue[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ue[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ue[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,de[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,de[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,fe[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),te(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=se(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&I(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=he(r.start,n.width,4),c=he(t.start,n.width,4);r.start<=i+1&&s===c&&he(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function _e(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=me(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=J.getPrimaries(J.workingColorSpace),r=n.colorSpace===``?null:J.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=D(n.image,!1,p.maxTextureSize);t=ct(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=ee(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);pe(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=N(n,t);if(n.isDepthTexture)u=M(n.format===O,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&ge(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=ng(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=ng(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=lt(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=lt(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function et(t,n,r){if(n.image.length!==6)return;let i=me(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=J.getPrimaries(J.workingColorSpace),s=n.colorSpace===``?null:J.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=D(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=ct(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=ee(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=N(n,h),C;if(pe(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(v=M(n.format===O,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=lt(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function tt(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=ee(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),st(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,ot(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function nt(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;st(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ot(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ot(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=ee(a.internalFormat,o,s,a.normalized,a.colorSpace);st(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ot(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ot(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function rt(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?le(n.depthTexture,0):ce(n.depthTexture,0);let s=a.__webglTexture,c=ot(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)st(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)st(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function it(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)rt(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?rt(n.__webglFramebuffer[0],t,0):rt(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),nt(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),nt(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let at=[];function ot(e){return Math.min(p.maxSamples,e.samples)}function st(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ct(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(J.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function lt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=L;return e>=p.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),L+=1,e},this.resetTextureUnits=function(){L=0},this.getTextureUnits=function(){return L},this.setTextureUnits=function(e){L=e},this.setTexture2D=ce,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?_e(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?_e(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=le,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&tt(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&it(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,F),te(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&st(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=ee(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=ot(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),nt(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),pe(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)tt(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else tt(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),pe(s,i),tt(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),pe(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)tt(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else tt(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&it(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(st(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(at.length=0,at.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&at.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,at))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=st,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),b.clear()}}function d3(e,t){return{convert:function(n,r=``){let i,a=J.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var f3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p3=`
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

}`,m3=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new hf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cp({vertexShader:f3,fragmentShader:p3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _u(new _f(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},h3=class extends er{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new m3,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],T=new G,k=null,A=null,j=new rh;j.viewport=new di;let ee=new rh;ee.viewport=new di;let M=[j,ee],N=new ch,te=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new uo,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new uo,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new uo,C[e]=t),t.getHandSpace()};function ne(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}te=null,P=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,re),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?O:D,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new pi(f.textureWidth,f.textureHeight,{format:E,type:d,depthTexture:new pf(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new pi(p.framebufferWidth,p.framebufferHeight,{format:E,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=ee.near=j.near=t,N.far=ee.far=j.far=n,(te!==N.near||P!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,P=N.far),N.layers.mask=e.layers.mask|6,j.layers.mask=N.layers.mask&-5,ee.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;ie(N,i);for(let e=0;e<a.length;e++)ie(a[e],i);N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,N,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ir*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let I=null,oe=new ig;oe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new rh,o.layers.enable(n),o.viewport=new di,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new hf,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},g3=new gi,_3=new q;_3.set(-1,0,0,0,1,0,0,0,1);function e6(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(g3.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(_3),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ip(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function t6(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var n6=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),r6=null;function i6(){return r6===null&&(r6=new nd(n6,16,16,j,v),r6.name=`DFG_LUT`,r6.minFilter=c,r6.magFilter=c,r6.wrapS=r,r6.wrapT=r,r6.generateMipmaps=!1,r6.needsUpdate=!0),r6}var a6=class{constructor(e={}){let{canvas:t=dn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:h=d}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=a;let S=h,C=new Set([M,ee,A]),w=new Set([d,g,m,x,y,b]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,k=null,j=[],N=[],te=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ne=!1,F=null,re=null,ie=null,ae=null;this._outputColorSpace=en;let I=0,oe=0,L=null,se=-1,ce=null,le=new di,ue=new di,de=null,fe=new Y(0),pe=0,me=t.width,he=t.height,ge=1,_e=null,et=null,tt=new di(0,0,me,he),nt=new di(0,0,me,he),rt=!1,it=new od,at=new cd,ot=!1,st=!1,ct=new gi,lt=new K,ut=new di,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function pt(){return L===null?ge:1}let R=n;function mt(e,n){return t.getContext(e,n)}let ht,gt,z,_t,B,V,tn,nn,rn,an,on,cn,ln,un,fn,mn,hn,_n,er,tr,nr,rr,ir;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,or,!1),t.addEventListener(`webglcontextrestored`,sr,!1),t.addEventListener(`webglcontextcreationerror`,cr,!1),R===null){let t=`webgl2`;if((R=mt(t,e))===null)throw mt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ar()}catch(e){throw t.removeEventListener(`webglcontextlost`,or,!1),t.removeEventListener(`webglcontextrestored`,sr,!1),t.removeEventListener(`webglcontextcreationerror`,cr,!1),U(`WebGLRenderer: `+e.message),e}function ar(){ht=new h_(R),ht.init(),nr=new d3(R,ht),gt=new pg(R,ht,e,nr),z=new l3(R,ht),gt.reversedDepthBuffer&&p&&z.buffers.depth.setReversed(!0),re=R.createFramebuffer(),ie=R.createFramebuffer(),ae=R.createFramebuffer(),_t=new e1(R),B=new s4,V=new u3(R,ht,z,B,gt,nr,_t),tn=new m_(P),nn=new ag(R),rr=new dg(R,nn),rn=new g_(R,nn,_t,rr),an=new n1(R,rn,nn,rr,_t),_n=new t1(R,gt,V),fn=new mg(B),on=new o4(P,tn,ht,gt,rr,fn),cn=new e6(P,B),ln=new d4,un=new e3(ht),hn=new ug(P,tn,z,an,_,s),mn=new c3(P,an,gt),ir=new t6(R,_t,gt,z),er=new fg(R,ht,_t),tr=new __(R,ht,_t),_t.programs=on.programs,P.capabilities=gt,P.extensions=ht,P.properties=B,P.renderLists=ln,P.shadowMap=mn,P.state=z,P.info=_t}S!==1009&&(te=new i1(S,t.width,t.height,o,r,i));let W=new h3(P,R);this.xr=W,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=ht.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ht.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&(ge=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,n,r=!0){W.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,he=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),te!==null&&te.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,he=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}te.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(tt)},this.setViewport=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),z.viewport(le.copy(tt).multiplyScalar(pt()).round())},this.getScissor=function(e){return e.copy(nt)},this.setScissor=function(e,t,n,r){e.isVector4?nt.set(e.x,e.y,e.z,e.w):nt.set(e,t,n,r),z.scissor(ue.copy(nt).multiplyScalar(pt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(e){z.setScissorTest(rt=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){et=e},this.getClearColor=function(e){return e.copy(hn.getClearColor())},this.setClearColor=function(){hn.setClearColor(...arguments)},this.getClearAlpha=function(){return hn.getClearAlpha()},this.setClearAlpha=function(){hn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=C.has(t)}if(e){let e=L.texture.type,t=w.has(e),n=hn.getClearColor(),r=hn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,R.clearBufferuiv(R.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,R.clearBufferiv(R.COLOR,0,E))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,or,!1),t.removeEventListener(`webglcontextrestored`,sr,!1),t.removeEventListener(`webglcontextcreationerror`,cr,!1),hn.dispose(),ln.dispose(),un.dispose(),V.dispose(),B.dispose(),tn.dispose(),an.dispose(),rn.dispose(),rr.dispose(),ir.dispose(),on.dispose(),W.dispose(),W.removeEventListener(`sessionstart`,fr),W.removeEventListener(`sessionend`,G),pr.stop()};function or(e){e.preventDefault(),pn(`WebGLRenderer: Context Lost.`),ne=!0}function sr(){pn(`WebGLRenderer: Context Restored.`),ne=!1;let e=_t.autoReset,t=mn.enabled,n=mn.autoUpdate,r=mn.needsUpdate,i=mn.type;ar(),_t.autoReset=e,mn.enabled=t,mn.autoUpdate=n,mn.needsUpdate=r,mn.type=i}function cr(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function lr(e){let t=e.target;t.removeEventListener(`dispose`,lr),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){on.releaseProgram(e)}),e.isShaderMaterial&&on.releaseShaderCache(e))})(e),B.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=dt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ai(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=rn.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rr.setup(i,r,s,n,c);let h,g=er;if(c!==null&&(h=nn.get(c),(g=tr).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*pt()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*pt()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(ht.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?nn.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ur(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),ot===!0&&fn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ti(e,t,r),e.side=0,e.needsUpdate=!0,ti(e,t,r),e.side=2):ti(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),k=un.get(n),k.init(t),N.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),F!==null&&F.updateLights(k.state.lightsArray),st=this.localClippingEnabled,(ot=fn.init(this.clippingPlanes,st))===!0&&fn.setGlobalState(this.clippingPlanes,t),F!==null&&mn.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ur(o,n,t,e),r.add(o)}else ur(i,n,t,e),r.add(i)}}),k=N.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ht.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dr=null;function fr(){pr.stop()}function G(){pr.start()}let pr=new ig;pr.setAnimationLoop(function(e){dr&&dr(e)}),typeof self<`u`&&pr.setContext(self),this.setAnimationLoop=function(e){dr=e,W.setAnimationLoop(e),e===null?pr.stop():pr.start()},W.addEventListener(`sessionstart`,fr),W.addEventListener(`sessionend`,G),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;F!==null&&F.renderStart(e,t);let n=W.enabled===!0&&W.isPresenting===!0,r=te!==null&&(L===null||n)&&te.begin(P,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(te===null||te.isCompositing()===!1)&&(W.cameraAutoUpdate===!0&&W.updateCamera(t),t=W.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,L),k=un.get(e,N.length),k.init(t),k.state.textureUnits=V.getTextureUnits(),N.push(k),ct.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?at.setFromArrayCamera(t):it.setFromProjectionMatrix(ct,sn,t.reversedDepth),st=this.localClippingEnabled,ot=fn.init(this.clippingPlanes,st),O=ln.get(e,j.length),O.init(),j.push(O),this.info.render.frame++,W.enabled===!0&&W.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&mr(e,t,-1/0,P.sortObjects)}mr(e,t,0,P.sortObjects),O.finish(),F!==null&&F.updateLights(k.state.lightsArray),P.sortObjects===!0&&O.sort(_e,et),(ft=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1)&&hn.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),ot===!0&&fn.beginShadows();let i=k.state.shadowsArray;if(mn.render(i,e,t),ot===!0&&fn.endShadows(),(r&&te.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)q(n,r,e,i[t]);ft&&hn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];hr(O,e,n,n.viewport)}}else r.length>0&&q(n,r,e,t),ft&&hn.render(e),hr(O,e,t)}L!==null&&oe===0&&(V.updateMultisampleRenderTarget(L),V.updateRenderTargetMipmap(L)),r&&te.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),rr.resetDefaultState(),se=-1,ce=null,N.pop(),N.length>0?(k=N[N.length-1],V.setTextureUnits(k.state.textureUnits),ot===!0&&fn.setGlobalState(P.clippingPlanes,k.state.camera)):k=null,j.pop(),O=j.length>0?j[j.length-1]:null,F!==null&&F.renderEnd()};function mr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?at:it;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ut.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ct);let i=an.update(e),a=e.material;a.visible&&O.push(e,i,a,n,ut.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?at:it;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=an.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ut.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ut.copy(e.boundingSphere.center)),ut.applyMatrix4(e.matrixWorld).applyMatrix4(ct)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,ut.z,s,t)}}else a.visible&&O.push(e,i,a,n,ut.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)mr(i[e],t,n,r)}function hr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),ot===!0&&fn.setGlobalState(P.clippingPlanes,n),r&&z.viewport(le.copy(r)),i.length>0&&gr(i,t,n),a.length>0&&gr(a,t,n),o.length>0&&gr(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function q(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=ht.has(`EXT_color_buffer_half_float`)||ht.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new pi(1,1,{generateMipmaps:!0,type:e?v:d,minFilter:u,samples:Math.max(4,gt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:J.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||le;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),l=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(fe),(pe=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),ft&&hn.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),ot===!0&&fn.setGlobalState(P.clippingPlanes,r),gr(e,n,r),V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a),ht.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_r(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a))}P.setRenderTarget(s,c,l),P.setClearColor(fe,pe),p!==void 0&&(r.viewport=p),P.toneMapping=f}function gr(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_r(o,t,n,s,l,c)}}function _r(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function ei(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ti(e,t,n){t.isScene!==!0&&(t=dt);let r=B.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=on.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=on.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=tn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,lr),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ii(e,s),d}else s.uniforms=on.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,P),d=on.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=fn.uniform),ii(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ei(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ni(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ti(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ri(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=py.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ii(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ai(e,t,n,r,i){t.isScene!==!0&&(t=dt),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?P.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:J.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=tn.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),y=k.state.lights;if(ot===!0&&(st===!0||e!==ce)){let t=e===ce&&r.id===se;fn.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==fn.numPlanes||v.numIntersection!==fn.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ei(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?ni(r,t,i,s,h):ti(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(z.useProgram(S.program)&&(T=w=C=!0),r.id!==se&&(se=r.id,w=!0),C||ce!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(R,`projectionMatrix`,e.projectionMatrix),E.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(R,lt.setFromMatrixPosition(e.matrixWorld)),gt.logarithmicDepthBuffer&&E.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(R,`sunShadowMap`,y.state.sunShadowMap,V),y.state.directionalShadowMap.length>0&&E.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,V),y.state.spotShadowMap.length>0&&E.setValue(R,`spotShadowMap`,y.state.spotShadowMap,V),y.state.pointShadowMap.length>0&&E.setValue(R,`pointShadowMap`,y.state.pointShadowMap,V)),i.isSkinnedMesh){E.setOptional(R,i,`bindMatrix`),E.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(R,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(E.setOptional(R,i,`batchingTexture`),E.setValue(R,`batchingTexture`,i._matricesTexture,V),E.setOptional(R,i,`batchingIdTexture`),E.setValue(R,`batchingIdTexture`,i._indirectTexture,V),E.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(R,`batchingColorTexture`,i._colorsTexture,V));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&_n.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=i6()),w){if(E.setValue(R,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&oi(O,T),a&&r.fog===!0&&cn.refreshFogUniforms(O,a),cn.refreshMaterialUniforms(O,r,ge,he,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}py.upload(R,ri(v),O,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(py.upload(R,ri(v),O,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(R,`center`,i.center),E.setValue(R,`modelViewMatrix`,i.modelViewMatrix),E.setValue(R,`normalMatrix`,i.normalMatrix),E.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ir.update(n,S),ir.bind(n,S)}}return S}function oi(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,I=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,z.viewport(le),z.scissor(ue),z.setScissorTest(de),se=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else le.copy(tt).multiplyScalar(ge).floor(),ue.copy(nt).multiplyScalar(ge).floor(),de=rt;if(n!==0&&(r=re),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(le),z.scissor(ue),z.setScissorTest(de),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}se=-1};function si(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=gt.textureFormatReadable(e.format),t.__typeReadable=gt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=si(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,nr.convert(c),nr.convert(l),a)}finally{let e=L===null?null:B.get(L).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=si(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,nr.convert(l),nr.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=L===null?null:B.get(L).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await gn(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=nr.convert(t.format),_=nr.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,ie),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){I=0,oe=0,L=null,z.reset(),rr.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=J._getDrawingBufferColorSpace(e),t.unpackColorSpace=J._getUnpackColorSpace()}},o6={12:{en:`Chobits`},50:{ko:`기동전사 건담`,en:`Mobile Suit Gundam`},51:{ko:`클라나드`,en:`Clannad`},233:{en:`The Garden of Sinners: Overlooking View`},234:{en:`Air`},236:{ko:`마크로스 프론티어`,en:`Macross Frontier`},237:{ko:`공각기동대`,en:`Ghost in the Shell`},238:{ko:`이노센스`,en:`Ghost in the Shell 2: Innocence`},242:{ko:`시간을 달리는 소녀`,en:`The Girl Who Leapt Through Time`},253:{ko:`카우보이 비밥`,en:`Cowboy Bebop`},254:{ko:`사무라이 참프루`,en:`Samurai Champloo`},259:{en:`Natsume's Book of Friends, season 1`},265:{ko:`신세기 에반게리온`,en:`Neon Genesis Evangelion`},274:{ko:`카논`,en:`Kanon`},276:{ko:`러키☆스타`,en:`Lucky Star`},281:{ko:`시고후미`,en:`Shigofumi: Letters from the Departed`},282:{ko:`늑대와 향신료`,en:`Spice and Wolf`},284:{en:`Strawberry Marshmallow`},286:{en:`Mobile Suit Gundam 00, season 1`},288:{en:`Higurashi no Naku Koro ni Kai`},289:{ko:`쓰르라미 울 적에 (애니메이션)`,en:`Higurashi no Naku Koro ni`},290:{ko:`Fate/stay night`,en:`Fate/stay night`},294:{ko:`도서관 전쟁`,en:`Library War`},295:{ko:`바람계곡의 나우시카`,en:`Nausicaä of the Valley of the Wind`},297:{ko:`오네가이 티쳐`,en:`Please Teacher!`},298:{ko:`천공의 성 라퓨타`,en:`Castle in the Sky`},299:{ko:`안녕, 절망선생`,en:`Sayonara, Zetsubou-Sensei`},304:{en:`Real Drive`},306:{en:`Myself ; Yourself`},309:{en:`True Tears`},311:{ko:`센과 치히로의 행방불명`,en:`Spirited Away`},315:{ko:`강철의 연금술사`,en:`Fullmetal Alchemist`},317:{en:`Our Home's Fox Deity`},321:{ko:`기동경찰 패트레이버 극장판 2`,en:`Patlabor 2: The Movie`},324:{ko:`공각기동대 STAND ALONE COMPLEX`,en:`Ghost in the Shell: Stand Alone Complex`},325:{en:`Sekirei`},329:{en:`Melody of Oblivion`},330:{en:`Hidamari Sketch × 365`},334:{ko:`풀 메탈 패닉!`,en:`Full Metal Panic!`},337:{ko:`풀 메탈 패닉! The Second Raid`,en:`Full Metal Panic! The Second Raid`},338:{ko:`풀 메탈 패닉? 후못후`,en:`Full Metal Panic? Fumoffu`},340:{en:`Mushishi, season 1`},425:{ko:`도라에몽 노비타의 공룡`,en:`Doraemon: Nobita's Dinosaur`},436:{ko:`도라에몽 노비타의 우주개척사`,en:`Doraemon: The Records of Nobita, Spaceblazer`},437:{ko:`도라에몽 노비타의 대마경`,en:`Doraemon: Nobita and the Haunts of Evil`},438:{ko:`도라에몽 노비타의 해저귀암성`,en:`Doraemon: Nobita and the Castle of the Undersea Devil`},439:{ko:`도라에몽 노비타의 마계대모험`,en:`Doraemon: Nobita's Great Adventure into the Underworld`},440:{en:`School Rumble, season 1`},441:{ko:`도라에몽 노비타의 우주소전쟁`,en:`Doraemon: Nobita's Little Star Wars`},442:{ko:`도라에몽 노비타와 철인병단`,en:`Doraemon: Nobita and the Steel Troops`},443:{en:`Nodame Cantabile, season 1`},444:{ko:`도라에몽 노비타와 용의기사`,en:`Doraemon: Nobita and the Knights on Dinosaurs`},446:{ko:`도라에몽 노비타의 페러렐 서유기`,en:`Doraemon: The Record of Nobita's Parallel Visit to the West`},448:{ko:`도라에몽 노비타의 일본탄생`,en:`Doraemon: Nobita and the Birth of Japan`},449:{ko:`도라에몽 노비타와 동물흑성`,en:`Doraemon: Nobita and the Animal Planet`},450:{ko:`도라에몽 노비타의 도라비안 나이트`,en:`Doraemon: Nobita's Dorabian Nights`},451:{ko:`도라에몽 노비타와 구름의 왕국`,en:`Doraemon: Nobita and the Kingdom of Clouds`},452:{ko:`도라에몽 노비타와 양철의 미궁`,en:`Doraemon: Nobita and the Tin Labyrinth`},453:{ko:`도라에몽 노비타와 몽환삼검사`,en:`Doraemon: Nobita's Three Visionary Swordsmen`},455:{ko:`도라에몽 노비타의 창세일기`,en:`Doraemon: Nobita's Diary on the Creation of the World`},458:{ko:`도라에몽 노비타와 은하초특급`,en:`Doraemon: Nobita and the Galaxy Super-express`},459:{ko:`도라에몽 노비타의 태엽도시 모험기`,en:`Doraemon: Nobita and the Spiral City`},460:{ko:`도라에몽 노비타의 남해대모험`,en:`Doraemon: Nobita's Great Adventure in the South Seas`},463:{ko:`도라에몽 노비타의 우주표류기`,en:`Doraemon: Nobita Drifts in the Universe`},464:{ko:`도라에몽 노비타의 태양왕전설`,en:`Doraemon: Nobita and the Legend of the Sun King`},465:{ko:`도라에몽 노비타와 날개의 용자들`,en:`Doraemon: Nobita and the Winged Braves`},467:{en:`Bokurano`},468:{ko:`도라에몽 노비타와 로봇왕국`,en:`Doraemon: Nobita in the Robot Kingdom`},469:{ko:`도라에몽 노비타와 이상한 풍사`,en:`Doraemon: Nobita and the Windmasters`},470:{ko:`도라에몽 노비타의 완냥시공전`,en:`Doraemon: Nobita in the Wan-Nyan Spacetime Odyssey`},472:{ko:`애플시드`,en:`Appleseed`},473:{ko:`도라에몽 노비타의 공룡 2006`,en:`Doraemon: Nobita's Dinosaur 2006`},475:{ko:`도라에몽 노비타의 신 마계대모험 ~7인의 마법사~`,en:`Doraemon: Nobita's New Great Adventure into the Underworld – The Seven Magic Users`},476:{ko:`도라에몽 노비타와 초록의 거인전`,en:`Doraemon: Nobita and the Green Giant Legend`},477:{ko:`도라에몽 신 노비타의 우주개척사`,en:`Doraemon: The New Record of Nobita's Spaceblazer`},482:{en:`Antique Bakery`},485:{ko:`스즈미야 하루히의 우울`,en:`The Melancholy of Haruhi Suzumiya`},488:{en:`D.Gray-man`},490:{en:`Shakugan no Shana, season 1`},492:{en:`Blade of the Immortal`},496:{ko:`애니매트릭스`,en:`The Animatrix`},511:{en:`Nasu: A Migratory Bird with Suitcase`},514:{ko:`게드 전기 - 어스시의 전설`,en:`Tales from Earthsea`},515:{ko:`기동전함 나데시코`,en:`Martian Successor Nadesico`},529:{en:`Hataraki Man`},531:{en:`Aria the Animation`},536:{en:`Elfen Lied`},594:{en:`Kenkō Zenrakei Suieibu Umishō`},605:{ko:`고스트 바둑왕`,en:`Hikaru no Go`},696:{en:`Berserk`},697:{ko:`THE 빅오`,en:`The Big O`},698:{en:`Strike Witches`},762:{en:`Nogizaka Haruka no Himitsu, season 1`},766:{en:`The Garden of Sinners: The Hollow Shrine`},767:{en:`The Garden of Sinners: Remaining Sense of Pain`},770:{ko:`천원돌파 그렌라간`,en:`Gurren Lagann`},772:{ko:`에반게리온: 서`,en:`Evangelion: 1.0 You Are (Not) Alone`},793:{ko:`코드 기아스 반역의 를르슈`,en:`Code Geass Lelouch of the Rebellion`},798:{en:`Sola`},799:{ko:`ef - a tale of memories.`,en:`Ef: A Tale of Memories`},805:{en:`My Bride Is a Mermaid`},806:{en:`Astro Boy`},807:{en:`Someday's Dreamers II: Sora`},812:{en:`The Garden of Sinners: A Study in Murder – Part 1`},823:{ko:`명탐정 코난: 눈동자 속의 암살자`,en:`Case Closed: Captured in Her Eyes`},827:{ko:`스쿨데이즈`,en:`School Days`},836:{en:`Ai Yori Aoshi`},837:{ko:`에르고 프록시`,en:`Ergo Proxy`},840:{ko:`천년여우`,en:`Millennium Actress`},842:{ko:`크리스마스에 기적을 만날 확률`,en:`Tokyo Godfathers`},843:{ko:`망상대리인`,en:`Paranoia Agent`},847:{en:`Honey and Clover`},848:{en:`Honey and Clover`},860:{ko:`카우보이 비밥 천국의 문`,en:`Cowboy Bebop: The Movie`},875:{en:`Afro Samurai`},876:{ko:`클라나드 애프터 스토리`,en:`Clannad After Story`},899:{ko:`명탐정 코난`,en:`Detective Conan`},909:{ko:`토라도라!`,en:`Toradora!`},927:{ko:`초속 5센티미터`,en:`5 Centimeters per Second`},880:{en:`Fruits Basket`},883:{en:`Black Butler, season 1`},885:{en:`Ga-Rei: Zero`},886:{ko:`우주를 달리는 소녀`,en:`The Girl Who Leapt Through Space`},891:{en:`Natsume's Book of Friends Continued`},892:{en:`Rideback`},893:{en:`Haibane Renmei`},894:{en:`Maria Holic, season 1`},896:{en:`Hidamari Sketch`},898:{en:`Kurokami: The Animation`},902:{en:`Kannagi: Crazy Shrine Maidens`},907:{en:`Yakushiji Ryōko no Kaiki Jikenbo`},916:{en:`Mōryō no Hako`},919:{en:`Michiko & Hatchin`},921:{ko:`라스트 엑자일`,en:`Last Exile`},928:{en:`Genshiken, season 1`},970:{en:`Linebarrels of Iron`},974:{en:`Tales of the Abyss`},975:{ko:`원피스`,en:`One Piece`},976:{ko:`괴 ~아야카시~`,en:`Ayakashi: Samurai Horror Tales`},977:{en:`Azumanga Daioh`},981:{ko:`BLOOD+`,en:`Blood+`},985:{ko:`기동전사 V 건담`,en:`Mobile Suit Victory Gundam`},993:{en:`White Album`},995:{en:`Welcome to the N.H.K.`},1002:{en:`Key the Metal Idol`},1009:{en:`Neo Angelique Abyss`},1010:{en:`Mobile Suit Gundam 00 2nd Season`},1014:{ko:`어떤 마술의 금서목록`,en:`A Certain Magical Index`},1025:{en:`Rozen Maiden, season 1`},1026:{en:`Rozen Maiden: Träumend`},1027:{ko:`마이 히메`,en:`My-HiME`},1028:{ko:`마이 오토메`,en:`My-Otome`},1029:{ko:`ef - a tale of melodies.`,en:`Ef: A Tale of Melodies`},1030:{ko:`라제폰`,en:`RahXephon`},1044:{en:`Utawarerumono`},1077:{ko:`카논`,en:`Kanon`},1120:{ko:`지옥소녀 미츠가나에`,en:`Hell Girl: Three Vessels`},1131:{en:`Samurai Harem: Asu no Yoichi`},1147:{en:`Zegapain`},1260:{en:`Hell Girl, season 1`},1261:{ko:`지옥소녀 후타코모리`,en:`Hell Girl: Two Mirrors`},1262:{ko:`마법소녀 리리컬 나노하`,en:`Magical Girl Lyrical Nanoha`},1263:{en:`Magical Girl Lyrical Nanoha A's`},1264:{en:`Magical Girl Lyrical Nanoha Strikers`},1266:{ko:`교향시편 유레카 세븐`,en:`Eureka Seven`},1267:{en:`Big Windup!`},1269:{en:`Aria the Natural`},1270:{en:`Aria the Origination`},1271:{en:`Akaneiro ni Somaru Saka`},1272:{en:`Bamboo Blade`},1274:{en:`Buso Renkin`},1275:{en:`We Were There`},1306:{en:`Glass Maiden`},1307:{en:`Coyote Ragtime Show`},1309:{en:`Da Capo II`},1321:{en:`Maria-sama ga Miteru 4th Season`},1333:{en:`The Garden of Sinners: Paradox Spiral`},1377:{ko:`괭이갈매기 울 적에`,en:`Umineko When They Cry`},1415:{en:`Strawberry 100%`},1418:{ko:`매드랙스`,en:`Madlax`},1420:{en:`Pandora Hearts`},1421:{en:`Valkyria Chronicles`},1424:{ko:`케이온!`,en:`K-On!`},1606:{ko:`스즈미야 하루히의 우울`,en:`The Melancholy of Haruhi Suzumiya`},6049:{ko:`엔드 오브 에반게리온`,en:`The End of Evangelion`},1428:{ko:`강철의 연금술사 BROTHERHOOD`,en:`Fullmetal Alchemist: Brotherhood`},1429:{en:`Sengoku Basara: Samurai Kings`},1436:{en:`Asura Cryin', season 1`},1444:{en:`Saki`},1445:{ko:`샹그리라`,en:`Shangri-La`},1450:{en:`First Love Limited`},1451:{ko:`동쪽의 에덴`,en:`Eden of the East`},1452:{en:`Guin Saga`},1453:{ko:`소녀혁명 우테나`,en:`Revolutionary Girl Utena`},1455:{en:`Chrome Shelled Regios`},1456:{en:`Erin`},1461:{en:`Mushi-Uta`},1466:{en:`07-Ghost`},1487:{en:`Ouran High School Host Club`},1505:{en:`Ristorante Paradiso`},1511:{ko:`치즈 스위트 홈`,en:`Chi's Sweet Home`},1512:{ko:`늑대와 향신료`,en:`Spice and Wolf`},1515:{en:`Kodocha`},1600:{ko:`블리치`,en:`Bleach`},1625:{en:`Kaiba`},1638:{en:`Amatsuki`},1671:{ko:`바케모노가타리`,en:`Bakemonogatari`},1688:{en:`Over Drive`},1703:{en:`Junjō Romantica, season 1`},1704:{ko:`헌터 × 헌터`,en:`Hunter × Hunter`},1707:{ko:`구름의 저편, 약속의 장소`,en:`The Place Promised in Our Early Days`},1729:{en:`GA Geijutsuka Art Design Class`},1730:{ko:`알기 쉬운 현대마법`,en:`Modern Magic Made Simple`},1731:{en:`Taishō Baseball Girls`},1743:{ko:`도쿄 매그니튜드 8.0`,en:`Tokyo Magnitude 8.0`},1748:{en:`Black Butler II`},1758:{en:`Sweet Blue Flowers`},1759:{en:`Psalms of Planets Eureka Seven: Good Night, Sleep Tight, Young Lovers`},1761:{ko:`엘리먼트 헌터`,en:`Element Hunters`},1763:{en:`Genesis of Aquarion`},1772:{en:`Kyōran Kazoku Nikki`},1773:{ko:`데스노트`,en:`Death Note`},1774:{ko:`벡실 2077 일본쇄국`,en:`Vexille`},1779:{en:`Needless`},1788:{en:`Flag`},1804:{en:`Tokimeki Memorial Only Love`},1805:{en:`Gungrave`},1822:{ko:`카나메모`,en:`Kanamemo`},1838:{en:`Ballad of a Shinigami`},1839:{en:`Hanbun no Tsuki ga Noboru Sora`},1849:{ko:`케로로 중사`,en:`Sgt. Frog`},1851:{ko:`엔젤 비트`,en:`Angel Beats!`},1852:{ko:`오네가이 트윈즈`,en:`Please Twins!`},1856:{en:`The Twelve Kingdoms`},1860:{ko:`기동전사 건담 SEED`,en:`Mobile Suit Gundam SEED`},1861:{ko:`기동전사 건담 SEED DESTINY`,en:`Mobile Suit Gundam SEED Destiny`},1871:{ko:`원피스 - 네지마키 섬의 모험`,en:`One Piece: Clockwork Island Adventure`},1877:{en:`School Rumble: Extra Class`},1878:{en:`School Rumble: 2nd Semester`},1879:{en:`School Rumble: 3rd Semester`},1890:{ko:`파이널 판타지 VII 어드벤트 칠드런`,en:`Final Fantasy VII: Advent Children`},1894:{ko:`용자왕 가오가이가`,en:`The King of Braves GaoGaiGar`},1899:{ko:`진월담 월희`,en:`Tsukihime, Lunar Legend`},1901:{ko:`원피스 - 진귀한 동물의 섬 쵸파왕국`,en:`One Piece: Chopper's Kingdom on the Island of Strange Animals`},1905:{ko:`썸머 워즈`,en:`Summer Wars`},1906:{en:`Yami to Bōshi to Hon no Tabibito`},1912:{ko:`사무라이 7`,en:`Samurai 7`},1920:{en:`Glass Fleet`},1924:{ko:`블리치: The DiamondDust Rebellion 또 하나의 빙륜환`,en:`Bleach: The DiamondDust Rebellion`},1926:{en:`Chrono Crusade`},1930:{en:`Peacemaker Kurogane`},1931:{en:`Saikano`},1934:{en:`Chūka Ichiban!`},1936:{ko:`별의 목소리`,en:`Voices of a Distant Star`},1937:{ko:`무한의 리바이어스`,en:`Infinite Ryvius`},1939:{en:`The Prince of Tennis`},1940:{ko:`카드캡터 사쿠라`,en:`Cardcaptor Sakura`},1942:{ko:`극장판 카드캡터 사쿠라: 봉인된 카드`,en:`Cardcaptor Sakura Movie 2: The Sealed Card`},1950:{en:`Piano: The Melody of a Young Girl's Heart`},1951:{ko:`위치 헌터 로빈`,en:`Witch Hunter Robin`},1952:{ko:`CANAAN`,en:`Canaan`},1953:{en:`Pet Shop of Horrors`},1954:{ko:`신세기 사이버 포뮬러`,en:`Future GPX Cyber Formula`},1959:{en:`Monster`},1961:{ko:`유리가면`,en:`Glass Mask`},1962:{en:`Havoc in Heaven`},1964:{en:`Emma – A Victorian Romance`},1965:{en:`Emma - A Victorian Romance: Second Act`},1966:{en:`Nodame Cantabile: Paris-hen`},1967:{en:`Heroic Age`},1970:{en:`Vampire Knight`},1973:{ko:`우주용사 씽씽캅`,en:`Mashin Hero Wataru 2`},1976:{en:`Moribito: Guardian of the Spirit`},1978:{en:`D.N.Angel`},1979:{ko:`꾸러기 수비대`,en:`Juuni Senshi Bakuretsu Eto Ranger`},1981:{ko:`신비한 바다의 나디아`,en:`Nadia: The Secret of Blue Water`},1982:{ko:`트리니티 블러드`,en:`Trinity Blood`},1983:{ko:`울프스 레인`,en:`Wolf's Rain`},1986:{en:`Jyu-Oh-Sei`},1989:{en:`Uta Kata`},1995:{ko:`원피스 - 기계태엽성의 메카거병`,en:`One Piece: The Giant Mechanical Soldier of Karakuri Castle`},2010:{en:`The Story of Saiunkoku, season 1`},2042:{ko:`새콤달콤 오렌지 로드`,en:`Kimagure Orange Road`},2046:{ko:`왕립우주군~오네아미스의 날개~`,en:`Royal Space Force: The Wings of Honnêamise`},2049:{en:`Kare Kano`},2060:{en:`Sakura Wars`},2063:{en:`Da Capo`},2077:{en:`Comic Party`},2079:{en:`Comic Party Revolution`},2080:{en:`Ah! My Goddess: The Movie`},2082:{en:`Rec`},2083:{ko:`슈발리에`,en:`Le Chevalier D'Eon`},2088:{en:`Sōten Kōro`},2089:{en:`Itazura na Kiss`},2090:{en:`Black Blood Brothers`},2092:{en:`Scrapped Princess`},2093:{en:`Hanasakeru Seishōnen`},2094:{en:`Slayers, season 1`},2096:{en:`Slayers Next`},2097:{en:`Slayers Try`},2098:{ko:`겐지 이야기 천년기 Genji`,en:`Genji Monogatari Sennenki`},2103:{ko:`드래곤볼 改`,en:`Dragon Ball Z Kai`},2121:{en:`Love Hina`},2126:{en:`Midori Days`},2127:{en:`Air in Summer`},2129:{en:`Kämpfer`},2141:{en:`Mahoromatic`},2158:{en:`Makai Senki Disgaea`},2166:{en:`KochiKame: Tokyo Beat Cops`},2167:{en:`This Ugly yet Beautiful World`},2173:{en:`Loveless`},2174:{en:`Spiral: The Bonds of Reasoning`},2175:{en:`The Skull Man`},2216:{en:`Hellsing`},2220:{en:`Mojacko`},2225:{en:`The Garden of Sinners: Oblivion Recording`},2257:{en:`Gakuen Alice`},2274:{ko:`빛과 물의 다프네`,en:`Daphne in the Brilliant Blue`},2281:{ko:`바텐더`,en:`Bartender`},2282:{en:`Starship Operators`},2286:{en:`Nabari no Ou`},2293:{en:`Elemental Gelade`},2299:{en:`Aquatic Language`},2300:{ko:`블랙캣`,en:`Black Cat`},2314:{en:`Noein`},2326:{en:`Stellvia`},2328:{ko:`메트로폴리스`,en:`Metropolis`},2333:{en:`Nagasarete Airantō`},2411:{ko:`건방진 천사`,en:`Cheeky Angel`},2412:{en:`Wangan Midnight`},2414:{ko:`작은 눈의 요정 슈가`,en:`A Little Snow Fairy Sugar`},2440:{en:`Argento Soma`},2451:{ko:`신무월의 무녀`,en:`Kannazuki no Miko`},2453:{en:`Black Rock Shooter`},2461:{en:`Gag Manga Biyori`},2464:{en:`Arakawa Under the Bridge, season 1`},2469:{ko:`에어 기어`,en:`Air Gear`},2471:{en:`Kamen no Maid Guy`},2474:{ko:`로자리오와 뱀파이어`,en:`Rosario + Vampire`},2476:{en:`Tegami Bachi, season 1`},2477:{ko:`괴담 레스토랑`,en:`Kaidan Restaurant`},2478:{en:`Kobato`},2481:{ko:`테카맨 블레이드`,en:`Tekkaman Blade`},2482:{en:`Kodomo no Jikan`},2496:{ko:`모노노케`,en:`Mononoke`},2531:{ko:`공중그네`,en:`Kūchū Buranko`},2567:{ko:`학생회의 일존`,en:`Student Council's Discretion`},2582:{ko:`시리얼 익스페러먼츠 레인`,en:`Serial Experiments Lain`},2585:{ko:`어떤 과학의 초전자포`,en:`A Certain Scientific Railgun`},2608:{en:`Nogizaka Haruka no Himitsu: Purezza`},2610:{en:`Asura Cryin', season 2`},2617:{ko:`하늘의 유실물`,en:`Heaven's Lost Property`},2643:{ko:`후타코이 얼터너티브`,en:`Futakoi Alternative`},2661:{en:`Whispered Words`},2696:{en:`Damekko Dōbutsu`},2710:{ko:`풍인물어`,en:`Windy Tales`},2712:{ko:`바람의 검심`,en:`Rurouni Kenshin`},2725:{en:`Yumeiro Patissiere`},2726:{en:`Kiddy Girl-and`},2734:{en:`Planetes`},2741:{ko:`터치`,en:`Touch`},2771:{en:`The Sacred Blacksmith`},2774:{ko:`신기동전기 건담 W`,en:`Mobile Suit Gundam Wing`},2776:{en:`Eyeshield 21`},2784:{ko:`이누야샤`,en:`Inuyasha`},2788:{en:`Phantom Thief Jeanne`},2790:{en:`Kimi ni Todoke`},2794:{en:`Alien Nine`},2810:{en:`Kanokon`},2842:{en:`Yukikaze`},2859:{en:`Tales of Vesperia: The First Strike`},2877:{en:`Best Student Council`},2881:{en:`Living for the Day After Tomorrow`},2882:{en:`Aoi Bungaku`},2908:{ko:`어둠의 후예`,en:`Descendants of Darkness`},2909:{en:`Ai no Kusabi`},2910:{en:`Ai no Kusabi`},2912:{en:`Gravitation`},2914:{en:`Mirage of Blaze`},2921:{en:`Maison Ikkoku`},2934:{en:`Kurozuka`},2935:{en:`Najica Blitz Tactics`},2936:{ko:`창궁의 파프너`,en:`Fafner in the Azure`},2937:{en:`Shuffle!`},2939:{en:`Witchblade`},2940:{en:`Love Com`},2942:{en:`Hyakko`},2971:{ko:`명탐정 코난: 천국으로의 카운트다운`,en:`Case Closed: Countdown to Heaven`},2972:{ko:`명탐정 코난: 베이커가의 망령`,en:`Case Closed: The Phantom of Baker Street`},2975:{ko:`명탐정 코난: 수평선상의 음모`,en:`Detective Conan: Strategy Above the Depths`},2979:{en:`The King of Braves GaoGaiGar Final`},2982:{en:`Rental Magica`},3011:{en:`Ayakashi`},3013:{en:`Good Luck! Ninomiya-kun`},3019:{ko:`포켓몬스터`,en:`Pokémon`},3020:{ko:`포켓몬스터 AG`,en:`Pokémon the Series: Ruby and Sapphire`},3054:{en:`Magical Witch Punie-chan`},3059:{en:`Bludgeoning Angel Dokuro-Chan`},3060:{en:`Bludgeoning Angel Dokuro-Chan 2`},3069:{ko:`쥬로링 동물탐정`,en:`Anyamaru Tantei Kiruminzuu`},3090:{en:`Dōjin Work`},3100:{en:`Kujibiki Unbalance`},3102:{en:`Kujibiki Unbalance`},3128:{ko:`디지몬 어드벤처`,en:`Digimon Adventure`},3129:{ko:`파워 디지몬`,en:`Digimon Adventure 02`},3130:{ko:`디지몬 테이머즈`,en:`Digimon Tamers`},3131:{ko:`디지몬 프론티어`,en:`Digimon Frontier`},3132:{ko:`디지몬 세이버즈`,en:`Digimon Data Squad`},3134:{ko:`디지몬 어드벤처 우리들의 워 게임!`,en:`Digimon Adventure: Our War Game!`},3136:{en:`Digimon Adventure 02: Revenge of Diaboromon`},3148:{en:`Magical Circle Guru Guru`},3152:{en:`Binchō-tan`},3156:{en:`Kekkaishi`},3157:{en:`The Law of Ueki`},3164:{en:`Tactics`},3166:{ko:`초시공요새 마크로스`,en:`Super Dimension Fortress Macross`},3169:{ko:`마크로스 7`,en:`Macross 7`},3183:{en:`Book Girl`},3188:{en:`Fantastic Children`},3241:{en:`Dance in the Vampire Bund`},3271:{ko:`아이돌마스터 XENOGLOSSIA`,en:`Idolmaster: Xenoglossia`},3291:{en:`Haré+Guu`},3292:{en:`Haré+Guu Deluxe`},3293:{en:`Haré+Guu Final`},3302:{ko:`에반게리온: 파`,en:`Evangelion: 2.0 You Can (Not) Advance`},3324:{ko:`마인드 게임`,en:`Mind Game`},3326:{en:`Baka to Test to Shōkanjū, season 1`},3327:{en:`Sekirei: Pure Engagement`},3357:{en:`Fighting Beauty Wulong, season 1`},3375:{ko:`스즈미야 하루히의 소실`,en:`The Disappearance of Haruhi Suzumiya`},3395:{en:`Someday's Dreamers`},3400:{en:`Venus Versus Virus`},3407:{ko:`라그나로크 디 애니메이션`,en:`Ragnarok the Animation`},3410:{ko:`에어`,en:`Air`},3413:{en:`Kyō no Go no Ni`},3423:{en:`The Garden of Sinners: A Study in Murder – Part 2`},3428:{ko:`바쿠만`,en:`Bakuman`},3429:{en:`Otogi Zoshi`},3444:{en:`Ōkami Kakushi`},3449:{en:`Omamori Himari`},3471:{en:`Katanagatari`},3477:{ko:`소·라·노·오·토`,en:`Sound of the Sky`},3478:{en:`Nodame Cantabile: Finale`},3479:{en:`The Qwaser of Stigmata`},3483:{ko:`우주전함 야마토 부활편`,en:`Space Battleship Yamato: Resurrection`},3484:{ko:`Fate/stay night UNLIMITED BLADE WORKS`,en:`Fate/stay night: Unlimited Blade Works`},3485:{ko:`마법소녀 리리컬 나노하 The MOVIE 1st`,en:`Mahou Shoujo Lyrical Nanoha: The Movie 1st`},3489:{en:`El Cazador de la Bruja`},3496:{ko:`공주님 조심하세요`,en:`Hime-sama Goyōjin`},3499:{en:`WXIII: Patlabor the Movie 3`},3515:{ko:`파이어볼`,en:`Fireball`},3553:{ko:`턴에이 건담`,en:`Turn A Gundam`},3612:{en:`Saint October`},3621:{en:`Ronin Warriors`},3622:{en:`Hidamari Sketch × Hoshimittsu`},3631:{ko:`동쪽의 에덴 극장판 1: 더 킹 오브 에덴`,en:`Eden of the East: The King of Eden`},3633:{ko:`기동신세기 건담 X`,en:`After War Gundam X`},3652:{en:`The Good Witch of the West`},3653:{en:`Avenger`},3690:{en:`Sister Princess`},3711:{ko:`유희왕 GX`,en:`Yu-Gi-Oh! GX`},3743:{en:`Red Garden`},3745:{en:`Yozakura Quartet`},3751:{en:`DNA²`},3752:{en:`DNA²`},3754:{ko:`금색의 갓슈!!`,en:`Zatch Bell!`},3755:{en:`Simoun`},3758:{en:`The SoulTaker`},3761:{ko:`케로로 중사 극장판 1기 - 최종병기 키루루`,en:`Keroro Gunsō the Super Movie`},3765:{ko:`케로로 더 무비: 기적의 사차원섬`,en:`Keroro Gunso the Super Movie: Creation! Ultimate Keroro, Wonder Space-Time Island`},3773:{ko:`썬더일레븐 (애니메이션)`,en:`Inazuma Eleven`},3774:{ko:`케이온!!`,en:`K-On!!`},3780:{en:`Book Girl Today's Snack: First Love`},3815:{en:`Kiddy Grade`},3816:{en:`Initial D Fourth Stage`},3819:{en:`The Tales of Effendi`},3825:{en:`Speed Grapher`},3841:{en:`Phanton Thief Reinya`},3846:{ko:`피아노의 숲`,en:`Piano Forest`},3847:{en:`Origin: Spirits of the Past`},3848:{en:`Hanamaru Kindergarten`},3856:{en:`Kite Liberator`},3891:{en:`Hatenkō Yūgi`},3892:{en:`Kaiji: Ultimate Survivor`},3893:{en:`Casshern Sins`},3948:{en:`My-Otome 0: S.ifr`},3974:{ko:`솔티레이`,en:`Solty Rei`},3994:{en:`Sketchbook ~full color's~`},4006:{en:`Steel Angel Kurumi`},4010:{en:`Shigurui`},4011:{en:`Angelic Layer`},4014:{ko:`스트레인저 무황인담`,en:`Sword of the Stranger`},4015:{en:`Divergence Eve`},4019:{en:`The Tatami Galaxy`},4020:{en:`Giant Killing`},4035:{en:`Beck`},4039:{ko:`전력토끼`,en:`Zenryoku Usagi`},4041:{ko:`다치구이시 열전`,en:`Tachiguishi-Retsuden`},4046:{en:`Master Keaton`},4047:{en:`Carried by the Wind: Tsukikage Ran`},4075:{en:`Now and Then, Here and There`},4079:{en:`Betrayal Knows My Name`},4123:{en:`Heat Guy J`},4140:{en:`Kurau Phantom Memory`},4144:{en:`Xenosaga: The Animation`},4163:{ko:`카레이도 스타`,en:`Kaleido Star`},4190:{en:`Shaman King`},4195:{en:`Intrigue in the Bakumatsu – Irohanihoheto`},4200:{en:`The Tiger Prowess`},4212:{ko:`기동무투전 G 건담`,en:`Mobile Fighter G Gundam`},4213:{ko:`기동전사 건담 ZZ`,en:`Mobile Suit Gundam ZZ`},4214:{en:`Maria-sama ga Miteru`},4215:{en:`Maria-sama ga Miteru: Haru`},4216:{en:`Maria-sama ga Miteru 3rd Season`},4217:{en:`Oh My Goddess!, season 1`},4237:{en:`Kemonozume`},4243:{ko:`빛의 전사 프리큐어`,en:`Pretty Cure`},4274:{en:`Mardock Scramble: The First Compression`},4284:{en:`Kiss×sis`},4285:{en:`Night Raid 1931`},4290:{en:`B Gata H Kei`},4291:{en:`Demon King Daimao`},4292:{en:`Mayoi Neko Overrun!`},4301:{en:`Crest of the Stars`},4312:{en:`Heroman`},4328:{en:`House of Five Leaves`},4330:{ko:`매직 쾌두`,en:`Magic Kaito`},4370:{en:`Maburaho`},4371:{en:`Tenjho Tenge`},4400:{en:`Lost Universe`},4406:{en:`Record of Lodoss War`},4466:{en:`Vampire Princess Miyu`},4471:{ko:`폭렬천사`,en:`Burst Angel`},4475:{ko:`극장판 은혼: 신역홍앵편`,en:`Gintama: The Movie`},4486:{en:`Tono to Issho`},4507:{en:`Fushigi Yûgi`},4542:{en:`Pita-Ten`},4543:{ko:`꼬마공주 유시`,en:`Petite Princess Yucie`},4558:{ko:`도라에몽 노비타의 인어대해전`,en:`Doraemon: Nobita's Great Battle of the Mermaid King`},4562:{en:`Reborn!`},4583:{ko:`기동전사 건담 역습의 샤아`,en:`Mobile Suit Gundam: Char's Counterattack`},4588:{en:`Princess Resurrection`},4631:{ko:`디지몬 크로스워즈`,en:`Digimon Fusion`},4634:{en:`Galaxy Angel`},4653:{ko:`천공전기 슈라토`,en:`Legend of Heavenly Sphere Shurato`},4686:{en:`Twin Spica`},4884:{en:`Rainbow Sea`},5087:{ko:`잃어버린 마법의 섬 홋타라케`,en:`Oblivion Island: Haruka and the Magic Mirror`},5230:{ko:`록맨 에그제`,en:`MegaMan NT Warrior`},5332:{en:`Togainu no Chi`},5378:{ko:`기동전사 Z 건담: 별을 잇는 자`,en:`Mobile Suit Zeta Gundam: A New Translation: Heir to the Stars`},5421:{en:`Brave Story`},5436:{ko:`내 여동생이 이렇게 귀여울 리가 없어`,en:`Ore no Imōto ga Konna ni Kawaii Wake ga Nai`},5467:{ko:`슈퍼 그랑죠`,en:`Madö King Granzört`},5474:{en:`Nura: Rise of the Yokai Clan, season 1`},5475:{en:`Psychic Squad`},5487:{ko:`알프스 소녀 하이디`,en:`Heidi, Girl of the Alps`},5490:{en:`Pumpkin Scissors`},5647:{ko:`학원묵시록`,en:`Highschool of the Dead`},5649:{en:`Seitokai Yakuindomo, season 1`},5650:{en:`Shukufuku no Campanella`},5651:{en:`Strike Witches 2`},5653:{en:`Shiki`},5654:{en:`The Legend of the Legendary Heroes`},5658:{en:`Mitsudomoe`},5694:{ko:`프린세스 츄츄`,en:`Princess Tutu`},5779:{en:`Psychic Detective Yakumo`},5874:{en:`Saikano: Another Love Song`},5910:{en:`Hitohira`},5964:{en:`Human Crossing`},5972:{ko:`극장판 기동전사 건담00`,en:`Mobile Suit Gundam 00 the Movie: A Wakening of the Trailblazer`},5976:{en:`The World God Only Knows, season 1`},6375:{en:`Ceres, Celestial Legend`},6389:{en:`He Is My Master`},6390:{ko:`유희왕 듀얼몬스터즈`,en:`Yu-Gi-Oh! Duel Monsters`},6414:{en:`Chocotto Sister`},6501:{en:`Flame of Recca`},6593:{en:`Zenki`},6804:{en:`Tide-Line Blue`},6811:{ko:`해파리 공주`,en:`Princess Jellyfish`},6812:{en:`Book Girl Memoir I: Prelude to the Dream Girl`},6813:{en:`Book Girl Memoir II: Requiem of the Sky Dancing Angel`},6814:{en:`Book Girl Memoir III: Rhapsody of the Maiden in Love`},6819:{ko:`마루 밑 아리에티`,en:`Arrietty`},6849:{en:`Potemayo`},6858:{en:`Otome Yōkai Zakuro`},6880:{en:`Time of Eve: The Movie`},6937:{en:`Magical Shopping Arcade Abenobashi`},6973:{en:`Boys Be...`},7075:{en:`Blue Gender`},7107:{ko:`마법소녀 프리티사미`,en:`Magical Project S`},7108:{ko:`H2`,en:`H2`},7145:{en:`Area 88`},7157:{en:`Yosuga no Sora`},7159:{en:`Trigun`},7160:{en:`Ginban Kaleidoscope`},7206:{en:`Golden Boy`},7217:{ko:`겟백커스`,en:`GetBackers`},7218:{en:`Zombie-Loan`},7244:{en:`Monochrome Factor`},7320:{en:`Oruchuban Ebichu`},7348:{ko:`스타 드라이버 빛의 타쿠토`,en:`Star Driver`},7376:{en:`Kishin Taisen Gigantic Formula`},7397:{en:`Binbō Shimai Monogatari`},7408:{en:`Dear Brother`},7570:{en:`Devil Lady`},7597:{en:`Oh! Edo Rocket`},7617:{en:`Shattered Angels`},7618:{en:`Ninja Nonsense`},7620:{en:`Mokke`},7621:{en:`Yume Tsukai`},7667:{en:`What's Michael?`},7806:{en:`Mahoraba: Heartful days`},7835:{en:`Indian Summer`},7844:{en:`Fortune Arterial: Akai Yakusoku`},7880:{en:`Paradise Kiss`},7883:{en:`And Yet The Town Moves`},7904:{ko:`마법소녀대 아루스`,en:`Tweeny Witches`},7905:{en:`Tweeny Witches: The Adventures`},7931:{en:`Overman King Gainer`},7941:{en:`Shining Tears X Wind`},8081:{en:`Arakawa Under the Bridge, season 2`},8181:{ko:`지니어스 파티`,en:`Genius Party`},8218:{ko:`프랙탈`,en:`Fractale`},8227:{en:`Kashimashi: Girl Meets Girl`},8247:{ko:`떴다! 방울이`,en:`Tama and Friends`},8249:{ko:`무책임 함장 테일러`,en:`The Irresponsible Captain Tylor`},8290:{ko:`이니셜D`,en:`Initial D First Stage`},8292:{en:`Outlaw Star`},8293:{en:`Shion no Ō`},8294:{en:`Gallery Fake`},8295:{ko:`사모님은 여고생`,en:`Oku-sama wa Joshi Kōsei`},8296:{en:`To Heart`},8298:{en:`Geneshaft`},8380:{ko:`프로젝트 A코`,en:`Project A-ko`},8386:{ko:`북두의 권`,en:`Fist of the North Star`},8392:{en:`Karl to Fushigi na Tō`},8401:{ko:`포켓몬스터 베스트위시`,en:`Pokémon the Series: Black & White`},8402:{ko:`팬티 앤드 스타킹 위드 가터벨트`,en:`Panty & Stocking with Garterbelt`},8413:{ko:`마하특급 델타트레인`,en:`Denkō Chō Tokkyū Hikarian`},8465:{en:`Planzet`},8474:{en:`Wandering Son`},8539:{en:`Gun Sword`},8590:{en:`Winter Garden`},8591:{en:`Misaki Chronicles`},8622:{en:`Moomin`},8637:{en:`Kyō, Koi o Hajimemasu`},8700:{ko:`반드레드`,en:`Vandread`},8719:{en:`Soul Hunter`},8803:{ko:`유유백서`,en:`Yu Yu Hakusho`},8805:{en:`Yu Yu Hakusho: The Movie`},8881:{en:`Clamp School Detectives`},8882:{ko:`마법의 스테이지 팬시라라`,en:`Fancy Lala`},8982:{ko:`짱구는 못말려 극장판: 폭풍을 부르는 정글`,en:`Crayon Shin-chan: Jungle That Invites Storm`},8986:{ko:`짱구는 못말려 극장판: 어른 제국의 역습`,en:`Crayon Shin-chan: Fierceness That Invites Storm! The Adult Empire Strikes Back`},8987:{ko:`짱구는 못말려 극장판: 태풍을 부르는 장엄한 전설의 전투`,en:`Crayon Shin-chan: Fierceness That Invites Storm! The Battle of the Warring States`},8989:{ko:`짱구는 못말려 극장판: 태풍을 부르는 영광의 불고기 로드`,en:`Crayon Shin-chan: Fierceness That Invites Storm! Yakiniku Road of Honor`},8990:{en:`Dream Eater Merry`},8991:{ko:`짱구는 못말려 극장판: 폭풍을 부르는 석양의 떡잎마을 방범대`,en:`Crayon Shin-chan: Fierceness That Invites Storm! The Kasukabe Boys of the Evening Sun`},8993:{ko:`짱구는 못말려 극장판: 부리부리 3분 대작전`,en:`Crayon Shin-chan: The Legend Called Buri Buri 3 Minutes Charge`},8995:{ko:`짱구는 못말려 극장판: 전설을 부르는 춤을 춰라, 아미고!`,en:`Crayon Shin-chan: The Legend Called: Dance! Amigo!`},8996:{ko:`짱구는 못말려 극장판: 태풍을 부르는 노래하는 엉덩이 폭탄!`,en:`Crayon Shin-chan: Fierceness That Invites Storm! The Singing Buttocks Bomb`},8997:{ko:`짱구는 못말려 극장판: 엄청난 태풍을 부르는 금창의 용사`,en:`Crayon Shin-chan: Fierceness That Invites Storm! The Hero of Kinpoko`},8998:{ko:`짱구는 못말려 극장판: 포효하라! 떡잎 야생왕국`,en:`Crayon Shin-chan: Roar! Kasukabe Wild Kingdom`},8999:{ko:`짱구는 못말려 극장판: 초시공! 태풍을 부르는 나의 신부`,en:`Crayon Shin-chan: Super-Dimension! The Storm Called My Bride`},9005:{ko:`드래곤볼 Z`,en:`Dragon Ball Z`},9266:{ko:`꿈의 크레용 왕국`,en:`Yume no Crayon Oukoku`},9271:{ko:`오자루마루`,en:`Ojarumaru`},9272:{en:`Legend of Basara`},9302:{ko:`큐티 하니`,en:`Cutie Honey`},9304:{en:`Cat's Eye`},9348:{en:`Beyblade, season 1`},9425:{en:`Princess Princess`},9428:{en:`Shokupan Mimi`},9470:{ko:`라쿠고 천녀 오유이`,en:`Rakugo Tennyo Oyui`},9472:{en:`Moshidora`},9540:{ko:`잇큐씨`,en:`Ikkyū-san`},9564:{ko:`내일의 나쟈`,en:`Ashita no Nadja`},9565:{ko:`드래곤볼`,en:`Dragon Ball`},9566:{ko:`드래곤볼 GT`,en:`Dragon Ball GT`},9568:{en:`Initial D Second Stage`},9569:{en:`Initial D Third Stage`},9571:{ko:`레 미제라블 소녀 코제트`,en:`Les Misérables: Shōjo Cosette`},9572:{ko:`달타냥의 모험`,en:`The Three Musketeers`},9588:{en:`The Kindaichi Case Files`},9605:{ko:`아 여신님 각자의 날개`,en:`Oh! My Goddess, season 2`},9617:{ko:`성계의 전기`,en:`Banner of the Stars`},9622:{ko:`기동전사 Z 건담`,en:`Mobile Suit Zeta Gundam`},9716:{en:`Softenni`},9717:{ko:`마법소녀 마도카☆마기카`,en:`Puella Magi Madoka Magica`},9726:{en:`Maria Holic: Alive`},9731:{en:`Koi Kaze`},9779:{en:`Beelzebub`},9781:{en:`Gosick`},9800:{en:`Infinite Stratos, season 1`},9801:{en:`I Don't Like You at All, Big Brother!`},9840:{en:`Kuiba`},9853:{en:`Level E`},9874:{ko:`명탐정 번개`,en:`Sherlock Hound`},9908:{en:`Porphy no Nagai Tabi`},9911:{ko:`별을 쫓는 아이`,en:`Children Who Chase Lost Voices`},9912:{ko:`일상`,en:`Nichijou`},10639:{ko:`페이트/제로`,en:`Fate/Zero`},10040:{en:`Freezing - season 1`},10071:{en:`Mitsudomoe Zōryōchū!`},10099:{en:`Ghost Slayers Ayashi`},10158:{en:`R-15`},10160:{en:`Sugar Sugar Rune`},10180:{en:`Karin`},10181:{en:`Animal Yokochō`},10213:{ko:`우리들에게 날개는 없다`,en:`We Without Wings`},10226:{ko:`비탄의 아리아`,en:`Aria the Scarlet Ammo`},10227:{en:`A Channel`},10238:{ko:`무인행성 서바이브`,en:`Uninhabited Planet Survive!`},10243:{en:`The World's Greatest First Love`},10246:{en:`Kamisama Kazoku`},10262:{ko:`푸른 망아지 브링크`,en:`Blue Blink`},10275:{en:`Jing: King of Bandits, Season 1`},10276:{ko:`스크라이드`,en:`s-CRY-ed`},10278:{ko:`도그 데이즈`,en:`Dog Days`},10283:{en:`The Everyday Tales of a Cat God`},10306:{en:`Dancouga Nova – Super God Beast Armor`},10338:{en:`Sket Dance`},10339:{en:`Blue Exorcist, season 1`},10374:{ko:`플랜더스의 개`,en:`Dog of Flanders`},10375:{ko:`전설거신 이데온`,en:`Space Runaway Ideon`},10377:{en:`Ground Control to Psychoelectric Girl`},10378:{ko:`천공의 에스카플로네`,en:`The Vision of Escaflowne`},10379:{ko:`장갑기병 보톰즈`,en:`Armored Trooper VOTOMS`},10380:{ko:`Steins;Gate`,en:`Steins;Gate`},10381:{en:`Deadman Wonderland`},10384:{ko:`30세의 보건 체육`,en:`30-sai no Hoken Taiiku`},10388:{ko:`시끌별 녀석들`,en:`Urusei Yatsura`},10389:{ko:`미래소년 코난`,en:`Future Boy Conan`},10390:{en:`Mazinger Z`},10391:{en:`City Hunter, season 1`},10392:{en:`Galaxy Express 999`},10393:{ko:`우주전함 야마토`,en:`Space Battleship Yamato`},10394:{en:`Brain Powerd`},10395:{ko:`로미오의 푸른 하늘`,en:`Romeo and the Black Brothers`},10396:{ko:`절대무적 라이징오`,en:`Matchless Raijin-Oh`},10397:{en:`Gamba no Bōken`},10398:{en:`Gene Diver`},10400:{en:`El-Hazard: The Wanderers`},10401:{ko:`봄버맨 제터스`,en:`Bomberman Jetters`},10402:{ko:`성전사 단바인`,en:`Aura Battler Dunbine`},10403:{en:`Shingu: Secret of the Stellar Wars`},10404:{en:`Ashita no Joe, season 1`},10405:{en:`Getter Robo`},10406:{en:`Full Moon o Sagashite`},10409:{en:`Akazukin Chacha`},10411:{ko:`길가메시`,en:`Gilgamesh`},10413:{en:`Battle Athletes Victory`},10416:{en:`Texhnolyze`},10417:{en:`Betterman`},10418:{en:`Gear Fighter Dendoh`},10419:{en:`Hajime no Ippo`},10420:{en:`Brigadoon`},10421:{ko:`조이드 제네시스`,en:`Zoids: Genesis`},10422:{en:`Excel Saga`},10436:{en:`Hyouge Mono`},10440:{ko:`그날 본 꽃의 이름을 우리는 아직 모른다`,en:`Anohana`},10460:{en:`A Dark Rabbit Has Seven Lives`},10461:{en:`The Magic of Chocolate`},10463:{en:`Coppelion`},10506:{en:`Lamune`},10507:{ko:`파이널 어프로치`,en:`Final Approach`},10508:{ko:`스즈카`,en:`Suzuka`},10509:{en:`DearS`},10560:{ko:`천사소녀 새롬이`,en:`Creamy Mami, the Magic Angel`},10561:{ko:`야다몽`,en:`Yadamon`},10578:{en:`Gasaraki`},10595:{en:`Ramen Fighter Miki`},10609:{en:`Hoshizora e Kakaru Hashi`},10649:{ko:`루 가루: 기피 해야 할 늑대`,en:`Loups=Garous`},10704:{en:`Kenichi: The Mightiest Disciple`},10739:{en:`The World God Only Knows II`},10742:{en:`Yondemasuyo, Azazel-san`},10748:{en:`Gad Guard`},10760:{ko:`유희왕 ZEXAL`,en:`Yu-Gi-Oh! Zexal`},10782:{en:`Trigun: Badlands Rumble`},10799:{ko:`강철의 연금술사: 미로스의 성스러운 별`,en:`Fullmetal Alchemist: The Sacred Star of Milos`},10829:{en:`The Princess and the Pilot`},10840:{en:`Berserk: The Golden Age Arc I – The Egg of the King`},10842:{ko:`NO. 6`,en:`No. 6`},10843:{en:`Bunny Drop`},10844:{ko:`C`,en:`C`},10852:{en:`Air Master`},10933:{en:`Judo Boy`},10944:{ko:`정의의 캐산`,en:`Casshan`},10965:{ko:`쾌걸 조로 (애니메이션)`,en:`The Legend of Zorro`},11121:{ko:`인조곤충 버그파이터`,en:`Kabuto Borg`},11132:{en:`Saint Tail`},11180:{ko:`프리티 리듬: 오로라 드림`,en:`Pretty Rhythm: Aurora Dream`},11189:{en:`Kimba the White Lion`},11191:{ko:`해치의 모험`,en:`The Adventures of Hutch the Honeybee`},11209:{en:`Night Head Genesis`},11210:{en:`Kōtetsu Sangokushi`},11727:{en:`Kokoro Library`},11730:{en:`Idol Angel Yokoso Yoko`},11731:{ko:`뾰로롱 꼬마마녀`,en:`Magical Angel Sweet Mint`},11743:{en:`Iketeru Futari`},11779:{ko:`스위트 프리큐어♪`,en:`Suite PreCure`},11836:{ko:`탐정학원 Q`,en:`Detective School Q`},11876:{en:`Reideen`},11911:{ko:`유니미니펫`,en:`Uniminipet`},11913:{en:`Weiß Kreuz`},12189:{en:`Legend of the Millennium Dragon`},12282:{en:`Princess Arete`},12317:{en:`Kaiji: Against All Rules`},12332:{ko:`골판지전기`,en:`Danball Senki`},12333:{en:`Kamisama Dolls`},12344:{en:`Yu-Gi-Oh!`},12347:{en:`Project Blue Earth SOS`},12426:{ko:`영화 케이온!`,en:`K-On! The Movie`},12436:{en:`Kawa no Hikari`},12536:{en:`Natsume's Book of Friends Three`},12544:{en:`Hotarubi no Mori e`},12546:{en:`Oh My Goddess!`},12579:{en:`The Rose of Versailles`},12620:{en:`Aquarion Evol`},12655:{ko:`유루메이츠`,en:`Yurumates`},12703:{en:`Horizon in the Middle of Nowhere, season 1`},12722:{ko:`절대소년`,en:`Absolute Boy`},12746:{en:`Naisho no Tsubomi`},12749:{en:`Black Heaven`},12784:{ko:`은하철도 이야기`,en:`The Galaxy Railways`},12786:{en:`Shrine of the Morning Mist`},12923:{en:`Princess Nine`},12970:{en:`009-1`},13014:{ko:`고 녀석 맛나겠다`,en:`You Are Umasou`},13015:{en:`Gravion`},13131:{en:`Pleasant Goat and Big Big Wolf (first season)`},13132:{en:`Pleasant Goat Sports Game`},13134:{en:`The Super Snail Adventure`},13135:{en:`Moon Castle: The Space Adventure`},13143:{en:`Neuro: Supernatural Detective`},13207:{ko:`요랑아 요랑아`,en:`Hey Yo Yorang`},13342:{en:`Kakyūsei`},13549:{en:`Oh My Goddess!`},13550:{en:`Oh! My Goddess: The Adventures of Mini-Goddess`},13551:{en:`Ah! My Goddess: Fighting Wings`},13561:{ko:`도로롱 엔마군`,en:`Dororon Enma-kun`},13603:{en:`The Legend of Luo Xiaohei Season 1`},13764:{ko:`오세암`,en:`Oseam`},13809:{ko:`폭풍우 치는 밤에`,en:`Arashi no Yoru ni`},13813:{en:`Cyborg Kuro-chan`},14041:{en:`Rune Soldier`},14086:{en:`Petopeto-san`},14174:{en:`Remi, Nobody's Girl`},14389:{ko:`디지캐럿 뇨!`,en:`Di Gi Charat Nyo!`},14427:{ko:`BLOOD-C`,en:`Blood-C`},14538:{en:`Kōtetsushin Jeeg`},14588:{ko:`유루유리`,en:`YuruYuri`},14643:{en:`Onmyō Taisenki`},14646:{ko:`Cosmic Baton Girl 코메트상☆`,en:`Cosmic Baton Girl Princess Comet`},14652:{ko:`꼬마마법사 레미 시리즈`,en:`Ojamajo Doremi, season 1`},14667:{en:`The Mystic Archives of Dantalian`},14729:{ko:`세이크리드 세븐`,en:`Sacred Seven`},14733:{en:`Manyu Scroll`},14749:{en:`Kyōsōgiga`},14830:{ko:`나의 붉은 고래`,en:`Big Fish & Begonia`},14876:{ko:`꼬마마법사 레미`,en:`Ojamajo Doremi ♯`},14877:{ko:`꼬마마법사 레미 포르테`,en:`Mo~tto! Ojamajo Doremi`},14878:{ko:`꼬마마법사 레미 Vivace`,en:`Ojamajo Doremi Dokka~n!`},14879:{ko:`꼬마마법사 레미 비밀편`,en:`Ojamajo Doremi Na-i-sho`},14880:{ko:`꼬마마법사 레미 샵: 극장판`,en:`Ojamajo Doremi Sharp: The movie`},14881:{ko:`꼬마 마법사 레미 포르테: 개구리 바위의 비밀`,en:`Mo~tto! Ojamajo Doremi: Secret of the Frog Stone`},14952:{en:`The Legend of Heroes: Trails in the Sky`},15154:{ko:`SD 건담 포스`,en:`Superior Defender Gundam Force`},15237:{ko:`하느님의 메모장`,en:`Heaven's Memo Pad`},15353:{en:`Guyver: The Bioboosted Armor`},15910:{ko:`하이스쿨 DxD`,en:`High School DxD`},15946:{ko:`빛의 전사 프리큐어 Max Heart`,en:`Futari wa Pretty Cure Max Heart`},15957:{ko:`두 사람은 프리큐어 Splash Star`,en:`Futari wa Pretty Cure Splash Star`},15958:{ko:`Yes! 프리큐어5 GoGo!`,en:`Yes! Pretty Cure 5 Go Go!`},16235:{ko:`미래일기`,en:`Future Diary`},16357:{en:`The Glass Rabbit`},16436:{en:`Prétear`},16517:{en:`Little Memole`},16528:{ko:`더 로스트 타워`,en:`Naruto Shippuden the Movie: The Lost Tower`},16594:{ko:`썬더일레븐 GO`,en:`Inazuma Eleven GO`},16805:{ko:`타임 보칸`,en:`Time Bokan`},16981:{ko:`쥬얼 펫`,en:`Jewelpet`},16996:{en:`Morita-san wa Mukuchi.`},17746:{ko:`파이널 환타지`,en:`Final Fantasy: The Spirits Within`},17777:{en:`Miyanishi Tatsuya Gekijō: Omae Umasō da na`},17883:{en:`Boku wa Tomodachi ga Sukunai, season 1`},18035:{en:`Eat-Man`},18093:{en:`Bride of Deimos`},18150:{en:`Nurse Witch Komugi`},18252:{en:`Nobody's Boy: Remi`},18254:{ko:`엄마 찾아 삼천리`,en:`3000 Leagues in Search of Mother`},18256:{ko:`빨강머리 앤`,en:`Anne of Green Gables`},18294:{en:`Chihayafuru, season 1`},18457:{en:`Android Kikaider`},18480:{ko:`블리치: 지옥편`,en:`Bleach: Hell Verse`},18502:{en:`Cluster Edge`},18511:{en:`Fullmetal Alchemist: OVA`},18513:{en:`Hamtaro`},18624:{ko:`돌아가는 펭귄드럼`,en:`Penguindrum`},18635:{ko:`길티 크라운`,en:`Guilty Crown`},18636:{ko:`UN-GO`,en:`Un-Go`},18692:{ko:`도라에몽`,en:`Doraemon`},18709:{ko:`기동전사 건담 AGE`,en:`Mobile Suit Gundam AGE`},18771:{en:`Viper's Creed`},18842:{en:`Nekojiru Gekijō`},18967:{en:`The Dreaming Girl`},19021:{en:`+Tic Elder Sister`},19039:{en:`Gate Keepers`},19130:{ko:`도라에몽 신 노비타와 철인병단 ~날아오르는 천사들~`,en:`Doraemon: Nobita and the New Steel Troops—Winged Angels`},19134:{en:`Double-J`},19390:{ko:`지팡구`,en:`Zipang`},19426:{en:`Magical Canan`},19454:{en:`Haunted Junction`},19508:{en:`Kaze no Yojimbo`},19519:{en:`The Snow Queen`},19538:{en:`Hanaukyo Maid Team`},19539:{ko:`열혈최강 고자우라`,en:`Nekketsu Saikyō Go-Saurer`},19540:{ko:`도시락 전쟁`,en:`Ben-To`},19561:{ko:`극장판 포켓몬스터 베스트위시-비크티니와 백의 영웅 레시라무`,en:`Pokémon the Movie: White—Victini and Zekrom`},19591:{ko:`로미오x줄리엣`,en:`Romeo × Juliet`},19613:{en:`Magic Knight Rayearth`},19615:{en:`Tokyo Mew Mew`},19704:{en:`Innocent Venus`},19712:{en:`Hungry Heart: Wild Striker`},20002:{en:`Gin'iro no Olynssis`},20040:{en:`Uchi no Sanshimai`},20114:{en:`Brave 10`},20266:{en:`Metal Armor Dragonar`},20407:{ko:`배틀 스피리츠 히어로즈`,en:`Battle Spirits - Heroes`},20431:{ko:`학교괴담`,en:`Ghost Stories`},20529:{en:`Ray the Animation`},20582:{ko:`이누×보쿠SS`,en:`Inu × Boku SS`},20683:{en:`Telepathy Shōjo Ran`},20789:{ko:`크로스파이트 비드맨`,en:`B-Daman Crossfire`},20799:{en:`Kill Me Baby`},20851:{en:`Another`},20862:{en:`Nightwalker: The Midnight Detective`},20925:{en:`The Prince of Tennis: Futari no Samurai`},20928:{en:`Sakura Wars: The Movie`},21032:{ko:`헌터 × 헌터 (2011년 애니메이션)`,en:`Hunter × Hunter`},21231:{en:`Hoop Days`},21713:{en:`Dragon Drive`},22107:{ko:`대활극!! 설희인법첩`,en:`Naruto the Movie: Ninja Clash in the Land of Snow`},22108:{ko:`대흥분! 초승달 섬의 애니멀 소동`,en:`Naruto the Movie: Guardians of the Crescent Moon Kingdom`},22109:{ko:`대격돌! 환상의 지하유적`,en:`Naruto the Movie: Legend of the Stone of Gelel`},22179:{en:`Black Rock Shooter`},22192:{en:`Sakura Diaries`},22517:{en:`Doki Doki School Hours`},22657:{ko:`그 여름에서 기다릴게`,en:`Waiting in the Summer`},22679:{en:`The Prince of Tennis II`},22759:{ko:`꽃이 피는 첫걸음`,en:`Hanasaku Iroha`},23119:{ko:`극장판 슈타인즈 게이트: 부하영역의 데자뷰`,en:`Steins;Gate: The Movie − Load Region of Déjà Vu`},23160:{en:`Tokko`},23161:{ko:`니세모노가타리`,en:`Nisemonogatari`},23307:{ko:`은하철도 999 (영화)`,en:`Galaxy Express 999`},23495:{en:`Natsume's Book of Friends Four`},23536:{en:`Oku-sama wa Mahō Shōjo: Bewitched Agnes`},23542:{ko:`신비한 별의 쌍둥이 공주`,en:`Twin Princess of Wonder Planet`},23610:{ko:`집 없는 소녀 펠리네`,en:`The Story of Perrine`},23611:{ko:`톰 소여의 모험`,en:`The Adventures of Tom Sawyer`},23612:{ko:`플로네의 모험`,en:`The Swiss Family Robinson: Flone of the Mysterious Island`},23613:{ko:`말괄량이 루시`,en:`Lucy-May of the Southern Rainbow`},23615:{ko:`알프스 소녀 안네트`,en:`Story of the Alps: My Annette`},23616:{ko:`목장의 소녀 캐트리`,en:`Katri, Girl of the Meadows`},23618:{en:`Angel Cop`},23626:{en:`Blood-C: The Last Dark`},23683:{en:`Medaka Box`},23685:{ko:`액셀 월드`,en:`Accel World`},23686:{ko:`소드 아트 온라인`,en:`Sword Art Online`},24056:{en:`Morita-san wa Mukuchi. 2`},24146:{ko:`데빌맨`,en:`Devilman`},24241:{en:`Blade of the Phantom Master`},24274:{en:`Lupin the 3rd Part I`},24354:{ko:`최강 합체 믹스마스터`,en:`Mix Master: Final Force`},24355:{ko:`카드왕 믹스마스터`,en:`Mix Master`},24357:{ko:`쁘띠쁘띠 뮤즈`,en:`Petit Petit Muse`},24543:{en:`Blood Seal - Eternal Mermaid`},24738:{en:`Zetman`},24790:{ko:`남자 고교생의 일상`,en:`Daily Lives of High School Boys`},29648:{ko:`중2병이라도 사랑이 하고 싶어!`,en:`Love, Chunibyo & Other Delusions!`},51928:{ko:`어떤 과학의 초전자포 S`,en:`A Certain Scientific Railgun S`},24815:{ko:`도라에몽 노비타와 기적의 섬 ~애니멀 어드벤쳐~`,en:`Doraemon: Nobita and the Island of Miracles—Animal Adventure`},24823:{ko:`짱구는 못말려`,en:`Crayon Shin-chan`},24824:{ko:`짱구는 못말려 극장판: 태풍을 부르는 황금 스파이 대작전`,en:`Crayon Shin-chan: Fierceness That Invites Storm! Operation Golden Spy`},25202:{en:`Princess Knight`},25341:{en:`Kamichama Karin`},25369:{en:`Yoshinaga-san Chi no Gargoyle`},25411:{ko:`파루무의 나무`,en:`A Tree of Palme`},25415:{en:`Slow Step`},25421:{en:`Miyuki`},25578:{en:`Those Who Hunt Elves, season 1`},25587:{ko:`첨심격격`,en:`Ori-Princess`},25602:{en:`Jigoku Sensei Nūbē`},25608:{en:`Magikano`},25709:{en:`Jin Jin and the Panda Patrol`},25728:{en:`Robin Hood no Daibōken`},25834:{en:`Symphogear, season 1`},25956:{en:`Kiko-chan's Smile`},26016:{ko:`조이드 퓨저스`,en:`Zoids: Fuzors`},26034:{en:`Zoids: Chaotic Century`},26079:{ko:`괴짜가족`,en:`Super Radical Gag Family`},26229:{en:`The Knight in the Area`},26266:{en:`Wedding Peach`},26295:{ko:`루팡 3세 vs 명탐정 코난`,en:`Lupin the 3rd vs Detective Conan`},26297:{ko:`원기폭발 간바루가`,en:`Genki Bakuhatsu Ganbaruger`},26314:{ko:`소닉 X`,en:`Sonic X`},26391:{ko:`울트라매니악`,en:`Ultra Maniac`},26449:{ko:`인류는 쇠퇴했습니다`,en:`Humanity Has Declined`},26453:{ko:`용자경찰 제이데커`,en:`Brave Police J-Decker`},26798:{en:`Zillion`},26825:{ko:`여름색 기적`,en:`Natsuiro Kiseki`},26949:{ko:`황금용자 골드런`,en:`The Brave of Gold Goldran`},27236:{en:`Love, Election and Chocolate`},27317:{ko:`AKB0048`,en:`AKB0048`},27364:{ko:`빙과`,en:`Hyouka`},27555:{ko:`짱구는 못말려 극장판: 태풍을 부르는 나와 우주의 프린세스`,en:`Crayon Shin-chan: Fierceness That Invites Storm! Me and the Space Princess`},27566:{en:`Aesthetica of a Rogue Hero`},27567:{ko:`초속변형 자이로제타`,en:`Chōsoku Henkei Gyrozetter`},27568:{en:`Kingdom, season 1`},28111:{ko:`키다리 아저씨`,en:`My Daddy Long Legs`},28206:{en:`Five Numbers!`},28230:{en:`Sankarea: Undying Love`},28287:{en:`Astro Boy`},28389:{en:`A Miss Mallard Mystery`},28431:{en:`Place to Place`},28533:{en:`Space Brothers`},28628:{en:`The Heroic Legend of Arslan`},28687:{ko:`테르마이 로마이`,en:`Thermae Romae`},28707:{ko:`백사전`,en:`Panda and the Magic Serpent`},28900:{ko:`유루유리♪♪`,en:`YuruYuri♪♪`},29060:{en:`Dusk Maiden of Amnesia`},29073:{en:`Jormungand, season 1`},29074:{en:`Sasami-san@Ganbaranai`},29259:{en:`Eureka Seven: AO`},29323:{en:`Mysterious Girlfriend X`},29426:{ko:`언덕길의 아폴론`,en:`Kids on the Slope`},29650:{en:`So, I Can't Play H?`},29883:{ko:`신 에반게리온 극장판`,en:`Evangelion: 3.0+1.0 Thrice Upon a Time`},29937:{en:`Bismark`},30163:{ko:`그레이트 마징가`,en:`Great Mazinger`},30170:{ko:`용자 라이딘`,en:`Reideen the Brave`},30171:{ko:`강철 지그`,en:`Steel Jeeg`},30182:{ko:`별의 커비`,en:`Kirby: Right Back at Ya!`},30302:{ko:`닷핵 세계의 저편으로`,en:`.hack//The Movie`},30483:{en:`Tona-Gura!`},30503:{ko:`나왔습니다! 파워퍼프 걸즈 Z`,en:`Powerpuff Girls Z`},30520:{en:`Angel Links`},30522:{en:`Gunparade Orchestra`},31034:{en:`W Wish`},31413:{en:`The Ambition of Oda Nobuna`},31417:{en:`Ozuma`},31533:{en:`Koi Koi Seven`},31698:{ko:`오즈의 마법사`,en:`The Wonderful Wizard of Oz`},32025:{en:`Dai-Guard`},32164:{en:`Seraphim Call`},32165:{en:`Cybuster`},32213:{ko:`육신합체 갓마즈`,en:`God Mars`},32248:{ko:`백수왕 고라이온`,en:`Beast King GoLion`},32260:{en:`Armored Fleet Dairugger XV`},32318:{en:`Polar Bear Café`},32497:{ko:`지구방위가족`,en:`The Family's Defensive Alliance`},32585:{ko:`사자에상`,en:`Sazae-san`},32816:{ko:`프리티 리듬: 디어 마이 퓨처`,en:`Pretty Rhythm: Dear My Future`},33064:{en:`Great Dangaioh`},33255:{en:`Tsuritama`},33354:{en:`Queen's Blade Rebellion`},33446:{ko:`세인트 세이야 오메가`,en:`Saint Seiya Omega`},33514:{ko:`블러드 프리즌`,en:`Naruto the Movie: Blood Prison`},33702:{en:`La storia della Arcana Famiglia`},34025:{en:`Library War: The Wings of Revolution`},34281:{en:`Combat Mecha Xabungle`},34585:{en:`Mahō Sensei Negima! Anime Final`},35345:{ko:`꽃의 천사 메리벨`,en:`Floral Magician Mary Bell`},35629:{ko:`세 명의 승려`,en:`Three Monks`},35679:{en:`Mahou Shoujo Lyrical Nanoha: The Movie 2nd A's`},35761:{en:`Please Save My Earth`},35983:{en:`Love Love?`},36011:{en:`Kyoro-chan`},36013:{en:`Grander Musashi, season 1`},36126:{ko:`도라에몽`,en:`Doraemon`},36224:{en:`The Laughing Salesman`},36237:{en:`Monkeys Fish the Moon`},36262:{en:`X`},36359:{en:`Lupin the 3rd Part II`},36360:{en:`Lupin the 3rd Part III`},36485:{en:`Tokyo Tribes`},36587:{en:`Birdy the Mighty`},36829:{ko:`스트리트 파이터 IV : 새로운 유대`,en:`Street Fighter IV: The Ties That Bind`},36866:{en:`Neo Ranga`},36882:{en:`Z.O.E. Dolores,i`},36896:{en:`Beyblade: Shogun Steel`},36951:{ko:`배트맨 고담 나이트`,en:`Batman: Gotham Knight`},36957:{ko:`유희왕 극장판`,en:`Yu-Gi-Oh! The Movie: Pyramid of Light`},36973:{ko:`우주인 타로`,en:`Taro the Space Alien`},36974:{en:`Rocket Girls`},37007:{ko:`극장판 스위트 프리큐어♪ 되찾아라! 마음이 이어주는 기적의 멜로디♪`,en:`Suite PreCure the Movie: Take it back! The Miraculous Melody that Connects Hearts`},37021:{en:`Mon Colle Knights`},37029:{en:`Sadamitsu the Destroyer`},37078:{en:`Tokyo Underground`},37128:{en:`Honō no Tōkyūji: Dodge Danpei`},37137:{ko:`타리 타리`,en:`Tari Tari`},37138:{en:`Chōyaku Hyakunin isshu: Uta Koi`},37154:{ko:`하트 커넥트`,en:`Kokoro Connect`},37164:{ko:`래미의 드래곤월드 구출작전`,en:`Mission Incredible: Adventures on the Dragon's Trail`},37167:{en:`Super Dimension Century Orguss`},37168:{en:`Super Dimension Cavalry Southern Cross`},37169:{en:`Genesis Climber MOSPEADA`},37170:{en:`Heavy Metal L-Gaim`},37172:{ko:`대공마룡 가이킹`,en:`Gaiking`},37173:{en:`Super Dimension Century Orguss 02`},37174:{ko:`무적초인 점보트3`,en:`Invincible Super Man Zambot 3`},37175:{ko:`무적강인 다이탄3`,en:`Invincible Steel Man Daitarn 3`},37176:{ko:`UFO 로보 그랜다이저`,en:`Grendizer`},37177:{ko:`초전자로보 컴배틀러 V`,en:`Chōdenji Robo Combattler V`},37180:{ko:`투장 다이모스`,en:`Tōshō Daimos`},37181:{ko:`미래로보 달타니어스`,en:`Future Robot Daltanious`},37183:{en:`Fang of the Sun Dougram`},37193:{en:`Tekkaman: The Space Knight`},37194:{en:`Raideen the Superior`},37196:{en:`Galaxy Cyclone Braiger`},37197:{en:`Baxingar`},37198:{en:`Galactic Whirlwind Sasuraiger`},37216:{en:`Balatack`},37218:{ko:`자석로보트`,en:`Magne Robo Gakeen`},37221:{en:`UFO Warrior Dai Apolon`},37224:{en:`Groizer X`},37226:{en:`Blocker Gundan 4 Machine Blaster`},37228:{ko:`혹성로보 단가드A`,en:`Wakusei Robo Danguard Ace`},37231:{ko:`아스트로 강가`,en:`Astroganger`},37232:{en:`Hidamari no Ki`},37233:{ko:`특장기병 돌박`,en:`Special Armored Battalion Dorvack`},37238:{en:`Video Warrior Laserion`},37239:{ko:`합신전대 메칸더 로보`,en:`Mechander Robo`},37240:{en:`Machine Robo: Revenge of Cronos`},37241:{en:`Machine Robo: Battle Hackers`},37243:{en:`Leina: Wolf Sword Legend`},37245:{ko:`용자 엑스카이저`,en:`Brave Exkaiser`},37246:{ko:`태양의 용자 파이버드`,en:`The Brave Fighter of Sun Fighbird`},37247:{ko:`전설의 용자 다간`,en:`The Brave Fighter of Legend Da-Garn`},37248:{ko:`용자특급 마이트가인`,en:`The Brave Express Might Gaine`},37249:{ko:`용자지령 다그온`,en:`Brave Command Dagwon`},37256:{en:`GoShogun`},37257:{en:`Yamato Takeru`},37258:{ko:`철인 28호`,en:`Gigantor`},37259:{ko:`철인 28호(1980)`,en:`The New Adventures of Gigantor`},37260:{ko:`초전동로보 철인 28호 FX`,en:`Chō Dendō Robo Tetsujin 28-go FX`},37262:{ko:`철인 28호`,en:`Tetsujin 28-go`},37265:{en:`God Mazinger`},37266:{en:`Babel II`},37267:{en:`Babel II: Beyond Infinity`},37268:{en:`Babel II: Perfect Collection`},37269:{ko:`닌자전사 토비카게`,en:`Ninja Senshi Tobikage`},37270:{en:`Acrobunch`},37272:{en:`Musashi, the Samurai Lord`},37277:{en:`Space Warrior Baldios`},37280:{en:`Giant Gorg`},37285:{en:`Space Emperor God Sigma`},37286:{en:`Invincible King Trider G7`},37289:{en:`Jushin Liger`},37290:{en:`Panzer World Galient`},37292:{en:`Gowappa 5 Gōdam`},37293:{en:`Gordian Warrior`},37294:{en:`Chō Kōsoku Galvion`},37295:{en:`Round-Vernian Vifam`},37385:{en:`Metal Skin Panic MADOX-01`},37395:{ko:`낙원추방`,en:`Expelled from Paradise`},37457:{ko:`공상세계의 걸리버보이`,en:`Gulliver Boy`},37460:{ko:`도라에몽`,en:`Doraemon`},37464:{en:`Maze`},37465:{en:`Ehrgeiz`},37487:{en:`The Candidate for Goddess`},37495:{ko:`전뇌 모험기 웹 다이버`,en:`Dennō Bōkenki Webdiver`},37496:{ko:`폭투선언 다이간다`,en:`Daigunder`},37500:{en:`Lime-iro Senkitan`},37511:{en:`Sonic Soldier Borgman`},37529:{en:`Inochi no Chikyuu: Dioxin no Natsu`},37619:{en:`Folktales from Japan`},37672:{en:`Natsuyuki Rendezvous`},37673:{en:`Robotics;Notes`},37785:{en:`From the New World`},37819:{en:`Hidamari Sketch × Honeycomb`},37897:{en:`Joshiraku`},37946:{en:`Code:Breaker`},37955:{en:`Boys Over Flowers`},38069:{ko:`K`,en:`K`},38070:{en:`Blue Exorcist - The Movie`},38216:{en:`Rumic Theater`},38429:{ko:`슈팅 바쿠간`,en:`Bakugan Battle Brawlers`},38639:{ko:`우주해적 캡틴 하록`,en:`Captain Harlock`},38686:{en:`Tokyo Daigaku Monogatari`},38774:{en:`Cutie Honey Flash`},38938:{en:`Blue Seed`},38941:{en:`Treasure Island`},38965:{ko:`핸드 메이드 메이`,en:`Hand Maid May`},39064:{en:`Sorcerous Stabber Orphen, season 1`},39254:{en:`Bobobo-bo Bo-bobo`},39303:{en:`Li'l Spider Girl`},39523:{en:`Fushigi Yûgi`},39524:{en:`Fushigi Yûgi: Dai ni Bu`},39525:{en:`Fushigi Yûgi: Eikoden`},39542:{en:`Hutch the Honeybee`},39567:{en:`Dream Fighter Wingman`},39794:{en:`Blast of Tempest`},39808:{en:`Tanken Driland`},40074:{en:`Shinzo`},40339:{ko:`오빠지만 사랑만 있으면 상관없잖아?`,en:`Oniichan dakedo Ai sae Areba Kankeinai yo ne!`},40379:{ko:`게게게의 기타로`,en:`GeGeGe no Kitarō`},40388:{en:`Atashin'chi`},40533:{ko:`옆자리 괴물군`,en:`My Little Monster`},40597:{ko:`수호요정 미셸`,en:`Guardian Fairy Michel`},40651:{ko:`사랑한다고 말해`,en:`Say I Love You`},40879:{ko:`스타쉽트루퍼스 : 침공`,en:`Starship Troopers: Invasion`},40934:{en:`Legend of Himiko`},41245:{ko:`비비드레드 오퍼레이션`,en:`Vividred Operation`},41487:{en:`Port of Return`},41488:{ko:`사쿠라장의 애완 그녀`,en:`The Pet Girl of Sakurasou`},41568:{en:`Chihayafuru 2`},41658:{en:`Encouragement of Climb`},41705:{en:`Code-E`},41867:{en:`The Heroic Legend of Arslan II`},41873:{en:`Fighting Foodons`},41874:{en:`Silent Möbius`},41883:{en:`Angel Heart`},41888:{ko:`레지던트 이블: 디제너레이션`,en:`Resident Evil: Degeneration`},41983:{en:`Star of the Giants`},42342:{en:`Kyōsōgiga`},42707:{ko:`익시온 사가 DT`,en:`Ixion Saga DT`},43197:{en:`Maoyu`},43310:{en:`Aura: Koga Maryuin's Last War`},43492:{en:`Violinist of Hameln`},43523:{ko:`미소녀 전사 세일러문 Crystal`,en:`Sailor Moon Crystal`},43525:{ko:`오늘부터 신령님`,en:`Kamisama Kiss`},43557:{en:`Oreshura`},43558:{ko:`죠죠의 기묘한 모험`,en:`JoJo's Bizarre Adventure`},43574:{en:`Da Capo III`},43581:{ko:`공의 경계 미래복음-Extra Chorus`,en:`The Garden of Sinners: Future Gospel`},44110:{en:`Peach Girl`},44680:{en:`Medabots`},44690:{en:`Mardock Scramble: The Second Combustion`},44691:{en:`Mardock Scramble: The Third Exhaust`},44932:{ko:`별나라 손오공`,en:`Starzinger`},44961:{ko:`진구세주전설 북두의 권: 라오우전 순애의 장`,en:`Fist of the North Star: Raoh Side Story Junai Arc`},45089:{ko:`필링 프롬 마운틴 앤드 워터`,en:`Feeling from Mountain and Water`},45240:{en:`Berserk: The Golden Age Arc II – The Battle for Doldrey`},45241:{en:`Berserk: The Golden Age Arc III – The Advent`},45337:{ko:`배틀 스피리츠 소드 아이즈`,en:`Battle Spirits: Sword Eyes`},45771:{en:`If I See You in My Dreams`},45842:{en:`The "Hentai" Prince and the Stony Cat`},46011:{en:`Boku wa Tomodachi ga Sukunai NEXT`},46013:{en:`Senran Kagura`},46036:{en:`Black Jack`},46137:{en:`Kurogane Communication`},46140:{en:`Buzzer Beater, season 1`},46213:{en:`Anohana: The Flower We Saw That Day - The Movie`},46307:{ko:`악의 꽃`,en:`The Flowers of Evil`},46452:{en:`Amnesia`},46458:{en:`Aikatsu!, season 1`},46534:{ko:`삼국지`,en:`Yokoyama Mitsuteru Sangokushi`},46728:{en:`Red Data Girl`},46826:{en:`Fantasista Doll`},46828:{ko:`유유시키`,en:`Yuyushiki`},46829:{en:`Cuticle Detective Inaba`},46834:{en:`World War Blue`},46940:{ko:`명탐정 코난: 11번째 스트라이커`,en:`Detective Conan: The Eleventh Striker`},46955:{en:`Dominion Tank Police`},47145:{en:`Cinderella Boy`},47170:{en:`Haitai Nanafa`},47218:{en:`Sorcerer Hunters`},47374:{en:`The Legend of Qin`},47539:{en:`Lemon Angel Project`},47668:{en:`Mirai Shounen Conan II: Taiga Adventure`},47763:{en:`Captain Tsubasa J`},47889:{ko:`잔잔한 내일로부터`,en:`Nagi-Asu: A Lull in the Sea`},47957:{ko:`초차원게임 넵튠 THE ANIMATION`,en:`Hyperdimension Neptunia: The Animation`},47968:{en:`Monkey Typhoon`},48031:{en:`GJ Club`},48034:{en:`Kotoura-san`},48037:{en:`Wooser's Hand-to-Mouth Life`},48065:{en:`Blood Lad`},48070:{en:`Thumbelina: A Magical Story`},48071:{en:`Pygmalio`},48669:{en:`Senyu, season 1`},48679:{en:`The Silent Service`},48766:{en:`B-Daman Fireblast`},48874:{en:`Space Carrier Blue Noah`},48882:{en:`Chiisana Oji-san`},49018:{en:`Banno Yasai Ninninman`},49049:{ko:`메이플스토리`,en:`MapleStory`},49050:{en:`Otogi-Jūshi Akazukin`},49063:{ko:`주간 포켓몬 방송국`,en:`Pokémon Chronicles`},49119:{en:`Sister Princess RePure`},49131:{ko:`데이트 어 라이브`,en:`Date A Live`},49278:{ko:`경계의 저편`,en:`Beyond the Boundary`},49287:{en:`Atashin'chi the Movie`},49294:{en:`Love Live! School Idol Project, season 1`},49559:{en:`Kirarin Revolution`},49598:{ko:`순정 로맨티카`,en:`Junjō Romantica 2`},49701:{en:`Gokudo the Adventurer`},49811:{ko:`첨심격격`,en:`Ori-Princess`},49886:{en:`All Purpose Cultural Cat Girl Nuku Nuku`},49892:{ko:`극장판 꽃이 피는 첫걸음: 홈 스위트 홈`,en:`Hanasaku Iroha: The Movie – Home Sweet Home`},50697:{ko:`파닥파닥 비행선`,en:`Secret of Cerulean Sand`},51359:{en:`Nazca`},51943:{en:`Sunday Without God`},51944:{ko:`호리 양과 미야무라 군 -신학기-`,en:`Hori-san to Miyamura-kun: Shingakki`},51947:{en:`Arcadia of My Youth: Endless Orbit SSX`},52170:{en:`Problem Children Are Coming from Another World, Aren't They?`},52485:{en:`Karneval`},52606:{en:`Saki: The Nationals`},52772:{en:`Ushio & Tora`},52782:{en:`Toki no Tabibito -Time Stranger-`},53729:{en:`Weed`},53736:{en:`Magical Taluluto`},53738:{ko:`하이스쿨! 기면조`,en:`High School! Kimengumi`},53740:{ko:`하쿠숀 대마왕`,en:`The Genie Family`},53743:{ko:`요괴인간`,en:`Yōkai Ningen Bem`},53744:{ko:`왈가닥 작은 아씨`,en:`Little Women II: Jo's Boys`},53745:{en:`Asari-chan`},53748:{en:`Big X`},53751:{en:`Dokaben`},53753:{ko:`요술공주 샐리`,en:`Sally the Witch`},53760:{en:`Ganso Tensai Bakabon`},53765:{en:`Osomatsu-kun`},53767:{ko:`독수리 오형제`,en:`Science Ninja Team Gatchaman`},53769:{en:`Himitsu no Akko-chan`},53770:{en:`Kaibutsu-kun`},53772:{en:`Gatchaman II`},53773:{en:`Attack No. 1`},53779:{en:`Ninja Hattori-kun`},53785:{ko:`얏타맨`,en:`Yatterman`},53788:{ko:`우주전함 야마토 2`,en:`Space Battleship Yamato II`},53794:{ko:`오공의 대모험`,en:`Gokū no Daibōken`},53801:{ko:`타이거 마스크`,en:`Tiger Mask`},53804:{en:`Perman`},53889:{en:`Bakumatsu Gijinden Roman`},53898:{ko:`우주전함 야마토 3`,en:`Space Battleship Yamato III`},53925:{en:`City Hunter 2`},53926:{en:`City Hunter 3`},53937:{en:`City Hunter '91`},53950:{en:`Happy Lesson`},54038:{ko:`가이스터즈`,en:`Geisters`},54158:{en:`Amazing Nurse Nanako`},54338:{en:`Saint Young Men`},54433:{ko:`역시 내 청춘 러브코메디는 잘못됐다.`,en:`My Teen Romantic Comedy SNAFU`},79227:{ko:`노 게임 노 라이프`,en:`No Game No Life`},85631:{ko:`죠죠의 기묘한 모험 스타더스트 크루세이더즈`,en:`JoJo's Bizarre Adventure: Stardust Crusaders`},95225:{ko:`페이트/스테이 나이트 [Unlimited Blade Works]`,en:`Fate/stay night [Unlimited Blade Works]`},54550:{ko:`이 세상의 한구석에`,en:`In This Corner of the World`},54551:{ko:`건담 G의 레콘키스타`,en:`Gundam Reconguista in G`},54602:{en:`Ishida & Asakura`},54607:{en:`Kochira Katsushika-ku Kamearikouen-mae Hashutsujo: The Movie`},54675:{ko:`리틀 위치 아카데미아`,en:`Little Witch Academia`},54705:{en:`The Severing Crime Edge`},54862:{en:`Guyver: Out of Control`},54863:{en:`The Guyver: Bio-Booster Armor`},55015:{en:`Record of Observations of the East - Another Page`},55032:{en:`Photo Kano`},55058:{en:`Project A-ko 2: Plot of the Daitokuji Financial Group`},55059:{en:`Project A-ko 3: Cinderella Rhapsody`},55060:{en:`Project A-ko 4: FINAL`},55061:{en:`Project A-ko: Grey Side/Blue Side`},55110:{en:`Boku no Imōto wa "Ōsaka Okan"`},55113:{ko:`타마코 마켓`,en:`Tamako Market`},55144:{ko:`배틀 스피리츠 소년돌파 바신`,en:`Battle Spirits: Shounen Toppa Bashin`},55358:{en:`Beast Saga`},55467:{ko:`도라에몽 노비타의 비밀 도구 박물관`,en:`Doraemon: Nobita's Secret Gadget Museum`},55579:{en:`Infinity Nado Ⅰ`},55603:{en:`Doki Doki School Hours`},55617:{en:`Ground Defense Force! Mao-chan`},55703:{en:`Recently, My Sister Is Unusual`},55770:{ko:`진격의 거인`,en:`Attack on Titan`},55775:{en:`Muka Muka Paradise`},56091:{ko:`취성의 가르간티아`,en:`Gargantia on the Verdurous Planet`},56093:{ko:`단간론파 희망의 학교와 절망의 고교생`,en:`Danganronpa: The Animation`},56112:{en:`The World God Only Knows: Goddesses`},56116:{en:`Inari, Konkon, Koi Iroha`},56118:{en:`Tenshi no Drop`},56159:{en:`Aiura`},56569:{ko:`내가 태어난 날`,en:`The Day When I Was Born`},56846:{ko:`바람이 분다`,en:`The Wind Rises`},56847:{ko:`가구야 공주 이야기`,en:`The Tale of the Princess Kaguya`},56849:{ko:`하루`,en:`Hal`},56951:{ko:`혁명기 발브레이브`,en:`Valvrave the Liberator`},57001:{en:`Akakichi no Eleven`},57755:{ko:`래미와 친구들 푸른푸른 초원의 위기`,en:`The Mythical Ark: Adventures in Love & Happiness`},57978:{en:`Kin-iro Mosaic, season 1`},58256:{en:`Hana Yori Dango: The Movie`},58646:{ko:`꼬마마녀 요요와 네네`,en:`Yoyo and Nene, the Little Witch Sisters`},58719:{en:`Mouse`},58850:{en:`Love Lab`},58916:{en:`BakéGyamon`},58949:{ko:`언어의 정원`,en:`The Garden of Words`},58984:{ko:`창천의 권`,en:`Fist of the Blue Sky`},59117:{en:`Devils and Realist`},59583:{ko:`겁쟁이 페달`,en:`Yowamushi Pedal`},59632:{en:`Muromi-san`},59664:{ko:`은수저`,en:`Silver Spoon`},59825:{ko:`유리쿠마 아라시`,en:`Yurikuma Arashi`},59919:{en:`Red Colored Elegy`},60003:{en:`K: Missing Kings`},60188:{en:`Beet the Vandel Buster`},60191:{en:`Jungle King Tar-chan`},60348:{en:`Ojamanga Yamada-kun`},60355:{ko:`마법소녀 메구쨩`,en:`Majokko Megu-chan`},60533:{ko:`신데렐라`,en:`Cinderella`},61141:{en:`Straight Title Robot Anime`},61172:{en:`Generator Gawl`},61260:{en:`The Ultraman`},61498:{en:`Ghost in the Shell: Arise - Border 1: Ghost Pain`},61601:{en:`Gatchaman Fighter`},61649:{en:`Baby & Me`},61962:{en:`Unbreakable Machine-Doll`},62251:{ko:`형수는 고집쟁이 (헨타이)`,en:`Lover-in-Law`},62281:{en:`Kingdom, season 2`},62285:{ko:`꿈의 라이브 프리즘스톤`,en:`Pretty Rhythm Rainbow Live`},62458:{en:`The Boy Who Saw the Wind`},62893:{en:`Baki the Grappler`},62940:{en:`Mushibugyō`},62946:{en:`DD Fist of the North Star`},63927:{en:`If Her Flag Breaks`},64086:{ko:`환타지아`,en:`Fantasia`},64140:{ko:`로그 호라이즌`,en:`Log Horizon`},64172:{ko:`아이돌 마스터 무비 : 빛의 저편으로!`,en:`The Idolmaster Movie: Beyond the Brilliant Future!`},65212:{ko:`알프스의 메아리`,en:`Trapp Family Story`},65264:{en:`Ikkyū-san`},65339:{en:`Hiatari Ryōkō!`},65554:{en:`Strange Dawn`},66262:{en:`Day Break Illusion`},66270:{en:`Yakyū-kyō no Uta`},66390:{ko:`더티페어 (애니메이션)`,en:`Dirty Pair`},66391:{en:`Dirty Pair: Affair of Nolandia`},66394:{en:`Dirty Pair: Flight 005 Conspiracy`},66395:{en:`Dirty Pair Flash`},66411:{en:`Glass no Kamen desu ga`},66414:{en:`Sparrow's Hotel`},66655:{en:`A Town Where You Live`},67373:{ko:`대도서관의 양치기`,en:`A Good Librarian Like a Good Shepherd`},67376:{ko:`그리자이아의 과실`,en:`The Fruit of Grisaia`},67719:{en:`Jibaku-kun: Twelve Worlds Story`},67753:{en:`Ashita no Joe, season 2`},67754:{en:`Tomorrow’s Joe The Movie`},67755:{en:`Ashita no Joe 2`},67779:{ko:`마법의 요정 페르샤`,en:`Persia, the Magic Fairy`},67780:{ko:`마법의 스타 매지컬 에미`,en:`Magical Emi, the Magic Star`},67781:{ko:`꽃나라 요술봉`,en:`Pastel Yumi, the Magic Idol`},67782:{en:`Virus Buster Serge`},67826:{ko:`스트라이크 더 블러드`,en:`Strike the Blood`},67990:{en:`Mermaid Melody Pichi Pichi Pitch Pure`},68022:{en:`Infinite Stratos 2`},68031:{en:`Golden Time`},68035:{en:`The Eccentric Family`},68297:{ko:`드래곤 퀘스트 (애니메이션)`,en:`Dragon Quest: Legend of the Hero Abel`},68703:{ko:`작은 아씨들`,en:`Tales of Little Women`},68707:{en:`Little Lord Fauntleroy`},68730:{ko:`BROTHERS CONFLICT`,en:`Brothers Conflict`},68738:{ko:`그림명작동화`,en:`Grimm's Fairy Tale Classics`},68756:{en:`No-Rin`},68807:{en:`Kämpfer für die Liebe`},68812:{ko:`〈이야기〉 시리즈 세컨드 시즌`,en:`Monogatari Series: Second Season`},68961:{ko:`로봇 학교의 일곱가지 수수께끼`,en:`Dorami & Doraemons: Robot School's Seven Mysteries`},68963:{ko:`괴도 도라팡 수수께끼의 도전장!`,en:`The Puzzling Challenge Letter of the Mysterious Thief Dorapan`},68964:{ko:`벌레벌레 뿅뿅 대작전!!`,en:`The Doraemons: Mushimushi pyonpyon daisakusen!`},68966:{ko:`이상한 과자 이상해`,en:`Funny candy of Okashinana!?`},68967:{ko:`두근두근 기관차 대폭주`,en:`Doki Doki Wildcat Engine`},69083:{ko:`태극천자문`,en:`Tai Chi Chasers`},69103:{en:`My Neighbor Seki`},69214:{en:`No Matter How I Look at It, It's You Guys' Fault I'm Not Popular!`},69365:{ko:`장금이의 꿈`,en:`Jang Geum's Dream`},69425:{en:`Welcome to Pia Carrot`},69426:{en:`Welcome to Pia Carrot 2`},69494:{en:`Gatchaman Crowds`},69496:{en:`White Album 2`},69698:{en:`Gun Frontier`},69942:{en:`Rozen Maiden: Zurückspulen`},69944:{en:`Servant × Service`},69961:{en:`Aishite Knight`},70326:{en:`Wandering Sun`},70960:{en:`Gingitsune`},71259:{ko:`루팡 3세 vs 명탐정 코난 THE MOVIE`,en:`Lupin the 3rd vs. Detective Conan: The Movie`},71955:{en:`Yozakura Quartet: Hana no Uta`},72109:{en:`Free!, season 1`},72354:{ko:`세느강의 별`,en:`La Seine no Hoshi`},72356:{en:`Wakakusa no Charlotte`},72361:{ko:`핑크 레이디 이야기 영광의 천사들`,en:`Pink Lady Monogatari: Eikō no Tenshitachi`},72669:{ko:`요나 요나 펭귄`,en:`Yona Yona Penguin`},72836:{en:`Street Fighter II V`},72940:{en:`Dog & Scissors`},72941:{ko:`킬라킬`,en:`Kill la Kill`},72942:{ko:`중2병이라도 사랑이 하고 싶어! 연`,en:`Love, Chunibyo & Other Delusions -Heart Throb-`},73083:{en:`Ace of Diamond`},73440:{en:`I Couldn’t Become a Hero, So I Reluctantly Decided to Get a Job`},73716:{ko:`난다 난다 니얀다`,en:`Mighty Cat Masked Niyandar`},73724:{en:`Little Women`},73801:{en:`Reign: The Conqueror`},73825:{en:`BlazBlue Alter Memory`},73828:{en:`The Pilot's Love Song`},73928:{ko:`요술공주 밍키`,en:`Magical Princess Minky Momo`},73930:{en:`Little Pollon`},74299:{en:`Ninja Hattori-kun Returns`},74532:{ko:`야마토여 영원히`,en:`Be Forever Yamato`},74628:{ko:`니세코이`,en:`Nisekoi`},74677:{en:`Ogre Slayer`},74906:{ko:`7인의 나나`,en:`Seven of Seven`},74932:{ko:`바이스·사바이브`,en:`Weiß Survive`},75015:{en:`Star Trek: The Animated Series, season 1`},75027:{en:`Tetsuko no Tabi`},75182:{ko:`에스퍼 마미`,en:`Mami the Psychic`},75624:{en:`New Hurricane Polymar`},75702:{en:`Chronicles of the Going Home Club`},75940:{en:`Hai Step Jun`},76637:{ko:`엄마는 초등학교 4학년`,en:`Mama is Just a Fourth Grade Pupil`},77014:{en:`Ghost in the Shell: Arise - Border 2: Ghost Whispers`},77130:{ko:`스페이스 힙합덕`,en:`Space Hip Hop Duck`},77170:{en:`Pupa`},77171:{ko:`건담 빌드 파이터즈`,en:`Gundam Build Fighters`},77188:{en:`Hozuki's Coolheadedness`},77219:{en:`Transformers: Super-God Masterforce`},77244:{en:`Hikari no Densetsu`},77245:{en:`Anmitsu Hime`},77247:{ko:`보스코 어드벤처`,en:`Bosco Adventure`},77471:{en:`Galilei Donna`},77473:{en:`Samurai Flamenco`},77476:{en:`Knights of Sidonia, season 1`},77570:{en:`Noucome`},77938:{en:`Noozles`},77941:{en:`Sukeban Deka`},78049:{en:`Bari Bari Legend`},78078:{en:`Violence Jack: Harlem Bomber`},78256:{en:`Idol Densetsu Eriko`},78282:{ko:`도라에몽 신 노비타의 대마경 ~페코와 5인의 탐험대~`,en:`Doraemon: Nobita in the New Haunts of Evil ~ Peko and the Five Explorers ~`},78319:{en:`Yamishibai, season 1`},78398:{en:`Koroshiya-san`},78404:{en:`Freezing Vibration`},78405:{ko:`논논비요리`,en:`Non Non Biyori`},78408:{en:`Wanna be the Strongest in the World!`},78474:{en:`Riddle Story of Devil`},78493:{en:`Pigsy Eats Watermelon`},78542:{ko:`도쿄 레이븐즈`,en:`Tokyo Ravens`},78747:{ko:`쌍둥이 대소동`,en:`Mischievous Twins: The Tales of St. Clare's`},78749:{en:`High School Mystery: Gakuen Nanafushigi`},78751:{en:`Anime Himitsu no Hanazono`},78753:{en:`Watashi to Watashi: Futari no Lotte`},78799:{ko:`포켓몬스터 XY`,en:`Pokémon the Series: XY`},79114:{ko:`경소희화`,en:`Kyousougiga`},79225:{en:`Dragonar Academy`},79226:{ko:`정령사의 검무`,en:`Bladedance of Elementalers`},79228:{en:`Magical Warfare`},79229:{en:`Lord Marksman and Vanadis`},79350:{ko:`로봇 걸즈 Z`,en:`Robot Girls Z`},79368:{ko:`재키와 머피`,en:`The Bush Baby`},79369:{ko:`금발의 제니`,en:`Jeanie with the Light Brown Hair`},79676:{en:`Zetsumetsu Kigu Shōjo Amazing Twins`},79802:{en:`Nobunagun`},79835:{en:`Sennin Buraku`},79851:{en:`Fantasy Adventure: Nagagutsu o Haita Neko no Bōken`},79873:{en:`Gaist Crusher`},80196:{en:`Green Vs. Red`},80237:{ko:`돌고래 요정 티코`,en:`Tico and Friends`},80238:{en:`Chō Kuse ni Narisō`},80239:{en:`The Legend of Snow White`},80545:{ko:`트랜스포머 갤럭시 포스`,en:`Transformers: Cybertron`},80736:{ko:`텐카이 나이트`,en:`Tenkai Knights`},80838:{en:`Sakura Trick`},81011:{en:`Azuki-chan`},81034:{ko:`짱구는 못말려 극장판: 엄청 맛있어! B급 음식 서바이벌!`,en:`Crayon Shin-chan: Very Tasty! B-class Gourmet Survival!!`},81166:{en:`El Hazard: The Magnificent World`},81172:{en:`El Hazard: The Magnificent World 2`},81173:{en:`El-Hazard: The Alternative World`},81186:{en:`Mekakucity Actors`},81372:{ko:`포켓몬스터 THE ORIGIN`,en:`Pokémon Origins`},81529:{en:`Dagon in the Land of Weeds`},81573:{en:`The New Adventures of Kimba The White Lion`},81575:{ko:`오리대장 꽉꽉`,en:`Alfred J. Kwak`},81577:{en:`Samurai Pizza Cats`},81580:{en:`Ore wa Chokkaku`},81581:{ko:`몽키삼총사`,en:`Kinkyū Hasshin Saver Kids`},81583:{en:`My Patrasche`},82322:{en:`Hanamonogatari`},82383:{ko:`신데렐라 이야기`,en:`Cinderella`},82384:{en:`Mizuiro Jidai`},82572:{ko:`노라가미`,en:`Noragami`},83079:{ko:`캡틴 어스`,en:`Captain Earth`},83124:{ko:`요괴워치`,en:`Yo-kai Watch`},83295:{ko:`은하철도의 꿈`,en:`Giovanni's Island`},83549:{en:`Famous Dog Lassie`},83552:{ko:`피터팬의 모험`,en:`The Adventures of Peter Pan`},83688:{ko:`우주선장 율리시스`,en:`Ulysses 31`},83868:{en:`Barakamon`},83869:{en:`Engaged to the Unidentified`},83929:{en:`Bayonetta: Bloody Fate`},84222:{en:`Ask Dr. Rin!`},84583:{ko:`바람의 소녀 에밀리`,en:`Kaze no Shōjo Emily`},84592:{en:`Glass Mask`},84801:{en:`Maria the Virgin Witch`},84872:{en:`The Irregular at Magic High School, season 1`},84873:{en:`Black Bullet`},84988:{en:`Lupin III - 1$ Money Wars`},84989:{en:`Lupin III: Alcatraz Connection`},84990:{en:`Return of Pycal`},84991:{en:`Episode 0: The First Contact`},84993:{en:`Operation Return the Treasure`},84994:{en:`Lupin III: Stolen Lupin`},84996:{en:`Lupin III: Seven Days Rhapsody`},84997:{en:`Lupin III: Elusiveness of the Fog`},85303:{ko:`관희의 챠이카`,en:`Chaika: The Coffin Princess`},85338:{en:`Brave Witches`},85367:{ko:`미미의 컴퓨터 여행`,en:`Mīmu Iro Iro Yume no Tabi`},85437:{en:`Shinkai Densetsu Meremanoid`},85557:{en:`Oneechan ga Kita`},85558:{en:`Future Card Buddyfight`},86432:{en:`Fushigi Mahō Fan Fan Pharmacy`},86434:{en:`Alice SOS`},86437:{ko:`인형공주 리카`,en:`Super Doll Licca-chan`},86439:{en:`Karasu Tengu Kabuto`},86445:{ko:`하늘의 유실물: 영원한 나의 새장`,en:`Heaven's Lost Property Final – The Movie: Eternally My Master`},86517:{ko:`방과후의 플레이아데스`,en:`Wish Upon the Pleiades`},86721:{en:`Gatchaman Crowds`},86804:{en:`Strange+`},86979:{en:`Shin Hakkenden`},86980:{en:`D4 Princess`},87113:{en:`Witchcraft Works`},87625:{ko:`노부나가 더 풀`,en:`Nobunaga the Fool`},87717:{en:`Baby Steps`},88287:{ko:`주문은 토끼입니까?`,en:`Is the Order a Rabbit?`},88433:{en:`Parasyte: The Maxim`},88473:{en:`Mushi-Shi: The Shadow that Devours the Sun`},88493:{en:`One Week Friends`},88676:{en:`Tokyo ESP`},88750:{en:`Miami Guns`},88751:{en:`Cybersix`},89216:{en:`The Kawai Complex Guide to Manors and Hostel Behavior`},89279:{ko:`명탐정 코난: 이차원의 저격수`,en:`Detective Conan: Dimensional Sniper`},89330:{en:`Karate Master`},89332:{en:`Ganbare Genki`},89420:{en:`Sabu to Ichi Torimono Hikae`},89485:{en:`Brynhildr in the Darkness`},89486:{en:`Ghost in the Shell: Arise - Border 3: Ghost Tears`},89511:{ko:`버디 컴플렉스`,en:`Buddy Complex`},89712:{ko:`우주랜드 위기일발`,en:`Dorami-chan & Doraemons: Space Land's Critical Event`},89725:{en:`Chance Pop Session`},89726:{en:`Magical Meow Meow Taruto`},89728:{ko:`하품요정 아쿠비`,en:`Akubi-chan`},89751:{en:`The Comic Artist and His Assistants`},89841:{ko:`행복장의 오코죠상`,en:`Okojo-san`},90222:{en:`Kamigami no Asobi`},90322:{en:`Don't Leave Me Alone, Daisy`},90349:{en:`Meet the Pegasus`},90367:{ko:`추억의 마니`,en:`When Marnie Was There`},90368:{ko:`극장판 포켓몬스터 XY: 파괴의 고치`,en:`Pokémon the Movie: Diancie and the Cocoon of Destruction`},90388:{ko:`류가죠 나나나의 매장금`,en:`Nanana's Buried Treasure`},90537:{en:`Animated Classics of Japanese Literature`},90815:{ko:`나가토 유키짱의 소실`,en:`The Disappearance of Nagato Yuki-chan`},90968:{en:`Saikin, Imōto no Yōsu ga Chotto Okaishiin Da Ga.`},91085:{ko:`산타 컴퍼니`,en:`Santa Company`},91135:{en:`Majin Bone`},91222:{en:`Hanayamata`},91517:{en:`Sugar Soldier`},91573:{en:`Romantica Clock`},91626:{en:`Dai-Shogun – Great Revolution`},91640:{en:`Daimidaler: Prince vs Penguin Empire`},91985:{en:`In Search of the Lost Future`},91986:{en:`Rage of Bahamut`},92161:{ko:`유희왕 ARC-V`,en:`Yu-Gi-Oh! Arc-V`},92412:{ko:`짱구는 못말려 극장판: 가친코! 역습의 로봇아빠`,en:`Crayon Shin-chan: Serious Battle! Robot Dad Strikes Back`},92429:{en:`Gonna be the Twin-Tail!!`},92705:{en:`Mushi-Shi: Next Passage`},92836:{en:`Ao Haru Ride`},93424:{ko:`그래도 세계는 아름다워`,en:`The World Is Still Beautiful`},93509:{ko:`이누가미 양과 네코야마 양`,en:`Inugami-san to Nekoyama-san`},93545:{ko:`아마기 브릴리언트 파크`,en:`Amagi Brilliant Park`},93865:{en:`Momo Kyun Sword`},94040:{en:`Myriad Colors Phantom World`},94236:{en:`Locodol`},94244:{ko:`아카메가 벤다!`,en:`Akame ga Kill!`},95010:{en:`Free! - Eternal Summer`},95095:{ko:`Selector Infected WIXOSS`,en:`Selector Infected WIXOSS`},95618:{en:`Broken Blade`},95679:{ko:`언제나! 괴짜가족`,en:`Always! Super Radical Gag Family`},95800:{ko:`도라에몽: 스탠바이미`,en:`Stand by Me Doraemon`},95824:{en:`Yamishibai, season 2`},95825:{ko:`블레이드 앤 소울`,en:`Blade & Soul`},95948:{en:`Speed Racer`},96046:{en:`Firestorm`},96113:{en:`Ronja, the Robber's Daughter`},96537:{en:`Nono-chan`},96600:{en:`World Break: Aria of Curse for a Holy Swordsman`},96775:{en:`Lady Jewelpet`},96787:{en:`Terra Formars, season 1`},96918:{ko:`알드노아. 제로`,en:`Aldnoah.Zero`},96977:{en:`Trinity Seven`},97134:{en:`Anime Ganbare Goemon`},97927:{en:`Himegoto`},98294:{en:`Aikatsu! The Movie`},98370:{ko:`라이브온 카드리버`,en:`Live On Cardliver Kakeru`},98426:{en:`Super Zugan`},98429:{en:`Kentauros no Densetsu`},98874:{en:`Eden's Bowy`},99505:{ko:`글라스립`,en:`Glasslip`},99538:{en:`When Supernatural Battles Became Commonplace`},99740:{en:`M3: The Dark Metal`},99748:{ko:`프리파라`,en:`PriPara`},100040:{ko:`천체의 메소드`,en:`Celestial Method`},100205:{en:`The Testament of Sister New Devil`},100403:{ko:`시원찮은 그녀를 위한 육성방법`,en:`Saekano: How to Raise a Boring Girlfriend`},100437:{en:`Lupin the IIIrd: Daisuke Jigen's Gravestone`},100443:{ko:`잔향의 테러`,en:`Terror in Resonance`},100444:{ko:`4월은 너의 거짓말`,en:`Your Lie in April`},100448:{en:`Harmony`},100449:{ko:`월간순정 노자키 군`,en:`Monthly Girls' Nozaki-kun`},100498:{en:`Shirogane no Ishi Argevollen`},100511:{en:`Black Butler: Book of Murder`},100526:{en:`Black Butler: Book of Circus`},100557:{en:`Dramatical Murder`},100858:{ko:`마크로스 델타`,en:`Macross Delta`},101066:{en:`Karaoke Senshi Mike Jirō`},101265:{ko:`딱지왕 김태풍`,en:`Gigant Big-Shot Tsukasa`},101268:{en:`Age 12`},101322:{en:`Re:_Hamatora`},101518:{en:`Wolf Girl and Black Prince`},101820:{ko:`일곱 개의 대죄`,en:`The Seven Deadly Sins`},102134:{ko:`역시 내 청춘 러브코메디는 잘못됐다. 속`,en:`My Teen Romantic Comedy SNAFU TOO!`},109386:{ko:`페이트/스테이 나이트 [Unlimited Blade Works] 2기`,en:`Fate/stay night [Unlimited Blade Works] Season 2`},113292:{ko:`죠죠의 기묘한 모험 스타더스트 크루세이더즈 이집트편`,en:`JoJo's Bizarre Adventure: Stardust Crusaders - Battle in Egypt`},115908:{ko:`울려라! 유포니엄`,en:`Sound! Euphonium`},118335:{ko:`진격의 거인 2기`,en:`Attack on Titan Season 2`},120187:{ko:`건어물 여동생! 우마루짱`,en:`Himouto! Umaru-chan`},102140:{en:`Anti-Magic Academy: The 35th Test Platoon`},102694:{en:`Magimoji Rurumo`},102713:{en:`Samurai Gun`},102774:{en:`Miss Hokusai`},102932:{en:`Tokimeki Tonight`},103023:{en:`Lance N' Masques`},103075:{ko:`원탁의 기사 이야기 불타올라라 아서`,en:`King Arthur`},103127:{en:`Denkigai no Honya-san`},103671:{ko:`노부나가 콘체르토`,en:`Nobunaga Concerto`},103718:{ko:`돌아왔다 도라에몽`,en:`Doraemon Comes Back`},104017:{ko:`버추어 파이터`,en:`Virtua Fighter`},104138:{en:`Merman in My Tub`},104195:{en:`Sweet Valerian`},104529:{ko:`부탁해! 마이멜로디`,en:`Onegai My Melody`},104906:{en:`World Trigger`},105075:{en:`Blood Blockade Battlefront`},105129:{en:`Hakugei: Legend of the Moby Dick`},105255:{en:`Knights of Sidonia: Battle for Planet Nine`},105860:{en:`Igano Kabamaru`},105875:{ko:`건담 빌드 파이터즈 트라이`,en:`Gundam Build Fighters Try`},105969:{en:`Gourmet Girl Graffiti`},106207:{en:`Mushi-Shi: Next Passage`},106291:{en:`RGB Adventure`},106292:{en:`Isuca`},106293:{en:`Akubi-chan`},106314:{en:`selector spread WIXOSS`},106329:{ko:`극장판 유희왕 더 다크 사이드 오브 디멘션즈`,en:`Yu-Gi-Oh!: The Dark Side of Dimensions`},106359:{en:`The Sea Prince and the Fire Child`},106818:{ko:`암살교실`,en:`Assassination Classroom`},106834:{en:`Mobile Suit Gundam-san`},106879:{en:`Girl Friend Beta`},106981:{ko:`총황무진의 파프니르`,en:`Unlimited Fafnir`},107186:{en:`Mysterious Joker`},107435:{ko:`개구리 왕눈이`,en:`Demetan Croaker, The Boy Frog`},107437:{en:`Hurricane Polymar`},107446:{ko:`극장판 요괴워치: 탄생의 비밀이다냥!`,en:`Yo-kai Watch: Tanjō no Himitsu da Nyan!`},107452:{en:`The Adventures of Pepero`},107454:{en:`Dororo`},107474:{en:`Yona of the Dawn`},107476:{en:`Beyond the Boundary: I'll Be Here – Past`},107543:{en:`Ghost in the Shell: Arise - Border 4: Ghost Stands Alone`},107957:{en:`Gangsta`},108010:{ko:`음악소녀`,en:`Ongaku Shōjo`},108093:{ko:`도라에몽 노비타의 우주영웅기`,en:`Doraemon: Nobita's Space Heroes`},108377:{en:`Sky Wizards Academy`},108438:{ko:`드래곤볼 Z: 부활의 F`,en:`Dragon Ball Z: Resurrection 'F'`},108757:{ko:`앱솔루트 듀오`,en:`Absolute Duo`},108820:{ko:`포켓몬 더 무비 XY: 광륜의 초마신 후파`,en:`Pokémon the Movie: Hoopa and the Clash of Ages`},109053:{ko:`더 라스트: 나루토 더 무비`,en:`The Last: Naruto the Movie`},109066:{en:`Genshi Shōnen Ryū`},109271:{en:`Odin: Photon Sailer Starlight`},109328:{ko:`유우키 유우나는 용자다`,en:`Yuki Yuna is a Hero`},109541:{en:`Junjō Romantica, season 3`},109739:{en:`Digimon Adventure Tri. 1`},109775:{en:`Tribe Cool Crew`},109948:{ko:`크로스 앙쥬 천사와 용의 윤무`,en:`Cross Ange`},109956:{en:`Magical Girl Ore`},110048:{ko:`감옥학원`,en:`Prison School`},110467:{ko:`시로바코`,en:`Shirobako`},110589:{ko:`나비꿈 - 량산보, 주잉타이`,en:`The Butterfly Lovers: Leon and Jo`},110600:{en:`The Rolling Girls`},110867:{en:`Magical Girl Lyrical Nanoha ViVid`},111231:{en:`Atashin'chi: The 3D Movie`},111243:{ko:`파티사우루스 렉스`,en:`Partysaurus Rex`},111308:{ko:`우주 흑기사`,en:`Space Black Knight`},112146:{ko:`오버로드 1기`,en:`Overlord season 1`},112305:{en:`Triage X`},112435:{en:`Mirai Keisatsu Urashiman`},112660:{en:`Atagoul wa Neko no Mori`},112770:{ko:`공각기동대 신극장판`,en:`Ghost in the Shell: The New Movie`},112884:{ko:`신데렐라 2`,en:`Cinderella II: Dreams Come True`},112976:{en:`The Straw Man`},113067:{ko:`어벤저스 컨피덴셜: 블랙 위도우 & 퍼니셔`,en:`Avengers Confidential: Black Widow & Punisher`},113084:{ko:`신데렐라 3`,en:`Cinderella III: A Twist in Time`},113135:{ko:`오만한 장군`,en:`The Proud General`},114394:{en:`Cute High Earth Defense Club LOVE!`},114685:{ko:`플라스틱 메모리즈`,en:`Plastic Memories`},114808:{en:`Pyū to Fuku! Jaguar`},114926:{en:`Elf 17`},115732:{ko:`하나와 앨리스: 살인사건`,en:`The Case of Hana & Alice`},115780:{en:`Shimoneta`},115932:{en:`Tsukimonogatari`},116034:{en:`Yatterman Night`},116045:{ko:`나의 그녀는 구미호 (중국의 애니메이션)`,en:`Monster List`},116287:{ko:`던전에서 만남을 추구하면 안 되는 걸까`,en:`Is It Wrong to Try to Pick Up Girls in a Dungeon?`},116461:{ko:`식극의 소마`,en:`Food Wars!: Shokugeki no Soma`},116754:{en:`Tezuka Osamu no Don Dracula`},116871:{ko:`아르슬란 전기`,en:`The Heroic Legend of Arslan`},116901:{ko:`극장판 요괴워치: 염라대왕과 5개의 이야기다냥!`,en:`Yo-Kai Watch: Enma Daiō to Itsutsu no Monogatari da Nyan!`},117556:{en:`Castle Town Dandelion`},117558:{ko:`에토타마`,en:`Etotama`},117601:{en:`Aokana: Four Rhythm Across the Blue`},117676:{ko:`산다람쥐 로키 처크`,en:`Fables of the Green Forest`},117731:{en:`Rin-ne, season 1`},117777:{ko:`목소리의 형태`,en:`A Silent Voice`},118067:{ko:`육화의 용사`,en:`Rokka: Braves of the Six Flowers`},118098:{en:`Knights of Sidonia: The Movie`},118573:{en:`Fist of the North Star – Legend of Raoh II`},118575:{ko:`진구세주전설 북두의 권 ZERO: 켄시로전`,en:`Shin Kyûseishu densetsu Hokuto no Ken - Kenshirô den`},118781:{ko:`갑철성의 카바네리`,en:`Kabaneri of the Iron Fortress`},118782:{ko:`펀치라인`,en:`Punch Line`},118785:{ko:`란포기담 Game of Laplace`,en:`Rampo Kitan: Game of Laplace`},118906:{ko:`야마다와 7인의 마녀`,en:`Yamada-kun and the Seven Witches`},118908:{en:`Beyond the Boundary: I'll Be Here – Future`},119187:{ko:`명탐정 코난: 업화의 해바라기`,en:`Detective Conan: Sunflowers of Inferno`},119320:{en:`Shōwa Ahō Zhoshi Akanuke Ichiban!`},119344:{ko:`마음이 외치고 싶어해`,en:`The Anthem of the Heart`},119364:{en:`This Boy Suffers from Crystallization`},119394:{en:`Shōwa Genroku Rakugo Shinjū`},119577:{en:`Adventures of the Little Mermaid`},119687:{en:`Ange Vierge`},119795:{ko:`괴물의 아이`,en:`The Boy and the Beast`},119886:{ko:`미카구라 학원 조곡`,en:`Mikagura School Suite`},120191:{ko:`보루토: 나루토 더 무비`,en:`Boruto: Naruto the Movie`},120224:{en:`Aria the Scarlet Ammo AA`},120700:{en:`Mushi-Shi: Bell Droplets`},120701:{en:`Rainy Cocoa, season 1`},120925:{ko:`샤를로트`,en:`Charlotte`},120935:{en:`Demon Lord Dante`},121508:{en:`Fortune Dogs`},121740:{ko:`미니도라 SOS!!`,en:`Mini-Dora SOS`},121742:{ko:`아라라♥소년 산적단!`,en:`Wow, The Kid Gang of Bandits`},121745:{ko:`2112년 도라에몽의 탄생`,en:`2112: The Birth of Doraemon`},121746:{ko:`골!골!골!`,en:`Goal! Goal! Goal!!`},121747:{ko:`도라에몽 노비타의 결혼전야`,en:`Nobita's the Night Before a Wedding`},121748:{ko:`할머니의 추억`,en:`Memories of Grandma`},122567:{ko:`배틀 스피리츠 버닝소울`,en:`Battle Spirits: Burning Soul`},122606:{en:`Ultimate Otaku Teacher`},122890:{ko:`짱구는 못말려 극장판: 나의 이사 이야기 선인장 대습격`,en:`Crayon Shin-Chan: My Moving Story! Cactus Large Attack!`},123178:{en:`Taboo Tattoo`},123539:{en:`My Monster Secret`},124185:{en:`Ushio & Tora`},124532:{ko:`유리의 꽃과 부수는 세계`,en:`Vitreous Flower Destroys the World`},124615:{en:`Million Doll`},124630:{ko:`래미의 초특급 시간여행`,en:`Pleasant Goat and Big Big Wolf – Amazing Pleasant Goat`},125049:{ko:`댄스 위드 데빌즈`,en:`Dance with Devils`},125562:{en:`Mainichi Kaasan`},125624:{en:`Sushi and Beyond`},125807:{en:`Ghost in the Shell: Arise - Alternative Architecture`},125896:{en:`Danchigai`},126024:{en:`Aquarion Logos`},126034:{en:`Snow White with the Red Hair 1st season`},126173:{en:`ReLIFE`},126175:{en:`Momokuri`},126461:{en:`Beautiful Bones: Sakurako's Investigation`},126779:{en:`Aoharu × Machinegun`},127194:{ko:`마테를링크의 파랑새: 틸틸과 미틸의 모험 여행`,en:`Maeterlinck's Blue Bird: Tyltyl and Mytyl's Adventurous Journey`},127355:{en:`Queen Millennia`},127461:{en:`Yamato 2520`},127563:{ko:`원펀맨`,en:`One-Punch Man`},127573:{en:`YuruYuri San☆Hai!`},127724:{en:`Chivalry of a Failed Knight`},127979:{en:`Monster Musume`},128245:{en:`The Adventures of Tyrano Boy`},129007:{ko:`스타뮤`,en:`Star-Myu`},129246:{ko:`하이 스피드! - 프리! 스타팅 데이즈`,en:`High Speed! - Free! Starting Days`},129805:{en:`Chaos;Child`},129807:{ko:`Steins;Gate 0`,en:`Steins;Gate 0`},129823:{en:`Jewelpet: Magical Change`},130093:{en:`Magical Somera-chan`},130116:{en:`A Sumo Wrestler's Tail`},131172:{en:`GoShogun: The Time Étranger`},131540:{ko:`극장판 셀렉터: 디스트럭티드 위크로스`,en:`Selector Destructed WIXOSS the Movie`},131756:{ko:`톰과 제리: 사라진 드래곤`,en:`Tom and Jerry: The Lost Dragon`},131901:{en:`Dies Irae`},132220:{ko:`드래곤볼 슈퍼`,en:`Dragon Ball Super`},132481:{en:`Invisible Loneliness`},132817:{ko:`켄간 아슈라 1기 파트 1`,en:`Kengan Ashura`},132829:{en:`Makura no Danshi`},133192:{ko:`영 블랙 잭`,en:`Young Black Jack`},133387:{ko:`최약무패의 신장기룡`,en:`Undefeated Bahamut Chronicle`},133403:{en:`Hundred`},133760:{en:`Mickey's Revue`},133860:{ko:`주토피아`},134390:{en:`Schwarzesmarken`},134960:{en:`Maple Town`},134971:{en:`Super Bikkuriman`},135275:{ko:`이 멋진 세계에 축복을!`,en:`KONOSUBA -God's blessing on this wonderful world!`},135809:{en:`Pikaia!, season 1`},136764:{en:`KOWABON`},137693:{ko:`베이블레이드 버스트`,en:`Beyblade Burst`},138053:{en:`Anne Happy`},138193:{ko:`선더버드 2086`,en:`Thunderbirds 2086`},138440:{en:`First Love Monster`},138829:{en:`Owarimonogatari I`},138960:{en:`Onsen Yōsei Hakone-chan`},139137:{ko:`클래시컬로이드`,en:`ClassicaLoid`},139221:{ko:`디멘션W`,en:`Dimension W`},139317:{en:`Aikatsu!, season 2`},139318:{en:`Aikatsu!, season 3`},139324:{ko:`기동전사 건담 철혈의 오펀스`,en:`Mobile Suit Gundam: Iron-Blooded Orphans`},139377:{en:`Japan, Our Homeland`},139408:{ko:`오소마츠상`,en:`Mr. Osomatsu`},139655:{en:`Initial D Battle Stage`},139663:{ko:`영화 마루코는 아홉살 - 이탈리아에서 온 소년`,en:`Chibi Maruko-chan: Italia Kara Kita Shōnen`},139670:{ko:`도라에몽 신 노비타의 일본탄생`,en:`Doraemon: Nobita and the Birth of Japan 2016`},139786:{en:`Age 12`},139800:{en:`Tantei Team KZ Jiken Note`},139844:{ko:`4차원 탐정 똘비`,en:`Flint the Time Detective`},139949:{ko:`톰과 제리: 스파이 대작전`,en:`Tom and Jerry: Spy Quest`},139951:{ko:`톰과 제리: 잭과 콩나무`,en:`Tom and Jerry's Giant Adventure`},139952:{ko:`톰과 제리: 로빈 후드 앤 히즈 메리 마우스`,en:`Tom and Jerry: Robin Hood and His Merry Mouse`},139955:{ko:`톰과 제리: 셜록 홈즈`,en:`Tom and Jerry Meet Sherlock Holmes`},140001:{ko:`Re: 제로부터 시작하는 이세계 생활`,en:`Re:ZERO -Starting Life in Another World-`},140974:{ko:`정글북`,en:`The Jungle Book`},141225:{en:`Comet Lucifer`},141564:{ko:`칠색전기`,en:`Plant Of 7 Colors`},141616:{en:`Aikatsu!, season 4`},141710:{ko:`호리`,en:`Holly the Ghost`},141736:{ko:`몬타나 존스`,en:`Montana Jones`},141799:{ko:`플라잉 위치`,en:`Flying Witch`},141806:{en:`Tonkatsu DJ Agetarō`},142091:{ko:`태양의 아이 에스테반`,en:`The Mysterious Cities of Gold`},142263:{ko:`루돌프와 많이있어`,en:`Rudolf and Ippaiattena`},142282:{en:`Ancient Ruler Dinosaur King DKidz Adventure`},142507:{ko:`우주선 사지타리우스`,en:`Uchūsen Sagittarius`},142758:{en:`And You Thought There Is Never a Girl Online?`},142812:{en:`Joker Game`},142990:{en:`Rainbow Days`},143099:{en:`Cute High Earth Defense Club LOVE! LOVE!`},143205:{ko:`미나미 카마쿠라 고교 여자 자전거부`,en:`Minami Kamakura High School Girls Cycling Club`},143740:{en:`Ushio & Tora`},144043:{en:`Code:Realize − Guardian of Rebirth`},144357:{ko:`문호 스트레이 독스`,en:`Bungo Stray Dogs`},144843:{ko:`하이 스쿨 플릿`,en:`High School Fleet`},144846:{ko:`원피스 필름 골드`,en:`One Piece Film: Gold`},145354:{en:`Manaria Friends`},145407:{en:`Snow White with the Red Hair 2nd season`},145457:{ko:`석고 보이즈`,en:`Sekkō Boys`},145735:{en:`Kagewani`},145908:{en:`Three Leaves, Three Colors`},145946:{ko:`마법소녀 육성계획`,en:`Magical Girl Raising Project`},146104:{en:`Koyomimonogatari`},146162:{ko:`JK메시!`,en:`JK-Meshi!`},146402:{ko:`브레이브 비츠`,en:`Brave Beats`},147067:{en:`Persona 5 The Animation: The Day Breakers`},147068:{en:`March Comes In Like a Lion, season 1`},147438:{en:`Hybrid x Heart Magias Academy Ataraxia`},147568:{ko:`Rewrite`,en:`Rewrite`},147869:{en:`Ōgon Bat`},148099:{ko:`극장판 소드 아트 온라인 -오디널·스케일-`,en:`Sword Art Online The Movie: Ordinal Scale`},148226:{ko:`킹 오브 프리즘`,en:`King of Prism by Pretty Rhythm`},148241:{en:`Mahou Shoujo Nante Mouiidesukara`},148281:{ko:`키즈나이버`,en:`Kiznaiver`},148361:{en:`Kuma Miko: Girl Meets Bear`},148389:{ko:`흑집사: 북 오브 더 아틀란틱`,en:`Black Butler: Book of the Atlantic`},148416:{en:`This Boy Is a Professional Wizard`},148631:{en:`Huckleberry no Bōken`},148726:{ko:`재와 환상의 그림갈`,en:`Grimgar of Fantasy and Ash`},148871:{en:`The World of Hans Christian Andersen`},149959:{en:`Big Order`},149993:{en:`Girls Beyond the Wasteland`},150246:{en:`Full Metal Panic! Invisible Victory`},150955:{ko:`나의 히어로 아카데미아`,en:`My Hero Academia`},152079:{en:`The Monkey Fishing`},152092:{ko:`극장판 울려라! 유포니엄 ~키타우지 고교 관악부에 오신 걸 환영합니다~`,en:`Sound! Euphonium: The Movie – Welcome to the Kitauji High School Concert Band`},152567:{en:`Yamishibai, season 3`},153214:{en:`BBK/BRNK`},154971:{ko:`간츠: 오`,en:`Gantz: O`},155281:{ko:`럭 앤 로직`,en:`Luck & Logic`},155704:{en:`Tanaka-kun Is Always Listless`},156591:{ko:`진혼가 1기`,en:`Rakshasa Street 1`},156731:{ko:`가로〈GARO〉‐DIVINE FLAME‐`,en:`Garo: Divine Flame`},156734:{en:`Digimon Adventure Tri. 2`},157902:{en:`Andersen Monogatari`},158316:{ko:`모브사이코 100 3기`,en:`Mob Psycho 100`},159159:{ko:`앙상블 스타즈!`,en:`Ensemble Stars!`},159335:{ko:`짱구는 못말려 극장판: 폭풍수면! 꿈꾸는 세계 대돌격`,en:`Crayon Shin-chan: Fast Asleep! Dreaming World Big Assault!`},159661:{en:`Kuromukuro`},159690:{en:`Magia Record`},159725:{ko:`나소흑전기: 첫만남편`,en:`The Legend of Hei`},159795:{en:`Love Tyrant`},160209:{ko:`너의 이름은.`,en:`Your Name`},161679:{ko:`기파이터 태랑`,en:`Ki Fighter Taerang`},161765:{en:`Kado: The Right Answer`},161771:{en:`Bite Me! Chameleon`},161793:{en:`D.Gray-man Hallow`},162040:{en:`Berserk, season 1`},162715:{ko:`클락워크 플래닛`,en:`Clockwork Planet`},162792:{en:`Sushi Police`},163046:{ko:`마요이가`,en:`The Lost Village`},163447:{en:`Usakame`},165046:{en:`Days`},165553:{en:`Love Live! Sunshine!!, season 1`},165785:{en:`Soul Buster`},165789:{en:`Don Chuck Monogatari`},165805:{en:`Chronos Ruler`},165892:{en:`Digimon Adventure Tri. 3`},165972:{en:`Magic of Stella`},166763:{en:`Animentary: Ketsudan`},167235:{en:`Age 12: A Little Heart-Pounding, season 1`},167434:{en:`Girlish Number`},167518:{en:`Endride`},167655:{ko:`유녀전기`,en:`The Saga of Tanya the Evil`},168123:{en:`Bananya, season 1`},168204:{ko:`우주 패트롤 루루코`,en:`Space Patrol Luluco`},168417:{ko:`우동 나라의 황금색 털뭉치`,en:`Poco's Udon World`},168466:{ko:`노블레스: Awakening`,en:`Noblesse: Awakening`},168467:{ko:`Go! Go! 고마짱`,en:`Shonen Ashibe Go! Go! Goma-chan`},168905:{ko:`불쾌한 모노노케안`,en:`The Morose Mononokean`},169425:{en:`Orange`},169499:{en:`Monarch: The Big Bear of Tallac`},169705:{ko:`넥스트 젠`,en:`Next Gen`},170044:{ko:`배틀 스피리츠 더블 드라이브`,en:`Battle Spirits: Double Drive`},170242:{en:`Ninja Girl & Samurai Master`},170261:{en:`Sweetness and Lightning`},172155:{en:`Sword Oratoria: Is It Wrong to Try to Pick Up Girls in a Dungeon? On the Side`},172492:{ko:`내가 인기 있어서 어쩌자는 거야`,en:`Kiss Him, Not Me`},172494:{ko:`극장판 마법과고교의 열등생 별을 부르는 소녀`,en:`The Irregular at Magic High School: The Movie – The Girl Who Summons the Stars`},172498:{ko:`에로망가 선생`,en:`Eromanga Sensei`},172588:{en:`Crane Game Girls`},173303:{en:`Urara Meirocho`},173850:{en:`The Silver Guardian`},174043:{ko:`이 멋진 세계에 축복을! 2`,en:`KONOSUBA -God's blessing on this wonderful world! 2`},174138:{ko:`변변찮은 마술강사와 금기교전`,en:`Akashic Records of Bastard Magical Instructor`},174142:{ko:`배를 엮다`,en:`The Great Passage`},174143:{ko:`쓰레기의 본망`,en:`Scum's Wish`},174519:{en:`Regalia: The Three Sacred Stars`},174584:{en:`Flip Flappers`},174592:{ko:`핸드 셰이커`,en:`Hand Shakers`},174638:{en:`Natsume's Book of Friends Five`},175198:{ko:`91 데이즈`,en:`91 Days`},175404:{en:`Island`},175424:{en:`Katsugeki! Touken Ranbu`},175457:{ko:`일인지하 THE OUTCAST`,en:`Hitori No Shita - The Outcast: Season 1`},175525:{en:`Touken Ranbu: Hanamaru`},175529:{ko:`타임 보칸 24`,en:`Time Bokan 24`},175536:{en:`Scorching Ping Pong Girls`},175596:{en:`Owarimonogatari II`},176296:{ko:`킹스글레이브: 파이널 판타지 XV`,en:`Kingsglaive: Final Fantasy XV`},176478:{en:`Kemono Friends, season 1`},177798:{ko:`피노키오의 모험`,en:`Pinocchio: The Series`},178624:{en:`Battle Girl High School`},179097:{ko:`로스토레이지 인사이티드 위크로스`,en:`Lostorage incited WIXOSS`},179795:{en:`Anonymous Noise`},179949:{ko:`코바야시네 메이드래곤`,en:`Miss Kobayashi's Dragon Maid`},180211:{en:`The High School Life of a Fudanshi`},181090:{en:`Kiitaro's Yokai Picture Diary`},181354:{ko:`사이키 쿠스오의 재난 시즌 2`,en:`The Disastrous Life of Saiki K.`},181495:{ko:`트러블 초콜릿`,en:`Trouble Chocolate`},183216:{ko:`디지몬 유니버스 어플리 몬스터즈`,en:`Digimon Universe: App Monsters`},183295:{en:`Osomatsu-kun`},183878:{ko:`바이올렛 에버가든`,en:`Violet Evergarden`},187276:{ko:`노 게임 노 라이프 제로`,en:`No Game No Life Zero`},217300:{ko:`진격의 거인 3기`,en:`Attack on Titan Season 3`},183891:{en:`Cardcaptor Sakura: Clear Card`},184059:{en:`Atom: The Beginning`},184745:{en:`Age 12: A Little Heart-Pounding, season 2`},184884:{en:`Heybot!`},185317:{en:`Kochira Katsushika-ku Kamearikouen-mae Hashutsujo The Final: Ryotsu Kankichi Saigo no Hi`},185420:{en:`Miss Bernard said.`},185442:{ko:`마법선생 네기마`,en:`UQ Holder!`},185562:{en:`Armed Girl's Machiavellism`},185762:{en:`Masamune-kun's Revenge, season 1`},186034:{en:`Blue Exorcist, season 2`},186447:{ko:`캐논 버스터즈`,en:`Cannon Busters`},186515:{ko:`BanG Dream!`,en:`BanG Dream!, season 1`},186570:{en:`Trinity Seven the Movie: The Eternal Library and the Alchemist Girl`},186620:{ko:`대호법`,en:`Dahufa`},186908:{en:`Hitorijime My Hero`},187112:{en:`Matoi the Sacred Slayer`},187132:{ko:`도라에몽 노비타의 남극 카치코치 대모험`,en:`Doraemon the Movie 2017: Great Adventure in the Antarctic Kachi Kochi`},187556:{en:`Nazotokine`},187605:{ko:`수 캣`,en:`Sue Cat`},187692:{en:`Arrow Emblem: Hawk of the Grand Prix`},188091:{en:`Gabriel DropOut`},188412:{ko:`후우카(애니)`,en:`Fūka`},188708:{ko:`달려라 또뽀`,en:`Topo Gigio`},188709:{ko:`달려라 또뽀`,en:`Topo Gigio`},188867:{en:`Patta Potta Monta`},188881:{ko:`마린보이`,en:`Marine Boy`},188948:{ko:`배너의 모험`,en:`Bannertail: The Story of Gray Squirrel`},188951:{ko:`은하순찰대`,en:`Galactic Patrol Lensman`},188953:{en:`Hoero! Bun Bun`},188956:{en:`Yōkaiden Nekome Kozō`},189018:{en:`Eagle Sam`},189382:{ko:`초 로봇 생명체 트랜스포머 마이크론 전설`,en:`Transformers: Armada`},189383:{ko:`트랜스포머 슈퍼링크`,en:`Transformers: Energon`},189446:{en:`ID-0`},189545:{en:`Sengokuchojugiga`},189668:{ko:`초원의 소녀 로라`,en:`Laura, The Prairie Girl`},189678:{en:`Ultra B`},189984:{en:`Nil Admirari no Tenbin`},190436:{en:`Adventures of the Little Koala`},190441:{en:`Idolish7, season 1`},190793:{en:`Nyanbo!`},190907:{ko:`히나코 노트`,en:`Hinako Note`},191056:{en:`The Dragon Dentist`},191653:{en:`Time Prisoners`},191956:{en:`Interviews with Monster Girls`},192202:{en:`Digimon Adventure Tri. 4`},192203:{en:`Digimon Adventure Tri. 5`},192204:{en:`Digimon Adventure Tri. 6`},192247:{ko:`TO BE HERO`,en:`To Be Hero`},192252:{en:`Restaurant to Another World, season 1`},192314:{en:`Hagane Orchestra`},192428:{en:`Tsugumomo`},192442:{ko:`루팡 3세: 피보라의 이시카와 고에몬`,en:`Lupin the IIIrd: Goemon Ishikawa's Spray of Blood`},192485:{ko:`아이돌 사변`,en:`Idol Incidents`},192844:{en:`DT Eightron`},192906:{en:`Berserk, season 2`},193282:{en:`Nyanko Days`},193378:{ko:`사쿠라다 리셋`,en:`Sagrada Reset`},193619:{en:`One-Punch Man, season 2`},193639:{en:`Orange: Future`},194858:{ko:`메이지 도쿄 연가`,en:`Meiji Tokyo Renka`},194877:{ko:`월요일의 타와와`,en:`Tawawa on Monday`},194886:{en:`Uchida Shungicu no Noroi no One Piece`},195012:{en:`Beet the Vandel Buster: Excellion`},195185:{ko:`짱구는 못말려 극장판: 습격!! 외계인 덩덩이`,en:`Crayon Shin-chan: Invasion!! Alien Shiriri`},195229:{ko:`세이렌`,en:`Seiren`},195249:{en:`Shelter`},195327:{en:`6-tsugo to Ōma no Monogatari`},195434:{en:`The Royal Tutor`},195669:{en:`Chiruran: Nibun no Ichi`},195713:{en:`Evil or Live`},195723:{en:`Gekidol`},195843:{en:`Record of Grancrest War`},195914:{en:`Fushigi no Kuni no Alice`},196053:{ko:`키라키라☆프리큐어 아라모드`,en:`KiraKira Pretty Cure a la Mode`},196288:{en:`Wild Knights Gulkeeva`},196773:{en:`Fate/Grand Order: First Order`},197162:{en:`Hulaing Babies`},197200:{en:`Ikemen Sengoku: Bromances Across Time`},197441:{ko:`앨리스와 조로쿠`,en:`Alice & Zoroku`},198098:{en:`Citrus`},198099:{en:`NTR: Netsuzou Trap`},198395:{en:`One Room`},198396:{en:`Room Mate`},198675:{en:`My First Girlfriend Is a Gal`},198961:{en:`Frame Arms Girl`},199228:{ko:`코드 기어스 부활의 를르슈`,en:`Code Geass: Lelouch of the Resurrection`},199425:{ko:`투라대륙 (중국의 애니메이션)`,en:`Soul Land`},199827:{en:`Yamishibai, season 4`},200084:{ko:`18if`,en:`18if`},200355:{ko:`츠키노 예능 프로덕션`,en:`Tsukipro the Animation`},200547:{ko:`사쿠라 퀘스트`,en:`Sakura Quest`},200589:{en:`Death March to the Parallel World Rhapsody`},201754:{en:`A Centaur's Life`},202256:{ko:`메리와 마녀의 꽃`,en:`Mary and the Witch's Flower`},202268:{ko:`이누야시키`,en:`Inuyashiki`},202270:{en:`Kabaneri of the Iron Fortress: The Battle of Unato`},202419:{ko:`Re:CREATORS`,en:`Re:Creators`},202421:{en:`New Laughing Salesman`},202615:{ko:`유희왕 VRAINS`,en:`Yu-Gi-Oh! VRAINS`},202880:{en:`Black Clover, season 1`},203387:{en:`Natsume's Book of Friends Six`},203526:{ko:`메이드 인 어비스`,en:`Made in Abyss`},203812:{en:`Lostorage conflated WIXOSS`},204145:{ko:`블렌드 S`,en:`Blend S`},204200:{ko:`아이돌타임 프리파라`,en:`Idol Time PriPara`},204483:{en:`Action Heroine Cheer Fruits`},204864:{en:`Hana Kappa Adventure in the Butterfly Kingdom`},205113:{ko:`고래의 아이들은 모래 위에서 노래한다`,en:`Children of the Whales`},205310:{en:`Lost Song`},205450:{en:`The Wonderful Adventures of Nils`},206273:{ko:`DYNAMIC CHORD`,en:`Dynamic Chord`},206700:{en:`Frankenstein Family`},206737:{ko:`새벽을 알리는 루의 노래`,en:`Lu over the Wall`},207195:{ko:`유루캠△`,en:`Laid-Back Camp`},207573:{ko:`달이 아름답다`,en:`Tsuki ga Kirei`},207695:{ko:`부탁해! 미라클 캣츠`,en:`Omakase! Miracle Cat-dan`},207932:{ko:`산리오 남자`,en:`Sanrio Boys`},208081:{ko:`꼬마탐정 시양양과 후이타이랑`,en:`Pleasant Goat and Big Big Wolf: The Little Detective`},208324:{en:`Forest Fairy Five`},208355:{en:`Daria, season 1`},208408:{ko:`첨심격격`,en:`Ori-Princess`},208450:{en:`Aho-Girl`},208612:{en:`Fisherman Sanpei`},208754:{ko:`심심한 칠드런`,en:`Tsuredure Children`},208930:{en:`IDOLM@STER SideM`},209352:{ko:`Go! Go! 고마짱`,en:`Shonen Ashibe Go! Go! Goma-chan`},209408:{en:`Kakegurui, season 1`},209548:{en:`Kaiketsu Zorori`},209557:{en:`Ring ni Kakero`},209598:{ko:`합체용사 플러스터`,en:`Pluster World`},209625:{ko:`트랜스포머 카로봇`,en:`Transformers: Robots in Disguise`},209764:{en:`Cardfight!! Vanguard (2018), season 1`},210230:{en:`Killing Bites`},210231:{ko:`지옥소녀 요이노토기`,en:`Hell Girl: The Fourth Twilight`},210272:{en:`Love Live! Sunshine!!, season 2`},210458:{ko:`사랑은 비가 갠 뒤처럼`,en:`After the Rain`},210466:{ko:`신-맨`,en:`Shin-Men`},210806:{en:`Pikaia!!`},210864:{en:`The Ancient Magus' Bride, season 1`},210888:{en:`The Kabocha Wine`},210940:{en:`The World Yamizukan`},211066:{en:`Mitsuboshi Colors`},211089:{ko:`극장판 울려라! 유포니엄 ~전하고 싶은 멜로디~`,en:`Sound! Euphonium: The Movie – May the Melody Reach You!`},211160:{en:`Nessa no Haō Gandalla`},211276:{en:`Clione no Akari`},211287:{ko:`시골소녀 폴리아나`,en:`The Story of Pollyanna, Girl of Love`},211288:{ko:`신밧드의 모험`,en:`Arabian Nights: Sinbad's Adventures`},211437:{en:`Eureka Seven Hi-Evolution 1`},211438:{en:`Anemone: Eureka Seven Hi-Evolution`},211439:{en:`Eureka: Eureka Seven Hi-Evolution`},211559:{en:`Ancient Ruler Dinosaur King DKidz Adventure: Pterosaur Legend`},211562:{en:`Cute High Earth Defense Club LOVE! LOVE! LOVE!`},211567:{en:`March Comes In Like a Lion, season 2`},211581:{en:`Gurazeni, season 1`},211616:{en:`Free! Timeless Medley: The Bond`},211617:{en:`Free! Timeless Medley: The Promise`},211618:{en:`Free! Take Your Marks`},211723:{ko:`이세계는 스마트폰과 함께`,en:`In Another World With My Smartphone`},211844:{en:`School Babysitters`},211936:{en:`Princess Principal`},211994:{en:`Sengoku Night Blood`},212003:{ko:`우마무스메 프리티 더비`,en:`Umamusume: Pretty Derby`},212004:{ko:`우라하라`,en:`Urahara`},212146:{en:`Ms. Koizumi Loves Ramen Noodles`},212150:{ko:`발견 체험 너무 좋아! 시마지로`,en:`Hakken Taiken Daisuki! Shimajirō`},212151:{ko:`모두 착한 아이예요`,en:`Shima Shima Tora no Shimajirō`},212152:{ko:`시마지로 헤소카`,en:`Shimajirō Hesoka`},212153:{ko:`내 친구 호비`,en:`Shimajirō no Wow!`},212186:{en:`Kemono Friends 2`},212278:{en:`Just Because!`},212333:{en:`Soulmate Adventure 1st Season`},213076:{ko:`여동생만 있으면 돼.`,en:`A Sister's All You Need`},213509:{en:`Convenience Store Boy Friends`},213645:{en:`The Littl' Bits`},213669:{ko:`호호 아줌마`,en:`Mrs. Pepper Pot`},213786:{en:`Kagaku Bōkentai Tansar 5`},214167:{en:`Love Is Like a Cocktail`},214191:{en:`High School! Funny-face Club`},214265:{en:`Revue Starlight`},214272:{en:`Classroom of the Elite, season 1`},214671:{en:`Slow Start`},214799:{ko:`보석의 나라`,en:`Land of the Lustrous`},215158:{ko:`도사의 무녀`,en:`Katana Maidens: Toji No Miko`},215231:{ko:`미래의 미라이`,en:`Mirai of the Future`},215425:{ko:`중2병이라도 사랑이 하고 싶어! 테이크 온 미`,en:`Love, Chunibyo & Other Delusions! Take on Me`},215618:{en:`Non Non Biyori Movie: Vacation`},215726:{en:`Skirt no Naka wa Kedamono Deshita`},216371:{ko:`리즈와 파랑새`,en:`Liz and the Blue Bird`},216372:{ko:`극장판 울려라! 유포니엄 ~맹세의 피날레~`,en:`Sound! Euphonium: The Movie – Our Promise: A Brand New Day`},216376:{ko:`나나미짱`,en:`Nanami-chan`},216767:{en:`Yamishibai, season 5`},217066:{en:`Pikotaro's Lullaby La La By`},217072:{ko:`도라에몽 노비타의 보물섬`,en:`Doraemon: Nobita's Treasure Island`},217249:{ko:`코믹 걸즈`,en:`Comic Girls`},217285:{ko:`시도니아의 기사 : 사랑을 잣는 별`,en:`Knights of Sidonia: Love Woven in the Stars`},217573:{ko:`리락쿠마와 가오루 씨`,en:`Rilakkuma and Kaoru`},217660:{en:`The Rising of the Shield Hero, season 1`},218167:{en:`Kud Wafter`},218226:{en:`Chio's School Road`},218440:{en:`How to Keep a Mummy`},218707:{ko:`소녀종말여행`,en:`Girls' Last Tour`},218708:{ko:`우주보다 먼 곳`,en:`A Place Further Than The Universe`},218711:{ko:`달링 인 더 프랑키스`,en:`Darling in the Franxx`},218712:{ko:`SSSS.GRIDMAN`,en:`SSSS.Gridman`},218868:{en:`Mutafukaz`},218971:{ko:`이별의 아침에 약속의 꽃을 장식하자`,en:`Maquia: When the Promised Flower Blooms`},219200:{en:`Teasing Master Takagi-san, season 1`},219568:{en:`Hakata Tonkotsu Ramens`},219760:{ko:`나의 나타와 트랜스포머`,en:`My Nezha and Transformers`},220021:{ko:`모험소년 샤다`,en:`Bōken Shōnen Shadar`},220026:{ko:`비키 바이킹`,en:`Vicky the Viking`},220037:{ko:`왕고래 호세피나`,en:`Josephina the Whale`},220044:{en:`Kotencotenco`},220058:{en:`Chiisana Obake Acchi, Kocchi, Socchi`},220061:{en:`Ultra B: Black Hole kara no Dokusaisha BB!!`},220066:{en:`Baby Felix`},220068:{en:`Warrior of Love Rainbowman`},220312:{en:`Wotakoi: Love is Hard for Otaku`},220375:{en:`Harukana Receive`},220445:{ko:`22/7`,en:`22/7`},220532:{en:`Game Center Arashi`},220536:{ko:`홈런왕 강속구`,en:`Go-Q-Chōji Ikkiman`},220543:{ko:`이상한 나라의 폴`,en:`Paul's Miraculous Adventure`},220631:{ko:`이 멋진 세계에 축복을! 붉은 전설`,en:`KonoSuba: God's Blessing on This Wonderful World! Legend of Crimson`},220632:{ko:`메르헨 메드헨`,en:`Märchen Mädchen`},220658:{en:`Between the Sky and Sea`},220820:{en:`Ore wa Teppei`},220848:{en:`Two Car`},220920:{en:`Children of Ether`},221062:{ko:`페르소나 5 디 애니메이션`,en:`Persona 5: The Animation`},221119:{en:`King's Game The Animation`},221126:{en:`Hakyu Hoshin Engi`},221127:{en:`Golden Kamuy, season 1`},221293:{en:`Recovery of an MMO Junkie`},221295:{ko:`세인트 세이야: 나이츠 오브 더 조디악`,en:`Knights of the Zodiac: Saint Seiya`},221637:{en:`Macross Delta the Movie: Passionate Walküre`},221655:{en:`Lostorage conflated WIXOSS -missing link-`},221726:{en:`Hakumei and Mikochi`},221736:{ko:`너의 췌장을 먹고 싶어`,en:`I Want to Eat Your Pancreas`},221819:{en:`Takunomi`},223289:{en:`Starship Troopers: Traitor of Mars`},223563:{en:`Pompo: The Cinéphile`},225021:{ko:`마법소녀 사이트`,en:`Magical Girl Site`},225031:{en:`Growing Up with Tiantian`},225631:{ko:`히나마츠리`,en:`Hinamatsuri`},225843:{en:`Seven Senses of the Re'Union`},225850:{en:`Skull-face Bookseller Honda-san`},226256:{ko:`현자의 손자`,en:`Wise Man's Grandchild`},226734:{ko:`타다군은 사랑을 하지 않는다`,en:`Tada Never Falls in Love`},226986:{ko:`레이튼 미스터리 탐정사무소 ~카트리에일의 수수께끼 파일~`,en:`Layton Mystery Detective Agency: Kat's Mystery-Solving Files`},227098:{en:`Ulysses: Jeanne d'Arc and the Alchemist Knight`},227102:{ko:`BEATLESS`,en:`Beatless`},227136:{en:`Rokuhōdō Yotsuiro Biyori`},227231:{en:`Dorei-ku The Animation`},227392:{ko:`나츠메 우인장: 세상과 연을 맺다`,en:`Natsume's Book of Friends Movie`},227462:{en:`Glamorous Heroes`},227718:{en:`Megalobox, season 1`},227724:{ko:`명탐정 코난: 제로의 집행인`,en:`Detective Conan: Zero the Enforcer`},227739:{en:`Major 2nd`},228026:{ko:`째깍째깍`,en:`Kokkoku`},228255:{en:`My Sister, My Writer`},228350:{en:`Banana Fish`},228382:{en:`Tsukumogami Kashimasu`},228402:{en:`Keifuku-san`},228715:{ko:`그대들은 어떻게 살 것인가`,en:`The Boy and the Heron`},228820:{en:`Free! - Dive to the Future`},228898:{en:`Himote House`},228969:{en:`Yuuna and the Haunted Hot Springs`},229393:{en:`Kakuriyo: Bed & Breakfast for Spirits, season 1`},229642:{ko:`일하는 형씨!`,en:`Working Buddies!`},229872:{en:`gdgd Men's Party`},230940:{en:`My Sweet Tyrant`},231414:{ko:`흔해빠진 직업으로 세계최강`,en:`Arifureta`},231474:{en:`Dragon Pilot: Hisone and Masotan`},231647:{ko:`나의 히어로 아카데미아 더 무비: 두 명의 히어로`,en:`My Hero Academia: Two Heroes`},231722:{en:`Dropkick on My Devil!, season 1`},232072:{en:`Captain Tsubasa`},232165:{en:`Tachibanakan To Lie Angle`},233608:{en:`Cutie Honey Universe`},233609:{en:`Mitchiri Neko`},233926:{en:`Zoku Owarimonogatari`},234059:{ko:`히노마루 스모`,en:`Hinomaru Sumo`},234295:{ko:`러브 라이브! 선샤인!! 더 스쿨 아이돌 무비 오버 더 레인보우`,en:`Love Live! Sunshine!! The School Idol Movie: Over the Rainbow`},234349:{en:`Today's Menu for the Emiya Family`},234378:{ko:`미남고교 지구방위부 HAPPY KISS!`,en:`Cute High Earth Defense Club HAPPY KISS!`},234413:{en:`Aikatsu Friends!, season 1`},234771:{en:`The Saga of Tanya the Evil: The Movie`},234778:{en:`Kakegurui××`},235016:{ko:`퍼즐드라`,en:`Puzzle & Dragons`},235130:{ko:`그랑블루`,en:`Grand Blue Dreaming`},235243:{en:`Growing Up with Tiantian`},235612:{ko:`일하는 세포`,en:`Cells at Work!`},235634:{en:`Mechanical Arms`},235722:{en:`Grimms Notes: The Animation`},236020:{en:`Asobi Asobase`},236103:{en:`Crossing Time`},236224:{en:`How Not to Summon a Demon Lord`},236510:{ko:`릴리즈 더 스파이스`,en:`Release the Spyce`},236590:{en:`Hanebado!`},236597:{en:`Radiant`},236612:{en:`Merc Storia: The Apathetic Boy and the Girl in a Bottle`},236790:{ko:`건담 빌드 다이버즈`,en:`Gundam Build Divers`},236947:{en:`Last Period`},237046:{en:`You Don't Know Gunma Yet`},237423:{ko:`케무리쿠사`,en:`Kemurikusa`},237834:{en:`Mr. Tonegawa: Middle Management Blues`},237988:{en:`Plunderer`},238006:{ko:`고블린 슬레이어`,en:`Goblin Slayer`},238640:{en:`Pastel Memories`},238815:{en:`Chihayafuru 3`},238986:{ko:`우리의 계절은`,en:`Flavors of Youth`},239125:{en:`Ahiru no Sora`},239180:{en:`Butt Detective`},239270:{ko:`펭귄 하이웨이`,en:`Penguin Highway`},239646:{ko:`사라잔마이`,en:`Sarazanmai`},239816:{en:`That Time I Got Reincarnated as a Slime, season 1`},239911:{en:`Revisions`},239912:{ko:`캐롤 & 튜즈데이`,en:`Carole & Tuesday`},239960:{en:`The Master of Ragnarok & Blesser of Einherjar`},239974:{en:`Karakuri Circus`},240038:{ko:`청춘 돼지는 바니걸 선배의 꿈을 꾸지 않는다`,en:`Rascal Does Not Dream of Bunny Girl Senpai`},240198:{en:`Holmes of Kyoto`},240287:{ko:`드래곤볼 슈퍼: 브로리`,en:`Dragon Ball Super: Broly`},240366:{en:`Ongaku Shōjo`},240428:{en:`Muhyo & Roji's Bureau of Supernatural Investigation`},240459:{ko:`Go! Go! 고마짱`,en:`Shonen Ashibe Go! Go! Goma-chan`},240562:{ko:`물드는 세계의 내일로부터`,en:`Iroduku: The World in Colors`},240757:{ko:`W'z`,en:`W'z`},240778:{en:`Wacky TV Nanana`},240800:{en:`RErideD: Derrida, who leaps through time`},240821:{ko:`극장판 시티헌터: 신주쿠 프라이빗 아이즈`,en:`City Hunter: Shinjuku Private Eyes`},240828:{en:`Happy Sugar Life`},240835:{en:`Babylon`},240837:{en:`Pet`},240838:{ko:`도로로`,en:`Dororo`},240974:{en:`Operation Han-Gyaku-Sei Million Arthur`},241033:{en:`The Girl in Twilight`},241089:{en:`Sirius the Jaeger`},241091:{ko:`로드 오브 버밀리온: 홍련의 왕`,en:`Lord of Vermilion: The Crimson King`},241133:{ko:`플래닛 위드`,en:`Planet With`},241158:{en:`Ms. Vampire Who Lives in My Neighborhood`},241186:{ko:`야리칭☆비치부`,en:`Yarichin Bitch Club`},241264:{ko:`Phantom in the Twilight`,en:`Phantom in the Twilight`},241265:{en:`Dakaichi`},241267:{en:`Magatsu Wahrheit: Zuerst`},241335:{en:`Hitori Bocchi no Marumaru Seikatsu`},241441:{ko:`작은 영웅: 게와 달걀과 투명인간`,en:`Modest Heroes: Ponoc Short Films Theatre, Volume 1`},241698:{en:`And to Think I Saw It on Mulberry Street`},242082:{en:`Shinya! Tensai Bakabon`},242633:{en:`As Miss Beelzebub Likes`},242737:{ko:`악우: 천재인형`,en:`Aguu: Genius Dolls`},242962:{en:`Isekai Cheat Magician`},243428:{ko:`기동전사 건담 NT`,en:`Mobile Suit Gundam Narrative`},243916:{en:`The Promised Neverland, season 1`},243981:{ko:`이윽고 네가 된다`,en:`Bloom Into You`},244238:{en:`The Chronicle Of the Heroic Knight`},244761:{ko:`극장판 시로바코`,en:`Shirobako: The Movie`},244900:{en:`Gunjō no Magmell`},244928:{en:`Princess Principal: Crown Handler – Chapter 1`},244929:{ko:`프린세스 프린서플 크라운 핸들러 제2장`,en:`Princess Principal: Crown Handler – Chapter 2`},244930:{en:`Princess Principal: Crown Handler – Chapter 3`},244931:{en:`Princess Principal: Crown Handler – Chapter 4`},245531:{en:`Conception`},245665:{ko:`귀멸의 칼날`,en:`Demon Slayer: Kimetsu no Yaiba`},248175:{ko:`카구야 님은 고백받고 싶어 ~천재들의 연애 두뇌전~`,en:`Kaguya-sama: Love Is War`},263750:{ko:`진격의 거인 3기 Part 2`,en:`Attack on Titan Season 3 Part 2`},293049:{ko:`카구야 님은 고백받고 싶어? ~천재들의 연애 두뇌전~`,en:`Kaguya-sama: Love Is War?`},246001:{en:`My Three Body Season 3`},246429:{ko:`BanG Dream!`,en:`BanG Dream!, season 2`},246430:{ko:`BanG Dream! 3rd Season`,en:`BanG Dream!, season 3`},246915:{ko:`최애가 부도칸에 가 준다면 난 죽어도 좋아`,en:`If My Favorite Pop Idol Made It to the Budokan, I Would Die`},247417:{ko:`우에노 선배는 서툴러`,en:`How Clumsy You Are, Miss Ueno`},247841:{en:`Yatogame-chan Kansatsu Nikki`},247886:{ko:`소멸도시`,en:`Afterlost`},248154:{en:`Run with the Wind`},248208:{en:`Girly Air Force`},249103:{ko:`완파쿠 오무카시 쿰쿰`,en:`Kum-Kum`},249243:{en:`Hey, Your Cat Ears Are Showing!, season 1`},249246:{ko:`킹 오브 프리즘: 샤이니 세븐 스타즈`,en:`King of Prism: Shiny Seven Stars`},249619:{ko:`리스너즈`,en:`Listeners`},249637:{en:`Wataten!`},250117:{en:`Yamishibai, season 6`},250479:{ko:`사슴의 왕`,en:`The Deer King`},250724:{en:`Midnight Occult Civil Servants`},250802:{en:`Jingai-san no Yome`},251060:{en:`Gurazeni, season 2`},252432:{en:`Trinity Seven: Heavens Library & Crimson Lord`},252655:{ko:`좀비 랜드 사가`,en:`Zombie Land Saga`},252782:{ko:`거미입니다만, 문제라도?`,en:`So I'm a Spider, So What?`},252950:{ko:`투라대륙 (중국의 애니메이션)`,en:`Soul Land`},253048:{en:`Strike Witches: 501st Joint Fighter Wing Take Off!`},253628:{en:`Domestic Girlfriend`},253997:{ko:`해수의 아이`,en:`Children of the Sea`},254716:{en:`Magical Girl Spec-Ops Asuka`},255209:{ko:`20세기 전기목록`,en:`Sparks of Tomorrow`},255547:{ko:`디지몬 어드벤처 라스트 에볼루션: 인연`,en:`Digimon Adventure: Last Evolution Kizuna`},255550:{en:`Okoshiyasu, Chitose-chan`},255667:{en:`Cinderella Nine`},255980:{en:`Mix`},256114:{ko:`5등분의 신부`,en:`The Quintessential Quintuplets`},256543:{ko:`어서오세요 자파리 파크`,en:`Welcome to Japari Park`},256552:{en:`Circlet Princess`},256649:{en:`Case File no. 221: Kabukicho`},258084:{en:`Temple the Balloonist`},258090:{en:`Manga Sarutobi Sasuke`},258091:{en:`Sasurai no Shōjo Nell`},258349:{ko:`원피스 스탬피드`,en:`One Piece: Stampede`},258390:{ko:`스페이스벅스`,en:`The Journey Home`},258837:{en:`Rêve au coin du feu`},259054:{en:`Sono Toki, Kanojo wa.`},259135:{en:`Hashiri Tsuzukete Yokattatte.`},259790:{en:`After School Dice Club`},259920:{en:`The Sprites of Floria`},260371:{en:`Joshi Kausei`},260373:{en:`Over Drive Girl 1/6`},260407:{en:`Demon Lord, Retry!`},260467:{ko:`황야의 코토부키 비행대`,en:`The Magnificent Kotobuki`},260619:{en:`A Destructive God Sits Next to Me`},260680:{ko:`청춘 돼지는 꿈꾸는 소녀의 꿈을 꾸지 않는다`,en:`Rascal Does Not Dream of a Dreaming Girl`},260736:{en:`Mr Love: Queen's Choice`},260948:{en:`The Royal Tutor Movie`},261048:{en:`Operation Han-Gyaku-Sei Million Arthur`},262505:{en:`Dimension High School`},262547:{ko:`시키자쿠라`,en:`Shikizakura`},262688:{ko:`내일 세상의 종말이 올지라도`,en:`The Relative Worlds`},262865:{ko:`이세계 콰르텟`,en:`Isekai Quartet`},262939:{ko:`어떤 과학의 일방통행`,en:`A Certain Scientific Accelerator`},262943:{ko:`나를 좋아하는 건 너뿐이냐`,en:`Oresuki`},263771:{ko:`라이플 이즈 뷰티풀`,en:`Rifle Is Beautiful`},263808:{ko:`극장판 도라에몽: 진구의 달 탐사기`,en:`Doraemon: Nobita's Chronicle of the Moon Exploration`},264089:{en:`My Next Life as a Villainess: All Routes Lead to Doom!, season 1`},264356:{ko:`어새신즈 프라이드`,en:`Assassin's Pride`},264588:{ko:`스타☆트윙클 프리큐어`,en:`Star Twinkle Precure`},265372:{ko:`너와 파도를 탈 수 있다면`,en:`Ride Your Wave`},265554:{ko:`백사 : 인연의 시작`,en:`White Snake`},265614:{en:`Magical Sempai`},265708:{ko:`여고생의 낭비`,en:`Wasteful Days of High School Girls`},266147:{en:`Darwin's Game`},266224:{en:`Cagaster of an Insect Cage`},266301:{ko:`도로헤도로`,en:`Dorohedoro`},266372:{en:`Fire Force, season 1`},266794:{ko:`닥터 스톤`,en:`Dr. Stone`},267615:{en:`Ace of Diamond Act II, season 1`},267658:{ko:`세븐시즈 1기`,en:`7 Seeds`},268165:{en:`The Helpful Fox Senko-san`},268510:{ko:`센류소녀`,en:`Senryu Girl`},268545:{en:`Bofuri, season 1`},268653:{ko:`아빠도, 하고 싶어`,en:`Even a Dad Still Wants It...`},269075:{en:`Nobunaga Teacher's Young Bride`},269090:{ko:`HELLO WORLD`,en:`Hello World`},269235:{ko:`날씨의 아이`,en:`Weathering with You`},269265:{en:`Pleasant Goat and Big Big Wolf – Flying Island: The Sky Adventure`},269389:{en:`Umayon`},269436:{en:`Shironeko Project: Zero Chronicle`},269534:{en:`Virtual-san Looking`},269537:{ko:`영롱`,en:`Ling Cage`},269565:{en:`Ex-Arm`},269906:{en:`I'm From Japan`},270224:{en:`The Island of Giant Insects`},270274:{en:`Nekopara`},270279:{ko:`극장판 프리큐어 미라클 유니버스`,en:`Pretty Cure Miracle Universe`},270294:{ko:`미루타이츠`,en:`Miru Tights`},270422:{en:`Cop Craft`},271073:{en:`Hey, Your Cat Ears Are Showing!, season 2`},271074:{en:`Mecha-ude`},271098:{ko:`버스데이 원더랜드`,en:`The Wonderland`},271145:{en:`Science Fell in Love, So I Tried to Prove It Season 1`},271151:{en:`Teasing Master Takagi-san, season 2`},271652:{ko:`프리! 더 파이널 스트로크 전편`,en:`Free! Movie 4: The Final Stroke - Zenpen`},271662:{en:`Free! Road to the World - The Dream`},271687:{en:`In/Spectre, season 1`},271724:{en:`How Heavy Are the Dumbbells You Lift?`},272188:{en:`Dropkick on My Devil!, season 2`},272509:{ko:`인피니트 덴드로그램`,en:`Infinite Dendrogram`},272510:{en:`The Demon Girl Next Door, season 1`},272905:{en:`Gen:Lock`},272921:{en:`Aikatsu Friends!, season 2`},273458:{en:`Pleasant Goat and Big Big Wolf: Mighty Little Defenders`},273510:{ko:`슈퍼 시로`,en:`Super Shiro`},273843:{en:`BEASTARS First Season`},273844:{en:`Welcome to Demon School! Iruma-kun, season 1`},273877:{ko:`저 너머의 아스트라`,en:`Astra Lost in Space`},274234:{en:`Miss Kobayashi's Dragon Maid S`},274357:{en:`Pandora to Akubi`},274646:{en:`Princess Connect! Re:Dive, season 1`},276150:{en:`Asteroid in Love`},276412:{ko:`그란벨름`,en:`Granbelm`},276705:{en:`Gleipnir`},276785:{en:`Lupin the IIIrd: Fujiko Mine's Lie`},276788:{en:`Ascendance of a Bookworm, season 1`},277322:{en:`Dragon's Dogma`},277360:{ko:`야스케`,en:`Yasuke`},277506:{en:`Drifting Dragons`},277518:{en:`Given`},277551:{en:`Toilet-bound Hanako-kun, season 1`},277554:{ko:`무직전생 ~이세계에 갔으면 최선을 다한다~`,en:`Mushoku Tensei, season 1`},277627:{en:`No Guns Life`},277954:{en:`My Teen Romantic Comedy SNAFU Climax`},278031:{en:`That Time I Got Reincarnated as a Slime, season 2`},278220:{en:`Chūbyou Gekihatsu Boy`},278429:{ko:`나의 히어로 아카데미아 더 무비: 히어로즈:라이징`,en:`My Hero Academia: Heroes Rising`},278670:{en:`Somali and the Forest Spirit`},278757:{ko:`Number24`,en:`Number24`},278801:{en:`Woodpecker Detective's Office`},278826:{en:`Re:Zero, season 2`},278898:{ko:`꼬마 마법사 레미 : 견습 마법사를 찾아서`,en:`Looking for Magical Doremi`},279059:{en:`Dropout Idol Fruit Tart`},279202:{en:`The Promised Neverland, season 2`},279470:{ko:`Go! Go! 고마짱`,en:`Shonen Ashibe Go! Go! Goma-chan`},279813:{en:`Chokotto Anime Kemono Friends 3`},280654:{ko:`에덴`,en:`Eden`},280678:{ko:`방과 후 제방 일지`,en:`Diary of Our Days at the Breakwater`},281096:{ko:`사랑하고 사랑받고, 차고 차이고`,en:`Love Me, Love Me Not`},281194:{en:`Dinozaurs`},282153:{en:`Sunset on Third Street`},282169:{en:`Shōnen Ashibe`},282233:{ko:`홀로의 그라피티`,en:`Holo no Graffiti`},282372:{en:`Adachi and Shimamura`},282413:{ko:`스파이더맨: 어크로스 더 스파이더버스 (파트 원)`},282591:{en:`Final Fantasy XV: Episode Ardyn - Prologue`},283480:{en:`Yamishibai, season 7`},283633:{ko:`터무니없는 전사 무테킹`,en:`Muteking, The Dashing Warrior`},283666:{en:`Collar x Malice Movie: Deep Cover Part 1`},284120:{en:`Aesop World`},284235:{en:`Kuramerukagari`},284524:{ko:`견왕`,en:`Inu-Oh`},285093:{en:`The Case Files of Jeweler Richard`},285117:{en:`Tamayomi`},285424:{en:`Vlad Love`},285437:{en:`The Three-Body Problem`},285482:{en:`Interspecies Reviewers`},285664:{en:`Cardfight!! Vanguard: High School Arc Cont.`},285666:{en:`Attack on Titan: The Final Season`},285757:{en:`One-Punch Man, season 3`},285759:{ko:`도라에몽 노비타의 신공룡`,en:`Doraemon: Nobita's New Dinosaur`},285813:{ko:`그레이트 프리텐더`,en:`Great Pretender`},285879:{ko:`데카당스`,en:`Deca-Dence`},285899:{ko:`마에세츠!`,en:`Maesetsu!`},285905:{ko:`BNA: Brand New Animal`,en:`BNA: Brand New Animal`},286123:{ko:`건담 빌드 다이버즈 Re:RISE`,en:`Gundam Build Divers Re:Rise`},286650:{en:`Arte`},286775:{en:`Oda Cinnamon Nobunaga`},286967:{ko:`유희왕 SEVENS`,en:`Yu-Gi-Oh! Sevens`},288010:{en:`Kandagawa Jet Girls`},288311:{en:`Bananya and the Curious Bunch`},289829:{ko:`뮤클드리미`,en:`Mewkledreamy`},289854:{en:`Uzumaki`},289856:{en:`The Island of Giant Insects Movie`},289906:{en:`The Rising of the Shield Hero, season 2`},289907:{en:`The Rising of the Shield Hero, season 3`},289915:{en:`Ikebukuro West Gate Park`},289951:{ko:`런웨이에서 웃어줘`,en:`Smile Down the Runway`},290426:{en:`Sleepy Princess in the Demon Castle`},290591:{en:`Cardfight!! Vanguard: Shinemon-hen`},290630:{en:`Sakura Wars the Animation`},290993:{en:`Given the Movie`},291095:{ko:`영롱`,en:`Ling Cage`},291195:{en:`Peter Grill and the Philosopher's Time`},291494:{ko:`극장판 귀멸의 칼날 무한열차 편`,en:`Demon Slayer: Kimetsu no Yaiba the Movie: Mugen Train`},291651:{en:`Infinity Nado Ⅱ`},291945:{en:`Shin Captain Tsubasa`},292233:{en:`The Irregular at Magic High School: Visitor Arc`},292273:{en:`Our Last Crusade or the Rise of a New World, season 1`},292298:{en:`Shadowverse`},292359:{en:`Wave, Listen to Me!`},292382:{en:`Japan Sinks: 2020`},292429:{ko:`드래곤, 집을 사다.`,en:`Dragon Goes House-Hunting`},292527:{en:`Bottom-tier Character Tomozaki`},292712:{en:`Assault Lily Bouquet`},292832:{en:`Life Lessons with Uramichi Oniisan`},292969:{en:`I've Been Killing Slimes for 300 Years and Maxed Out My Level, season 1`},292970:{ko:`마녀의 여행`,en:`Wandering Witch: The Journey of Elaina`},293193:{en:`Suppose a Kid From the Last Dungeon Boonies Moved to a Starter Town`},293622:{ko:`고 ! 고 ! 다섯 쌍둥이 랜드`,en:`Let’s Go Quintuplets!`},293648:{en:`Super HxEros`},293945:{en:`2.43: Seiin High School Boys Volleyball Team`},294120:{en:`The House Spirit Tatami-chan`},294134:{en:`Shoujo Kageki Revue Starlight: Rondo Rondo Rondo`},294135:{en:`Revue Starlight: The Movie`},294286:{en:`The Journey`},294288:{en:`Kingdom, season 3`},294299:{en:`Deus Ex Baryon`},294337:{en:`Super Cub`},294654:{en:`Monster Girl Doctor`},294713:{en:`Kakushigoto`},294752:{ko:`디모: 벚꽃의 소리`,en:`Deemo: Memorial Keys`},294773:{ko:`투라대륙 (중국의 애니메이션)`,en:`Soul Land`},294836:{en:`Megalobox 2: Nomad`},294880:{en:`The Legend of Luoxiaohei: The Gate of All Living Beings`},294993:{ko:`주술회전`,en:`Jujutsu Kaisen`},317613:{ko:`카구야 님은 고백받고 싶어 -울트라 로맨틱-`,en:`Kaguya-sama: Love Is War -Ultra Romantic-`},295001:{en:`Overflow`},295017:{ko:`회복술사의 재시작`,en:`Redo of Healer`},295766:{ko:`스케이트 리딩☆스타즈`,en:`Skate-Leading Stars`},295884:{en:`Ascendance of a Bookworm, season 2`},296076:{en:`Rent-A-Girlfriend, season 1`},296078:{en:`With a Dog AND a Cat, Every Day is Fun`},296109:{en:`Ranking of Kings`},296151:{ko:`IDOLY PRIDE`,en:`Idoly Pride`},296285:{en:`Breakers`},296287:{ko:`도라에몽: 스탠바이미 2`,en:`Stand by Me Doraemon 2`},296367:{ko:`SSSS.DYNAZENON`,en:`SSSS.Dynazenon`},296870:{en:`Remake Our Life!`},296941:{en:`Kemono Jihen`},297022:{en:`Moriarty the Patriot`},297094:{ko:`힐링굿♡프리큐어`,en:`Healin' Good Pretty Cure`},297224:{en:`BEASTARS Second Season`},297254:{en:`Higehiro`},297340:{ko:`레일 로마네스크`,en:`Rail Romanesque`},297342:{en:`Fire Force, season 2`},297370:{en:`Hortensia Saga`},297396:{ko:`백 애로우`,en:`Back Arrow`},297456:{en:`Koikimo`},297624:{en:`Kuma Kuma Kuma Bear, season 1`},297954:{en:`To Your Eternity, season 1`},297969:{en:`Higurashi: When They Cry – Gou`},298010:{en:`Hentatsu`},298451:{ko:`디지몬 어드벤처:`,en:`Digimon Adventure`},298457:{en:`Haruniwa-ke no Sannin-me`},298477:{en:`Made in Abyss: The Golden City of the Scorching Sun`},298525:{ko:`진혼가 2기`},298718:{ko:`부호형사 Balance:UNLIMITED`,en:`The Millionaire Detective - Balance: Unlimited`},299202:{ko:`울고 싶은 나는 고양이를 쓴다`,en:`A Whisker Away`},299372:{ko:`D4DJ`,en:`D4DJ First Mix`},299427:{en:`The Magnificent Kotobuki Complete Edition`},299458:{en:`Tatakae!! Ramenman`},299498:{en:`Uzaki-chan Wants to Hang Out!, season 1`},299709:{ko:`MARS RED`,en:`Mars Red`},300685:{en:`By the Grace of the Gods, season 1`},301369:{ko:`전익의 시그드리파`,en:`Warlords of Sigrdrifa`},301462:{en:`Over the Sky`},301469:{en:`I'm Standing on a Million Lives`},301477:{en:`Obake Zukan`},301541:{en:`Fly Me to the Moon, season 1`},301601:{en:`Otherside Picnic`},301740:{en:`Welcome to Demon School! Iruma-kun, season 2`},301809:{en:`Anoyo no Subete wa, Obake-gumi!`},302076:{ko:`아쿠다마 드라이브`,en:`Akudama Drive`},302190:{en:`Combatants Will Be Dispatched!`},302293:{en:`Burn the Witch`},302418:{ko:`무능한 나나`,en:`Talentless Nana`},302523:{en:`That Time I Got Reincarnated as a Slime, season 2`},302745:{en:`Zenmai Zamurai`},302766:{en:`Bofuri, season 2`},302797:{ko:`위크로스 디바 얼라이브`,en:`WIXOSS Diva(A)Live`},303068:{en:`Kiyo in Kyoto`},303126:{en:`Isekai Quartet: The Movie – Another World`},303157:{en:`Grand Blues!`},303431:{ko:`토미카 유대합체 어스그랜너`,en:`Tomica Bond Combination Earth Granner`},303852:{ko:`레드슈즈`,en:`Red Shoes and the Seven Dwarfs`},303877:{en:`Butt Detective`},303878:{en:`Butt Detective`},303880:{en:`Butt Detective`},304065:{ko:`일하는 세포 블랙`,en:`Cells at Work! Code Black`},304089:{ko:`안녕, 티라노: 영원히, 함께`,en:`My Tyrano: Together, Forever`},304183:{en:`Bessatsu Olympia Kyklos`},304319:{en:`How a Realist Hero Rebuilt the Kingdom`},304431:{en:`Cardfight!! Vanguard Extra Story -IF-`},304827:{en:`Heaven's Design Team`},305058:{ko:`뱅드림! 로젤리아 에피소드 I : 약속`,en:`BanG Dream! Episode of Roselia I : Promise`},305059:{ko:`뱅드림! 팝핀' 드림!`,en:`BanG Dream! Poppin'Dream!`},305390:{en:`Mother of the Goddess' Dormitory`},305579:{en:`The Vampire Dies in No Time`},305621:{ko:`킹스레이드: 의지를 잇는 자들`,en:`King's Raid: Successors of the Will`},305743:{ko:`첨심격격`,en:`Ori-Princess`},305744:{ko:`첨심격격`,en:`Ori-Princess`},306088:{en:`Ai no Gakko Cuore Monogatari`},306147:{en:`The Hidden Dungeon Only I Can Enter`},306190:{ko:`신이 있는 달의 아이`,en:`Child of Kamiari Month`},306193:{en:`Yashahime, season 1`},306429:{ko:`신이 된 날`,en:`The Day I Became a God`},306559:{en:`World's End Harem`},306742:{en:`Love Live! Superstar!!, season 1`},307088:{ko:`투라대륙 (중국의 애니메이션)`,en:`Soul Land`},307378:{en:`She Professed Herself Pupil of the Wise Man`},308558:{en:`Shaman King`},309056:{en:`My Next Life as a Villainess: All Routes Lead to Doom! X`},309101:{en:`Hikawa Maru Monogatari`},309120:{ko:`마스터 햄스터`,en:`Hatara Kizzu Maihamu Gumi`},309300:{en:`The World Ends With You The Animation`},309311:{ko:`사이버펑크: 엣지러너`,en:`Cyberpunk: Edgerunners`},309337:{en:`Hoka Hoka Kazoku`},309670:{en:`My Senpai Is Annoying`},309753:{ko:`괴롭히지 말아요, 나가토로 양`,en:`Don't Toy With Me, Miss Nagatoro`},309832:{en:`Gokiburi-chan`},309921:{en:`Burning Kabaddi`},310050:{en:`Legend of the Silk Road: The Great Chart`},310263:{en:`Ascendance of a Bookworm, season 3`},310518:{en:`Ohayou Hakushon Daimaou`},310927:{en:`Pleasant Goat and Big Big Wolf: Rescue Across Time`},310950:{en:`World Witches Take Off!`},311600:{ko:`도게자로 부탁해봤다`,en:`Dogeza: I Tried Asking While Kowtowing`},311615:{en:`Let's Make a Mug Too`},311673:{ko:`표인 1기`},311724:{ko:`영롱`,en:`Ling Cage`},311784:{en:`Those Snow White Notes`},311839:{en:`Manga Kotowaza Jiten`},312223:{en:`Peach Boy Riverside`},312246:{en:`Shōnen Miyamoto Musashi: Wanpaku Nitōryū`},312297:{ko:`용족 -The Blazing Dawn-`,en:`Dragon Raja -The Blazing Dawn-`},312298:{en:`Jade Dynasty Season 1`},312723:{en:`The Idaten Deities Know Only Peace`},312958:{en:`Princess Connect! Re:Dive, season 2`},312966:{ko:`노블레스`,en:`Noblesse`},312979:{ko:`체조 사무라이`,en:`The Gymnastics Samurai`},313709:{en:`Dirty Pair: With Love From the Lovely Angels`},313852:{en:`The Demon Girl Next Door, season 2`},313924:{en:`HoneyWorks 10th Anniversary “LIP×LIP FILM×LIVE”`},314022:{en:`Tatakae!! Ramenman`},314163:{en:`Farewell, My Dear Cramer`},314366:{en:`Shenmue: The Animation`},314430:{en:`My Favorite Fairy Tales`},314447:{en:`Dr. Ramune: Mysterious Disease Specialist`},314518:{ko:`성녀의 마력은 만능입니다`,en:`The Saint's Magic Power Is Omnipotent`},314638:{ko:`아이의 노랫소리를 들려줘`,en:`Sing a Bit of Harmony`},315060:{en:`Requiem of the Rose King`},315069:{ko:`호리미야`,en:`Horimiya`},315133:{en:`That Is the Bottleneck`},315375:{ko:`극장판 소드 아트 온라인 -프로그레시브-: 별 없는 밤의 아리아`,en:`Sword Art Online Progressive: Aria of a Starless Night`},315456:{ko:`SK∞ 에스케이 에이트`,en:`SK8 the Infinity`},315490:{ko:`뱅드림! 로젤리아 에피소드 II : Song I am.`,en:`BanG Dream! Movie: Episode of Roselia II: Song I Am`},315744:{en:`Uzaki-chan wa Asobitai! ω`},315745:{en:`Rent-A-Girlfriend, season 2`},315779:{en:`Natsume's Book of Friends: The Waking Rock and the Strange Visitor`},316037:{en:`False Memory`},316131:{en:`Dropkick on My Devil!, season 3`},316247:{en:`Re:Zero, season 2`},316264:{en:`Osamake`},316607:{ko:`원더 에그 프라이어리티`,en:`Wonder Egg Priority`},316621:{en:`Bōkyaku Battery`},316796:{en:`Anime Kapibara-san`},316896:{en:`Ape Escape`},316957:{en:`Shadows House, season 1`},317042:{en:`Science Fell in Love, So I Tried to Prove It Season 2`},317275:{en:`Tsukimichi: Moonlit Fantasy, season 1`},317773:{en:`Pi Po Pa Po Patrol-kun`},318266:{en:`Book Revue`},318599:{en:`The Fire Hunter`},319252:{en:`Moriarty the Patriot`},319275:{ko:`개구장이 조디`,en:`The Yearling`},319286:{en:`Battle Game in 5 Seconds`},319513:{en:`Girlfriend, Girlfriend`},319739:{en:`Banished from the Heroes' Party, season 1`},320052:{en:`Sasaki and Miyano`},320224:{ko:`시간 대리인`,en:`Link Click`},320493:{en:`Wataten!: An Angel Flew Down to Me: Precious Friends`},320839:{en:`In/Spectre, season 2`},320851:{en:`Seirei Gensouki: Spirit Chronicles, season 1`},321092:{en:`Yamishibai, season 8`},321190:{en:`Selection Project`},321407:{en:`Full Dive: This Ultimate Next-Gen Full Dive RPG Is Even Shittier than Real Life!`},321686:{en:`Idol Land PriPara`},321825:{en:`Love of Kill`},321885:{ko:`체인소 맨`,en:`Chainsaw Man`},322130:{en:`Harem in the Labyrinth of Another World`},322193:{en:`PuraOre! Pride of Orange`},322535:{ko:`용과 주근깨 공주`,en:`Belle`},322900:{en:`Record of Ragnarok`},322955:{ko:`플래티넘 엔드`,en:`Platinum End`},323158:{ko:`다이쇼 소녀 전래동화`,en:`Taisho Otome Fairy Tale`},323626:{en:`Slow Loop`},323651:{en:`Kuma Kuma Kuma Bear Punch!`},324249:{en:`Fate/Grand Carnival`},324295:{en:`Shikimori's Not Just a Cutie`},324688:{en:`Dokkiri Doctor`},324728:{en:`When Will Ayumu Make His Move?`},324786:{ko:`SD 건담 월드 히어로즈`,en:`SD Gundam World Heroes`},325178:{en:`Pui Pui Molcar`},325281:{ko:`하얀 모래의 아쿠아토프`,en:`The Aquatope on White Sand`},325285:{ko:`오드 택시`,en:`Odd Taxi`},325286:{ko:`Vivy -Fluorite Eye’s Song-`,en:`Vivy: Fluorite Eye’s Song`},325571:{ko:`극장판 도라에몽: 진구의 우주소전쟁 리틀스타워즈 2021`,en:`Doraemon: Nobita's Little Star Wars 2021`},325585:{ko:`무직전생 ~이세계에 갔으면 최선을 다한다~`,en:`Mushoku Tensei, season 1`},325612:{en:`Blue Period`},325727:{ko:`탐정은 이미 죽었다`,en:`The Detective Is Already Dead`},325808:{en:`Hell's Paradise: Jigokuraku, season 1`},325982:{ko:`소녀전선`,en:`Girls' Frontline`},326859:{ko:`친구 여동생이 나한테만 짜증나게 군다`,en:`My Friend's Little Sister Has It In for Me!`},326871:{en:`The Executioner and Her Way of Life`},326895:{ko:`서머타임 렌더`,en:`Summer Time Rendering`},327055:{en:`The Duke of Death and His Maid, season 1`},327373:{ko:`명탐정 코난: 비색의 부재증명`,en:`Detective Conan: The Scarlet Alibi`},327519:{ko:`요란 THE PRINCESS OF SNOW AND BLOOD`,en:`Joran: The Princess of Snow and Blood`},327568:{en:`Pleasant Goat and Big Big Wolf: Dunk for Victories`},327606:{en:`A Couple of Cuckoos, season 1`},327772:{en:`Cardfight!! Vanguard overDress, season 1`},328032:{en:`Blue Reflection Ray`},328079:{en:`Pleasant Goat and Big Big Wolf: The Intriguing Alien Guests`},328080:{en:`Pleasant Goat and Big Big Wolf: Against the Dark Force`},328195:{ko:`귀멸의 칼날: 유곽 편`,en:`Demon Slayer: Kimetsu no Yaiba, season 2`},328313:{ko:`세계 최고의 암살자, 이세계 귀족으로 전생하다`,en:`The World's Finest Assassin Gets Reincarnated in a Different World as an Aristocrat`},328443:{ko:`백사2: 청사의 시련`,en:`Green Snake`},328447:{en:`Sabikui Bisco`},328514:{en:`On The Edge, season 1`},328609:{ko:`봇치 더 록! (애니메이션 1기)`,en:`Bocchi the Rock!, season 1`},329114:{en:`The Eminence in Shadow, season 1`},329436:{en:`The Irregular at Magic High School: Reminiscence Arc`},329906:{ko:`스파이 패밀리`,en:`SPY×FAMILY`},329909:{ko:`RE-MAIN`,en:`Re-Main`},330894:{en:`Kyoukai Senki Part 1`},330918:{en:`Irina: The Vampire Cosmonaut`},330973:{en:`Mieruko-chan`},331164:{en:`Yashahime, season 2`},331200:{ko:`영롱`,en:`Ling Cage`},331480:{en:`Akebi's Sailor Uniform`},331489:{ko:`극장판 5등분의 신부`,en:`The Quintessential Quintuplets Movie`},331592:{ko:`비주얼 프리즌`,en:`Visual Prison`},331692:{en:`The Case Study of Vanitas`},331752:{en:`Attack on Titan: The Final Season`},332117:{ko:`역전세계의 전지소녀`,en:`Rumble Garanndoll`},332446:{en:`Love After World Domination`},332467:{en:`Tesla Note`},332649:{ko:`Sonny Boy`,en:`Sonny Boy`},333033:{ko:`요괴워치♪`,en:`Yo-kai Watch♪`},333158:{en:`My Dress-Up Darling, season 1`},333349:{en:`The Great Jahy Will Not Be Defeated!`},333598:{en:`Kaginado, season 1`},333853:{en:`Restaurant to Another World, season 2`},333979:{en:`Liar Liar`},334203:{ko:`프리! 더 파이널 스트로크 후편`,en:`Free! Movie 5: The Final Stroke - Kouhen`},335036:{ko:`아케인`,en:`Arcane`},335160:{ko:`영롱`,en:`Ling Cage`},335225:{en:`Komi Can't Communicate, season 1`},336268:{ko:`영롱`,en:`Ling Cage`},338150:{en:`By the Grace of the Gods, season 2`},338201:{en:`Yamishibai, season 9`},338270:{en:`The Case Study of Vanitas`},338424:{en:`I Am What I Am`},338919:{en:`Tobidase! Narase! Pui Pui Molcar`},339326:{ko:`이세계 삼촌`,en:`Uncle from Another World`},340188:{en:`Legend of Mana: The Teardrop Crystal`},340282:{ko:`극장판 후르츠 바스켓: 프렐류드`,en:`Fruits Basket: Prelude`},340998:{en:`Brave Animated Series, season 1`},341139:{en:`BEASTARS Final Season`},341163:{en:`Blue Lock, season 1`},341311:{ko:`시간 대리인`,en:`Link Click`},343136:{en:`A Will Eternal Ⅱ`},343244:{en:`Pleasant Goat and Big Big Wolf – Ultimate Battle: The Next Generation`},343656:{en:`Aharen-san Is Indecipherable, season 1`},345021:{ko:`영원의 831`,en:`Eien no 831`},345824:{ko:`신비의 제왕`,en:`Lord of Mysteries: The Clown`},345889:{en:`Left-Hand Layup! 1st Season`},346242:{en:`Ganbare, Dōki-chan`},346426:{en:`The Wrong Way to Use Healing Magic, season 1`},346429:{en:`White Lightning Season 1`},347792:{en:`Kimi to Fit Boxing`},347804:{ko:`치킵 댄서즈`,en:`Chickip Dancers`},347818:{en:`Moriarty the Patriot OVA`},347887:{en:`Teasing Master Takagi-san, season 3`},347888:{ko:`극장판 장난을 잘 치는 타카기 양`,en:`Teasing Master Takagi-san: The Movie`},348128:{en:`To Your Eternity, season 2`},348335:{ko:`헤이케모노가타리`,en:`The Heike Story`},348699:{en:`Welcome to Demon School! Iruma-kun, season 3`},349071:{en:`True North`},349084:{en:`Shadows House, season 2`},349223:{ko:`극장판 여성향 게임의 파멸 플래그밖에 없는 악역 영애로 환생해버렸다...`,en:`My Next Life as a Villainess: All Routes Lead to Doom! The Movie`},349317:{en:`Management of Novice Alchemist`},349319:{en:`The Duke of Death and His Maid, season 2`},349387:{en:`Cardfight!! Vanguard overDress, season 2`},349388:{en:`Cardfight!! Vanguard will+Dress, season 1`},349389:{en:`Cardfight!! Vanguard will+Dress, season 2`},349465:{en:`Black Rock Shooter: Dawn Fall`},350185:{en:`That Time I Got Reincarnated as a Slime the Movie: Scarlet Bond`},350235:{en:`Tsukimichi: Moonlit Fantasy, season 2`},350756:{ko:`표류단지`,en:`Drifting Home`},350880:{en:`Pleasant Goat and Big Big Wolf - Dunk for Future`},351251:{en:`Tribe Nine`},351349:{en:`Our Last Crusade or the Rise of a New World, season 2`},351375:{en:`I'm the Villainess, So I'm Taming the Final Boss`},351973:{en:`In the Heart of Kunoichi Tsubaki`},352777:{en:`Disney Twisted-Wonderland: The Animation`},353266:{en:`Kingdom, season 4`},353657:{en:`I'm Quitting Heroing`},354146:{en:`Love Live! Superstar!!, season 2`},354190:{ko:`명일방주: 여명의 전주곡`,en:`Arknights: Prelude to Dawn`},354247:{ko:`하늘색 유틸리티`,en:`Sorairo Utility`},354421:{en:`Summoned to Another World... Again?`},354700:{en:`Chiikawa`},355004:{en:`Sword Art Online Progressive: Scherzo of Deep Night`},355342:{en:`Technoroid Overmind`},355512:{en:`Mida`},355798:{en:`Fly Me to the Moon, season 2`},355803:{en:`Seirei Gensouki: Spirit Chronicles, season 2`},356658:{en:`Kakegurui Twin`},356774:{en:`Call of the Night, season 1`},356976:{ko:`투라대륙 (중국의 애니메이션)`,en:`Soul Land`},357962:{en:`Chained Soldier, season 1`},358557:{en:`The First Order 1`},358570:{en:`Soulmate Adventure 2nd Season`},358573:{en:`Capsules Season 1`},358641:{en:`Thrud`},358660:{ko:`중국기담`,en:`Yao-Chinese Folktales`},358728:{ko:`잠깐! 공략법부터 찾자`,en:`Let Me Check the Walkthrough First!?`},358769:{en:`Agate Season 1`},358909:{en:`Ensemble Stars!! Road to Show!!`},359980:{en:`Trapped in a Dating Sim, season 1`},361697:{ko:`짱구는 못말려 극장판: 모노노케 닌자 진풍전`,en:`Crayon Shin-chan: Mononoke Ninja Chinpūden`},362479:{en:`Raven of the Inner Palace`},362575:{ko:`여름을 향한 터널, 이별의 출구`,en:`The Tunnel to Summer, the Exit of Goodbye`},362577:{ko:`스즈메의 문단속`,en:`Suzume`},362733:{en:`Yamishibai, season 10`},363041:{ko:`내가 사랑했던 모든 너에게 (영화)`,en:`To Every You I've Loved Before`},363042:{ko:`너를 사랑했던 한 사람의 나에게 (영화)`,en:`To Me, the One Who Loved You`},363242:{en:`Komi Can't Communicate, season 2`},363880:{en:`Kaginado, season 2`},363957:{en:`Summer Pockets`},363959:{en:`Kyoukai Senki Part 2`},364252:{en:`MF Ghost, season 1`},364450:{ko:`리코리스 리코일`,en:`Lycoris Recoil`},364468:{ko:`시끌별 녀석들`,en:`Urusei Yatsura`},364822:{en:`The Angel Next Door Spoils Me Rotten, season 1`},364844:{en:`I've Been Killing Slimes for 300 Years and Maxed Out My Level, season 2`},366253:{en:`Estab-Life: Great Escape`},366257:{ko:`블러디 이스케이프: 지옥의 도주극`,en:`Bloody Escape: Jigoku no Tōsō Geki`},366522:{en:`Lucifer and the Biscuit Hammer`},366897:{en:`Throne of Seal 1st Season`},367727:{ko:`오니팡!`,en:`Onipan!`},368116:{en:`NieR:Automata Ver1.1a`},368829:{ko:`시노비의 잇토키`,en:`Shinobi no Ittoki`},368833:{ko:`전력토끼`,en:`Zenryoku Usagi`},369304:{en:`Jujutsu Kaisen, season 2`},369754:{ko:`시맨틱 에러`,en:`Semantic Error`},369768:{ko:`귀멸의 칼날: 도공 마을편`,en:`Demon Slayer: Kimetsu no Yaiba, season 3`},371546:{en:`Classroom of the Elite, season 2`},371692:{en:`Uma Musume Pretty Derby 1st Anniversary Special Animation`},371842:{en:`I've Somehow Gotten Stronger When I Improved My Farm-Related Skills`},372010:{en:`Spice and Wolf: Merchant Meets the Wise Wolf, season 1`},373247:{ko:`무직전생 Ⅱ ~이세계에 갔으면 최선을 다한다~`,en:`Mushoku Tensei, season 2`},373266:{en:`Classroom of the Elite, season 3`},373267:{en:`Spy × Family, season 1`},373390:{en:`High Card, season 1`},374228:{en:`D4DJ Double Mix`},374648:{en:`Ragna Crimson`},374947:{en:`Break of Dawn`},375571:{ko:`붓치기레!`,en:`Shine On! Bakumatsu Boys`},375977:{ko:`치미모`,en:`Chimimo`},376008:{en:`Sasaki and Miyano: Graduation`},376433:{en:`Masamune-kun's Revenge R`},376739:{en:`Attack on Titan: The Final Season`},377125:{en:`My Happy Marriage, season 1`},377133:{ko:`좀비가 되어버린 나의 딸`,en:`My Daughter is a Zombie`},377556:{en:`D4DJ All Mix`},377769:{en:`Blue Orchestra, season 1`},378797:{en:`Shaman King: Flowers`},378809:{en:`Balala the Fairies: Magic Star Fate Castle`},378862:{ko:`오빠는 끝!`,en:`ONIMAI: I'm Now Your Sister!`},379442:{en:`A Galaxy Next Door`},379639:{en:`The Legendary Hero Is Dead!`},379687:{en:`The Iceblade Sorcerer Shall Rule the World`},380448:{ko:`우마무스메 프리티 더비 ROAD TO THE TOP`,en:`Umamusume Pretty Derby: ROAD TO THE TOP`},380506:{en:`Umayuru`},380582:{en:`My Unique Skill Makes Me OP Even at Level 1`},381793:{ko:`쿠보 양은 나를 내버려두지 않아`,en:`Kubo Won't Let Me Be Invisible`},382126:{en:`Fire Force, season 3`},382852:{en:`The Maid I Hired Recently Is Mysterious`},383251:{ko:`NINJA KAMUI`,en:`Ninja Kamui`},383308:{ko:`나타지마동요해`,en:`Ne Zha 2`},383631:{en:`Beast Tamer`},383649:{ko:`리의 탐정사무소`,en:`Lee's Detective Agency`},384635:{ko:`웃는 아르스노토리아 킁!`,en:`Smile of the Arsnotoria the Animation`},385209:{ko:`이 멋진 세계에 폭염을!`,en:`KonoSuba: An Explosion on This Wonderful World!`},385411:{en:`Me & Roboco`},385541:{en:`Pui Pui Molcar Driving School`},385928:{ko:`BanG Dream! Morfonication`,en:`BanG Dream! Morfonication`},386195:{ko:`극장판 울려라! 유포니엄: 앙상블 콘테스트`,en:`Sound! Euphonium: Ensemble Contest`},386728:{en:`Moonrise`},386772:{ko:`그 여름`,en:`The Summer`},386809:{ko:`【최애의 아이】 1기`,en:`Oshi no Ko, season 1`},387346:{ko:`구데타마: 엄마 찾아 뒹굴뒹굴`,en:`Gudetama: An Eggcellent Adventure`},387803:{en:`Otaku Elf`},387822:{ko:`백성녀와 흑목사`,en:`Saint Cecilia and Pastor Lawrence`},388067:{en:`My Home Hero`},388170:{en:`Trigun Stampede`},388469:{ko:`극장판 모노노케: 우중망령`,en:`Mononoke the Movie: Phantom in the Rain`},388993:{en:`The Ice Guy and His Cool Female Colleague`},389156:{en:`Orb: On the Movements of the Earth`},389202:{en:`Kin no Kuni Mizu no Kuni`},389450:{ko:`아키바 메이드 전쟁`,en:`Akiba Maid War`},389571:{en:`Mashle, season 1`},390239:{en:`The Tale of the Outcasts`},390353:{ko:`나 혼자만 레벨업 1화`,en:`Solo Leveling, season 1`},390555:{en:`New Panty & Stocking with Garterbelt`},390618:{en:`Tomo-chan Is a Girl!`},390712:{ko:`그녀가 공작저로 가야 했던 사정`,en:`Why Raeliana Ended Up at the Duke's Mansion`},390873:{ko:`도라에몽 노비타와 하늘의 유토피아`,en:`Doraemon: Nobita's Sky Utopia`},390980:{en:`Shangri-La Frontier, season 1`},391496:{en:`No Longer Allowed in Another World`},391672:{en:`Aru Asa Dummy Head Mike ni Natteita Ore-kun no Jinsei`},391866:{ko:`HIGHSPEED Étoile`,en:`Highspeed Etoile`},393037:{en:`Days With My Stepsister`},393038:{en:`Sasaki and Peeps, season 1`},394260:{en:`The Dangers in My Heart, season 1`},394623:{en:`Kaiju No. 8, season 1`},395186:{en:`Candle in the Tomb: South Sea Tomb`},395289:{en:`Throne of Seal 2nd Season`},395378:{en:`Delicious in Dungeon, season 1`},395493:{ko:`남녀의 우정은 성립할까? (아니, 하지 않아!!)`,en:`Can a Boy-Girl Friendship Survive?`},395714:{en:`The Magical Revolution of the Reincarnated Princess and the Genius Young Lady`},395810:{en:`Obake Zukan!`},398799:{en:`Slay the Gods, season 1`},398922:{ko:`약혼 파기당한 영애를 주운 내가, 나쁜 짓을 가르치다`,en:`I'm Giving the Disgraced Noble Lady I Rescued a Crash Course in Naughtiness`},398943:{en:`The Café Terrace and Its Goddesses`},398951:{en:`My Dress-Up Darling, season 2`},399820:{en:`The Ancient Magus' Bride, season 2`},400114:{en:`Tearmoon Empire`},400602:{ko:`장송의 프리렌`,en:`Frieren: Beyond Journey's End`},401301:{en:`Synduality: Noir`},401783:{en:`Rent-A-Girlfriend, season 3`},402128:{en:`Fate/strange Fake: Whispers of Dawn`},402656:{ko:`청춘 돼지는 외출하는 여동생의 꿈을 꾸지 않는다`,en:`Rascal Does Not Dream of a Sister Venturing Out`},402835:{en:`Cardfight!! Vanguard will+Dress, season 3`},403503:{en:`Kingdom, season 5`},403631:{en:`A Girl & Her Guard Dog`},403722:{en:`Shy, season 1`},403741:{ko:`성자무쌍 ~샐러리맨이 이세계에서 살아남기 위해 걷는 길~/애니메이션`,en:`The Great Cleric`},404427:{en:`Aikatsu! 10th Story: Starway to the Future`},404480:{en:`Love Live! Superstar!!, season 3`},404753:{en:`Sword of the Demon Hunter: Kijin Gentōshō`},404804:{ko:`천국대마경`,en:`Heavenly Delusion`},404909:{en:`New Saga`},405136:{en:`God Troubles Me, Season 4`},405198:{ko:`우리 회사의 작은 선배 이야기`,en:`My Tiny Senpai`},405210:{ko:`진혼가 3기`,en:`Rakshasa Street, season 3`},405212:{ko:`투 비 히어로 X`,en:`TO BE HERO X`},405272:{ko:`괴성수부종유희개시`,en:`The Richest Man in Game`},406160:{en:`Hyakushō Kizoku, season 1`},406180:{en:`Berserk of Gluttony, season 1`},406466:{en:`Capsules Season 2`},406628:{en:`Banished from the Heroes' Party, season 2`},406857:{en:`April Showers Bring May Flowers`},407017:{en:`Soul Land Movie: The Battle of Two Gods`},407133:{en:`I Was Reincarnated as the 7th Prince so I Can Take My Time Perfecting My Magical Ability, season 1`},407409:{en:`Iris the Movie: Full Energy!!`},407573:{en:`That Time I Got Reincarnated as a Slime, season 3`},407697:{en:`The Weakest Tamer Began a Journey to Pick Up Trash, season 1`},407713:{en:`Kizuna no Allele, 1st season`},407787:{ko:`투라대륙 (중국의 애니메이션)`,en:`Soul Land`},408195:{en:`Bye Bye, Earth, season 1`},408351:{ko:`꿈꾸는 남자는 현실주의자`,en:`The Dreaming Boy Is a Realist`},408897:{ko:`용족 Ⅱ -The Mourner's Eyes-`,en:`Dragon Raja II -The Mourner's Eyes-`},409468:{en:`Eren the Southpaw`},409576:{ko:`너의 색`,en:`The Colors Within`},410166:{en:`The Story of Ai Haibara ~Black Iron Mystery Train~`},410346:{en:`2.5 Dimensional Seduction, season 1`},410939:{en:`Unnamed Memory, season 1`},411244:{en:`Collar x Malice Movie: Deep Cover Part 2`},411247:{ko:`포켓몬스터`,en:`Pokémon Horizons: The Series`},411268:{ko:`명일방주: 서리 속의 죽음`,en:`Arknights: Perish in Frost`},411276:{en:`Mission: Yozakura Family, season 1`},411427:{en:`Spy × Family, season 2`},411428:{ko:`극장판 SPY×FAMILY CODE: White`,en:`Spy x Family Code: White`},411450:{en:`Blue Exorcist, season 3`},412144:{en:`Trapped in a Dating Sim, season 2`},412301:{en:`Golden Courtyard: New Year Wishes in Winter`},412353:{en:`Pyū to Fuku! Jaguar: Ima, Fuki ni Yukimasu`},413567:{ko:`Turkey!`,en:`Turkey! Time to Strike`},413635:{ko:`시끌별 녀석들`,en:`Urusei Yatsura`},414987:{en:`Mysterious Disappearances`},415587:{en:`Rokudo's Bad Girls`},415772:{en:`Tales of Wedding Rings, season 1`},415779:{en:`Attack on Titan: The Final Season`},416019:{en:`TenPuru`},416320:{ko:`VTuber인데 방송 끄는 걸 깜빡했더니 전설이 되어있었다`,en:`VTuber Legend`},416534:{en:`Overtake!`},416777:{ko:`블루 아카이브 The Animation`,en:`Blue Archive the Animation`},418512:{en:`The Kingdoms of Ruin`},418527:{en:`Art College 1994`},418599:{ko:`BEYBLADE X`,en:`Beyblade X`},419613:{ko:`주토피아 2`},419846:{en:`The Eminence in Shadow, season 2`},420047:{en:`Kyoukai Senki: Kyokkou no Souki`},420084:{en:`Ishura, season 1`},420628:{en:`The Apothecary Diaries, season 1`},422699:{ko:`극장판 프리큐어 올스타즈 F`,en:`Pretty Cure All Stars F`},424242:{en:`To Your Eternity, season 3`},424288:{ko:`테러맨 (애니메이션)`,en:`Terror Man`},424379:{en:`The 100 Girlfriends Who Really, Really, Really, Really, Really Love You, season 1`},424680:{en:`TsumaSho`},424883:{en:`Alya Sometimes Hides Her Feelings in Russian, season 1`},425208:{en:`Gintama: Mr. Ginpachi's Zany Class`},425222:{en:`The Idolmaster Shiny Colors`},425355:{ko:`상성의 아쿠에리온 Myth of Emotions`,en:`Aquarion: Myth of Emotions`},425595:{ko:`메탈릭 루쥬`,en:`Metallic Rouge`},425605:{ko:`극장판 : 기븐 히이라기 믹스`,en:`Given the Movie: Hiiragi Mix`},425909:{ko:`밤의 해파리는 헤엄칠 수 없어`,en:`Jellyfish Can't Swim in the Night`},425988:{en:`Senpai Is an Otokonoko`},425990:{ko:`귀환자의 마법은 특별해야 합니다 1기`,en:"A Returner`s Magic Should Be Special Season 1"},425991:{ko:`마왕 2099`,en:`Demon Lord 2099`},425992:{en:`Horimiya: The Missing Pieces`},425998:{en:`Re:Zero, season 3`},426100:{en:`Trigun Stargaze`},426123:{en:`Blue Lock, season 2`},426124:{en:`Blue Lock: Episode Nagi`},426156:{en:`High Card, season 2`},426239:{ko:`청춘 돼지는 책가방 소녀의 꿈을 꾸지 않는다`,en:`Rascal Does Not Dream of a Knapsack Kid`},426947:{en:`Wind Breaker, season 1`},427004:{ko:`4주 애인`,en:`4 Week Lovers`},428735:{ko:`BanG Dream! It's MyGO!!!!!`,en:`BanG Dream! It's MyGO!!!!!`},430699:{en:`Medalist, season 1`},431370:{en:`Tying the Knot with an Amagami Sister`},431767:{ko:`걸즈 밴드 크라이`,en:`Girls Band Cry`},431933:{ko:`북극백화점의 안내원`,en:`The Concierge at Hokkyoku Department Store`},432583:{ko:`코마다 위스키 패밀리`,en:`Komada: A Whisky Family`},432597:{en:`The Do-Over Damsel Conquers the Dragon Emperor`},432651:{en:`The Yuzuki Family's Four Sons`},432751:{en:`Yamishibai, season 11`},432939:{en:`Mom,I'm Sorry`},433072:{en:`Tonbo!, season 1`},433672:{ko:`퇴마록 (2025년 영화)`,en:`Exorcism Chronicles: The Beginning`},433673:{ko:`유미의 세포들 더 무비`,en:`Yumi’s Cells: The Movie`},434144:{en:`As a Reincarnated Aristocrat, I'll Use My Appraisal Skill to Rise in the World, season 1`},434759:{ko:`수신기: 신을 찾아서`,en:`In Search of Gods`},434805:{en:`Tianwang`},434807:{en:`The Fated Magical Princess: Who Made Me a Princess: Season 1`},434811:{ko:`초능입방: 초범편`,en:`Super Cube: Season 1`},435926:{en:`My New Boss Is Goofy`},436738:{en:`Bocchi the Rock! Re:`},437206:{ko:`퐁의 길`,en:`Pon no Michi`},437502:{en:`Odekake Kozame`},437593:{en:`Zatsu Tabi: That's Journey`},438187:{ko:`용기폭발 뱅브레이번`,en:`Brave Bang Bravern!`},439850:{en:`A Condition Called Love`},439968:{en:`The Pirates of Dark Water`},440095:{ko:`랑랑산 꼬마요괴`,en:`Nobody : Lang Lang Ago`},440173:{en:`The All-Devouring Whale: Homecoming, season 1`},440878:{en:`Cardfight!! Vanguard Divinez`},440879:{en:`Cardfight!! Vanguard Divinez Season 2`},440880:{en:`Cardfight!! Vanguard Divinez: Deluxe Arc`},440881:{en:`Cardfight!! Vanguard Divinez: Deluxe Finals Arc`},441084:{en:`Snack Basue`},441670:{ko:`노랫소리는 밀푀유`,en:`Harmony of Mille-Feuille`},441795:{en:`The Dangers in My Heart, season 2`},441888:{en:`Hana-Doll*: Reinterpretation of Flowering`},441939:{ko:`귀멸의 칼날: 합동 강화 훈련편`,en:`Demon Slayer: Kimetsu no Yaiba, season 4`},441940:{en:`Me & Roboco`},442114:{ko:`나소흑전기 2: 우리가 원하는 미래`},442128:{en:`Miru: Paths to My Future`},442176:{ko:`반푼이라 불리던 전 영웅은, 친가에서 추방됐으므로 맘대로 살기로 했습니다`,en:`The Banished Former Hero Lives as He Pleases`},442523:{en:`The Ancient Magus' Bride, season 2`},442555:{en:`The Summer of Mermaid`},443112:{en:`'Tis Time for "Torture," Princess, season 1`},443147:{en:`Kizuna no Allele, 2nd season`},443168:{en:`Cocoon`},443428:{ko:`【최애의 아이】 2기`,en:`Oshi no Ko, season 2`},443446:{en:`Hell's Paradise: Jigokuraku, season 2`},443493:{en:`Mashle, season 2`},443676:{en:`Natsume's Book of Friends Seven`},443831:{en:`Fate/strange Fake, season 1`},443857:{en:`White Snake: Afloat`},443930:{en:`Okitsura`},443931:{ko:`노을빛 아웃포커스`,en:`Twilight Out of Focus`},444046:{ko:`이세계 수어사이드 스쿼드`,en:`Suicide Squad Isekai`},444049:{en:`Black Butler: Public School Arc`},444334:{en:`A Sign of Affection`},444339:{en:`The Fable`},444359:{ko:`극장판 도라에몽: 진구의 지구 교향악`,en:`Doraemon: Nobita's Earth Symphony`},444403:{ko:`괴짜의 샐러드 볼`,en:`A Salad Bowl of Eccentrics`},444557:{ko:`무직전생 Ⅱ ~이세계에 갔으면 최선을 다한다~`,en:`Mushoku Tensei, season 2`},444634:{ko:`우리들의 비 내리는 프로토콜`,en:`Protocol: Rain`},444942:{en:`Yume Miru, Anime: On-chan, season 1`},444949:{en:`Yume Miru, Anime: On-chan, season 2`},445262:{en:`I Am Nezha`},445264:{en:`I am NeZha 2`},445375:{en:`A Will Eternal Ⅲ`},445722:{en:`Love Is Indivisible by Twins`},445821:{en:`Sword Art Online Alternative: Gun Gale Online II`},445826:{ko:`유어 포르마`,en:`Your Forma`},445827:{ko:`길드의 접수원인데, 야근이 싫어서 보스를 혼자 토벌하려고 합니다`,en:`I May Be a Guild Receptionist, But I'll Solo Any Boss to Clock Out on Time`},445836:{en:`The Demon Prince of Momochi House`},445903:{en:`Sabikui Bisco, season 2`},445905:{en:`Sentenced to Be a Hero, season 1`},446175:{en:`Dahlia in Bloom`},446296:{ko:`LAZARUS 라자로`,en:`Lazarus`},446475:{ko:`몬스터즈: 일백삼정 비룡시극`,en:`Monsters: 103 Mercies Dragon Damnation`},446615:{ko:`어째서 내 세계를 아무도 기억하지 못하는가?`,en:`Why Does Nobody Remember Me in This World?`},448478:{en:`Oblivion Battery, season 1`},448613:{en:`Grendizer U`},448879:{en:`Delico's Nursery`},449154:{ko:`나의 히어로 아카데미아 더 무비: YOU'RE NEXT`,en:`My Hero Academia: You're Next`},449343:{ko:`표인 2기`},449393:{en:`Left-Hand Layup! 2nd Season`},449459:{en:`Pokémon: Paldean Winds`},449562:{en:`Grandpa and Grandma Turn Young Again`},449567:{en:`I'll Become a Villainess Who Goes Down in History`},449725:{en:`Sengoku Youko: The Reformer Siblings Arc`},450525:{en:`Adventurer Carly: Ancient Kingdom`},450586:{en:`Dungeon People`},450695:{en:`7th Time Loop`},451119:{en:`Demon Lord, Retry! R`},451426:{en:`Haigakura`},451559:{en:`Shinobanai! CryptoNinja Sakuya`},452627:{en:`Given 3: To the Sea`},452822:{ko:`슈퍼트론`,en:`Supertrons`},453140:{en:`Kimi ni Todoke, season 3`},454033:{en:`Soulmate Adventure 2nd Season Special`},454630:{en:`Blue Miburo`},454684:{ko:`BanG Dream! Ave Mujica`,en:`BanG Dream! Ave Mujica`},454783:{en:`The World Guardians`},454787:{en:`Trillion Game`},454887:{en:`Burn the Witch #0.8`},455345:{en:`Re:Monster, season 1`},455454:{en:`Watari-kun's ****** Is About to Collapse`},455617:{en:`Reborn as a Vending Machine, I Now Wander the Dungeon, season 2`},455626:{en:`My Happy Marriage, season 2`},455835:{en:`The Duke of Death and His Maid, season 3`},456042:{en:`Synduality: Noir`},456077:{en:`The World's Finest Assassin Gets Reincarnated in a Different World as an Aristocrat, season 2`},456078:{en:`Magical Explorer`},456079:{ko:`반에서 두 번째로 귀여운 여자애와 친구가 되었다`,en:`I Made Friends with the Second Prettiest Girl in My Class`},456080:{ko:`전학 간 학교의 청순가련한 미소녀가 옛날에 남자라고 생각해서 같이 놀던 소꿉친구였던 일`,en:`Oh Boy, Was I Wrong About Her`},456081:{en:`The Insipid Prince's Furtive Grab for The Throne`},456601:{ko:`진혼가 4기`,en:`Rakshasa Street Ⅳ`},456619:{en:`Welcome Home`},457326:{ko:`블리치 천년혈전 편`,en:`Bleach: Thousand-Year Blood War`},457945:{ko:`원룸, 햇볕 보통, 천사 딸림.`,en:`Studio Apartment, Good Lighting, Angel Included`},457991:{en:`How I Attended an All-Guy's Mixer`},458047:{en:`The Strongest Tank's Labyrinth Raids`},458673:{en:`Blue Orchestra, season 2`},458684:{en:`The Angel Next Door Spoils Me Rotten, season 2`},459435:{ko:`드래곤볼 DAIMA`,en:`Dragon Ball Daima`},459616:{ko:`공녀 전하의 가정교사`,en:`Private Tutor to the Duke's Daughter`},459642:{en:`Bocchi the Rock! Re:Re:`},459725:{en:`Chillin' in Another World with Level 2 Super Cheat Powers, season 1`},460183:{en:`Let's Play`},460306:{ko:`푸른 상자 애니메이션 1기`,en:`Blue Box, season 1`},460657:{en:`Yakuza Fiancé`},461338:{en:`Yatagarasu: The Raven Does Not Choose Its Master`},461585:{en:`The First Order 2`},461790:{en:`Necromancer Isekai: How I Went from Abandoned Villager to the Emperor's Favorite`},462459:{en:`Campfire Cooking in Another World with My Absurd Skill, season 2`},462608:{en:`Vampire Dormitory`},462985:{ko:`어메이징 디지털 서커스`,en:`The Amazing Digital Circus`},463205:{ko:`왕비 교육에서 도망치고 싶은 나`,en:`I Want to Escape from Princess Lessons`},463389:{en:`I Parry Everything, season 1`},463778:{en:`Is It Wrong to Try to Pick Up Girls in a Dungeon?, season 5`},464376:{ko:`패배 히로인이 너무 많아!`,en:`Makeine: Too Many Losing Heroines!`},465094:{ko:`마법사의 약속`,en:`Promise of Wizard`},465694:{en:`Yamishibai, season 12`},466296:{en:`Capsules Season 3`},467083:{en:`Isekai Onsen Paradise`},467461:{en:`Dandadan, season 1`},467641:{en:`Magilumiere Co. Ltd., season 1`},467930:{en:`Rascal Does Not Dream of Santa Claus`},468758:{en:`Himitsu no AiPri`},469033:{ko:`후레루.`,en:`Fureru`},469104:{en:`Ascendance of a Bookworm: Adopted Daughter of an Archduke`},469357:{en:`Kurayukaba`},469411:{ko:`마리사와 앨리스의 쿠키 Kiss`,en:`Marisa and Alice's Cookie Kiss`},469437:{en:`Meiji Gekken: 1874`},469877:{en:`Trapezium`},470045:{en:`Puniru Is a Cute Slime, season 1`},470660:{ko:`극장판 체인소 맨: 레제편`,en:`Chainsaw Man – The Movie: Reze Arc`},470738:{en:`MF Ghost, season 2`},470777:{en:`Hyakushō Kizoku, season 2`},470874:{en:`Shy 2`},471793:{en:`The 100 Girlfriends Who Really, Really, Really, Really, Really Love You, season 2`},471839:{en:`You Are Ms. Servant`},471844:{ko:`귀환자의 마법은 특별해야 합니다 2기`,en:"A Returner`s Magic Should Be Special Season 2"},472386:{en:`Shinkalion Change the World`},472661:{ko:`일본에 어서 오세요 엘프 씨.`,en:`Welcome to Japan, Ms. Elf!`},472673:{ko:`파티에서 추방당한 그 치유사, 실은 최강인 것에 대해`,en:`The Healer Who Was Banished From His Party, Is, in Fact, the Strongest`},472741:{en:`Jujutsu Kaisen, season 3`},473497:{ko:`악역영애 전생 아저씨`,en:`From Bureaucrat to Villainess`},474801:{en:`Tōhai`},474906:{en:`How to Become Ordinary, season 1`},475032:{en:`Kamitsubaki City Under Construction`},475354:{en:`Monogatari Series Off & Monster Season`},475663:{en:`A Mangaka's Weirdly Wonderful Workplace`},476542:{en:`The Rising of the Shield Hero, season 4`},476808:{ko:`수 분간의 응원을`,en:`A Few Moments of Cheers`},476969:{en:`Tono to Inu`},477204:{en:`Tasūketsu`},477456:{ko:`낙원추방 마음의 레조넌스`,en:`Expelled from Paradise: Resonance from the Heart`},477825:{ko:`누키타시 THE ANIMATION`,en:`Nukitashi the Animation`},478223:{en:`Three Kingdoms: The Beginning`},478559:{en:`Far from the Tree`},479477:{en:`Wistoria: Wand and Sword, season 1`},479788:{en:`Sorairo Utility`},479922:{ko:`니트 쿠노이치와 어쩌다가 동거 시작했습니다`,en:`I'm Living with an Otaku NEET Kunoichi!?`},480441:{ko:`룩백`,en:`Look Back`},480545:{ko:`시운지 가의 아이들`,en:`The Shiunji Family Children`},481410:{en:`Let This Grieving Soul Retire!, season 1`},481649:{en:`Übel Blatt`},481745:{en:`Night of the Living Cat`},481866:{ko:`극장판 닌자보이 란타로: 도쿠타케 닌자대 최강의 군사`,en:`Nintama Rantarō: Invincible Master of the Dokutake Ninja`},482301:{en:`Anyway, I'm Falling in Love with You, season 1`},482343:{ko:`환상요정: 스위트 하트`,en:`Vary Peri`},482708:{en:`Baban Baban Ban Vampire`},482719:{ko:`허니 레몬 소다`,en:`Honey Lemon Soda`},482776:{en:`My Wife Has No Emotion`},482823:{ko:`듀얼마스터즈 LOST ~추억의 수정~`,en:`Duel Masters LOST ~Crystal of Remembrance~`},484402:{en:`The Brilliant Healer's New Life in the Shadows, season 1`},484623:{en:`Call of the Night, season 2`},484624:{ko:`고양이로 전생한 아저씨`,en:`Neko ni Tensei Shita Oji-san`},484737:{en:`27`},484761:{ko:`사슴 아이 어슬렁어슬렁 호시탐탐`,en:`My Deer Friend Nokotan`},485154:{ko:`좋아해도 싫어하는`,en:`My Oni Girl`},485782:{en:`Ishura, season 2`},485863:{ko:`도라에몽 로봇전쟁`,en:`Doraemon war on robots`},485868:{en:`Ganbatte Ikimasshoi`},485936:{en:`Mono`},485990:{en:`BEASTARS Final Season`},486039:{ko:`전수.`,en:`Zenshu`},486054:{en:`Chained Soldier, season 2`},486311:{en:`Tales of Wedding Rings, season 2`},486345:{en:`Blue Exorcist: Beyond the Snow Saga`},486347:{en:`The Apothecary Diaries, season 2`},486456:{en:`Sasaki and Peeps, season 2`},487201:{en:`Three Kingdoms: Starlit Heroes`},487630:{ko:`나 혼자만 레벨업 -ARISE FROM THE SHADOW-`,en:`Solo Leveling Season 2`},487684:{en:`Shangri-La Frontier, season 2`},488177:{en:`Ameku M.D.: Doctor Detective`},488197:{en:`Sengoku Youko: The Thousandfold Chaos Arc`},488460:{en:`Teogonia`},489820:{en:`Ranma ½, season 1`},491569:{ko:`닌자와 암살자의 동거`,en:`A Ninja and an Assassin Under One Roof`},491656:{ko:`화록청이 밝아오는 날에`,en:`A New Dawn`},491915:{ko:`모멘터리 릴리`,en:`Momentary Lily`},492199:{ko:`명일방주: 잿더미 속 불빛`,en:`Arknights: Rise from Ember`},492881:{en:`Yaiba: Samurai Legend, season 1`},493016:{en:`Journal with Witch`},493026:{en:`I'm Bond, GG Bond`},493546:{ko:`도원암귀`,en:`Tougen Anki`},493724:{ko:`담도백경`,en:`Scenes From Awajima`},493758:{en:`Possibly the Greatest Alchemist of All Time, season 1`},493804:{ko:`쿠지마 노래하면 집이 파다닥`,en:`Kujima: Why Sing, When You Can Warble?`},493813:{ko:`숨겨! 마키나 양!!`,en:`Makina-san's a Love Bot?!`},494264:{en:`Free Fire Daybreak`},494267:{en:`Medaka Kuroiwa Is Impervious to My Charms, season 1`},494564:{en:`Hana-Kimi`},495238:{en:`Ace of Diamond Act II, season 2`},495291:{ko:`안녕, 라라`,en:`Goodbye, Lara`},495633:{en:`Unexpectedly Naughty Fukami`},496086:{en:`The Summer Hikaru Died, season 1`},496135:{en:`100 Meters`},496276:{ko:`공각기동대 THE GHOST IN THE SHELL`,en:`The Ghost in the Shell`},496280:{ko:`미래 공책`,en:`Doraemon Nobita And The Future Notes`},496617:{en:`Sakamoto Days, season 1`},496916:{ko:`플로우`,en:`Flow`},496973:{en:`9-Nine: Ruler's Crown`},497909:{en:`Bogus Skill "Fruitmaster"`},497923:{en:`Leviathan`},498178:{en:`Yamishibai, season 13`},498378:{en:`Spy × Family, season 3`},498791:{ko:`타몬 군 지금 어느 쪽?!`,en:`Tamon's B-Side`},498934:{ko:`꽃은 피어난다, 수라와 같이`,en:`Flower and Asura`},498947:{en:`Gachiakuta, season 1`},499073:{en:`Delicious in Dungeon, season 2`},499140:{en:`Guilty Gear Strive: Dual Rulers`},499169:{ko:`프린세션 오케스트라`,en:`Princession Orchestra`},499656:{en:`I Was Reincarnated as the 7th Prince so I Can Take My Time Perfecting My Magical Ability, season 2`},500356:{en:`Farmagia`},500458:{en:`CAPSULES: Miracle`},500825:{ko:`이세계 묵시록 마이노그라~파멸의 문명에서 시작하는 세계 정복~`,en:`Apocalypse Bringer Mynoghra`},500840:{en:`Even Given the Worthless "Appraiser" Class, I'm Actually the Strongest`},500855:{en:`As a Reincarnated Aristocrat, I'll Use My Appraisal Skill to Rise in the World, season 2`},501023:{en:`I'm Getting Married to a Girl I Hate in My Class`},501033:{ko:`황혼 호텔`,en:`Tasokare Hotel`},501044:{en:`Tsukimichi: Moonlit Fantasy, season 3`},501205:{en:`Unnamed Memory Act.2`},501614:{ko:`배드 걸`,en:`Bad Girl`},501626:{en:`Wind Breaker, season 2`},501702:{ko:`어느 마녀가 죽을 때까지`,en:`Once Upon a Witch's Death`},501729:{en:`The Irregular at Magic High School The Movie: Yotsuba Succession Arc`},501796:{ko:`마법의 자매 루루토리리`,en:`Magical Sisters LuluttoLilly`},501844:{en:`Kaiju No. 8, season 2`},501963:{en:`Mushoku Tensei, season 3`},502142:{en:`Clevatess, season 1`},502272:{ko:`미카도노 세 자매는 의외로 쉽다`,en:`Dealing with Mikadono Sisters Is a Breeze`},502408:{ko:`야노 군의 평범한 나날`,en:`Yano-kun's Ordinary Days`},502875:{en:`Black Butler: Emerald Witch Arc`},502876:{en:`Fire Force, season 3`},502879:{ko:`전지적 독자 시점`,en:`Omniscient Reader's Viewpoint`},503303:{en:`Sanda`},503450:{en:`Rent-A-Girlfriend, season 4`},504054:{en:`Reincarnated as a Neglected Noble`},504455:{en:`Black Jack Internet`},504524:{en:`Jigoku Sensei Nūbē`},504591:{ko:`샐러리맨이 이세계에 갔더니 사천왕이 된 이야기`,en:`Headhunted to Another World`},504678:{ko:`록은 숙녀의 소양이기에`,en:`Rock Is a Lady's Modesty`},504710:{ko:`이 회사에 좋아하는 사람이 있습니다`,en:`I Have a Crush at Work`},505258:{en:`Rooster Fighter`},505303:{en:`A Couple of Cuckoos, season 2`},505378:{en:`Cute High Earth Defense Club Eternal Love!`},505397:{en:`Soul Land: Sword Master`},505488:{en:`Mononoke the Movie: The Ashes of Rage`},505776:{ko:`극장판 프로젝트 세카이 부서진 세카이와 전해지지 않는 미쿠의 노래`,en:`Colorful Stage! The Movie: A Miku Who Can't Sing`},506109:{en:`Brave Animated Series, season 2`},506120:{en:`Undead Unluck: Winter Arc`},506149:{ko:`리인카네이션의 꽃잎`,en:`Petals of Reincarnation`},506258:{en:`From Old Country Bumpkin to Master Swordsman, season 1`},506407:{ko:`입어주세요, 타카미네 양`,en:`Please Put Them On, Takamine-san`},506672:{ko:`위치 워치`,en:`Witch Watch`},506677:{en:`Secrets of the Silent Witch`},506773:{ko:`듀얼마스터즈 LOST ~월하의 사신~`},506922:{en:`Aharen-san Is Indecipherable, season 2`},506957:{en:`The Wrong Way to Use Healing Magic, season 2`},507078:{ko:`기계 인간 마리`,en:`Mechanical Marie`},507581:{ko:`전대 레드 이세계에서 모험가 되다`,en:`The Red Ranger Becomes an Adventurer in Another World`},507634:{ko:`치토세 군은 라무네 병 속에`,en:`Chitose Is in the Ramune Bottle`},507819:{en:`The Outcast 6`},508588:{ko:`아라포 남자의 이세계 통판 생활`,en:`The Daily Life of a Middle-Aged Online Shopper in Another World`},508708:{ko:`극장판 진격의 거인 완결편 THE LAST ATTACK`,en:`Attack on Titan: The Last Attack`},508958:{en:`Wandance`},509062:{ko:`비와 너와`,en:`With You and the Rain`},509216:{ko:`하여튼 요즘 탐정은`,en:`Detectives These Days Are Crazy!`},509297:{ko:`우마무스메 신데렐라 그레이 1쿨`,en:`Umamusume: Cinderella Gray`},509355:{en:`A Wild Last Boss Appeared!, season 1`},509986:{ko:`아포칼립스 호텔`,en:`Apocalypse Hotel`},510256:{ko:`게임 센터 소녀와 이문화 교류`,en:`Cultural Exchange With a Game Centre Girl`},510710:{en:`Classroom of the Elite, season 4`},510728:{en:`Re:Zero, season 3`},511126:{en:`I Left My A-Rank Party to Help My Former Students Reach the Dungeon Depths!, season 1`},511207:{ko:`마에바시 위치스`,en:`Maebashi Witches`},511264:{ko:`조금 사랑이 과한 다크엘프가 이세계에서 따라왔다`,en:`Yandere Dark Elf`},512190:{ko:`루리의 보석`,en:`Ruri Rocks`},512817:{en:`Bye Bye, Earth, season 2`},513018:{en:`How to Become Ordinary, season 2`},513345:{ko:`향기로운 꽃은 늠름하게 핀다`,en:`The Fragrant Flower Blooms with Dignity`},513348:{ko:`마지막으로 하나만 부탁드려도 될까요`,en:`May I Ask for One Final Thing?`},513352:{en:`Virgin Punk: Clockwork Girl`},513725:{en:`Alya Sometimes Hides Her Feelings in Russian, season 2`},513878:{ko:`사이버펑크: 엣지러너 2`,en:`Cyberpunk: Edgerunners 2`},513939:{en:`Bananya Around the World`},514353:{ko:`영화 코바야시네 메이드래곤 외로움쟁이 용`,en:`Miss Kobayashi's Dragon Maid: A Lonely Dragon Wants to Be Loved`},514358:{en:`City the Animation`},514926:{en:`Spice and Wolf: Merchant Meets the Wise Wolf, season 2`},514997:{ko:`고릴라 신의 가호를 받은 영애는 왕립기사단의 사랑을 받는다`,en:`The Gorilla God's Go-To Girl`},515392:{en:`Senpai Is an Otokonoko Movie: Clear After the Rain`},515418:{en:`With Vengeance, Sincerely, Your Broken Saintess`},515422:{ko:`극장판 도라에몽: 진구의 그림 세계 이야기`,en:`Doraemon: Nobita's Art World Tales`},515594:{en:`That Time I Got Reincarnated as a Slime, season 4`},515759:{en:`Frieren, season 2`},515856:{en:`Wistoria: Wand and Sword, season 2`},515869:{en:`The Dangers in My Heart: The Movie`},515880:{en:`Grand Blue, season 2`},516076:{ko:`진혼가 5기`,en:`Rakshasa Street 5`},516227:{ko:`추젠지 선생님의 모노노케 강의록 선생님이 수수께끼를 풀어버리니까.`,en:`The Mononoke Lecture Logs of Chuzenji-sensei`},516543:{ko:`공주기사는 야만인의 아내`,en:`The Warrior Princess and the Barbaric King`},517027:{en:`Mission: Yozakura Family, season 2`},517057:{ko:`【최애의 아이】 3기`,en:`Oshi no Ko, season 3`},518090:{ko:`구룡 제네릭 로맨스`,en:`Kowloon Generic Romance`},519956:{en:`Let's Go Karaoke!`},519958:{en:`Captivated, by You`},520299:{en:`Slay the Gods, season 2`},520559:{en:`The Beginning After the End, season 1`},520633:{en:`Rilakkuma`},520645:{ko:`나는 성간 국가의 악덕 영주!`,en:`I'm the Evil Lord of an Intergalactic Empire!`},520672:{ko:`완벽해서 귀여운 구석이 없다고 파혼당한 성녀는 이웃 나라에 팔린다`,en:`The Too-Perfect Saint`},520842:{ko:`나를 먹고 싶은, 괴물`,en:`This Monster Wants to Eat Me`},522414:{ko:`카야는 무섭지 않아`,en:`Kaya-chan Isn't Scary`},523426:{ko:`호텔 인휴먼즈`,en:`Hotel Inhumans`},523842:{en:`Oblivion Battery, season 2`},523889:{ko:`전력토끼`,en:`Zenryoku Usagi`},524123:{ko:`볼파크에서 붙잡아줘!`,en:`Catch Me at the Ballpark!`},524289:{ko:`출입금지 모구라`,en:`Dekin no Mogura`},524486:{en:`Welcome to Demon School! Iruma-kun, season 4`},524593:{en:`Uglymug, Epicfighter`},524707:{en:`There's No Freaking Way I'll be Your Lover! Unless...`},524801:{ko:`앤 셜리`,en:`Anne Shirley`},524986:{en:`Cat's Eye`},525435:{ko:`그 여름`,en:`The Summer`},525565:{en:`You and I Are Polar Opposites, season 1`},525642:{en:`The Dinner Table Detective`},525660:{en:`Shabake`},526043:{ko:`우주인 무무`,en:`Me and the Alien MuMu`},526159:{en:`Lupin the IIIrd the Movie: The Immortal Bloodline`},526223:{en:`Yamishibai, season 14`},526448:{ko:`그노시아`,en:`Gnosia`},526576:{en:`Kagurabachi`},526816:{ko:`기동전사 건담 GQuuuuuuX`,en:`Mobile Suit Gundam GQuuuuuuX`},526817:{en:`Mobile Suit Gundam GQuuuuuuX: Beginning`},526979:{en:`Hell Mode, season 1`},527620:{en:`Takopi's Original Sin`},528147:{ko:`네크로노미코의 코즈믹 호러 쇼`,en:`Necronomico and the Cosmic Horror Show`},528434:{ko:`샹피뇽의 마녀`,en:`Champignon Witch`},528438:{ko:`푸드코트에서, 내일 또 봐.`,en:`See You Tomorrow at the Food Court`},528439:{ko:`트윈즈 히나히마`,en:`Twins Hinahima`},528495:{en:`2.5 Dimensional Seduction, season 2`},528831:{ko:`추방자 식당에 어서 오세요!`,en:`Welcome to the Outcast's Restaurant!`},528839:{en:`Kakkun Cafe`},529078:{ko:`에브리데이 호스트`,en:`Everyday Host`},529143:{en:`Kōpen-chan`},529232:{en:`Butt Detective`},529234:{en:`Butt Detective`},529235:{en:`Butt Detective`},529238:{en:`Butt Detective`},529240:{en:`Butt Detective`},529431:{en:`Dandadan, season 2`},529694:{en:`Hyakushō Kizoku, season 3`},529723:{en:`Magilumiere Co. Ltd., season 2`},529966:{en:`Ranma ½, season 2`},529995:{ko:`비질랜티 -나의 히어로 아카데미아 ILLEGALS-`,en:`My Hero Academia: Vigilantes`},530104:{en:`As a Reincarnated Aristocrat, I'll Use My Appraisal Skill to Rise in the World, season 3`},530110:{en:`MF Ghost, season 3`},530115:{en:`Puniru Is a Cute Slime, season 2`},530158:{ko:`끝이 없는 스칼렛`,en:`Scarlet`},530280:{en:`Legend of the Silk Road: Zhang Qian the Envoy`},530290:{en:`Let This Grieving Soul Retire!, season 2`},530377:{ko:`우마무스메 신데렐라 그레이 1쿨`,en:`Umamusume: Cinderella Gray`},531159:{ko:`흘러가는 나날, 밥은 맛있어`,en:`Food for the Soul`},531216:{en:`SFBC "Fake" Commercial Film`},531344:{ko:`둘이서 솔로 캠프`,en:`Solo Camping for Two`},531834:{en:`Blue Exorcist: The Blue Night Saga`},531945:{en:`Fermat Kitchen`},532403:{en:`The Water Magician`},532404:{ko:`여성향 게임의 히로인으로 최강 서바이벌`,en:`The Otome Heroine's Fight for Survival`},533027:{en:`Rent-A-Girlfriend, season 5`},533335:{ko:`이상한 나라에서 앨리스와 -Dive in Wonderland-`,en:`Fushigi no Kuni de Alice to: Dive in Wonderland`},533442:{ko:`아르마는 가족이 되고 싶어`,en:`Alma-chan Wants to Be a Family!`},534568:{en:`Nmeneko`},535669:{en:`The Ramparts of Ice, season 1`},535897:{en:`Cat Tales`},536102:{ko:`제대로 빨지 못하는 흡혈귀 짱`,en:`Li'l Miss Vampire Can't Suck Right`},536270:{ko:`눈을 떴더니 최강 무장과 우주선을 가지고 있어서, 집 한채를 목표로 용병으로 자유롭게 살고 싶다`,en:`Reborn as a Space Mercenary`},536363:{ko:`기절 용사와 암살 공주`,en:`The Shy Hero and the Assassin Princesses`},536891:{en:`Ne Zha 3`},537409:{ko:`봇치 더 록! (애니메이션 2기)`,en:`Bocchi the Rock!, season 2`},537722:{ko:`레플리카도, 사랑을 한다.`,en:`Even a Replica Can Fall in Love`},537727:{en:`The Kept Man of the Princess Knight`},537738:{en:`A Certain Dark Item`},537894:{en:`Hitozuma no Kuchibiru wa Kan Chūhai no Aji ga shite`},537904:{ko:`암살자인 내 스테이터스가 용사보다도 훨씬 강한데요`,en:`My Status as an Assassin Obviously Exceeds the Hero's`},538760:{ko:`고양이와 용`,en:`The Cat and the Dragon`},539341:{ko:`닌자와 야쿠자`,en:`Ninja vs. Gokudo`},539395:{ko:`종말 투어링`,en:`Touring After the Apocalypse`},539434:{en:`Utahime Dream`},540449:{ko:`원조! 뱅드림짱`,en:`GANSO! BanG Dream Chan`},540453:{ko:`듀얼마스터즈 LOST ~망각의 태양~`},541285:{en:`I Want to Love You Till Your Dying Day`},541336:{en:`Jack-of-All-Trades, Party of None, season 1`},541410:{en:`Giant Ojō-sama`},541539:{en:`As One`},541547:{ko:`만지지 마세요 코테사시군`,en:`Hands Off: Sawaranaide Kotesashi-kun`},541945:{en:`Onmyo Kaiten Re:Birth Verse`},542007:{ko:`전생한 대성녀는 성녀임을 숨긴다`,en:`A Tale of the Secret Saint`},542203:{ko:`토지마 탄자부로는 가면라이더가 되고 싶어`,en:`Tojima Wants to Be a Kamen Rider`},542603:{en:`Black Torch`},542777:{ko:`소재 채취가의 이세계 여행기`,en:`A Gatherer's Adventure in Isekai`},543189:{ko:`짱구아빠 노하라 히로시의 점심`,en:`Nohara Hiroshi Hirumeshi no Ryūgi`},543360:{ko:`카미이나 보탄, 취한 모습은 백합의 꽃`,en:`Botan Kamiina Fully Blossoms When Drunk`},543772:{ko:`데드 어카운트`,en:`Dead Account`},543876:{en:`Walking Home with You`},544104:{en:`Inexpressive Kashiwada and Expressive Oota`},544106:{ko:`전생했더니 드래곤의 알이었다 ~최강이 아니면 목표로 하지 않아~`,en:`Reincarnated as a Dragon Hatchling`},544109:{ko:`한밤중 하트튠`,en:`Tune In to the Midnight Heart`},544372:{en:`Scum of the Brave`},544967:{ko:`미남고교 지구방위부 하이 컬러!`,en:`Binan Kōkō Chikyū Bōei-bu Haikara!`},545008:{en:`Though I Am an Inept Villainess`},545328:{en:`Milky Subway: The Galactic Limited Express`},545842:{ko:`아군이 너무 약해 보조 마법으로 일관하던 궁정 마법사,추방당해서 최강을 노린다`,en:`The Banished Court Magician Aims to Become the Strongest`},545917:{en:`Draw This, Then Die!, season 1`},547888:{en:`Re:Zero, season 4`},548133:{en:`BanG Dream! MyGO!!!!! // Ave Mujica`},548156:{ko:`푸른 상자 애니메이션 2기`,en:`Blue Box, season 2`},548818:{en:`Medalist, season 2`},548905:{en:`Shangri-La Frontier, season 3`},549654:{ko:`소꿉친구와는 러브 코미디를 할 수 없어`,en:`You Can't Be in a Rom-Com with Your Childhood Friends!`},550507:{en:`Too Many Losing Heroines!, season 2`},550937:{en:`Kusunoki no Bannin`},551123:{en:`The Klutzy Class Monitor and the Girl with the Short Skirt`},552533:{en:`Jaadugar: A Witch in Mongolia`},552589:{en:`Mistress Kanan Is Devilishly Easy, season 1`},553106:{en:`Kingdom, season 6`},554518:{en:`Aikatsu! × PriPara The Movie`},554779:{en:`Even the Student Council Has Its Holes!`},555018:{en:`Slay the Gods Movie: The Dead of Cangnan`},555445:{en:`Roll Over and Die`},555830:{en:`Lupin the Third: Zenigata and the 2 Lupins`},556874:{ko:`29세 독신 중견 모험가의 일상`,en:`An Adventurer's Daily Grind at Age 29`},557531:{en:`In the Clear Moonlit Dusk`},558417:{en:`Ordinary Life`},559865:{ko:`톰과 제리: 황금나침반 대소동`,en:`Tom and Jerry: Forbidden Compass`},561171:{ko:`가챠를 돌려 동료를 늘리고 최강의 미소녀 군단을 만들자`,en:`Gacha Girls Corps`},561385:{en:`I'm a Curse Crafter, and I Don't Need an S-Rank Party!`},562430:{en:`Wash It All Away`},562793:{en:`Yamishibai, season 15`},563095:{ko:`피라미드 게임`,en:`Pyramid Game`},563256:{en:`Love Live! Hasu no Sora Jogakuin School Idol Club Bloom Garden Party`},564289:{ko:`사랑해 게임을 끝내고 싶어`,en:`I Want to End This Love Game`},564865:{ko:`붉은 여우`,en:`Red Fox`},565304:{en:`The Beginning After the End, season 2`},565328:{en:`Teenage Mercenary`},565444:{ko:`고문 아르바이트의 일상`,en:`The Daily Life of a Part-time Torturer`},565701:{en:`From Old Country Bumpkin to Master Swordsman, season 2`},565802:{ko:`카구야 님은 고백받고 싶어 -어른으로 가는 계단-`,en:`Kaguya-sama wa Kokurasetai: Otona e no Kaidan`},566600:{ko:`영원한 황혼`,en:`Dusk Beyond the End of the World`},567062:{en:`I Left My A-Rank Party to Help My Former Students Reach the Dungeon Depths!, season 2`},567279:{en:`Adventurer Carly: Dangerous Antidote`},567362:{en:`I'll Live a Long Life to Dote on My Favorite Stepbrother!`},567438:{ko:`일렉시드 (애니메이션)`,en:`Eleceed`},568174:{en:`The Villainess Is Adored by the Prince of the Neighbor Kingdom`},568525:{en:`The Vermillion Mask`},568572:{en:`Daemons of the Shadow Realm, season 1`},569116:{en:`Grand Blue, season 3`},569161:{en:`Ichijōma Mankitsu Gurashi!`},570448:{en:`Mao`},570583:{ko:`그로우 업 쇼 ~해바라기 서커스단~`,en:`Grow Up Show`},570584:{ko:`신의 정원이 딸린 쿠스노키 저택`,en:`Kusunoki's Garden of Gods`},571784:{en:`Smoking Behind the Supermarket with You`},572768:{en:`A Will Eternal Ⅳ`},573407:{ko:`터닝메카드`,en:`Turning Mecard`},576121:{en:`Akane-banashi, season 1`},576351:{ko:`검은 고양이와 마녀의 교실`,en:`The Classroom of a Black Cat and a Witch`},577139:{en:`Jade Dynasty Movie：The Past Decade of Gui Li`},577143:{en:`jade Dynasty Final Season`},577146:{ko:`용족 III`,en:`Dragon Raja Ⅲ：The Tide of Dark Moon`},577153:{en:`Left-Hand Layup! 3rd Season`},577227:{en:`Lord of Mysteries: The Faceless`},578262:{en:`BanG Dream! Ave Mujica Prima Aurora`},579787:{en:`The Villager of Level 999`},580133:{en:`Liar Game`},580473:{ko:`메이드 양은 먹기만 할 뿐`,en:`The Food Diary of Miss Maid`},580762:{en:`#Kanagawa ni Sunderu Elf`},581284:{en:`Kill Blue`},581598:{en:`Ganglion`},582501:{en:`Tatsuki Fujimoto 17–26`},582598:{en:`Little Mouse's Red Vest`},583313:{en:`Ichigo Aika`},583519:{ko:`극장판 도라에몽: 신 진구의 해저귀암성`,en:`Doraemon: Nobita and the New Castle of the Undersea Devil`},583728:{ko:`인외 교실의 인간 혐오 교사`,en:`A Misanthrope Teaches a Class for Demi-Humans`},583729:{ko:`BanG Dream! YUME∞MITA`,en:`BanG Dream! Yume∞Mita`},583862:{en:`The World's Strongest Rearguard`},584460:{en:`Possibly the Greatest Alchemist of All Time, season 2`},584641:{en:`Victoria of Many Faces, season 1`},584910:{en:`Inherit the Winds`},585455:{en:`The Strongest Man, Born from Misfortune`},586255:{ko:`#좀비를 찾습니다`,en:`#I'm Looking for a Zombie`},587109:{ko:`하나오리 양은 전생해서도 싸움이 하고 싶어`,en:`Hanaori-san Still Wants to Fight in the Next Life`},587454:{en:`There's No Freaking Way I'll Be Your Lover! Unless... ~Next Shine~`},588077:{en:`The Rising of the Shield Hero, season 5`},590353:{en:`Marriagetoxin, season 1`},590392:{en:`Matsurika Kanriden`},590553:{en:`Tetsuryō! Meet with Tetsudō Musume`},590685:{en:`Kindergarten Wars`},590786:{ko:`여기는 내게 맡기고 먼저 가라고 말한 지 10년이 지났더니 전설이 되어 있었다.`,en:`I Became a Legend after My 10 Year-Long Last Stand`},591584:{en:`Cardfight!! Vanguard Divinez: Parallactic Clash`},592111:{en:`Oriental Martial Academy`},593565:{ko:`초능력 순경! 쵸죠 선배`,en:`Super Psychic Policeman Chojo`},595106:{en:`Let's Go Kaikigumi`},596771:{en:`Even Though I'm a Super Timid Noble Girl, I Accepted the Bet From My Cunning Fiancé`},597809:{ko:`하이스쿨! 기면조`,en:`High School! Kimengumi`},597841:{en:`A Bird Hit My Window and Now I'm a Lesbian`},598013:{en:`Ms. Isshiki Wants to Know About Love`},598058:{en:`The 100 Girlfriends Who Really, Really, Really, Really, Really Love You, season 3`},599171:{en:`The Strongest Job is Apparently Not a Hero or a Sage, but an Appraiser (Provisional)!`},600675:{en:`Ghost Concert: Missing Songs`},600890:{en:`The Lenticulars`},602733:{en:`Rich Girl Caretaker`},603182:{en:`Project Q Baby`},604307:{en:`Always a Catch!`},604826:{ko:`초(超) 가구야 공주!`,en:`Cosmic Princess Kaguya!`},605533:{en:`Uncle's Obsession with Cute Things`},606263:{en:`Needy Girl Overdose`},606716:{en:`Magic Repo Man`},607035:{en:`Melody of the Boundary`},607043:{en:`Shō 3 Ashibe QQ Goma-chan`},607340:{en:`Love Unseen Beneath the Clear Night Sky`},607732:{ko:`별을 품은 소드마스터`,en:`The Stellar Swordmaster`},607929:{ko:`백일성왕 1기`,en:`Crowned in a Hundred Days Season 1`},608227:{en:`Killed Again, Mr. Detective?`},608348:{en:`GAEA-TIMA the Gigantis`},608961:{en:`Ashita no Eleven-tachi`},609183:{en:`Marika's Love Meter Malfunction`},609634:{en:`Now That We Draw`},610703:{ko:`두 남자와 룸쉐어 중입니다!`,en:`Pardon the Intrusion, I'm Home!`},615835:{en:`Iron Wok Jan`},616671:{en:`Shin KochiKame: Tokyo Beat Cops`},617123:{ko:`소녀 괴수 캐러멜리제`,en:`Kaiju Girl Caramelise`},617727:{en:`Undead Unluck, season 2`},621602:{en:`Ingoku Danchi`},621835:{ko:`도굴왕  1기`},622206:{en:`Chainsmoker Cat`},622288:{ko:`FX 전사 쿠루미`,en:`FX Fighter Kurumi-chan`},622633:{en:`The World Is Dancing`},623851:{en:`Nippon Sangoku`},623854:{en:`My Ribdiculous Reincarnation`},625799:{en:`The Laid-Off Cheat-Granting Mage Enjoys a Second Lease on Life`},627136:{en:`Kamui: He's Behind You`},633318:{en:`Shiranuhi`},637659:{ko:`【최애의 아이】 4기`,en:`Oshi no Ko, season 4`},638497:{en:`You and I Are Polar Opposites, season 2`},645982:{en:`New Gods: Wukong`},646154:{en:`The World's Strongest Witch`},658111:{en:`Heavily Armed High School Girls`},664383:{en:`Wistoria: Wand and Sword, season 3`},668250:{ko:`노아 선배는 친구.`,en:`Noa Is My Senior, and My Friend`},672995:{en:`White Lightning Season 2`},682708:{en:`Senren Banka`},690279:{en:`Dokagui Daisuki! Mochizuki-san`},695326:{ko:`댕!`,en:`Dang!`},695405:{ko:`뉴라이`},697060:{en:`Umayuru: Full Gate!`},718086:{en:`Bocchi the Rock! The Movie: Starry Footprints`}},s6={"머리색으로 시작하며 미확인은 회색입니다. 점을 선택하면 Bangumi에 ID를 보내 사진 평균색을 이 브라우저에 저장하고 공동 출연진을 강조합니다.":[`Points start with hair colors, gray if unknown. Selecting a point sends its ID to Bangumi, saves the average portrait color in this browser and highlights co-stars.`,`初期色は髪色で、不明な場合は灰色です。点を選ぶとIDをBangumiに送り、画像の平均色をこのブラウザに保存して共演者を強調します。`],"공개 프로필 없음":[`No public profile`,`公開プロフィールなし`],"작품 검색":[`Search anime`,`作品検索`],작품명:[`Anime title`,`作品名`],검색:[`Search`,`検索`],"작품명을 Bangumi에 보내 출연 캐릭터를 조회합니다.":[`Send a title to Bangumi to look up its characters.`,`作品名をBangumiに送信し、登場キャラクターを検索します。`],"이름과 배역만 발췌":[`Names and roles excerpted`,`名前と配役のみ抜粋`],"불러오는 중…":[`Loading…`,`読み込み中…`],"등록된 캐릭터가 없습니다.":[`No characters listed.`,`登録されたキャラクターはいません。`],"Bangumi 조회에 실패했습니다. 잠시 후 다시 시도하세요.":[`Bangumi request failed. Try again later.`,`Bangumiへの問い合わせに失敗しました。しばらくしてから再試行してください。`],"내 지도 파일 열기":[`Open local map`,`手元のマップを開く`],"지도 파일은 이 브라우저에서만 열리며 업로드되지 않습니다.":[`The file opens in this browser only. It is not uploaded.`,`ファイルはこのブラウザ内だけで開き、アップロードされません。`],언어:[`Language`,`言語`],"3D 캐릭터 지도":[`3D Character Map`,`3Dキャラクターマップ`],"3차원 캐릭터 지도":[`3D character map`,`3Dキャラクターマップ`],"캐릭터 지도":[`Character map`,`キャラクターマップ`],"캐릭터 또는 작품 검색":[`Search characters or titles`,`キャラクター・作品を検索`],"검색 결과 없음":[`No results`,`検索結果なし`],"데이터 정보":[`About the data`,`データについて`],"지도 데이터":[`Map data`,`マップデータ`],"작품별 분산 순위":[`Cast variance ranking`,`作品別の分散ランキング`],"좌표 불러오는 중…":[`Loading coordinates…`,`座標を読み込み中…`],"지도를 불러오지 못했습니다.":[`Could not load the map.`,`マップを読み込めませんでした。`],"색상 기준":[`Color by`,`色分け`],머리색:[`Hair color`,`髪色`],성별:[`Gender`,`性別`],"출연 작품 수":[`Title count`,`出演作品数`],배역:[`Role`,`役割`],범례:[`Legend`,`凡例`],확대:[`Zoom in`,`拡大`],축소:[`Zoom out`,`縮小`],"시점 초기화":[`Reset view`,`視点をリセット`],"자동 회전":[`Auto-rotate`,`自動回転`],"캐릭터 정보":[`Character details`,`キャラクター情報`],닫기:[`Close`,`閉じる`],"캐릭터 정보 닫기":[`Close character details`,`キャラクター情報を閉じる`],"순위 닫기":[`Close ranking`,`ランキングを閉じる`],"작품 중심까지의 평균 제곱 거리 · 전체 배역 기준":[`Mean squared distance to the cast center · All roles`,`作品の重心からの平均二乗距離 · 全配役`],"분산 공간":[`Coordinate space`,`座標空間`],"원본 32D":[`Original 32D`,`元の32次元`],"지도 3D":[`Map 3D`,`マップ3次元`],"최소 좌표 인원":[`Minimum mapped cast`,`最小マップ人数`],"{n}명 이상":[`{n}+ mapped`,`{n}人以上`],순위:[`Rank`,`順位`],작품:[`Title`,`作品`],"좌표 보유 인원 / 등록 인원":[`Mapped / registered characters`,`座標あり / 登録人数`],"좌표/등록":[`Mapped / All`,`座標/登録`],"분산 ↓":[`Variance ↓`,`分散 ↓`],"이전 페이지":[`Previous page`,`前のページ`],"다음 페이지":[`Next page`,`次のページ`],전체:[`All`,`すべて`],검정:[`Black`,`黒`],갈색:[`Brown`,`茶`],금색:[`Gold`,`金`],노랑:[`Yellow`,`黄`],주황:[`Orange`,`オレンジ`],빨강:[`Red`,`赤`],분홍:[`Pink`,`ピンク`],보라:[`Purple`,`紫`],파랑:[`Blue`,`青`],초록:[`Green`,`緑`],흰색:[`White`,`白`],은색:[`Silver`,`銀`],회색:[`Gray`,`グレー`],미확인:[`Unknown`,`不明`],주연:[`Main`,`主役`],조연:[`Supporting`,`脇役`],카메오:[`Cameo`,`ゲスト`],남성:[`Male`,`男性`],여성:[`Female`,`女性`],기타:[`Other`,`その他`],"1편":[`1 title`,`1作品`],"2~3편":[`2–3 titles`,`2～3作品`],"4~9편":[`4–9 titles`,`4～9作品`],"10편 이상":[`10+ titles`,`10作品以上`],나이:[`Age`,`年齢`],생일:[`Birthday`,`誕生日`],혈액형:[`Blood type`,`血液型`],키:[`Height`,`身長`],체중:[`Weight`,`体重`],"눈 색":[`Eye color`,`瞳の色`],"머리 모양":[`Hairstyle`,`髪型`],직업:[`Occupation`,`職業`],소속:[`Affiliation`,`所属`],학교:[`School`,`学校`],출신:[`Origin`,`出身`],종족:[`Species`,`種族`],신분:[`Identity`,`身分`],성격:[`Personality`,`性格`],가족:[`Family`,`家族`],캐릭터:[`characters`,`人`],"작품 수":[`titles`,`作品`],좌표:[`Mapped`,`座標あり`],프로필:[`profile`,`プロフィール`],추정:[`estimated`,`推定`],"함께 출연 {n}명":[`Co-stars: {n}`,`共演者 {n}人`],"외 {n}편":[`+{n} more`,`ほか{n}作品`],"출연작 {n}편":[`Credits: {n}`,`出演作品 {n}件`],"사진 없음":[`No photo`,`写真なし`],"프로필 사진":[`profile photo`,`プロフィール画像`],"작품 · {n}명":[`Title · Cast: {n}`,`作品 · {n}人`],"{n}편":[`{n} titles`,`{n}作品`],"머리색은 프로필 명시 {a}명, 설명에서 추출한 후보 {b}명입니다. 후보는 오탐이 있을 수 있습니다. 미확인 {c}명은 작은 회색 점입니다.":[`Hair color is listed for {a} characters and estimated from descriptions for {b}. Estimates may be incorrect. Small gray dots indicate {c} unknowns.`,`髪色はプロフィールに記載があるものが{a}人、説明文からの推定が{b}人です。推定には誤りがあり得ます。不明な{c}人は小さな灰色の点です。`],좌표계:[`Projection`,`座標系`],"32차원 설명 벡터를 PCA는 전체 분산, UMAP은 가까운 이웃 중심으로 표시합니다. 두 지도의 거리와 분산 수치는 직접 비교할 수 없습니다.":[`PCA emphasizes overall variance in 32D description vectors, while UMAP emphasizes local neighborhoods. Distances and variances are not comparable across maps.`,`32次元の説明ベクトルをPCAは全体の分散、UMAPは近傍関係を重視して表示します。両マップの距離や分散の数値は直接比較できません。`],"선은 지도에 있는 캐릭터 중 한 작품 이상에 함께 등록된 상대를 나타냅니다. 캐릭터 간 친밀도나 실제 대화를 의미하지 않습니다.":[`Lines connect characters listed in at least one shared title. They do not indicate closeness or dialogue.`,`線は同じ作品に登録されたキャラクター同士を結びます。親密さや実際の会話を示すものではありません。`]},c6=document.querySelector(`#language`),l6=[`en`,`ja`,`ko`],u6=`ko`;try{u6=localStorage.getItem(`anispace.language`)||u6}catch{}l6.includes(u6)||(u6=`ko`);var d6=e=>e.toLocaleString(u6),f6=(e,t)=>o6[e]?.[u6]||t,p6=e=>f6(e[8],e[0]||e[1]),m6=e=>[e[0],e[1],...Object.values(o6[e[8]]||{})];function Q(e,t={}){return(s6[e]?.[l6.indexOf(u6)]??e).replace(/\{(\w+)\}/g,(e,n)=>t[n])}for(var h6=[],g6=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);g6.nextNode();){let e=g6.currentNode,t=e.data.trim();Object.hasOwn(s6,t)&&h6.push(()=>{e.data=Q(t)})}for(let e of document.querySelectorAll(`[aria-label],[title],[placeholder]`))for(let t of[`aria-label`,`title`,`placeholder`]){let n=e.getAttribute(t);n&&h6.push(()=>e.setAttribute(t,Q(n)))}function _6(){c6.value=u6,document.documentElement.lang=u6,document.title=`AniSpace | ${Q(`3D 캐릭터 지도`)}`,h6.forEach(e=>e());for(let e of document.querySelectorAll(`#minimum option`))e.textContent=Q(`{n}명 이상`,{n:e.value});window.dispatchEvent(new Event(`languagechange`))}c6.onchange=()=>{u6=c6.value;try{localStorage.setItem(`anispace.language`,u6)}catch{}_6()},_6();function eb(e,t){let n=document.querySelector(`#ranking`),r=document.querySelector(`#rank-list`),i=document.querySelector(`#space`),a=document.querySelector(`#minimum`),o=document.querySelector(`#prev`),s=document.querySelector(`#next`),c=0,l=[];function u(){let e=c*40;r.replaceChildren(...l.slice(e,e+40).map((r,a)=>{let o=document.createElement(`button`);o.className=`rank-row`,o.title=p6(r);for(let t of[e+a+1,o.title,`${r[2].length}/${r[7]}`,r[i.value].toFixed(5)]){let e=document.createElement(`span`);e.textContent=t,o.append(e)}return o.onclick=()=>{n.close(),t(r,i.value)},o})),r.scrollTop=0,o.disabled=c===0,s.disabled=e+40>=l.length,document.querySelector(`#page`).textContent=`${c+1} / ${Math.ceil(l.length/40)} · ${Q(`{n}편`,{n:d6(l.length)})}`}function d(){c=0,l=e.filter(e=>e[2].length>=Number(a.value)),l.sort((e,t)=>t[i.value]-e[i.value]||t[2].length-e[2].length||e[8]-t[8]),u()}o.onclick=()=>{c--,u()},s.onclick=()=>{c++,u()},i.onchange=a.onchange=d,window.addEventListener(`languagechange`,()=>{n.open&&u()}),document.querySelector(`#close-rank`).onclick=()=>n.close();let f=document.querySelector(`#open-rank`);f.disabled=!1,f.onclick=()=>{l.length?u():d(),n.showModal()}}var tb=e=>f6(e.id,e.name||e.name_cn||`#${e.id}`);async function nb(e,t){let n=await fetch(`https://api.bgm.tv/v0/${e}`,{...t,credentials:`omit`,cache:`no-store`,referrerPolicy:`no-referrer`});if(!n.ok)throw Error(`Bangumi HTTP ${n.status}`);return n.json()}function rb(e,t){let n=document.createElement(`a`);return n.href=`https://bgm.tv/${e}/${t.id}`,n.target=`_blank`,n.rel=`noreferrer`,n.textContent=t.name||t.name_cn||`#${t.id}`,n}function ib(){let e=document.querySelector(`#catalog`),t=e.querySelector(`form`),n=t.querySelector(`input`),r=e.querySelector(`#titles`),i=e.querySelector(`#cast`),a=e.querySelector(`#cast-title`),o=e.querySelector(`#catalog-status`);document.body.classList.add(`catalog`),e.hidden=!1,e.prepend(document.querySelector(`#switch`));let s=``,c=[],l=null;function u(){document.title=`AniSpace | ${Q(`작품 검색`)}`,o.textContent=s?Q(s):``,c.forEach((e,t)=>{r.children[t].textContent=tb(e)}),l&&(a.firstElementChild.textContent=tb(l))}window.addEventListener(`languagechange`,u),u();async function d(t){if(e.ariaBusy!==`true`){e.ariaBusy=`true`,s=`불러오는 중…`,l=null,u(),i.replaceChildren(),a.replaceChildren();try{s=await t()}catch(e){console.error(e),s=`Bangumi 조회에 실패했습니다. 잠시 후 다시 시도하세요.`}finally{e.ariaBusy=`false`,u()}}}function f(e){return d(async()=>{let t=await nb(`subjects/${e.id}/characters`);return l=e,a.append(rb(`subject`,e)),i.replaceChildren(...t.map(e=>{let t=rb(`character`,e),n=document.createElement(`small`);return n.textContent=e.relation,t.append(n),t})),a.scrollIntoView({block:`nearest`}),t.length?``:`등록된 캐릭터가 없습니다.`})}t.onsubmit=e=>{e.preventDefault();let t=n.value.trim();if(!t)return n.focus();d(async()=>{c=[],r.replaceChildren();let{data:e}=await nb(`search/subjects?limit=10`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({keyword:t,filter:{type:[2],nsfw:!1}})});for(let t of e){let e=document.createElement(`button`);e.onclick=()=>f(t),r.append(e)}return c=e,e.length?``:`검색 결과 없음`})}}var ab={type:`change`},ob={type:`start`},sb={type:`end`},cb=new iu,lb=new hl,ub=Math.cos(70*fr.DEG2RAD),db=new K,fb=2*Math.PI,pb={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},mb=1e-6,hb=class extends tg{constructor(n,r=null){super(n,r),this.state=pb.NONE,this.target=new K,this.cursor=new K,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:e.ROTATE,MIDDLE:e.DOLLY,RIGHT:e.PAN},this.touches={ONE:t.ROTATE,TWO:t.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new K,this._lastQuaternion=new pr,this._lastTargetPosition=new K,this._quat=new pr().setFromUnitVectors(n.up,new K(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new eg,this._sphericalDelta=new eg,this._scale=1,this._panOffset=new K,this._rotateStart=new G,this._rotateEnd=new G,this._rotateDelta=new G,this._panStart=new G,this._panEnd=new G,this._panDelta=new G,this._dollyStart=new G,this._dollyEnd=new G,this._dollyDelta=new G,this._dollyDirection=new K,this._mouse=new G,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=_b.bind(this),this._onPointerDown=gb.bind(this),this._onPointerUp=e8.bind(this),this._onContextMenu=s8.bind(this),this._onMouseWheel=r8.bind(this),this._onKeyDown=i8.bind(this),this._onTouchStart=a8.bind(this),this._onTouchMove=o8.bind(this),this._onMouseDown=t8.bind(this),this._onMouseMove=n8.bind(this),this._interceptControlDown=c8.bind(this),this._interceptControlUp=l8.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=pb.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ab),this.update(),this.state=pb.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;db.copy(t).sub(this.target),db.applyQuaternion(this._quat),this._spherical.setFromVector3(db),this.autoRotate&&this.state===pb.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=fb:n>Math.PI&&(n-=fb),r<-Math.PI?r+=fb:r>Math.PI&&(r-=fb),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(db.setFromSpherical(this._spherical),db.applyQuaternion(this._quatInverse),t.copy(this.target).add(db),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=db.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new K(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new K(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=db.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(cb.origin.copy(this.object.position),cb.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(cb.direction))<ub?this.object.lookAt(this.target):(lb.setFromNormalAndCoplanarPoint(this.object.up,this.target),cb.intersectPlane(lb,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>mb||8*(1-this._lastQuaternion.dot(this.object.quaternion))>mb||this._lastTargetPosition.distanceToSquared(this.target)>mb?(this.dispatchEvent(ab),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?fb/60/60*this.autoRotateSpeed:fb/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){db.setFromMatrixColumn(t,0),db.multiplyScalar(-e),this._panOffset.add(db)}_panUp(e,t){this.screenSpacePanning===!0?db.setFromMatrixColumn(t,1):(db.setFromMatrixColumn(t,0),db.crossVectors(this.object.up,db)),db.multiplyScalar(e),this._panOffset.add(db)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;db.copy(r).sub(this.target);let i=db.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(fb*this._rotateDelta.x/t.clientHeight),this._rotateUp(fb*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(fb*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-fb*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(fb*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-fb*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(fb*this._rotateDelta.x/t.clientHeight),this._rotateUp(fb*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new G,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function gb(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function _b(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function e8(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(sb),this.state=pb.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function t8(t){let n;switch(t.button){case 0:n=this.mouseButtons.LEFT;break;case 1:n=this.mouseButtons.MIDDLE;break;case 2:n=this.mouseButtons.RIGHT;break;default:n=-1}switch(n){case e.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=pb.DOLLY;break;case e.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=pb.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=pb.ROTATE}break;case e.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=pb.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=pb.PAN}break;default:this.state=pb.NONE}this.state!==pb.NONE&&this.dispatchEvent(ob)}function n8(e){switch(this.state){case pb.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case pb.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case pb.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function r8(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===pb.NONE&&(e.preventDefault(),this.dispatchEvent(ob),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(sb))}function i8(e){this.enabled!==!1&&this._handleKeyDown(e)}function a8(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case t.ROTATE:if(this.enableRotate===!1){this.state=pb.NONE;break}this._handleTouchStartRotate(e),this.state=pb.TOUCH_ROTATE;break;case t.PAN:if(this.enablePan===!1){this.state=pb.NONE;break}this._handleTouchStartPan(e),this.state=pb.TOUCH_PAN;break;default:this.state=pb.NONE}break;case 2:switch(this.touches.TWO){case t.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=pb.TOUCH_DOLLY_PAN;break;case t.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=pb.TOUCH_DOLLY_ROTATE;break;default:this.state=pb.NONE}break;default:this.state=pb.NONE}this.state!==pb.NONE&&this.dispatchEvent(ob)}function o8(e){switch(this._trackPointer(e),this.state){case pb.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case pb.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case pb.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case pb.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=pb.NONE}}function s8(e){this.enabled!==!1&&e.preventDefault()}function c8(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function l8(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var u8={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},d8=([e,t,n])=>{let r=document.createElementNS(`http://www.w3.org/2000/svg`,e);return Object.keys(t).forEach(e=>{r.setAttribute(e,String(t[e]))}),n?.length&&n.forEach(e=>{let t=d8(e);r.appendChild(t)}),r},f8=(e,t={})=>d8([`svg`,{...u8,...t},e]),p8=(...e)=>{let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)},m8=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},h8=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},g8=e=>{let t=h8(e);return t.charAt(0).toUpperCase()+t.slice(1)},_8=e=>Array.from(e.attributes).reduce((e,t)=>(e[t.name]=t.value,e),{}),ex=e=>typeof e==`string`?e.split(` `).filter(Boolean):!e||!e.class?[]:e.class&&typeof e.class==`string`?e.class.split(` `).filter(Boolean):e.class&&Array.isArray(e.class)?e.class.filter(Boolean):[],tx=(e,{nameAttr:t,icons:n,attrs:r})=>{let i=e.getAttribute(t);if(i==null)return;let a=n[g8(i)];if(!a)return console.warn(`${e.outerHTML} icon name was not found in the provided icons object.`);let o=_8(e),s=m8(o)||m8(r)?{}:{"aria-hidden":`true`},c={...u8,"data-lucide":i,...s,...r,...o},l=ex(o),u=ex(r),d=p8(`lucide`,`lucide-${i}`,...l,...u);d&&Object.assign(c,{class:d});let f=f8(a,c);return e.parentNode?.replaceChild(f,e)},nx=[[`path`,{d:`M7 7h10v10`}],[`path`,{d:`M7 17 17 7`}]],rx=[[`path`,{d:`m6 9 6 6 6-6`}]],ix=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 16v-4`}],[`path`,{d:`M12 8h.01`}]],ax=[[`path`,{d:`M5 12h14`}]],ox=[[`path`,{d:`M20.341 6.484A10 10 0 0 1 10.266 21.85`}],[`path`,{d:`M3.659 17.516A10 10 0 0 1 13.74 2.152`}],[`circle`,{cx:`12`,cy:`12`,r:`3`}],[`circle`,{cx:`19`,cy:`5`,r:`2`}],[`circle`,{cx:`5`,cy:`19`,r:`2`}]],sx=[[`path`,{d:`M5 12h14`}],[`path`,{d:`M12 5v14`}]],cx=[[`path`,{d:`m15.194 13.707 3.814 1.86-1.86 3.814`}],[`path`,{d:`M16.472 7.528A5 10 0 1 0 13 21.798`}],[`path`,{d:`M21.798 11A10 5 0 1 0 19 15.57`}]],lx=[[`path`,{d:`M3 7V5a2 2 0 0 1 2-2h2`}],[`path`,{d:`M17 3h2a2 2 0 0 1 2 2v2`}],[`path`,{d:`M21 17v2a2 2 0 0 1-2 2h-2`}],[`path`,{d:`M7 21H5a2 2 0 0 1-2-2v-2`}]],ux=[[`path`,{d:`m21 21-4.34-4.34`}],[`circle`,{cx:`11`,cy:`11`,r:`8`}]],dx=[[`path`,{d:`M18 6 6 18`}],[`path`,{d:`m6 6 12 12`}]],fx=({icons:e={},nameAttr:t=`data-lucide`,attrs:n={},root:r=document,inTemplates:i}={})=>{if(!Object.values(e).length)throw Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(r===void 0)throw Error("`createIcons()` only works in a browser environment.");if(Array.from(r.querySelectorAll(`[${t}]`)).forEach(r=>tx(r,{nameAttr:t,icons:e,attrs:n})),i&&Array.from(r.querySelectorAll(`template`)).forEach(r=>fx({icons:e,nameAttr:t,attrs:n,root:r.content,inTemplates:i})),t===`data-lucide`){let t=r.querySelectorAll(`[icon-name]`);t.length>0&&(console.warn(`[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide`),Array.from(t).forEach(t=>tx(t,{nameAttr:`icon-name`,icons:e,attrs:n})))}};fx({icons:{Orbit:ox,Search:ux,Info:ix,ChevronDown:rx,Plus:sx,Minus:ax,Scan:lx,Rotate3d:cx,X:dx,ArrowUpRight:nx}});var px=document.querySelector(`#profile`),mx={gender:`성별`,age:`나이`,birthday:`생일`,blood_type:`혈액형`,height:`키`,weight:`체중`,hair_color:`머리색`,eye_color:`눈 색`,hair_style:`머리 모양`,occupation:`직업`,affiliation:`소속`,school:`학교`,origin:`출신`,species:`종족`,identity:`신분`,personality:`성격`,family:`가족`},hx={main:`주연`,support:`조연`,guest:`카메오`},$=e=>document.querySelector(e),gx={black:[`검정`,`#16191e`],brown:[`갈색`,`#bd8151`],gold:[`금색`,`#ffca51`],yellow:[`노랑`,`#fff667`],orange:[`주황`,`#ff893d`],red:[`빨강`,`#ff505b`],pink:[`분홍`,`#ff89cc`],purple:[`보라`,`#bf85ff`],blue:[`파랑`,`#549dff`],green:[`초록`,`#59e598`],white:[`흰색`,`#ffffff`],silver:[`은색`,`#cfdeee`],gray:[`회색`,`#91969e`],unknown:[`미확인`,`#8d9ba7`]},_x=$(`#map`),e5=$(`#tip`),t5=$(`input`),n5=$(`#results`);$(`#info`).onclick=()=>$(`dialog`).showModal(),$(`dialog button`).onclick=()=>$(`dialog`).close();function r5(e){$(`#legend`).hidden=e,$(`#toggle`).setAttribute(`aria-expanded`,String(!e))}$(`#toggle`).onclick=()=>r5(!$(`#legend`).hidden),r5(innerWidth<700||innerHeight<670);var i5=new URLSearchParams(location.search),a5=i5.has(`local`),o5=!a5&&!i5.has(`search`);async function s5(e){let t=new Uint8Array(await e.slice(0,1).arrayBuffer())[0]===31?e.stream().pipeThrough(new DecompressionStream(`gzip`)):e.stream();return new Response(t).json()}function c5([e,t,n],r=t.map(e=>e[2])){if(!e.length||!o5&&!t.length||n.length!==e.length)throw Error(`Invalid map`);let i=$(`#projection`),a=e.map(()=>[]);r.forEach((e,t)=>e.forEach(e=>a[e].push(t)));let o=new Map;if(o5)try{for(let e of Object.keys(localStorage)){if(!e.startsWith(`anispace.photo.`))continue;let t=localStorage.getItem(e);/^#[0-9a-f]{6}$/.test(t)&&o.set(Number(e.split(`.`)[2]),t)}}catch(e){console.warn(`Cannot read portrait colors`,e)}let s={all:e.length},c=[],l=[],u=[];for(let t of e){let e=t[5]||`unknown`;s[e]=(s[e]||0)+1,c.push(...t.slice(2,5).map(e=>e/1e5));let n=o.get(t[0]),r=new Y(n||gx[e][1]);l.push(...r.toArray()),u.push(n?1:e===`unknown`?0:e===`black`?2:1)}let d=e.filter(e=>e[6]).length;function f(){o5?($(`#counts`).textContent=`${d6(e.length)} ${Q(`캐릭터`)}`,$(`#sources`).textContent=Q(`머리색으로 시작하며 미확인은 회색입니다. 점을 선택하면 Bangumi에 ID를 보내 사진 평균색을 이 브라우저에 저장하고 공동 출연진을 강조합니다.`)):($(`#counts`).innerHTML=`<b>${d6(e.length)}</b> ${Q(`캐릭터`)} <b>${d6(t.length)}</b> ${Q(`작품 수`)}`,$(`#sources`).textContent=Q(`머리색은 프로필 명시 {a}명, 설명에서 추출한 후보 {b}명입니다. 후보는 오탐이 있을 수 있습니다. 미확인 {c}명은 작은 회색 점입니다.`,{a:d6(d),b:d6(e.length-s.unknown-d),c:d6(s.unknown)}))}f();let p=new a6({alpha:!0,antialias:!0}),m=p.domElement;_x.append(m);let h=new _o,g=new rh(42,1,.005,50),_=new hb(g,m);_.autoRotateSpeed=.65,_.minDistance=.015,_.maxDistance=9,_.zoomToCursor=!0;let v=new dl,y=(e,t,n)=>v.setAttribute(e,new _c(t,n));y(`position`,c,3),y(`tint`,l,3),y(`kind`,u,1),y(`visiblePoint`,new Float32Array(e.length).fill(1),1);let b={pixel:{value:1},fade:{value:1},zoom:{value:1},isolated:{value:0}},x=new uf(v,new cp({uniforms:b,transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 tint; attribute float kind,visiblePoint;
      uniform float pixel,zoom,isolated; varying vec3 rgb; varying float type,opacity;
      void main(){
        vec4 pos=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*pos;
        float scale=clamp(zoom/-pos.z,.55,2.6);
        gl_PointSize=pixel*(kind==0.?mix(2.25,8.,isolated):mix(7.5,10.,isolated))*scale;
        type=kind; rgb=tint; opacity=visiblePoint*(kind==0.?clamp(scale*.55+isolated,.14,.9):1.);
      }`,fragmentShader:`uniform float fade; varying vec3 rgb; varying float type,opacity;
      void main(){
        float radius=length(gl_PointCoord-.5)*2.;
        if(radius>1.||opacity==0.) discard;
        vec3 color=type==2.?mix(rgb,vec3(.72),smoothstep(.58,.8,radius)):rgb;
        gl_FragColor=vec4(color,opacity*fade*(1.-smoothstep(.72,1.,radius)));
        #include <colorspace_fragment>
      }`}));h.add(x);let S=new rf(new dl,new ld({color:7602127,transparent:!0,opacity:.64,depthTest:!1})),C=new uf(new dl,new af({size:6,sizeAttenuation:!1,color:9568218,depthTest:!1,transparent:!0}));S.renderOrder=1,C.renderOrder=2,h.add(S,C);let w=e=>new K().fromArray(c,e*3),T=-1,E=!1,D=!1,O,k=!0,A=`all`,j=v.attributes.visiblePoint,ee;function M(){ee?.abort(),E=!1,px.hidden=!0,$(`#portrait`).replaceChildren(),T=-1,S.visible=C.visible=!1,b.fade.value=1,e5.hidden=!0,m.style.cursor=`grab`,k=!0}function N(e){let t=new Set(re?re[2]:a[e].flatMap(e=>r[e]));t.delete(e);let n=w(e),i=[...t].map(w);return S.geometry.dispose(),C.geometry.dispose(),S.geometry=new dl().setFromPoints(i.flatMap(e=>[n,e])),C.geometry=new dl().setFromPoints([n,...i]),C.visible=!0,S.visible=i.length>0,b.fade.value=.28,k=!0,t.size}function te(n){if(n===T||(M(),n<0))return;if(T=n,o5){$(`#tip b`).textContent=`#${e[n][0]}`,e5.hidden=!1,m.style.cursor=`pointer`,k=!0;return}let r=e[n],i=a[n],o=N(n);m.style.cursor=`pointer`,e5.hidden=!1,$(`#tip b`).textContent=r[1],$(`#tip p`).textContent=re?p6(re):i.slice(0,3).map(e=>p6(t[e])).join(` · `)+(i.length>3?` `+Q(`외 {n}편`,{n:i.length-3}):``);let s=Q(gx[r[5]||`unknown`][0])+(r[5]?` (${Q(r[6]?`프로필`:`추정`)})`:``);$(`#tip small`).textContent=`${Q(`머리색`)}: ${s}  ·  ${Q(`함께 출연 {n}명`,{n:d6(o)})}`}async function P(t){let n=e[t][0];$(`#profile h3`).textContent=Q(`함께 출연 {n}명`,{n:d6(N(t))}),ee?.abort(),ee=new AbortController;let{signal:r}=ee,i=$(`#portrait`),a=$(`#co-stars`),o=$(`#profile dl`);o.replaceChildren(),i.replaceChildren(),$(`#character-name`).textContent=`#${n}`,$(`#profile .identity a`).href=`https://bgm.tv/character/${n}`,$(`#credit`).hidden=!1,a.textContent=Q(`불러오는 중…`),px.hidden=!1,$(`.profile-body`).scrollTop=0;try{let e=await nb(`characters/${n}`,{signal:r});if(r.aborted)return;if(e.id!==n||e.locked||e.nsfw){a.textContent=Q(`공개 프로필 없음`),i.textContent=Q(`사진 없음`);return}$(`#character-name`).textContent=e.name||`#${n}`,a.textContent=`#${n}`;for(let{key:t,value:n}of e.infobox||[]){if(typeof n!=`string`||!n)continue;let e=document.createElement(`dt`),r=document.createElement(`dd`);e.textContent=t,r.textContent=n,o.append(e,r)}if(!e.images?.medium){i.textContent=Q(`사진 없음`);return}ne(e.images.medium,e.name,t)}catch(e){if(r.aborted)return;console.error(e),a.textContent=Q(`Bangumi 조회에 실패했습니다. 잠시 후 다시 시도하세요.`),i.textContent=Q(`사진 없음`)}}function ne(t,n,r){let i=$(`#portrait`),a=new Image;a.alt=`${n} ${Q(`프로필 사진`)}`,a.referrerPolicy=`no-referrer`,o5&&(a.crossOrigin=`anonymous`,a.onload=()=>{if(!i.contains(a))return;let t=document.createElement(`canvas`);t.width=a.naturalWidth,t.height=a.naturalHeight;let n=t.getContext(`2d`);n.drawImage(a,0,0);let{data:o}=n.getImageData(0,0,t.width,t.height),s=0,c=0,l=0,d=0;for(let e=0;e<o.length;e+=4){let t=o[e+3];s+=o[e]*t,c+=o[e+1]*t,l+=o[e+2]*t,d+=t}if(!d)return;let f=new Y().setRGB(s/d/255,c/d/255,l/d/255,en);v.attributes.tint.setXYZ(r,f.r,f.g,f.b),v.attributes.tint.needsUpdate=!0,u[r]=1,v.attributes.kind.setX(r,1),v.attributes.kind.needsUpdate=!0;let p=e[r][0],m=`#${f.getHexString()}`;$(`#co-stars`).textContent=`#${p} · ${m}`;try{localStorage.setItem(`anispace.photo.${p}`,m)}catch(e){console.warn(`Cannot save portrait color`,e)}k=!0}),a.onerror=()=>{i.contains(a)&&(i.textContent=Q(`사진 없음`))},i.replaceChildren(a),a.src=t}function F(n){if(ge=null,te(n),n<0)return;if(E=!0,e5.hidden=!0,innerWidth<700&&r5(!0),o5)return P(n);let[r,i,,,,o,s,c]=e[n],l=a[n].map(e=>{let r=t[e],[,,i,a,o]=r,s=hx[a[i.indexOf(n)]];return{title:p6(r),year:o,role:s&&Q(s)}}).sort((e,t)=>(t.year||0)-(e.year||0)),u=new Set(a[n].flatMap(e=>t[e][2]));$(`#character-name`).textContent=i||`#${r}`,$(`#co-stars`).textContent=Q(`함께 출연 {n}명`,{n:d6(u.size-1)}),$(`#profile a`).href=`https://bgm.tv/character/${r}`;let d=$(`#portrait`);d.hidden=!0;let f=$(`#profile dl`);f.replaceChildren();for(let[e,t]of Object.entries(mx)){let n=c[e]?.join(` · `);if(e===`gender`&&(n={男:Q(`남성`),女:Q(`여성`)}[n]||n),e===`hair_color`&&o&&(n=Q(gx[o][0])+(s?``:` (${Q(`추정`)})`)),!n)continue;let r=document.createElement(`dt`),i=document.createElement(`dd`);r.textContent=Q(t),i.textContent=n,f.append(r,i)}$(`#profile h3`).textContent=Q(`출연작 {n}편`,{n:l.length}),$(`#profile ul`).replaceChildren(...l.map(({title:e,year:t,role:n})=>{let r=document.createElement(`li`),i=document.createElement(`small`);return r.textContent=e,i.textContent=[t,n].filter(Boolean).join(` · `),r.append(i),r})),px.hidden=!1,$(`.profile-body`).scrollTop=0}$(`#profile button`).onclick=M;let re=null,ie=!1,ae=[],I=$(`#color-mode`),oe={hair:gx,gender:{male:[`남성`,`#47c7ef`],female:[`여성`,`#fc9477`],other:[`기타`,`#c0a1ff`],unknown:gx.unknown},credits:{one:[`1편`,`#66aaff`],few:[`2~3편`,`#50e6c6`],several:[`4~9편`,`#ffca51`],many:[`10편 이상`,`#fc6b93`]},role:{main:[`주연`,`#ffca51`],support:[`조연`,`#50e6c6`],guest:[`카메오`,`#b38eff`],unknown:gx.unknown}},L=[];for(let e of t)e[2].forEach((t,n)=>{let r=e[3][n];r&&(!L[t]||r===`main`||L[t]===`guest`)&&(L[t]=r)});function se(t){M(),A=t,e.forEach((e,n)=>j.array[n]=Number(ae[n]!==null&&(t===`all`||ae[n]===t))),j.needsUpdate=!0;for(let e of $(`#legend`).children)e.setAttribute(`aria-pressed`,String(e.dataset.key===t))}function ce(){if(o5){M();return}let t=oe[I.value],n=re&&new Map(re[2].map((e,t)=>[e,re[3][t]])),r={all:n?n.size:e.length},i=Object.fromEntries(Object.entries(t).map(([e,t])=>[e,new Y(t[1])]));e.forEach((e,t)=>{if(ae[t]=null,n&&!n.has(t))return;let o=e[5]||`unknown`;if(I.value===`gender`){let t=e[7].gender?.join(``);o=t?t===`男`?`male`:t===`女`?`female`:`other`:`unknown`}else if(I.value===`credits`){let e=a[t].length;o=e===1?`one`:e<=3?`few`:e<=9?`several`:`many`}else I.value===`role`&&(o=(n?n.get(t):L[t])||`unknown`);r[o]=(r[o]||0)+1,ae[t]=o,i[o].toArray(v.attributes.tint.array,t*3),u[t]=o===`unknown`?0:o===`black`?2:1}),v.attributes.kind.array.set(u),v.attributes.kind.needsUpdate=v.attributes.tint.needsUpdate=!0,$(`#legend`).replaceChildren();for(let[e,[n,i]]of Object.entries({all:[`전체`,`#79f8d1`],...t})){let t=document.createElement(`button`);t.dataset.key=e,t.dataset.label=n,t.innerHTML=`<i style="background:${i}"></i>${Q(n)}<span>${d6(r[e]||0)}</span>`,t.onclick=()=>{se(A===e?`all`:e),innerWidth<700&&r5(!0)},$(`#legend`).append(t)}se(`all`)}I.onchange=()=>{ce(),r5(!1)};function le(e){de(e),innerWidth<700&&r5(!0)}o5||eb(t,(e,t)=>{if(t===`6`||t===`9`){let e=t===`9`?`umap`:`pca`;i.value!==e&&(i.value=e,ue())}le(e)});function ue(){let t=E?T:-1;ge=null,(!o5||t<0)&&M();let r=i.value===`umap`;e.forEach((e,t)=>{let i=r?n[t]:e;for(let e=0;e<3;e++)c[t*3+e]=i[e+(r?0:2)]/1e5}),v.attributes.position.array.set(c),v.attributes.position.needsUpdate=!0,v.computeBoundingSphere(),nt(),fe(),t>=0&&(o5?N(t):F(t))}i.onchange=ue,i.disabled=!1;function de(e=null){_.autoRotate=!1,$(`#spin`).setAttribute(`aria-pressed`,`false`),re=e,b.isolated.value=+!!e,ie=!!e,t5.value=e?p6(e):``,nt(),n5.hidden=!0,ce(),fe()}function fe(){i.value===`umap`?_.target.set(0,0,0):_.target.set(.08,.16,0);let e=Math.max(2.22,2.08/g.aspect);b.zoom.value=e*(innerWidth<700?.78:1),g.position.copy(_.target).addScaledVector(new K(.34,.51,1).normalize(),e),_.update()}function pe(){let e=_x.clientWidth,t=_x.clientHeight;b.pixel.value=Math.min(devicePixelRatio,2),p.setPixelRatio(b.pixel.value),p.setSize(e,t),g.aspect=e/t,g.updateProjectionMatrix(),de()}window.addEventListener(`resize`,pe),_.addEventListener(`change`,()=>{k=!0}),pe(),$(`#reset`).onclick=()=>de();function me(e){g.position.sub(_.target).multiplyScalar(e).add(_.target),_.update()}$(`#plus`).onclick=()=>me(.73),$(`#minus`).onclick=()=>me(1/.73),$(`#spin`).onclick=()=>{_.autoRotate=!_.autoRotate,$(`#spin`).setAttribute(`aria-pressed`,String(_.autoRotate))};function he(t){let n=m.getBoundingClientRect(),r=t.clientX-n.left,i=t.clientY-n.top,a=new K,o=new gi().multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),s=1/0,l=-1;for(let d=0;d<e.length;d++){if(!j.array[d]||(a.fromArray(c,d*3).applyMatrix4(o),Math.abs(a.z)>1))continue;let e=(a.x+1)*n.width/2-r,f=(1-a.y)*n.height/2-i,p=e*e+f*f,m=t.pointerType===`touch`?15:re?7:u[d]?5:3,h=p/(u[d]?5:1);p<m*m&&h<s&&(s=h,l=d)}return l}let ge;m.addEventListener(`pointermove`,e=>{!D&&!E&&e.pointerType!==`touch`&&(ge=e)}),m.addEventListener(`pointerleave`,()=>{ge=null,E||M()}),m.addEventListener(`pointerdown`,e=>{ge=null,D=!0,O=[e.clientX,e.clientY],n5.hidden=!0,E||M()}),m.addEventListener(`pointercancel`,()=>{D=!1}),m.addEventListener(`pointerup`,e=>{if(D=!1,!O||Math.hypot(e.clientX-O[0],e.clientY-O[1])>5)return;let t=he(e);E&&t===T?M():F(t)});let _e=e=>e.normalize(`NFKC`).toLowerCase().replace(/\s/g,``),et=e.map(e=>_e(e[1]||``)),tt=t.map(e=>_e(m6(e).join(`\0`)));t5.disabled=o5,t5.oninput=()=>{ie=!1;let n=_e(t5.value);if(n5.replaceChildren(),n5.hidden=!n,!n)de();else{for(let[r,i]of[[et,!1],[tt,!0]]){let o=0;for(let s=0;s<r.length&&o<5;s++){if(!r[s].includes(n))continue;o++;let c=document.createElement(`button`),l=document.createElement(`small`);c.textContent=i?p6(t[s]):e[s][1],l.textContent=i?Q(`작품 · {n}명`,{n:t[s][2].length}):p6(t[a[s][0]]),c.append(l),c.onclick=()=>{if(i)le(t[s]);else{de(),t5.value=e[s][1];let t=g.position.clone().sub(_.target);_.target.copy(w(s)),g.position.copy(_.target).addScaledVector(t,.7),_.update(),F(s)}},n5.append(c)}}n5.childElementCount||(n5.textContent=Q(`검색 결과 없음`))}};function nt(){let e=re,t=i.value===`umap`?9:6;$(`#work-stats`).textContent=e?`${Q(`좌표`)} ${e[2].length}/${e[7]} · 32D ${e[5].toFixed(4)} · ${i.value.toUpperCase()} ${e[t].toFixed(4)}`:``}window.addEventListener(`languagechange`,()=>{ie&&(t5.value=p6(re)),f(),nt();for(let e of $(`#legend`).children)e.querySelector(`i`).nextSibling.data=Q(e.dataset.label);E&&o5?$(`#profile h3`).textContent=Q(`함께 출연 {n}명`,{n:d6(N(T))}):(E?F(T):T>=0&&M(),n5.hidden||t5.oninput())}),t5.onkeydown=e=>{e.key===`Enter`&&n5.querySelector(`button`)?.click()},document.addEventListener(`keydown`,e=>{e.key===`Escape`&&(M(),n5.hidden=!0)}),$(`#loading`).hidden=!0,p.setAnimationLoop(()=>{if(_.autoRotate&&!D&&_.update(),ge&&=(te(he(ge)),null),!k||(p.render(h,g),k=!1,T<0||E))return;let e=w(T).project(g),t=(e.x+1)*_x.clientWidth/2,n=_x.offsetTop+(1-e.y)*_x.clientHeight/2;innerWidth<700&&innerHeight>600?(e5.style.left=`15px`,e5.style.top=n<_x.offsetTop+e5.offsetHeight+30?`${innerHeight-e5.offsetHeight-76}px`:`${_x.offsetTop+12}px`):(e5.style.left=`${Math.max(8,Math.min(innerWidth-e5.offsetWidth-8,t+18))}px`,e5.style.top=`${Math.max(_x.offsetTop+5,Math.min(innerHeight-e5.offsetHeight-8,n-e5.offsetHeight-12))}px`)})}function l5(e){console.error(e);let t=$(`#loading`);t.hidden=!1,t.textContent=Q(`지도를 불러오지 못했습니다.`),a5&&$(`#local`).prepend(t)}(async function(){{let e=$(`#switch`);e.hidden=!1,e.href=a5?`./`:`?local`;let t=!o5;t&&(e.href=`./`);let n=()=>{e.textContent=Q(t?`캐릭터 지도`:a5?`작품 검색`:`내 지도 파일 열기`)};window.addEventListener(`languagechange`,n),n()}if(o5){document.body.classList.add(`cloud`),$(`#browse`).hidden=!1;let e=await fetch(`./cloud.json.gz?v=2`);if(!e.ok)throw Error(`Cloud HTTP ${e.status}`);let{rows:t,casts:n}=await s5(await e.blob());return c5([t.map(([e,t,n,r,,,,i])=>[e,``,t,n,r,i]),[],t.map(e=>e.slice(4,7))],n)}if(!a5)return ib();if(a5){$(`#loading`).hidden=!0,$(`#local`).hidden=!1;let e=$(`#local input`);e.onchange=async()=>{let t=e.files[0];if(t){e.disabled=!0;try{c5(await s5(t)),$(`#local`).hidden=!0}catch(t){l5(t),e.value=``,e.disabled=!1}}};return}let e=await fetch(`/map.json.gz`);if(!e.ok)throw Error(`map.json.gz`);c5(await s5(await e.blob()))})().catch(l5);