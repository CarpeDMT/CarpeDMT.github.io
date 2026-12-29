(()=>{var au=0,Cl=1,lu=2;var oh=1,V0=2,Wn=3,di=0,ge=1,Ze=2;var li=0,gs=1,Pl=2,Ll=3,Il=4,cu=5,Pi=100,hu=101,uu=102,Dl=103,Ul=104,du=200,fu=201,pu=202,mu=203,ja=204,Qa=205,gu=206,_u=207,xu=208,vu=209,yu=210,Mu=211,bu=212,Su=213,Eu=214,wu=0,Tu=1,Au=2,ro=3,Ru=4,Cu=5,Pu=6,Lu=7,ah=0,Iu=1,Du=2,ci=0,Uu=1,Nu=2,Ou=3,Fu=4,Bu=5;var lh=300,vs=301,ys=302,t0=303,e0=304,zo=306,Ms=1e3,Mn=1001,n0=1002,He=1003,Nl=1004;var ga=1005;var Pe=1006,zu=1007;var tr=1008;var hi=1009,Hu=1010,ku=1011,G0=1012,ch=1013,ai=1014,Pn=1015,er=1016,hh=1017,uh=1018,Ii=1020,Vu=1021,bn=1023,Gu=1024,Wu=1025,Di=1026,bs=1027,W0=1028,dh=1029,Xu=1030,fh=1031,ph=1033,_a=33776,xa=33777,va=33778,ya=33779,Ol=35840,Fl=35841,Bl=35842,zl=35843,mh=36196,Hl=37492,kl=37496,Vl=37808,Gl=37809,Wl=37810,Xl=37811,ql=37812,Yl=37813,Zl=37814,Jl=37815,$l=37816,Kl=37817,jl=37818,Ql=37819,tc=37820,ec=37821,Ma=36492,nc=36494,ic=36495,qu=36283,sc=36284,rc=36285,oc=36286;var oo=2300,ao=2301,ba=2302,ac=2400,lc=2401,cc=2402;var gh=3e3,Ui=3001,Yu=3200,X0=3201,q0=0,Zu=1,pn="",ue="srgb",Yn="srgb-linear",Y0="display-p3",Ho="display-p3-linear",lo="linear",ce="srgb",co="rec709",ho="p3";var Ki=7680;var hc=519,Ju=512,$u=513,Ku=514,_h=515,ju=516,Qu=517,td=518,ed=519,uc=35044;var dc="300 es",i0=1035,qn=2e3,uo=2001,fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sa=Math.PI/180,s0=180/Math.PI;function Cs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function ke(n,t,e){return Math.max(t,Math.min(e,n))}function nd(n,t){return(n%t+t)%t}function Ea(n,t,e){return(1-e)*n+e*t}function fc(n){return(n&n-1)===0&&n!==0}function r0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Gs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function nn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var rt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],_=i[8],g=s[0],m=s[3],p=s[6],y=s[1],x=s[4],b=s[7],w=s[2],T=s[5],L=s[8];return r[0]=o*g+a*y+l*w,r[3]=o*m+a*x+l*T,r[6]=o*p+a*b+l*L,r[1]=c*g+h*y+u*w,r[4]=c*m+h*x+u*T,r[7]=c*p+h*b+u*L,r[2]=d*g+f*y+_*w,r[5]=d*m+f*x+_*T,r[8]=d*p+f*b+_*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,_=e*u+i*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return t[0]=u*g,t[1]=(s*c-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=d*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=f*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(wa.makeScale(t,e)),this}rotate(t){return this.premultiply(wa.makeRotation(-t)),this}translate(t,e){return this.premultiply(wa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wa=new Xt;function xh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function fo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function id(){let n=fo("canvas");return n.style.display="block",n}var pc={};function $s(n){n in pc||(pc[n]=!0,console.warn(n))}var mc=new Xt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),gc=new Xt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Dr={[Yn]:{transfer:lo,primaries:co,toReference:n=>n,fromReference:n=>n},[ue]:{transfer:ce,primaries:co,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Ho]:{transfer:lo,primaries:ho,toReference:n=>n.applyMatrix3(gc),fromReference:n=>n.applyMatrix3(mc)},[Y0]:{transfer:ce,primaries:ho,toReference:n=>n.convertSRGBToLinear().applyMatrix3(gc),fromReference:n=>n.applyMatrix3(mc).convertLinearToSRGB()}},sd=new Set([Yn,Ho]),ie={enabled:!0,_workingColorSpace:Yn,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(n){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!n},get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!sd.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Dr[t].toReference,s=Dr[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Dr[n].primaries},getTransfer:function(n){return n===pn?lo:Dr[n].transfer}};function _s(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ta(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ji,po=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ji===void 0&&(ji=fo("canvas")),ji.width=t.width,ji.height=t.height;let i=ji.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_s(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(_s(e[i]/255)*255):e[i]=_s(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rd=0,mo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Cs(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Aa(s[o].image)):r.push(Aa(s[o]))}else r=Aa(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Aa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?po.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var od=0,sn=class n extends fi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Mn,s=Mn,r=Pe,o=tr,a=bn,l=hi,c=n.DEFAULT_ANISOTROPY,h=pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Cs(),this.name="",this.source=new mo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:($s("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ui?ue:pn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ms:t.x=t.x-Math.floor(t.x);break;case Mn:t.x=t.x<0?0:1;break;case n0:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ms:t.y=t.y-Math.floor(t.y);break;case Mn:t.y=t.y<0?0:1;break;case n0:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return $s("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ue?Ui:gh}set encoding(t){$s("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Ui?ue:pn}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=lh;sn.DEFAULT_ANISOTROPY=1;var le=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,b=(f+1)/2,w=(p+1)/2,T=(h+d)/4,L=(u+g)/4,O=(_+m)/4;return x>b&&x>w?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=T/i,r=L/i):b>w?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=T/s,r=O/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=L/r,s=O/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-_)*(m-_)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(u-g)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},o0=class extends fi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&($s("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Ui?ue:pn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pe,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new sn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new mo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends o0{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},go=class extends sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var a0=class extends sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],_=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=_,t[e+3]=g;return}if(u!==g||l!==d||c!==f||h!==_){let m=1-a,p=l*d+c*f+h*_+u*g,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let w=Math.sqrt(x),T=Math.atan2(w,p*y);m=Math.sin(m*T)/w,a=Math.sin(a*T)/w}let b=a*y;if(l=l*m+d*b,c=c*m+f*b,h=h*m+_*b,u=u*m+g*b,m===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],_=r[o+3];return t[e]=a*_+h*u+l*f-c*d,t[e+1]=l*_+h*d+c*u-a*f,t[e+2]=c*_+h*f+a*d-l*u,t[e+3]=h*_-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"YXZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"ZXY":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"ZYX":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"YZX":this._x=d*h*u+c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u-d*f*_;break;case"XZY":this._x=d*h*u-c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e!==!1&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this._onChangeCallback(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_c.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_c.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ra.copy(this).projectOnVector(t),this.sub(Ra)}reflect(t){return this.sub(Ra.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ra=new R,_c=new mn,Jn=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xn):xn.fromBufferAttribute(r,o),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ur.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ur.copy(i.boundingBox)),Ur.applyMatrix4(t.matrixWorld),this.union(Ur)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ws),Nr.subVectors(this.max,Ws),Qi.subVectors(t.a,Ws),ts.subVectors(t.b,Ws),es.subVectors(t.c,Ws),ni.subVectors(ts,Qi),ii.subVectors(es,ts),wi.subVectors(Qi,es);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-wi.z,wi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,wi.z,0,-wi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-wi.y,wi.x,0];return!Ca(e,Qi,ts,es,Nr)||(e=[1,0,0,0,1,0,0,0,1],!Ca(e,Qi,ts,es,Nr))?!1:(Or.crossVectors(ni,ii),e=[Or.x,Or.y,Or.z],Ca(e,Qi,ts,es,Nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},zn=[new R,new R,new R,new R,new R,new R,new R,new R],xn=new R,Ur=new Jn,Qi=new R,ts=new R,es=new R,ni=new R,ii=new R,wi=new R,Ws=new R,Nr=new R,Or=new R,Ti=new R;function Ca(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ti.fromArray(n,r);let a=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),l=t.dot(Ti),c=e.dot(Ti),h=i.dot(Ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ad=new Jn,Xs=new R,Pa=new R,nr=class{constructor(t=new R,e=-1){this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ad.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xs.subVectors(t,this.center);let e=Xs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Xs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xs.copy(t.center).add(Pa)),this.expandByPoint(Xs.copy(t.center).sub(Pa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hn=new R,La=new R,Fr=new R,si=new R,Ia=new R,Br=new R,Da=new R,Ss=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hn.copy(this.origin).addScaledVector(this.direction,e),Hn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){La.copy(t).add(e).multiplyScalar(.5),Fr.copy(e).sub(t).normalize(),si.copy(this.origin).sub(La);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Fr),a=si.dot(this.direction),l=-si.dot(Fr),c=si.lengthSq(),h=Math.abs(1-o*o),u,d,f,_;if(h>0)if(u=o*l-a,d=o*a-l,_=r*h,u>=0)if(d>=-_)if(d<=_){let g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(La).addScaledVector(Fr,d),f}intersectSphere(t,e){Hn.subVectors(t.center,this.origin);let i=Hn.dot(this.direction),s=Hn.dot(Hn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Hn)!==null}intersectTriangle(t,e,i,s,r){Ia.subVectors(e,t),Br.subVectors(i,t),Da.crossVectors(Ia,Br);let o=this.direction.dot(Da),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;si.subVectors(this.origin,t);let l=a*this.direction.dot(Br.crossVectors(si,Br));if(l<0)return null;let c=a*this.direction.dot(Ia.cross(si));if(c<0||l+c>o)return null;let h=-a*si.dot(Da);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,_,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,_,g,m)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,_,g,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),o=1/ns.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,_=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+_*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=_+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,_=c*h,g=c*u;e[0]=d+g*a,e[4]=_*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-_,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,_=c*h,g=c*u;e[0]=d-g*a,e[4]=-o*u,e[8]=_+f*a,e[1]=f+_*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,_=a*h,g=a*u;e[0]=l*h,e[4]=_*c-f,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=f*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,_=a*l,g=a*c;e[0]=l*h,e[4]=g-d*u,e[8]=_*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+_,e[10]=d-g*u}else if(t.order==="XZY"){let d=o*l,f=o*c,_=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=o*h,e[9]=f*u-_,e[2]=_*u-f,e[6]=a*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ld,t,cd)}lookAt(t,e,i){let s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),ri.crossVectors(i,an),ri.lengthSq()===0&&(Math.abs(i.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ri.crossVectors(i,an)),ri.normalize(),zr.crossVectors(an,ri),s[0]=ri.x,s[4]=zr.x,s[8]=an.x,s[1]=ri.y,s[5]=zr.y,s[9]=an.y,s[2]=ri.z,s[6]=zr.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],_=i[2],g=i[6],m=i[10],p=i[14],y=i[3],x=i[7],b=i[11],w=i[15],T=s[0],L=s[4],O=s[8],v=s[12],E=s[1],F=s[5],H=s[9],j=s[13],P=s[2],V=s[6],C=s[10],D=s[14],B=s[3],N=s[7],k=s[11],W=s[15];return r[0]=o*T+a*E+l*P+c*B,r[4]=o*L+a*F+l*V+c*N,r[8]=o*O+a*H+l*C+c*k,r[12]=o*v+a*j+l*D+c*W,r[1]=h*T+u*E+d*P+f*B,r[5]=h*L+u*F+d*V+f*N,r[9]=h*O+u*H+d*C+f*k,r[13]=h*v+u*j+d*D+f*W,r[2]=_*T+g*E+m*P+p*B,r[6]=_*L+g*F+m*V+p*N,r[10]=_*O+g*H+m*C+p*k,r[14]=_*v+g*j+m*D+p*W,r[3]=y*T+x*E+b*P+w*B,r[7]=y*L+x*F+b*V+w*N,r[11]=y*O+x*H+b*C+w*k,r[15]=y*v+x*j+b*D+w*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],_=t[3],g=t[7],m=t[11],p=t[15];return _*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+g*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],_=t[12],g=t[13],m=t[14],p=t[15],y=u*m*c-g*d*c+g*l*f-a*m*f-u*l*p+a*d*p,x=_*d*c-h*m*c-_*l*f+o*m*f+h*l*p-o*d*p,b=h*g*c-_*u*c+_*a*f-o*g*f-h*a*p+o*u*p,w=_*u*l-h*g*l-_*a*d+o*g*d+h*a*m-o*u*m,T=e*y+i*x+s*b+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/T;return t[0]=y*L,t[1]=(g*d*r-u*m*r-g*s*f+i*m*f+u*s*p-i*d*p)*L,t[2]=(a*m*r-g*l*r+g*s*c-i*m*c-a*s*p+i*l*p)*L,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*L,t[4]=x*L,t[5]=(h*m*r-_*d*r+_*s*f-e*m*f-h*s*p+e*d*p)*L,t[6]=(_*l*r-o*m*r-_*s*c+e*m*c+o*s*p-e*l*p)*L,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*L,t[8]=b*L,t[9]=(_*u*r-h*g*r-_*i*f+e*g*f+h*i*p-e*u*p)*L,t[10]=(o*g*r-_*a*r+_*i*c-e*g*c-o*i*p+e*a*p)*L,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*L,t[12]=w*L,t[13]=(h*g*s-_*u*s+_*i*d-e*g*d-h*i*m+e*u*m)*L,t[14]=(_*a*s-o*g*s-_*i*l+e*g*l+o*i*m-e*a*m)*L,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*L,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,_=r*u,g=o*h,m=o*u,p=a*u,y=l*c,x=l*h,b=l*u,w=i.x,T=i.y,L=i.z;return s[0]=(1-(g+p))*w,s[1]=(f+b)*w,s[2]=(_-x)*w,s[3]=0,s[4]=(f-b)*T,s[5]=(1-(d+p))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(_+x)*L,s[9]=(m-y)*L,s[10]=(1-(d+g))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=ns.set(s[0],s[1],s[2]).length(),o=ns.set(s[4],s[5],s[6]).length(),a=ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],vn.copy(this);let c=1/r,h=1/o,u=1/a;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=u,vn.elements[9]*=u,vn.elements[10]*=u,e.setFromRotationMatrix(vn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=qn){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,_;if(a===qn)f=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===uo)f=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=qn){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*c,f=(i+s)*h,_,g;if(a===qn)_=(o+r)*u,g=-2*u;else if(a===uo)_=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ns=new R,vn=new Ee,ld=new R(0,0,0),cd=new R(1,1,1),ri=new R,zr=new R,an=new R,xc=new Ee,vc=new mn,Es=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return xc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vc.setFromEuler(this),this.setFromQuaternion(vc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Es.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hd=0,yc=new R,is=new mn,kn=new Ee,Hr=new R,qs=new R,ud=new R,dd=new mn,Mc=new R(1,0,0),bc=new R(0,1,0),Sc=new R(0,0,1),fd={type:"added"},pd={type:"removed"},Le=class n extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new R,e=new Es,i=new mn,s=new R(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Xt}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(Mc,t)}rotateY(t){return this.rotateOnAxis(bc,t)}rotateZ(t){return this.rotateOnAxis(Sc,t)}translateOnAxis(t,e){return yc.copy(t).applyQuaternion(this.quaternion),this.position.add(yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mc,t)}translateY(t){return this.translateOnAxis(bc,t)}translateZ(t){return this.translateOnAxis(Sc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Hr.copy(t):Hr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(qs,Hr,this.up):kn.lookAt(Hr,qs,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),is.setFromRotationMatrix(kn),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(fd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pd)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,t,ud),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,dd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),_=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Le.DEFAULT_UP=new R(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=new R,Vn=new R,Ua=new R,Gn=new R,ss=new R,rs=new R,Ec=new R,Na=new R,Oa=new R,Fa=new R,kr=!1,fs=class n{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),yn.subVectors(t,e),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){yn.subVectors(s,e),Vn.subVectors(i,e),Ua.subVectors(t,e);let o=yn.dot(yn),a=yn.dot(Vn),l=yn.dot(Ua),c=Vn.dot(Vn),h=Vn.dot(Ua),u=o*c-a*a;if(u===0)return r.set(-2,-1,-1);let d=1/u,f=(c*l-a*h)*d,_=(o*h-a*l)*d;return r.set(1-f-_,_,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Gn),Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getUV(t,e,i,s,r,o,a,l){return kr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),kr=!0),this.getInterpolation(t,e,i,s,r,o,a,l)}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Gn),l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(o,Gn.y),l.addScaledVector(a,Gn.z),l}static isFrontFacing(t,e,i,s){return yn.subVectors(i,e),Vn.subVectors(t,e),yn.cross(Vn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),yn.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return kr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),kr=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ss.subVectors(s,i),rs.subVectors(r,i),Na.subVectors(t,i);let l=ss.dot(Na),c=rs.dot(Na);if(l<=0&&c<=0)return e.copy(i);Oa.subVectors(t,s);let h=ss.dot(Oa),u=rs.dot(Oa);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(ss,o);Fa.subVectors(t,r);let f=ss.dot(Fa),_=rs.dot(Fa);if(_>=0&&f<=_)return e.copy(r);let g=f*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(i).addScaledVector(rs,a);let m=h*_-f*u;if(m<=0&&u-h>=0&&f-_>=0)return Ec.subVectors(r,s),a=(u-h)/(u-h+(f-_)),e.copy(s).addScaledVector(Ec,a);let p=1/(m+g+d);return o=g*p,a=d*p,e.copy(i).addScaledVector(ss,o).addScaledVector(rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function Ba(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=nd(t,1),e=ke(e,0,1),i=ke(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ba(o,r,t+1/3),this.g=Ba(o,r,t),this.b=Ba(o,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=ue){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ue){let i=vh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}copyLinearToSRGB(t){return this.r=Ta(t.r),this.g=Ta(t.g),this.b=Ta(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ue){return ie.fromWorkingColorSpace(Ye.copy(this),t),Math.round(ke(Ye.r*255,0,255))*65536+Math.round(ke(Ye.g*255,0,255))*256+Math.round(ke(Ye.b*255,0,255))}getHexString(t=ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Ye.copy(this),e);let i=Ye.r,s=Ye.g,r=Ye.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=ue){ie.fromWorkingColorSpace(Ye.copy(this),t);let e=Ye.r,i=Ye.g,s=Ye.b;return t!==ue?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(Vr);let i=Ea(oi.h,Vr.h,e),s=Ea(oi.s,Vr.s,e),r=Ea(oi.l,Vr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new Zt;Zt.NAMES=vh;var md=0,pi=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=gs,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ja,this.blendDst=Qa,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(i.blending=this.blending),this.side!==di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ja&&(i.blendSrc=this.blendSrc),this.blendDst!==Qa&&(i.blendDst=this.blendDst),this.blendEquation!==Pi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ro&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},we=class extends pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Se=new R,Gr=new rt,Ge=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=uc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn('THREE.BufferAttribute: "updateRange" is deprecated and removed in r169. Use "addUpdateRange()" instead.'),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Gr.fromBufferAttribute(this,e),Gr.applyMatrix3(t),this.setXY(e,Gr.x,Gr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Gs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=nn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gs(e,this.array)),e}setX(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gs(e,this.array)),e}setY(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gs(e,this.array)),e}setW(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),i=nn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),i=nn(i,this.array),s=nn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),i=nn(i,this.array),s=nn(s,this.array),r=nn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==uc&&(t.usage=this.usage),t}};var _o=class extends Ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var xo=class extends Ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var $t=class extends Ge{constructor(t,e,i){super(new Float32Array(t),e,i)}};var gd=0,fn=new Ee,za=new Le,os=new R,ln=new Jn,Ys=new Jn,Oe=new R,ve=class n extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xh(t)?xo:_o)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,i){return fn.makeTranslation(t,e,i),this.applyMatrix4(fn),this}scale(t,e,i){return fn.makeScale(t,e,i),this.applyMatrix4(fn),this}lookAt(t){return za.lookAt(t),za.updateMatrix(),this.applyMatrix4(za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new $t(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new R,1/0);return}if(t){let i=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ys.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(ln.min,Ys.min),ln.expandByPoint(Oe),Oe.addVectors(ln.max,Ys.max),ln.expandByPoint(Oe)):(ln.expandByPoint(Ys.min),ln.expandByPoint(Ys.max))}ln.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Oe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Oe.fromBufferAttribute(a,c),l&&(os.fromBufferAttribute(t,c),Oe.add(os)),s=Math.max(s,i.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<a;E++)c[E]=new R,h[E]=new R;let u=new R,d=new R,f=new R,_=new rt,g=new rt,m=new rt,p=new R,y=new R;function x(E,F,H){u.fromArray(s,E*3),d.fromArray(s,F*3),f.fromArray(s,H*3),_.fromArray(o,E*2),g.fromArray(o,F*2),m.fromArray(o,H*2),d.sub(u),f.sub(u),g.sub(_),m.sub(_);let j=1/(g.x*m.y-m.x*g.y);isFinite(j)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-g.y).multiplyScalar(j),y.copy(f).multiplyScalar(g.x).addScaledVector(d,-m.x).multiplyScalar(j),c[E].add(p),c[F].add(p),c[H].add(p),h[E].add(y),h[F].add(y),h[H].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:i.length}]);for(let E=0,F=b.length;E<F;++E){let H=b[E],j=H.start,P=H.count;for(let V=j,C=j+P;V<C;V+=3)x(i[V+0],i[V+1],i[V+2])}let w=new R,T=new R,L=new R,O=new R;function v(E){L.fromArray(r,E*3),O.copy(L);let F=c[E];w.copy(F),w.sub(L.multiplyScalar(L.dot(F))).normalize(),T.crossVectors(O,F);let j=T.dot(h[E])<0?-1:1;l[E*4]=w.x,l[E*4+1]=w.y,l[E*4+2]=w.z,l[E*4+3]=j}for(let E=0,F=b.length;E<F;++E){let H=b[E],j=H.start,P=H.count;for(let V=j,C=j+P;V<C;V+=3)v(i[V+0]),v(i[V+1]),v(i[V+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let d=0,f=t.count;d<f;d+=3){let _=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let p=0;p<h;p++)d[_++]=c[f++]}return new Ge(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wc=new Ee,Ai=new Ss,Wr=new nr,Tc=new R,as=new R,ls=new R,cs=new R,Ha=new R,Xr=new R,qr=new rt,Yr=new rt,Zr=new rt,Ac=new R,Rc=new R,Cc=new R,Jr=new R,$r=new R,zt=class extends Le{constructor(t=new ve,e=new we){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Xr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ha.fromBufferAttribute(u,t),o?Xr.addScaledVector(Ha,h):Xr.addScaledVector(Ha.sub(e),h))}e.add(Xr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wr.copy(i.boundingSphere),Wr.applyMatrix4(r),Ai.copy(t.ray).recast(t.near),!(Wr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Wr,Tc)===null||Ai.origin.distanceToSquared(Tc)>(t.far-t.near)**2))&&(wc.copy(r).invert(),Ai.copy(t.ray).applyMatrix4(wc),!(i.boundingBox!==null&&Ai.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){let m=d[_],p=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,w=x;b<w;b+=3){let T=a.getX(b),L=a.getX(b+1),O=a.getX(b+2);s=Kr(this,p,t,i,c,h,u,T,L,O),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){let y=a.getX(m),x=a.getX(m+1),b=a.getX(m+2);s=Kr(this,o,t,i,c,h,u,y,x,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){let m=d[_],p=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,w=x;b<w;b+=3){let T=b,L=b+1,O=b+2;s=Kr(this,p,t,i,c,h,u,T,L,O),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){let y=m,x=m+1,b=m+2;s=Kr(this,o,t,i,c,h,u,y,x,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function _d(n,t,e,i,s,r,o,a){let l;if(t.side===ge?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===di,a),l===null)return null;$r.copy(a),$r.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo($r);return c<e.near||c>e.far?null:{distance:c,point:$r.clone(),object:n}}function Kr(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,as),n.getVertexPosition(l,ls),n.getVertexPosition(c,cs);let h=_d(n,t,e,i,as,ls,cs,Jr);if(h){s&&(qr.fromBufferAttribute(s,a),Yr.fromBufferAttribute(s,l),Zr.fromBufferAttribute(s,c),h.uv=fs.getInterpolation(Jr,as,ls,cs,qr,Yr,Zr,new rt)),r&&(qr.fromBufferAttribute(r,a),Yr.fromBufferAttribute(r,l),Zr.fromBufferAttribute(r,c),h.uv1=fs.getInterpolation(Jr,as,ls,cs,qr,Yr,Zr,new rt),h.uv2=h.uv1),o&&(Ac.fromBufferAttribute(o,a),Rc.fromBufferAttribute(o,l),Cc.fromBufferAttribute(o,c),h.normal=fs.getInterpolation(Jr,as,ls,cs,Ac,Rc,Cc,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new R,materialIndex:0};fs.getNormal(as,ls,cs,u.normal),h.face=u}return h}var Fe=class n extends ve{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;_("z","y","x",-1,-1,i,e,t,o,r,0),_("z","y","x",1,-1,i,e,-t,o,r,1),_("x","z","y",1,1,t,i,e,s,o,2),_("x","z","y",1,-1,t,i,-e,s,o,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function _(g,m,p,y,x,b,w,T,L,O,v){let E=b/L,F=w/O,H=b/2,j=w/2,P=T/2,V=L+1,C=O+1,D=0,B=0,N=new R;for(let k=0;k<C;k++){let W=k*F-j;for(let nt=0;nt<V;nt++){let G=nt*E-H;N[g]=G*y,N[m]=W*x,N[p]=P,c.push(N.x,N.y,N.z),N[g]=0,N[m]=0,N[p]=T>0?1:-1,h.push(N.x,N.y,N.z),u.push(nt/L),u.push(1-k/O),D+=1}}for(let k=0;k<O;k++)for(let W=0;W<L;W++){let nt=d+W+V*k,G=d+W+V*(k+1),J=d+(W+1)+V*(k+1),et=d+(W+1)+V*k;l.push(nt,G,et),l.push(G,J,et),B+=6}a.addGroup(f,B,v),f+=B,d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ws(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Qe(n){let t={};for(let e=0;e<n.length;e++){let i=ws(n[e]);for(let s in i)t[s]=i[s]}return t}function xd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function yh(n){return n.getRenderTarget()===null?n.outputColorSpace:ie.workingColorSpace}var vd={clone:ws,merge:Qe},yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yd,this.fragmentShader=Md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=xd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},vo=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ve=class extends vo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=s0*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return s0*2*Math.atan(Math.tan(Sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hs=-90,us=1,l0=class extends Le{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ve(hs,us,t,e);s.layers=this.layers,this.add(s);let r=new Ve(hs,us,t,e);r.layers=this.layers,this.add(r);let o=new Ve(hs,us,t,e);o.layers=this.layers,this.add(o);let a=new Ve(hs,us,t,e);a.layers=this.layers,this.add(a);let l=new Ve(hs,us,t,e);l.layers=this.layers,this.add(l);let c=new Ve(hs,us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},yo=class extends sn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:vs,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},c0=class extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&($s("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Ui?ue:pn),this.texture=new yo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Pe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fe(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ge,blending:li});r.uniforms.tEquirect.value=e;let o=new zt(s,r),a=e.minFilter;return e.minFilter===tr&&(e.minFilter=Pe),new l0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ka=new R,bd=new R,Sd=new Xt,Xn=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ka.subVectors(i,e).cross(bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ka),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Sd.getNormalMatrix(t),s=this.coplanarPoint(ka).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ri=new nr,jr=new R,sr=class{constructor(t=new Xn,e=new Xn,i=new Xn,s=new Xn,r=new Xn,o=new Xn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qn){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],_=s[9],g=s[10],m=s[11],p=s[12],y=s[13],x=s[14],b=s[15];if(i[0].setComponents(l-r,d-c,m-f,b-p).normalize(),i[1].setComponents(l+r,d+c,m+f,b+p).normalize(),i[2].setComponents(l+o,d+h,m+_,b+y).normalize(),i[3].setComponents(l-o,d-h,m-_,b-y).normalize(),i[4].setComponents(l-a,d-u,m-g,b-x).normalize(),e===qn)i[5].setComponents(l+a,d+u,m+g,b+x).normalize();else if(e===uo)i[5].setComponents(a,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(jr.x=s.normal.x>0?t.max.x:t.min.x,jr.y=s.normal.y>0?t.max.y:t.min.y,jr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Mh(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ed(n,t){let e=t.isWebGL2,i=new WeakMap;function s(c,h){let u=c.array,d=c.usage,f=u.byteLength,_=n.createBuffer();n.bindBuffer(h,_),n.bufferData(h,u,d),c.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)g=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:_,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,_=h.updateRanges;if(n.bindBuffer(u,c),f.count===-1&&_.length===0&&n.bufferSubData(u,0,d),_.length!==0){for(let g=0,m=_.length;g<m;g++){let p=_[g];e?n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(e?n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);if(u===void 0)i.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var $n=class n extends ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],_=[],g=[],m=[];for(let p=0;p<h;p++){let y=p*d-o;for(let x=0;x<c;x++){let b=x*u-r;_.push(b,-y,0),g.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let x=y+c*p,b=y+c*(p+1),w=y+1+c*(p+1),T=y+1+c*p;f.push(x,b,T),f.push(b,w,T)}this.setIndex(f),this.setAttribute("position",new $t(_,3)),this.setAttribute("normal",new $t(g,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},wd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Td=`#ifdef USE_ALPHAHASH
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
#endif`,Ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ld=`#ifdef USE_AOMAP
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
#endif`,Id=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dd=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Ud=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Nd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Od=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bd=`#ifdef USE_IRIDESCENCE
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
#endif`,zd=`#ifdef USE_BUMPMAP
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Zd=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Jd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
	#define cubeUV_v0 0.339
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_v1 0.276
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_v4 0.046
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_v5 0.016
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_v6 0.0038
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
#endif`,$d=`vec3 transformedNormal = objectNormal;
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
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ef="gl_FragColor = linearToOutputTexel( gl_FragColor );",nf=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,sf=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,of=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,df=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ff=`#ifdef USE_GRADIENTMAP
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
}`,pf=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,mf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xf=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,vf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ef=`PhysicalMaterial material;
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
#endif`,wf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Tf=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Af=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,If=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Df=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Of=`#if defined( USE_POINTS_UV )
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
#endif`,Ff=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zf=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,kf=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Vf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Gf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zf=`#ifdef USE_NORMALMAP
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
#endif`,Jf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$f=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,np=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ip=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,op=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,lp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,cp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,up=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dp=`#ifdef USE_SKINNING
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
#endif`,fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pp=`#ifdef USE_SKINNING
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
#endif`,mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xp=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vp=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yp=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ep=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tp=`uniform sampler2D t2D;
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lp=`#include <common>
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
}`,Ip=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Dp=`#define DISTANCE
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
}`,Up=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Op=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fp=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Bp=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zp=`#include <common>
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
}`,Hp=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,kp=`#define LAMBERT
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
}`,Vp=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Gp=`#define MATCAP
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
}`,Wp=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Xp=`#define NORMAL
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
}`,qp=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Yp=`#define PHONG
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
}`,Zp=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Jp=`#define STANDARD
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
}`,$p=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Kp=`#define TOON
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
}`,jp=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Qp=`uniform float size;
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
}`,t1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,e1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,n1=`uniform vec3 color;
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
}`,i1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,s1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Wt={alphahash_fragment:wd,alphahash_pars_fragment:Td,alphamap_fragment:Ad,alphamap_pars_fragment:Rd,alphatest_fragment:Cd,alphatest_pars_fragment:Pd,aomap_fragment:Ld,aomap_pars_fragment:Id,batching_pars_vertex:Dd,batching_vertex:Ud,begin_vertex:Nd,beginnormal_vertex:Od,bsdfs:Fd,iridescence_fragment:Bd,bumpmap_pars_fragment:zd,clipping_planes_fragment:Hd,clipping_planes_pars_fragment:kd,clipping_planes_pars_vertex:Vd,clipping_planes_vertex:Gd,color_fragment:Wd,color_pars_fragment:Xd,color_pars_vertex:qd,color_vertex:Yd,common:Zd,cube_uv_reflection_fragment:Jd,defaultnormal_vertex:$d,displacementmap_pars_vertex:Kd,displacementmap_vertex:jd,emissivemap_fragment:Qd,emissivemap_pars_fragment:tf,colorspace_fragment:ef,colorspace_pars_fragment:nf,envmap_fragment:sf,envmap_common_pars_fragment:rf,envmap_pars_fragment:of,envmap_pars_vertex:af,envmap_physical_pars_fragment:vf,envmap_vertex:lf,fog_vertex:cf,fog_pars_vertex:hf,fog_fragment:uf,fog_pars_fragment:df,gradientmap_pars_fragment:ff,lightmap_fragment:pf,lightmap_pars_fragment:mf,lights_lambert_fragment:gf,lights_lambert_pars_fragment:_f,lights_pars_begin:xf,lights_toon_fragment:yf,lights_toon_pars_fragment:Mf,lights_phong_fragment:bf,lights_phong_pars_fragment:Sf,lights_physical_fragment:Ef,lights_physical_pars_fragment:wf,lights_fragment_begin:Tf,lights_fragment_maps:Af,lights_fragment_end:Rf,logdepthbuf_fragment:Cf,logdepthbuf_pars_fragment:Pf,logdepthbuf_pars_vertex:Lf,logdepthbuf_vertex:If,map_fragment:Df,map_pars_fragment:Uf,map_particle_fragment:Nf,map_particle_pars_fragment:Of,metalnessmap_fragment:Ff,metalnessmap_pars_fragment:Bf,morphcolor_vertex:zf,morphnormal_vertex:Hf,morphtarget_pars_vertex:kf,morphtarget_vertex:Vf,normal_fragment_begin:Gf,normal_fragment_maps:Wf,normal_pars_fragment:Xf,normal_pars_vertex:qf,normal_vertex:Yf,normalmap_pars_fragment:Zf,clearcoat_normal_fragment_begin:Jf,clearcoat_normal_fragment_maps:$f,clearcoat_pars_fragment:Kf,iridescence_pars_fragment:jf,opaque_fragment:Qf,packing:tp,premultiplied_alpha_fragment:ep,project_vertex:np,dithering_fragment:ip,dithering_pars_fragment:sp,roughnessmap_fragment:rp,roughnessmap_pars_fragment:op,shadowmap_pars_fragment:ap,shadowmap_pars_vertex:lp,shadowmap_vertex:cp,shadowmask_pars_fragment:hp,skinbase_vertex:up,skinning_pars_vertex:dp,skinning_vertex:fp,skinnormal_vertex:pp,specularmap_fragment:mp,specularmap_pars_fragment:gp,tonemapping_fragment:_p,tonemapping_pars_fragment:xp,transmission_fragment:vp,transmission_pars_fragment:yp,uv_pars_fragment:Mp,uv_pars_vertex:bp,uv_vertex:Sp,worldpos_vertex:Ep,background_vert:wp,background_frag:Tp,backgroundCube_vert:Ap,backgroundCube_frag:Rp,cube_vert:Cp,cube_frag:Pp,depth_vert:Lp,depth_frag:Ip,distanceRGBA_vert:Dp,distanceRGBA_frag:Up,equirect_vert:Np,equirect_frag:Op,linedashed_vert:Fp,linedashed_frag:Bp,meshbasic_vert:zp,meshbasic_frag:Hp,meshlambert_vert:kp,meshlambert_frag:Vp,meshmatcap_vert:Gp,meshmatcap_frag:Wp,meshnormal_vert:Xp,meshnormal_frag:qp,meshphong_vert:Yp,meshphong_frag:Zp,meshphysical_vert:Jp,meshphysical_frag:$p,meshtoon_vert:Kp,meshtoon_frag:jp,points_vert:Qp,points_frag:t1,shadow_vert:e1,shadow_frag:n1,sprite_vert:i1,sprite_frag:s1},mt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Cn={basic:{uniforms:Qe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Qe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Qe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Qe([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Qe([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Qe([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Qe([mt.points,mt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Qe([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Qe([mt.common,mt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Qe([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Qe([mt.sprite,mt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Qe([mt.common,mt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Qe([mt.lights,mt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Cn.physical={uniforms:Qe([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Qr={r:0,b:0,g:0};function r1(n,t,e,i,s,r,o){let a=new Zt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function _(m,p){let y=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?e:t).get(x)),x===null?g(a,l):x&&x.isColor&&(g(x,1),y=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),x&&(x.isCubeTexture||x.mapping===zo)?(h===void 0&&(h=new zt(new Fe(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:ws(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:ge,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=ie.getTransfer(x.colorSpace)!==ce,(u!==x||d!==x.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new zt(new $n(2,2),new Sn({name:"BackgroundMaterial",uniforms:ws(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=ie.getTransfer(x.colorSpace)!==ce,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function g(m,p){m.getRGB(Qr,yh(n)),i.buffers.color.setClear(Qr.r,Qr.g,Qr.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,g(a,l)},render:_}}function o1(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=m(null),c=l,h=!1;function u(P,V,C,D,B){let N=!1;if(o){let k=g(D,C,V);c!==k&&(c=k,f(c.object)),N=p(P,D,C,B),N&&y(P,D,C,B)}else{let k=V.wireframe===!0;(c.geometry!==D.id||c.program!==C.id||c.wireframe!==k)&&(c.geometry=D.id,c.program=C.id,c.wireframe=k,N=!0)}B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(N||h)&&(h=!1,O(P,V,C,D),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function f(P){return i.isWebGL2?n.bindVertexArray(P):r.bindVertexArrayOES(P)}function _(P){return i.isWebGL2?n.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function g(P,V,C){let D=C.wireframe===!0,B=a[P.id];B===void 0&&(B={},a[P.id]=B);let N=B[V.id];N===void 0&&(N={},B[V.id]=N);let k=N[D];return k===void 0&&(k=m(d()),N[D]=k),k}function m(P){let V=[],C=[],D=[];for(let B=0;B<s;B++)V[B]=0,C[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:C,attributeDivisors:D,object:P,attributes:{},index:null}}function p(P,V,C,D){let B=c.attributes,N=V.attributes,k=0,W=C.getAttributes();for(let nt in W)if(W[nt].location>=0){let J=B[nt],et=N[nt];if(et===void 0&&(nt==="instanceMatrix"&&P.instanceMatrix&&(et=P.instanceMatrix),nt==="instanceColor"&&P.instanceColor&&(et=P.instanceColor)),J===void 0||J.attribute!==et||et&&J.data!==et.data)return!0;k++}return c.attributesNum!==k||c.index!==D}function y(P,V,C,D){let B={},N=V.attributes,k=0,W=C.getAttributes();for(let nt in W)if(W[nt].location>=0){let J=N[nt];J===void 0&&(nt==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),nt==="instanceColor"&&P.instanceColor&&(J=P.instanceColor));let et={};et.attribute=J,J&&J.data&&(et.data=J.data),B[nt]=et,k++}c.attributes=B,c.attributesNum=k,c.index=D}function x(){let P=c.newAttributes;for(let V=0,C=P.length;V<C;V++)P[V]=0}function b(P){w(P,0)}function w(P,V){let C=c.newAttributes,D=c.enabledAttributes,B=c.attributeDivisors;C[P]=1,D[P]===0&&(n.enableVertexAttribArray(P),D[P]=1),B[P]!==V&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,V),B[P]=V)}function T(){let P=c.newAttributes,V=c.enabledAttributes;for(let C=0,D=V.length;C<D;C++)V[C]!==P[C]&&(n.disableVertexAttribArray(C),V[C]=0)}function L(P,V,C,D,B,N,k){k===!0?n.vertexAttribIPointer(P,V,C,B,N):n.vertexAttribPointer(P,V,C,D,B,N)}function O(P,V,C,D){if(i.isWebGL2===!1&&(P.isInstancedMesh||D.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let B=D.attributes,N=C.getAttributes(),k=V.defaultAttributeValues;for(let W in N){let nt=N[W];if(nt.location>=0){let G=B[W];if(G===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(G=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(G=P.instanceColor)),G!==void 0){let J=G.normalized,et=G.itemSize,bt=e.get(G);if(bt===void 0)continue;let _t=bt.buffer,Lt=bt.type,vt=bt.bytesPerElement,Tt=i.isWebGL2===!0&&(Lt===n.INT||Lt===n.UNSIGNED_INT||G.gpuType===ch);if(G.isInterleavedBufferAttribute){let St=G.data,I=St.stride,ot=G.offset;if(St.isInstancedInterleavedBuffer){for(let K=0;K<nt.locationSize;K++)w(nt.location+K,St.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let K=0;K<nt.locationSize;K++)b(nt.location+K);n.bindBuffer(n.ARRAY_BUFFER,_t);for(let K=0;K<nt.locationSize;K++)L(nt.location+K,et/nt.locationSize,Lt,J,I*vt,(ot+et/nt.locationSize*K)*vt,Tt)}else{if(G.isInstancedBufferAttribute){for(let St=0;St<nt.locationSize;St++)w(nt.location+St,G.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let St=0;St<nt.locationSize;St++)b(nt.location+St);n.bindBuffer(n.ARRAY_BUFFER,_t);for(let St=0;St<nt.locationSize;St++)L(nt.location+St,et/nt.locationSize,Lt,J,et*vt,et/nt.locationSize*St*vt,Tt)}}else if(k!==void 0){let J=k[W];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(nt.location,J);break;case 3:n.vertexAttrib3fv(nt.location,J);break;case 4:n.vertexAttrib4fv(nt.location,J);break;default:n.vertexAttrib1fv(nt.location,J)}}}}T()}function v(){H();for(let P in a){let V=a[P];for(let C in V){let D=V[C];for(let B in D)_(D[B].object),delete D[B];delete V[C]}delete a[P]}}function E(P){if(a[P.id]===void 0)return;let V=a[P.id];for(let C in V){let D=V[C];for(let B in D)_(D[B].object),delete D[B];delete V[C]}delete a[P.id]}function F(P){for(let V in a){let C=a[V];if(C[P.id]===void 0)continue;let D=C[P.id];for(let B in D)_(D[B].object),delete D[B];delete C[P.id]}}function H(){j(),h=!0,c!==l&&(c=l,f(c.object))}function j(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:H,resetDefaultState:j,dispose:v,releaseStatesOfGeometry:E,releaseStatesOfProgram:F,initAttributes:x,enableAttribute:b,disableUnusedAttributes:T}}function a1(n,t,e,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,u){n.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,_;if(s)f=n,_="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[_](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<d;_++)this.render(h[_],u[_]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let _=0;for(let g=0;g<d;g++)_+=u[g];e.update(_,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function l1(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,b=o||t.has("OES_texture_float"),w=x&&b,T=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:b,floatVertexTextures:w,maxSamples:T}}function c1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Xn,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let _=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,x=y*4,b=p.clippingState||null;l.value=b,b=h(_,d,x,f);for(let w=0;w!==x;++w)b[w]=e[w];p.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,_){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,_!==!0||m===null){let p=f+g*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,b=f;x!==g;++x,b+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function h1(n){let t=new WeakMap;function e(o,a){return a===t0?o.mapping=vs:a===e0&&(o.mapping=ys),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===t0||a===e0)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new c0(l.height/2);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Mo=class extends vo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ps=4,Pc=[.125,.215,.35,.446,.526,.582],Li=20,Va=new Mo,Lc=new Zt,Ga=null,Wa=0,Xa=0,Ci=(1+Math.sqrt(5))/2,ds=1/Ci,Ic=[new R(1,1,1),new R(-1,1,1),new R(1,1,-1),new R(-1,1,-1),new R(0,Ci,ds),new R(0,Ci,-ds),new R(ds,0,Ci),new R(-ds,0,Ci),new R(Ci,ds,0),new R(-Ci,ds,0)],bo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Ga=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ga,Wa,Xa),t.scissorTest=!1,to(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vs||t.mapping===ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ga=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Pe,minFilter:Pe,generateMipmaps:!1,type:er,format:bn,colorSpace:Yn,depthBuffer:!1},s=Dc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dc(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u1(r)),this._blurMaterial=d1(r,t,e)}return s}_compileMaterial(t){let e=new zt(this._lodPlanes[0],t);this._renderer.compile(e,Va)}_sceneToCubeUV(t,e,i,s){let a=new Ve(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Lc),h.toneMapping=ci,h.autoClear=!1;let f=new we({name:"PMREM.Background",side:ge,depthWrite:!1,depthTest:!1}),_=new zt(new Fe,f),g=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,g=!0):(f.color.copy(Lc),g=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;to(s,y*x,p>2?x:0,x,x),h.setRenderTarget(s),g&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===vs||t.mapping===ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;to(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Va)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ic[(s-1)%Ic.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new zt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Li-1),g=r/_,m=isFinite(r)?1+Math.floor(h*g):Li;m>Li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Li}`);let p=[],y=0;for(let L=0;L<Li;++L){let O=L/g,v=Math.exp(-O*O/2);p.push(v),L===0?y+=v:L<m&&(y+=2*v)}for(let L=0;L<p.length;L++)p[L]=p[L]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=_,d.mipInt.value=x-i;let b=this._sizeLods[s],w=3*b*(s>x-ps?s-x+ps:0),T=4*(this._cubeSize-b);to(e,w,T,3*b,2*b),l.setRenderTarget(e),l.render(u,Va)}};function u1(n){let t=[],e=[],i=[],s=n,r=n-ps+1+Pc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-ps?l=Pc[o-n+ps-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,_=6,g=3,m=2,p=1,y=new Float32Array(g*_*f),x=new Float32Array(m*_*f),b=new Float32Array(p*_*f);for(let T=0;T<f;T++){let L=T%3*2/3-1,O=T>2?0:-1,v=[L,O,0,L+2/3,O,0,L+2/3,O+1,0,L,O,0,L+2/3,O+1,0,L,O+1,0];y.set(v,g*_*T),x.set(d,m*_*T);let E=[T,T,T,T,T,T];b.set(E,p*_*T)}let w=new ve;w.setAttribute("position",new Ge(y,g)),w.setAttribute("uv",new Ge(x,m)),w.setAttribute("faceIndex",new Ge(b,p)),t.push(w),s>ps&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Dc(n,t,e){let i=new Zn(n,t,e);return i.texture.mapping=zo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function to(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function d1(n,t,e){let i=new Float32Array(Li),s=new R(0,1,0);return new Sn({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Z0(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Uc(){return new Sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Z0(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Nc(){return new Sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Z0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Z0(){return`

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
	`}function f1(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===t0||l===e0,h=l===vs||l===ys;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new bo(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new bo(n));let d=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function p1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?e("EXT_color_buffer_float"):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function m1(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let _ in d.attributes)t.remove(d.attributes[_]);for(let _ in d.morphAttributes){let g=d.morphAttributes[_];for(let m=0,p=g.length;m<p;m++)t.remove(g[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let _ in d)t.update(d[_],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let _ in f){let g=f[_];for(let m=0,p=g.length;m<p;m++)t.update(g[m],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,_=u.attributes.position,g=0;if(f!==null){let y=f.array;g=f.version;for(let x=0,b=y.length;x<b;x+=3){let w=y[x+0],T=y[x+1],L=y[x+2];d.push(w,T,T,L,L,w)}}else if(_!==void 0){let y=_.array;g=_.version;for(let x=0,b=y.length/3-1;x<b;x+=3){let w=x+0,T=x+1,L=x+2;d.push(w,T,T,L,L,w)}}else return;let m=new(xh(d)?xo:_o)(d,1);m.version=g;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function g1(n,t,e,i){let s=i.isWebGL2,r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,_){n.drawElements(r,_,a,f*l),e.update(_,r,1)}function u(f,_,g){if(g===0)return;let m,p;if(s)m=n,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,_,a,f*l,g),e.update(_,r,g)}function d(f,_,g){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<g;p++)this.render(f[p]/l,_[p]);else{m.multiDrawElementsWEBGL(r,_,0,a,f,0,g);let p=0;for(let y=0;y<g;y++)p+=_[y];e.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function _1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function x1(n,t){return n[0]-t[0]}function v1(n,t){return Math.abs(t[1])-Math.abs(n[1])}function y1(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new le,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=f!==void 0?f.length:0,g=r.get(h);if(g===void 0||g.count!==_){let P=function(){H.dispose(),r.delete(h),h.removeEventListener("dispose",P)};g!==void 0&&g.texture.dispose();let y=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,w=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],L=h.morphAttributes.color||[],O=0;y===!0&&(O=1),x===!0&&(O=2),b===!0&&(O=3);let v=h.attributes.position.count*O,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let F=new Float32Array(v*E*4*_),H=new go(F,v,E,_);H.type=Pn,H.needsUpdate=!0;let j=O*4;for(let V=0;V<_;V++){let C=w[V],D=T[V],B=L[V],N=v*E*4*V;for(let k=0;k<C.count;k++){let W=k*j;y===!0&&(o.fromBufferAttribute(C,k),F[N+W+0]=o.x,F[N+W+1]=o.y,F[N+W+2]=o.z,F[N+W+3]=0),x===!0&&(o.fromBufferAttribute(D,k),F[N+W+4]=o.x,F[N+W+5]=o.y,F[N+W+6]=o.z,F[N+W+7]=0),b===!0&&(o.fromBufferAttribute(B,k),F[N+W+8]=o.x,F[N+W+9]=o.y,F[N+W+10]=o.z,F[N+W+11]=B.itemSize===4?o.w:1)}}g={count:_,texture:H,size:new rt(v,E)},r.set(h,g),h.addEventListener("dispose",P)}let m=0;for(let y=0;y<d.length;y++)m+=d[y];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",p),u.getUniforms().setValue(n,"morphTargetInfluences",d),u.getUniforms().setValue(n,"morphTargetsTexture",g.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}else{let f=d===void 0?0:d.length,_=i[h.id];if(_===void 0||_.length!==f){_=[];for(let x=0;x<f;x++)_[x]=[x,0];i[h.id]=_}for(let x=0;x<f;x++){let b=_[x];b[0]=x,b[1]=d[x]}_.sort(v1);for(let x=0;x<8;x++)x<f&&_[x][1]?(a[x][0]=_[x][0],a[x][1]=_[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(x1);let g=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let b=a[x],w=b[0],T=b[1];w!==Number.MAX_SAFE_INTEGER&&T?(g&&h.getAttribute("morphTarget"+x)!==g[w]&&h.setAttribute("morphTarget"+x,g[w]),m&&h.getAttribute("morphNormal"+x)!==m[w]&&h.setAttribute("morphNormal"+x,m[w]),s[x]=T,p+=T):(g&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let y=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(n,"morphTargetBaseInfluence",y),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function M1(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var So=class extends sn{constructor(t,e,i,s,r,o,a,l,c,h){if(h=h!==void 0?h:Di,h!==Di&&h!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Di&&(i=ai),i===void 0&&h===bs&&(i=Ii),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:He,this.minFilter=l!==void 0?l:He,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},bh=new sn,Sh=new So(1,1);Sh.compareFunction=_h;var Eh=new go,wh=new a0,Th=new yo,Oc=[],Fc=[],Bc=new Float32Array(16),zc=new Float32Array(9),Hc=new Float32Array(4);function Ps(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Oc[s];if(r===void 0&&(r=new Float32Array(s),Oc[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ie(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function De(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ko(n,t){let e=Fc[t];e===void 0&&(e=new Int32Array(t),Fc[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function b1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function S1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2fv(this.addr,t),De(e,t)}}function E1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;n.uniform3fv(this.addr,t),De(e,t)}}function w1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4fv(this.addr,t),De(e,t)}}function T1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,i))return;Hc.set(i),n.uniformMatrix2fv(this.addr,!1,Hc),De(e,i)}}function A1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,i))return;zc.set(i),n.uniformMatrix3fv(this.addr,!1,zc),De(e,i)}}function R1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,i))return;Bc.set(i),n.uniformMatrix4fv(this.addr,!1,Bc),De(e,i)}}function C1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function P1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2iv(this.addr,t),De(e,t)}}function L1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3iv(this.addr,t),De(e,t)}}function I1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4iv(this.addr,t),De(e,t)}}function D1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function U1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2uiv(this.addr,t),De(e,t)}}function N1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3uiv(this.addr,t),De(e,t)}}function O1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4uiv(this.addr,t),De(e,t)}}function F1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Sh:bh;e.setTexture2D(t||r,s)}function B1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||wh,s)}function z1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Th,s)}function H1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Eh,s)}function k1(n){switch(n){case 5126:return b1;case 35664:return S1;case 35665:return E1;case 35666:return w1;case 35674:return T1;case 35675:return A1;case 35676:return R1;case 5124:case 35670:return C1;case 35667:case 35671:return P1;case 35668:case 35672:return L1;case 35669:case 35673:return I1;case 5125:return D1;case 36294:return U1;case 36295:return N1;case 36296:return O1;case 35678:case 36198:case 36298:case 36306:case 35682:return F1;case 35679:case 36299:case 36307:return B1;case 35680:case 36300:case 36308:case 36293:return z1;case 36289:case 36303:case 36311:case 36292:return H1}}function V1(n,t){n.uniform1fv(this.addr,t)}function G1(n,t){let e=Ps(t,this.size,2);n.uniform2fv(this.addr,e)}function W1(n,t){let e=Ps(t,this.size,3);n.uniform3fv(this.addr,e)}function X1(n,t){let e=Ps(t,this.size,4);n.uniform4fv(this.addr,e)}function q1(n,t){let e=Ps(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Y1(n,t){let e=Ps(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Z1(n,t){let e=Ps(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function J1(n,t){n.uniform1iv(this.addr,t)}function $1(n,t){n.uniform2iv(this.addr,t)}function K1(n,t){n.uniform3iv(this.addr,t)}function j1(n,t){n.uniform4iv(this.addr,t)}function Q1(n,t){n.uniform1uiv(this.addr,t)}function tm(n,t){n.uniform2uiv(this.addr,t)}function em(n,t){n.uniform3uiv(this.addr,t)}function nm(n,t){n.uniform4uiv(this.addr,t)}function im(n,t,e){let i=this.cache,s=t.length,r=ko(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||bh,r[o])}function sm(n,t,e){let i=this.cache,s=t.length,r=ko(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||wh,r[o])}function rm(n,t,e){let i=this.cache,s=t.length,r=ko(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Th,r[o])}function om(n,t,e){let i=this.cache,s=t.length,r=ko(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Eh,r[o])}function am(n){switch(n){case 5126:return V1;case 35664:return G1;case 35665:return W1;case 35666:return X1;case 35674:return q1;case 35675:return Y1;case 35676:return Z1;case 5124:case 35670:return J1;case 35667:case 35671:return $1;case 35668:case 35672:return K1;case 35669:case 35673:return j1;case 5125:return Q1;case 36294:return tm;case 36295:return em;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return sm;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return om}}var h0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=k1(e.type)}},u0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=am(e.type)}},d0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},qa=/(\w+)(\])?(\[|\.)?/g;function kc(n,t){n.seq.push(t),n.map[t.id]=t}function lm(n,t,e){let i=n.name,s=i.length;for(qa.lastIndex=0;;){let r=qa.exec(i),o=qa.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){kc(e,c===void 0?new h0(a,n,t):new u0(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new d0(a),kc(e,u)),e=u}}}var xs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);lm(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Vc(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var cm=37297,hm=0;function um(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function dm(n){let t=ie.getPrimaries(ie.workingColorSpace),e=ie.getPrimaries(n),i;switch(t===e?i="":t===ho&&e===co?i="LinearDisplayP3ToLinearSRGB":t===co&&e===ho&&(i="LinearSRGBToLinearDisplayP3"),n){case Yn:case Ho:return[i,"LinearTransferOETF"];case ue:case Y0:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Gc(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+um(n.getShaderSource(t),o)}else return s}function fm(n,t){let e=dm(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function pm(n,t){let e;switch(t){case Uu:e="Linear";break;case Nu:e="Reinhard";break;case Ou:e="OptimizedCineon";break;case Fu:e="ACESFilmic";break;case Bu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function mm(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Js).join(`
`)}function gm(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function _m(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Js(n){return n!==""}function Wc(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xc(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xm=/^[ \t]*#include +<([\w\d./]+)>/gm;function f0(n){return n.replace(xm,ym)}var vm=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function ym(n,t){let e=Wt[t];if(e===void 0){let i=vm.get(t);if(i!==void 0)e=Wt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return f0(e)}var Mm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qc(n){return n.replace(Mm,bm)}function bm(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yc(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Sm(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===oh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===V0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function Em(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case vs:case ys:t="ENVMAP_TYPE_CUBE";break;case zo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wm(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ys&&(t="ENVMAP_MODE_REFRACTION"),t}function Tm(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ah:t="ENVMAP_BLENDING_MULTIPLY";break;case Iu:t="ENVMAP_BLENDING_MIX";break;case Du:t="ENVMAP_BLENDING_ADD";break}return t}function Am(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Rm(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Sm(e),c=Em(e),h=wm(e),u=Tm(e),d=Am(e),f=e.isWebGL2?"":mm(e),_=gm(r),g=s.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Js).join(`
`),m.length>0&&(m+=`
`),p=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Js).join(`
`),p.length>0&&(p+=`
`)):(m=[Yc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),p=[f,Yc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?Wt.tonemapping_pars_fragment:"",e.toneMapping!==ci?pm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,fm("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Js).join(`
`)),o=f0(o),o=Wc(o,e),o=Xc(o,e),a=f0(a),a=Wc(a,e),a=Xc(a,e),o=qc(o),a=qc(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=y+m+o,b=y+p+a,w=Vc(s,s.VERTEX_SHADER,x),T=Vc(s,s.FRAGMENT_SHADER,b);s.attachShader(g,w),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function L(F){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(g).trim(),j=s.getShaderInfoLog(w).trim(),P=s.getShaderInfoLog(T).trim(),V=!0,C=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,w,T);else{let D=Gc(s,w,"vertex"),B=Gc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+H+`
`+D+`
`+B)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(j===""||P==="")&&(C=!1);C&&(F.diagnostics={runnable:V,programLog:H,vertexShader:{log:j,prefix:m},fragmentShader:{log:P,prefix:p}})}s.deleteShader(w),s.deleteShader(T),O=new xs(s,g),v=_m(s,g)}let O;this.getUniforms=function(){return O===void 0&&L(this),O};let v;this.getAttributes=function(){return v===void 0&&L(this),v};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,cm)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hm++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=T,this}var Cm=0,p0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new m0(t),e.set(t,i)),i}},m0=class{constructor(t){this.id=Cm++,this.code=t,this.usedTimes=0}};function Pm(n,t,e,i,s,r,o){let a=new ir,l=new p0,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return v===0?"uv":`uv${v}`}function m(v,E,F,H,j){let P=H.fog,V=j.geometry,C=v.isMeshStandardMaterial?H.environment:null,D=(v.isMeshStandardMaterial?e:t).get(v.envMap||C),B=D&&D.mapping===zo?D.image.height:null,N=_[v.type];v.precision!==null&&(f=s.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let k=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,W=k!==void 0?k.length:0,nt=0;V.morphAttributes.position!==void 0&&(nt=1),V.morphAttributes.normal!==void 0&&(nt=2),V.morphAttributes.color!==void 0&&(nt=3);let G,J,et,bt;if(N){let Ke=Cn[N];G=Ke.vertexShader,J=Ke.fragmentShader}else G=v.vertexShader,J=v.fragmentShader,l.update(v),et=l.getVertexShaderID(v),bt=l.getFragmentShaderID(v);let _t=n.getRenderTarget(),Lt=j.isInstancedMesh===!0,vt=j.isBatchedMesh===!0,Tt=!!v.map,St=!!v.matcap,I=!!D,ot=!!v.aoMap,K=!!v.lightMap,lt=!!v.bumpMap,tt=!!v.normalMap,wt=!!v.displacementMap,gt=!!v.emissiveMap,ct=!!v.metalnessMap,At=!!v.roughnessMap,Vt=v.anisotropy>0,oe=v.clearcoat>0,A=v.iridescence>0,M=v.sheen>0,X=v.transmission>0,at=Vt&&!!v.anisotropyMap,st=oe&&!!v.clearcoatMap,ht=oe&&!!v.clearcoatNormalMap,Rt=oe&&!!v.clearcoatRoughnessMap,ft=A&&!!v.iridescenceMap,xt=A&&!!v.iridescenceThicknessMap,Nt=M&&!!v.sheenColorMap,ee=M&&!!v.sheenRoughnessMap,dt=!!v.specularMap,ne=!!v.specularColorMap,Ht=!!v.specularIntensityMap,Ot=X&&!!v.transmissionMap,Pt=X&&!!v.thicknessMap,Et=!!v.gradientMap,Jt=!!v.alphaMap,U=v.alphaTest>0,yt=!!v.alphaHash,ut=!!v.extensions,Q=!!V.attributes.uv1,pt=!!V.attributes.uv2,Dt=!!V.attributes.uv3,Qt=ci;return v.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(Qt=n.toneMapping),{isWebGL2:h,shaderID:N,shaderType:v.type,shaderName:v.name,vertexShader:G,fragmentShader:J,defines:v.defines,customVertexShaderID:et,customFragmentShaderID:bt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:vt,instancing:Lt,instancingColor:Lt&&j.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:_t===null?n.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:Yn,map:Tt,matcap:St,envMap:I,envMapMode:I&&D.mapping,envMapCubeUVHeight:B,aoMap:ot,lightMap:K,bumpMap:lt,normalMap:tt,displacementMap:d&&wt,emissiveMap:gt,normalMapObjectSpace:tt&&v.normalMapType===Zu,normalMapTangentSpace:tt&&v.normalMapType===q0,metalnessMap:ct,roughnessMap:At,anisotropy:Vt,anisotropyMap:at,clearcoat:oe,clearcoatMap:st,clearcoatNormalMap:ht,clearcoatRoughnessMap:Rt,iridescence:A,iridescenceMap:ft,iridescenceThicknessMap:xt,sheen:M,sheenColorMap:Nt,sheenRoughnessMap:ee,specularMap:dt,specularColorMap:ne,specularIntensityMap:Ht,transmission:X,transmissionMap:Ot,thicknessMap:Pt,gradientMap:Et,opaque:v.transparent===!1&&v.blending===gs,alphaMap:Jt,alphaTest:U,alphaHash:yt,combine:v.combine,mapUv:Tt&&g(v.map.channel),aoMapUv:ot&&g(v.aoMap.channel),lightMapUv:K&&g(v.lightMap.channel),bumpMapUv:lt&&g(v.bumpMap.channel),normalMapUv:tt&&g(v.normalMap.channel),displacementMapUv:wt&&g(v.displacementMap.channel),emissiveMapUv:gt&&g(v.emissiveMap.channel),metalnessMapUv:ct&&g(v.metalnessMap.channel),roughnessMapUv:At&&g(v.roughnessMap.channel),anisotropyMapUv:at&&g(v.anisotropyMap.channel),clearcoatMapUv:st&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:ht&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:ee&&g(v.sheenRoughnessMap.channel),specularMapUv:dt&&g(v.specularMap.channel),specularColorMapUv:ne&&g(v.specularColorMap.channel),specularIntensityMapUv:Ht&&g(v.specularIntensityMap.channel),transmissionMapUv:Ot&&g(v.transmissionMap.channel),thicknessMapUv:Pt&&g(v.thicknessMap.channel),alphaMapUv:Jt&&g(v.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(tt||Vt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,vertexUv1s:Q,vertexUv2s:pt,vertexUv3s:Dt,pointsUvs:j.isPoints===!0&&!!V.attributes.uv&&(Tt||Jt),fog:!!P,useFog:v.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:j.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:nt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Tt&&v.map.isVideoTexture===!0&&ie.getTransfer(v.map.colorSpace)===ce,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ze,flipSided:v.side===ge,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:ut&&v.extensions.derivatives===!0,extensionFragDepth:ut&&v.extensions.fragDepth===!0,extensionDrawBuffers:ut&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:ut&&v.extensions.shaderTextureLOD===!0,rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function p(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let F in v.defines)E.push(F),E.push(v.defines[F]);return v.isRawShaderMaterial===!1&&(y(E,v),x(E,v),E.push(n.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function y(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapCubeUVHeight),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.morphAttributeCount),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function x(v,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function b(v){let E=_[v.type],F;if(E){let H=Cn[E];F=vd.clone(H.uniforms)}else F=v.uniforms;return F}function w(v,E){let F;for(let H=0,j=c.length;H<j;H++){let P=c[H];if(P.cacheKey===E){F=P,++F.usedTimes;break}}return F===void 0&&(F=new Rm(n,E,v,r),c.push(F)),F}function T(v){if(--v.usedTimes===0){let E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),v.destroy()}}function L(v){l.remove(v)}function O(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:w,releaseProgram:T,releaseShaderCache:L,programs:c,dispose:O}}function Lm(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function Im(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Zc(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Jc(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,_,g,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=_,p.renderOrder=u.renderOrder,p.z=g,p.group=m),t++,p}function a(u,d,f,_,g,m){let p=o(u,d,f,_,g,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,_,g,m){let p=o(u,d,f,_,g,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Im),i.length>1&&i.sort(d||Zc),s.length>1&&s.sort(d||Zc)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Dm(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Jc,n.set(i,[o])):s>=r.length?(o=new Jc,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Um(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Zt};break;case"SpotLight":e={position:new R,direction:new R,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new R,halfWidth:new R,halfHeight:new R};break}return n[t.id]=e,e}}}function Nm(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Om=0;function Fm(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Bm(n,t){let e=new Um,i=Nm(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new R);let r=new R,o=new Ee,a=new Ee;function l(h,u){let d=0,f=0,_=0;for(let H=0;H<9;H++)s.probe[H].set(0,0,0);let g=0,m=0,p=0,y=0,x=0,b=0,w=0,T=0,L=0,O=0,v=0;h.sort(Fm);let E=u===!0?Math.PI:1;for(let H=0,j=h.length;H<j;H++){let P=h[H],V=P.color,C=P.intensity,D=P.distance,B=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=V.r*C*E,f+=V.g*C*E,_+=V.b*C*E;else if(P.isLightProbe){for(let N=0;N<9;N++)s.probe[N].addScaledVector(P.sh.coefficients[N],C);v++}else if(P.isDirectionalLight){let N=e.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity*E),P.castShadow){let k=P.shadow,W=i.get(P);W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,s.directionalShadow[g]=W,s.directionalShadowMap[g]=B,s.directionalShadowMatrix[g]=P.shadow.matrix,b++}s.directional[g]=N,g++}else if(P.isSpotLight){let N=e.get(P);N.position.setFromMatrixPosition(P.matrixWorld),N.color.copy(V).multiplyScalar(C*E),N.distance=D,N.coneCos=Math.cos(P.angle),N.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),N.decay=P.decay,s.spot[p]=N;let k=P.shadow;if(P.map&&(s.spotLightMap[L]=P.map,L++,k.updateMatrices(P),P.castShadow&&O++),s.spotLightMatrix[p]=k.matrix,P.castShadow){let W=i.get(P);W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,s.spotShadow[p]=W,s.spotShadowMap[p]=B,T++}p++}else if(P.isRectAreaLight){let N=e.get(P);N.color.copy(V).multiplyScalar(C),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),s.rectArea[y]=N,y++}else if(P.isPointLight){let N=e.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity*E),N.distance=P.distance,N.decay=P.decay,P.castShadow){let k=P.shadow,W=i.get(P);W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,W.shadowCameraNear=k.camera.near,W.shadowCameraFar=k.camera.far,s.pointShadow[m]=W,s.pointShadowMap[m]=B,s.pointShadowMatrix[m]=P.shadow.matrix,w++}s.point[m]=N,m++}else if(P.isHemisphereLight){let N=e.get(P);N.skyColor.copy(P.color).multiplyScalar(C*E),N.groundColor.copy(P.groundColor).multiplyScalar(C*E),s.hemi[x]=N,x++}}y>0&&(t.isWebGL2||n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_FLOAT_1,s.rectAreaLTC2=mt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_HALF_1,s.rectAreaLTC2=mt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=_;let F=s.hash;(F.directionalLength!==g||F.pointLength!==m||F.spotLength!==p||F.rectAreaLength!==y||F.hemiLength!==x||F.numDirectionalShadows!==b||F.numPointShadows!==w||F.numSpotShadows!==T||F.numSpotMaps!==L||F.numLightProbes!==v)&&(s.directional.length=g,s.spot.length=p,s.rectArea.length=y,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=w,s.pointShadowMap.length=w,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=w,s.spotLightMatrix.length=T+L-O,s.spotLightMap.length=L,s.numSpotLightShadowsWithMaps=O,s.numLightProbes=v,F.directionalLength=g,F.pointLength=m,F.spotLength=p,F.rectAreaLength=y,F.hemiLength=x,F.numDirectionalShadows=b,F.numPointShadows=w,F.numSpotShadows=T,F.numSpotMaps=L,F.numLightProbes=v,s.version=Om++)}function c(h,u){let d=0,f=0,_=0,g=0,m=0,p=u.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let b=h[y];if(b.isDirectionalLight){let w=s.directional[d];w.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),d++}else if(b.isSpotLight){let w=s.spot[_];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),_++}else if(b.isRectAreaLight){let w=s.rectArea[g];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),a.identity(),o.copy(b.matrixWorld),o.premultiply(p),a.extractRotation(o),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let w=s.point[f];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let w=s.hemi[m];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:s}}function $c(n,t){let e=new Bm(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function l(u){e.setup(i,u)}function c(u){e.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function zm(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),l;return a===void 0?(l=new $c(n,t),e.set(r,[l])):o>=a.length?(l=new $c(n,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:i,dispose:s}}var rr=class extends pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},g0=class extends pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Hm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,km=`uniform sampler2D shadow_pass;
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
}`;function Vm(n,t,e){let i=new sr,s=new rt,r=new rt,o=new le,a=new rr({depthPacking:X0}),l=new g0,c={},h=e.maxTextureSize,u={[di]:ge,[ge]:di,[Ze]:Ze},d=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Hm,fragmentShader:km}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new ve;_.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new zt(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oh;let p=this.type;this.render=function(w,T,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let O=n.getRenderTarget(),v=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),F=n.state;F.setBlending(li),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=p!==Wn&&this.type===Wn,j=p===Wn&&this.type!==Wn;for(let P=0,V=w.length;P<V;P++){let C=w[P],D=C.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",C,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let B=D.getFrameExtents();if(s.multiply(B),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,D.mapSize.y=r.y)),D.map===null||H===!0||j===!0){let k=this.type!==Wn?{minFilter:He,magFilter:He}:{};D.map!==null&&D.map.dispose(),D.map=new Zn(s.x,s.y,k),D.map.texture.name=C.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();let N=D.getViewportCount();for(let k=0;k<N;k++){let W=D.getViewport(k);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),F.viewport(o),D.updateMatrices(C,k),i=D.getFrustum(),b(T,L,D.camera,C,this.type)}D.isPointLightShadow!==!0&&this.type===Wn&&y(D,L),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(O,v,E)};function y(w,T){let L=t.update(g);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Zn(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,L,d,g,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,L,f,g,null)}function x(w,T,L,O){let v=null,E=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)v=E;else if(v=L.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let F=v.uuid,H=T.uuid,j=c[F];j===void 0&&(j={},c[F]=j);let P=j[H];P===void 0&&(P=v.clone(),j[H]=P),v=P}if(v.visible=T.visible,v.wireframe=T.wireframe,O===Wn?v.side=T.shadowSide!==null?T.shadowSide:T.side:v.side=T.shadowSide!==null?T.shadowSide:u[T.side],v.alphaMap=T.alphaMap,v.alphaTest=T.alphaTest,v.map=T.map,v.clipShadows=T.clipShadows,v.clippingPlanes=T.clippingPlanes,v.clipIntersection=T.clipIntersection,v.displacementMap=T.displacementMap,v.displacementScale=T.displacementScale,v.displacementBias=T.displacementBias,v.wireframeLinewidth=T.wireframeLinewidth,v.linewidth=T.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let F=n.properties.get(v);F.light=L}return v}function b(w,T,L,O,v){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===Wn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let H=t.update(w),j=w.material;if(Array.isArray(j)){let P=H.groups;for(let V=0,C=P.length;V<C;V++){let D=P[V],B=j[D.materialIndex];if(B&&B.visible){let N=x(w,B,O,v);w.onBeforeShadow(n,w,T,L,H,N,D),n.renderBufferDirect(L,null,H,N,w,D),w.onAfterShadow(n,w,T,L,H,N,D)}}}else if(j.visible){let P=x(w,j,O,v);w.onBeforeShadow(n,w,T,L,H,P,null),n.renderBufferDirect(L,null,H,P,w,null),w.onAfterShadow(n,w,T,L,H,P,null)}}let F=w.children;for(let H=0,j=F.length;H<j;H++)b(F[H],T,L,O,v)}}function Gm(n,t,e){let i=e.isWebGL2;function s(){let U=!1,yt=new le,ut=null,Q=new le(0,0,0,0);return{setMask:function(pt){ut!==pt&&!U&&(n.colorMask(pt,pt,pt,pt),ut=pt)},setLocked:function(pt){U=pt},setClear:function(pt,Dt,Qt,Ue,Ke){Ke===!0&&(pt*=Ue,Dt*=Ue,Qt*=Ue),yt.set(pt,Dt,Qt,Ue),Q.equals(yt)===!1&&(n.clearColor(pt,Dt,Qt,Ue),Q.copy(yt))},reset:function(){U=!1,ut=null,Q.set(-1,0,0,0)}}}function r(){let U=!1,yt=null,ut=null,Q=null;return{setTest:function(pt){pt?vt(n.DEPTH_TEST):Tt(n.DEPTH_TEST)},setMask:function(pt){yt!==pt&&!U&&(n.depthMask(pt),yt=pt)},setFunc:function(pt){if(ut!==pt){switch(pt){case wu:n.depthFunc(n.NEVER);break;case Tu:n.depthFunc(n.ALWAYS);break;case Au:n.depthFunc(n.LESS);break;case ro:n.depthFunc(n.LEQUAL);break;case Ru:n.depthFunc(n.EQUAL);break;case Cu:n.depthFunc(n.GEQUAL);break;case Pu:n.depthFunc(n.GREATER);break;case Lu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=pt}},setLocked:function(pt){U=pt},setClear:function(pt){Q!==pt&&(n.clearDepth(pt),Q=pt)},reset:function(){U=!1,yt=null,ut=null,Q=null}}}function o(){let U=!1,yt=null,ut=null,Q=null,pt=null,Dt=null,Qt=null,Ue=null,Ke=null;return{setTest:function(ae){U||(ae?vt(n.STENCIL_TEST):Tt(n.STENCIL_TEST))},setMask:function(ae){yt!==ae&&!U&&(n.stencilMask(ae),yt=ae)},setFunc:function(ae,je,Rn){(ut!==ae||Q!==je||pt!==Rn)&&(n.stencilFunc(ae,je,Rn),ut=ae,Q=je,pt=Rn)},setOp:function(ae,je,Rn){(Dt!==ae||Qt!==je||Ue!==Rn)&&(n.stencilOp(ae,je,Rn),Dt=ae,Qt=je,Ue=Rn)},setLocked:function(ae){U=ae},setClear:function(ae){Ke!==ae&&(n.clearStencil(ae),Ke=ae)},reset:function(){U=!1,yt=null,ut=null,Q=null,pt=null,Dt=null,Qt=null,Ue=null,Ke=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,d={},f={},_=new WeakMap,g=[],m=null,p=!1,y=null,x=null,b=null,w=null,T=null,L=null,O=null,v=new Zt(0,0,0),E=0,F=!1,H=null,j=null,P=null,V=null,C=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,N=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=N>=1):k.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=N>=2);let W=null,nt={},G=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),et=new le().fromArray(G),bt=new le().fromArray(J);function _t(U,yt,ut,Q){let pt=new Uint8Array(4),Dt=n.createTexture();n.bindTexture(U,Dt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qt=0;Qt<ut;Qt++)i&&(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)?n.texImage3D(yt,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(yt+Qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return Dt}let Lt={};Lt[n.TEXTURE_2D]=_t(n.TEXTURE_2D,n.TEXTURE_2D,1),Lt[n.TEXTURE_CUBE_MAP]=_t(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Lt[n.TEXTURE_2D_ARRAY]=_t(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Lt[n.TEXTURE_3D]=_t(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),vt(n.DEPTH_TEST),l.setFunc(ro),gt(!1),ct(Cl),vt(n.CULL_FACE),tt(li);function vt(U){d[U]!==!0&&(n.enable(U),d[U]=!0)}function Tt(U){d[U]!==!1&&(n.disable(U),d[U]=!1)}function St(U,yt){return f[U]!==yt?(n.bindFramebuffer(U,yt),f[U]=yt,i&&(U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=yt),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=yt)),!0):!1}function I(U,yt){let ut=g,Q=!1;if(U)if(ut=_.get(yt),ut===void 0&&(ut=[],_.set(yt,ut)),U.isWebGLMultipleRenderTargets){let pt=U.texture;if(ut.length!==pt.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let Dt=0,Qt=pt.length;Dt<Qt;Dt++)ut[Dt]=n.COLOR_ATTACHMENT0+Dt;ut.length=pt.length,Q=!0}}else ut[0]!==n.COLOR_ATTACHMENT0&&(ut[0]=n.COLOR_ATTACHMENT0,Q=!0);else ut[0]!==n.BACK&&(ut[0]=n.BACK,Q=!0);Q&&(e.isWebGL2?n.drawBuffers(ut):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ut))}function ot(U){return m!==U?(n.useProgram(U),m=U,!0):!1}let K={[Pi]:n.FUNC_ADD,[hu]:n.FUNC_SUBTRACT,[uu]:n.FUNC_REVERSE_SUBTRACT};if(i)K[Dl]=n.MIN,K[Ul]=n.MAX;else{let U=t.get("EXT_blend_minmax");U!==null&&(K[Dl]=U.MIN_EXT,K[Ul]=U.MAX_EXT)}let lt={[du]:n.ZERO,[fu]:n.ONE,[pu]:n.SRC_COLOR,[ja]:n.SRC_ALPHA,[yu]:n.SRC_ALPHA_SATURATE,[xu]:n.DST_COLOR,[gu]:n.DST_ALPHA,[mu]:n.ONE_MINUS_SRC_COLOR,[Qa]:n.ONE_MINUS_SRC_ALPHA,[vu]:n.ONE_MINUS_DST_COLOR,[_u]:n.ONE_MINUS_DST_ALPHA,[Mu]:n.CONSTANT_COLOR,[bu]:n.ONE_MINUS_CONSTANT_COLOR,[Su]:n.CONSTANT_ALPHA,[Eu]:n.ONE_MINUS_CONSTANT_ALPHA};function tt(U,yt,ut,Q,pt,Dt,Qt,Ue,Ke,ae){if(U===li){p===!0&&(Tt(n.BLEND),p=!1);return}if(p===!1&&(vt(n.BLEND),p=!0),U!==cu){if(U!==y||ae!==F){if((x!==Pi||T!==Pi)&&(n.blendEquation(n.FUNC_ADD),x=Pi,T=Pi),ae)switch(U){case gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pl:n.blendFunc(n.ONE,n.ONE);break;case Ll:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Il:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ll:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Il:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,w=null,L=null,O=null,v.set(0,0,0),E=0,y=U,F=ae}return}pt=pt||yt,Dt=Dt||ut,Qt=Qt||Q,(yt!==x||pt!==T)&&(n.blendEquationSeparate(K[yt],K[pt]),x=yt,T=pt),(ut!==b||Q!==w||Dt!==L||Qt!==O)&&(n.blendFuncSeparate(lt[ut],lt[Q],lt[Dt],lt[Qt]),b=ut,w=Q,L=Dt,O=Qt),(Ue.equals(v)===!1||Ke!==E)&&(n.blendColor(Ue.r,Ue.g,Ue.b,Ke),v.copy(Ue),E=Ke),y=U,F=!1}function wt(U,yt){U.side===Ze?Tt(n.CULL_FACE):vt(n.CULL_FACE);let ut=U.side===ge;yt&&(ut=!ut),gt(ut),U.blending===gs&&U.transparent===!1?tt(li):tt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),a.setMask(U.colorWrite);let Q=U.stencilWrite;c.setTest(Q),Q&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Vt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?vt(n.SAMPLE_ALPHA_TO_COVERAGE):Tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function gt(U){H!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),H=U)}function ct(U){U!==au?(vt(n.CULL_FACE),U!==j&&(U===Cl?n.cullFace(n.BACK):U===lu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Tt(n.CULL_FACE),j=U}function At(U){U!==P&&(B&&n.lineWidth(U),P=U)}function Vt(U,yt,ut){U?(vt(n.POLYGON_OFFSET_FILL),(V!==yt||C!==ut)&&(n.polygonOffset(yt,ut),V=yt,C=ut)):Tt(n.POLYGON_OFFSET_FILL)}function oe(U){U?vt(n.SCISSOR_TEST):Tt(n.SCISSOR_TEST)}function A(U){U===void 0&&(U=n.TEXTURE0+D-1),W!==U&&(n.activeTexture(U),W=U)}function M(U,yt,ut){ut===void 0&&(W===null?ut=n.TEXTURE0+D-1:ut=W);let Q=nt[ut];Q===void 0&&(Q={type:void 0,texture:void 0},nt[ut]=Q),(Q.type!==U||Q.texture!==yt)&&(W!==ut&&(n.activeTexture(ut),W=ut),n.bindTexture(U,yt||Lt[U]),Q.type=U,Q.texture=yt)}function X(){let U=nt[W];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function at(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Nt(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ht(U){et.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),et.copy(U))}function Ot(U){bt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),bt.copy(U))}function Pt(U,yt){let ut=u.get(yt);ut===void 0&&(ut=new WeakMap,u.set(yt,ut));let Q=ut.get(U);Q===void 0&&(Q=n.getUniformBlockIndex(yt,U.name),ut.set(U,Q))}function Et(U,yt){let Q=u.get(yt).get(U);h.get(yt)!==Q&&(n.uniformBlockBinding(yt,Q,U.__bindingPointIndex),h.set(yt,Q))}function Jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},W=null,nt={},f={},_=new WeakMap,g=[],m=null,p=!1,y=null,x=null,b=null,w=null,T=null,L=null,O=null,v=new Zt(0,0,0),E=0,F=!1,H=null,j=null,P=null,V=null,C=null,et.set(0,0,n.canvas.width,n.canvas.height),bt.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:vt,disable:Tt,bindFramebuffer:St,drawBuffers:I,useProgram:ot,setBlending:tt,setMaterial:wt,setFlipSided:gt,setCullFace:ct,setLineWidth:At,setPolygonOffset:Vt,setScissorTest:oe,activeTexture:A,bindTexture:M,unbindTexture:X,compressedTexImage2D:at,compressedTexImage3D:st,texImage2D:dt,texImage3D:ne,updateUBOMapping:Pt,uniformBlockBinding:Et,texStorage2D:Nt,texStorage3D:ee,texSubImage2D:ht,texSubImage3D:Rt,compressedTexSubImage2D:ft,compressedTexSubImage3D:xt,scissor:Ht,viewport:Ot,reset:Jt}}function Wm(n,t,e,i,s,r,o){let a=s.isWebGL2,l=s.maxTextures,c=s.maxCubemapSize,h=s.maxTextureSize,u=s.maxSamples,d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),_=new WeakMap,g,m=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(A,M){return p?new OffscreenCanvas(A,M):fo("canvas")}function x(A,M,X,at){let st=1;if((A.width>at||A.height>at)&&(st=at/Math.max(A.width,A.height)),st<1||M===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let ht=M?r0:Math.floor,Rt=ht(st*A.width),ft=ht(st*A.height);g===void 0&&(g=y(Rt,ft));let xt=X?y(Rt,ft):g;return xt.width=Rt,xt.height=ft,xt.getContext("2d").drawImage(A,0,0,Rt,ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+Rt+"x"+ft+")."),xt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function b(A){return fc(A.width)&&fc(A.height)}function w(A){return a?!1:A.wrapS!==Mn||A.wrapT!==Mn||A.minFilter!==He&&A.minFilter!==Pe}function T(A,M){return A.generateMipmaps&&M&&A.minFilter!==He&&A.minFilter!==Pe}function L(A){n.generateMipmap(A)}function O(A,M,X,at,st=!1){if(a===!1)return M;if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ht=M;if(M===n.RED&&(X===n.FLOAT&&(ht=n.R32F),X===n.HALF_FLOAT&&(ht=n.R16F),X===n.UNSIGNED_BYTE&&(ht=n.R8)),M===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ht=n.R8UI),X===n.UNSIGNED_SHORT&&(ht=n.R16UI),X===n.UNSIGNED_INT&&(ht=n.R32UI),X===n.BYTE&&(ht=n.R8I),X===n.SHORT&&(ht=n.R16I),X===n.INT&&(ht=n.R32I)),M===n.RG&&(X===n.FLOAT&&(ht=n.RG32F),X===n.HALF_FLOAT&&(ht=n.RG16F),X===n.UNSIGNED_BYTE&&(ht=n.RG8)),M===n.RGBA){let Rt=st?lo:ie.getTransfer(at);X===n.FLOAT&&(ht=n.RGBA32F),X===n.HALF_FLOAT&&(ht=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ht=Rt===ce?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(ht=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ht=n.RGB5_A1)}return(ht===n.R16F||ht===n.R32F||ht===n.RG16F||ht===n.RG32F||ht===n.RGBA16F||ht===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function v(A,M,X){return T(A,X)===!0||A.isFramebufferTexture&&A.minFilter!==He&&A.minFilter!==Pe?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function E(A){return A===He||A===Nl||A===ga?n.NEAREST:n.LINEAR}function F(A){let M=A.target;M.removeEventListener("dispose",F),j(M),M.isVideoTexture&&_.delete(M)}function H(A){let M=A.target;M.removeEventListener("dispose",H),V(M)}function j(A){let M=i.get(A);if(M.__webglInit===void 0)return;let X=A.source,at=m.get(X);if(at){let st=at[M.__cacheKey];st.usedTimes--,st.usedTimes===0&&P(A),Object.keys(at).length===0&&m.delete(X)}i.remove(A)}function P(A){let M=i.get(A);n.deleteTexture(M.__webglTexture);let X=A.source,at=m.get(X);delete at[M.__cacheKey],o.memory.textures--}function V(A){let M=A.texture,X=i.get(A),at=i.get(M);if(at.__webglTexture!==void 0&&(n.deleteTexture(at.__webglTexture),o.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(X.__webglFramebuffer[st]))for(let ht=0;ht<X.__webglFramebuffer[st].length;ht++)n.deleteFramebuffer(X.__webglFramebuffer[st][ht]);else n.deleteFramebuffer(X.__webglFramebuffer[st]);X.__webglDepthbuffer&&n.deleteRenderbuffer(X.__webglDepthbuffer[st])}else{if(Array.isArray(X.__webglFramebuffer))for(let st=0;st<X.__webglFramebuffer.length;st++)n.deleteFramebuffer(X.__webglFramebuffer[st]);else n.deleteFramebuffer(X.__webglFramebuffer);if(X.__webglDepthbuffer&&n.deleteRenderbuffer(X.__webglDepthbuffer),X.__webglMultisampledFramebuffer&&n.deleteFramebuffer(X.__webglMultisampledFramebuffer),X.__webglColorRenderbuffer)for(let st=0;st<X.__webglColorRenderbuffer.length;st++)X.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(X.__webglColorRenderbuffer[st]);X.__webglDepthRenderbuffer&&n.deleteRenderbuffer(X.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let st=0,ht=M.length;st<ht;st++){let Rt=i.get(M[st]);Rt.__webglTexture&&(n.deleteTexture(Rt.__webglTexture),o.memory.textures--),i.remove(M[st])}i.remove(M),i.remove(A)}let C=0;function D(){C=0}function B(){let A=C;return A>=l&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+l),C+=1,A}function N(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function k(A,M){let X=i.get(A);if(A.isVideoTexture&&Vt(A),A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){let at=A.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{vt(X,A,M);return}}e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+M)}function W(A,M){let X=i.get(A);if(A.version>0&&X.__version!==A.version){vt(X,A,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+M)}function nt(A,M){let X=i.get(A);if(A.version>0&&X.__version!==A.version){vt(X,A,M);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+M)}function G(A,M){let X=i.get(A);if(A.version>0&&X.__version!==A.version){Tt(X,A,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+M)}let J={[Ms]:n.REPEAT,[Mn]:n.CLAMP_TO_EDGE,[n0]:n.MIRRORED_REPEAT},et={[He]:n.NEAREST,[Nl]:n.NEAREST_MIPMAP_NEAREST,[ga]:n.NEAREST_MIPMAP_LINEAR,[Pe]:n.LINEAR,[zu]:n.LINEAR_MIPMAP_NEAREST,[tr]:n.LINEAR_MIPMAP_LINEAR},bt={[Ju]:n.NEVER,[ed]:n.ALWAYS,[$u]:n.LESS,[_h]:n.LEQUAL,[Ku]:n.EQUAL,[td]:n.GEQUAL,[ju]:n.GREATER,[Qu]:n.NOTEQUAL};function _t(A,M,X){if(X?(n.texParameteri(A,n.TEXTURE_WRAP_S,J[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,J[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,J[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,et[M.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,et[M.minFilter])):(n.texParameteri(A,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(A,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(M.wrapS!==Mn||M.wrapT!==Mn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(A,n.TEXTURE_MAG_FILTER,E(M.magFilter)),n.texParameteri(A,n.TEXTURE_MIN_FILTER,E(M.minFilter)),M.minFilter!==He&&M.minFilter!==Pe&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,bt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let at=t.get("EXT_texture_filter_anisotropic");if(M.magFilter===He||M.minFilter!==ga&&M.minFilter!==tr||M.type===Pn&&t.has("OES_texture_float_linear")===!1||a===!1&&M.type===er&&t.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||i.get(M).__currentAnisotropy)&&(n.texParameterf(A,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy)}}function Lt(A,M){let X=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",F));let at=M.source,st=m.get(at);st===void 0&&(st={},m.set(at,st));let ht=N(M);if(ht!==A.__cacheKey){st[ht]===void 0&&(st[ht]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),st[ht].usedTimes++;let Rt=st[A.__cacheKey];Rt!==void 0&&(st[A.__cacheKey].usedTimes--,Rt.usedTimes===0&&P(M)),A.__cacheKey=ht,A.__webglTexture=st[ht].texture}return X}function vt(A,M,X){let at=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(at=n.TEXTURE_3D);let st=Lt(A,M),ht=M.source;e.bindTexture(at,A.__webglTexture,n.TEXTURE0+X);let Rt=i.get(ht);if(ht.version!==Rt.__version||st===!0){e.activeTexture(n.TEXTURE0+X);let ft=ie.getPrimaries(ie.workingColorSpace),xt=M.colorSpace===pn?null:ie.getPrimaries(M.colorSpace),Nt=M.colorSpace===pn||ft===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let ee=w(M)&&b(M.image)===!1,dt=x(M.image,ee,!1,h);dt=oe(M,dt);let ne=b(dt)||a,Ht=r.convert(M.format,M.colorSpace),Ot=r.convert(M.type),Pt=O(M.internalFormat,Ht,Ot,M.colorSpace,M.isVideoTexture);_t(at,M,ne);let Et,Jt=M.mipmaps,U=a&&M.isVideoTexture!==!0&&Pt!==mh,yt=Rt.__version===void 0||st===!0,ut=v(M,dt,ne);if(M.isDepthTexture)Pt=n.DEPTH_COMPONENT,a?M.type===Pn?Pt=n.DEPTH_COMPONENT32F:M.type===ai?Pt=n.DEPTH_COMPONENT24:M.type===Ii?Pt=n.DEPTH24_STENCIL8:Pt=n.DEPTH_COMPONENT16:M.type===Pn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===Di&&Pt===n.DEPTH_COMPONENT&&M.type!==G0&&M.type!==ai&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=ai,Ot=r.convert(M.type)),M.format===bs&&Pt===n.DEPTH_COMPONENT&&(Pt=n.DEPTH_STENCIL,M.type!==Ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=Ii,Ot=r.convert(M.type))),yt&&(U?e.texStorage2D(n.TEXTURE_2D,1,Pt,dt.width,dt.height):e.texImage2D(n.TEXTURE_2D,0,Pt,dt.width,dt.height,0,Ht,Ot,null));else if(M.isDataTexture)if(Jt.length>0&&ne){U&&yt&&e.texStorage2D(n.TEXTURE_2D,ut,Pt,Jt[0].width,Jt[0].height);for(let Q=0,pt=Jt.length;Q<pt;Q++)Et=Jt[Q],U?e.texSubImage2D(n.TEXTURE_2D,Q,0,0,Et.width,Et.height,Ht,Ot,Et.data):e.texImage2D(n.TEXTURE_2D,Q,Pt,Et.width,Et.height,0,Ht,Ot,Et.data);M.generateMipmaps=!1}else U?(yt&&e.texStorage2D(n.TEXTURE_2D,ut,Pt,dt.width,dt.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt.width,dt.height,Ht,Ot,dt.data)):e.texImage2D(n.TEXTURE_2D,0,Pt,dt.width,dt.height,0,Ht,Ot,dt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){U&&yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ut,Pt,Jt[0].width,Jt[0].height,dt.depth);for(let Q=0,pt=Jt.length;Q<pt;Q++)Et=Jt[Q],M.format!==bn?Ht!==null?U?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,Et.width,Et.height,dt.depth,Ht,Et.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,Pt,Et.width,Et.height,dt.depth,0,Et.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?e.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,Et.width,Et.height,dt.depth,Ht,Ot,Et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Q,Pt,Et.width,Et.height,dt.depth,0,Ht,Ot,Et.data)}else{U&&yt&&e.texStorage2D(n.TEXTURE_2D,ut,Pt,Jt[0].width,Jt[0].height);for(let Q=0,pt=Jt.length;Q<pt;Q++)Et=Jt[Q],M.format!==bn?Ht!==null?U?e.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,Et.width,Et.height,Ht,Et.data):e.compressedTexImage2D(n.TEXTURE_2D,Q,Pt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?e.texSubImage2D(n.TEXTURE_2D,Q,0,0,Et.width,Et.height,Ht,Ot,Et.data):e.texImage2D(n.TEXTURE_2D,Q,Pt,Et.width,Et.height,0,Ht,Ot,Et.data)}else if(M.isDataArrayTexture)U?(yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ut,Pt,dt.width,dt.height,dt.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Ht,Ot,dt.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,dt.width,dt.height,dt.depth,0,Ht,Ot,dt.data);else if(M.isData3DTexture)U?(yt&&e.texStorage3D(n.TEXTURE_3D,ut,Pt,dt.width,dt.height,dt.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Ht,Ot,dt.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,dt.width,dt.height,dt.depth,0,Ht,Ot,dt.data);else if(M.isFramebufferTexture){if(yt)if(U)e.texStorage2D(n.TEXTURE_2D,ut,Pt,dt.width,dt.height);else{let Q=dt.width,pt=dt.height;for(let Dt=0;Dt<ut;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,Pt,Q,pt,0,Ht,Ot,null),Q>>=1,pt>>=1}}else if(Jt.length>0&&ne){U&&yt&&e.texStorage2D(n.TEXTURE_2D,ut,Pt,Jt[0].width,Jt[0].height);for(let Q=0,pt=Jt.length;Q<pt;Q++)Et=Jt[Q],U?e.texSubImage2D(n.TEXTURE_2D,Q,0,0,Ht,Ot,Et):e.texImage2D(n.TEXTURE_2D,Q,Pt,Ht,Ot,Et);M.generateMipmaps=!1}else U?(yt&&e.texStorage2D(n.TEXTURE_2D,ut,Pt,dt.width,dt.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ht,Ot,dt)):e.texImage2D(n.TEXTURE_2D,0,Pt,Ht,Ot,dt);T(M,ne)&&L(at),Rt.__version=ht.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Tt(A,M,X){if(M.image.length!==6)return;let at=Lt(A,M),st=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+X);let ht=i.get(st);if(st.version!==ht.__version||at===!0){e.activeTexture(n.TEXTURE0+X);let Rt=ie.getPrimaries(ie.workingColorSpace),ft=M.colorSpace===pn?null:ie.getPrimaries(M.colorSpace),xt=M.colorSpace===pn||Rt===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Nt=M.isCompressedTexture||M.image[0].isCompressedTexture,ee=M.image[0]&&M.image[0].isDataTexture,dt=[];for(let Q=0;Q<6;Q++)!Nt&&!ee?dt[Q]=x(M.image[Q],!1,!0,c):dt[Q]=ee?M.image[Q].image:M.image[Q],dt[Q]=oe(M,dt[Q]);let ne=dt[0],Ht=b(ne)||a,Ot=r.convert(M.format,M.colorSpace),Pt=r.convert(M.type),Et=O(M.internalFormat,Ot,Pt,M.colorSpace),Jt=a&&M.isVideoTexture!==!0,U=ht.__version===void 0||at===!0,yt=v(M,ne,Ht);_t(n.TEXTURE_CUBE_MAP,M,Ht);let ut;if(Nt){Jt&&U&&e.texStorage2D(n.TEXTURE_CUBE_MAP,yt,Et,ne.width,ne.height);for(let Q=0;Q<6;Q++){ut=dt[Q].mipmaps;for(let pt=0;pt<ut.length;pt++){let Dt=ut[pt];M.format!==bn?Ot!==null?Jt?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt,0,0,Dt.width,Dt.height,Ot,Dt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt,Et,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt,0,0,Dt.width,Dt.height,Ot,Pt,Dt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt,Et,Dt.width,Dt.height,0,Ot,Pt,Dt.data)}}}else{ut=M.mipmaps,Jt&&U&&(ut.length>0&&yt++,e.texStorage2D(n.TEXTURE_CUBE_MAP,yt,Et,dt[0].width,dt[0].height));for(let Q=0;Q<6;Q++)if(ee){Jt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,dt[Q].width,dt[Q].height,Ot,Pt,dt[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Et,dt[Q].width,dt[Q].height,0,Ot,Pt,dt[Q].data);for(let pt=0;pt<ut.length;pt++){let Qt=ut[pt].image[Q].image;Jt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt+1,0,0,Qt.width,Qt.height,Ot,Pt,Qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt+1,Et,Qt.width,Qt.height,0,Ot,Pt,Qt.data)}}else{Jt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ot,Pt,dt[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Et,Ot,Pt,dt[Q]);for(let pt=0;pt<ut.length;pt++){let Dt=ut[pt];Jt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt+1,0,0,Ot,Pt,Dt.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt+1,Et,Ot,Pt,Dt.image[Q])}}}T(M,Ht)&&L(n.TEXTURE_CUBE_MAP),ht.__version=st.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function St(A,M,X,at,st,ht){let Rt=r.convert(X.format,X.colorSpace),ft=r.convert(X.type),xt=O(X.internalFormat,Rt,ft,X.colorSpace);if(!i.get(M).__hasExternalTextures){let ee=Math.max(1,M.width>>ht),dt=Math.max(1,M.height>>ht);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,ht,xt,ee,dt,M.depth,0,Rt,ft,null):e.texImage2D(st,ht,xt,ee,dt,0,Rt,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),At(M)?d.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,st,i.get(X).__webglTexture,0,ct(M)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,st,i.get(X).__webglTexture,ht),e.bindFramebuffer(n.FRAMEBUFFER,null)}function I(A,M,X){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer&&!M.stencilBuffer){let at=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(X||At(M)){let st=M.depthTexture;st&&st.isDepthTexture&&(st.type===Pn?at=n.DEPTH_COMPONENT32F:st.type===ai&&(at=n.DEPTH_COMPONENT24));let ht=ct(M);At(M)?d.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,at,M.width,M.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,at,M.width,M.height)}else n.renderbufferStorage(n.RENDERBUFFER,at,M.width,M.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,A)}else if(M.depthBuffer&&M.stencilBuffer){let at=ct(M);X&&At(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,n.DEPTH24_STENCIL8,M.width,M.height):At(M)?d.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,n.DEPTH24_STENCIL8,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,A)}else{let at=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let st=0;st<at.length;st++){let ht=at[st],Rt=r.convert(ht.format,ht.colorSpace),ft=r.convert(ht.type),xt=O(ht.internalFormat,Rt,ft,ht.colorSpace),Nt=ct(M);X&&At(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,xt,M.width,M.height):At(M)?d.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt,xt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,xt,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ot(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),k(M.depthTexture,0);let at=i.get(M.depthTexture).__webglTexture,st=ct(M);if(M.depthTexture.format===Di)At(M)?d.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(M.depthTexture.format===bs)At(M)?d.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function K(A){let M=i.get(A),X=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");ot(M.__webglFramebuffer,A)}else if(X){M.__webglDepthbuffer=[];for(let at=0;at<6;at++)e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[at]),M.__webglDepthbuffer[at]=n.createRenderbuffer(),I(M.__webglDepthbuffer[at],A,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=n.createRenderbuffer(),I(M.__webglDepthbuffer,A,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(A,M,X){let at=i.get(A);M!==void 0&&St(at.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&K(A)}function tt(A){let M=A.texture,X=i.get(A),at=i.get(M);A.addEventListener("dispose",H),A.isWebGLMultipleRenderTargets!==!0&&(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=M.version,o.memory.textures++);let st=A.isWebGLCubeRenderTarget===!0,ht=A.isWebGLMultipleRenderTargets===!0,Rt=b(A)||a;if(st){X.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(a&&M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer[ft]=[];for(let xt=0;xt<M.mipmaps.length;xt++)X.__webglFramebuffer[ft][xt]=n.createFramebuffer()}else X.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(a&&M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer=[];for(let ft=0;ft<M.mipmaps.length;ft++)X.__webglFramebuffer[ft]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(ht)if(s.drawBuffers){let ft=A.texture;for(let xt=0,Nt=ft.length;xt<Nt;xt++){let ee=i.get(ft[xt]);ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&A.samples>0&&At(A)===!1){let ft=ht?M:[M];X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let xt=0;xt<ft.length;xt++){let Nt=ft[xt];X.__webglColorRenderbuffer[xt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[xt]);let ee=r.convert(Nt.format,Nt.colorSpace),dt=r.convert(Nt.type),ne=O(Nt.internalFormat,ee,dt,Nt.colorSpace,A.isXRRenderTarget===!0),Ht=ct(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,ne,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,X.__webglColorRenderbuffer[xt])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),I(X.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(st){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),_t(n.TEXTURE_CUBE_MAP,M,Rt);for(let ft=0;ft<6;ft++)if(a&&M.mipmaps&&M.mipmaps.length>0)for(let xt=0;xt<M.mipmaps.length;xt++)St(X.__webglFramebuffer[ft][xt],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,xt);else St(X.__webglFramebuffer[ft],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);T(M,Rt)&&L(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ht){let ft=A.texture;for(let xt=0,Nt=ft.length;xt<Nt;xt++){let ee=ft[xt],dt=i.get(ee);e.bindTexture(n.TEXTURE_2D,dt.__webglTexture),_t(n.TEXTURE_2D,ee,Rt),St(X.__webglFramebuffer,A,ee,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,0),T(ee,Rt)&&L(n.TEXTURE_2D)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(a?ft=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ft,at.__webglTexture),_t(ft,M,Rt),a&&M.mipmaps&&M.mipmaps.length>0)for(let xt=0;xt<M.mipmaps.length;xt++)St(X.__webglFramebuffer[xt],A,M,n.COLOR_ATTACHMENT0,ft,xt);else St(X.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,ft,0);T(M,Rt)&&L(ft),e.unbindTexture()}A.depthBuffer&&K(A)}function wt(A){let M=b(A)||a,X=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let at=0,st=X.length;at<st;at++){let ht=X[at];if(T(ht,M)){let Rt=A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ft=i.get(ht).__webglTexture;e.bindTexture(Rt,ft),L(Rt),e.unbindTexture()}}}function gt(A){if(a&&A.samples>0&&At(A)===!1){let M=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],X=A.width,at=A.height,st=n.COLOR_BUFFER_BIT,ht=[],Rt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=i.get(A),xt=A.isWebGLMultipleRenderTargets===!0;if(xt)for(let Nt=0;Nt<M.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let Nt=0;Nt<M.length;Nt++){ht.push(n.COLOR_ATTACHMENT0+Nt),A.depthBuffer&&ht.push(Rt);let ee=ft.__ignoreDepthValues!==void 0?ft.__ignoreDepthValues:!1;if(ee===!1&&(A.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),xt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ft.__webglColorRenderbuffer[Nt]),ee===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Rt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Rt])),xt){let dt=i.get(M[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,dt,0)}n.blitFramebuffer(0,0,X,at,0,0,X,at,st,n.NEAREST),f&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ht)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xt)for(let Nt=0;Nt<M.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,ft.__webglColorRenderbuffer[Nt]);let ee=i.get(M[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,ee,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}}function ct(A){return Math.min(u,A.samples)}function At(A){let M=i.get(A);return a&&A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Vt(A){let M=o.render.frame;_.get(A)!==M&&(_.set(A,M),A.update())}function oe(A,M){let X=A.colorSpace,at=A.format,st=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===i0||X!==Yn&&X!==pn&&(ie.getTransfer(X)===ce?a===!1?t.has("EXT_sRGB")===!0&&at===bn?(A.format=i0,A.minFilter=Pe,A.generateMipmaps=!1):M=po.sRGBToLinear(M):(at!==bn||st!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),M}this.allocateTextureUnit=B,this.resetTextureUnits=D,this.setTexture2D=k,this.setTexture2DArray=W,this.setTexture3D=nt,this.setTextureCube=G,this.rebindTextures=lt,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=St,this.useMultisampledRTT=At}function Xm(n,t,e){let i=e.isWebGL2;function s(r,o=pn){let a,l=ie.getTransfer(o);if(r===hi)return n.UNSIGNED_BYTE;if(r===hh)return n.UNSIGNED_SHORT_4_4_4_4;if(r===uh)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Hu)return n.BYTE;if(r===ku)return n.SHORT;if(r===G0)return n.UNSIGNED_SHORT;if(r===ch)return n.INT;if(r===ai)return n.UNSIGNED_INT;if(r===Pn)return n.FLOAT;if(r===er)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Vu)return n.ALPHA;if(r===bn)return n.RGBA;if(r===Gu)return n.LUMINANCE;if(r===Wu)return n.LUMINANCE_ALPHA;if(r===Di)return n.DEPTH_COMPONENT;if(r===bs)return n.DEPTH_STENCIL;if(r===i0)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===W0)return n.RED;if(r===dh)return n.RED_INTEGER;if(r===Xu)return n.RG;if(r===fh)return n.RG_INTEGER;if(r===ph)return n.RGBA_INTEGER;if(r===_a||r===xa||r===va||r===ya)if(l===ce)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===_a)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===xa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===va)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ya)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===_a)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===xa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===va)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ya)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ol||r===Fl||r===Bl||r===zl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Ol)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Fl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Bl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===zl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===mh)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Hl||r===kl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Hl)return l===ce?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===kl)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Vl||r===Gl||r===Wl||r===Xl||r===ql||r===Yl||r===Zl||r===Jl||r===$l||r===Kl||r===jl||r===Ql||r===tc||r===ec)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Vl)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Gl)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Wl)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Xl)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ql)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Yl)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Zl)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Jl)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===$l)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Kl)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===jl)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ql)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===tc)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ec)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ma||r===nc||r===ic)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Ma)return l===ce?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===nc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ic)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===qu||r===sc||r===rc||r===oc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Ma)return a.COMPRESSED_RED_RGTC1_EXT;if(r===sc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===rc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===oc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ii?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var _0=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Bt=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},qm={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,i),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Bt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},x0=class extends fi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,_=null,g=e.getContextAttributes(),m=null,p=null,y=[],x=[],b=new rt,w=null,T=new Ve;T.layers.enable(1),T.viewport=new le;let L=new Ve;L.layers.enable(2),L.viewport=new le;let O=[T,L],v=new _0;v.layers.enable(1),v.layers.enable(2);let E=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let J=y[G];return J===void 0&&(J=new Ks,y[G]=J),J.getTargetRaySpace()},this.getControllerGrip=function(G){let J=y[G];return J===void 0&&(J=new Ks,y[G]=J),J.getGripSpace()},this.getHand=function(G){let J=y[G];return J===void 0&&(J=new Ks,y[G]=J),J.getHandSpace()};function H(G){let J=x.indexOf(G.inputSource);if(J===-1)return;let et=y[J];et!==void 0&&(et.update(G.inputSource,G.frame,c||o),et.dispatchEvent({type:G.type,data:G.inputSource}))}function j(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",P);for(let G=0;G<y.length;G++){let J=x[G];J!==null&&(x[G]=null,y[G].disconnect(J))}E=null,F=null,t.setRenderTarget(m),f=null,d=null,u=null,s=null,p=null,nt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",j),s.addEventListener("inputsourceschange",P),g.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let J={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new Zn(f.framebufferWidth,f.framebufferHeight,{format:bn,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let J=null,et=null,bt=null;g.depth&&(bt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=g.stencil?bs:Di,et=g.stencil?Ii:ai);let _t={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(_t),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),p=new Zn(d.textureWidth,d.textureHeight,{format:bn,type:hi,depthTexture:new So(d.textureWidth,d.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let Lt=t.properties.get(p);Lt.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(G){for(let J=0;J<G.removed.length;J++){let et=G.removed[J],bt=x.indexOf(et);bt>=0&&(x[bt]=null,y[bt].disconnect(et))}for(let J=0;J<G.added.length;J++){let et=G.added[J],bt=x.indexOf(et);if(bt===-1){for(let Lt=0;Lt<y.length;Lt++)if(Lt>=x.length){x.push(et),bt=Lt;break}else if(x[Lt]===null){x[Lt]=et,bt=Lt;break}if(bt===-1)break}let _t=y[bt];_t&&_t.connect(et)}}let V=new R,C=new R;function D(G,J,et){V.setFromMatrixPosition(J.matrixWorld),C.setFromMatrixPosition(et.matrixWorld);let bt=V.distanceTo(C),_t=J.projectionMatrix.elements,Lt=et.projectionMatrix.elements,vt=_t[14]/(_t[10]-1),Tt=_t[14]/(_t[10]+1),St=(_t[9]+1)/_t[5],I=(_t[9]-1)/_t[5],ot=(_t[8]-1)/_t[0],K=(Lt[8]+1)/Lt[0],lt=vt*ot,tt=vt*K,wt=bt/(-ot+K),gt=wt*-ot;J.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(gt),G.translateZ(wt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();let ct=vt+wt,At=Tt+wt,Vt=lt-gt,oe=tt+(bt-gt),A=St*Tt/At*ct,M=I*Tt/At*ct;G.projectionMatrix.makePerspective(Vt,oe,A,M,ct,At),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function B(G,J){J===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(J.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;v.near=L.near=T.near=G.near,v.far=L.far=T.far=G.far,(E!==v.near||F!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),E=v.near,F=v.far);let J=G.parent,et=v.cameras;B(v,J);for(let bt=0;bt<et.length;bt++)B(et[bt],J);et.length===2?D(v,T,L):v.projectionMatrix.copy(T.projectionMatrix),N(G,v,J)};function N(G,J,et){et===null?G.matrix.copy(J.matrixWorld):(G.matrix.copy(et.matrixWorld),G.matrix.invert(),G.matrix.multiply(J.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=s0*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)};let k=null;function W(G,J){if(h=J.getViewerPose(c||o),_=J,h!==null){let et=h.views;f!==null&&(t.setRenderTargetFramebuffer(p,f.framebuffer),t.setRenderTarget(p));let bt=!1;et.length!==v.cameras.length&&(v.cameras.length=0,bt=!0);for(let _t=0;_t<et.length;_t++){let Lt=et[_t],vt=null;if(f!==null)vt=f.getViewport(Lt);else{let St=u.getViewSubImage(d,Lt);vt=St.viewport,_t===0&&(t.setRenderTargetTextures(p,St.colorTexture,d.ignoreDepthValues?void 0:St.depthStencilTexture),t.setRenderTarget(p))}let Tt=O[_t];Tt===void 0&&(Tt=new Ve,Tt.layers.enable(_t),Tt.viewport=new le,O[_t]=Tt),Tt.matrix.fromArray(Lt.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(Lt.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(vt.x,vt.y,vt.width,vt.height),_t===0&&(v.matrix.copy(Tt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),bt===!0&&v.cameras.push(Tt)}}for(let et=0;et<y.length;et++){let bt=x[et],_t=y[et];bt!==null&&_t!==void 0&&_t.update(bt,J,c||o)}k&&k(G,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),_=null}let nt=new Mh;nt.setAnimationLoop(W),this.setAnimationLoop=function(G){k=G},this.dispose=function(){}}};function Ym(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,yh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,x,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ge&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ge&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let x=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ge&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Zm(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,x){let b=x.program;i.uniformBlockBinding(y,b)}function c(y,x){let b=s[y.id];b===void 0&&(_(y),b=h(y),s[y.id]=b,y.addEventListener("dispose",m));let w=x.program;i.updateUBOMapping(y,w);let T=t.render.frame;r[y.id]!==T&&(d(y),r[y.id]=T)}function h(y){let x=u();y.__bindingPointIndex=x;let b=n.createBuffer(),w=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,w,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,b),b}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let x=s[y.id],b=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let T=0,L=b.length;T<L;T++){let O=b[T];if(f(O,T,w)===!0){let v=O.__offset,E=Array.isArray(O.value)?O.value:[O.value],F=0;for(let H=0;H<E.length;H++){let j=E[H],P=g(j);typeof j=="number"?(O.__data[0]=j,n.bufferSubData(n.UNIFORM_BUFFER,v+F,O.__data)):j.isMatrix3?(O.__data[0]=j.elements[0],O.__data[1]=j.elements[1],O.__data[2]=j.elements[2],O.__data[3]=j.elements[0],O.__data[4]=j.elements[3],O.__data[5]=j.elements[4],O.__data[6]=j.elements[5],O.__data[7]=j.elements[0],O.__data[8]=j.elements[6],O.__data[9]=j.elements[7],O.__data[10]=j.elements[8],O.__data[11]=j.elements[0]):(j.toArray(O.__data,F),F+=P.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,v,O.__data)}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,x,b){let w=y.value;if(b[x]===void 0){if(typeof w=="number")b[x]=w;else{let T=Array.isArray(w)?w:[w],L=[];for(let O=0;O<T.length;O++)L.push(T[O].clone());b[x]=L}return!0}else if(typeof w=="number"){if(b[x]!==w)return b[x]=w,!0}else{let T=Array.isArray(b[x])?b[x]:[b[x]],L=Array.isArray(w)?w:[w];for(let O=0;O<T.length;O++){let v=T[O];if(v.equals(L[O])===!1)return v.copy(L[O]),!0}}return!1}function _(y){let x=y.uniforms,b=0,w=16,T=0;for(let L=0,O=x.length;L<O;L++){let v=x[L],E={boundary:0,storage:0},F=Array.isArray(v.value)?v.value:[v.value];for(let H=0,j=F.length;H<j;H++){let P=F[H],V=g(P);E.boundary+=V.boundary,E.storage+=V.storage}if(v.__data=new Float32Array(E.storage/Float32Array.BYTES_PER_ELEMENT),v.__offset=b,L>0){T=b%w;let H=w-T;T!==0&&H-E.boundary<0&&(b+=w-T,v.__offset=b)}b+=E.storage}return T=b%w,T>0&&(b+=w-T),y.__size=b,y.__cache={},this}function g(y){let x={boundary:0,storage:0};return typeof y=="number"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let b=o.indexOf(x.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var or=class{constructor(t={}){let{canvas:e=id(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),_=new Int32Array(4),g=null,m=null,p=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ue,this._useLegacyLights=!1,this.toneMapping=ci,this.toneMappingExposure=1;let x=this,b=!1,w=0,T=0,L=null,O=-1,v=null,E=new le,F=new le,H=null,j=new Zt(0),P=0,V=e.width,C=e.height,D=1,B=null,N=null,k=new le(0,0,V,C),W=new le(0,0,V,C),nt=!1,G=new sr,J=!1,et=!1,bt=null,_t=new Ee,Lt=new rt,vt=new R,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function St(){return L===null?D:1}let I=i;function ot(S,z){for(let Y=0;Y<S.length;Y++){let Z=S[Y],q=e.getContext(Z,z);if(q!==null)return q}return null}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r159"),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",yt,!1),I===null){let z=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&z.shift(),I=ot(z,S),I===null)throw ot(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&I instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),I.getShaderPrecisionFormat===void 0&&(I.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let K,lt,tt,wt,gt,ct,At,Vt,oe,A,M,X,at,st,ht,Rt,ft,xt,Nt,ee,dt,ne,Ht,Ot;function Pt(){K=new p1(I),lt=new l1(I,K,t),K.init(lt),ne=new Xm(I,K,lt),tt=new Gm(I,K,lt),wt=new _1(I),gt=new Lm,ct=new Wm(I,K,tt,gt,lt,ne,wt),At=new h1(x),Vt=new f1(x),oe=new Ed(I,lt),Ht=new o1(I,K,oe,lt),A=new m1(I,oe,wt,Ht),M=new M1(I,A,oe,wt),Nt=new y1(I,lt,ct),Rt=new c1(gt),X=new Pm(x,At,Vt,K,lt,Ht,Rt),at=new Ym(x,gt),st=new Dm,ht=new zm(K,lt),xt=new r1(x,At,Vt,tt,M,d,l),ft=new Vm(x,M,lt),Ot=new Zm(I,wt,lt,tt),ee=new a1(I,K,wt,lt),dt=new g1(I,K,wt,lt),wt.programs=X.programs,x.capabilities=lt,x.extensions=K,x.properties=gt,x.renderLists=st,x.shadowMap=ft,x.state=tt,x.info=wt}Pt();let Et=new x0(x,I);this.xr=Et,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let S=K.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=K.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(S){S!==void 0&&(D=S,this.setSize(V,C,!1))},this.getSize=function(S){return S.set(V,C)},this.setSize=function(S,z,Y=!0){if(Et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=S,C=z,e.width=Math.floor(S*D),e.height=Math.floor(z*D),Y===!0&&(e.style.width=S+"px",e.style.height=z+"px"),this.setViewport(0,0,S,z)},this.getDrawingBufferSize=function(S){return S.set(V*D,C*D).floor()},this.setDrawingBufferSize=function(S,z,Y){V=S,C=z,D=Y,e.width=Math.floor(S*Y),e.height=Math.floor(z*Y),this.setViewport(0,0,S,z)},this.getCurrentViewport=function(S){return S.copy(E)},this.getViewport=function(S){return S.copy(k)},this.setViewport=function(S,z,Y,Z){S.isVector4?k.set(S.x,S.y,S.z,S.w):k.set(S,z,Y,Z),tt.viewport(E.copy(k).multiplyScalar(D).floor())},this.getScissor=function(S){return S.copy(W)},this.setScissor=function(S,z,Y,Z){S.isVector4?W.set(S.x,S.y,S.z,S.w):W.set(S,z,Y,Z),tt.scissor(F.copy(W).multiplyScalar(D).floor())},this.getScissorTest=function(){return nt},this.setScissorTest=function(S){tt.setScissorTest(nt=S)},this.setOpaqueSort=function(S){B=S},this.setTransparentSort=function(S){N=S},this.getClearColor=function(S){return S.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor.apply(xt,arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha.apply(xt,arguments)},this.clear=function(S=!0,z=!0,Y=!0){let Z=0;if(S){let q=!1;if(L!==null){let Mt=L.texture.format;q=Mt===ph||Mt===fh||Mt===dh}if(q){let Mt=L.texture.type,Ct=Mt===hi||Mt===ai||Mt===G0||Mt===Ii||Mt===hh||Mt===uh,It=xt.getClearColor(),Ft=xt.getClearAlpha(),qt=It.r,kt=It.g,Gt=It.b;Ct?(f[0]=qt,f[1]=kt,f[2]=Gt,f[3]=Ft,I.clearBufferuiv(I.COLOR,0,f)):(_[0]=qt,_[1]=kt,_[2]=Gt,_[3]=Ft,I.clearBufferiv(I.COLOR,0,_))}else Z|=I.COLOR_BUFFER_BIT}z&&(Z|=I.DEPTH_BUFFER_BIT),Y&&(Z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),st.dispose(),ht.dispose(),gt.dispose(),At.dispose(),Vt.dispose(),M.dispose(),Ht.dispose(),Ot.dispose(),X.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Ke),Et.removeEventListener("sessionend",ae),bt&&(bt.dispose(),bt=null),je.stop()};function Jt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let S=wt.autoReset,z=ft.enabled,Y=ft.autoUpdate,Z=ft.needsUpdate,q=ft.type;Pt(),wt.autoReset=S,ft.enabled=z,ft.autoUpdate=Y,ft.needsUpdate=Z,ft.type=q}function yt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ut(S){let z=S.target;z.removeEventListener("dispose",ut),Q(z)}function Q(S){pt(S),gt.remove(S)}function pt(S){let z=gt.get(S).programs;z!==void 0&&(z.forEach(function(Y){X.releaseProgram(Y)}),S.isShaderMaterial&&X.releaseShaderCache(S))}this.renderBufferDirect=function(S,z,Y,Z,q,Mt){z===null&&(z=Tt);let Ct=q.isMesh&&q.matrixWorld.determinant()<0,It=iu(S,z,Y,Z,q);tt.setMaterial(Z,Ct);let Ft=Y.index,qt=1;if(Z.wireframe===!0){if(Ft=A.getWireframeAttribute(Y),Ft===void 0)return;qt=2}let kt=Y.drawRange,Gt=Y.attributes.position,xe=kt.start*qt,on=(kt.start+kt.count)*qt;Mt!==null&&(xe=Math.max(xe,Mt.start*qt),on=Math.min(on,(Mt.start+Mt.count)*qt)),Ft!==null?(xe=Math.max(xe,0),on=Math.min(on,Ft.count)):Gt!=null&&(xe=Math.max(xe,0),on=Math.min(on,Gt.count));let Ne=on-xe;if(Ne<0||Ne===1/0)return;Ht.setup(q,Z,It,Y,Ft);let Bn,de=ee;if(Ft!==null&&(Bn=oe.get(Ft),de=dt,de.setIndex(Bn)),q.isMesh)Z.wireframe===!0?(tt.setLineWidth(Z.wireframeLinewidth*St()),de.setMode(I.LINES)):de.setMode(I.TRIANGLES);else if(q.isLine){let Yt=Z.linewidth;Yt===void 0&&(Yt=1),tt.setLineWidth(Yt*St()),q.isLineSegments?de.setMode(I.LINES):q.isLineLoop?de.setMode(I.LINE_LOOP):de.setMode(I.LINE_STRIP)}else q.isPoints?de.setMode(I.POINTS):q.isSprite&&de.setMode(I.TRIANGLES);if(q.isBatchedMesh)de.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)de.renderInstances(xe,Ne,q.count);else if(Y.isInstancedBufferGeometry){let Yt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,da=Math.min(Y.instanceCount,Yt);de.renderInstances(xe,Ne,da)}else de.render(xe,Ne)};function Dt(S,z,Y){S.transparent===!0&&S.side===Ze&&S.forceSinglePass===!1?(S.side=ge,S.needsUpdate=!0,Ir(S,z,Y),S.side=di,S.needsUpdate=!0,Ir(S,z,Y),S.side=Ze):Ir(S,z,Y)}this.compile=function(S,z,Y=null){Y===null&&(Y=S),m=ht.get(Y),m.init(),y.push(m),Y.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),S!==Y&&S.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights(x._useLegacyLights);let Z=new Set;return S.traverse(function(q){let Mt=q.material;if(Mt)if(Array.isArray(Mt))for(let Ct=0;Ct<Mt.length;Ct++){let It=Mt[Ct];Dt(It,Y,q),Z.add(It)}else Dt(Mt,Y,q),Z.add(Mt)}),y.pop(),m=null,Z},this.compileAsync=function(S,z,Y=null){let Z=this.compile(S,z,Y);return new Promise(q=>{function Mt(){if(Z.forEach(function(Ct){gt.get(Ct).currentProgram.isReady()&&Z.delete(Ct)}),Z.size===0){q(S);return}setTimeout(Mt,10)}K.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Qt=null;function Ue(S){Qt&&Qt(S)}function Ke(){je.stop()}function ae(){je.start()}let je=new Mh;je.setAnimationLoop(Ue),typeof self<"u"&&je.setContext(self),this.setAnimationLoop=function(S){Qt=S,Et.setAnimationLoop(S),S===null?je.stop():je.start()},Et.addEventListener("sessionstart",Ke),Et.addEventListener("sessionend",ae),this.render=function(S,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(z),z=Et.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,z,L),m=ht.get(S,y.length),m.init(),y.push(m),_t.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),G.setFromProjectionMatrix(_t),et=this.localClippingEnabled,J=Rt.init(this.clippingPlanes,et),g=st.get(S,p.length),g.init(),p.push(g),Rn(S,z,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(B,N),this.info.render.frame++,J===!0&&Rt.beginShadows();let Y=m.state.shadowsArray;if(ft.render(Y,S,z),J===!0&&Rt.endShadows(),this.info.autoReset===!0&&this.info.reset(),xt.render(g,S),m.setupLights(x._useLegacyLights),z.isArrayCamera){let Z=z.cameras;for(let q=0,Mt=Z.length;q<Mt;q++){let Ct=Z[q];Sl(g,S,Ct,Ct.viewport)}}else Sl(g,S,z);L!==null&&(ct.updateMultisampleRenderTarget(L),ct.updateRenderTargetMipmap(L)),S.isScene===!0&&S.onAfterRender(x,S,z),Ht.resetDefaultState(),O=-1,v=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,p.pop(),p.length>0?g=p[p.length-1]:g=null};function Rn(S,z,Y,Z){if(S.visible===!1)return;if(S.layers.test(z.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(z);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||G.intersectsSprite(S)){Z&&vt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(_t);let Ct=M.update(S),It=S.material;It.visible&&g.push(S,Ct,It,Y,vt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||G.intersectsObject(S))){let Ct=M.update(S),It=S.material;if(Z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),vt.copy(S.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),vt.copy(Ct.boundingSphere.center)),vt.applyMatrix4(S.matrixWorld).applyMatrix4(_t)),Array.isArray(It)){let Ft=Ct.groups;for(let qt=0,kt=Ft.length;qt<kt;qt++){let Gt=Ft[qt],xe=It[Gt.materialIndex];xe&&xe.visible&&g.push(S,Ct,xe,Y,vt.z,Gt)}}else It.visible&&g.push(S,Ct,It,Y,vt.z,null)}}let Mt=S.children;for(let Ct=0,It=Mt.length;Ct<It;Ct++)Rn(Mt[Ct],z,Y,Z)}function Sl(S,z,Y,Z){let q=S.opaque,Mt=S.transmissive,Ct=S.transparent;m.setupLightsView(Y),J===!0&&Rt.setGlobalState(x.clippingPlanes,Y),Mt.length>0&&nu(q,Mt,z,Y),Z&&tt.viewport(E.copy(Z)),q.length>0&&Lr(q,z,Y),Mt.length>0&&Lr(Mt,z,Y),Ct.length>0&&Lr(Ct,z,Y),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function nu(S,z,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;let Mt=lt.isWebGL2;bt===null&&(bt=new Zn(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")?er:hi,minFilter:tr,samples:Mt?4:0})),x.getDrawingBufferSize(Lt),Mt?bt.setSize(Lt.x,Lt.y):bt.setSize(r0(Lt.x),r0(Lt.y));let Ct=x.getRenderTarget();x.setRenderTarget(bt),x.getClearColor(j),P=x.getClearAlpha(),P<1&&x.setClearColor(16777215,.5),x.clear();let It=x.toneMapping;x.toneMapping=ci,Lr(S,Y,Z),ct.updateMultisampleRenderTarget(bt),ct.updateRenderTargetMipmap(bt);let Ft=!1;for(let qt=0,kt=z.length;qt<kt;qt++){let Gt=z[qt],xe=Gt.object,on=Gt.geometry,Ne=Gt.material,Bn=Gt.group;if(Ne.side===Ze&&xe.layers.test(Z.layers)){let de=Ne.side;Ne.side=ge,Ne.needsUpdate=!0,El(xe,Y,Z,on,Ne,Bn),Ne.side=de,Ne.needsUpdate=!0,Ft=!0}}Ft===!0&&(ct.updateMultisampleRenderTarget(bt),ct.updateRenderTargetMipmap(bt)),x.setRenderTarget(Ct),x.setClearColor(j,P),x.toneMapping=It}function Lr(S,z,Y){let Z=z.isScene===!0?z.overrideMaterial:null;for(let q=0,Mt=S.length;q<Mt;q++){let Ct=S[q],It=Ct.object,Ft=Ct.geometry,qt=Z===null?Ct.material:Z,kt=Ct.group;It.layers.test(Y.layers)&&El(It,z,Y,Ft,qt,kt)}}function El(S,z,Y,Z,q,Mt){S.onBeforeRender(x,z,Y,Z,q,Mt),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),q.onBeforeRender(x,z,Y,Z,S,Mt),q.transparent===!0&&q.side===Ze&&q.forceSinglePass===!1?(q.side=ge,q.needsUpdate=!0,x.renderBufferDirect(Y,z,Z,q,S,Mt),q.side=di,q.needsUpdate=!0,x.renderBufferDirect(Y,z,Z,q,S,Mt),q.side=Ze):x.renderBufferDirect(Y,z,Z,q,S,Mt),S.onAfterRender(x,z,Y,Z,q,Mt)}function Ir(S,z,Y){z.isScene!==!0&&(z=Tt);let Z=gt.get(S),q=m.state.lights,Mt=m.state.shadowsArray,Ct=q.state.version,It=X.getParameters(S,q.state,Mt,z,Y),Ft=X.getProgramCacheKey(It),qt=Z.programs;Z.environment=S.isMeshStandardMaterial?z.environment:null,Z.fog=z.fog,Z.envMap=(S.isMeshStandardMaterial?Vt:At).get(S.envMap||Z.environment),qt===void 0&&(S.addEventListener("dispose",ut),qt=new Map,Z.programs=qt);let kt=qt.get(Ft);if(kt!==void 0){if(Z.currentProgram===kt&&Z.lightsStateVersion===Ct)return Tl(S,It),kt}else It.uniforms=X.getUniforms(S),S.onBuild(Y,It,x),S.onBeforeCompile(It,x),kt=X.acquireProgram(It,Ft),qt.set(Ft,kt),Z.uniforms=It.uniforms;let Gt=Z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Gt.clippingPlanes=Rt.uniform),Tl(S,It),Z.needsLights=ru(S),Z.lightsStateVersion=Ct,Z.needsLights&&(Gt.ambientLightColor.value=q.state.ambient,Gt.lightProbe.value=q.state.probe,Gt.directionalLights.value=q.state.directional,Gt.directionalLightShadows.value=q.state.directionalShadow,Gt.spotLights.value=q.state.spot,Gt.spotLightShadows.value=q.state.spotShadow,Gt.rectAreaLights.value=q.state.rectArea,Gt.ltc_1.value=q.state.rectAreaLTC1,Gt.ltc_2.value=q.state.rectAreaLTC2,Gt.pointLights.value=q.state.point,Gt.pointLightShadows.value=q.state.pointShadow,Gt.hemisphereLights.value=q.state.hemi,Gt.directionalShadowMap.value=q.state.directionalShadowMap,Gt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Gt.spotShadowMap.value=q.state.spotShadowMap,Gt.spotLightMatrix.value=q.state.spotLightMatrix,Gt.spotLightMap.value=q.state.spotLightMap,Gt.pointShadowMap.value=q.state.pointShadowMap,Gt.pointShadowMatrix.value=q.state.pointShadowMatrix),Z.currentProgram=kt,Z.uniformsList=null,kt}function wl(S){if(S.uniformsList===null){let z=S.currentProgram.getUniforms();S.uniformsList=xs.seqWithValue(z.seq,S.uniforms)}return S.uniformsList}function Tl(S,z){let Y=gt.get(S);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function iu(S,z,Y,Z,q){z.isScene!==!0&&(z=Tt),ct.resetTextureUnits();let Mt=z.fog,Ct=Z.isMeshStandardMaterial?z.environment:null,It=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Yn,Ft=(Z.isMeshStandardMaterial?Vt:At).get(Z.envMap||Ct),qt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,kt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Gt=!!Y.morphAttributes.position,xe=!!Y.morphAttributes.normal,on=!!Y.morphAttributes.color,Ne=ci;Z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ne=x.toneMapping);let Bn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,de=Bn!==void 0?Bn.length:0,Yt=gt.get(Z),da=m.state.lights;if(J===!0&&(et===!0||S!==v)){let dn=S===v&&Z.id===O;Rt.setState(Z,S,dn)}let me=!1;Z.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==da.state.version||Yt.outputColorSpace!==It||q.isBatchedMesh&&Yt.batching===!1||!q.isBatchedMesh&&Yt.batching===!0||q.isInstancedMesh&&Yt.instancing===!1||!q.isInstancedMesh&&Yt.instancing===!0||q.isSkinnedMesh&&Yt.skinning===!1||!q.isSkinnedMesh&&Yt.skinning===!0||q.isInstancedMesh&&Yt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Yt.instancingColor===!1&&q.instanceColor!==null||Yt.envMap!==Ft||Z.fog===!0&&Yt.fog!==Mt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==Rt.numPlanes||Yt.numIntersection!==Rt.numIntersection)||Yt.vertexAlphas!==qt||Yt.vertexTangents!==kt||Yt.morphTargets!==Gt||Yt.morphNormals!==xe||Yt.morphColors!==on||Yt.toneMapping!==Ne||lt.isWebGL2===!0&&Yt.morphTargetsCount!==de)&&(me=!0):(me=!0,Yt.__version=Z.version);let Si=Yt.currentProgram;me===!0&&(Si=Ir(Z,z,q));let Al=!1,Vs=!1,fa=!1,Xe=Si.getUniforms(),Ei=Yt.uniforms;if(tt.useProgram(Si.program)&&(Al=!0,Vs=!0,fa=!0),Z.id!==O&&(O=Z.id,Vs=!0),Al||v!==S){Xe.setValue(I,"projectionMatrix",S.projectionMatrix),Xe.setValue(I,"viewMatrix",S.matrixWorldInverse);let dn=Xe.map.cameraPosition;dn!==void 0&&dn.setValue(I,vt.setFromMatrixPosition(S.matrixWorld)),lt.logarithmicDepthBuffer&&Xe.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Xe.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),v!==S&&(v=S,Vs=!0,fa=!0)}if(q.isSkinnedMesh){Xe.setOptional(I,q,"bindMatrix"),Xe.setOptional(I,q,"bindMatrixInverse");let dn=q.skeleton;dn&&(lt.floatVertexTextures?(dn.boneTexture===null&&dn.computeBoneTexture(),Xe.setValue(I,"boneTexture",dn.boneTexture,ct)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(Xe.setOptional(I,q,"batchingTexture"),Xe.setValue(I,"batchingTexture",q._matricesTexture,ct));let pa=Y.morphAttributes;if((pa.position!==void 0||pa.normal!==void 0||pa.color!==void 0&&lt.isWebGL2===!0)&&Nt.update(q,Y,Si),(Vs||Yt.receiveShadow!==q.receiveShadow)&&(Yt.receiveShadow=q.receiveShadow,Xe.setValue(I,"receiveShadow",q.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Ei.envMap.value=Ft,Ei.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),Vs&&(Xe.setValue(I,"toneMappingExposure",x.toneMappingExposure),Yt.needsLights&&su(Ei,fa),Mt&&Z.fog===!0&&at.refreshFogUniforms(Ei,Mt),at.refreshMaterialUniforms(Ei,Z,D,C,bt),xs.upload(I,wl(Yt),Ei,ct)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(xs.upload(I,wl(Yt),Ei,ct),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Xe.setValue(I,"center",q.center),Xe.setValue(I,"modelViewMatrix",q.modelViewMatrix),Xe.setValue(I,"normalMatrix",q.normalMatrix),Xe.setValue(I,"modelMatrix",q.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let dn=Z.uniformsGroups;for(let ma=0,ou=dn.length;ma<ou;ma++)if(lt.isWebGL2){let Rl=dn[ma];Ot.update(Rl,Si),Ot.bind(Rl,Si)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Si}function su(S,z){S.ambientLightColor.needsUpdate=z,S.lightProbe.needsUpdate=z,S.directionalLights.needsUpdate=z,S.directionalLightShadows.needsUpdate=z,S.pointLights.needsUpdate=z,S.pointLightShadows.needsUpdate=z,S.spotLights.needsUpdate=z,S.spotLightShadows.needsUpdate=z,S.rectAreaLights.needsUpdate=z,S.hemisphereLights.needsUpdate=z}function ru(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(S,z,Y){gt.get(S.texture).__webglTexture=z,gt.get(S.depthTexture).__webglTexture=Y;let Z=gt.get(S);Z.__hasExternalTextures=!0,Z.__hasExternalTextures&&(Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||K.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,z){let Y=gt.get(S);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(S,z=0,Y=0){L=S,w=z,T=Y;let Z=!0,q=null,Mt=!1,Ct=!1;if(S){let Ft=gt.get(S);Ft.__useDefaultFramebuffer!==void 0?(tt.bindFramebuffer(I.FRAMEBUFFER,null),Z=!1):Ft.__webglFramebuffer===void 0?ct.setupRenderTarget(S):Ft.__hasExternalTextures&&ct.rebindTextures(S,gt.get(S.texture).__webglTexture,gt.get(S.depthTexture).__webglTexture);let qt=S.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Ct=!0);let kt=gt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(kt[z])?q=kt[z][Y]:q=kt[z],Mt=!0):lt.isWebGL2&&S.samples>0&&ct.useMultisampledRTT(S)===!1?q=gt.get(S).__webglMultisampledFramebuffer:Array.isArray(kt)?q=kt[Y]:q=kt,E.copy(S.viewport),F.copy(S.scissor),H=S.scissorTest}else E.copy(k).multiplyScalar(D).floor(),F.copy(W).multiplyScalar(D).floor(),H=nt;if(tt.bindFramebuffer(I.FRAMEBUFFER,q)&&lt.drawBuffers&&Z&&tt.drawBuffers(S,q),tt.viewport(E),tt.scissor(F),tt.setScissorTest(H),Mt){let Ft=gt.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ft.__webglTexture,Y)}else if(Ct){let Ft=gt.get(S.texture),qt=z||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ft.__webglTexture,Y||0,qt)}O=-1},this.readRenderTargetPixels=function(S,z,Y,Z,q,Mt,Ct){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=gt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ct!==void 0&&(It=It[Ct]),It){tt.bindFramebuffer(I.FRAMEBUFFER,It);try{let Ft=S.texture,qt=Ft.format,kt=Ft.type;if(qt!==bn&&ne.convert(qt)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Gt=kt===er&&(K.has("EXT_color_buffer_half_float")||lt.isWebGL2&&K.has("EXT_color_buffer_float"));if(kt!==hi&&ne.convert(kt)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_TYPE)&&!(kt===Pn&&(lt.isWebGL2||K.has("OES_texture_float")||K.has("WEBGL_color_buffer_float")))&&!Gt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=S.width-Z&&Y>=0&&Y<=S.height-q&&I.readPixels(z,Y,Z,q,ne.convert(qt),ne.convert(kt),Mt)}finally{let Ft=L!==null?gt.get(L).__webglFramebuffer:null;tt.bindFramebuffer(I.FRAMEBUFFER,Ft)}}},this.copyFramebufferToTexture=function(S,z,Y=0){let Z=Math.pow(2,-Y),q=Math.floor(z.image.width*Z),Mt=Math.floor(z.image.height*Z);ct.setTexture2D(z,0),I.copyTexSubImage2D(I.TEXTURE_2D,Y,0,0,S.x,S.y,q,Mt),tt.unbindTexture()},this.copyTextureToTexture=function(S,z,Y,Z=0){let q=z.image.width,Mt=z.image.height,Ct=ne.convert(Y.format),It=ne.convert(Y.type);ct.setTexture2D(Y,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,Y.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,Y.unpackAlignment),z.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Z,S.x,S.y,q,Mt,Ct,It,z.image.data):z.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Z,S.x,S.y,z.mipmaps[0].width,z.mipmaps[0].height,Ct,z.mipmaps[0].data):I.texSubImage2D(I.TEXTURE_2D,Z,S.x,S.y,Ct,It,z.image),Z===0&&Y.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),tt.unbindTexture()},this.copyTextureToTexture3D=function(S,z,Y,Z,q=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Mt=S.max.x-S.min.x+1,Ct=S.max.y-S.min.y+1,It=S.max.z-S.min.z+1,Ft=ne.convert(Z.format),qt=ne.convert(Z.type),kt;if(Z.isData3DTexture)ct.setTexture3D(Z,0),kt=I.TEXTURE_3D;else if(Z.isDataArrayTexture)ct.setTexture2DArray(Z,0),kt=I.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,Z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,Z.unpackAlignment);let Gt=I.getParameter(I.UNPACK_ROW_LENGTH),xe=I.getParameter(I.UNPACK_IMAGE_HEIGHT),on=I.getParameter(I.UNPACK_SKIP_PIXELS),Ne=I.getParameter(I.UNPACK_SKIP_ROWS),Bn=I.getParameter(I.UNPACK_SKIP_IMAGES),de=Y.isCompressedTexture?Y.mipmaps[0]:Y.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,de.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,de.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,S.min.x),I.pixelStorei(I.UNPACK_SKIP_ROWS,S.min.y),I.pixelStorei(I.UNPACK_SKIP_IMAGES,S.min.z),Y.isDataTexture||Y.isData3DTexture?I.texSubImage3D(kt,q,z.x,z.y,z.z,Mt,Ct,It,Ft,qt,de.data):Y.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),I.compressedTexSubImage3D(kt,q,z.x,z.y,z.z,Mt,Ct,It,Ft,de.data)):I.texSubImage3D(kt,q,z.x,z.y,z.z,Mt,Ct,It,Ft,qt,de),I.pixelStorei(I.UNPACK_ROW_LENGTH,Gt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,xe),I.pixelStorei(I.UNPACK_SKIP_PIXELS,on),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ne),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Bn),q===0&&Z.generateMipmaps&&I.generateMipmap(kt),tt.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?ct.setTextureCube(S,0):S.isData3DTexture?ct.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ct.setTexture2DArray(S,0):ct.setTexture2D(S,0),tt.unbindTexture()},this.resetState=function(){w=0,T=0,L=null,tt.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Y0?"display-p3":"srgb",e.unpackColorSpace=ie.workingColorSpace===Ho?"display-p3":"srgb"}get physicallyCorrectLights(){return console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights}set physicallyCorrectLights(t){console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!t}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ue?Ui:gh}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Ui?ue:Yn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},v0=class extends or{};v0.prototype.isWebGL1Renderer=!0;var Eo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ar=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Ts=class extends sn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=He,h=He,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wo=class extends sn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isVideoTexture=!0,this.minFilter=o!==void 0?o:Pe,this.magFilter=r!==void 0?r:Pe,this.generateMipmaps=!1;let h=this;function u(){h.needsUpdate=!0,t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&t.requestVideoFrameCallback(u)}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var mi=class extends sn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new rt:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new R,s=[],r=[],o=[],a=new R,l=new Ee;for(let f=0;f<=t;f++){let _=f/t;s[f]=this.getTangentAt(_,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(ke(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,_))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ke(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},lr=class extends gn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e){let i=e||new rt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},y0=class extends lr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function J0(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var eo=new R,Ya=new J0,Za=new J0,Ja=new J0,cr=class extends gn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new R){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(eo.subVectors(s[0],s[1]).add(s[0]),c=eo);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(eo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=eo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),_<1e-4&&(_=g),m<1e-4&&(m=g),Ya.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,_,g,m),Za.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,_,g,m),Ja.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,_,g,m)}else this.curveType==="catmullrom"&&(Ya.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Za.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ja.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Ya.calc(l),Za.calc(l),Ja.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Kc(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Jm(n,t){let e=1-n;return e*e*t}function $m(n,t){return 2*(1-n)*n*t}function Km(n,t){return n*n*t}function js(n,t,e,i){return Jm(n,t)+$m(n,e)+Km(n,i)}function jm(n,t){let e=1-n;return e*e*e*t}function Qm(n,t){let e=1-n;return 3*e*e*n*t}function t2(n,t){return 3*(1-n)*n*n*t}function e2(n,t){return n*n*n*t}function Qs(n,t,e,i,s){return jm(n,t)+Qm(n,e)+t2(n,i)+e2(n,s)}var To=class extends gn{constructor(t=new rt,e=new rt,i=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new rt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Qs(t,s.x,r.x,o.x,a.x),Qs(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},M0=class extends gn{constructor(t=new R,e=new R,i=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new R){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Qs(t,s.x,r.x,o.x,a.x),Qs(t,s.y,r.y,o.y,a.y),Qs(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ao=class extends gn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},b0=class extends gn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ro=class extends gn{constructor(t=new rt,e=new rt,i=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new rt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(js(t,s.x,r.x,o.x),js(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},S0=class extends gn{constructor(t=new R,e=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new R){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(js(t,s.x,r.x,o.x),js(t,s.y,r.y,o.y),js(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Co=class extends gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Kc(a,l.x,c.x,h.x,u.x),Kc(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},E0=Object.freeze({__proto__:null,ArcCurve:y0,CatmullRomCurve3:cr,CubicBezierCurve:To,CubicBezierCurve3:M0,EllipseCurve:lr,LineCurve:Ao,LineCurve3:b0,QuadraticBezierCurve:Ro,QuadraticBezierCurve3:S0,SplineCurve:Co}),w0=class extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new E0[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new E0[s.type]().fromJSON(s))}return this}},hr=class extends w0{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ao(this.currentPoint.clone(),new rt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ro(this.currentPoint.clone(),new rt(t,e),new rt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new To(this.currentPoint.clone(),new rt(t,e),new rt(i,s),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Co(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new lr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ur=class n extends ve{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ke(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new R,d=new rt,f=new R,_=new R,g=new R,m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(_)}for(let y=0;y<=e;y++){let x=i+y*h*s,b=Math.sin(x),w=Math.cos(x);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*b,u.y=t[T].y,u.z=t[T].x*w,o.push(u.x,u.y,u.z),d.x=y/e,d.y=T/(t.length-1),a.push(d.x,d.y);let L=l[3*T+0]*b,O=l[3*T+1],v=l[3*T+0]*w;c.push(L,O,v)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){let b=x+y*t.length,w=b,T=b+t.length,L=b+t.length+1,O=b+1;r.push(w,T,O),r.push(L,O,T)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},gi=class n extends ur{constructor(t=1,e=1,i=4,s=8){let r=new hr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},dr=class n extends ve{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new R,h=new rt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Be=class n extends ve{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],_=0,g=[],m=i/2,p=0;y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function y(){let b=new R,w=new R,T=0,L=(e-t)/i;for(let O=0;O<=r;O++){let v=[],E=O/r,F=E*(e-t)+t;for(let H=0;H<=s;H++){let j=H/s,P=j*l+a,V=Math.sin(P),C=Math.cos(P);w.x=F*V,w.y=-E*i+m,w.z=F*C,u.push(w.x,w.y,w.z),b.set(V,L,C).normalize(),d.push(b.x,b.y,b.z),f.push(j,1-E),v.push(_++)}g.push(v)}for(let O=0;O<s;O++)for(let v=0;v<r;v++){let E=g[v][O],F=g[v+1][O],H=g[v+1][O+1],j=g[v][O+1];h.push(E,F,j),h.push(F,H,j),T+=6}c.addGroup(p,T,0),p+=T}function x(b){let w=_,T=new rt,L=new R,O=0,v=b===!0?t:e,E=b===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),_++;let F=_;for(let H=0;H<=s;H++){let P=H/s*l+a,V=Math.cos(P),C=Math.sin(P);L.x=v*C,L.y=m*E,L.z=v*V,u.push(L.x,L.y,L.z),d.push(0,E,0),T.x=V*.5+.5,T.y=C*.5*E+.5,f.push(T.x,T.y),_++}for(let H=0;H<s;H++){let j=w+H,P=F+H;b===!0?h.push(P,P+1,j):h.push(P+1,P,j),O+=3}c.addGroup(p,O,b===!0?1:2),p+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Po=class n extends Be{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},T0=class n extends ve{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let x=new R,b=new R,w=new R;for(let T=0;T<e.length;T+=3)f(e[T+0],x),f(e[T+1],b),f(e[T+2],w),l(x,b,w,y)}function l(y,x,b,w){let T=w+1,L=[];for(let O=0;O<=T;O++){L[O]=[];let v=y.clone().lerp(b,O/T),E=x.clone().lerp(b,O/T),F=T-O;for(let H=0;H<=F;H++)H===0&&O===T?L[O][H]=v:L[O][H]=v.clone().lerp(E,H/F)}for(let O=0;O<T;O++)for(let v=0;v<2*(T-O)-1;v++){let E=Math.floor(v/2);v%2===0?(d(L[O][E+1]),d(L[O+1][E]),d(L[O][E])):(d(L[O][E+1]),d(L[O+1][E+1]),d(L[O+1][E]))}}function c(y){let x=new R;for(let b=0;b<r.length;b+=3)x.x=r[b+0],x.y=r[b+1],x.z=r[b+2],x.normalize().multiplyScalar(y),r[b+0]=x.x,r[b+1]=x.y,r[b+2]=x.z}function h(){let y=new R;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let b=m(y)/2/Math.PI+.5,w=p(y)/Math.PI+.5;o.push(b,1-w)}_(),u()}function u(){for(let y=0;y<o.length;y+=6){let x=o[y+0],b=o[y+2],w=o[y+4],T=Math.max(x,b,w),L=Math.min(x,b,w);T>.9&&L<.1&&(x<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,x){let b=y*3;x.x=t[b+0],x.y=t[b+1],x.z=t[b+2]}function _(){let y=new R,x=new R,b=new R,w=new R,T=new rt,L=new rt,O=new rt;for(let v=0,E=0;v<r.length;v+=9,E+=6){y.set(r[v+0],r[v+1],r[v+2]),x.set(r[v+3],r[v+4],r[v+5]),b.set(r[v+6],r[v+7],r[v+8]),T.set(o[E+0],o[E+1]),L.set(o[E+2],o[E+3]),O.set(o[E+4],o[E+5]),w.copy(y).add(x).add(b).divideScalar(3);let F=m(w);g(T,E+0,y,F),g(L,E+2,x,F),g(O,E+4,b,F)}}function g(y,x,b,w){w<0&&y.x===1&&(o[x]=y.x-1),b.x===0&&b.z===0&&(o[x]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Kn=class extends hr{constructor(t){super(t),this.uuid=Cs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new hr().fromJSON(s))}return this}},n2={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Ah(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(i&&(r=a2(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let _=e;_<s;_+=e)u=n[_],d=n[_+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return fr(r,o,e,a,l,f,0),o}};function Ah(n,t,e,i,s){let r,o;if(s===x2(n,t,e,i)>0)for(r=t;r<e;r+=i)o=jc(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=jc(r,n[r],n[r+1],o);return o&&Vo(o,o.next)&&(mr(o),o=o.next),o}function Ni(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Vo(e,e.next)||fe(e.prev,e,e.next)===0)){if(mr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function fr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&d2(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?s2(n,i,s,r):i2(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),mr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=r2(Ni(n),t,e),fr(n,t,e,i,s,r,2)):o===2&&o2(n,t,e,i,s,r):fr(Ni(n),t,e,i,s,r,1);break}}}function i2(n){let t=n.prev,e=n,i=n.next;if(fe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,_=i.next;for(;_!==t;){if(_.x>=h&&_.x<=d&&_.y>=u&&_.y<=f&&ms(s,a,r,l,o,c,_.x,_.y)&&fe(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function s2(n,t,e,i){let s=n.prev,r=n,o=n.next;if(fe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,_=h<u?h<d?h:d:u<d?u:d,g=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=A0(f,_,t,e,i),y=A0(g,m,t,e,i),x=n.prevZ,b=n.nextZ;for(;x&&x.z>=p&&b&&b.z<=y;){if(x.x>=f&&x.x<=g&&x.y>=_&&x.y<=m&&x!==s&&x!==o&&ms(a,h,l,u,c,d,x.x,x.y)&&fe(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=f&&b.x<=g&&b.y>=_&&b.y<=m&&b!==s&&b!==o&&ms(a,h,l,u,c,d,b.x,b.y)&&fe(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=g&&x.y>=_&&x.y<=m&&x!==s&&x!==o&&ms(a,h,l,u,c,d,x.x,x.y)&&fe(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=y;){if(b.x>=f&&b.x<=g&&b.y>=_&&b.y<=m&&b!==s&&b!==o&&ms(a,h,l,u,c,d,b.x,b.y)&&fe(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function r2(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Vo(s,r)&&Rh(s,i,i.next,r)&&pr(s,r)&&pr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),mr(i),mr(i.next),i=n=r),i=i.next}while(i!==n);return Ni(i)}function o2(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&m2(o,a)){let l=Ch(o,a);o=Ni(o,o.next),l=Ni(l,l.next),fr(o,t,e,i,s,r,0),fr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function a2(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Ah(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(p2(c));for(s.sort(l2),r=0;r<s.length;r++)e=c2(s[r],e);return e}function l2(n,t){return n.x-t.x}function c2(n,t){let e=h2(n,t);if(!e)return t;let i=Ch(e,n);return Ni(i,i.next),Ni(e,e.next)}function h2(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ms(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),pr(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&u2(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function u2(n,t){return fe(n.prev,n,t.prev)<0&&fe(t.next,n,n.next)<0}function d2(n,t,e,i){let s=n;do s.z===0&&(s.z=A0(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,f2(s)}function f2(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function A0(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function p2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ms(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function m2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!g2(n,t)&&(pr(n,t)&&pr(t,n)&&_2(n,t)&&(fe(n.prev,n,t.prev)||fe(n,t.prev,t))||Vo(n,t)&&fe(n.prev,n,n.next)>0&&fe(t.prev,t,t.next)>0)}function fe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Vo(n,t){return n.x===t.x&&n.y===t.y}function Rh(n,t,e,i){let s=io(fe(n,t,e)),r=io(fe(n,t,i)),o=io(fe(e,i,n)),a=io(fe(e,i,t));return!!(s!==r&&o!==a||s===0&&no(n,e,t)||r===0&&no(n,i,t)||o===0&&no(e,n,i)||a===0&&no(e,t,i))}function no(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function io(n){return n>0?1:n<0?-1:0}function g2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Rh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function pr(n,t){return fe(n.prev,n,n.next)<0?fe(n,t,n.next)>=0&&fe(n,n.prev,t)>=0:fe(n,t,n.prev)<0||fe(n,n.next,t)<0}function _2(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Ch(n,t){let e=new R0(n.i,n.x,n.y),i=new R0(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function jc(n,t,e,i){let s=new R0(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function mr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function R0(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function x2(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ui=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Qc(t),th(i,t);let o=t.length;e.forEach(Qc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,th(i,e[l]);let a=n2.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Qc(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function th(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var As=class n extends ve{constructor(t=new Kn([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:f-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:v2,x,b=!1,w,T,L,O;p&&(x=p.getSpacedPoints(h),b=!0,d=!1,w=p.computeFrenetFrames(h,!1),T=new R,L=new R,O=new R),d||(m=0,f=0,_=0,g=0);let v=a.extractPoints(c),E=v.shape,F=v.holes;if(!ui.isClockWise(E)){E=E.reverse();for(let I=0,ot=F.length;I<ot;I++){let K=F[I];ui.isClockWise(K)&&(F[I]=K.reverse())}}let j=ui.triangulateShape(E,F),P=E;for(let I=0,ot=F.length;I<ot;I++){let K=F[I];E=E.concat(K)}function V(I,ot,K){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(ot,K)}let C=E.length,D=j.length;function B(I,ot,K){let lt,tt,wt,gt=I.x-ot.x,ct=I.y-ot.y,At=K.x-I.x,Vt=K.y-I.y,oe=gt*gt+ct*ct,A=gt*Vt-ct*At;if(Math.abs(A)>Number.EPSILON){let M=Math.sqrt(oe),X=Math.sqrt(At*At+Vt*Vt),at=ot.x-ct/M,st=ot.y+gt/M,ht=K.x-Vt/X,Rt=K.y+At/X,ft=((ht-at)*Vt-(Rt-st)*At)/(gt*Vt-ct*At);lt=at+gt*ft-I.x,tt=st+ct*ft-I.y;let xt=lt*lt+tt*tt;if(xt<=2)return new rt(lt,tt);wt=Math.sqrt(xt/2)}else{let M=!1;gt>Number.EPSILON?At>Number.EPSILON&&(M=!0):gt<-Number.EPSILON?At<-Number.EPSILON&&(M=!0):Math.sign(ct)===Math.sign(Vt)&&(M=!0),M?(lt=-ct,tt=gt,wt=Math.sqrt(oe)):(lt=gt,tt=ct,wt=Math.sqrt(oe/2))}return new rt(lt/wt,tt/wt)}let N=[];for(let I=0,ot=P.length,K=ot-1,lt=I+1;I<ot;I++,K++,lt++)K===ot&&(K=0),lt===ot&&(lt=0),N[I]=B(P[I],P[K],P[lt]);let k=[],W,nt=N.concat();for(let I=0,ot=F.length;I<ot;I++){let K=F[I];W=[];for(let lt=0,tt=K.length,wt=tt-1,gt=lt+1;lt<tt;lt++,wt++,gt++)wt===tt&&(wt=0),gt===tt&&(gt=0),W[lt]=B(K[lt],K[wt],K[gt]);k.push(W),nt=nt.concat(W)}for(let I=0;I<m;I++){let ot=I/m,K=f*Math.cos(ot*Math.PI/2),lt=_*Math.sin(ot*Math.PI/2)+g;for(let tt=0,wt=P.length;tt<wt;tt++){let gt=V(P[tt],N[tt],lt);_t(gt.x,gt.y,-K)}for(let tt=0,wt=F.length;tt<wt;tt++){let gt=F[tt];W=k[tt];for(let ct=0,At=gt.length;ct<At;ct++){let Vt=V(gt[ct],W[ct],lt);_t(Vt.x,Vt.y,-K)}}}let G=_+g;for(let I=0;I<C;I++){let ot=d?V(E[I],nt[I],G):E[I];b?(L.copy(w.normals[0]).multiplyScalar(ot.x),T.copy(w.binormals[0]).multiplyScalar(ot.y),O.copy(x[0]).add(L).add(T),_t(O.x,O.y,O.z)):_t(ot.x,ot.y,0)}for(let I=1;I<=h;I++)for(let ot=0;ot<C;ot++){let K=d?V(E[ot],nt[ot],G):E[ot];b?(L.copy(w.normals[I]).multiplyScalar(K.x),T.copy(w.binormals[I]).multiplyScalar(K.y),O.copy(x[I]).add(L).add(T),_t(O.x,O.y,O.z)):_t(K.x,K.y,u/h*I)}for(let I=m-1;I>=0;I--){let ot=I/m,K=f*Math.cos(ot*Math.PI/2),lt=_*Math.sin(ot*Math.PI/2)+g;for(let tt=0,wt=P.length;tt<wt;tt++){let gt=V(P[tt],N[tt],lt);_t(gt.x,gt.y,u+K)}for(let tt=0,wt=F.length;tt<wt;tt++){let gt=F[tt];W=k[tt];for(let ct=0,At=gt.length;ct<At;ct++){let Vt=V(gt[ct],W[ct],lt);b?_t(Vt.x,Vt.y+x[h-1].y,x[h-1].x+K):_t(Vt.x,Vt.y,u+K)}}}J(),et();function J(){let I=s.length/3;if(d){let ot=0,K=C*ot;for(let lt=0;lt<D;lt++){let tt=j[lt];Lt(tt[2]+K,tt[1]+K,tt[0]+K)}ot=h+m*2,K=C*ot;for(let lt=0;lt<D;lt++){let tt=j[lt];Lt(tt[0]+K,tt[1]+K,tt[2]+K)}}else{for(let ot=0;ot<D;ot++){let K=j[ot];Lt(K[2],K[1],K[0])}for(let ot=0;ot<D;ot++){let K=j[ot];Lt(K[0]+C*h,K[1]+C*h,K[2]+C*h)}}i.addGroup(I,s.length/3-I,0)}function et(){let I=s.length/3,ot=0;bt(P,ot),ot+=P.length;for(let K=0,lt=F.length;K<lt;K++){let tt=F[K];bt(tt,ot),ot+=tt.length}i.addGroup(I,s.length/3-I,1)}function bt(I,ot){let K=I.length;for(;--K>=0;){let lt=K,tt=K-1;tt<0&&(tt=I.length-1);for(let wt=0,gt=h+m*2;wt<gt;wt++){let ct=C*wt,At=C*(wt+1),Vt=ot+lt+ct,oe=ot+tt+ct,A=ot+tt+At,M=ot+lt+At;vt(Vt,oe,A,M)}}}function _t(I,ot,K){l.push(I),l.push(ot),l.push(K)}function Lt(I,ot,K){Tt(I),Tt(ot),Tt(K);let lt=s.length/3,tt=y.generateTopUV(i,s,lt-3,lt-2,lt-1);St(tt[0]),St(tt[1]),St(tt[2])}function vt(I,ot,K,lt){Tt(I),Tt(ot),Tt(lt),Tt(ot),Tt(K),Tt(lt);let tt=s.length/3,wt=y.generateSideWallUV(i,s,tt-6,tt-3,tt-2,tt-1);St(wt[0]),St(wt[1]),St(wt[3]),St(wt[1]),St(wt[2]),St(wt[3])}function Tt(I){s.push(l[I*3+0]),s.push(l[I*3+1]),s.push(l[I*3+2])}function St(I){r.push(I.x),r.push(I.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return y2(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new E0[s.type]().fromJSON(s)),new n(i,t.options)}},v2={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new rt(r,o),new rt(a,l),new rt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],_=t[s*3+2],g=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new rt(o,1-l),new rt(c,1-u),new rt(d,1-_),new rt(g,1-p)]:[new rt(a,1-l),new rt(h,1-u),new rt(f,1-_),new rt(m,1-p)]}};function y2(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Lo=class n extends ve{constructor(t=new Kn([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new $t(s,3)),this.setAttribute("normal",new $t(r,3)),this.setAttribute("uv",new $t(o,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,_=d.holes;ui.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=_.length;m<p;m++){let y=_[m];ui.isClockWise(y)===!0&&(_[m]=y.reverse())}let g=ui.triangulateShape(f,_);for(let m=0,p=_.length;m<p;m++){let y=_[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=g.length;m<p;m++){let y=g[m],x=y[0]+u,b=y[1]+u,w=y[2]+u;i.push(x,b,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return M2(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function M2(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var En=class n extends ve{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new R,d=new R,f=[],_=[],g=[],m=[];for(let p=0;p<=i;p++){let y=[],x=p/i,b=0;p===0&&o===0?b=.5/e:p===i&&l===Math.PI&&(b=-.5/e);for(let w=0;w<=e;w++){let T=w/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+x*a),_.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(T+b,1-x),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let x=h[p][y+1],b=h[p][y],w=h[p+1][y],T=h[p+1][y+1];(p!==0||o>0)&&f.push(x,b,T),(p!==i-1||l<Math.PI)&&f.push(b,w,T)}this.setIndex(f),this.setAttribute("position",new $t(_,3)),this.setAttribute("normal",new $t(g,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Io=class n extends T0{constructor(t=1,e=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},jn=class n extends ve{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new R,u=new R,d=new R;for(let f=0;f<=i;f++)for(let _=0;_<=s;_++){let g=_/s*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(_/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let _=1;_<=s;_++){let g=(s+1)*f+_-1,m=(s+1)*(f-1)+_-1,p=(s+1)*(f-1)+_,y=(s+1)*f+_;o.push(g,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Do=class extends pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=q0,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Uo=class extends pi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Zt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=q0,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};function so(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function b2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Rs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},C0=class extends Rs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ac,endingEnd:ac}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case lc:r=t,a=2*e-i;break;case cc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case lc:o=t,l=2*i-e;break;case cc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(i-e)/(s-e),g=_*_,m=g*_,p=-d*m+2*d*g-d*_,y=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*_+1,x=(-1-f)*m+(1.5+f)*g+.5*_,b=f*m-f*g;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+y*o[c+w]+x*o[l+w]+b*o[u+w];return r}},P0=class extends Rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},L0=class extends Rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=so(e,this.TimeBufferType),this.values=so(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:so(t.times,Array),values:so(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new L0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new P0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new C0(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case oo:e=this.InterpolantFactoryMethodDiscrete;break;case ao:e=this.InterpolantFactoryMethodLinear;break;case ba:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return ao;case this.InterpolantFactoryMethodSmooth:return ba}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&b2(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ba,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let _=0;_!==i;++_){let g=e[u+_];if(g!==e[d+_]||g!==e[f+_]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=ao;var Oi=class extends wn{};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=oo;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var I0=class extends wn{};I0.prototype.ValueTypeName="color";var D0=class extends wn{};D0.prototype.ValueTypeName="number";var U0=class extends Rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)mn.slerpFlat(r,0,o,c-a,o,c,l);return r}},gr=class extends wn{InterpolantFactoryMethodLinear(t){return new U0(this.times,this.values,this.getValueSize(),t)}};gr.prototype.ValueTypeName="quaternion";gr.prototype.DefaultInterpolation=ao;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends wn{};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=oo;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var N0=class extends wn{};N0.prototype.ValueTypeName="vector";var O0=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],_=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null}}},S2=new O0,F0=class{constructor(t){this.manager=t!==void 0?t:S2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};F0.DEFAULT_MATERIAL_NAME="__DEFAULT";var _r=class extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Bi=class extends _r{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},$a=new Ee,eh=new R,nh=new R,No=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;eh.setFromMatrixPosition(t.matrixWorld),e.position.copy(eh),nh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nh),e.updateMatrixWorld(),$a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($a),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply($a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ih=new Ee,Zs=new R,Ka=new R,B0=class extends No{constructor(){super(new Ve(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Zs.setFromMatrixPosition(t.matrixWorld),i.position.copy(Zs),Ka.copy(i.position),Ka.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ka),i.updateMatrixWorld(),s.makeTranslation(-Zs.x,-Zs.y,-Zs.z),ih.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ih)}},Oo=class extends _r{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new B0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},z0=class extends No{constructor(){super(new Mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zi=class extends _r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new z0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Fo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=sh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=sh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function sh(){return(typeof performance>"u"?Date:performance).now()}var $0="\\[\\]\\.:\\/",E2=new RegExp("["+$0+"]","g"),K0="[^"+$0+"]",w2="[^"+$0.replace("\\.","")+"]",T2=/((?:WC+[\/:])*)/.source.replace("WC",K0),A2=/(WCOD+)?/.source.replace("WCOD",w2),R2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",K0),C2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",K0),P2=new RegExp("^"+T2+A2+R2+C2+"$"),L2=["material","materials","bones","map"],H0=class{constructor(t,e,i){let s=i||he.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},he=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(E2,"")}static parseTrackName(t){let e=P2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);L2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};he.Composite=H0;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _3=new Float32Array(1);var Bo=class{constructor(t,e,i=0,s=1/0){this.ray=new Ss(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,i=[]){return k0(t,this,i,e),i.sort(rh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)k0(t[s],this,i,e);return i.sort(rh),i}};function rh(n,t){return n.distance-t.distance}function k0(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)k0(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"159"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="159");var Ls=class n{static createButton(t){let e=document.createElement("button");function i(){let l=null;async function c(u){u.addEventListener("end",h),await t.xr.setSession(u),e.textContent="EXIT VR",l=u}function h(){l.removeEventListener("end",h),e.textContent="ENTER VR",l=null}e.style.display="",e.style.cursor="pointer",e.style.left="calc(50% - 50px)",e.style.width="100px",e.textContent="ENTER VR",e.onmouseenter=function(){e.style.opacity="1.0"},e.onmouseleave=function(){e.style.opacity="0.5"},e.onclick=function(){if(l===null){let u={optionalFeatures:["local-floor","bounded-floor","hand-tracking","layers"]};navigator.xr.requestSession("immersive-vr",u).then(c)}else l.end()}}function s(){e.style.display="",e.style.cursor="auto",e.style.left="calc(50% - 75px)",e.style.width="150px",e.onmouseenter=null,e.onmouseleave=null,e.onclick=null}function r(){s(),e.textContent="VR NOT SUPPORTED"}function o(l){s(),console.warn("Exception when trying to call xr.isSessionSupported",l),e.textContent="VR NOT ALLOWED"}function a(l){l.style.position="absolute",l.style.bottom="20px",l.style.padding="12px 6px",l.style.border="1px solid #fff",l.style.borderRadius="4px",l.style.background="rgba(0,0,0,0.1)",l.style.color="#fff",l.style.font="normal 13px sans-serif",l.style.textAlign="center",l.style.opacity="0.5",l.style.outline="none",l.style.zIndex="999"}if("xr"in navigator)return e.id="VRButton",e.style.display="none",a(e),navigator.xr.isSessionSupported("immersive-vr").then(function(l){l?i():r(),l&&n.xrSessionIsGranted&&e.click()}).catch(o),e;{let l=document.createElement("a");return window.isSecureContext===!1?(l.href=document.location.href.replace(/^http:/,"https:"),l.innerHTML="WEBXR NEEDS HTTPS"):(l.href="https://immersiveweb.dev/",l.innerHTML="WEBXR NOT AVAILABLE"),l.style.left="calc(50% - 90px)",l.style.width="180px",l.style.textDecoration="none",a(l),l}}static registerSessionGrantedListener(){if(typeof navigator<"u"&&"xr"in navigator){if(/WebXRViewer\//i.test(navigator.userAgent))return;navigator.xr.addEventListener("sessiongranted",()=>{n.xrSessionIsGranted=!0})}}};Ls.xrSessionIsGranted=!1;Ls.registerSessionGrantedListener();var Go=class extends Bt{constructor(t,e){super(),this.m=t,this.visible=!1,this.frame=-1;let[i,s]=t.grid,[r,o,a]=t.win,[l,c]=t.src,[h,u]=t.vid;this.video=Object.assign(e||document.createElement("video"),{src:t.video,muted:t.muted!==!1,loop:!!t.loop,playsInline:!0,preload:"auto"});let d=this.tex=new wo(this.video);d.colorSpace=ue,d.minFilter=d.magFilter=Pe,d.generateMipmaps=!1,this.uVid={value:d};let f=this.uVid,_=this.depth=new Ts(new Float32Array(i*s).fill(2.4),i,s,W0,Pn);_.needsUpdate=!0;let g=new Xt().set(...t.cam.flatMap(F=>F.slice(0,3))).invert(),m=new R(...t.cam.map(F=>-F[3])).applyMatrix3(g),p=[],y=[],x=[],b=Math.min(s-1,Math.floor(u/a)-1);for(let F=0;F<s;F++)for(let H=0;H<i;H++){let j=new R((r+H*a)/l,1-(o+F*a)/c,1).applyMatrix3(g);if(p.push(j.x,j.y,j.z),y.push(H*a/(2*h),1-F*a/u),H<i-1&&F<b){let P=F*i+H;x.push(P,P+i,P+1,P+1,P+i,P+i+1)}}let w=new ve;w.setAttribute("position",new $t(p,3)),w.setAttribute("uv",new $t(y,2)),w.setIndex(x);let T=new R(...t.floor).normalize(),L=new le(T.x,T.y,T.z,T.dot(m.clone().add(new R(...t.shift)))),O=F=>(F.onBeforeCompile=H=>{Object.assign(H.uniforms,{uDepth:{value:_},uOff:{value:m},uVid:f,uFloor:{value:L}}),H.vertexShader=`uniform sampler2D uDepth; uniform vec3 uOff; uniform vec4 uFloor; varying vec2 vVid; varying float vCut;
`+H.vertexShader.replace("#include <begin_vertex>",`
        ivec2 g = ivec2(gl_VertexID % ${i}, gl_VertexID / ${i}); float w = texelFetch(uDepth, g, 0).r, lo = w, hi = w;
        for (int k = 0; k < 4; k++) { ivec2 q = clamp(g + ivec2(k == 0 ? 1 : k == 1 ? -1 : 0, k == 2 ? 1 : k == 3 ? -1 : 0), ivec2(0), ivec2(${i-1}, ${s-1})); float d = texelFetch(uDepth, q, 0).r; lo = min(lo, d); hi = max(hi, d); }
        float down = dot(uFloor.xyz, position); if (down < -.001) w = min(w, (.012 - uFloor.w) / down); // nothing sinks below the ground
        vCut = hi - lo > ${(t.cut||.16).toFixed(2)} ? 1. : 0.; vVid = uv; vec3 transformed = position * w + uOff;`),H.fragmentShader=`uniform sampler2D uVid; varying vec2 vVid; varying float vCut;
`+H.fragmentShader.replace("void main() {",`void main() {
 if (vCut > .9 || texture2D(uVid, vVid + vec2(.5, 0.)).g < .4) discard;`),F.isMeshBasicMaterial&&(H.fragmentShader=H.fragmentShader.replace("#include <map_fragment>","vec3 c = texture2D(uVid, vVid).rgb; diffuseColor.rgb = mix(pow(c * .9478672986 + .0521327014, vec3(2.4)), c * .0773993808, vec3(lessThanEqual(c, vec3(.04045))));"))},F.customProgramCacheKey=()=>`vol${i}x${s}x${t.cut}`,F),v=new zt(w,O(new we({side:Ze,toneMapped:!1})));v.customDepthMaterial=O(new rr({depthPacking:X0,side:Ze})),v.castShadow=!0,v.frustumCulled=!1,v.position.set(...t.shift);let E=new Bt;E.add(v),E.quaternion.setFromUnitVectors(new R(...t.floor).normalize(),new R(0,1,0)),this.add(E)}async load(){let[t,e]=this.m.grid,i=await fetch(this.m.depth),s=new Uint8Array(await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),r=this.m.frames*t*e,o=t*e,a=this.frames=new Int16Array(r);for(let l=0;l<r;l++)a[l]=(l>=o?a[l-o]:0)+((s[l]|s[l+r]<<8)<<16>>16);this.show(0)}show(t){if(!this.frames||(t=Math.min(this.m.frames-1,Math.max(0,t)),t===this.frame))return;this.frame=t;let{lo:e,step:i,grid:[s,r]}=this.m,o=this.depth.image.data,a=t*s*r;for(let l=0;l<o.length;l++)o[l]=e+this.frames[a+l]*i;this.depth.needsUpdate=!0}unlock(){let t=this.video;return t.muted=!1,t.play().then(()=>{this.visible||t.pause()}).catch(()=>{})}play(t=0,e){let i=this.video;e||(this.visible=!0),Math.abs(i.currentTime-t)>.02&&(i.currentTime=t);let s=this.run=(this.run||0)+1;if(i.requestVideoFrameCallback){let r=(o,a)=>{s===this.run&&(e&&(e(),e=null,this.visible=!0),this.show(Math.round(a.mediaTime*30)),this.hold&&(this.hold=!1,i.pause()),i.requestVideoFrameCallback(r))};i.requestVideoFrameCallback(r)}else i.ontimeupdate=()=>{s===this.run&&(e&&(e(),e=null,this.visible=!0),this.show(Math.round(i.currentTime*30)))};return i.play().catch(()=>{})}stop(){this.run=(this.run||0)+1,this.video.pause(),this.visible=!1}freeze(){let t=this.video,e=document.createElement("canvas");this.run=(this.run||0)+1,t.pause(),e.width=this.m.vid[0]*2,e.height=this.m.vid[1],e.getContext("2d").drawImage(t,0,0,e.width,e.height);let i=new mi(e);return i.colorSpace=ue,i.generateMipmaps=!1,i.minFilter=Pe,this.tex.dispose(),this.tex=this.uVid.value=i,this.frames=null,this.video=null,t}dispose(){let t=this.video;return this.run=(this.run||0)+1,t?.pause(),this.video=this.frames=null,this.tex.dispose(),this.depth.dispose(),this.removeFromParent(),this.traverse(e=>{e.geometry?.dispose(),e.material?.dispose(),e.customDepthMaterial?.dispose()}),t}};function Lh(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new ve,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let _=0;_<f.count;++_)u.push(f.getX(_)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Ph(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let g=0;g<o[h].length;++g)f.push(o[h][g][d]);let _=Ph(f);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}return l}function Ph(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let o=new t(r),a=0;for(let c=0;c<n.length;++c)o.set(n[c].array,a),a+=n[c].array.length;let l=new Ge(o,e,i);return s!==void 0&&(l.gpuType=s),l}var Wo=(n,t,e)=>{let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new mi(i);return s.colorSpace=ue,s.anisotropy=4,s},Ih=7,ze=()=>(Ih=Ih*16807%2147483647)/2147483647,xr=(n,t)=>{let e=Wo(256,256,(i,s,r)=>{i.fillStyle=n,i.fillRect(0,0,s,r);for(let o=0;o<8;o++)i.fillStyle=`rgba(${ze()<.5?"0,0,0":"255,230,190"},${ze()*.16})`,t?i.fillRect(o*32,0,32,r):i.fillRect(0,o*32,s,32),i.fillStyle="rgba(30,12,4,.6)",t?i.fillRect(o*32,0,2,r):i.fillRect(0,o*32,s,2);for(let o=0;o<260;o++){i.fillStyle=`rgba(40,18,6,${ze()*.16})`;let a=20+ze()*70;t?i.fillRect(ze()*s,ze()*r,1,a):i.fillRect(ze()*s,ze()*r,a,1)}});return e.wrapS=e.wrapT=Ms,e};function Dh(n){let t=[],e={},i=C=>new Do({roughness:1,...C}),s=new Fe(1,1,1);n.add(new zt(new En(150,24,16),new we({side:ge,fog:!1,map:Wo(4,512,(C,D,B)=>{let N=C.createLinearGradient(0,0,0,B);[[0,"#3b4a78"],[.28,"#a7667a"],[.42,"#f0905f"],[.5,"#ffd08a"],[1,"#ffd08a"]].forEach(k=>N.addColorStop(...k)),C.fillStyle=N,C.fillRect(0,0,D,B)})}))),n.fog=new Eo("#f3a873",26,105);let r=new zt(new dr(7,40),new we({color:"#fff0c4",fog:!1}));r.position.set(-14,15,-120),r.lookAt(0,0,0),n.add(r),n.add(new Bi("#ffdcb8","#8a4a2c",2.2));let o=new zi("#ffc98a",3.2);o.position.set(-9,20,-20),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:1,far:60}),o.shadow.bias=-6e-4,o.shadow.normalBias=.04,n.add(o);let a=new zi("#ffd9b8",1.3);a.position.set(5,7,12),n.add(a);let l=Wo(512,512,(C,D,B)=>{C.fillStyle="#c98652",C.fillRect(0,0,D,B);for(let N=0;N<5e3;N++)C.fillStyle=ze()<.5?`rgba(90,45,20,${ze()*.2})`:`rgba(255,215,165,${ze()*.2})`,C.beginPath(),C.arc(ze()*D,ze()*B,ze()*3,0,7),C.fill()});l.wrapS=l.wrapT=Ms,l.repeat.set(26,26);let c=new zt(new dr(130,48),i({map:l}));c.rotation.x=-Math.PI/2,c.position.set(2.3,0,3.1),c.receiveShadow=!0,c.name="dirt",n.add(c),t.push(c);let h=i({map:xr("#8a5a36",!0)}),u=i({color:"#5b3722"}),d=i({color:"#1d110c"}),f=new we({color:"#ffc067"}),_=i({color:"#3b3a40",roughness:.6}),g=(C,D,B,N,k,W,nt,G,J)=>{let et=new zt(s,D);return et.position.set(B,N,k),et.scale.set(W,nt,G),et.castShadow=et.receiveShadow=!0,C.add(et),J&&t.push(et),et},m=(C,D,B,N,k,W)=>{let nt=new zt(new $n(W,W/5),i({map:Wo(640,128,(G,J,et)=>{G.fillStyle="#f0dcae",G.fillRect(0,0,J,et),G.strokeStyle="#6b2f1c",G.lineWidth=8,G.strokeRect(8,8,J-16,et-16),G.fillStyle="#6b2f1c",G.font='900 78px Rockwell, "Roboto Slab", Georgia, serif',G.textAlign="center",G.textBaseline="middle",G.fillText(D,J/2,et/2+5,J-60)})}));nt.position.set(B,N,k),C.add(nt)},p=(C,D,B,N)=>{g(C,u,D,B,N,1.15,1.35,.05),g(C,f,D,B,N+.03,.95,1.15,.03).castShadow=!1,g(C,u,D,B,N+.05,.06,1.15,.03),g(C,u,D,B,N+.05,.95,.06,.03)},y=({at:[C,D],turn:B,w:N,h:k,d:W=7,tone:nt,name:G,door:J=0,key:et,porch:bt=!0,front:_t=!0,bat:Lt})=>{let vt=new Bt,Tt=i({map:xr(nt)}),St=1.9,I=2.5,ot=-N/2,K=N/2,lt=J-St/2,tt=J+St/2,wt=k+1.2;g(vt,Tt,(ot+lt)/2,wt/2,0,lt-ot,wt,.2,1),g(vt,Tt,(tt+K)/2,wt/2,0,K-tt,wt,.2,1),g(vt,Tt,J,(I+wt)/2,0,St,wt-I,.2,1);for(let ct of[ot+.1,K-.1])g(vt,Tt,ct,k/2,-W/2,.2,k,W,1);g(vt,Tt,0,k/2,-W,N,k,.2,1),g(vt,u,0,k,-W/2,N+.1,.14,W,1);let gt=Math.min(3.4,W-.2);g(vt,d,0,1.6,-gt,N-.5,3.2,.1,1),g(vt,d,0,.02,-gt/2,N-.5,.04,gt),g(vt,d,0,Math.min(3.1,k-.1),-gt/2,N-.5,.05,gt);for(let ct of[-1,1])g(vt,d,Math.max(ot+.24,Math.min(K-.24,J+ct*1.5)),1.55,-.12-gt/2,.04,3.1,gt);if(g(vt,u,0,wt+.06,.05,N+.4,.16,.4),bt){g(vt,h,0,.03,1.15,N,.06,2.1),g(vt,h,0,3,1.15,N+.2,.1,2.3).rotation.x=.1;for(let ct of[ot+.15,K-.15])g(vt,u,ct,1.5,2.05,.13,3,.13)}if(Lt)for(let ct of[-1,1]){let At=new Bt,Vt=St/2-.02,oe=-ct*Vt/2;At.position.set(J+ct*St/2,0,0);for(let A of[.55,1.12,1.66])g(At,u,oe,A,0,Vt,.1,.06);for(let A of[.05,Vt-.05])g(At,u,-ct*A,1.12,0,.09,1.22,.06);for(let A=.66;A<1.6;A+=.095)g(At,h,oe,A,0,Vt-.14,.06,.03).rotation.x=.5;g(At,u,-ct*.22,1.76,0,.38,.12,.05),vt.add(At),(e[et]||=[]).push([At,ct,Vt])}else for(let ct of[-1,1]){let At=new Bt;At.position.set(J+ct*St/2,0,.12),g(At,u,-ct*St/4,I/2,0,St/2-.02,I,.06),g(At,h,-ct*St/4,I*.72,.035,St/2-.25,.7,.02),g(At,h,-ct*St/4,I*.3,.035,St/2-.25,.9,.02),vt.add(At),et&&(e[et]||=[]).push([At,ct,St/2])}if(_t)for(let ct of[(ot+lt)/2,(tt+K)/2])p(vt,ct,1.6,.13);if(k>5)for(let ct of[-N*.3,0,N*.3])p(vt,ct,5,.13);return m(vt,G,0,k>5?k+.4:Math.max(3.65,k+.25),.22,Math.min(N*.8,5.5)),vt.position.set(C,0,D),vt.rotation.y=B,n.add(vt),vt},x=Math.PI/2,b=-x;y({at:[-7,2.6],turn:x,w:4.2,h:3.7,tone:"#7f8b7a",name:"BARBER",key:"c2"}),y({at:[-7.7,-5.15],turn:x,w:10,h:6.6,tone:"#9c4f38",name:"HOTEL",key:"l2"}),y({at:[-7.7,11.6],turn:x,w:7.4,h:4,tone:"#b58550",name:"BANK"}),y({at:[-7.7,17.84],turn:x,w:5.2,h:3.6,tone:"#8f7a5c",name:"TAILOR"}),y({at:[-7.66,25],turn:x,w:8,h:6.6,tone:"#8a5a40",name:"BOARDING"}),y({at:[6.3,11.87],turn:b,w:5.2,h:3.7,tone:"#a8693f",name:"DRY GOODS",porch:!1}),y({at:[4.5,10.35],turn:Math.PI,w:3.4,h:3.4,d:4.6,tone:"#7d6a52",name:"ASSAYER",key:"b2",porch:!1,front:!1}),y({at:[6.3,23.5],turn:b,w:10,h:6.6,tone:"#8f7a5c",name:"GENERAL STORE"}),y({at:[-.5,-9.05],turn:0,w:7,h:4.4,tone:"#8a5a40",name:"SHERIFF",key:"sheriff"}),y({at:[-1,37],turn:Math.PI,w:9,h:4.6,tone:"#7f8b7a",name:"DEPOT"});{g(n,i({map:xr("#a8693f")}),13.3,3.4,.9,13.4,6.8,8.6,1);let C=new Bt;C.position.set(6.6,0,.9),C.rotation.y=b,n.add(C),g(C,h,0,.03,1.1,8.6,.06,2.1),g(C,h,0,3.2,1.1,8.8,.12,2.3),g(C,u,0,6.9,.05,9,.2,.5);for(let D of[-2.9,.8,4.15])g(C,u,D,1.6,2.1,.14,3.2,.14);g(C,u,0,4.15,2.15,8.7,.08,.08);for(let D=0;D<=17;D++)g(C,u,-4.25+D*.5,3.7,2.15,.05,.9,.05);for(let D of[-3.2,-1,1.2,3.4])p(C,D,1.6,.05),p(C,D,5,.05);m(C,"SALOON",0,7.7,.1,6.4),g(C,u,0,7.7,0,6.8,1.6,.12),y({at:[7.85,-5.6],turn:b,w:4.2,h:6.4,d:5,tone:"#a8693f",name:"WHISKEY",key:"bad",door:.25,porch:!1,front:!1,bat:!0})}y({at:[5.2,-7.35],turn:-.3,w:2.7,h:3,d:2.4,tone:"#7f8b7a",name:"TICKETS",key:"v",porch:!1,front:!1});{let C=i({map:xr("#a9794a",!0)}),D=[[-.24,0],[.24,0],[.42,1.45],[.27,2.02],[-.27,2.02],[-.42,1.45]],B=W=>{let nt=new Kn;return D.forEach(([G,J],et)=>et?nt.lineTo(G*W,1+(J-1)*W):nt.moveTo(G*W,1+(J-1)*W)),nt.closePath(),nt},N=W=>{let nt=W.attributes.position,G=W.attributes.uv;for(let J=0;J<nt.count;J++)G.setXY(J,nt.getX(J)+.5,nt.getY(J)/2);return W},k=(W,nt,G,J)=>{let et=new zt(N(new As(nt,{depth:G,bevelEnabled:!1})),W);return et.position.z=J,et.castShadow=et.receiveShadow=!0,et};for(let[W,nt,G,J]of[[-7.52,9.42,x-.25,"b1"],[-6.7,.98,x],[5.9,9.55,b],[3.35,-8.8,0]]){let et=new Bt,bt=B(1);bt.holes.push(B(.9)),et.add(k(d,B(.98),.03,0),k(C,bt,.42,0));let _t=new Bt;_t.position.set(.42,0,.43);let Lt=k(C,B(1),.05,0);Lt.position.x=-.42,_t.add(Lt),g(_t,u,-.42,1.35,.06,.09,.7,.03),g(_t,u,-.42,1.45,.06,.38,.09,.03),et.add(_t),et.position.set(W,.04,nt),et.rotation.set(0,G,0),n.add(et),J&&(e[J]||=[]).push([_t,1,.84]),t.push(et.children[1])}}{let C=new Bt,D=i({map:xr("#8e3b2a")});C.position.set(4.7,0,3.8),n.add(C),g(C,D,0,1.55,0,1.5,1.5,2.3,1),g(C,u,0,2.36,0,1.75,.12,2.7,1),g(C,d,-.76,1.55,.72,.04,1.35,.8);{let B=new Bt;B.position.set(-.8,0,.3),B.rotation.y=0;let N=new Bt;N.position.copy(B.position),N.rotation.y=b,N.add(B),B.position.set(0,0,0),g(B,D,.42,1.55,0,.82,1.36,.05),g(B,d,.42,1.85,.03,.5,.45,.02),C.add(N),(e.j||=[]).push([B,-1,.84])}g(C,d,-.76,1.85,-.55,.04,.6,.6),g(C,h,0,1.2,-1.6,1.4,.2,.9),g(C,h,0,1.6,-1.25,1.4,.7,.1);for(let[B,N,k,W]of[[.2,2.65,.5,.5],[-.3,2.6,-.3,.4]])g(C,h,B,N,k,W,W,W*1.4);for(let[B,N]of[[-1.15,.48],[1.05,.62]])for(let k of[-.85,.85]){let W=new zt(new jn(N,.06,6,20),u);W.rotation.y=x,W.position.set(k,N+.04,B),W.castShadow=!0,C.add(W);for(let nt=0;nt<4;nt++){let G=g(C,u,k,N+.04,B,.05,N*2,.05);G.rotation.x=nt*Math.PI/4}}}{let C=new Bt,D=i({color:"#e8d6b0"});C.position.set(5.5,0,-17),C.rotation.y=-.42,n.add(C),g(C,h,0,.95,0,2.5,.7,1.3,1),g(C,d,0,.4,0,2.3,.6,.9,1);let B=new zt(new Be(.75,.75,2.4,16,1,!1,0,Math.PI),D);B.rotation.set(0,0,x),B.rotation.order="ZYX",B.position.y=1.25,B.castShadow=!0,C.add(B),t.push(B),g(C,D,0,1.45,0,2.35,.7,1.2,1);for(let N of[-.85,.85])for(let k of[-.75,.75]){let W=new zt(new jn(.5,.06,6,20),u);W.position.set(N,.54,k),W.castShadow=!0,C.add(W);for(let nt=0;nt<4;nt++)g(C,u,N,.54,k,.05,1,.05).rotation.z=nt*Math.PI/4}}{let C=new Bt;for(let[N,k]of[[-1,-1],[1,-1],[-1,1],[1,1]])g(C,u,N,2.5,k,.2,5,.2);let D=new zt(new Be(1.7,1.7,2.5,18),h),B=new zt(new Po(2,1,18),u);D.position.y=6.2,B.position.y=7.9,C.add(D,B),C.position.set(-9.5,0,-19),n.add(C)}let w=(C,D)=>{let B=new zt(new Be(.3,.27,.85,14),h);B.position.set(C,.43,D),B.castShadow=B.receiveShadow=!0,n.add(B),t.push(B);for(let N of[.2,.66]){let k=new zt(new Be(.305,.3,.05,14),_);k.position.set(C,N,D),n.add(k)}};for(let C of[[-5.4,.6],[-5.5,-.4],[-5.5,13.7],[4.2,-2.3],[4.2,5.6],[4.1,9],[-3.3,-7.6],[2.2,14.5]])w(...C);for(let[C,D,B]of[[-5.3,6.6,.7],[4.2,-1.3,.65],[-4.4,-8,.7],[4,15.4,.7]])g(n,h,C,B/2,D,B,B,B,1);let T=i({color:"#5d7a45",flatShading:!0});for(let[C,D,B]of[[8,-19,1.2],[-12,-24,1.5],[3,30,1.1],[13,32,1.4],[-3,33,.9],[16,-14,1.3]]){let N=new Bt,k=(W,nt,G,J,et=0)=>{let bt=new zt(new gi(J,G,3,7),T);bt.position.set(W,nt,0),bt.rotation.z=et,bt.castShadow=!0,N.add(bt)};k(0,1.3,2.2,.24),k(.42,1.3,.4,.14,x),k(.68,1.75,.7,.14),k(-.4,1.7,.35,.13,x),k(-.62,2.05,.5,.13),N.position.set(C,0,D),N.scale.setScalar(B),n.add(N)}let L=i({color:"#a8543a",flatShading:!0});for(let C=0;C<13;C++){let D=C/13*Math.PI*2+ze()*.3,B=74+ze()*22,N=9+ze()*8,k=9+ze()*12,W=new zt(new Be(N*.72,N,k,8),L);W.position.set(Math.sin(D)*B,k/2-.3,Math.cos(D)*B),n.add(W)}let O=["#4f7f56","#8a5a2a","#6d8f97"].map(C=>i({color:C,roughness:.25})),v=[],E=[[0,0],[.045,0],[.05,.02],[.05,.16],[.02,.21],[.018,.27],[.024,.28],[0,.28]].map(C=>new rt(...C)),F=new ur(E,10);for(let[C,[D,B,N]]of[[-5.4,.855,.6],[-5.5,.855,-.35],[-5.55,.855,-.5],[-5.5,.855,13.7],[4.2,.855,-2.3],[4.12,.855,5.6],[4.3,.855,5.55],[4.1,.855,9],[-3.3,.855,-7.6],[2.2,.855,14.5],[-5.3,.7,6.5],[4.2,.65,-1.4]].entries()){let k=new zt(F,O[C%3]);k.position.set(D,B,N),k.castShadow=!0,n.add(k);let W=new zt(new Fe(.2,.36,.2),new we({visible:!1}));W.position.y=.14,W.userData.bottle=k,k.add(W),t.push(W),v.push(k)}let H=new Set([...Object.values(e).flat().map(C=>C[0]),...v]),j=new Map,P=[];n.updateMatrixWorld(!0);let V=C=>{if(!H.has(C)){if(C.isMesh&&C.material.visible!==!1&&C.material.fog){let D=C.material.uuid+C.castShadow+C.receiveShadow;j.has(D)||j.set(D,[]),j.get(D).push(C)}C.children.forEach(V)}};n.children.forEach(V);for(let C of j.values()){if(C.length<2)continue;let D=Lh(C.map(N=>{let k=N.geometry.index?N.geometry.toNonIndexed():N.geometry.clone();for(let W of Object.keys(k.attributes))["position","normal","uv"].includes(W)||k.deleteAttribute(W);return k.clearGroups(),k.applyMatrix4(N.matrixWorld)})),B=new zt(D,C[0].material);B.castShadow=C[0].castShadow,B.receiveShadow=C[0].receiveShadow,n.add(B),P.push(...C)}for(let C of P)C.visible=!1;return{solids:t,doors:e,bottles:v,sun:o}}var I2={c2:[[114,114],2.33],b1:[[153],.52],b2:[[173,173],.9],l2:[[171,119],1.02],v:[[144,144],.78],j:[[165],.55]},Xo=.3,D2=Math.PI/180;function Uh(n,t,e){let i={},s=Object.entries(n).flatMap(([a,l])=>l.map(([c,h,u],d)=>{c.updateWorldMatrix(!0,!1);let f=_=>_.transformDirection(c.matrixWorld);return{key:a,q:c,s:h,len:u,i:d,a:0,w:0,h:new R().setFromMatrixPosition(c.matrixWorld),u:f(new R(-h,0,0)),n:f(new R(0,0,1))}})),r=new R,o=(a,l,c)=>{r.copy(l).sub(a.h);let h=r.dot(a.u),u=r.dot(a.n),d=Math.hypot(h,u);if(d>a.len+Xo||d<.01)return;let f=Math.atan2(u,h),_=d>a.len?Math.acos(Math.min(1,(d*d+a.len*a.len-Xo*Xo)/(2*d*a.len))):Math.asin(Math.min(1,Xo/d));if(Math.abs(a.a-f)>=_)return;let g=Math.max(-2.6,Math.min(2.9,a.a>=f?f+_:f-_));Math.abs(a.a)<.05&&t(a.key,a.h),a.w=Math.max(-7,Math.min(7,(g-a.a)/c)),a.a=g};return{leaves:s,open(a){i[a]=0;for(let l of s)l.key===a&&(l.a=l.w=0)},shut(){for(let a in i)delete i[a];for(let a of s)a.a=a.w=0},update(a,l,c){if(c)for(let h in i)i[h]+=a;for(let h of s){let u=i[h.key],d=I2[h.key],f=Math.max(1,Math.ceil(a/.009)),_=a/f;if(d)if(u===void 0)h.a=0;else{let g=Math.min(1,u/d[1]),m=d[0][h.i]*D2*g*g*(3-2*g);h.a=Math.max(h.a,m),l&&o(h,l,a),h.a<m&&(h.a=m)}else for(let g=0;g<f;g++){let m=h.a;h.w+=(-26*h.a-1.5*h.w)*_,h.a+=h.w*_,l&&u!==void 0&&o(h,l,_),m*h.a<0&&Math.abs(h.w)>1.2&&e(h.h,Math.abs(h.w))}h.q.rotation.y=h.s*h.a}}}}var U2=[[0,-1],[.53,.72],[1.15,.39],[7.08,.51],[7.13,-1]],N2=[[0,0],[.52,0],[.55,.13],[.7,.18],[1.15,0]],Nh=(n,t)=>{if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<n[e][0]){let i=(t-n[e-1][0])/(n[e][0]-n[e-1][0]);return n[e-1][1]+(n[e][1]-n[e-1][1])*i*i*(3-2*i)}return n[n.length-1][1]},j0=7.13,qo=4.52;function Q0(n,t){let i=n.length>1?330:230,s=i*n.length+40,r=26,o=_=>{let g=document.createElement("canvas");g.width=1024,g.height=s;let m=g.getContext("2d",{willReadFrequently:!0});return m.textAlign="center",m.textBaseline="middle",m.lineJoin="round",m.font=`900 ${n.length>1?330:190}px Rockwell, "Roboto Slab", Georgia, serif`,_(m),m.getImageData(0,0,1024,s).data},a=_=>n.forEach((g,m)=>_(g,1024/2,20+i*(m+.54),954)),l=o(_=>{for(let g=r;g>0;g--)_.strokeStyle=`rgb(${255*(1-g/r)},0,0)`,_.lineWidth=g*2,a((...m)=>_.strokeText(...m));_.fillStyle="#f00",a((...g)=>_.fillText(...g))}),c=o(_=>{_.fillStyle="#f00",a((...g)=>_.fillText(...g)),_.globalCompositeOperation="source-atop";for(let g=r;g>0;g--)_.strokeStyle=`rgb(${255*g/r},0,0)`,_.lineWidth=g*2,a((...m)=>_.strokeText(...m))}),h=new Uint8Array(1024*s*4);for(let _=0;_<s;_++)for(let g=0;g<1024;g++){let m=(_*1024+g)*4,p=((s-1-_)*1024+g)*4;h[p]=c[m+3]>127?128+c[m]/2:l[m+3]>40?l[m]/2:0,h[p+3]=255}let u=new Ts(h,1024,s);u.minFilter=u.magFilter=Pe,u.needsUpdate=!0;let d={map:{value:u},fat:{value:-1},soft:{value:0}},f=new zt(new $n(t,t*s/1024),new Sn({uniforms:d,transparent:!0,side:Ze,vertexShader:"varying vec2 v; void main() { v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform sampler2D map; uniform float fat, soft; varying vec2 v; void main() { float d = texture2D(map, v).r, e = .5 - fat * .3, s = max(fwidth(d), .004) + soft; if (fat < -.99) discard; float ink = smoothstep(e - s, e + s, d), edge = smoothstep(e - .16 - s, e - .16 + s, d); gl_FragColor = vec4(mix(vec3(.2, .06, .04), vec3(1., .96, .86), ink), edge * step(-.9, fat)); }"}));return f.visible=!1,f.set=_=>{f.visible=_>=0&&_<j0,d.fat.value=Nh(U2,_),d.soft.value=Nh(N2,_)},f}var O2=new we({color:"#1c100c",side:ge}),Je=n=>new Uo({color:n}),Kt=(n,t,e,[i,s,r],[o,a,l]=[0,0,0],c=.006)=>{let h=new zt(t,e);if(h.position.set(i,s,r),h.rotation.set(o,a,l),n.add(h),c){t.computeBoundingBox();let u=t.boundingBox.getSize(new R),d=t.boundingBox.getCenter(new R),f=new zt(t,O2);f.scale.set(1+c*2/u.x,1+c*2/u.y,1+c*2/u.z),f.position.copy(d).multiply(new R(1,1,1).sub(f.scale)),h.add(f)}return h};function Is(){let n=new Bt,t=new Bt;n.add(t);let e=new Bt,i=new Bt;e.position.set(0,-.055,.02),i.position.set(0,.055,-.02),e.add(i),t.add(e);let s=Je("#8d93a3"),r=Je("#4d5160"),o=Je("#f0b440"),a=Je("#8a4b2a"),l=Je("#c98a5e"),c=Je("#a83a2c"),h=Je("#6f6a6a"),u=(P,V,C=14,D=P)=>new Be(P,D,V,C),d=Math.PI/2;Kt(i,u(.021,.25),s,[0,.035,-.225],[d,0,0]),Kt(i,u(.026,.03),r,[0,.035,-.345],[d,0,0]),Kt(i,u(.011,.2),r,[0,.004,-.2],[d,0,0]),Kt(i,new Fe(.01,.024,.014),o,[0,.072,-.343],[0,0,0],.003),Kt(i,new Fe(.03,.016,.15),s,[0,.082,-.03]),Kt(i,new Fe(.044,.1,.035),s,[0,.03,.05]),Kt(i,new Fe(.03,.02,.15),s,[0,-.03,-.03]);let f=new Bt;f.position.set(0,.03,-.035),i.add(f),Kt(f,u(.045,.1,18),r,[0,0,0],[d,0,0]);let _=[...Array(6)].map((P,V)=>{let C=V/6*Math.PI*2,D=new Bt;return D.position.set(Math.sin(C)*.029,Math.cos(C)*.029,0),f.add(D),Kt(D,u(.0105,.008,10),o,[0,0,.053],[d,0,0],.002),Kt(D,new En(.009,8,6),h,[0,0,-.05],[0,0,0],0),D}),g=new Bt;g.position.set(0,.06,.07),i.add(g),Kt(g,new Fe(.014,.05,.018),r,[0,.02,0]),Kt(g,new Fe(.018,.012,.035),r,[0,.045,.015]),Kt(i,new jn(.026,.005,6,16),o,[0,-.055,.02],[0,d,0],.003),Kt(i,new Fe(.007,.03,.008),r,[0,-.047,.02],[.25,0,0],.003);let m=new Kn;m.moveTo(-.02,.03),m.quadraticCurveTo(-.03,-.05,-.062,-.13),m.lineTo(-.005,-.14),m.quadraticCurveTo(.022,-.05,.03,.03);let p=new As(m,{depth:.034,bevelEnabled:!0,bevelSize:.005,bevelThickness:.005,bevelSegments:2});p.translate(0,0,-.017),Kt(i,p,a,[0,-.02,.068],[0,d,0]);let y=new Bt;t.add(y);let x=(P,V)=>new gi(P,V,4,10);Kt(y,x(.036,.05),l,[.012,-.085,.1],[.45,0,0]);for(let[P,V]of[[-.062,.05],[-.09,.058],[-.116,.068]])Kt(y,x(.0135,.045),l,[-.008,P,V],[0,0,d],.004);Kt(y,x(.0125,.045),l,[.024,-.038,.035],[d,0,0],.004),Kt(y,x(.013,.04),l,[-.024,-.02,.075],[d-.3,0,0],.004),Kt(y,u(.045,.1,14,.052),c,[.02,-.15,.19],[1.05,0,0]);let b=new Le;b.position.set(.02,-.17,.225),y.add(b),n.arm=b;let w=new Bt;w.visible=!1,i.add(w),Kt(w,u(.0105,.045,10),o,[0,0,0],[d,0,0],.003),Kt(w,new En(.0105,8,6),h,[0,0,-.025],[0,0,0],.003);let T=new Bt;T.position.set(0,.035,-.37),T.visible=!1,i.add(T);let L=(P,V,C)=>{let D=new Kn;for(let N=0;N<16;N++){let k=N%2?P*.45:P*(.8+N%4*.15),W=N/16*Math.PI*2;N?D.lineTo(Math.cos(W)*k,Math.sin(W)*k):D.moveTo(k,0)}let B=new zt(new Lo(D),new we({color:V,side:Ze}));B.position.z=C,T.add(B)};L(.12,"#ff8a2a",0),L(.075,"#fff2b0",.002);let O=0,v=0,E=0,F=1,H=0,j=0;return{root:n,hand:y,twirl:e,muzzle:T,fire(){E=1,F=0,O+=Math.PI/3,T.visible=!0,T.rotation.z=Math.random()*6},dry(){F=0,O+=Math.PI/3},insert(){j=1,O+=Math.PI/3},update(P,V,C){E*=Math.exp(-P*11),F=Math.min(1,F+P/.38),H+=((C?1:0)-H)*(1-Math.exp(-P*13)),j=Math.max(0,j-P/.3),v+=(O-v)*(1-Math.exp(-P*18)),E<.72&&(T.visible=!1),f.rotation.z=v,_.forEach((D,B)=>D.visible=B<V),t.position.set(-H*.13,H*.05,E*.07),t.rotation.x=E*.5+H*.62,t.rotation.z=H*.75,t.rotation.y=H*.5,g.rotation.x=F<.45?0:-(F-.45)*1.5*-1,w.visible=j>0,w.position.set(0,.058,.065+j*.16)}}}var Oh=Math.PI/2,Yo=(n,t)=>new gi(n,t,4,10),ki=(n,t,e)=>n+(t-n)*e;function Fh(n,t,e){let r=new ve,o=new Float32Array(561),a=new Float32Array(o.length),l=[];for(let w=0;w<16;w++)for(let T=0;T<10;T++){let L=w*11+T;l.push(L,L+1,L+10+1,L+1,L+10+2,L+10+1)}r.setAttribute("position",new Ge(o,3)),r.setAttribute("normal",new Ge(a,3)),r.setIndex(l);let c=r.clone(),h=new Bt,u=new zt(r,Je(n)),d=new zt(c,new we({color:"#1c100c",side:ge}));u.frustumCulled=d.frustumCulled=!1,h.add(u,d);let f=[0,1,2,3].map(()=>new R),_=new cr(f),g=new R,m=new R,p=new R,y=new R,x=new R(.2,1,.3).normalize(),b=c.attributes.position.array;return h.bend=(w,T,L,O)=>{[w,T,L,O].forEach((v,E)=>f[E].copy(v));for(let v=0;v<=16;v++){let E=v/16;_.getPoint(E,g),_.getTangent(E,m),p.crossVectors(x,m).normalize(),y.crossVectors(m,p);let F=ki(t,e,E);for(let H=0;H<=10;H++){let j=H/10*Math.PI*2,P=Math.cos(j),V=Math.sin(j),C=(v*11+H)*3;for(let[D,B]of[[0,"x"],[1,"y"],[2,"z"]]){let N=p[B]*P+y[B]*V;a[C+D]=N,o[C+D]=g[B]+N*F,b[C+D]=g[B]+N*(F+.006)}}}for(let v of[r.attributes.position,r.attributes.normal,c.attributes.position])v.needsUpdate=!0},h}function Bh(){let n=Fh("#a83a2c",.085,.05),t=new R,e=new R,i=[0,1].map(()=>({p:new R(.3,-.5,-.2),v:new R})),s=new R;return n.follow=(r,o,a)=>{t.set(a?.14:.46,-.62,-.3),o.updateWorldMatrix(!0,!0),o.arm.getWorldPosition(e);let l=Math.ceil(r/.012)||1,c=r/l;for(let h=0;h<l;h++)i.forEach((u,d)=>{s.lerpVectors(t,e,(d+1)/3),s.y-=.07,s.sub(u.p).multiplyScalar(150),u.v.addScaledVector(s,c).multiplyScalar(Math.exp(-9*c)),u.p.addScaledVector(u.v,c)});n.bend(t,i[0].p,i[1].p,e)},n}function zh(){let n=new Bt,t=Je("#3d5a86"),e=Je("#6b4630"),i=Je("#7a4a28"),s=Je("#4a2a18"),r=Je("#f0b440"),o=Je("#c98a5e"),a=Je("#a83a2c"),l=new Bt;l.position.set(-.33,0,-.78),n.add(l),Kt(l,new Be(.2,.15,.95,20),t,[0,-.5,0],[0,0,.04]),Kt(l,new Be(.24,.205,.7,20),e,[0,.36,0]),Kt(l,new Be(.215,.222,.085,24),s,[0,-.02,0],[0,0,-.1]);for(let O=0;O<9;O++){let v=-.7+O*.3;Kt(l,new Be(.009,.009,.05,8),r,[Math.cos(v)*.226,-.02-Math.cos(v)*.022,Math.sin(v)*.226],[0,0,0],.003)}let c=new Bt;c.position.set(.235,-.1,.05),c.rotation.set(.1,-.12,.06),l.add(c),Kt(c,new Be(.06,.04,.3,14),i,[0,-.16,0]),Kt(c,new Fe(.02,.2,.1),i,[-.045,.04,0]),Kt(c,new jn(.061,.009,6,18),s,[0,-.04,0],[Oh,0,0],.003),Kt(c,new En(.014,8,6),r,[.055,-.1,.02],[0,0,0],.003);let h=Is();h.hand.visible=!1,h.root.rotation.set(-Oh,0,0),c.add(h.root);let u=new Bt;n.add(u),u.scale.setScalar(.86),Kt(u,Yo(.04,.05),o,[0,0,0],[0,0,0]);let d=[-.036,-.012,.012,.034].map((O,v)=>{let E=new Bt;E.position.set(0,-.05,O),u.add(E),Kt(E,Yo(.0125,.035),o,[0,-.025,0],[0,0,0],.004);let F=new Bt;return F.position.y=-.052,E.add(F),Kt(F,Yo(.0115,.028),o,[0,-.018,0],[0,0,0],.004),E.tip=F,E.i=v,E}),f=new Bt;f.position.set(-.02,-.005,-.045),u.add(f),Kt(f,Yo(.013,.045),o,[0,-.025,-.012],[.5,0,0],.004),Kt(u,new Be(.05,.044,.08,14),a,[.012,.085,.01],[0,0,-.12]);let _=Fh("#a83a2c",.075,.046);n.add(_);let g=new R,m=new R,p=new R,y=new R,x=new R,b=new R,w=new R,T=0,L=0;return{root:n,gun:h,update(O,v,E,F,H){L+=O,T=ki(T,v>.02?1:0,1-Math.exp(-O*(v>.02?34:9))),h.root.position.set(0,.06+v*.2,0),h.update(O,H,!1),n.updateWorldMatrix(!0,!0),x.set(.03,-.045,.115),h.root.localToWorld(x),n.worldToLocal(x);let j=F?2.2:1;b.set(.15+Math.sin(L*1.7)*.006,.1+Math.sin(L*2.3)*.008*j,-.6+Math.sin(L*1.1)*.01),w.lerpVectors(b,x,T),w.x+=E*.05,u.position.copy(w),u.rotation.set(ki(.1,.5,T),0,ki(.25,-.15,T)+E*.4);for(let P of d){let V=Math.sin(L*(F?17:7)-P.i*1.1),C=ki(.12+V*.13*j,1.15,T);P.rotation.set(ki((P.i-1.5)*-.12,0,T),0,-C),P.tip.rotation.z=-C*.9}f.rotation.z=ki(.2,-.7,T),g.set(.5,.62,-.25),y.set(.018,.12,.012).applyEuler(u.rotation).add(u.position),m.lerpVectors(g,y,.4).add(p.set(.07,.02,.05)),p.lerpVectors(g,y,.75).add(w.set(.035,.03,.02)),_.bend(g,m,p,y)}}}var Zo={b1:{frames:133,grid:[138,144],win:[838,508,4],src:[2048,1536],vid:[552,576],f:[978.15,978.4,1019.67,781.96],floor:[.0066,.2162,-1.5805],box:[null,[1.17,.96,-4.35,1.35,1.29,-4.05],[1.02,.05,-4.22,1.3,1.65,-3.96],[.91,.02,-4.22,1.24,1.56,-3.86],[.57,.06,-3.99,1.18,1.57,-3.58],[.31,.07,-4.07,.99,1.56,-3.57],[.08,.04,-3.78,.8,1.56,-3.5],[-.07,.09,-3.89,.69,1.57,-3.32],[-.45,.04,-3.91,.34,1.47,-3.21],[-.48,.03,-3.93,.24,1.41,-3.06],[-.47,.02,-3.95,.25,1.4,-3.04],[-.47,.02,-3.96,.25,1.4,-3.02],[-.46,.02,-3.95,.25,1.41,-3.02],[-.46,.02,-3.93,.25,1.43,-3.12],[-.46,.02,-3.89,.25,1.43,-3.26],[-.46,.03,-3.86,.27,1.42,-3.3],[-.45,.02,-3.85,.27,1.43,-3.3],[-.46,.03,-3.79,.28,1.47,-3.3],[-.45,.03,-3.6,.32,1.53,-3.32],[-.45,.03,-3.62,.24,1.55,-3.24],[-.46,.02,-3.65,.24,1.53,-3.27],[-.46,.03,-3.63,.29,1.51,-3.32],[-.45,.03,-3.58,.33,1.52,-3.33],[-.46,.03,-3.6,.29,1.51,-3.32],[-.46,.03,-3.66,.26,1.49,-3.29],[-.46,.03,-3.68,.24,1.49,-3.28],[-.46,.03,-3.63,.24,1.51,-3.29]]},b1d:{frames:133,grid:[88,152],win:[742,488,6],src:[2048,1536],vid:[528,912],f:[978.15,978.4,1019.67,781.96],floor:[.0066,.2162,-1.5805],box:[[-.29,.03,-3.82,.36,1.54,-3.18],[-.38,.06,-3.87,.32,1.59,-3.17],[-.51,.15,-3.66,.25,1.58,-3.04],[-.52,.08,-3.4,.12,1.35,-2.98],[-.68,.01,-3.81,.13,1.05,-2.76],[-.57,-.02,-3.84,.16,.84,-2.54],[-.51,-.01,-3.61,.17,.53,-2.2],[-.47,0,-3.24,.24,.43,-1.97],[-.46,-0,-3.12,.52,.43,-1.93],[-.46,.01,-3.12,.49,.41,-1.94],[-.43,.01,-3.18,.51,.41,-1.94],[-.41,-0,-3.13,.54,.4,-1.94],[-.42,-.01,-3.16,.53,.39,-1.94],[-.42,-.01,-3.21,.52,.4,-1.94],[-.42,-.01,-3.3,.51,.4,-1.94],[-.42,-.01,-3.32,.5,.4,-1.94],[-.42,-.01,-3.31,.49,.39,-1.94],[-.42,-.01,-3.31,.49,.39,-1.94],[-.42,-.01,-3.3,.5,.39,-1.94],[-.42,-.01,-3.31,.5,.39,-1.94],[-.42,-.01,-3.31,.51,.39,-1.94],[-.42,-.01,-3.31,.5,.39,-1.94],[-.42,-.01,-3.3,.49,.39,-1.94],[-.42,-.01,-3.32,.5,.39,-1.94],[-.42,-.01,-3.3,.49,.4,-1.94],[-.42,-.01,-3.3,.49,.4,-1.94],[-.42,-.01,-3.3,.5,.4,-1.94]]},b2:{frames:184,grid:[108,136],win:[728,446,6],src:[2048,1536],vid:[648,816],f:[978.15,978.4,1019.67,781.96],floor:[.0066,.2162,-1.5805],box:[[.65,-.01,-4.04,1.27,.87,-3.54],[.49,-.02,-3.98,1.2,.8,-3.53],[.36,-.01,-3.98,1.25,.85,-3.43],[.2,.01,-3.85,1.04,.73,-3.28],[.01,.02,-3.48,.73,.83,-3.06],[-.44,.02,-3.43,.53,.56,-2.74],[-.51,.01,-3.08,.35,.79,-2.51],[-.55,0,-3.18,.29,.9,-2.41],[-.59,-0,-3.02,.26,.9,-2.36],[-.65,-.01,-3.32,.25,.92,-2.33],[-.64,-.01,-3.31,.25,.92,-2.31],[-.63,-.01,-3.23,.25,.92,-2.28],[-.61,-0,-3.07,.25,.92,-2.27],[-.61,-0,-3.09,.25,.95,-2.22],[-.58,0,-3,.25,.94,-2.25],[-.58,0,-3.02,.25,.93,-2.27],[-.59,0,-3,.25,.93,-2.26],[-.62,-0,-3.05,.25,.92,-2.29],[-.63,-0,-2.82,.25,.95,-2.23],[-.63,-0,-3.01,.21,1.07,-2.36],[-.58,.01,-2.8,.15,1.29,-2.38],[-.5,.04,-2.89,.23,1.5,-2.23],[-.42,.05,-2.81,.43,1.57,-2.23],[-.37,.05,-2.92,.5,1.5,-2.39],[-.38,.04,-2.88,.41,1.44,-2.43],[-.38,.04,-2.8,.42,1.44,-2.42],[-.38,.04,-2.93,.43,1.45,-2.4],[-.38,.04,-2.84,.4,1.47,-2.4],[-.38,.04,-2.71,.36,1.46,-2.39],[-.38,.04,-2.71,.34,1.51,-2.4],[-.41,.05,-2.75,.34,1.62,-2.42],[-.41,.07,-2.82,.21,1.69,-2.4],[-.44,.02,-3,.01,1.7,-2.42],[-.46,.03,-3.15,-0,1.69,-2.52],[-.45,.02,-3.28,.06,1.65,-2.61],[-.3,.01,-3.2,.16,1.64,-2.73],[-.2,.03,-3.34,.28,1.66,-2.9]]},b2d:{frames:97,grid:[144,156],win:[670,754,4],src:[2048,1536],vid:[576,624],f:[978.15,978.4,1019.67,781.96],floor:[.0066,.2162,-1.5805],box:[[-.66,.01,-2.54,.15,.93,-1.98],[-.68,.01,-3.02,.15,.99,-2.05],[-.65,.02,-3.2,.17,1,-2.08],[-.69,-.02,-3.07,.3,.86,-2.04],[-.55,.03,-3.29,.5,.6,-2.08],[-.29,.03,-3.46,.61,.63,-2.06],[-.26,.02,-3.6,.59,.55,-2.11],[-.45,.01,-3.71,.59,.44,-2.07],[-.44,.01,-3.58,.59,.45,-2.07],[-.44,.01,-3.56,.59,.45,-2.08],[-.44,.01,-3.56,.59,.44,-2.1],[-.44,.01,-3.58,.59,.44,-2.09],[-.44,.01,-3.58,.59,.44,-2.08],[-.44,.01,-3.56,.59,.44,-2.08],[-.44,.01,-3.55,.58,.44,-2.08],[-.44,.01,-3.55,.59,.44,-2.08],[-.44,.01,-3.56,.59,.44,-2.08],[-.44,.01,-3.54,.59,.44,-2.08],[-.44,.01,-3.54,.59,.44,-2.08],[-.44,.01,-3.54,.58,.44,-2.08]]},c1:{frames:65,grid:[126,144],win:[790,526,4],src:[2048,1536],vid:[504,576],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.65,.04,-3.81,-.14,1.41,-3.4],[-.66,.05,-3.85,-.19,1.49,-3.41],[-.68,.05,-3.83,-.23,1.52,-3.46],[-.68,.03,-3.83,-.22,1.5,-3.49],[-.67,.03,-3.86,-.18,1.43,-3.48],[-.65,.06,-3.89,-.12,1.43,-3.42],[-.62,.13,-3.79,.03,1.52,-3.41],[-.44,.18,-3.64,.22,1.51,-3.18],[-.29,.15,-3.62,.55,1.44,-3.16],[-.11,.03,-3.59,.58,1.45,-3.05],[.01,.01,-3.62,.59,1.45,-2.93],[.05,.02,-3.65,.63,1.46,-2.94],[.06,.02,-3.63,.67,1.46,-2.94]]},c1d:{frames:106,grid:[114,162],win:[786,512,4],src:[2048,1536],vid:[456,648],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.09,.01,-3.6,.36,1.5,-2.91],[-.13,.02,-3.57,.4,1.49,-2.99],[-.18,.04,-3.59,.4,1.47,-3.01],[-.19,.15,-3.61,.4,1.46,-2.99],[-.14,.11,-3.66,.41,1.43,-3.21],[-.16,.1,-3.7,.43,1.45,-3.36],[-.16,.13,-3.77,.46,1.48,-3.51],[-.09,.11,-3.83,.49,1.52,-3.6],[-0,.09,-3.91,.53,1.48,-3.7],[.05,.16,-3.99,.59,1.46,-3.74],[-0,.2,-4.03,.61,1.51,-3.75],[-.06,.19,-4.02,.53,1.49,-3.75],[-.17,.17,-3.99,.42,1.44,-3.74],[-.36,.17,-4,.28,1.48,-3.75],[-.52,.11,-3.98,.03,1.53,-3.72],[-.7,.16,-4.02,-.12,1.59,-3.61],[-.75,.17,-3.96,-.41,1.56,-3.7],[-.76,.45,-3.93,-.58,1.37,-3.84],[-.78,.89,-3.97,-.6,1.13,-3.91],null,null,null]},c1x:{frames:161,grid:[102,156],win:[886,492,4],src:[2048,1536],vid:[408,624],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[.07,.02,-3.62,.67,1.46,-2.95],[.07,.02,-3.63,.66,1.47,-2.96],[.06,.02,-3.65,.65,1.46,-2.98],[.06,.02,-3.65,.65,1.46,-2.98],[.07,.02,-3.61,.65,1.46,-3],[.07,.02,-3.62,.65,1.46,-3.01],[.04,.03,-3.65,.65,1.51,-3.11],[.02,.03,-3.71,.62,1.61,-3.15],[-.11,.06,-3.76,.48,1.62,-3.26],[-.21,.06,-3.82,.4,1.64,-3.4],[-.24,.03,-3.86,.36,1.62,-3.43],[-.27,.04,-3.89,.34,1.62,-3.46],[-.28,.07,-3.88,.33,1.62,-3.46],[-.19,.17,-3.82,.35,1.62,-3.34],[-.22,.16,-3.88,.32,1.62,-3.22],[-.2,.11,-3.88,.31,1.61,-3.13],[-.2,.13,-3.85,.37,1.61,-3.16],[-.17,.1,-3.78,.43,1.6,-3.26],[-.19,.03,-3.72,.47,1.56,-3.29],[-.15,.04,-3.73,.49,1.59,-3.24],[-.14,.03,-3.73,.5,1.61,-3.21],[-.13,.03,-3.72,.51,1.6,-3.21],[-.12,.03,-3.72,.43,1.58,-3.25],[-.11,.03,-3.71,.44,1.56,-3.27],[-.12,.03,-3.71,.44,1.55,-3.27],[-.14,.02,-3.72,.4,1.55,-3.25],[-.17,.02,-3.71,.41,1.56,-3.24],[-.18,.02,-3.7,.43,1.56,-3.26],[-.21,.03,-3.71,.41,1.56,-3.28],[-.26,.04,-3.74,.36,1.57,-3.32],[-.31,.07,-3.79,.33,1.57,-3.41],[-.33,.08,-3.81,.31,1.59,-3.48],[-.35,.1,-3.83,.3,1.59,-3.52]]},c2:{frames:280,grid:[126,180],win:[778,450,4],src:[2048,1536],vid:[504,720],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.7,.03,-3.69,-.03,.98,-3.41],[-.7,.03,-3.69,-.02,.98,-3.41],[-.7,.03,-3.69,-.02,.98,-3.42],[-.66,.03,-3.69,-.02,.98,-3.41],[-.7,.02,-3.68,-.03,.96,-3.4],[-.7,.03,-3.82,-.03,.95,-3.39],[-.7,.05,-3.75,-.02,1.01,-3.36],[-.69,.09,-3.65,.08,1.1,-3.31],[-.59,.06,-3.57,.13,1.18,-3.18],[-.48,.01,-3.61,.43,1.2,-3.1],[-.21,.08,-3.45,.47,1.14,-2.97],[-.14,.06,-3.46,.53,1.14,-2.94],[-.09,.07,-3.39,.57,1.14,-2.84],[-.05,.04,-3.41,.59,1.14,-2.8],[-.04,.05,-3.42,.61,1.14,-2.79],[-.08,.05,-3.45,.61,1.14,-2.8],[-.11,.05,-3.46,.62,1.15,-2.83],[-.13,.05,-3.47,.62,1.15,-2.82],[-.13,.03,-3.48,.62,1.15,-2.8],[-.13,.04,-3.49,.6,1.17,-2.83],[-.2,.03,-3.5,.58,1.25,-3],[-.17,.08,-3.56,.56,1.29,-3.1],[-.13,.3,-3.61,.55,1.25,-3.21],[-.14,.27,-3.71,.47,1.24,-3.31],[-.12,.16,-3.79,.48,1.25,-3.34],[-.1,.15,-3.86,.47,1.3,-3.46],[-.16,.18,-3.86,.44,1.41,-3.42],[-.2,.16,-3.79,.4,1.38,-3.23],[-.23,.05,-3.71,.36,1.31,-3.17],[-.14,.05,-3.56,.33,1.32,-3.15],[-.12,.06,-3.5,.32,1.32,-3.13],[-.12,.05,-3.62,.35,1.32,-3.14],[-.12,.06,-3.68,.4,1.33,-3.19],[-.15,.08,-3.68,.44,1.33,-3.21],[-.25,.12,-3.6,.46,1.37,-3.15],[-.31,.13,-3.46,.42,1.41,-3.06],[-.3,.05,-3.52,.41,1.44,-3],[-.19,.02,-3.26,.46,1.5,-2.95],[-.1,.02,-3.23,.5,1.51,-2.85],[-.09,.03,-3.22,.55,1.51,-2.78],[-.03,.03,-3.2,.6,1.52,-2.83],[-.02,.04,-3.21,.62,1.53,-2.89],[-.07,.04,-3.26,.6,1.54,-2.9],[-.12,.03,-3.29,.54,1.59,-2.88],[-.1,.03,-3.32,.46,1.62,-2.87],[-.15,.02,-3.31,.42,1.59,-2.65],[-.09,.02,-3.31,.49,1.62,-2.61],[-.01,.03,-3.31,.57,1.61,-2.59],[.05,.02,-3.34,.58,1.58,-2.65],[.02,.02,-3.35,.55,1.58,-2.83],[-.02,.02,-3.35,.47,1.57,-2.93],[-.07,.03,-3.38,.46,1.55,-2.97],[-.19,.06,-3.41,.45,1.54,-3],[-.18,.03,-3.35,.44,1.56,-3.05],[-.11,.03,-3.35,.45,1.58,-3.01],[-.09,.04,-3.35,.44,1.58,-2.88]]},c2d:{frames:59,grid:[132,150],win:[838,612,4],src:[2048,1536],vid:[528,600],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[.07,.12,-3.67,.61,1.3,-3.22],[.09,.11,-3.59,.59,1.29,-3.15],[.07,.12,-3.6,.7,1.16,-3.09],[.01,.02,-3.5,.79,.91,-3.06],[-.13,.01,-3.61,.98,.55,-2.95],[-.37,0,-3.63,.81,.43,-2.78],[-.41,-0,-3.65,.68,.41,-2.76],[-.39,-0,-3.65,.71,.52,-2.75],[-.38,-0,-3.39,.81,.4,-2.75],[-.37,-0,-3.67,.79,.4,-2.74],[-.38,-.01,-3.67,.79,.39,-2.71],[-.37,-0,-3.66,.81,.39,-2.71]]},dcalm:{frames:301,grid:[92,148],win:[330,86,6],src:[1088,1136],vid:[552,888],f:[978.15,978.4,610.88,416.66],floor:[-.0042,.1893,-1.5576],box:[null,null,null,null,null,null,null,null,null,null,null,[.53,.29,-4.36,.98,.57,-3.88],[.66,.05,-4.44,.98,1.14,-4.27],[.62,.05,-4.41,.95,1.68,-4.21],[.53,.08,-4.39,.94,1.68,-4.12],[.45,.08,-4.38,.91,1.68,-4.08],[.12,.08,-4.37,.88,1.67,-3.96],[-.09,.09,-4.35,.83,1.63,-3.77],[-.11,.09,-4.32,.78,1.63,-3.7],[.05,.1,-4.26,.75,1.65,-3.81],[.05,.06,-4.26,.74,1.64,-3.83],[-0,.07,-4.16,.54,1.66,-3.75],[-.11,.07,-4,.44,1.69,-3.65],[-.38,.07,-3.83,.39,1.68,-3.54],[-.42,.08,-3.8,.37,1.68,-3.3],[-.29,.09,-3.78,.37,1.67,-3.25],[-.26,.07,-3.76,.35,1.67,-3.28],[-.35,.05,-3.74,.3,1.68,-3.25],[-.41,.04,-3.67,.23,1.69,-3.21],[-.45,.05,-3.5,.16,1.69,-3.17],[-.48,.03,-3.32,.12,1.69,-3.04],[-.46,.04,-3.26,.14,1.67,-2.89],[-.44,.03,-3.19,.19,1.66,-2.73],[-.43,.03,-3.15,.21,1.67,-2.64],[-.38,.02,-3.1,.19,1.69,-2.58],[-.34,.04,-2.98,.22,1.69,-2.57],[-.33,.04,-2.71,.25,1.69,-2.46],[-.34,.03,-2.7,.23,1.69,-2.3],[-.38,.02,-2.67,.17,1.68,-2.24],[-.41,.02,-2.58,.11,1.68,-2.13],[-.41,.03,-2.55,.1,1.68,-2.17],[-.41,.02,-2.52,.11,1.68,-2.11],[-.41,.02,-2.48,.14,1.68,-2.15],[-.41,.02,-2.46,.15,1.68,-2.1],[-.4,.02,-2.46,.15,1.68,-2.14],[-.41,.02,-2.47,.14,1.69,-2.09],[-.42,.02,-2.49,.12,1.69,-2.13],[-.44,.02,-2.49,.11,1.69,-2.13],[-.46,.02,-2.47,.12,1.69,-2.14],[-.47,.02,-2.44,.13,1.69,-2.15],[-.47,.02,-2.44,.14,1.69,-2.16],[-.44,.02,-2.45,.16,1.68,-2.17],[-.41,.02,-2.46,.17,1.66,-2.16],[-.39,.02,-2.47,.2,1.65,-2.16],[-.36,.02,-2.48,.22,1.65,-2.18],[-.32,.02,-2.49,.26,1.68,-2.22],[-.33,.02,-2.5,.29,1.68,-2.25],[-.33,.03,-2.5,.32,1.67,-2.22],[-.37,.04,-2.5,.33,1.67,-2.25],[-.4,.04,-2.53,.3,1.67,-2.29],[-.44,.04,-2.55,.21,1.68,-2.29]]},dcheat:{frames:1769,grid:[96,172],win:[302,52,6],src:[1088,1136],vid:[576,1032],f:[978.15,978.4,610.88,416.66],floor:[-.0042,.1893,-1.5576],box:[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,[.78,.67,-4.3,.96,.87,-4.26],null,null,null,[.83,.04,-4.37,.97,.91,-4.27],[.57,.12,-4.34,.95,1.67,-4.07],[.46,.17,-4.32,.93,1.65,-3.96],[.32,.15,-4.31,.92,1.62,-3.96],[.32,.1,-4.3,.9,1.62,-3.96],[.27,.07,-4.28,.83,1.62,-3.87],[.2,.06,-4.24,.62,1.64,-3.8],[.01,.05,-4.26,.54,1.65,-3.73],[-.16,.08,-4.17,.49,1.64,-3.69],[-.27,.08,-4.12,.43,1.65,-3.68],[-.3,.05,-4.09,.39,1.63,-3.72],[-.44,.04,-4.03,.31,1.65,-3.72],[-.56,.06,-4.02,.22,1.65,-3.68],[-.6,.07,-3.98,.12,1.65,-3.61],[-.63,.09,-3.95,.09,1.65,-3.57],[-.67,.09,-3.94,.11,1.65,-3.43],[-.65,.1,-3.92,.11,1.65,-3.35],[-.64,.09,-3.91,.09,1.65,-3.36],[-.6,.08,-3.9,.09,1.65,-3.38],[-.61,.1,-3.84,.07,1.65,-3.4],[-.59,.06,-3.83,.07,1.65,-3.37],[-.58,.04,-3.78,.09,1.65,-3.38],[-.56,.04,-3.75,.14,1.64,-3.37],[-.51,.04,-3.7,.26,1.66,-3.33],[-.5,.06,-3.6,.31,1.66,-3.26],[-.49,.06,-3.42,.35,1.67,-3.17],[-.49,.03,-3.36,.32,1.66,-3.05],[-.52,.05,-3.34,.24,1.65,-2.92],[-.56,.02,-3.28,.17,1.65,-2.82],[-.59,.03,-3.16,.14,1.66,-2.72],[-.56,.03,-2.97,.1,1.67,-2.66],[-.51,.03,-2.88,.12,1.66,-2.57],[-.48,.05,-2.85,.13,1.65,-2.43],[-.44,.02,-2.81,.16,1.66,-2.39],[-.43,.03,-2.73,.24,1.67,-2.36],[-.33,.06,-2.59,.32,1.66,-2.34],[-.32,.04,-2.54,.33,1.67,-2.31],[-.29,.03,-2.51,.26,1.68,-2.28],[-.32,.03,-2.5,.22,1.68,-2.26],[-.32,.03,-2.45,.21,1.68,-2.23],[-.33,.03,-2.46,.23,1.69,-1.94],[-.31,.02,-2.47,.23,1.68,-2.13],[-.35,.02,-2.48,.22,1.68,-2.2],[-.45,.02,-2.47,.21,1.68,-2.19],[-.46,.02,-2.5,.23,1.68,-2.17],[-.47,.02,-2.46,.27,1.67,-2.17],[-.41,.02,-2.45,.27,1.67,-2.18],[-.4,.02,-2.45,.26,1.67,-2.19],[-.39,.02,-2.46,.25,1.68,-2.2],[-.32,.02,-2.46,.26,1.69,-2.22],[-.29,.02,-2.47,.3,1.67,-2.24],[-.28,.02,-2.49,.33,1.67,-2.25],[-.28,.02,-2.51,.33,1.66,-2.24],[-.28,.03,-2.52,.31,1.66,-2.24],[-.28,.02,-2.53,.31,1.67,-2.25],[-.31,.03,-2.53,.33,1.66,-2.25],[-.35,.02,-2.56,.35,1.66,-2.25],[-.33,.02,-2.55,.36,1.66,-2.24],[-.33,.02,-2.58,.35,1.65,-2.23],[-.27,.02,-2.58,.33,1.64,-2.22],[-.32,.02,-2.57,.33,1.64,-2.23],[-.31,.02,-2.55,.32,1.65,-2.21],[-.28,.02,-2.54,.31,1.64,-2.18],[-.28,.02,-2.54,.3,1.64,-2.18],[-.27,.02,-2.54,.29,1.64,-2.18],[-.25,.02,-2.47,.3,1.64,-2.18],[-.24,.02,-2.45,.3,1.64,-2.18],[-.24,.02,-2.53,.3,1.63,-2.17],[-.26,.02,-2.52,.31,1.63,-2.18],[-.28,.03,-2.47,.32,1.66,-2.2],[-.33,.04,-2.44,.33,1.67,-2.2],[-.31,.03,-2.45,.3,1.67,-2.07],[-.3,.02,-2.48,.22,1.67,-2.08],[-.35,.02,-2.47,.15,1.66,-1.95],[-.36,.02,-2.44,.12,1.67,-1.9],[-.37,.01,-2.39,.17,1.66,-1.9],[-.37,.01,-2.45,.17,1.66,-1.92],[-.35,.01,-2.51,.17,1.65,-1.93],[-.33,.01,-2.46,.19,1.65,-1.92],[-.31,.01,-2.43,.21,1.65,-1.91],[-.31,.01,-2.44,.21,1.65,-1.92],[-.29,.02,-2.44,.23,1.65,-1.96],[-.26,.01,-2.4,.25,1.66,-2.02],[-.22,.03,-2.41,.34,1.64,-2.06],[-.17,.04,-2.4,.39,1.63,-2.09],[-.16,.02,-2.41,.37,1.63,-2.11],[-.18,.02,-2.4,.36,1.64,-2.13],[-.2,.02,-2.4,.35,1.64,-2.14],[-.25,.02,-2.41,.35,1.62,-2.13],[-.31,.03,-2.42,.32,1.6,-2.08],[-.31,.02,-2.47,.31,1.61,-2.03],[-.29,.02,-2.49,.36,1.61,-2.03],[-.28,.02,-2.44,.38,1.62,-2.05],[-.26,.02,-2.4,.39,1.66,-2.08],[-.27,.02,-2.4,.35,1.65,-2.08],[-.29,.02,-2.41,.33,1.65,-2.09],[-.3,.02,-2.43,.33,1.65,-2.09],[-.31,.02,-2.43,.34,1.65,-2.08],[-.34,.02,-2.43,.33,1.64,-2.08],[-.38,.02,-2.41,.34,1.66,-2.1],[-.4,.02,-2.4,.35,1.67,-2.15],[-.4,.02,-2.4,.35,1.67,-2.14],[-.36,.02,-2.4,.32,1.67,-2.13],[-.34,.02,-2.4,.29,1.67,-2.14],[-.35,.02,-2.4,.29,1.68,-2.15],[-.36,.02,-2.4,.31,1.68,-2.15],[-.36,.02,-2.4,.31,1.69,-2.17],[-.35,.02,-2.4,.31,1.69,-2.18],[-.35,.02,-2.41,.3,1.68,-2.17],[-.35,.02,-2.41,.29,1.67,-2.16],[-.35,.02,-2.41,.29,1.66,-2.15],[-.35,.02,-2.41,.28,1.67,-2.16],[-.37,.02,-2.4,.31,1.68,-2.15],[-.36,.02,-2.41,.32,1.68,-2.13],[-.35,.02,-2.41,.31,1.67,-2.08],[-.3,.02,-2.41,.32,1.65,-2.03],[-.25,.02,-2.41,.33,1.64,-2],[-.23,.02,-2.41,.35,1.64,-1.98],[-.22,.02,-2.4,.37,1.65,-1.98],[-.17,.02,-2.37,.4,1.68,-1.98],[-.14,.03,-2.36,.39,1.69,-1.96],[-.17,.03,-2.37,.37,1.68,-1.92],[-.18,.02,-2.35,.35,1.67,-1.81],[-.22,.02,-2.32,.31,1.67,-1.77],[-.27,.02,-2.26,.28,1.67,-1.72],[-.35,.02,-2.19,.25,1.67,-1.81],[-.42,.03,-2.12,.26,1.67,-1.8],[-.41,.03,-2.13,.27,1.66,-1.81],[-.41,.04,-2.1,.26,1.67,-1.83],[-.37,.04,-2.07,.23,1.66,-1.82],[-.36,.04,-2.07,.24,1.64,-1.79],[-.37,.04,-2.08,.26,1.65,-1.8],[-.4,.04,-2.07,.26,1.68,-1.84],[-.39,.04,-2.08,.25,1.69,-1.84],[-.38,.04,-2.07,.25,1.68,-1.82],[-.37,.04,-2.05,.27,1.69,-1.84],[-.35,.04,-2.04,.31,1.68,-1.85],[-.35,.04,-2.04,.3,1.68,-1.83],[-.36,.04,-2.05,.3,1.67,-1.81],[-.37,.04,-2.06,.3,1.64,-1.79],[-.36,.04,-2.06,.3,1.64,-1.79],[-.37,.04,-2.05,.29,1.64,-1.79],[-.35,.04,-2.03,.3,1.66,-1.8],[-.36,.04,-2.03,.28,1.68,-1.77],[-.36,.04,-2.04,.27,1.67,-1.73],[-.36,.04,-2.05,.27,1.66,-1.71],[-.36,.04,-2.03,.28,1.65,-1.69],[-.36,.04,-2.02,.28,1.64,-1.69],[-.37,.04,-2.02,.27,1.64,-1.69],[-.36,.04,-2.04,.26,1.65,-1.72],[-.29,.04,-2.08,.25,1.66,-1.7],[-.26,.04,-2.11,.26,1.66,-1.67],[-.25,.03,-2.13,.26,1.66,-1.59],[-.24,.03,-2.14,.26,1.67,-1.61],[-.23,.03,-2.18,.25,1.67,-1.57],[-.22,.03,-2.09,.25,1.67,-1.58],[-.22,.03,-2.08,.25,1.66,-1.57],[-.21,.03,-2.13,.26,1.66,-1.57],[-.21,.04,-2.14,.26,1.66,-1.63],[-.24,.04,-2.13,.26,1.66,-1.71],[-.36,.04,-2.14,.25,1.67,-1.78],[-.37,.04,-2.12,.25,1.67,-1.8],[-.4,.04,-2.09,.24,1.67,-1.81],[-.4,.04,-2.06,.26,1.67,-1.82],[-.39,.05,-2.09,.27,1.67,-1.81],[-.31,.04,-2.13,.27,1.67,-1.79],[-.25,.04,-2.17,.26,1.67,-1.77],[-.23,.04,-2.2,.29,1.67,-1.73],[-.22,.04,-2.2,.3,1.66,-1.69],[-.21,.04,-2.2,.3,1.66,-1.68],[-.21,.04,-2.2,.29,1.66,-1.68],[-.22,.04,-2.21,.31,1.66,-1.71],[-.22,.05,-2.2,.32,1.66,-1.72],[-.23,.04,-2.17,.35,1.66,-1.72],[-.24,.04,-2.13,.34,1.66,-1.72],[-.28,.04,-2.07,.33,1.66,-1.73],[-.32,.05,-2.03,.32,1.66,-1.73],[-.32,.05,-2.01,.3,1.67,-1.73],[-.33,.05,-2,.3,1.66,-1.7],[-.34,.05,-1.99,.3,1.63,-1.67],[-.35,.05,-1.98,.3,1.59,-1.65],[-.35,.05,-1.98,.28,1.6,-1.64],[-.33,.05,-1.98,.28,1.62,-1.63],[-.32,.05,-1.99,.28,1.63,-1.63],[-.31,.05,-2,.27,1.63,-1.63],[-.31,.05,-2.01,.27,1.64,-1.64],[-.32,.05,-2.01,.28,1.65,-1.65],[-.3,.05,-2.02,.28,1.65,-1.67],[-.25,.05,-2.03,.29,1.66,-1.68],[-.24,.05,-2.05,.28,1.65,-1.6],[-.24,.04,-2.09,.26,1.66,-1.61],[-.26,.04,-2.13,.25,1.66,-1.68],[-.31,.04,-2.13,.25,1.66,-1.71],[-.38,.05,-2.08,.25,1.66,-1.72],[-.38,.05,-2.07,.24,1.67,-1.74],[-.39,.05,-2.07,.24,1.67,-1.75],[-.38,.05,-2.07,.23,1.66,-1.76],[-.37,.05,-2.09,.24,1.66,-1.77],[-.38,.05,-2.09,.23,1.66,-1.78],[-.39,.04,-2.1,.22,1.66,-1.78],[-.39,.04,-2.11,.21,1.62,-1.76],[-.39,.04,-2.14,.21,1.63,-1.75],[-.36,.04,-2.14,.22,1.65,-1.76],[-.3,.05,-2.11,.25,1.66,-1.76],[-.25,.04,-2.08,.27,1.67,-1.75],[-.24,.04,-2.08,.29,1.67,-1.75],[-.24,.04,-2.1,.28,1.68,-1.73],[-.25,.04,-2.15,.25,1.68,-1.72],[-.28,.04,-2.21,.24,1.67,-1.76],[-.3,.04,-2.14,.24,1.66,-1.77],[-.31,.04,-2.2,.17,1.66,-1.77],[-.3,.03,-2.36,.16,1.65,-1.83],[-.26,.02,-2.43,.19,1.65,-1.89],[-.24,.02,-2.49,.22,1.66,-1.95],[-.21,.03,-2.56,.23,1.66,-1.98],[-.21,.03,-2.64,.2,1.66,-1.96],[-.2,.04,-2.57,.18,1.67,-1.97],[-.2,.03,-2.48,.17,1.66,-1.92],[-.21,.03,-2.38,.15,1.65,-1.86],[-.2,.03,-2.42,.16,1.63,-1.77],[-.18,.03,-2.36,.16,1.6,-1.56],[-.18,.03,-2.31,.15,1.6,-1.54],[-.17,.03,-2.3,.15,1.6,-1.54],[-.18,.03,-2.3,.15,1.6,-1.54],[-.18,.03,-2.31,.16,1.61,-1.56],[-.18,.03,-2.39,.16,1.61,-1.57],[-.19,.03,-2.46,.17,1.61,-1.59],[-.23,.03,-2.47,.17,1.62,-1.74],[-.28,.02,-2.46,.18,1.63,-1.9],[-.39,.03,-2.43,.22,1.63,-1.93],[-.4,.03,-2.39,.25,1.62,-1.93],[-.39,.04,-2.36,.26,1.62,-1.91],[-.38,.04,-2.3,.26,1.6,-1.89],[-.39,.04,-2.27,.25,1.6,-1.86],[-.39,.04,-2.26,.25,1.6,-1.85],[-.39,.04,-2.26,.24,1.6,-1.85],[-.39,.04,-2.26,.24,1.6,-1.84],[-.38,.04,-2.27,.25,1.6,-1.84],[-.37,.04,-2.29,.24,1.59,-1.84],[-.36,.04,-2.3,.24,1.6,-1.84],[-.36,.04,-2.28,.23,1.6,-1.84],[-.36,.04,-2.26,.23,1.6,-1.84],[-.37,.04,-2.25,.23,1.61,-1.83],[-.38,.04,-2.29,.21,1.6,-1.83],[-.37,.04,-2.35,.21,1.6,-1.7],[-.22,.03,-2.42,.21,1.62,-1.86],[-.2,.03,-2.46,.19,1.63,-1.64],[-.2,.03,-2.52,.16,1.63,-1.68],[-.2,.03,-2.46,.14,1.63,-1.71],[-.2,.03,-2.47,.14,1.64,-1.71],[-.21,.03,-2.52,.15,1.64,-1.68],[-.22,.03,-2.43,.16,1.64,-1.64],[-.22,.03,-2.37,.16,1.63,-1.62],[-.22,.03,-2.36,.16,1.62,-1.6],[-.23,.03,-2.38,.15,1.62,-1.6],[-.21,.03,-2.38,.15,1.61,-1.48],[-.21,.03,-2.36,.16,1.61,-1.58],[-.23,.03,-2.29,.14,1.61,-1.71],[-.26,.03,-2.33,.14,1.61,-1.8],[-.25,.04,-2.33,.16,1.6,-1.81],[-.26,.04,-2.32,.18,1.61,-1.83],[-.29,.03,-2.4,.19,1.63,-1.89],[-.37,.04,-2.47,.21,1.65,-1.97],[-.38,.07,-2.55,.24,1.67,-2.05],[-.38,.04,-2.57,.27,1.67,-2.19],[-.39,.05,-2.57,.29,1.66,-2.26],[-.42,.03,-2.57,.27,1.64,-2.28],[-.41,.04,-2.59,.23,1.65,-2.24],[-.38,.04,-2.58,.21,1.64,-2.15],[-.32,.02,-2.57,.24,1.62,-2.06],[-.28,.03,-2.57,.28,1.6,-2.02],[-.3,.02,-2.61,.3,1.57,-2.01],[-.33,.01,-2.62,.28,1.54,-2.05],[-.34,.01,-2.63,.25,1.56,-2.06],[-.34,.02,-2.63,.26,1.58,-2.06],[-.34,.01,-2.63,.28,1.58,-2.06],[-.34,.02,-2.63,.28,1.57,-2.06],[-.35,.01,-2.62,.29,1.56,-2.06],[-.34,.01,-2.63,.28,1.56,-2.06],[-.35,.01,-2.63,.28,1.56,-2.06],[-.35,.01,-2.62,.28,1.56,-2.06],[-.35,.01,-2.63,.28,1.56,-2.06],[-.34,.02,-2.63,.28,1.57,-2.06],[-.34,.01,-2.63,.28,1.57,-2.06],[-.34,.01,-2.63,.28,1.57,-2.06],[-.34,.01,-2.63,.28,1.56,-2.06],[-.34,.01,-2.63,.28,1.57,-2.06],[-.34,.01,-2.63,.28,1.57,-2.06],[-.33,.01,-2.63,.28,1.57,-2.04],[-.31,.01,-2.63,.29,1.57,-2.03],[-.3,.01,-2.62,.3,1.57,-2.03],[-.3,.01,-2.62,.3,1.56,-2.02],[-.29,.01,-2.62,.3,1.56,-2.02],[-.3,.01,-2.62,.31,1.56,-2.02],[-.31,.01,-2.62,.31,1.56,-2.02],[-.32,.01,-2.62,.31,1.57,-2.03],[-.32,.01,-2.63,.3,1.57,-2.04],[-.33,.01,-2.63,.3,1.58,-2.06],[-.35,.01,-2.63,.29,1.59,-2.06],[-.36,.01,-2.64,.25,1.59,-2.06],[-.36,.01,-2.63,.2,1.6,-2],[-.34,.01,-2.64,.18,1.6,-1.96],[-.34,.01,-2.64,.18,1.6,-1.95],[-.35,.01,-2.64,.18,1.6,-1.94],[-.34,.01,-2.63,.18,1.6,-1.94],[-.33,.01,-2.63,.18,1.6,-1.93],[-.33,.01,-2.63,.18,1.6,-1.93],[-.33,.01,-2.63,.18,1.6,-1.95],[-.33,.01,-2.62,.21,1.59,-2.01],[-.34,.01,-2.61,.23,1.59,-2.06],[-.37,.01,-2.61,.26,1.59,-2.06],[-.36,.02,-2.61,.26,1.6,-2.06],[-.36,.01,-2.62,.26,1.6,-2.06],[-.36,.01,-2.6,.26,1.56,-2.04],[-.36,.01,-2.59,.27,1.56,-2.04],[-.36,.01,-2.61,.27,1.57,-2.05],[-.38,.01,-2.62,.27,1.58,-2.05],[-.42,.02,-2.63,.26,1.6,-2.06],[-.44,.02,-2.63,.27,1.61,-2.06],[-.4,.02,-2.64,.27,1.6,-2.05],[-.37,.02,-2.63,.27,1.59,-2.05],[-.37,.01,-2.63,.27,1.58,-2.05],[-.37,.02,-2.62,.27,1.57,-2.04],[-.38,.01,-2.62,.27,1.56,-2.03],[-.38,.01,-2.62,.27,1.56,-2.03],[-.39,.01,-2.62,.27,1.56,-2.03],[-.39,.01,-2.62,.26,1.56,-2.02],[-.39,.01,-2.61,.26,1.56,-2.03],[-.39,.01,-2.62,.26,1.56,-2.03],[-.39,.01,-2.62,.27,1.56,-2.03],[-.39,.01,-2.62,.27,1.56,-2.03]]},dclean:{frames:838,grid:[92,160],win:[318,70,6],src:[1088,1136],vid:[552,960],f:[978.15,978.4,610.88,416.66],floor:[-.0042,.1893,-1.5576],box:[[-.44,.02,-2.22,.3,1.65,-1.92],[-.44,.02,-2.2,.31,1.65,-1.92],[-.43,.02,-2.2,.31,1.65,-1.93],[-.43,.02,-2.19,.31,1.65,-1.93],[-.43,.02,-2.2,.31,1.66,-1.93],[-.44,.02,-2.21,.31,1.66,-1.93],[-.44,.02,-2.21,.32,1.65,-1.93],[-.44,.02,-2.21,.34,1.65,-1.94],[-.42,.02,-2.21,.33,1.62,-1.94],[-.41,.02,-2.21,.32,1.58,-1.93],[-.43,.02,-2.21,.32,1.57,-1.93],[-.42,.02,-2.22,.32,1.58,-1.93],[-.44,.02,-2.22,.32,1.59,-1.91],[-.42,.02,-2.24,.29,1.61,-1.89],[-.41,.02,-2.28,.27,1.62,-1.87],[-.41,.02,-2.27,.29,1.61,-1.86],[-.42,.02,-2.25,.31,1.59,-1.87],[-.42,.02,-2.25,.31,1.58,-1.89],[-.41,.02,-2.25,.3,1.56,-1.9],[-.42,.02,-2.26,.3,1.54,-1.91],[-.42,.02,-2.27,.29,1.54,-1.93],[-.43,.02,-2.27,.29,1.53,-1.94],[-.43,.02,-2.26,.28,1.51,-1.93],[-.43,.02,-2.25,.28,1.47,-1.9],[-.44,.01,-2.24,.28,1.43,-1.87],[-.42,.01,-2.22,.27,1.48,-1.89],[-.43,.02,-2.23,.26,1.58,-1.88],[-.41,.02,-2.23,.26,1.63,-1.88],[-.37,.01,-2.26,.27,1.63,-1.79],[-.37,.01,-2.29,.26,1.62,-1.75],[-.38,.01,-2.28,.26,1.62,-1.75],[-.38,.01,-2.19,.26,1.62,-1.75],[-.38,.01,-2.2,.26,1.62,-1.75],[-.37,.01,-2.26,.26,1.63,-1.76],[-.37,.01,-2.36,.26,1.62,-1.84],[-.37,.01,-2.37,.26,1.6,-1.86],[-.37,.01,-2.32,.26,1.6,-1.85],[-.37,.01,-2.3,.26,1.6,-1.84],[-.37,.01,-2.36,.26,1.6,-1.84],[-.39,.01,-2.34,.26,1.6,-1.83],[-.42,.01,-2.3,.25,1.61,-1.84],[-.43,.02,-2.22,.25,1.61,-1.85],[-.44,.02,-2.2,.25,1.61,-1.87],[-.44,.02,-2.23,.28,1.62,-1.85],[-.44,.02,-2.26,.28,1.63,-1.82],[-.43,.02,-2.29,.28,1.64,-1.79],[-.4,.02,-2.33,.28,1.64,-1.82],[-.39,.02,-2.35,.29,1.63,-1.82],[-.39,.02,-2.35,.29,1.63,-1.82],[-.38,.01,-2.33,.29,1.64,-1.83],[-.37,.01,-2.34,.29,1.63,-1.83],[-.37,.01,-2.35,.3,1.64,-1.83],[-.37,.01,-2.26,.29,1.65,-1.83],[-.37,.01,-2.22,.29,1.65,-1.82],[-.37,.01,-2.2,.29,1.64,-1.82],[-.37,.01,-2.24,.29,1.65,-1.82],[-.4,.01,-2.41,.29,1.66,-1.84],[-.43,.01,-2.42,.29,1.67,-1.89],[-.43,.01,-2.4,.29,1.66,-1.88],[-.42,.01,-2.39,.29,1.66,-1.88],[-.43,.01,-2.38,.3,1.66,-1.88],[-.44,.01,-2.38,.3,1.65,-1.85],[-.43,.01,-2.38,.3,1.64,-1.82],[-.43,.01,-2.36,.3,1.63,-1.8],[-.43,.01,-2.33,.3,1.62,-1.8],[-.44,.01,-2.3,.3,1.61,-1.8],[-.43,.02,-2.21,.3,1.61,-1.81],[-.44,.02,-2.18,.31,1.62,-1.83],[-.45,.02,-2.22,.28,1.61,-1.85],[-.43,.02,-2.29,.25,1.6,-1.85],[-.41,.01,-2.34,.25,1.61,-1.8],[-.39,.01,-2.39,.25,1.61,-1.79],[-.37,.01,-2.38,.26,1.61,-1.82],[-.37,.01,-2.35,.28,1.62,-1.81],[-.37,.01,-2.33,.3,1.62,-1.83],[-.37,.01,-2.3,.33,1.63,-1.89],[-.42,.01,-2.26,.35,1.64,-1.91],[-.41,.02,-2.21,.35,1.64,-1.9],[-.43,.01,-2.23,.31,1.63,-1.89],[-.44,.02,-2.21,.28,1.64,-1.88],[-.45,.02,-2.21,.34,1.63,-1.87],[-.45,.02,-2.2,.32,1.61,-1.86],[-.46,.02,-2.21,.32,1.59,-1.85],[-.46,.02,-2.21,.32,1.59,-1.85],[-.46,.02,-2.21,.32,1.59,-1.84],[-.45,.02,-2.21,.31,1.59,-1.84],[-.45,.02,-2.2,.26,1.61,-1.84],[-.44,.02,-2.18,.24,1.62,-1.86],[-.44,.02,-2.17,.25,1.58,-1.84],[-.46,.02,-2.16,.29,1.56,-1.81],[-.44,.02,-2.18,.29,1.51,-1.8],[-.44,.02,-2.19,.29,1.51,-1.8],[-.44,.02,-2.19,.29,1.53,-1.81],[-.4,.01,-2.18,.28,1.54,-1.82],[-.38,.01,-2.17,.28,1.54,-1.81],[-.38,.01,-2.17,.28,1.54,-1.81],[-.4,.02,-2.17,.28,1.55,-1.81],[-.42,.02,-2.17,.29,1.54,-1.8],[-.43,.02,-2.17,.29,1.53,-1.79],[-.43,.02,-2.18,.28,1.53,-1.79],[-.43,.02,-2.18,.27,1.54,-1.79],[-.43,.02,-2.17,.28,1.54,-1.79],[-.43,.02,-2.17,.28,1.55,-1.79],[-.42,.02,-2.17,.28,1.56,-1.79],[-.41,.02,-2.17,.27,1.6,-1.8],[-.4,.02,-2.16,.26,1.59,-1.77],[-.41,.02,-2.19,.26,1.57,-1.75],[-.41,.01,-2.18,.27,1.56,-1.74],[-.4,.02,-2.18,.27,1.57,-1.76],[-.4,.02,-2.17,.27,1.59,-1.78],[-.39,.02,-2.16,.26,1.61,-1.82],[-.38,.02,-2.15,.26,1.66,-1.93],[-.38,.02,-2.15,.26,1.67,-1.94],[-.41,.02,-2.15,.25,1.66,-1.94],[-.44,.02,-2.16,.25,1.67,-1.9],[-.44,.02,-2.19,.26,1.63,-1.83],[-.43,.01,-2.22,.26,1.6,-1.79],[-.43,.01,-2.21,.26,1.6,-1.78],[-.42,.01,-2.19,.26,1.6,-1.78],[-.43,.01,-2.18,.26,1.58,-1.78],[-.43,.01,-2.18,.25,1.57,-1.77],[-.42,.01,-2.19,.25,1.57,-1.78],[-.42,.01,-2.2,.25,1.57,-1.78],[-.43,.01,-2.2,.25,1.57,-1.79],[-.43,.01,-2.21,.25,1.57,-1.81],[-.42,.01,-2.21,.25,1.58,-1.84],[-.41,.01,-2.23,.26,1.63,-1.89],[-.4,.02,-2.25,.26,1.67,-1.95],[-.38,.02,-2.26,.26,1.68,-1.86],[-.38,.01,-2.29,.26,1.67,-1.64],[-.38,.01,-2.19,.26,1.68,-1.63],[-.38,.01,-2.18,.27,1.67,-1.6],[-.38,.01,-2.18,.27,1.67,-1.6],[-.38,.01,-2.18,.27,1.67,-1.6],[-.38,.01,-2.18,.27,1.67,-1.6],[-.38,.01,-2.17,.26,1.67,-1.62],[-.38,.01,-2.17,.26,1.68,-1.73],[-.38,.01,-2.18,.26,1.67,-1.85],[-.42,.01,-2.2,.26,1.66,-1.89],[-.42,.01,-2.19,.26,1.65,-1.88],[-.43,.01,-2.2,.26,1.65,-1.87],[-.43,.02,-2.21,.25,1.64,-1.86],[-.4,.02,-2.19,.25,1.63,-1.84],[-.37,.01,-2.19,.26,1.64,-1.84],[-.37,.01,-2.18,.26,1.64,-1.84],[-.38,.01,-2.17,.26,1.64,-1.84],[-.38,.01,-2.16,.26,1.64,-1.83],[-.38,.01,-2.16,.26,1.63,-1.83],[-.38,.01,-2.16,.26,1.62,-1.82],[-.38,.01,-2.17,.26,1.58,-1.8],[-.38,.01,-2.19,.26,1.57,-1.79],[-.37,.01,-2.27,.26,1.59,-1.8],[-.37,.01,-2.22,.26,1.63,-1.82],[-.38,.01,-2.21,.26,1.64,-1.84],[-.38,.01,-2.18,.26,1.66,-1.86],[-.37,.01,-2.17,.26,1.67,-1.87],[-.38,.01,-2.17,.26,1.66,-1.86],[-.39,.01,-2.17,.25,1.66,-1.83],[-.38,.01,-2.18,.25,1.66,-1.79],[-.37,.01,-2.18,.26,1.66,-1.77],[-.38,.01,-2.18,.26,1.66,-1.77],[-.38,.01,-2.17,.26,1.65,-1.77],[-.38,.01,-2.17,.26,1.65,-1.75],[-.38,.01,-2.17,.26,1.64,-1.69],[-.38,.01,-2.17,.26,1.62,-1.53],[-.38,.01,-2.17,.27,1.61,-1.56],[-.39,.01,-2.17,.27,1.61,-1.69],[-.41,0,-2.17,.26,1.62,-1.8]]},ddraw:{frames:929,grid:[92,156],win:[330,80,6],src:[1088,1136],vid:[552,936],f:[978.15,978.4,610.88,416.66],floor:[-.0042,.1893,-1.5576],box:[[-.32,.01,-2.45,.41,1.49,-1.92],[-.32,.01,-2.44,.41,1.49,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.45,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.43,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.5,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.43,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.43,.41,1.51,-1.92],[-.32,.01,-2.43,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.51,-1.92],[-.32,.01,-2.44,.41,1.51,-1.91],[-.32,.01,-2.44,.41,1.5,-1.91],[-.32,.01,-2.43,.41,1.5,-1.91],[-.32,.01,-2.43,.41,1.5,-1.91],[-.32,.01,-2.43,.41,1.5,-1.91],[-.32,.01,-2.43,.41,1.5,-1.91],[-.32,.01,-2.44,.41,1.5,-1.91],[-.32,.01,-2.44,.41,1.5,-1.91],[-.32,.01,-2.44,.41,1.51,-1.91],[-.32,.01,-2.44,.41,1.51,-1.91],[-.32,.01,-2.44,.4,1.5,-1.91],[-.32,.01,-2.43,.4,1.5,-1.91],[-.33,.01,-2.41,.36,1.45,-1.91],[-.34,.01,-2.42,.36,1.45,-1.91],[-.34,.01,-2.43,.36,1.49,-1.92],[-.34,.01,-2.42,.34,1.53,-1.93],[-.34,.01,-2.43,.34,1.55,-1.93],[-.34,.01,-2.43,.33,1.57,-1.92],[-.34,.01,-2.43,.33,1.59,-1.92],[-.34,.01,-2.44,.33,1.58,-1.92],[-.34,.01,-2.44,.33,1.59,-1.92],[-.34,.01,-2.43,.32,1.59,-1.92],[-.34,.01,-2.43,.32,1.6,-1.93],[-.34,.01,-2.42,.32,1.62,-1.93],[-.34,.01,-2.4,.32,1.63,-1.95],[-.34,.01,-2.4,.32,1.64,-1.95],[-.34,.01,-2.39,.33,1.64,-1.96],[-.33,.02,-2.39,.33,1.64,-1.95],[-.33,.02,-2.39,.33,1.64,-1.94],[-.33,.01,-2.4,.33,1.63,-1.93],[-.33,.01,-2.41,.33,1.63,-1.93],[-.32,.02,-2.41,.33,1.63,-1.93],[-.33,.01,-2.4,.31,1.58,-1.91],[-.33,.01,-2.44,.31,1.51,-1.89],[-.33,.01,-2.47,.31,1.53,-1.9],[-.33,.01,-2.46,.31,1.58,-1.91],[-.32,.01,-2.46,.31,1.6,-1.93],[-.32,.01,-2.47,.33,1.63,-1.94],[-.32,.02,-2.48,.34,1.64,-1.95],[-.32,.01,-2.47,.34,1.64,-1.96],[-.32,.01,-2.46,.34,1.64,-1.96],[-.32,.01,-2.46,.33,1.64,-1.95],[-.32,.01,-2.46,.33,1.64,-1.95],[-.32,.01,-2.45,.34,1.64,-1.95],[-.32,.01,-2.44,.34,1.64,-1.95],[-.32,.02,-2.45,.34,1.64,-1.95],[-.32,.02,-2.45,.34,1.64,-1.95],[-.32,.02,-2.45,.34,1.64,-1.95],[-.32,.02,-2.45,.34,1.64,-1.95],[-.32,.02,-2.37,.34,1.64,-1.95],[-.32,.01,-2.34,.33,1.64,-1.96],[-.33,.02,-2.3,.36,1.63,-1.99],[-.31,.02,-2.33,.4,1.63,-2.03],[-.24,.05,-2.41,.39,1.64,-2.08],[-.23,.02,-2.55,.39,1.61,-2.11],[-.24,.02,-2.63,.36,1.58,-2],[-.25,.02,-2.63,.36,1.56,-2],[-.25,.01,-2.62,.37,1.56,-1.94],[-.25,.01,-2.62,.36,1.56,-1.98],[-.26,.01,-2.62,.36,1.58,-2.08],[-.26,.01,-2.64,.36,1.61,-2.17],[-.28,.01,-2.67,.36,1.61,-2.18],[-.28,.01,-2.66,.36,1.62,-2.15],[-.28,.02,-2.66,.36,1.62,-2.2],[-.28,.02,-2.66,.36,1.62,-2.19],[-.27,.02,-2.65,.35,1.62,-2.19],[-.25,.02,-2.61,.35,1.63,-2.2],[-.22,.03,-2.57,.38,1.66,-2.19],[-.12,.05,-2.47,.46,1.68,-2.15],[-.05,.03,-2.38,.44,1.69,-2.12],[-.07,.02,-2.35,.43,1.69,-2.06],[-.09,.01,-2.35,.42,1.69,-2.05],[-.13,.01,-2.34,.38,1.68,-1.95],[-.19,.02,-2.35,.33,1.68,-1.93],[-.21,.03,-2.26,.3,1.68,-1.87],[-.23,.01,-2.25,.29,1.68,-1.89],[-.23,.01,-2.33,.29,1.68,-1.82],[-.23,.01,-2.35,.32,1.68,-1.78],[-.24,.01,-2.33,.32,1.68,-1.9],[-.27,.01,-2.33,.3,1.69,-1.94],[-.27,.01,-2.34,.28,1.68,-1.97],[-.28,.01,-2.33,.31,1.67,-1.98],[-.28,.01,-2.31,.33,1.67,-1.99],[-.28,.01,-2.31,.32,1.67,-2],[-.28,.01,-2.31,.31,1.67,-2.01],[-.3,.01,-2.32,.29,1.66,-2],[-.33,.01,-2.35,.28,1.65,-1.99],[-.35,.01,-2.37,.28,1.65,-1.99],[-.36,.01,-2.37,.28,1.65,-1.99],[-.36,.01,-2.35,.28,1.65,-2],[-.36,.01,-2.35,.28,1.64,-2],[-.37,.01,-2.36,.29,1.64,-2],[-.37,.01,-2.37,.28,1.64,-2],[-.34,.01,-2.38,.28,1.65,-2.03],[-.32,.01,-2.37,.28,1.67,-2.03],[-.33,.01,-2.37,.29,1.67,-2.03],[-.32,.02,-2.38,.3,1.67,-1.99],[-.31,.04,-2.39,.27,1.67,-1.95],[-.32,.05,-2.42,.24,1.66,-1.97],[-.34,.02,-2.47,.27,1.66,-2.07],[-.37,.02,-2.52,.33,1.66,-2.13],[-.45,.02,-2.58,.38,1.65,-2.16],[-.45,.02,-2.62,.38,1.63,-2.19],[-.43,.04,-2.69,.37,1.63,-2.22],[-.43,.05,-2.73,.32,1.62,-2.23],[-.42,.05,-2.76,.28,1.62,-2.2],[-.37,.04,-2.81,.28,1.63,-2.17],[-.34,.04,-2.82,.24,1.63,-2.18],[-.33,.02,-2.82,.22,1.64,-2.16],[-.33,.01,-2.77,.19,1.65,-2.17],[-.36,.02,-2.71,.2,1.64,-2.17],[-.38,.02,-2.64,.21,1.64,-2.13],[-.4,.03,-2.59,.23,1.64,-2.19],[-.4,.04,-2.59,.29,1.65,-2.18],[-.37,.03,-2.59,.33,1.64,-2.2],[-.33,.03,-2.59,.33,1.65,-2.24],[-.28,.03,-2.6,.34,1.65,-2.29],[-.22,.02,-2.62,.37,1.65,-2.33],[-.21,.03,-2.63,.37,1.65,-2.35],[-.2,.03,-2.63,.38,1.66,-2.36],[-.2,.03,-2.63,.38,1.64,-2.36],[-.19,.02,-2.63,.38,1.65,-2.36],[-.17,.02,-2.63,.38,1.66,-2.37],[-.15,.02,-2.63,.38,1.66,-2.37],[-.15,.02,-2.63,.35,1.65,-2.32],[-.14,.02,-2.64,.33,1.64,-2.33],[-.14,.02,-2.64,.34,1.64,-2.34],[-.14,.02,-2.64,.34,1.64,-2.34],[-.14,.02,-2.64,.34,1.65,-2.35],[-.14,.04,-2.64,.34,1.63,-2.36],[-.14,.05,-2.65,.35,1.62,-2.33],[-.13,.06,-2.66,.35,1.61,-2.31],[-.13,.07,-2.65,.35,1.6,-2.3],[-.13,.07,-2.65,.36,1.6,-2.3],[-.13,.07,-2.63,.37,1.61,-2.32],[-.11,.07,-2.63,.37,1.62,-2.35],[-.1,.07,-2.64,.37,1.63,-2.4],[-.11,.07,-2.67,.36,1.65,-2.44],[-.12,.05,-2.84,.33,1.65,-2.49],[-.15,.03,-3.01,.3,1.65,-2.53],[-.21,.03,-3.08,.26,1.65,-2.56],[-.26,.04,-3.14,.22,1.64,-2.61],[-.27,.07,-3.16,.2,1.64,-2.71],[-.3,.05,-3.17,.23,1.64,-2.8],[-.31,.04,-3.19,.29,1.64,-2.87],[-.31,.05,-3.35,.26,1.65,-2.92],[-.27,.06,-3.55,.23,1.65,-2.96],[-.23,.05,-3.6,.19,1.65,-3],[-.2,.03,-3.5,.19,1.64,-3.14],[-.18,.07,-3.54,.25,1.67,-3.23],[-.17,.06,-3.71,.26,1.66,-3.32],[-.15,.04,-3.84,.34,1.66,-3.36],[-.09,.07,-3.89,.55,1.64,-3.41],[-.05,.06,-4.01,.58,1.62,-3.55],[0,.04,-4.08,.54,1.6,-3.64],[.05,.04,-4.1,.63,1.6,-3.72],[.19,.08,-4.13,.73,1.61,-3.76],[.34,.06,-4.18,.8,1.63,-3.79],[.41,.06,-4.28,.87,1.63,-3.83]]},dgood:{frames:530,grid:[102,180],win:[378,158,4],src:[1088,1136],vid:[408,720],f:[978.15,978.4,610.88,416.66],floor:[-.0042,.1893,-1.5576],box:[[-.28,.02,-3.25,.03,1.62,-2.32],[-.3,.03,-3.27,.07,1.55,-2.48],[-.3,.03,-3.43,.08,1.46,-2.61],[-.38,.12,-3.48,.11,1.41,-2.82],[-.48,.02,-3.5,.25,1.21,-2.98],[-.52,-.01,-3.69,.23,.82,-2.9],[-.56,0,-3.77,.3,.61,-2.92],[-.54,.01,-3.88,.33,.6,-3],[-.56,.03,-3.95,.29,.6,-2.98],[-.58,.05,-3.99,.29,.61,-2.94],[-.53,.04,-3.99,.32,.58,-2.88],[-.52,.04,-4.01,.37,.54,-2.88],[-.48,.04,-4.01,.38,.55,-2.87],[-.48,.04,-3.99,.39,.57,-2.88],[-.47,.03,-3.96,.4,.58,-2.9],[-.49,.03,-3.93,.38,.6,-2.9],[-.49,.03,-3.9,.37,.61,-2.88],[-.5,.02,-3.84,.35,.63,-2.88],[-.5,.02,-3.8,.32,.63,-2.9],[-.51,-0,-3.76,.29,.62,-2.88],[-.53,-.01,-3.73,.29,.59,-2.85],[-.55,-.01,-3.72,.3,.57,-2.85],[-.57,-.02,-3.7,.3,.55,-2.85],[-.59,-.01,-3.71,.3,.54,-2.84],[-.61,-.01,-3.7,.3,.53,-2.85],[-.6,-.01,-3.68,.31,.52,-2.84],[-.59,-.01,-3.68,.31,.51,-2.83],[-.58,-.01,-3.68,.32,.52,-2.83],[-.57,-.01,-3.69,.32,.53,-2.83],[-.55,-.01,-3.7,.31,.55,-2.83],[-.54,-.01,-3.71,.32,.56,-2.82],[-.52,-.01,-3.72,.32,.58,-2.83],[-.5,-.01,-3.72,.32,.59,-2.83],[-.48,-.01,-3.72,.33,.59,-2.83],[-.48,-.01,-3.72,.33,.59,-2.82],[-.48,-.01,-3.73,.33,.59,-2.82],[-.47,-0,-3.75,.34,.58,-2.82],[-.49,-0,-3.79,.34,.56,-2.82],[-.51,-0,-3.84,.34,.52,-2.82],[-.55,-0,-3.91,.35,.47,-2.82],[-.56,.01,-4.02,.35,.45,-2.84],[-.57,.01,-4.06,.36,.44,-2.85],[-.56,.01,-4.07,.37,.44,-2.85],[-.58,.01,-4.06,.37,.43,-2.82],[-.57,.01,-4.04,.37,.44,-2.79],[-.57,.01,-4.04,.37,.44,-2.77],[-.58,.01,-4.06,.36,.43,-2.8],[-.61,0,-4.12,.36,.4,-2.8],[-.61,-.01,-4.21,.35,.39,-2.65],[-.61,-.01,-4.1,.35,.39,-2.6],[-.59,-.01,-4.12,.35,.38,-2.6],[-.61,-.01,-4.12,.35,.38,-2.6],[-.61,-.01,-4.13,.34,.38,-2.6],[-.61,-.01,-4.13,.34,.38,-2.6],[-.6,-.01,-4.13,.35,.38,-2.6],[-.61,-.01,-4.13,.35,.38,-2.6],[-.6,-.01,-4.11,.35,.38,-2.6],[-.6,-.01,-4.12,.35,.38,-2.6],[-.6,-.01,-4.11,.35,.38,-2.6],[-.6,-.01,-4.12,.35,.38,-2.61],[-.6,-.01,-4.12,.35,.38,-2.61],[-.6,-.01,-4.14,.36,.38,-2.6],[-.6,-.01,-4.14,.36,.38,-2.61],[-.6,-.01,-4.13,.35,.38,-2.6],[-.6,-.01,-4.15,.36,.38,-2.6],[-.6,-.01,-4.14,.36,.38,-2.61],[-.6,-.01,-4.15,.36,.38,-2.6],[-.6,-.01,-4.16,.36,.38,-2.61],[-.59,-.01,-4.16,.36,.38,-2.61],[-.59,-.01,-4.15,.36,.39,-2.6],[-.6,-.01,-4.14,.36,.38,-2.61],[-.59,-.01,-4.16,.36,.38,-2.6],[-.6,-.01,-4.15,.36,.38,-2.6],[-.59,-.01,-4.15,.36,.38,-2.6],[-.6,-.01,-4.12,.36,.38,-2.61],[-.6,-.01,-4.11,.36,.38,-2.6],[-.6,-.01,-4.12,.36,.38,-2.6],[-.6,-.01,-4.11,.36,.38,-2.6],[-.6,-.01,-4.14,.36,.38,-2.61],[-.51,-.01,-4.15,.36,.38,-2.61],[-.44,-.01,-4.14,.36,.38,-2.61],[-.37,-.01,-4.13,.36,.38,-2.6],[-.31,-.01,-4.13,.36,.38,-2.6],[-.27,-.01,-4.13,.36,.39,-2.6],[-.25,-.01,-4.12,.36,.39,-2.6],[-.23,-.01,-4.1,.36,.39,-2.6],[-.22,-.01,-4.1,.36,.4,-2.6],[-.22,-.01,-4.1,.36,.39,-2.6],[-.22,-.01,-4.08,.36,.39,-2.6],[-.22,-.01,-4.09,.36,.39,-2.6],[-.22,-.01,-4.09,.36,.39,-2.6],[-.22,-.01,-4.08,.36,.39,-2.6],[-.22,-.01,-4.08,.36,.39,-2.6],[-.22,-.01,-4.08,.36,.39,-2.59],[-.23,-.01,-4.09,.36,.39,-2.6],[-.27,-.01,-4.12,.36,.38,-2.59],[-.51,-.01,-4.16,.36,.38,-2.6],[-.57,-.01,-4.14,.36,.38,-2.6],[-.57,-.01,-4.18,.37,.38,-2.61],[-.53,-.01,-4.15,.37,.38,-2.6],[-.52,-.01,-4.16,.37,.38,-2.6],[-.52,-.01,-4.18,.37,.38,-2.6],[-.52,-.01,-4.18,.37,.38,-2.6],[-.53,-.01,-4.17,.37,.38,-2.6],[-.52,-.01,-4.15,.37,.38,-2.6],[-.52,-.01,-4.17,.37,.38,-2.6]]},dshoot:{frames:511,grid:[108,228],win:[374,146,4],src:[1088,1136],vid:[432,912],f:[978.15,978.4,610.88,416.66],floor:[-.0042,.1893,-1.5576],box:[[-.38,.02,-2.61,.29,1.57,-2.04],[-.38,.02,-2.61,.29,1.57,-2.04],[-.38,.02,-2.61,.29,1.57,-2.04],[-.38,.02,-2.61,.29,1.57,-2.04],[-.38,.02,-2.61,.29,1.56,-2.04],[-.38,.02,-2.61,.29,1.57,-2.04],[-.37,.02,-2.61,.3,1.56,-2.04],[-.31,.02,-2.59,.3,1.55,-2.04],[-.35,.02,-2.57,.3,1.53,-2.06],[-.41,.02,-2.55,.26,1.55,-2.06],[-.41,.07,-2.66,.2,1.56,-2.14],[-.35,.04,-2.82,.21,1.59,-2.31],[-.31,.03,-3.02,.15,1.59,-2.11],[-.31,.03,-3.15,.05,1.6,-1.99],[-.33,.04,-3.02,0,1.59,-2.09],[-.34,.03,-3.19,0,1.57,-2.21],[-.3,.02,-3.23,0,1.57,-2.26],[-.29,.02,-3.23,.01,1.58,-2.26],[-.29,.02,-3.21,.01,1.58,-2.24],[-.28,.02,-3.2,.02,1.57,-2.24],[-.28,.02,-3.2,.02,1.57,-2.24],[-.28,.02,-3.2,.02,1.57,-2.27],[-.28,.02,-3.24,.01,1.58,-2.28],[-.27,.02,-3.25,.02,1.58,-2.35],[-.27,.02,-3.22,.02,1.6,-2.43],[-.29,.02,-3.21,.02,1.59,-2.43],[-.3,.03,-3.19,.03,1.59,-2.49],[-.3,.03,-3.18,.03,1.59,-2.55],[-.32,.02,-3.19,.03,1.59,-2.58],[-.34,.02,-3.44,.04,1.59,-2.61],[-.34,.02,-3.43,.05,1.6,-2.61],[-.34,.02,-3.42,.05,1.62,-2.65],[-.35,.02,-3.42,.06,1.62,-2.65],[-.35,.02,-3.4,.08,1.63,-2.68],[-.36,.02,-3.37,.1,1.62,-2.69],[-.34,.02,-3.35,.09,1.62,-2.69],[-.34,.02,-3.32,.09,1.62,-2.69],[-.34,.02,-3.31,.09,1.62,-2.67],[-.33,.02,-3.3,.1,1.62,-2.68],[-.35,.02,-3.31,.11,1.63,-2.7],[-.35,.02,-3.31,.11,1.63,-2.7],[-.36,.02,-3.33,.11,1.63,-2.7],[-.35,.02,-3.35,.11,1.63,-2.7],[-.34,.02,-3.36,.11,1.63,-2.7],[-.35,.02,-3.36,.11,1.63,-2.7],[-.36,.02,-3.36,.09,1.62,-2.69],[-.36,.02,-3.36,.09,1.62,-2.7],[-.36,.02,-3.36,.11,1.62,-2.7],[-.37,.02,-3.37,.11,1.61,-2.7],[-.39,.02,-3.36,.11,1.6,-2.7],[-.43,.02,-3.37,.11,1.6,-2.7],[-.45,.02,-3.36,.12,1.59,-2.71],[-.44,.03,-3.35,.11,1.59,-2.7],[-.45,.03,-3.34,.11,1.6,-2.7],[-.46,.02,-3.35,.11,1.6,-2.71],[-.42,.02,-3.35,.11,1.61,-2.7],[-.44,.02,-3.33,.12,1.62,-2.7],[-.43,.02,-3.33,.14,1.62,-2.7],[-.4,.02,-3.35,.16,1.61,-2.7],[-.37,.02,-3.34,.14,1.62,-2.7],[-.39,.02,-3.32,.13,1.61,-2.7],[-.39,.02,-3.33,.11,1.61,-2.7],[-.39,.02,-3.33,.11,1.6,-2.69],[-.4,.02,-3.32,.12,1.59,-2.7],[-.4,.02,-3.32,.12,1.59,-2.7],[-.39,.02,-3.31,.13,1.59,-2.7],[-.38,.02,-3.31,.15,1.57,-2.7],[-.38,.02,-3.31,.18,1.55,-2.7],[-.39,.02,-3.3,.19,1.54,-2.7],[-.39,.02,-3.29,.2,1.54,-2.7],[-.39,.02,-3.29,.19,1.54,-2.7],[-.39,.02,-3.29,.19,1.53,-2.7],[-.4,.02,-3.29,.19,1.54,-2.69],[-.39,.02,-3.29,.13,1.55,-2.69],[-.38,.02,-3.28,.04,1.58,-2.7],[-.38,.02,-3.29,.03,1.59,-2.7],[-.39,.02,-3.3,.03,1.6,-2.69],[-.39,.02,-3.31,.04,1.61,-2.69],[-.41,.02,-3.3,.04,1.61,-2.7],[-.48,.02,-3.34,.05,1.62,-2.7],[-.51,.03,-3.43,.08,1.63,-2.71],[-.5,.03,-3.44,.08,1.63,-2.71],[-.49,.02,-3.42,.09,1.63,-2.7],[-.5,.03,-3.42,.11,1.63,-2.7],[-.49,.03,-3.42,.09,1.63,-2.71],[-.49,.03,-3.42,.09,1.63,-2.71],[-.49,.03,-3.41,.09,1.63,-2.71],[-.49,.02,-3.4,.09,1.63,-2.7],[-.49,.02,-3.4,.08,1.62,-2.71],[-.49,.02,-3.4,.08,1.62,-2.71],[-.49,.03,-3.4,.08,1.62,-2.71],[-.49,.03,-3.39,.08,1.61,-2.7],[-.47,.02,-3.4,.09,1.61,-2.71],[-.43,.02,-3.41,.07,1.62,-2.7],[-.34,.02,-3.43,.05,1.62,-2.67],[-.32,.02,-3.44,.04,1.62,-2.63],[-.33,.02,-3.43,.03,1.62,-2.63],[-.34,.02,-3.43,.03,1.63,-2.64],[-.37,.02,-3.42,.03,1.63,-2.69],[-.46,.02,-3.42,.04,1.62,-2.7],[-.53,.02,-3.41,.04,1.61,-2.7],[-.53,.02,-3.4,.06,1.61,-2.7],[-.44,.02,-3.41,.06,1.62,-2.71]]},j:{frames:218,grid:[92,136],win:[786,438,6],src:[2048,1536],vid:[552,816],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[null,[-.78,.9,-4.03,-.69,1.46,-3.86],[-.78,.87,-4.02,-.63,1.65,-3.87],[-.8,.74,-4.05,-.59,1.63,-3.91],[-.8,.66,-4.06,-.52,1.61,-3.88],[-.79,.68,-4.05,-.41,1.69,-3.85],[-.77,.69,-3.97,-.29,1.78,-3.52],[-.72,.56,-3.92,-.11,1.82,-3.24],[-.47,.2,-3.81,.09,1.64,-3.36],[-.32,-.01,-3.69,.39,1.28,-3.21],[-.2,-.01,-3.66,.46,1.1,-3.15],[-.18,-.01,-3.69,.5,1.1,-3.15],[-.17,0,-3.69,.52,1.15,-3.14],[-.14,.02,-3.73,.52,1.19,-3.17],[-.15,.01,-3.79,.47,1.21,-3.22],[-.17,.01,-3.85,.44,1.23,-3.13],[-.17,.01,-3.88,.43,1.25,-3.1],[-.17,.01,-3.9,.43,1.24,-3.11],[-.17,.01,-3.9,.45,1.23,-3.13],[-.16,.02,-3.9,.45,1.26,-3.2],[-.17,.02,-3.88,.46,1.22,-3.35],[-.17,.02,-3.87,.46,1.21,-3.36],[-.17,.01,-3.87,.46,1.22,-3.35],[-.17,.02,-3.86,.46,1.22,-3.29],[-.17,.01,-3.86,.46,1.29,-3.38],[-.12,.04,-3.82,.47,1.4,-3.33],[-.07,.05,-3.76,.53,1.5,-3.37],[-.03,.08,-3.68,.61,1.57,-3.32],[-.01,.01,-3.63,.65,1.59,-3.28],[-.03,.05,-3.56,.64,1.59,-3.14],[-.06,.02,-3.53,.53,1.59,-3.01],[-.13,.03,-3.43,.46,1.62,-2.92],[-.19,.04,-3.19,.42,1.65,-2.83],[-.21,.03,-3.02,.38,1.66,-2.71],[-.2,.03,-2.99,.41,1.65,-2.61],[-.17,.01,-2.96,.48,1.66,-2.52],[-.12,.02,-2.91,.57,1.68,-2.44],[-.08,.03,-2.84,.61,1.66,-2.36],[-.07,.02,-2.75,.59,1.66,-2.31],[-.05,0,-2.69,.57,1.67,-2.3],[-.04,0,-2.66,.56,1.66,-2.31],[-.03,-0,-2.67,.55,1.65,-2.3],[-.03,-0,-2.68,.54,1.65,-2.3],[-.04,-0,-2.68,.55,1.66,-2.31]]},jd:{frames:117,grid:[120,132],win:[790,598,4],src:[2048,1536],vid:[480,528],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.14,.02,-3.83,.56,1.31,-3.29],[-.09,.05,-3.89,.62,1.28,-3.35],[-0,.03,-3.81,.67,1.15,-3.17],[-.12,0,-3.85,.71,.91,-3],[-.11,.03,-3.84,.59,.79,-3.07],[-.11,.05,-3.8,.68,.93,-3.08],[-.66,.03,-3.84,.68,1.03,-3.1],[-.68,.01,-3.86,.67,1.03,-3.13],[-.12,.01,-3.86,.67,.93,-3.12],[-.12,.01,-3.85,.66,.92,-3.12],[-.11,.01,-3.84,.67,.91,-3.13],[-.12,.01,-3.83,.67,.92,-3.13],[-.11,.01,-3.81,.67,.91,-3.12],[-.11,.01,-3.8,.68,.91,-3.13],[-.1,.01,-3.79,.68,.9,-3.13],[-.1,.01,-3.79,.68,.9,-3.13],[-.1,.01,-3.77,.67,.92,-3.12],[-.1,.01,-3.76,.67,.85,-3.11],[-.1,.01,-3.86,.62,.81,-3.11],[-.1,.01,-3.91,.63,.78,-3.11],[-.09,.01,-3.87,.62,.77,-3.12],[-.09,.01,-3.84,.63,.67,-3.11],[-.1,.01,-3.82,.64,.64,-3.11],[-.1,.01,-3.8,.64,.67,-3.1]]},l1:{frames:113,grid:[90,150],win:[894,486,4],src:[2048,1536],vid:[360,600],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.17,.14,-3.87,.53,.94,-3.44],[-.16,.15,-3.87,.53,.94,-3.46],[-.16,.15,-3.87,.51,.95,-3.44],[-.17,.15,-3.87,.49,.95,-3.49],[-.18,.15,-3.88,.48,.97,-3.51],[-.18,.15,-3.92,.5,1.08,-3.56],[-.21,.17,-3.97,.57,1.31,-3.71],[-.25,.18,-4,.58,1.51,-3.75],[-.15,.2,-4.02,.66,1.55,-3.75],[-.09,.25,-3.94,.69,1.62,-3.61],[-.05,.42,-3.94,.67,1.64,-3.5],[-.15,.18,-3.9,.59,1.55,-3.42],[-.16,.04,-3.87,.54,1.36,-3.44],[-.13,.03,-3.91,.6,1.34,-3.4],[-.12,.03,-3.94,.56,1.39,-3.24],[-.12,.06,-3.89,.53,1.41,-3.24],[-.1,.03,-3.83,.53,1.37,-3.24],[-.12,.04,-3.81,.53,1.38,-3.26],[-.13,.04,-3.81,.54,1.41,-3.26],[-.11,.04,-3.79,.58,1.48,-3.31],[-.14,.05,-3.77,.58,1.56,-3.4],[-.1,.06,-3.79,.58,1.59,-3.48],[-.03,.07,-3.83,.6,1.62,-3.56]]},l1a:{frames:100,grid:[102,126],win:[798,514,4],src:[2048,1536],vid:[408,504],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.75,.46,-4.01,-.53,1.62,-3.85],[-.75,.46,-4.01,-.53,1.62,-3.85],[-.75,.45,-4.01,-.52,1.62,-3.85],[-.75,.46,-4.01,-.51,1.62,-3.85],[-.74,.44,-4.02,-.41,1.58,-3.83],[-.73,.24,-4.02,-.27,1.54,-3.75],[-.71,.28,-4.03,-.1,1.46,-3.72],[-.7,.26,-3.92,.17,1.4,-3.56],[-.65,.16,-3.92,.3,1.31,-3.43],[-.61,.11,-3.94,.41,1.22,-3.69],[-.3,.16,-3.95,.51,1.18,-3.67],[-.21,.17,-3.93,.55,1.07,-3.69],[-.18,.16,-3.89,.53,.99,-3.65],[-.16,.15,-3.89,.54,.97,-3.52],[-.15,.16,-3.89,.54,.97,-3.51],[-.15,.14,-3.88,.54,.97,-3.47],[-.16,.15,-3.88,.54,.96,-3.47],[-.16,.14,-3.87,.54,.96,-3.48],[-.16,.14,-3.87,.53,.96,-3.46],[-.17,.16,-3.88,.53,.94,-3.46]]},l1d:{frames:125,grid:[126,132],win:[776,664,4],src:[2048,1536],vid:[504,528],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.04,.07,-3.84,.49,1.11,-3.3],[-.13,.08,-3.8,.51,1.03,-3.32],[-.22,.08,-3.8,.53,.88,-3.36],[-.2,.02,-3.8,.52,.75,-3.25],[-.22,0,-3.77,.55,.65,-3.22],[-.25,0,-3.79,.68,.53,-3.19],[-.23,0,-3.75,.71,.51,-3.17],[-.23,.01,-3.71,.69,.5,-3.12],[-.23,0,-3.72,.69,.5,-3.1],[-.23,0,-3.72,.69,.51,-3.1],[-.23,0,-3.72,.7,.52,-3.12],[-.24,-.01,-3.71,.69,.55,-3.12],[-.28,0,-3.72,.69,.67,-3.1],[-.35,.01,-3.72,.7,.74,-3.03],[-.39,0,-3.72,.7,.75,-3],[-.43,0,-3.72,.69,.66,-3.01],[-.48,-.01,-3.74,.69,.43,-2.79],[-.57,0,-3.75,.61,.39,-2.79],[-.57,0,-3.73,.52,.33,-2.78],[-.56,0,-3.73,.52,.3,-2.78],[-.56,0,-3.73,.55,.3,-2.78],[-.57,0,-3.73,.59,.26,-2.77],[-.57,0,-3.73,.61,.27,-2.77],[-.57,0,-3.73,.6,.27,-2.77],[-.57,0,-3.73,.61,.27,-2.77]]},l2:{frames:202,grid:[132,198],win:[790,450,4],src:[2048,1536],vid:[528,792],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.26,.01,-3.82,.91,.61,-3.25],[-.28,.01,-3.81,.9,.59,-3.28],[-.32,.02,-3.78,.88,.58,-3.33],[-.33,.02,-3.81,.88,.55,-3.38],[-.32,.02,-3.8,.89,.54,-3.44],[-.32,.02,-3.84,.89,.54,-3.46],[-.36,.02,-3.85,.87,.52,-3.46],[-.48,.03,-3.85,.8,.52,-3.44],[-.54,.03,-3.86,.7,.57,-3.39],[-.56,.04,-3.84,.63,.64,-3.36],[-.57,.02,-3.83,.65,.66,-3.36],[-.57,.01,-3.82,.63,.7,-3.36],[-.58,0,-3.77,.61,.74,-3.33],[-.57,-0,-3.66,.55,.75,-3.27],[-.55,0,-3.59,.53,.78,-3.21],[-.58,-.01,-3.54,.52,.85,-3.11],[-.57,-.01,-3.53,.53,.88,-3.03],[-.46,-0,-3.4,.49,.92,-2.94],[-.37,.02,-3.36,.42,1.04,-2.72],[-.37,-0,-3.36,.34,1.15,-2.64],[-.36,-0,-3.35,.3,1.2,-2.62],[-.38,-0,-3.33,.27,1.2,-2.61],[-.38,-.01,-3.36,.26,1.2,-2.61],[-.38,-0,-3.35,.25,1.21,-2.6],[-.39,0,-3.36,.2,1.21,-2.61],[-.41,.01,-3.39,.17,1.19,-2.65],[-.4,0,-3.4,.15,1.21,-2.63],[-.45,.01,-3.23,.21,1.34,-2.61],[-.41,.08,-3.15,.27,1.5,-2.58],[-.32,.12,-3.05,.29,1.61,-2.55],[-.31,.07,-2.88,.27,1.67,-2.46],[-.34,.02,-2.99,.29,1.68,-2.47],[-.29,.02,-2.98,.3,1.69,-2.56],[-.24,.02,-2.99,.32,1.69,-2.61],[-.23,.02,-3,.36,1.69,-2.59],[-.24,.02,-2.99,.36,1.69,-2.63],[-.23,.02,-2.99,.35,1.69,-2.64],[-.25,.02,-2.99,.34,1.68,-2.64],[-.26,.02,-2.99,.32,1.68,-2.63],[-.31,.02,-2.97,.31,1.68,-2.62],[-.41,.02,-2.97,.29,1.67,-2.6]]},l2a:{frames:107,grid:[132,126],win:[796,572,4],src:[2048,1536],vid:[528,504],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.72,.02,-3.9,-.3,1.39,-3.66],[-.71,.02,-3.91,-.28,1.4,-3.6],[-.71,.04,-3.76,-.14,1.38,-3.55],[-.7,-0,-3.73,-.09,1.27,-3.16],[-.64,0,-3.78,.05,1.09,-3.14],[-.62,-0,-3.75,.22,.9,-3.13],[-.65,.02,-3.8,.45,.74,-3.29],[-.59,.03,-3.83,.72,.58,-3.29],[-.54,.05,-3.81,.92,.59,-3.33],[-.44,.03,-3.84,.96,.68,-3.29],[-.36,.03,-3.85,.94,.72,-3.24],[-.15,.02,-3.84,.93,.73,-3.25],[-.2,.02,-3.84,.92,.7,-3.25],[-.24,.01,-3.83,.92,.67,-3.24],[-.27,.01,-3.8,.91,.63,-3.24],[-.27,.01,-3.81,.91,.62,-3.24],[-.27,.01,-3.82,.9,.63,-3.24],[-.27,.01,-3.81,.9,.63,-3.24],[-.28,.01,-3.81,.9,.62,-3.24],[-.29,.01,-3.81,.9,.62,-3.25],[-.27,.01,-3.81,.9,.62,-3.24],[-.26,.01,-3.82,.9,.61,-3.25]]},l2d:{frames:106,grid:[132,78],win:[822,786,4],src:[2048,1536],vid:[528,312],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.24,.01,-3.89,.95,.6,-3.47],[-.24,0,-3.88,.94,.58,-3.53],[-.22,-0,-3.87,.92,.56,-3.56],[-.25,-0,-3.88,.92,.59,-3.51],[-.36,-0,-3.87,.97,.55,-3.52],[-.54,-0,-3.83,1.03,.39,-3.49],[-.5,-.02,-3.82,1.03,.32,-3.41],[-.5,-.01,-3.82,1.03,.33,-3.4],[-.54,-.01,-3.81,1.03,.32,-3.41],[-.5,-.01,-3.81,1.03,.32,-3.41],[-.48,-.01,-3.81,1.03,.32,-3.38],[-.49,-.01,-3.82,1.03,.33,-3.41],[-.5,-.01,-3.81,1.03,.32,-3.38],[-.48,-.01,-3.82,1.03,.33,-3.4],[-.48,-.01,-3.82,1.03,.33,-3.41],[-.49,-.01,-3.81,1.02,.33,-3.4],[-.49,-.01,-3.82,1.02,.33,-3.38],[-.49,-.01,-3.81,1.02,.33,-3.39],[-.48,-.01,-3.81,1.02,.33,-3.38],[-.49,-.01,-3.81,1.03,.33,-3.39],[-.49,-.01,-3.81,1.03,.33,-3.39],[-.48,-.01,-3.81,1.02,.33,-3.39]]},mdies:{frames:654,grid:[104,152],win:[0,32,6],src:[640,944],vid:[624,912],f:[917.02,917.25,371.4,424.59],floor:[.009,.264,-1.456],box:[[-.36,.03,-2.47,.29,1.56,-1.82],[-.35,.03,-2.46,.31,1.51,-1.83],[-.34,.02,-2.48,.31,1.48,-1.84],[-.34,.02,-2.48,.31,1.47,-1.87],[-.34,.03,-2.45,.31,1.47,-1.83],[-.33,.03,-2.42,.31,1.45,-1.82],[-.34,.03,-2.4,.3,1.43,-1.81],[-.34,.03,-2.38,.29,1.41,-1.8],[-.34,.03,-2.37,.28,1.39,-1.77],[-.34,.03,-2.36,.27,1.37,-1.77],[-.36,.03,-2.34,.27,1.36,-1.75],[-.46,.01,-2.29,.27,1.27,-1.74],[-.48,.03,-2.26,.28,1.2,-1.82],[-.48,.03,-2.27,.28,1.19,-1.81],[-.48,.03,-2.28,.28,1.19,-1.82],[-.48,.03,-2.29,.28,1.2,-1.84],[-.48,.03,-2.3,.29,1.19,-1.87],[-.48,.03,-2.3,.29,1.19,-1.88],[-.48,.03,-2.32,.29,1.21,-1.91],[-.48,.03,-2.33,.28,1.29,-1.96],[-.48,.03,-2.35,.28,1.32,-1.99],[-.48,.03,-2.36,.28,1.33,-1.98],[-.48,.03,-2.36,.28,1.34,-1.97],[-.48,.03,-2.35,.28,1.35,-1.98],[-.48,.03,-2.35,.28,1.35,-1.98],[-.48,.03,-2.34,.28,1.34,-1.98],[-.48,.03,-2.33,.28,1.33,-1.99],[-.48,.03,-2.33,.28,1.32,-1.99],[-.48,.03,-2.34,.28,1.3,-1.99],[-.48,.03,-2.34,.29,1.26,-1.98],[-.49,.03,-2.34,.29,1.24,-1.97],[-.49,.03,-2.33,.29,1.23,-1.96],[-.49,.03,-2.32,.3,1.22,-1.95],[-.49,.03,-2.32,.33,1.22,-1.95],[-.46,.03,-2.32,.38,1.21,-1.95],[-.29,.05,-2.38,.4,1.2,-1.98],[-.18,.06,-2.35,.41,1.13,-2.01],[-.19,.01,-2.32,.35,.96,-2.02],[-.32,.03,-2.28,.32,.83,-1.88],[-.35,.02,-2.3,.32,.82,-1.87],[-.37,.02,-2.3,.33,.83,-1.87],[-.4,.02,-2.29,.33,.82,-1.86],[-.41,.02,-2.28,.34,.83,-1.86],[-.42,.02,-2.29,.33,.83,-1.86],[-.41,.02,-2.31,.34,.82,-1.89],[-.41,.02,-2.32,.33,.83,-1.95],[-.41,.02,-2.34,.33,.85,-2.02],[-.41,.02,-2.37,.33,.87,-2.08],[-.41,.03,-2.39,.33,.88,-2.11],[-.41,.02,-2.4,.33,.88,-2.12],[-.42,.02,-2.38,.33,.89,-2.12],[-.42,.02,-2.38,.33,.9,-2.11],[-.42,.02,-2.41,.33,.9,-2.1],[-.42,.02,-2.41,.33,.89,-2.1],[-.42,.02,-2.38,.33,.89,-2.1],[-.41,.02,-2.4,.33,.89,-2.1],[-.42,.02,-2.41,.34,.91,-2.09],[-.42,.02,-2.37,.34,.91,-2.1],[-.41,.02,-2.38,.33,.92,-2.11],[-.43,.03,-2.41,.33,.94,-2.13],[-.47,.03,-2.42,.33,.95,-2.16],[-.5,.03,-2.41,.33,.94,-2.15],[-.51,.02,-2.41,.33,.94,-2.15],[-.51,.03,-2.39,.33,.94,-2.16],[-.5,.02,-2.39,.33,.93,-2.17],[-.5,.02,-2.4,.33,.94,-2.17],[-.5,.02,-2.4,.33,.94,-2.17],[-.5,.02,-2.4,.33,.94,-2.17],[-.5,.02,-2.4,.33,.93,-2.17],[-.5,.02,-2.4,.33,.93,-2.16],[-.5,.02,-2.4,.33,.93,-2.16],[-.5,.02,-2.4,.33,.94,-2.15],[-.49,.02,-2.41,.33,.93,-2.16],[-.49,.02,-2.43,.33,.93,-2.16],[-.49,.02,-2.45,.33,.93,-2.19],[-.49,.02,-2.46,.33,.93,-2.19],[-.49,.02,-2.45,.33,.94,-2.19],[-.49,.02,-2.43,.33,.94,-2.19],[-.5,.02,-2.41,.33,.93,-2.19],[-.5,.02,-2.39,.33,.92,-2.18],[-.5,.02,-2.37,.33,.92,-2.17],[-.5,.02,-2.36,.33,.92,-2.16],[-.5,.02,-2.35,.33,.93,-2.16],[-.5,.02,-2.35,.33,.93,-2.16],[-.5,.02,-2.34,.33,.92,-2.15],[-.5,.02,-2.34,.33,.91,-2.13],[-.5,.02,-2.34,.34,.91,-2.1],[-.5,.02,-2.34,.34,.91,-2.09],[-.5,.02,-2.33,.34,.92,-2.08],[-.5,.02,-2.33,.34,.91,-2.07],[-.5,.02,-2.33,.34,.91,-2.06],[-.5,.02,-2.33,.33,.91,-2.07],[-.49,.02,-2.34,.33,.91,-2.11],[-.49,.02,-2.36,.34,.91,-2.15],[-.48,.02,-2.38,.33,.92,-2.17],[-.48,.02,-2.39,.33,.93,-2.18],[-.48,.02,-2.41,.33,.94,-2.18],[-.47,.02,-2.42,.33,.94,-2.19],[-.47,.02,-2.43,.34,.94,-2.19],[-.47,.02,-2.44,.34,.95,-2.19],[-.47,.02,-2.44,.34,.95,-2.19],[-.47,.02,-2.43,.34,.95,-2.19],[-.47,.02,-2.42,.34,.95,-2.19],[-.47,.02,-2.42,.34,.95,-2.19],[-.47,.02,-2.42,.34,.96,-2.19],[-.47,.02,-2.43,.34,.96,-2.19],[-.46,.02,-2.46,.34,.95,-2.19],[-.47,.03,-2.48,.34,.94,-2.19],[-.47,.02,-2.47,.34,.93,-2.2],[-.47,.01,-2.43,.34,.93,-2.2],[-.48,.01,-2.38,.34,.89,-2.16],[-.5,.01,-2.35,.34,.88,-2.11],[-.51,.01,-2.35,.34,.86,-2.05],[-.51,.01,-2.34,.34,.83,-1.99],[-.52,.01,-2.33,.34,.81,-1.93],[-.54,0,-2.34,.35,.69,-1.88],[-.65,-.02,-2.4,.4,.55,-1.82],[-.71,.01,-2.46,.35,.41,-1.77],[-.71,.01,-2.49,.16,.41,-1.78],[-.7,0,-2.49,.17,.39,-1.79],[-.71,0,-2.48,.17,.38,-1.79],[-.71,0,-2.47,.17,.38,-1.79],[-.7,0,-2.48,.17,.38,-1.79],[-.7,0,-2.48,.17,.38,-1.79],[-.7,0,-2.48,.17,.38,-1.79],[-.7,0,-2.48,.17,.38,-1.79],[-.7,0,-2.48,.17,.38,-1.79],[-.7,0,-2.48,.17,.38,-1.79],[-.7,0,-2.47,.17,.38,-1.79],[-.7,0,-2.48,.17,.38,-1.79],[-.7,0,-2.48,.17,.38,-1.79]]},mdraw:{frames:528,grid:[104,164],win:[106,0,6],src:[784,992],vid:[624,984],f:[917.02,917.25,402.36,472.49],floor:[.0088,.1604,-1.2456],box:[[-.47,.02,-2.13,.26,1.54,-1.78],[-.47,.02,-2.13,.27,1.53,-1.78],[-.46,.02,-2.13,.27,1.52,-1.77],[-.45,.02,-2.14,.28,1.53,-1.77],[-.43,.01,-2.14,.3,1.53,-1.76],[-.41,.01,-2.16,.33,1.52,-1.76],[-.39,.01,-2.17,.35,1.52,-1.77],[-.38,.01,-2.19,.37,1.53,-1.78],[-.36,.01,-2.19,.4,1.54,-1.77],[-.31,.03,-2.2,.43,1.54,-1.77],[-.3,.02,-2.24,.42,1.53,-1.8],[-.33,.02,-2.26,.36,1.53,-1.83],[-.37,.02,-2.28,.31,1.54,-1.85],[-.41,.02,-2.29,.29,1.54,-1.87],[-.44,.02,-2.29,.28,1.56,-1.88],[-.4,.03,-2.27,.31,1.55,-1.85],[-.34,.04,-2.24,.37,1.55,-1.8],[-.3,.06,-2.24,.4,1.54,-1.79],[-.32,.05,-2.24,.39,1.53,-1.81],[-.36,.05,-2.25,.37,1.51,-1.82],[-.35,.06,-2.25,.36,1.49,-1.82],[-.34,.05,-2.26,.36,1.48,-1.82],[-.34,.05,-2.27,.36,1.49,-1.83],[-.34,.05,-2.27,.36,1.49,-1.83],[-.35,.05,-2.27,.36,1.49,-1.83],[-.34,.05,-2.26,.37,1.49,-1.82],[-.33,.05,-2.26,.38,1.49,-1.82],[-.33,.05,-2.26,.38,1.49,-1.83],[-.33,.05,-2.27,.36,1.5,-1.83],[-.33,.05,-2.27,.36,1.5,-1.83],[-.34,.05,-2.27,.36,1.5,-1.83],[-.33,.05,-2.27,.36,1.5,-1.83],[-.33,.05,-2.27,.36,1.5,-1.83],[-.34,.05,-2.27,.35,1.5,-1.83],[-.34,.05,-2.27,.35,1.49,-1.83],[-.34,.05,-2.27,.34,1.49,-1.83],[-.34,.05,-2.27,.34,1.5,-1.84],[-.34,.05,-2.27,.34,1.5,-1.84],[-.34,.05,-2.27,.34,1.5,-1.84],[-.34,.05,-2.26,.35,1.49,-1.84],[-.34,.05,-2.27,.35,1.5,-1.84],[-.34,.05,-2.27,.35,1.51,-1.84],[-.34,.05,-2.27,.34,1.51,-1.84],[-.33,.05,-2.27,.34,1.51,-1.84],[-.27,.05,-2.26,.34,1.5,-1.85],[-.37,.05,-2.23,.3,1.5,-1.86],[-.34,.05,-2.22,.25,1.51,-1.79],[-.29,.04,-2.27,.25,1.5,-1.51],[-.36,.03,-2.32,.26,1.47,-1.58],[-.37,.03,-2.37,.25,1.46,-1.51],[-.38,.04,-2.28,.23,1.46,-1.48],[-.39,.04,-2.28,.22,1.46,-1.48],[-.38,.04,-2.31,.23,1.47,-1.47],[-.38,.03,-2.31,.23,1.47,-1.47],[-.37,.04,-2.31,.23,1.47,-1.47],[-.37,.03,-2.31,.23,1.47,-1.47],[-.36,.03,-2.31,.23,1.47,-1.47],[-.36,.04,-2.31,.23,1.47,-1.47],[-.36,.03,-2.31,.23,1.47,-1.47],[-.36,.03,-2.29,.23,1.47,-1.49],[-.36,.03,-2.35,.24,1.46,-1.52],[-.35,.03,-2.37,.24,1.48,-1.75],[-.35,.04,-2.37,.24,1.51,-1.79],[-.36,.04,-2.32,.24,1.53,-1.82],[-.34,.05,-2.3,.25,1.55,-1.85],[-.32,.05,-2.27,.26,1.57,-1.87],[-.29,.06,-2.24,.28,1.6,-1.84],[-.22,.07,-2.2,.36,1.63,-1.78],[-.18,.06,-2.07,.42,1.64,-1.7],[-.18,.05,-1.97,.4,1.65,-1.65],[-.2,.03,-1.97,.37,1.65,-1.64],[-.25,.03,-1.99,.3,1.65,-1.66],[-.31,.03,-2.02,.24,1.63,-1.69],[-.37,.04,-2.02,.23,1.64,-1.69],[-.39,.04,-2.02,.23,1.64,-1.61],[-.39,.04,-2.05,.2,1.64,-1.6],[-.38,.02,-2.11,.18,1.63,-1.61],[-.33,.02,-2.12,.22,1.64,-1.7],[-.28,.01,-2.12,.26,1.64,-1.82],[-.24,.01,-2.15,.3,1.64,-1.82],[-.21,.01,-2.16,.35,1.63,-1.87],[-.18,.02,-2.17,.39,1.64,-1.87],[-.18,.02,-2.17,.41,1.64,-1.88],[-.17,.02,-2.17,.41,1.64,-1.86],[-.17,.01,-2.17,.4,1.64,-1.86],[-.17,.01,-2.17,.39,1.64,-1.89],[-.17,.01,-2.16,.4,1.64,-1.89],[-.18,.01,-2.16,.42,1.64,-1.87],[-.17,.01,-2.15,.41,1.64,-1.87],[-.2,.02,-2.16,.39,1.64,-1.89],[-.24,.02,-2.17,.36,1.63,-1.89],[-.25,.02,-2.16,.32,1.63,-1.87],[-.26,.02,-2.15,.3,1.63,-1.86],[-.31,.02,-2.14,.29,1.63,-1.85],[-.36,.02,-2.13,.27,1.63,-1.84],[-.39,.02,-2.09,.25,1.62,-1.81],[-.42,.03,-2.04,.22,1.62,-1.78],[-.41,.02,-2.04,.22,1.63,-1.78],[-.36,.01,-2.09,.26,1.63,-1.77],[-.29,.01,-2.08,.34,1.64,-1.76],[-.17,.01,-2.07,.39,1.64,-1.75],[-.14,.03,-2.06,.43,1.65,-1.74],[-.13,.02,-2.07,.48,1.64,-1.79],[-.18,.03,-2.08,.48,1.63,-1.82],[-.18,.02,-2.15,.49,1.62,-1.78],[-.23,.03,-2.13,.46,1.61,-1.75]]},mfast:{frames:98,grid:[150,138],win:[0,392,4],src:[640,944],vid:[600,552],f:[917.02,917.25,371.4,424.59],floor:[.009,.264,-1.456],box:[[-.49,.02,-2.34,.33,.87,-2.1],[-.51,.02,-2.33,.33,.85,-2.04],[-.51,.02,-2.32,.33,.83,-1.97],[-.52,.02,-2.31,.33,.8,-1.9],[-.54,.01,-2.34,.34,.67,-1.85],[-.65,-0,-2.38,.39,.52,-1.78],[-.71,.02,-2.47,.3,.4,-1.76],[-.7,.01,-2.48,.13,.41,-1.78],[-.7,.01,-2.47,.16,.39,-1.79],[-.7,.01,-2.46,.16,.39,-1.78],[-.7,.01,-2.46,.16,.39,-1.78],[-.7,.01,-2.46,.16,.39,-1.78],[-.7,.01,-2.46,.16,.38,-1.78],[-.7,.01,-2.47,.16,.38,-1.78],[-.7,.01,-2.47,.16,.38,-1.78],[-.7,.01,-2.47,.16,.38,-1.78],[-.7,.01,-2.46,.16,.38,-1.78],[-.7,.01,-2.46,.16,.38,-1.78],[-.7,.01,-2.46,.16,.38,-1.78],[-.7,.01,-2.47,.16,.38,-1.78]]},mhello:{frames:539,grid:[128,168],win:[0,0,6],src:[768,1008],vid:[768,1008],f:[917.02,917.25,394.62,481.2],floor:[.0117,.1563,-1.253],box:[[-.75,-.04,-2.05,-.57,.21,-1.76],[-.76,-.03,-1.87,-.49,.23,-1.77],[-.75,-.01,-1.99,-.48,1.13,-1.77],[-.71,0,-2.03,-.37,1.58,-1.6],[-.7,.01,-2.2,-.28,1.65,-1.62],[-.68,.02,-2.26,-.12,1.6,-1.64],[-.6,.01,-2.25,-.05,1.6,-1.71],[-.49,.01,-2.25,.05,1.63,-1.83],[-.46,.01,-2.35,.26,1.65,-1.85],[-.42,.05,-2.25,.37,1.64,-1.87],[-.39,.06,-2.16,.33,1.64,-1.84],[-.35,.07,-2.08,.2,1.65,-1.77],[-.31,.08,-2.11,.19,1.65,-1.61],[-.28,.06,-2.02,.27,1.65,-1.5],[-.25,.05,-1.9,.36,1.64,-1.54],[-.21,.05,-1.93,.41,1.65,-1.66],[-.15,.05,-1.95,.53,1.65,-1.64],[-.12,.03,-2.06,.54,1.65,-1.63],[-.12,.03,-2.01,.48,1.65,-1.56],[-.13,.02,-2.08,.45,1.64,-1.69],[-.19,.02,-2.09,.4,1.64,-1.66],[-.27,.02,-2.1,.36,1.62,-1.73],[-.35,.02,-2.12,.34,1.62,-1.78],[-.39,.03,-2.12,.31,1.64,-1.81],[-.4,.02,-2.13,.29,1.63,-1.82],[-.37,.02,-2.1,.29,1.64,-1.82],[-.32,.02,-2.09,.29,1.64,-1.79],[-.27,.02,-2.07,.34,1.64,-1.76],[-.26,.02,-2.07,.38,1.65,-1.72],[-.27,.02,-2.06,.37,1.65,-1.7],[-.28,.02,-2.07,.31,1.65,-1.7],[-.3,.02,-2.07,.29,1.64,-1.71],[-.32,.02,-2.07,.28,1.65,-1.74],[-.33,.02,-2.08,.3,1.65,-1.76],[-.33,.02,-2.08,.33,1.65,-1.78],[-.31,.02,-2.08,.33,1.65,-1.79],[-.3,.02,-2.08,.32,1.66,-1.78],[-.3,.02,-2.08,.3,1.65,-1.77],[-.3,.01,-2.08,.3,1.63,-1.74],[-.32,.01,-2.07,.31,1.61,-1.7],[-.34,.01,-2.08,.31,1.59,-1.68],[-.36,.01,-2.1,.3,1.57,-1.66],[-.35,.01,-2.11,.3,1.56,-1.66],[-.33,.01,-2.08,.3,1.61,-1.72],[-.32,.02,-2.09,.3,1.65,-1.8],[-.29,.02,-2.09,.31,1.64,-1.78],[-.24,.02,-2.09,.37,1.63,-1.77],[-.18,.02,-2.06,.46,1.64,-1.75],[-.12,.03,-1.99,.53,1.65,-1.72],[-.14,.02,-1.94,.53,1.64,-1.68],[-.21,.04,-1.93,.45,1.64,-1.65],[-.26,.04,-1.92,.36,1.63,-1.64],[-.32,.04,-1.91,.29,1.65,-1.64],[-.37,.04,-1.92,.28,1.63,-1.61],[-.42,.04,-1.9,.24,1.63,-1.59],[-.46,.05,-1.95,.16,1.62,-1.6],[-.56,.05,-2.04,.13,1.62,-1.61],[-.56,.04,-2.09,.14,1.61,-1.61],[-.46,.03,-2.12,.15,1.6,-1.64],[-.37,.03,-2.13,.19,1.6,-1.67],[-.37,.03,-2.14,.2,1.62,-1.69],[-.4,.03,-2.14,.18,1.63,-1.7],[-.44,.03,-2.13,.15,1.64,-1.7],[-.47,.03,-2.11,.13,1.64,-1.68],[-.45,.04,-2.09,.12,1.64,-1.63],[-.4,.03,-2.06,.13,1.64,-1.63],[-.37,.03,-2.06,.15,1.64,-1.6],[-.33,.03,-2.09,.17,1.65,-1.63],[-.31,.03,-2.1,.19,1.65,-1.67],[-.35,.03,-2.11,.2,1.65,-1.75],[-.38,.04,-2.11,.21,1.65,-1.76],[-.37,.04,-2.11,.2,1.65,-1.76],[-.37,.04,-2.11,.17,1.64,-1.71],[-.4,.04,-2.09,.17,1.63,-1.68],[-.44,.04,-2.09,.16,1.63,-1.66],[-.47,.04,-2.09,.15,1.62,-1.64],[-.46,.04,-2.09,.13,1.63,-1.65],[-.42,.04,-2.09,.15,1.64,-1.67],[-.39,.04,-2.09,.18,1.65,-1.71],[-.39,.04,-2.1,.21,1.65,-1.76],[-.38,.04,-2.11,.24,1.64,-1.78],[-.37,.04,-2.11,.25,1.64,-1.78],[-.34,.04,-2.11,.25,1.64,-1.78],[-.3,.04,-2.11,.24,1.65,-1.73],[-.33,.04,-2.1,.21,1.65,-1.71],[-.43,.04,-2.08,.2,1.65,-1.74],[-.46,.04,-2.07,.25,1.6,-1.73],[-.42,.03,-2.08,.32,1.57,-1.71],[-.41,.01,-2.1,.31,1.59,-1.73],[-.44,.01,-2.09,.26,1.59,-1.73],[-.47,.01,-2.09,.24,1.59,-1.72],[-.48,.01,-2.09,.23,1.6,-1.73],[-.49,.01,-2.09,.23,1.6,-1.73],[-.48,.01,-2.09,.23,1.61,-1.74],[-.48,.01,-2.09,.23,1.62,-1.75],[-.48,.01,-2.09,.24,1.62,-1.75],[-.49,.01,-2.09,.24,1.61,-1.76],[-.48,.01,-2.09,.26,1.57,-1.75],[-.48,.01,-2.09,.25,1.54,-1.73],[-.48,.01,-2.1,.24,1.55,-1.73],[-.48,.01,-2.1,.23,1.55,-1.73],[-.48,.01,-2.11,.23,1.56,-1.73],[-.48,.01,-2.11,.23,1.56,-1.73],[-.49,.01,-2.11,.23,1.56,-1.73],[-.49,.01,-2.11,.22,1.56,-1.74],[-.49,.01,-2.12,.22,1.56,-1.74],[-.49,.01,-2.12,.22,1.56,-1.74],[-.49,.01,-2.12,.22,1.56,-1.74]]},mmad:{frames:327,grid:[116,152],win:[40,160,6],src:[736,1072],vid:[696,912],f:[917.02,917.25,371.4,553.06],floor:[.007,.1829,-1.2665],box:[[-.45,-0,-2.36,.23,1.53,-2.01],[-.43,0,-2.4,.25,1.5,-2.01],[-.4,.04,-2.48,.27,1.49,-2.05],[-.43,.01,-2.54,.24,1.47,-2.11],[-.45,.02,-2.62,.28,1.41,-2.14],[-.4,.02,-2.66,.33,1.43,-2.17],[-.34,.03,-2.67,.35,1.43,-2.15],[-.31,.03,-2.62,.37,1.41,-2.12],[-.29,.03,-2.61,.38,1.44,-2.14],[-.29,.03,-2.6,.37,1.49,-2.19],[-.31,.03,-2.6,.36,1.49,-2.2],[-.32,.03,-2.6,.35,1.48,-2.19],[-.33,.03,-2.6,.34,1.48,-2.18],[-.32,.02,-2.57,.33,1.5,-2.16],[-.33,.02,-2.53,.33,1.51,-2.14],[-.36,.03,-2.47,.32,1.5,-2.13],[-.37,.03,-2.48,.32,1.48,-2.15],[-.36,.03,-2.48,.32,1.48,-2.14],[-.35,.02,-2.47,.32,1.46,-2.13],[-.35,.02,-2.44,.31,1.44,-2.1],[-.37,.03,-2.4,.31,1.39,-2.07],[-.44,.02,-2.36,.3,1.31,-2.01],[-.52,-0,-2.37,.3,1.17,-1.95],[-.48,-.01,-2.31,.29,1.12,-1.9],[-.4,.02,-2.25,.29,1.12,-1.83],[-.4,.02,-2.23,.29,1.13,-1.81],[-.42,.02,-2.23,.29,1.1,-1.87],[-.44,.02,-2.23,.3,1.07,-1.89],[-.45,.02,-2.27,.3,1.04,-1.94],[-.46,.02,-2.31,.3,1.02,-1.99],[-.48,.02,-2.36,.31,1,-2],[-.47,.02,-2.4,.31,.99,-1.99],[-.45,.02,-2.39,.31,1,-1.94],[-.43,.02,-2.33,.31,.99,-1.89],[-.42,.02,-2.27,.31,.99,-1.83],[-.42,.02,-2.23,.3,.98,-1.76],[-.42,.02,-2.21,.3,.97,-1.72],[-.44,.03,-2.24,.32,1,-1.69],[-.44,.03,-2.25,.31,1.01,-1.67],[-.44,.06,-2.36,.26,1.01,-1.66],[-.43,.05,-2.22,.13,1.01,-1.66],[-.38,.04,-2.19,.11,1,-1.66],[-.31,.02,-2.21,.15,.98,-1.68],[-.29,.02,-2.24,.18,.96,-1.69],[-.36,.02,-2.44,.2,.95,-1.73],[-.37,.02,-2.45,.2,.92,-1.81],[-.38,.01,-2.48,.2,.89,-1.92],[-.39,.01,-2.51,.19,.87,-2.01],[-.35,.02,-2.54,.2,.89,-2.09],[-.3,.02,-2.56,.23,.89,-2.15],[-.3,.02,-2.56,.29,.88,-2.18],[-.24,.04,-2.55,.36,.86,-2.18],[-.21,.03,-2.43,.41,.8,-2.17],[-.19,-.03,-2.35,.41,.69,-2.02],[-.15,-.02,-2.4,.47,.55,-1.86],[-.09,-.02,-2.43,.67,.43,-1.78],[-.02,.02,-2.44,.76,.42,-1.68],[-0,.02,-2.43,.75,.43,-1.66],[-.03,-0,-2.39,.75,.42,-1.69],[-.03,-.01,-2.37,.74,.4,-1.75],[-.07,-.01,-2.35,.71,.4,-1.76],[-.03,-.01,-2.34,.71,.4,-1.76],[-.01,-0,-2.34,.73,.4,-1.76],[-.01,-0,-2.35,.73,.4,-1.76],[-.01,-0,-2.34,.73,.4,-1.76],[-.01,-0,-2.34,.73,.4,-1.76]]},msad:{frames:248,grid:[124,168],win:[56,0,6],src:[800,1024],vid:[744,1008],f:[917.02,917.25,402.36,502.97],floor:[.0094,.195,-1.3147],box:[[-.44,.02,-2.21,.35,1.55,-1.92],[-.41,.02,-2.27,.33,1.54,-1.9],[-.39,.02,-2.21,.36,1.51,-1.67],[-.26,.04,-2.24,.44,1.57,-1.57],[-.14,.05,-2.2,.49,1.6,-1.58],[-.13,.04,-2.19,.49,1.59,-1.59],[-.2,.03,-2.16,.46,1.58,-1.61],[-.27,.02,-2.19,.43,1.56,-1.85],[-.32,.03,-2.14,.39,1.57,-1.81],[-.32,.02,-2.18,.35,1.56,-1.55],[-.3,.02,-2.13,.31,1.56,-1.25],[-.33,.01,-2.12,.32,1.56,-1.28],[-.33,.01,-2.13,.32,1.57,-1.28],[-.32,.01,-2.13,.32,1.58,-1.3],[-.31,.01,-2.14,.32,1.57,-1.33],[-.31,.01,-2.14,.33,1.56,-1.29],[-.31,.01,-2.14,.33,1.56,-1.29],[-.31,.01,-2.14,.33,1.56,-1.29],[-.31,.01,-2.14,.33,1.56,-1.29],[-.31,.01,-2.14,.33,1.57,-1.45],[-.3,.01,-2.14,.33,1.56,-1.5],[-.3,.01,-2.14,.32,1.56,-1.48],[-.31,.01,-2.15,.32,1.57,-1.51],[-.31,.01,-2.14,.31,1.62,-1.73],[-.32,.02,-2.14,.31,1.63,-1.83],[-.31,.02,-2.14,.31,1.61,-1.85],[-.27,.02,-2.15,.34,1.61,-1.86],[-.22,.02,-2.17,.43,1.63,-1.88],[-.14,.03,-2.15,.49,1.66,-1.93],[-.1,.02,-2.14,.51,1.67,-1.95],[-.13,.02,-2.15,.49,1.67,-1.94],[-.17,.02,-2.13,.45,1.66,-1.9],[-.21,.03,-2.11,.42,1.64,-1.85],[-.19,.03,-2.1,.41,1.65,-1.81],[-.17,.03,-2.09,.44,1.64,-1.79],[-.1,.04,-2.07,.5,1.66,-1.72],[-.09,.04,-2.06,.54,1.66,-1.68],[-.04,.04,-2.06,.55,1.66,-1.66],[-.04,.06,-2.06,.54,1.66,-1.68],[-.04,.04,-2.06,.52,1.66,-1.7],[-.04,.04,-2.07,.48,1.66,-1.72],[-.1,.04,-2.08,.44,1.65,-1.74],[-.15,.03,-2.09,.39,1.65,-1.8],[-.22,.03,-2.11,.35,1.64,-1.83],[-.26,.02,-2.13,.29,1.65,-1.81],[-.27,.03,-2.15,.27,1.66,-1.8],[-.28,.05,-2.17,.23,1.67,-1.81],[-.29,.05,-2.16,.19,1.65,-1.78],[-.3,.05,-2.03,.14,1.65,-1.71],[-.41,.05,-2.06,.06,1.6,-1.61]]},v:{frames:51,grid:[126,204],win:[790,552,4],src:[2048,1536],vid:[504,816],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.71,.17,-3.92,-.23,1.41,-3.63],[-.69,.14,-3.93,-.19,1.37,-3.61],[-.62,.16,-3.84,-.03,1.44,-3.45],[-.55,.21,-3.71,.08,1.45,-3.1],[-.4,.05,-3.48,.39,1.31,-2.88],[-.38,-0,-3.27,.55,1.01,-2.32],[-.41,0,-2.89,.48,.73,-2.17],[-.24,.04,-3.24,.38,.59,-2.1],[-.23,.03,-3.14,.35,.65,-1.85],[-.23,.04,-2.56,.39,.71,-1.84],[-.24,0,-2.85,.49,.71,-1.79]]},vd:{frames:63,grid:[138,114],win:[814,896,4],src:[2048,1536],vid:[552,456],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.24,-0,-2.74,.49,.71,-1.8],[-.25,0,-2.72,.45,.69,-2.08],[-.29,.03,-2.71,.41,.65,-2.1],[-.3,.04,-2.82,.44,.58,-2.12],[-.35,.02,-2.92,.43,.57,-2.1],[-.37,.03,-3.21,.4,.57,-2.05],[-.37,.02,-3.27,.45,.43,-1.98],[-.36,.02,-3.11,.4,.44,-1.95],[-.32,.01,-3.06,.43,.38,-2.01],[-.28,.01,-3.02,.43,.36,-2.04],[-.28,.01,-3.01,.43,.35,-2.05],[-.29,.01,-3.03,.42,.35,-2.05],[-.29,.01,-3.07,.43,.35,-2.05]]},vx:{frames:138,grid:[126,216],win:[842,494,4],src:[2048,1536],vid:[504,864],f:[978.15,978.4,1019.67,781.96],floor:[.0035,.2403,-1.648],box:[[-.18,.01,-3.25,.62,.58,-1.74],[-.19,0,-3.22,.61,.59,-1.84],[-.19,0,-3.22,.62,.62,-1.89],[-.19,-0,-3.17,.62,.63,-1.89],[-.19,-0,-3.21,.62,.6,-1.87],[-.19,-0,-3.22,.62,.59,-1.86],[-.19,-0,-3.22,.62,.59,-1.85],[-.19,-0,-3.21,.62,.59,-1.84],[-.19,-0,-3.2,.62,.59,-1.87],[-.19,-0,-3.16,.62,.59,-1.9],[-.19,0,-3.11,.61,.61,-2.05],[-.19,0,-3.11,.61,.62,-2.1],[-.24,.02,-2.8,.59,.68,-2.11],[-.27,.03,-2.88,.61,.72,-2.13],[-.27,.02,-2.97,.56,.78,-2.36],[-.25,-0,-3.11,.58,.79,-2.54],[-.23,-.01,-3.13,.47,.86,-2.54],[-.27,-.01,-3.03,.48,.9,-2.47],[-.34,-.01,-3.02,.34,.92,-2.45],[-.19,-.01,-2.97,.34,.95,-2.47],[-.16,-.01,-2.95,.42,.98,-2.5],[-.12,.01,-2.99,.55,1,-2.53],[-.1,.04,-3.07,.61,1.13,-2.52],[-.08,.03,-3.11,.66,1.26,-2.65],[-.07,.06,-3.11,.6,1.39,-2.69],[-.11,.04,-3.11,.46,1.51,-2.66],[-.18,.04,-3.22,.4,1.58,-2.7],[-.26,.06,-3.33,.35,1.59,-2.85]]},sintro:{frames:1437,grid:[104,168],win:[672,368,6],src:[2048,1536],vid:[624,1008],lo:1.5,f:[978.15,978.4,1019.67,781.96],floor:[.0632,.2071,-1.533],box:[[.16,.28,-4.14,.56,1.65,-3.77],[.14,.23,-4.11,.53,1.63,-3.69],[.06,.25,-4.11,.48,1.58,-3.61],[-.04,.25,-3.89,.45,1.59,-3.47],[-.07,.12,-3.85,.47,1.63,-3.27],[-.1,.07,-3.66,.45,1.58,-2.98],[-.12,.06,-3.33,.37,1.59,-2.71],[-.16,.06,-3.04,.32,1.6,-2.47],[-.21,.1,-2.64,.32,1.55,-2.32],[-.18,.09,-2.54,.39,1.59,-2.16],[-.12,.04,-2.48,.42,1.57,-2.02],[-.07,.06,-2.42,.41,1.55,-1.93],[-.07,.05,-2.44,.4,1.56,-1.92],[-.12,.05,-2.47,.38,1.55,-1.99],[-.18,.08,-2.5,.36,1.56,-2.07],[-.18,.07,-2.57,.34,1.57,-2.13],[-.16,.06,-2.69,.37,1.58,-2.18],[-.13,.06,-2.88,.42,1.58,-2.25],[-.13,.08,-2.85,.46,1.59,-2.31],[-.16,.07,-2.93,.46,1.6,-2.37],[-.19,.05,-3.03,.43,1.59,-2.43],[-.2,.04,-3.05,.36,1.6,-2.48],[-.21,.05,-3.02,.3,1.62,-2.52],[-.24,.04,-3.14,.26,1.62,-2.56],[-.25,.04,-3.13,.26,1.62,-2.57],[-.25,.04,-3.11,.26,1.62,-2.57],[-.25,.04,-3.05,.27,1.61,-2.57],[-.24,.04,-3.04,.28,1.61,-2.55],[-.25,.03,-3.11,.28,1.61,-2.56],[-.27,.03,-3.13,.28,1.61,-2.52],[-.33,.04,-3.12,.25,1.63,-2.58],[-.33,.04,-3.2,.22,1.63,-2.66],[-.35,.05,-3.2,.19,1.63,-2.67],[-.34,.05,-3.23,.2,1.64,-2.67],[-.32,.03,-3.24,.25,1.63,-2.65],[-.28,.04,-3.17,.3,1.64,-2.62],[-.23,.05,-3.05,.35,1.64,-2.55],[-.22,.07,-3.03,.37,1.62,-2.48],[-.25,.06,-3.04,.35,1.62,-2.42],[-.33,.04,-3.03,.28,1.65,-2.41],[-.34,.07,-2.84,.23,1.65,-2.38],[-.35,.06,-2.95,.21,1.63,-2.34],[-.32,.05,-2.95,.21,1.6,-2.27],[-.26,.05,-2.94,.21,1.52,-2.2],[-.26,.06,-2.87,.24,1.49,-2.2],[-.28,.05,-2.9,.28,1.54,-2.24],[-.25,.06,-2.95,.33,1.59,-2.31],[-.23,.05,-2.94,.4,1.62,-2.38],[-.21,.05,-2.99,.45,1.62,-2.44],[-.2,.05,-2.99,.47,1.62,-2.48],[-.18,.05,-3.1,.46,1.62,-2.52],[-.17,.06,-3.1,.42,1.64,-2.56],[-.19,.04,-3.15,.38,1.64,-2.6],[-.24,.04,-3.18,.33,1.65,-2.64],[-.29,.03,-3.15,.28,1.65,-2.68],[-.32,.04,-3.23,.24,1.66,-2.7],[-.35,.04,-3.22,.22,1.66,-2.7],[-.34,.05,-3.22,.2,1.65,-2.71],[-.33,.05,-3.27,.2,1.66,-2.72],[-.33,.03,-3.26,.23,1.65,-2.7],[-.31,.05,-3.12,.26,1.65,-2.68],[-.26,.03,-3.2,.3,1.64,-2.65],[-.19,.04,-3.19,.35,1.63,-2.61],[-.13,.04,-3.15,.43,1.63,-2.56],[-.07,.04,-3.11,.5,1.64,-2.53],[-.06,.05,-3.04,.53,1.64,-2.49],[-.06,.04,-3.06,.52,1.63,-2.46],[-.11,.03,-3.11,.46,1.64,-2.45],[-.13,.04,-3.09,.41,1.64,-2.46],[-.17,.04,-3.06,.38,1.63,-2.49],[-.19,.07,-3,.36,1.65,-2.43],[-.18,.03,-3.03,.38,1.64,-2.41],[-.15,.05,-2.93,.41,1.63,-2.37],[-.12,.05,-2.98,.46,1.63,-2.31],[-.06,.04,-2.92,.49,1.62,-2.24],[-.03,.03,-2.89,.51,1.62,-2.2],[0,.04,-2.88,.5,1.63,-2.18],[0,.05,-2.77,.51,1.62,-2.19],[-.02,.05,-2.82,.5,1.62,-2.21],[-.05,.04,-2.88,.45,1.63,-2.24],[-.1,.04,-2.94,.42,1.64,-2.3],[-.17,.04,-2.88,.4,1.65,-2.34],[-.17,.03,-2.98,.38,1.64,-2.37],[-.18,.04,-2.9,.38,1.63,-2.4],[-.15,.04,-2.86,.38,1.65,-2.4],[-.14,.04,-2.92,.36,1.65,-2.38],[-.16,.04,-2.95,.35,1.62,-2.31],[-.15,.05,-2.92,.34,1.61,-2.34],[-.13,.06,-2.86,.34,1.61,-2.32],[-.1,.05,-2.84,.36,1.6,-2.28],[-.04,.03,-2.98,.39,1.62,-2.22],[-0,.05,-2.82,.41,1.66,-2.17],[.02,.02,-2.94,.44,1.68,-2.13],[.03,.04,-2.85,.48,1.62,-2.09],[.05,.04,-2.81,.49,1.53,-2],[.04,.03,-2.9,.48,1.52,-2.04],[.01,.03,-2.91,.48,1.54,-2.13],[-.02,.04,-2.75,.43,1.59,-2.18],[-.06,.04,-2.75,.39,1.63,-2.23],[-.1,.06,-2.73,.37,1.63,-2.26],[-.11,.06,-2.69,.36,1.64,-2.27],[-.09,.05,-2.69,.39,1.64,-2.26],[-.06,.04,-2.75,.42,1.64,-2.25],[-.02,.04,-2.8,.44,1.65,-2.23],[-0,.04,-2.72,.47,1.65,-2.23],[.04,.05,-2.72,.49,1.64,-2.21],[.06,.03,-2.81,.49,1.65,-2.2],[.06,.03,-2.77,.49,1.65,-2.2],[.06,.03,-2.78,.5,1.65,-2.2],[.07,.02,-2.86,.5,1.65,-2.2],[.07,.03,-2.85,.5,1.67,-2.19],[.07,.03,-2.83,.5,1.68,-2.18],[.04,.03,-2.79,.5,1.67,-2.19],[.03,.03,-2.8,.5,1.66,-2.19],[.03,.03,-2.78,.5,1.65,-2.19],[.02,.03,-2.77,.5,1.65,-2.19],[-.02,.04,-2.73,.46,1.65,-2.21],[-.13,.03,-2.84,.42,1.66,-2.24],[-.15,.05,-2.73,.38,1.67,-2.27],[-.16,.04,-2.84,.34,1.65,-2.3],[-.17,.06,-2.75,.32,1.65,-2.31],[-.17,.04,-2.78,.32,1.64,-2.32],[-.18,.04,-2.83,.32,1.64,-2.33],[-.18,.04,-2.8,.32,1.63,-2.34],[-.18,.04,-2.84,.32,1.63,-2.34],[-.17,.04,-2.85,.32,1.63,-2.34],[-.19,.05,-2.84,.32,1.62,-2.34],[-.2,.04,-2.89,.32,1.63,-2.35],[-.19,.04,-2.85,.32,1.63,-2.35],[-.2,.04,-2.79,.32,1.63,-2.35],[-.2,.05,-2.78,.32,1.63,-2.35],[-.19,.04,-2.79,.32,1.63,-2.35],[-.19,.04,-2.87,.32,1.63,-2.35],[-.19,.04,-2.79,.32,1.63,-2.35],[-.18,.04,-2.85,.32,1.63,-2.35],[-.18,.04,-2.8,.32,1.63,-2.35],[-.18,.04,-2.78,.32,1.63,-2.35],[-.19,.05,-2.77,.32,1.63,-2.35],[-.19,.04,-2.81,.32,1.63,-2.35],[-.18,.04,-2.79,.33,1.63,-2.35],[-.18,.04,-2.78,.33,1.63,-2.34],[-.17,.05,-2.77,.33,1.64,-2.34],[-.17,.04,-2.85,.33,1.64,-2.29],[-.17,.05,-2.78,.32,1.64,-2.19],[-.17,.05,-2.76,.32,1.64,-2.24],[-.16,.05,-2.68,.33,1.64,-2.27],[-.16,.05,-2.78,.4,1.64,-2.36],[-.17,.03,-2.88,.41,1.64,-2.37],[-.19,.04,-2.82,.38,1.64,-2.37],[-.18,.05,-2.8,.41,1.64,-2.37],[-.18,.05,-2.78,.43,1.64,-2.32],[-.15,.05,-2.79,.43,1.64,-2.28],[-.12,.05,-2.81,.45,1.64,-2.22],[-.1,.06,-2.73,.48,1.63,-2.15],[-.09,.05,-2.84,.47,1.6,-2.17],[-.09,.05,-2.76,.39,1.55,-2.14],[-.1,.05,-2.68,.38,1.56,-2.19],[-.09,.06,-2.62,.39,1.62,-2.19],[-.1,.06,-2.68,.4,1.64,-2.25],[-.11,.05,-2.8,.42,1.65,-2.29],[-.13,.04,-2.86,.42,1.65,-2.34],[-.13,.04,-2.85,.41,1.64,-2.35],[-.13,.04,-2.85,.41,1.63,-2.34],[-.12,.05,-2.8,.42,1.63,-2.32],[-.09,.06,-2.78,.44,1.63,-2.3],[-.05,.05,-2.79,.46,1.63,-2.26],[-.03,.05,-2.79,.48,1.63,-2.25],[-.02,.04,-2.79,.49,1.63,-2.22],[-0,.04,-2.77,.49,1.63,-2.16],[-.01,.03,-2.88,.48,1.61,-2.02],[-.02,.04,-2.78,.47,1.62,-1.99],[-.06,.06,-2.7,.41,1.67,-1.96],[-.05,.05,-2.79,.35,1.74,-2.05],[-.07,.05,-2.76,.3,1.79,-2.08],[-.1,.05,-2.77,.29,1.76,-2.09],[-.43,.01,-3.33,.29,1.52,-2.19],[-.31,.02,-2.78,.32,1.49,-2.17],[-.3,.02,-2.7,.36,1.55,-2.17],[-.33,.02,-2.67,.38,1.61,-2.16],[-.31,.02,-2.9,.42,1.63,-2.17],[-.31,.02,-2.73,.47,1.66,-2.17],[-.31,.02,-2.69,.46,1.67,-2.17],[-.31,.02,-2.63,.44,1.67,-2.17],[-.31,.03,-2.63,.38,1.66,-2.17],[-.31,.03,-2.6,.34,1.64,-2.17],[-.31,.02,-2.59,.35,1.64,-2.17],[-.31,.02,-2.61,.37,1.64,-2.16],[-.31,.02,-2.7,.38,1.64,-2.14],[-.31,.02,-2.68,.39,1.63,-2.14],[-.31,.02,-2.75,.39,1.64,-2.15],[-.31,.02,-2.72,.37,1.65,-2.17],[-.31,.02,-2.78,.36,1.65,-2.17],[-.32,.02,-2.76,.32,1.65,-2.16],[-.34,.03,-2.8,.28,1.65,-2.17],[-.35,.03,-2.85,.27,1.66,-2.17],[-.35,.02,-2.87,.28,1.65,-2.17],[-.35,.02,-2.88,.29,1.64,-2.16],[-.34,.02,-2.77,.31,1.64,-2.17],[-.33,.02,-2.82,.33,1.65,-2.17],[-.32,.02,-2.7,.34,1.65,-2.17],[-.31,.02,-2.81,.35,1.66,-2.17],[-.31,.02,-2.79,.35,1.66,-2.17],[-.32,.02,-2.83,.34,1.65,-2.17],[-.32,.02,-2.8,.33,1.65,-2.16],[-.32,.02,-2.76,.31,1.65,-2.17],[-.32,.02,-2.82,.3,1.65,-2.17],[-.32,.02,-2.85,.3,1.66,-2.17],[-.32,.02,-2.87,.31,1.66,-2.17],[-.32,.03,-2.85,.29,1.66,-2.17],[-.32,.03,-2.77,.28,1.67,-2.16],[-.32,.02,-2.8,.31,1.67,-2.16],[-.32,.02,-2.87,.35,1.68,-2.16],[-.33,.02,-2.86,.38,1.67,-2.16],[-.33,.02,-2.9,.39,1.67,-2.16],[-.33,.01,-2.92,.38,1.67,-2.16],[-.33,.01,-2.99,.36,1.67,-2.16],[-.33,.01,-2.99,.34,1.66,-2.16],[-.33,.01,-2.95,.33,1.64,-2.16],[-.33,.01,-3.02,.35,1.64,-2.16],[-.33,.01,-2.98,.35,1.64,-2.16],[-.33,.01,-3.01,.38,1.63,-2.16],[-.32,.01,-2.97,.43,1.63,-2.16],[-.32,.02,-2.9,.47,1.64,-2.17],[-.32,.02,-2.74,.48,1.66,-2.17],[-.31,.02,-2.76,.48,1.67,-2.17],[-.31,.02,-2.79,.48,1.67,-2.17],[-.31,.02,-2.85,.47,1.66,-2.17],[-.31,.02,-2.64,.46,1.64,-2.17],[-.31,.02,-2.75,.42,1.65,-2.17],[-.31,.02,-2.8,.38,1.66,-2.17],[-.32,.02,-2.86,.38,1.66,-2.17],[-.32,.01,-2.89,.37,1.66,-2.17],[-.32,.02,-2.75,.35,1.66,-2.16],[-.32,.02,-2.77,.3,1.65,-2.14],[-.33,.02,-2.79,.28,1.65,-2.12],[-.33,.02,-2.75,.29,1.65,-2.11],[-.32,.02,-2.69,.33,1.65,-2.09],[-.32,.02,-2.77,.38,1.65,-2.16],[-.31,.02,-2.82,.44,1.65,-2.17],[-.32,.02,-2.66,.47,1.65,-2.17],[-.32,.02,-2.72,.48,1.63,-2.16],[-.32,.02,-2.75,.48,1.6,-2.16],[-.32,.01,-2.95,.44,1.58,-2.16],[-.32,.01,-2.95,.39,1.59,-2.16],[-.33,.01,-2.99,.4,1.58,-2.16],[-.33,.01,-2.98,.41,1.59,-2.16],[-.33,.01,-2.98,.41,1.6,-2.16],[-.33,.01,-2.92,.39,1.6,-2.16],[-.33,.01,-2.92,.38,1.62,-2.16],[-.33,.01,-2.98,.39,1.62,-2.16],[-.33,.01,-2.98,.4,1.61,-2.16],[-.33,.01,-3,.4,1.62,-2.16],[-.33,.01,-2.98,.39,1.62,-2.16],[-.33,.01,-2.98,.39,1.62,-2.16],[-.33,.01,-3.02,.4,1.62,-2.16],[-.33,.01,-3.02,.41,1.61,-2.16],[-.33,.01,-2.99,.42,1.61,-2.16],[-.33,.01,-3,.41,1.61,-2.16],[-.33,.01,-2.99,.4,1.62,-2.16],[-.33,.01,-2.94,.39,1.62,-2.16],[-.33,.01,-2.97,.39,1.63,-2.16],[-.33,.01,-3.01,.39,1.63,-2.16],[-.33,.01,-2.98,.39,1.62,-2.16],[-.33,.01,-2.99,.39,1.63,-2.16],[-.33,.01,-2.98,.39,1.63,-2.16],[-.33,.01,-2.99,.39,1.63,-2.16],[-.33,.01,-2.82,.41,1.6,-2.16],[-.34,.01,-2.91,.4,1.54,-2.16],[-.34,.01,-2.99,.37,1.58,-2.16],[-.34,.02,-2.99,.36,1.59,-2.16],[-.34,.02,-3.01,.39,1.58,-2.16],[-.34,.01,-2.91,.42,1.58,-2.16],[-.34,.02,-2.99,.48,1.59,-2.16],[-.34,.02,-2.96,.51,1.58,-2.16],[-.34,.02,-3.04,.49,1.56,-2.16],[-.34,.01,-3.08,.44,1.53,-2.15],[-.34,.01,-3.09,.42,1.54,-2.15],[-.34,.01,-3.12,.42,1.54,-2.15],[-.34,.01,-3.09,.43,1.55,-2.15],[-.34,.01,-3.08,.43,1.56,-2.15],[-.34,.01,-3.04,.44,1.56,-2.16],[-.34,.01,-3.05,.45,1.56,-2.16],[-.34,.01,-3.05,.44,1.56,-2.16],[-.34,.01,-3.04,.43,1.56,-2.16],[-.34,.02,-3.07,.42,1.56,-2.16],[-.34,.01,-3.06,.42,1.55,-2.16],[-.34,.01,-3.08,.42,1.55,-2.16],[-.34,.01,-3.08,.41,1.55,-2.16]]},sdraw:{frames:411,grid:[104,168],win:[672,368,6],src:[2048,1536],vid:[624,1008],lo:1.5,f:[978.15,978.4,1019.67,781.96],floor:[.0632,.2071,-1.533],box:[[-.34,.01,-3.09,.41,1.55,-2.16],[-.34,.01,-3.08,.41,1.55,-2.16],[-.34,.01,-3.06,.41,1.55,-2.16],[-.34,.01,-3.05,.41,1.55,-2.16],[-.34,.01,-3.08,.42,1.56,-2.16],[-.34,.01,-3.08,.42,1.55,-2.16],[-.34,.01,-3.05,.42,1.55,-2.16],[-.34,.01,-3.06,.42,1.55,-2.16],[-.34,.01,-3.07,.42,1.55,-2.16],[-.34,.01,-3.05,.42,1.55,-2.16],[-.34,.01,-3.08,.42,1.56,-2.16],[-.34,.01,-3.06,.41,1.56,-2.15],[-.34,.01,-3.07,.39,1.56,-2.16],[-.34,.01,-3.08,.36,1.56,-2.16],[-.35,.01,-3.11,.33,1.56,-2.13],[-.35,0,-3.16,.34,1.54,-2.13],[-.35,.01,-3.11,.33,1.54,-2.13],[-.35,-0,-3.17,.34,1.55,-2.14],[-.35,0,-3.19,.33,1.55,-2.15],[-.35,.01,-3.17,.34,1.56,-2.15],[-.35,0,-3.17,.34,1.56,-2.15],[-.35,.01,-3.17,.34,1.56,-2.14],[-.35,0,-3.17,.34,1.57,-2.14],[-.35,.01,-3.16,.34,1.57,-2.15],[-.35,.01,-3.17,.34,1.57,-2.15],[-.35,.01,-3.13,.34,1.57,-2.15],[-.34,0,-3.11,.35,1.57,-2.16],[-.34,.01,-3.08,.35,1.57,-2.16],[-.34,0,-3.12,.35,1.57,-2.16],[-.34,.01,-3.04,.36,1.57,-2.16],[-.34,.02,-2.97,.4,1.56,-2.16],[-.33,.02,-2.98,.48,1.59,-2.16],[-.33,.02,-2.98,.53,1.61,-2.16],[-.33,.02,-2.95,.52,1.62,-2.16],[-.32,.02,-2.98,.5,1.62,-2.17],[-.32,.01,-3.01,.44,1.62,-2.17],[-.32,.02,-3,.39,1.62,-2.16],[-.32,.02,-2.96,.35,1.62,-2.16],[-.33,.02,-2.91,.34,1.62,-2.16],[-.32,.02,-2.97,.34,1.62,-2.16],[-.32,.02,-2.92,.35,1.62,-2.17],[-.32,.02,-2.98,.35,1.62,-2.17],[-.33,.02,-2.93,.36,1.62,-2.16],[-.33,.02,-3,.37,1.62,-2.16],[-.33,.02,-2.98,.37,1.6,-2.16],[-.33,.02,-2.99,.37,1.59,-2.16],[-.33,.01,-3.01,.37,1.58,-2.16],[-.33,.02,-3.01,.38,1.58,-2.16],[-.33,.01,-3.08,.39,1.58,-2.16],[-.33,.02,-3.04,.41,1.58,-2.16],[-.33,.02,-3.07,.44,1.59,-2.16],[-.33,.01,-3.13,.47,1.6,-2.16],[-.33,.01,-3.02,.5,1.59,-2.16],[-.33,0,-3.13,.51,1.58,-2.16],[-.33,.01,-3.06,.52,1.58,-2.16],[-.33,.01,-3.03,.5,1.56,-2.16],[-.33,.01,-2.99,.46,1.51,-2.16],[-.33,.02,-2.88,.41,1.39,-2.13],[-.34,.01,-2.81,.38,1.24,-2.09],[-.35,.01,-2.8,.36,1.14,-2.06],[-.36,.01,-2.8,.36,1.09,-2.05],[-.34,.01,-2.79,.36,1.09,-2.05],[-.21,.04,-2.81,.36,1.15,-2.05],[-.17,.06,-2.81,.38,1.24,-2.06],[-.16,.03,-3,.39,1.36,-2.1],[-.12,.03,-2.98,.4,1.47,-2.15],[-.09,.03,-3.01,.41,1.55,-2.21],[-.08,.03,-3.07,.41,1.59,-2.26],[-.07,.03,-3.01,.43,1.6,-2.29],[-.05,.03,-3.04,.47,1.6,-2.28],[-.02,.06,-2.98,.51,1.58,-2.26],[.01,.05,-2.96,.52,1.59,-2.29],[.01,.03,-3.03,.49,1.61,-2.36],[-.03,.02,-3.05,.44,1.61,-2.44],[-.07,.02,-3.05,.39,1.62,-2.52],[-.1,.02,-3.07,.37,1.63,-2.56],[-.1,.02,-3.13,.36,1.63,-2.58],[-.1,.01,-3.16,.37,1.63,-2.59],[-.09,.02,-3.09,.37,1.63,-2.58],[-.08,.02,-3.11,.38,1.63,-2.57],[-.07,.01,-3.12,.38,1.63,-2.56],[-.07,.01,-3.1,.39,1.63,-2.56],[-.07,.01,-3.15,.39,1.63,-2.56]]},sshot:{frames:402,grid:[104,168],win:[672,368,6],src:[2048,1536],vid:[624,1008],lo:1.5,f:[978.15,978.4,1019.67,781.96],floor:[.0632,.2071,-1.533],box:[[-.18,.03,-3.07,.36,1.59,-1.93],[-.16,.06,-2.85,.37,1.52,-2.23],[-.12,.06,-2.71,.37,1.39,-2.26],[-.22,.03,-3.07,.35,1.15,-2.13],[-.32,.01,-3.14,.29,.81,-2.11],[-.35,-.02,-3.34,.29,.58,-2.07],[-.4,-.05,-3.46,.27,.94,-2.15],[-.42,-.03,-3.46,.26,.96,-2.17],[-.42,-.03,-3.35,.26,.71,-2.16],[-.4,-.02,-3.42,.27,.45,-2.16],[-.41,-.03,-3.48,.27,.42,-2.16],[-.41,-.02,-3.45,.33,.43,-2.16],[-.4,-.04,-3.41,.39,.45,-2.15],[-.37,-.03,-3.38,.41,.49,-2.14],[-.35,-.04,-3.35,.41,.53,-2.11],[-.31,-.03,-3.33,.41,.55,-2.09],[-.31,-.01,-3.32,.4,.57,-2.07],[-.34,-.03,-3.31,.4,.58,-2.09],[-.35,-.02,-3.31,.4,.57,-2.1],[-.34,-.02,-3.32,.4,.56,-2.1],[-.34,-.03,-3.33,.41,.54,-2.1],[-.34,-.03,-3.35,.4,.53,-2.1],[-.34,-.02,-3.37,.41,.5,-2.1],[-.34,-.02,-3.4,.4,.47,-2.1],[-.36,-.03,-3.44,.41,.41,-2.09],[-.41,-.02,-3.54,.41,.34,-2.12],[-.4,-.03,-3.45,.41,.33,-2.14],[-.4,-.02,-3.44,.41,.32,-2.14],[-.4,-.03,-3.52,.42,.32,-2.13],[-.4,-.04,-3.51,.42,.32,-2.14],[-.39,-.03,-3.49,.42,.32,-2.14],[-.39,-.04,-3.56,.42,.32,-2.14],[-.4,-.05,-3.47,.42,.3,-2.13],[-.4,-.05,-3.47,.42,.29,-2.13],[-.4,-.04,-3.48,.42,.29,-2.14],[-.4,-.04,-3.59,.42,.29,-2.14],[-.4,-.04,-3.59,.42,.31,-2.14],[-.4,-.03,-3.6,.42,.31,-2.14],[-.4,-.04,-3.58,.43,.31,-2.14],[-.4,-.03,-3.58,.42,.31,-2.14],[-.4,-.02,-3.59,.42,.31,-2.14],[-.4,-.04,-3.58,.42,.31,-2.14],[-.4,-.04,-3.57,.42,.31,-2.14],[-.4,-.05,-3.6,.42,.3,-2.14],[-.39,-.04,-3.59,.42,.29,-2.13],[-.4,-.04,-3.44,.42,.28,-2.14],[-.4,-.04,-3.43,.42,.28,-2.14],[-.4,-.05,-3.44,.42,.27,-2.14],[-.4,-.04,-3.43,.42,.27,-2.14],[-.4,-.04,-3.43,.42,.28,-2.14],[-.4,-.05,-3.43,.42,.28,-2.14],[-.4,-.05,-3.43,.44,.27,-2.14],[-.4,-.03,-3.43,.47,.27,-2.15],[-.4,-.03,-3.44,.49,.26,-2.15],[-.39,-.05,-3.45,.51,.26,-2.15],[-.39,-.03,-3.44,.5,.26,-2.15],[-.39,-.02,-3.45,.49,.26,-2.15],[-.38,-.03,-3.59,.48,.28,-2.15],[-.36,-.03,-3.6,.47,.32,-2.15],[-.3,-.05,-3.53,.47,.41,-2.14],[-.26,-.07,-3.46,.46,.46,-2.09],[-.23,-.04,-3.41,.47,.48,-2.08],[-.27,-.02,-3.38,.53,.51,-2.08],[-.27,-.05,-3.39,.57,.47,-2.08],[-.3,-.03,-3.47,.57,.4,-2.06],[-.33,-.05,-3.54,.56,.36,-2.09],[-.24,-.05,-3.57,.54,.36,-2.1],[-.15,-.03,-3.54,.51,.39,-2.1],[-.12,-.03,-3.5,.51,.41,-2.1],[-.11,-.03,-3.5,.51,.4,-2.1],[-.1,-.02,-3.49,.51,.41,-2.1],[-.09,-.05,-3.47,.52,.42,-2.09],[-.09,-.04,-3.48,.51,.42,-2.09],[-.1,-.02,-3.48,.5,.42,-2.1],[-.16,-.04,-3.54,.5,.32,-2.08],[-.32,-.04,-3.42,.5,.28,-2.1],[-.35,-.04,-3.48,.5,.26,-2.1],[-.35,-.03,-3.45,.5,.26,-2.09],[-.36,-.04,-3.53,.51,.24,-2.08],[-.36,-.04,-3.51,.51,.23,-2.08],[-.35,-.04,-3.46,.51,.24,-2.08]]}};var vr={mhello:{who:"mad",clip:"mhello",early:[0,18.08,"mmad","msad"],next:[17.95,"mdraw"],back:["mhello",13.4]},mdraw:{who:"mad",clip:"mdraw",early:[0,7.97,"mmad","msad"],hit:[7.97,10,"mdies"],die:10},mdies:{who:"mad",clip:"mdies",hit:[.6,20.95,"mfast"],next:[20.95,"sintro"],down:1},mfast:{who:"mad",clip:"mfast",next:[3,"sintro"],down:1},mmad:{who:"mad",clip:"mmad",sign:"CHEAT!",hit:[.6,10.62,"mfast"],next:[10.62,"sintro"],down:1},msad:{who:"mad",clip:"msad",sign:"MISSED!",hit:[.4,3.43,"mmad"],die:3.43},sintro:{who:"sheriff",clip:"sintro",door:"sheriff",early:[0,46.1,"sshot","sdraw"],next:[46.1,"sdraw"],back:["sintro",42.8]},sdraw:{who:"sheriff",clip:"sdraw",hit:[.5,2.783,"sshot"],die:2.783},sshot:{who:"sheriff",clip:"sshot",next:[12.9,"ambush1"],down:1},c1:{who:"c1",clip:"c1",hit:[0,6,"c1d"],die:6,then:[6,"c1x"],say:[[0,"creak"],[1.05,"overhere"],[6.8,"gothim"]]},c1d:{who:"c1",clip:"c1d",say:[[.3,"nevermind"]],next:[7.03,"b1"],gone:1},c2:{who:"c2",clip:"c2",door:"c2",hit:[0,6,"c2d"],die:6,hold:[2.92,6],say:[[0,"creak"],[.4,"overhere"],[7.23,"gothim"]]},c2d:{who:"c2",clip:"c2d",next:[4.03,"b2"],down:1},b1:{who:"b1",clip:"b1",door:"b1",hit:[0,5.02,"b1d"],die:5.02,hold:[1.83,5.02],say:[[0,"creak"],[.2,"overhere"]]},b1d:{who:"b1",clip:"b1d",next:[4.57,"j"],down:1},b2:{who:"b2",clip:"b2",door:"b2",hit:[0,5.52,"b2d"],die:5.52,hold:[2.4,5.52],say:[[0,"creak"]]},b2d:{who:"b2",clip:"b2d",next:[4.53,"j"],down:1},j:{who:"j",clip:"j",door:"j",hit:[0,6.02,"jd"],die:6.02,hold:[2.98,6.02],say:[[0,"creak"],[.4,"aintlookin"],[6.6,"igothim"]]},jd:{who:"j",clip:"jd",next:[4.17,"ambush4"],down:1},l1:{who:"l1",clip:"l1a",hit:[0,6,"l1d"],die:6,then:[6,"l1"],say:[[.72,"gonow"],[6.8,"gothim"]]},l1d:{who:"l1",clip:"l1d",say:[[.3,"nevermind"]],next:[7.03,"v"],down:1},l2:{who:"l2",clip:"l2a",door:"l2",hit:[0,6,"l2d"],die:6,then:[6,"l2"],say:[[0,"creak"],[1.05,"overhere"],[6.8,"gothim"]]},l2d:{who:"l2",clip:"l2d",say:[[.3,"nevermind"]],next:[7.03,"v"],down:1},v:{who:"v",clip:"v",door:"v",hit:[0,8.48,"vd"],die:8.48,then:[8.48,"vx"],say:[[0,"creak"],[.05,"gonow"],[9.32,"gothim"]]},vd:{who:"v",clip:"vd",next:[3.05,"bad"],down:1},dcheat:{who:"bad",clip:"dcheat",door:"bad",next:[56.2,"ddraw"],back:["ddraw",0]},dcalm:{who:"bad",clip:"dcalm",door:"bad",next:[6.3,"dclean"],back:["ddraw",0]},dclean:{who:"bad",clip:"dclean",next:[27.9,"ddraw"],back:["ddraw",0]},ddraw:{who:"bad",clip:"ddraw",early:[0,12.62,"dgood","dshoot"],hit:[12.62,13.94,"dgood"],die:13.94,back:["ddraw",0]},dgood:{who:"bad",clip:"dgood",next:[18.5,"end"],down:1},dshoot:{who:"bad",clip:"dshoot",sign:"MISSED!",hit:[.4,3.43,"dgood"],die:3.43}},tl=[["mhello","mdraw","mmad","msad","mdies","mfast"],["sintro","sdraw","sshot"],["c1","c1x","c1d","c2","c2d"],["b1","b1d","b2","b2d"],["j","jd"],["l1a","l1","l1d","l2a","l2","l2d"],["v","vx","vd"],["dcheat","dcalm","dclean","ddraw","dgood","dshoot"]],yr={mad:[5,4],sheriff:[5.4,-5],c1:[7.9,-129],c2:[4.4,-109.3],b1:[7.9,-146.8],b2:[7.7,153],j:[2.2,145],l1:[9.4,-36.3],l2:[5.6,-56.2],v:[5.8,37],bad:[5.4,53]},el={mhello:[[.4,2,"Hey there, Ranger!"],[2.8,5.6,"I hear you come to town looking for Mad Dog McGee."],[6.3,8.2,"Well\u2026"],[9,10.9,"My name\u2019s Mad Dog McGee."],[11.6,13.1,"And your name is dead!"],[13.6,17.4,"Now snag that smoke wagon and let\u2019s dance, hombre!"]],mdraw:[[12.2,14.8,"Too fast for you, hombre."],[16.7,17.6,"Maybe next time."]],mdies:[[1.3,2,"Damn it!"],[4.4,6.3,"No good, dirty, rotten\u2026"],[9.7,11.6,"You may have beat me, Ranger, but\u2026"],[12.4,19.8,"Now you\u2019re gonna have to deal with my kin. And they\u2019re gonna tear you limb from limb."]],mmad:[[2.1,4.4,"You damn dirty cheat!"],[5.3,7.3,"I\u2019ll see you in hell."]],msad:[[2,3.3,"You damn cheat!"],[5.3,8.2,"I thought you rangers were supposed to be honorable."]],dcalm:[[.1,1.2,"Ranger?"],[4.9,6.3,"I\u2019m calling you out, boy."]],dclean:[[.1,6.2,"Name\u2019s Big Dog McGee. You just killed my little brother."],[7.8,9,"And\u2026"],[9.5,11.8,"about a dozen of my kin."],[12.7,14,"But you know what?"],[15.1,16.1,"They was dirt."],[16.9,18.2,"They was worse than dirt."],[18.6,20.9,"They was dogs!"],[21.4,22.2,"But you?"],[22.7,25,"You put them down good."],[25.5,27.9,"You put \u2019em down fair."]],dcheat:[[7.6,9.5,"I\u2019m calling you out, Ranger!"],[12,13.6,"Name\u2019s Big Dog."],[15.1,18.5,"You just killed my little brother."],[19,20,"But you know what?"],[21.1,22,"He was dirt."],[22.4,26,"He was worse than dirt. He was a dog."],[26.5,27.5,"But you\u2026"],[29.2,30.3,"You\u2019re a cheat."],[30.7,36,"You shot him dead like a dog before he even drew on you."],[37,41.2,"That boy wasn\u2019t right in the head, but he was right about one thing!"],[41.9,43.7,"All lawmen is bastards!"],[44.8,47.6,"And I\u2019m gonna put you in the ground, you bastard."],[48.4,53,"Now you best get ready to die, and don\u2019t you dare think about cheating!"],[53.4,56.2,"Or I swear I\u2019ll put a bullet in your brain faster than you can blink."]],ddraw:[[.4,1.6,"Get ready to draw."],[19.2,20.3,"Sorry, Ranger."],[21.1,24.3,"Can\u2019t say it ever feels good to put down a dog, but\u2026"],[25.3,28.4,"But you, one bad dog."]],dgood:[[.3,2.2,"Oh, damn it!"],[5.3,7,"Whoo! You got me, Ranger."],[12.8,16.3,"You\u2019re pretty good."]],dshoot:[[6.6,8.1,"Too fast for you, Ranger!"],[10.1,13.2,"Can\u2019t say it ever feels good to put down a dog, but\u2026"],[13.7,15.2,"He\u2019s one bad dog."]],sintro:[[0,3.4,"Holy hellfire! Ranger!"],[5.7,9,"You just shot my dog McGee!"],[11.2,14.4,"You know, 20 men tried to take him."],[15.1,17.4,"And 20 men made the slip."],[18.3,20.4,"But not you, Ranger!"],[22.4,26.6,"That boy was vicious. He was a killer."],[27.6,32.2,"But god damn it, he was my kin, and he was only 24."],[34,36,"Now I\u2019m sorry, Ranger."],[36.8,40.1,"But my auntie\u2019d never forgive me if I let you walk out this town"],[40.1,42.3,"without answering for what you just done."],[43.4,46.1,"Now get ready to draw."]],sdraw:[[5.3,7.4,"I\u2019m sorry, Ranger."],[8.4,12,"God forgive me for what I\u2019ve done."]],sshot:[[5,7,"Oh, he got me."],[8.3,11,"But you ain\u2019t got us!"],[11,13.4,"Get him, boys!"]],overhere:"Over here, Ranger!",gothim:"Hoo-wee! Looks like I got him!",nevermind:"Oh damn, never mind!",gonow:"Go now, quick, while he ain\u2019t lookin\u2019!",aintlookin:"He ain\u2019t lookin\u2019!",igothim:"Woo-hoo! I got him!"};var _e=n=>document.querySelector(n),Fn=new ar,jt=new Ve(60,1,.05,300),We=new Bt,oa=1.6;We.add(jt);Fn.add(We);jt.position.y=oa;jt.rotation.order="YXZ";var ye=new or({antialias:!0});ye.setPixelRatio(Math.min(devicePixelRatio,2));ye.shadowMap.enabled=!0;ye.shadowMap.type=V0;ye.xr.enabled=!0;ye.autoClear=!1;document.body.prepend(ye.domElement);navigator.xr?.isSessionSupported("immersive-vr").then(n=>{if(!n)return;let t=Ls.createButton(ye);document.body.append(t),setTimeout(()=>{t.style.right="auto",t.style.left="16px"},200)}).catch(()=>{});var{solids:F2,doors:B2,sun:nl}=Dh(Fn),dl=matchMedia("(pointer: coarse)").matches,Er=matchMedia("(prefers-reduced-motion: reduce)").matches,Mi=()=>ye.xr.isPresenting,Rr=(n,t,e)=>Mi()?e:dl?t:n,Hh=()=>Rr("Empty. Press R to reload","Empty. Tap reload","Empty. Squeeze the grip to reload"),Cr=[],Ce={},fl="media/maddog/",kh={sintro:"sheriff-intro",sdraw:"sheriff-draw",sshot:"sheriff-shot"},te,aa=!1,Xh=n=>{!te||n.wire||(n.wire=te.createPanner(),Object.assign(n.wire,{panningModel:"HRTF",refDistance:4,rolloffFactor:.6}),te.createMediaElementSource(n).connect(n.wire).connect(te.destination))},qh=()=>{let n=document.createElement("video");return n.playsInline=!0,n.preload="auto",te&&Xh(n),n};for(let n=0;n<9;n++)Cr.push(qh());var Os={};for(let[n,t]of Object.entries(vr))for(let e of[t.clip,t.then?.[1]])e&&(Os[e]=t.who);var ti=n=>n*Math.PI/180;function Qo(n){if(Ce[n])return Ce[n].ready;let t=Zo[n],[e,i,s,r]=t.f,[o,a]=t.src,[l,c,h]=t.floor,u=kh[n]?"media/"+kh[n]:fl+n,d=new Go({...t,video:u+".mp4",depth:u+".bin",muted:!aa,lo:t.lo??1,step:.003,cut:.5,cam:[[e/o,0,-s/o,0],[0,i/a,r/a-1,0],[0,0,-1,0]],shift:[0,-h,0],floor:[-l,1,c]},Cr.pop()||qh()),[f,_]=yr[Os[n]],g=ti(_),m=new Bt;return m.position.set(Math.sin(g)*f,0,-Math.cos(g)*f),m.rotation.y=-g,m.add(d),Fn.add(m),d.home=m,Ce[n]=d,d.video.load(),d.ready=d.load().then(()=>d.ok=!0).catch(p=>{console.error("clip",n,p),d.failed=!0}),d.ready}var pl=n=>{let t=Ce[n];if(!t)return;let e=t.dispose();e&&(e.muted=!0,Cr.push(e)),t.home.removeFromParent(),delete Ce[n]},Re={},Fs=[],ml=n=>tl.findIndex(t=>t.includes(n)),wr=n=>(tl[n]||[]).filter(t=>n===2?t.startsWith(Re.first):n===3?t.startsWith(Re.second):n===5?t.startsWith(Re.fourth):n===7?Re.cheat?t!=="dcalm"&&t!=="dclean":t!=="dcheat":!0);function Yh(n){for(let t of Object.keys(Ce)){let e=ml(t);(e<n||e>n+1)&&!Fs.includes(t)&&t!==$.clip&&pl(t)}for(let t of wr(n))Qo(t);Promise.all(wr(n).map(t=>Ce[t]?.ready)).then(()=>{if($.part===n)for(let t of wr(n+1))Qo(t)})}var tn=(n,t,e,i,s)=>{if(!te)return;let r=te.createBuffer(1,te.sampleRate*n,te.sampleRate),o=r.getChannelData(0);for(let h=0;h<o.length;h++)o[h]=(Math.random()*2-1)*Math.exp(-h/o.length*i);let a=te.createBufferSource(),l=te.createBiquadFilter(),c=te.createGain();a.buffer=r,l.type="lowpass",l.frequency.value=t,c.gain.value=e,a.connect(l).connect(c).connect(s||te.destination),a.start()},Mr=(n,t,e,i,s,r="triangle")=>{if(!te)return;let o=te.createOscillator(),a=te.createGain(),l=te.currentTime;o.type=r,o.frequency.setValueAtTime(n,l),o.frequency.exponentialRampToValueAtTime(t,l+e),a.gain.setValueAtTime(i,l),a.gain.exponentialRampToValueAtTime(.001,l+e),o.connect(a).connect(s||te.destination),o.start(),o.stop(l+e)},Bs=n=>{if(!te)return;let t=te.createPanner();return Object.assign(t,{panningModel:"HRTF",refDistance:4,rolloffFactor:.6}),t.positionX.value=n.x,t.positionY.value=n.y,t.positionZ.value=n.z,t.connect(te.destination),t},rn={bang(){tn(.5,2600,.6,9),tn(.9,420,.7,6)},boom(n){tn(1.3,900,1.6,6,n),tn(1.4,200,1.6,4,n)},dry(){tn(.04,5e3,.35,8)},shell(){tn(.05,3400,.4,9),Mr(1900,1300,.07,.08)},cock(){tn(.03,4200,.2,9)},creak(n){for(let t=0;t<9;t++)setTimeout(()=>Mr(150+t*26+Math.random()*60,120+t*34,.09,.5,n,"sawtooth"),t*62);tn(.2,700,.9,7,n)},glass(n){for(let t=0;t<6;t++)setTimeout(()=>Mr(2400+Math.random()*3200,1800,.12,.3,n,"sine"),t*22);tn(.18,8e3,.5,6,n)},coin(){Mr(990,990,.08,.18,null,"square"),setTimeout(()=>Mr(1320,1320,.35,.18,null,"square"),80)}},Ds,ol=!1,z2=()=>fetch(fl+"johnny.mp3").then(n=>n.arrayBuffer()).then(n=>te.decodeAudioData(n)).then(n=>{let t=te.createBufferSource();t.buffer=n,t.loop=!0,t.loopStart=.05,t.loopEnd=38.621,Ds=te.createGain(),Ds.gain.value=0,t.connect(Ds).connect(te.destination),t.start()}).catch(()=>{}),H2={intro:.55,mhello:.13,dcheat:.1,dcalm:.1,dclean:.1},k2=()=>{Ds&&Ds.gain.setTargetAtTime(ol?0:Ut==="title"||Ut==="end"?.5:Ut==="play"&&H2[$.beat]||0,te.currentTime,.35)},Jo={},V2=()=>{for(let n of["overhere","gothim","nevermind","gonow","aintlookin","igothim"])fetch(fl+n+".mp3").then(t=>t.arrayBuffer()).then(t=>te.decodeAudioData(t)).then(t=>Jo[n]=t).catch(()=>{})},la=n=>{let t=n&&Kh(n),e=new R(...t?[(t[0]+t[3])/2,(t[1]+t[4])/2+.2,(t[2]+t[5])/2]:[0,1.3,-3]);return(n?n.home:Fn).localToWorld(e)};function G2(n,t){let e=la(t);if(n==="creak")return rn.creak(Bs(e));if(Jo[n]){let i=te.createBufferSource(),s=te.createGain();s.gain.value=1.8,i.buffer=Jo[n],i.connect(s).connect(Bs(e)),i.start()}Gi=[$.t,Jo[n]?.duration||2,el[n]]}var ca=document.createElement("canvas");ca.width=1024;ca.height=320;var Qn=ca.getContext("2d"),gl=new mi(ca);gl.colorSpace=ue;var Vi=new zt(new $n(1.6,.5),new we({map:gl,transparent:!0,depthTest:!1,fog:!1}));Vi.renderOrder=9;Vi.visible=!1;Fn.add(Vi);var Un="",Me="",Tn="",Gi=null,Vh="",hn=(n,t="")=>{Un=n,Me=t};function W2(){let n=[Un,Me,Tn].join("|");if(n===Vh)return;Vh=n,_e("#big").textContent=Un,_e("#small").textContent=Me,_e("#line").textContent=Tn,_e("#line").hidden=!Tn,Qn.clearRect(0,0,1024,320),Qn.textAlign="center",Qn.lineJoin="round",Qn.strokeStyle="#3a1710",Qn.fillStyle="#fff1cf";let t=(e,i,s,r)=>{Qn.font=s,Qn.lineWidth=r,Qn.strokeText(e,512,i,990),Qn.fillText(e,512,i,990)};if(Un&&t(Un,110,"900 104px Rockwell, Georgia, serif",18),Me&&t(Me,180,"700 44px system-ui, sans-serif",12),Tn){let e=Tn.split(" "),i="",s="";for(let r of e)(i+r).length<44&&!s?i+=r+" ":s+=r+" ";t(i,240,"600 40px system-ui, sans-serif",11),s&&t(s,292,"600 40px system-ui, sans-serif",11)}gl.needsUpdate=!0}var Zh=_e("#ammo");for(let n=0;n<6;n++)Zh.append(document.createElement("i"));var pe=0,Ae=0,be=6,un=!1,$o=0,br=0,Wi=0,vi=0,Xi=1,Nn=!1,al=0,qi=new rt,_i={},An=Is();An.root.position.set(.2,-.17,-.6);var ha=new ar,ta=new Ve(50,1,.01,5);ha.add(ta,An.root,new Bi("#fff0d8","#9a5a3c",2.4));{let n=new zi("#ffe2b8",2.2);n.position.set(-1,2,.6),ha.add(n)}var it={on:!1,slide:0,sway:0,view:0,wait:0,back:0,auto:!1,free:!1,id:0,t:0},ea={mhello:13.4,mdraw:0,sintro:42.8,ddraw:0},Ko=zh(),jo=Bh();ha.add(Ko.root,jo);var re={y:0,p:0,vy:0,vp:0},Zi=n=>Math.atan2(Math.sin(n),Math.cos(n)),Ji=()=>Rr("Flick the mouse up to draw",Te.on?"Flick the phone up, or swipe, to draw":"Swipe up to draw","Reach for your hip and squeeze"),Jh=()=>Ut==="title"||Ut==="play"&&($.beat==="intro"||$.d?.who==="mad"&&!$.d.down),Us=.03,_l=()=>$.beat==="sdraw"||ea[$.beat]!==void 0&&$.t>=ea[$.beat],Tr=()=>$.beat==="sdraw"||$.d?.early&&$.d.hit&&$.t>=$.d.hit[0];function xl(){Ut==="play"&&!it.on&&!un&&(ll(),it.wait=.2)}function ll(n){se.a=se.v=0,$e.on=!1,Object.assign(it,{free:!_l(),on:!0,slide:0,sway:0,wait:.45,back:0,auto:!1,t:0}),it.id=$.id,un=!1,bi=0,!it.free&&be<6&&(be=6,rn.shell()),tn(.16,1300,.35,6),Me=n||Ji();for(let t of We.guns)t.g.root.visible=!1}function na(n,t){if(!it.on||it.wait>0||it.auto||(it.sway=Math.max(-1,Math.min(1,it.sway+n*.006)),Math.abs(n)>Math.abs(t)*2))return;let e=it.slide;it.held=.14,it.slide=Math.max(0,it.slide-t*(it.free&&Jh()?.0045:.0085)),!e&&it.slide&&tn(.09,2100,.25,5),it.slide>=1&&vl()}function vl(n){if(it.on=!1,it.slide=0,it.auto=!1,it.back=Tr()||!_l()?0:1.4,tn(.12,3600,.4,4),rn.cock(),Me="",n)return ul(n);it.view=Math.min(it.view,.55),Ae=-.1,it.free||(pe+=(Math.random()-.5)*.16),Object.assign(re,{y:pe-.45,p:-1.25,vy:3,vp:10})}function X2(n){let t=_n()?.video,e=Ut==="play"&&$.d?.hit&&(ea[$.beat]!==void 0||$.beat==="sdraw")&&Tr(),i=e&&$.beat==="ddraw"?.6:1;t&&t.playbackRate!==i&&(t.playbackRate=i),it.clock=e?(it.clock||0)+n:0;let s=ea[$.beat],r=$.d,o=_l()&&s!==void 0&&Ut==="play"&&$.live&&!Tr();if(it.on&&it.free&&(o||$.beat==="sdraw")&&(it.free=!1,it.id=$.id,be=6,Me=Ji()),it.on&&Ut==="title"){it.t+=n,pe+=Zi(Us-pe)*(1-Math.exp(-n*1.6));return}if(it.on&&(Ut!=="play"||!it.free&&s===void 0&&$.beat!=="sdraw")&&(it.on=!1,Me=""),o&&!it.on&&it.back<=0&&it.id!==$.id&&$.t>=s&&ll(),it.back>0&&!it.on&&(it.back=Tr()||s===void 0?0:it.back-n,o&&it.back<=0&&ll("Not yet. Wait for it")),!!it.on){if(it.t+=n,it.wait-=n,it.t>2.2&&Me.startsWith("Not")&&(Me=Ji()),it.free&&it.t>2.5&&Me===Ji()&&(Me=""),it.auto&&(it.slide+=n*5)>=1)return vl();if(it.held-=n,!it.auto&&!(it.held>0)&&(it.slide=Math.max(0,it.slide-n*3)),it.sway*=Math.exp(-n*7),it.free)Ae*=Math.exp(-n*7),Jh()&&(pe+=Zi(Us-pe)*(1-Math.exp(-n*1.6)));else if(!Mi()&&_n()){let a=la(_n()),l=Math.atan2(-a.x,-a.z)+.1;pe+=Zi(l-pe)*(1-Math.exp(-n*7)),Ae+=(0-Ae)*(1-Math.exp(-n*7))}}}var se={a:0,v:0},ua=n=>{Ut!=="play"||it.on||un||(se.v=Math.max(-34,Math.min(34,se.v+n)))};function q2(n){let t=Math.max(1,Math.ceil(n/.008)),e=n/t,i=Math.PI*2,s=Math.floor(se.a/Math.PI+.5);for(let r=0;r<t;r++)Math.abs(se.v)>6?se.v*=Math.exp(-1.3*e):se.v+=((Math.round((se.a+se.v*.3)/i)*i-se.a)*70-se.v*8)*e,se.a+=se.v*e;Math.floor(se.a/Math.PI+.5)!==s&&tn(.035,1500+Math.abs(se.v)*60,.16,8),Math.abs(se.a)>i*4&&Math.abs(se.v)<.01&&(se.a=0),An.twirl.rotation.x=se.a;for(let r of We.guns)r.g.twirl.rotation.x=r===We.last?se.a:0}var $e={on:!1,t:0,shot:!1},xi=new R,Y2=new R,$h=(n,t)=>Y2.set(-Math.sin(n)*Math.cos(t),Math.sin(t),-Math.cos(n)*Math.cos(t));function Z2(n){let t=pe,e=Ae;(Nn&&!ks()&&!dl||$e.on)&&(xi.set($e.on?$e.x:qi.x,$e.on?$e.y:qi.y,.5).unproject(jt).sub(jt.position),t=Math.atan2(-xi.x,-xi.z),e=Math.atan2(xi.y,Math.hypot(xi.x,xi.z)));let s=Er?900:112+Wi*170,r=Er?60:8.4+Wi*14,o=Math.max(1,Math.ceil(n/.008)),a=n/o;for(let l=0;l<o;l++)re.vy+=(Zi(t-re.y)*s-re.vy*r)*a,re.vp+=((e-re.p)*s-re.vp*r)*a,re.y+=re.vy*a,re.p+=re.vp*a;re.off=Math.hypot(Zi(t-re.y),e-re.p),$e.on&&($e.t+=n,!$e.shot&&(re.off<.025&&Math.hypot(re.vy,re.vp)<1.5||$e.t>.45)?($e.shot=!0,$e.t=0,eu()):$e.shot&&$e.t>.3&&($e.on=!1))}var ia=new Oo("#ffd08a",0,16);Fn.add(ia);var cl=[...Array(60)].map(()=>{let n=new zt(new Io(.035),new we({color:"#fff"}));return n.visible=!1,n.v=new R,Fn.add(n),n}),J2=0,il=(n,t,e,i)=>{for(let s=0;s<e;s++){let r=cl[J2++%cl.length];r.position.copy(n),r.material.color.set(t),r.v.set(Math.random()-.5,Math.random()*.9+.1,Math.random()-.5).multiplyScalar(i),r.life=.7,r.visible=!0}},$={beat:"title",t:0,part:0},Ut="title",Ar=[],Yi=null,yi=null;window.game=$;var _n=()=>Ce[$.clip],Kh=n=>{if(!n)return;let t=Zo[Object.keys(Ce).find(i=>Ce[i]===n)];if(!t)return;let e=Math.min(t.box.length-1,Math.max(0,Math.round(n.frame/5)));return t.box[e]};function yl(n,t=0,e){let i=$.clip,s=Ce[n];if($.clip=n,yi=s?.ok?null:n,$.shift=null,s||Qo(n),yi)return Ce[n].ready.then(()=>{$.clip===n&&yi===n&&yl(n,t,e)});let r=s.video;if(r.muted=!1,r.wire){let l=yr[Os[n]],c=ti(l[1]);r.wire.positionX.value=Math.sin(c)*(l[0]+2.4),r.wire.positionY.value=1.5,r.wire.positionZ.value=-Math.cos(c)*(l[0]+2.4)}$.from=t,$.live=!1;let o=!1,a=()=>{o||(o=!0,$.clip===n&&($.live=!0),i&&i!==n&&Ce[i]&&$2(i))};s.play(t,a),setTimeout(()=>{!o&&$.clip===n&&r.currentTime>t&&a()},900)}function $2(n){let t=Ce[n];if(!t)return;Object.values(vr).find(i=>i.clip===n)?.down&&Ut==="play"&&Os[n]!==Os[$.clip]?(t.video&&Cr.push(t.freeze()),Fs.push(n)):t.stop()}var K2=n=>n==="ambush1"?Re.first:n==="ambush4"?Re.fourth:n==="bad"?Re.cheat?"dcheat":"dcalm":n;function zs(n,t=0){if(n=K2(n),n==="end")return a3();let e=vr[n],i=ml(e.clip);$.beat=n,$.t=t,$.d=e,$.id=($.id||0)+1,$.swapped=!1,$.paused=!1,Ar=(e.say||[]).filter(s=>s[0]>=t).slice(),Gi=null,Ut="play",(i!==$.part||!wr(i).every(s=>Ce[s]))&&($.part=i,Yh(i)),(!e.down&&!e.gone&&!e.sign&&e.who!==Yi?.who||e.back)&&(Yi={who:e.who,beat:e.back?.[0]||n,from:e.back?.[1]||0,cheat:Yi?.who===e.who?Yi.cheat:Re.cheat}),hn(e.sign||""),$.signed=e.sign?2.6:0,yl(e.clip,t),e.door&&Hs.open(e.door)}var Hs=Uh(B2,(n,t)=>{(n==="bad"||n==="sheriff")&&rn.creak(Bs(t.clone().setY(1.2)))},(n,t)=>tn(.09,900,Math.min(.5,t*.09),7,Bs(n.clone().setY(1.2)))),j2=new R,Q2=()=>{let n=_n(),t=Zo[$.clip];if(!n?.visible||!t)return;let e=Math.max(0,n.frame/5),i=t.box[Math.min(t.box.length-1,e|0)],s=t.box[Math.min(t.box.length-1,(e|0)+1)]||i,r=e%1;if(!i)return;let o=(a,l)=>((i[a]+i[l])*(1-r)+(s[a]+s[l])*r)/2;return n.home.localToWorld(j2.set(o(0,3),0,o(2,5))).setY(0)},In=-1,Dn,hl={room:Q0(["MAD DOG 2021"],7.4),hip:Q0(["MAD","DOG","2021"],1)};{let n=hl.room,t=ti(1.5);n.position.set(Math.sin(t)*5.7,.97,-Math.cos(t)*5.7),n.rotation.y=-t,Fn.add(n,hl.hip),Dn=n}var t3={wide:{x:.075,y:.3,w:.2,h:.62},tall:{x:.1,y:.3,w:.46,h:.3}},Sr=new Le;function e3(){if(Dn=hl[Mi()?"room":"hip"],Mi())return;let n=t3[jt.aspect<1?"tall":"wide"],t=5.6,e=Math.tan(ti(jt.aspect<1?36:30))*t,i=Math.sin(Us),s=Math.cos(Us);Sr.position.set(s*.16+i*.3,oa-.66,s*.3-i*.16),Sr.rotation.set(0,Us,-.035,"YXZ"),Sr.updateMatrixWorld(),Dn.quaternion.copy(Sr.quaternion),Dn.position.set(n.x*e*jt.aspect,n.y*e,-t).applyMatrix4(Sr.matrixWorld);let r=Dn.geometry.parameters;Dn.scale.set(n.w*e*jt.aspect/r.width*2,n.h*e*2/r.height,1)}var jh=n=>{Object.assign(it,{free:!0,on:!0,slide:0,sway:0,wait:n,back:0,auto:!1,t:0,id:0});for(let t of We.guns||[])t.g.root.visible=!1};function n3(){let n=Ce.mhello;if(!n||$.clip!=="mhello")return;let[t,e]=yr.mad,i=ti(e),s=Mi()?0:1-Math.min(1,Math.max(0,($.t-.25)/2.3)),r=-s*(2-s)*jt.aspect*(jt.aspect<1?1.9:1.1);n.home.position.set(Math.sin(i)*t+r*Math.cos(i),0,-Math.cos(i)*t+r*Math.sin(i))}function i3(){Ut="play",$.beat="intro",$.t=0,$.d={who:"mad"},$.clip=null,$.live=!1,$.part=0,yi=null,Ar=[],Gi=null,In=0,Dn.visible=!1,e3(),hn(""),jh(qo);for(let n of wr(0))Qo(n)}function s3(){Re={first:Math.random()<.5?"c1":"c2",fourth:Math.random()<.5?"l1":"l2",cheat:!1},Re.second=Re.first==="c1"?"b1":"b2";let n=new URLSearchParams(location.search).get("at");Xi=1,be=6,vi=0,Yi=null;for(let t of[...Fs])pl(t);Fs=[],Hs.shut(),In=-1,n?.startsWith("c")&&(Re.first=n,Re.second=n==="c1"?"b1":"b2"),n?.startsWith("l")&&(Re.fourth=n),n?.startsWith("b")&&n!=="bad"&&(Re.second=n),vr[n]||n==="bad"?(it.on=!1,zs(n)):i3()}function r3(){Ut="dead",$.dead=0,rn.boom(Bs(la(_n()))),_e("#veil").classList.add("on"),un=!1,hn("YOU\u2019RE DEAD")}function o3(){Ut="play",Xi++,rn.coin(),vi=0,_e("#veil").classList.remove("on"),Re.cheat=Yi.cheat,be=6;let n=Yi;zs(n.beat,n.from),n.beat==="ddraw"&&($.t=0)}function a3(){Ut="end",$.beat="end",$.t=0,Tn="",hn(""),rn.coin(),Mi()&&(hn("MAD DOG","Written, performed and built by Julian Rojas"),$.outro=`${Xi===1?"One quarter":Xi+" quarters"}${Re.cheat?", and you cheated.":", and you never cheated."} Mad Dog McGee will return. Pull the trigger to play again.`),_e("#credits").hidden=!1,_e("#score").textContent=`You cleaned up the town with ${Xi===1?"one quarter":Xi+" quarters"}${Re.cheat?", and you cheated":" and never cheated"}.`,document.pointerLockElement&&document.exitPointerLock()}function Ml(){it.on||be>=6||un||Ut!=="play"||(un=!0,$o=.3,se.a=se.v=0)}var ei=new Bo,sl=new Jn,Gh=new R,rl=new Ss;function l3(){let n=_n(),t=Kh(n);if(!n?.visible||!t)return;let e=n.home.matrixWorld.clone().invert();rl.copy(ei.ray).applyMatrix4(e);let i=.06+yr[Os[$.clip]][0]*.009;return sl.min.set(t[0]-i,t[1]-i,t[2]-i),sl.max.set(t[3]+i,t[4]+i,t[5]+i),rl.intersectBox(sl,Gh)?Gh.distanceTo(rl.origin):void 0}function Qh(){if(performance.now()<br||!window.ready)return;if(br=performance.now()+400,aa||tu(),Ut==="title")return rn.cock(),tn(.16,1300,.35,6),s3();if(Ut==="end"){Mi()&&$.t>3&&(_e("#credits").hidden=!0,Pr());return}if(Ut==="dead"){$.dead>1.4?o3():br=0;return}if(it.on){br=0,it.sway=Math.random()<.5?.5:-.5,Me=Ji(),it.t=0;return}if(un&&(un=!1,!be)){br=0;return}if(!be){rn.dry(),An.dry(),hn(Un,Hh());return}be--,rn.bang(),setTimeout(rn.cock,230),An.fire(),al=1,re.vp+=5.5,re.vy+=(Math.random()-.5)*5,ia.position.copy(ei.ray.origin).addScaledVector(ei.ray.direction,.8),ia.intensity=30,be||setTimeout(()=>{!be&&Ut==="play"&&(Me=Hh())},350);let n=ei.intersectObjects(F2,!1)[0],t=l3(),e=t!==void 0&&(!n||n.distance>t-.5),i=$.d,s=$.t;if(!e&&n){let r=n.object.userData.bottle;r?.visible?(r.visible=!1,il(n.point,r.material.color,14,3),rn.glass(Bs(n.point)),setTimeout(()=>r.visible=!0,25e3)):r||il(n.point,n.object.name==="dirt"?"#e7b583":"#c99a66",7,1.6)}if(!(yi||!$.live)){if(i.early&&s>=i.early[0]&&s<i.early[1]){if(n?.object.userData.bottle&&!e)return;Re.cheat=!0,$.fast=e,zs(e?i.early[2]:i.early[3]),Un||(hn(e?"CHEAT!":"MISSED!",e?"You fired before the draw":""),$.signed=2.6);return}if(e&&i.hit&&s>=i.hit[0]&&s<i.hit[1]){il(ei.ray.at(t,new R),"#fff1cf",8,1.8);let r=!i.down&&!i.sign,o=it.clock||s-i.hit[0];zs(i.hit[2]),r&&(hn(["NICE SHOT","GOT HIM","YEEHAW"][Math.random()*3|0],`${Math.max(.01,o).toFixed(2)} seconds`),$.signed=2)}}}function tu(){aa=!0,te=new(window.AudioContext||window.webkitAudioContext);for(let n of[...Cr,...Object.values(Ce).map(t=>t.video)])n&&(Xh(n),n.muted=!1,n.src?n.play().then(()=>{n!==_n()?.video&&(n.pause(),n.currentTime=0)}).catch(()=>{}):n.play().catch(()=>{}));V2(),z2()}var Ns=ye.domElement,sa=(n,t)=>{let e=.0023*(1-Wi*.6);pe-=n*e,Ae=Math.max(-1.2,Math.min(1.2,Ae-t*e))},ks=()=>document.pointerLockElement===Ns,eu=()=>{ei.ray.origin.copy(jt.position),ei.ray.direction.copy($h(re.y,re.p+se.a)),Qh()},ra=(n,t,e)=>{e&&Ut==="play"&&!it.on?Object.assign($e,{on:!0,x:n,y:t,t:0,shot:!1}):eu()};addEventListener("mousemove",n=>{it.on?(it.free&&sa(n.movementX,0),na(n.movementX,n.movementY)):ks()?sa(n.movementX,n.movementY):Nn&&qi.set(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2)});var c3=!1;Ns.addEventListener("pointerdown",n=>{if(n.pointerType==="touch"){en={id:n.pointerId,x:n.clientX,y:n.clientY,d:0,t:performance.now()};return}if(n.button===2){bi=1;return}if(!n.button){if(!ks()&&!Nn&&Ut!=="end"){let t=Ns.requestPointerLock?.();if(!t&&!Ns.requestPointerLock&&(Nn=!0),t?.catch?.(()=>{Nn=!0}),Ut!=="title"){c3=!0;return}}Nn&&!ks()?ra(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2):ra(0,0)}});document.addEventListener("pointerlockerror",()=>{Nn=!0});addEventListener("contextmenu",n=>{n.target===Ns&&n.preventDefault()});var en=null,bi=0;addEventListener("pointerup",n=>{n.button===2&&(bi=0),en?.id===n.pointerId&&(en.d<12&&performance.now()-en.t<400&&ra(en.x/innerWidth*2-1,1-en.y/innerHeight*2,!0),en=null)});addEventListener("pointermove",n=>{if(en?.id!==n.pointerId)return;let t=n.clientX-en.x,e=n.clientY-en.y;en.d+=Math.hypot(t,e),en.x=n.clientX,en.y=n.clientY,it.on?(it.free&&sa(-t*2.4,0),na(t*1.5,e*1.5)):sa(-t*2.4,-e*2.4)});addEventListener("pointercancel",()=>en=null);addEventListener("keydown",n=>{n.target?.closest?.("a,button")&&n.key!=="r"||n.ctrlKey||n.metaKey||(_i[n.key]=!0,!n.repeat&&((n.key==="r"||n.key==="R")&&Ml(),(n.key==="h"||n.key==="H")&&xl(),(n.key==="q"||n.key==="Q")&&ua(16),(n.key==="m"||n.key==="M")&&(ol=!ol),(n.key===" "||n.key==="Enter")&&(n.preventDefault(),it.on&&Ut==="play"?it.auto=!(it.free&&it.wait>0):ra(0,0)),n.key==="Shift"&&(bi=1),n.key.startsWith("Arrow")&&n.preventDefault()))});addEventListener("keyup",n=>{_i[n.key]=!1,n.key==="Shift"&&(bi=0)});var Te={on:!1,y:null,p:0,q:new mn,e:new Es,f:new R},h3=new mn(-Math.SQRT1_2,0,0,Math.SQRT1_2),u3=new R(0,0,1),d3=new mn,Ln={up:0,on:!1,t:0},f3=.09;function p3(n,t,e){let i=Math.min(.1,Math.max(0,(e-Ln.t)/1e3));Ln.t=e,Ln.up=Math.max(0,Ln.up*Math.exp(-i/.15)+t),Ln.on?Ln.up<.02?Ln.on=!1:na(-n*200,-t*420):Ln.up>f3&&(Ln.on=!0,na(0,-Ln.up*420))}var Wh=n=>{if(!Te.on||n.alpha===null)return;Te.e.set(ti(n.beta),ti(n.alpha),-ti(n.gamma),"YXZ"),Te.q.setFromEuler(Te.e).multiply(h3).multiply(d3.setFromAxisAngle(u3,-ti(screen.orientation?.angle||0))),Te.f.set(0,0,-1).applyQuaternion(Te.q);let t=Math.atan2(-Te.f.x,-Te.f.z),e=Math.asin(Math.max(-1,Math.min(1,Te.f.y)));if(Te.y!==null){let i=Zi(t-Te.y),s=e-Te.p;it.on?(it.free&&(pe+=i),p3(i,s,n.timeStamp)):Ut==="play"&&(pe+=i,Ae=Math.max(-1.2,Math.min(1.2,Ae+s)))}Te.y=t,Te.p=e};_e("#tilt").hidden=!window.DeviceOrientationEvent;_e("#tilt").onclick=async()=>{if(Te.on)removeEventListener("deviceorientation",Wh);else{try{if(DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!=="granted")return}catch{return}addEventListener("deviceorientation",Wh),Te.y=null}Te.on=!Te.on,_e("#tilt").textContent=Te.on?"Tilt: on":"Tilt to aim",it.on&&(Me=Ji())};Ns.addEventListener("wheel",n=>{if(n.ctrlKey)return;n.preventDefault();let t=n.deltaMode?n.deltaY*33:n.deltaY;ua(-Math.max(-1,Math.min(1,t/100))*9)},{passive:!1});_e("#holster").onclick=xl;_e("#spin").onclick=()=>ua(18);_e("#reload").onclick=Ml;_e("#zoom").onclick=()=>bi=bi?0:1;_e("#replay").onclick=()=>{_e("#credits").hidden=!0,Pr()};var cn=new R;We.guns=[0,1].map(n=>{let t=ye.xr.getController(n),e=Is();e.root.visible=!1,e.root.position.set(0,-.035,.02),t.add(e.root),t.g=e,We.add(t),t.addEventListener("connected",s=>{t.src=s.data,(!We.guns.some(r=>r!==t&&r.g.root.visible)||s.data.handedness==="right")&&ul(t)}),t.addEventListener("disconnected",()=>{e.root.visible=!1,t.src=null});let i=()=>it.on?(t.getWorldPosition(cn).distanceTo(On.root.getWorldPosition(xi))<.32?(vl(t),t.src?.gamepad?.hapticActuators?.[0]?.pulse?.(1,60)):Me=Ji(),!0):!1;return t.addEventListener("selectstart",()=>{if(Ut==="play"&&i())return;ul(t),t.updateWorldMatrix(!0,!1),ei.ray.origin.setFromMatrixPosition(t.matrixWorld),ei.ray.direction.set(0,Math.sin(se.a),-Math.cos(se.a)).transformDirection(t.matrixWorld);let s=be;Qh(),be<s&&e.fire(),t.src?.gamepad?.hapticActuators?.[0]?.pulse?.(.8,80)}),t.addEventListener("squeezestart",()=>{if(Ut==="play"){if(i())return;if(t===We.last&&t.getWorldPosition(cn).distanceTo(On.root.getWorldPosition(xi))<.24)return xl()}Ml()}),t});var On=Is();On.hand.visible=!1;On.root.visible=!1;On.root.rotation.order="YXZ";We.add(On.root);function ul(n){if(We.last=n,!it.on)for(let t of We.guns)t.g.root.visible=t===n}var $i=new zt(new En(.4,12,8),new we({color:"#a3200f",transparent:!0,opacity:0,side:ge,depthTest:!1,fog:!1}));$i.renderOrder=8;$i.visible=!1;jt.add($i);ye.xr.setFoveation?.(1);ye.xr.addEventListener("sessionstart",()=>{aa||tu(),document.pointerLockElement&&document.exitPointerLock(),nl.shadow.mapSize.set(1024,1024),nl.shadow.map?.dispose(),nl.shadow.map=null,pe=Ae=0,Ut==="title"&&window.ready&&Pr()});ye.xr.addEventListener("sessionend",()=>{jt.position.set(0,oa,0),$i.visible=!1,bl(),Ut==="title"&&window.ready&&Pr()});Fn.add(new Bi("#fff","#a66",.001));var bl=()=>{jt.aspect=innerWidth/innerHeight,ta.aspect=Math.min(1,jt.aspect),ta.updateProjectionMatrix(),ye.setSize(innerWidth,innerHeight)};addEventListener("resize",bl);bl();function Pr(){Ut="title",$.beat="title",$.clip=null,Tn="";for(let n of Object.keys(Ce))ml(n)>0&&pl(n);Fs=[],pe=Ae=0,vi=0,$.part=0,Hs.shut(),In=-1,jh(0),it.view=1,pe=Us,Yh(0),hn("",Rr("Click to start","Tap to start","Pull the trigger to start"))}var m3=new Fo;function g3(n){if($.beat==="intro"&&($.t+=n)>=qo&&zs("mhello"),In>=0&&In<j0+1?(In+=n,$.live||(In=Math.min(In,qo+.1)),Dn.set(In)):Dn.visible=!1,Ut==="play"||Ut==="dead"){let t=_n(),e=$.d,i=t?.video;if($.live&&!yi&&i){let o=$.swapped?e.then[0]:0,a=o+(e.hold&&$.resumed?e.hold[1]-e.hold[0]:0)+i.currentTime;e.hold&&!$.resumed&&!$.paused&&i.currentTime>=e.hold[0]&&(i.pause(),$.paused=!0,$.t=e.hold[0]),$.t=$.paused||i.ended?$.t+n:Math.max($.t,a),$.paused&&$.t>=e.hold[1]&&($.paused=!1,$.resumed=!0,i.play().catch(()=>{})),Ut==="play"&&(e.then&&!$.swapped&&$.t>=e.then[0]&&($.swapped=!0,yl(e.then[1])),e.die&&$.t>=e.die?r3():e.next&&$.t>=e.next[0]&&zs(e.next[1]))}for(;Ar.length&&$.t>=Ar[0][0]&&$.live;)G2(Ar.shift()[1],t);$.signed&&($.signed-=n)<=0&&Ut==="play"&&($.signed=0,hn("")),!Un&&$.d.hit&&!$.d.down&&($.d.early||$.beat==="sdraw")&&$.t>=$.d.hit[0]&&Ut==="play"&&hn("DRAW!");let s=el[$.clip],r=s&&i?s.find(o=>i.currentTime>=o[0]&&i.currentTime<o[1])?.[2]:"";Tn=Gi&&$.t<Gi[0]+Gi[1]?Gi[2]:r||(yi?"Loading\u2026":"")}Ut==="end"&&($.t+=n,Tn=Mi()?$.outro:""),Ut==="dead"&&($.dead+=n,vi=Math.min(1,vi+n*1.7),$.dead>1.4&&(Me=Rr("Shoot to put in another quarter","Tap to put in another quarter","Pull the trigger to put in another quarter")),$.dead>.4&&_e("#veil").classList.remove("on")),un&&($o-=n,$o<=0&&(be++,rn.shell(),An.insert(),We.guns.forEach(t=>t.g.insert()),$o=.42,Me="",be>=6&&(un=!1,rn.cock())))}ye.setAnimationLoop(()=>{let n=Math.min(m3.getDelta(),.1);g3(n),X2(n),q2(n),W2(),k2(),n3(),$.d&&_n()&&_n().home.updateMatrixWorld(),Hs.update(n,Q2(),$.live&&(Ut==="play"||Ut==="dead"));let t=it.on&&!it.free?0:n*1.6;if((_i.ArrowLeft||_i.a)&&(pe+=t),(_i.ArrowRight||_i.d)&&(pe-=t),_i.ArrowUp&&(Ae=Math.min(1.2,Ae+t)),_i.ArrowDown&&(Ae=Math.max(-1.2,Ae-t)),Nn&&!ks()&&!en&&!dl&&(!it.on||it.free)&&Ut==="play"){let s=Math.max(0,Math.abs(qi.x)-.45)/.55;pe-=Math.sign(qi.x)*s*s*n*3.2;let r=Math.max(0,Math.abs(qi.y)-.6)/.4;Ae=Math.max(-1,Math.min(1,Ae+Math.sign(qi.y)*r*r*n*1.2))}Wi+=(bi-Wi)*(1-Math.exp(-n*14)),al*=Math.exp(-n*12);let e=ye.xr.isPresenting,i=vi*vi*(3-2*vi)*(Er?.15:1);if(e)jt.getWorldDirection(cn),cn.y=0,cn.normalize(),Vi.position.copy(jt.getWorldPosition(new R)).addScaledVector(cn,2.4),Vi.position.y+=.35,Vi.lookAt(jt.getWorldPosition(new R));else{it.view+=((it.on?1:0)-it.view)*(1-Math.exp(-n*(it.on?9:26))),jt.fov=(jt.aspect<1?72:60)*(1-Wi*.58),jt.updateProjectionMatrix();let s=it.view,r=Math.sin(pe),o=Math.cos(pe);jt.position.set(o*.16*s+r*.3*s,oa-i*1.25-.66*s,-r*.16*s+o*.3*s),jt.rotation.set(Ae+(Er?0:al*.02)+i*.25,pe,i*1.1-.035*s),jt.updateMatrixWorld(),Z2(n)}if(Vi.visible=e&&!!(Un||Me||Tn),$i.material.opacity=Ut==="dead"?Math.max(0,.75-$.dead*.5):0,$i.visible=e&&$i.material.opacity>0,te){let s=te.listener,r=jt.getWorldPosition(cn),o=jt.getWorldDirection(new R);s.positionX?(s.positionX.value=r.x,s.positionY.value=r.y,s.positionZ.value=r.z,s.forwardX.value=o.x,s.forwardY.value=o.y,s.forwardZ.value=o.z):(s.setPosition(r.x,r.y,r.z),s.setOrientation(o.x,o.y,o.z,0,1,0))}ia.intensity*=Math.exp(-n*22);for(let s of cl)s.visible&&(s.life-=n,s.v.y-=n*5,s.position.addScaledVector(s.v,n),s.rotation.x+=n*9,s.scale.setScalar(Math.max(.01,s.life*1.6)),s.life<=0&&(s.visible=!1));if(An.update(n,be,un),We.guns.forEach(s=>s.g.update(n,be,un)),[...Zh.children].forEach((s,r)=>s.className=r<be?"full":""),document.body.dataset.state=Ut,document.body.classList.toggle("free",Nn&&!ks()),!e){cn.copy(jt.position).addScaledVector($h(re.y,re.p+se.a),12).project(jt);let s=cn.z<1&&!it.on;_e("#cross").style.opacity=s?"":0,s&&(_e("#cross").style.transform=`translate(${cn.x*innerWidth/2}px,${-cn.y*innerHeight/2}px)`)}if(e){On.root.visible=it.on;let s=We.last?.src?.gamepad?.axes?.[3]||0;Math.abs(s)>.5&&ua(-s*n*55);{let r=We.last?.src?.handedness==="left"?-1:1,o=Math.atan2(-jt.getWorldDirection(cn).x,-cn.z);On.root.position.set(jt.position.x+Math.cos(o)*.24*r,Math.max(.5,jt.position.y-.7),jt.position.z-Math.sin(o)*.24*r),On.root.rotation.set(-Math.PI/2,o,0),On.update(n,be,!1)}}else{let s=Math.max(-1.1,Math.min(1.1,Zi(re.y-pe))),r=Math.max(-1.4,Math.min(1.1,re.p-Ae)),o=jt.aspect<1,a=Ut!=="end"&&Ut!=="dead",l=it.view>.5;An.root.rotation.set(.04+r,.2+s,Er?0:Math.max(-.7,Math.min(.7,re.vy*.05))),An.root.position.set((o?.06:.2)-s*(o?.4:.75),-.17-Wi*.03+r*.6+Math.sin(performance.now()/900)*.002,-.86+Math.abs(s)*.2),An.root.visible=jo.visible=a&&!l,Ko.root.visible=a&&l,jo.visible&&jo.follow(n,An.root,o),l&&(Ko.root.position.set(o?0:-.02,0,o?-.45:0),Ko.update(n,it.slide,it.sway,Tr(),be))}ye.clear(),ye.render(Fn,jt),e||(ye.clearDepth(),ye.render(ha,ta))});Object.assign(window,{cast:Ce,look:(n,t=0)=>{pe=n,Ae=t},renderer:ye,hip:it,twirl:se,barrel:re,hinge:Hs,get letters(){return Dn},facts:()=>({titleT:In,doors:Hs.leaves.map(n=>n.key+":"+(n.a*57.3|0)).join(" "),tune:Ds?.gain.value,state:Ut,ammo:be,loading:un,quarters:Xi,run:Re,waiting:yi,free:Nn,bodies:Fs,chest:_n()&&la(_n()).toArray(),clip:$.clip,t:$.t,beat:$.beat,big:Un,small:Me,line:Tn})});Pr();hn("MAD DOG 2021","Loading\u2026");Ce.mhello.ready.then(()=>{window.ready=!0,hn("",Rr("Click to start","Tap to start","Pull the trigger to start"))});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
